import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import {
  canMountNextexplorer,
  mainMounts,
  mountNextexplorerFolder,
  mountSharedFolder,
  rnsPort,
  sharedFoldersPresent,
  siteMountpoints,
  ttydCommand,
  ttydPort,
} from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting Nomad Network!'))

  // Without it neither the proxy gate nor ttyd asks for a login.
  const password = await storeJson.read((s) => s?.uiPassword).const(effects)
  if (!password)
    throw new Error(
      i18n(
        'The web terminal has no login of its own. Set a password before starting Nomad Network.',
      ),
    )

  // ==================================
  // Website folders: NextExplorer or a shared volume
  // ==================================
  const site = await storeJson.read((s) => s?.site).const(effects)

  let mounts = mainMounts()
  // Mountpoints nomadnet's config points at; nomadnet-session creates any that
  // could not be mounted as empty folders, so a missing folder serves an empty
  // site instead of crashing nomadnet at startup.
  const siteDirs: string[] = []
  const siteProblems: string[] = []

  if (site?.selection === 'nextexplorer') {
    const folders = [
      [site.value.pagesFolder, siteMountpoints.pages],
      [site.value.filesFolder, siteMountpoints.files],
    ] as const
    const installed = await canMountNextexplorer(effects, null)
    for (const [folder, mountpoint] of folders) {
      if (!folder) continue
      siteDirs.push(mountpoint)
      if (installed && (await canMountNextexplorer(effects, folder))) {
        mounts = mountNextexplorerFolder(mounts, folder, mountpoint)
      } else if (installed) {
        siteProblems.push(
          i18n(
            'The folder "${folder}" was not found in NextExplorer, so nothing from it is served. Create it there and restart Nomad Network, or change Website Source.',
            { folder },
          ),
        )
      }
    }
    if (!installed) {
      siteProblems.push(
        i18n(
          'NextExplorer is not installed, so your node serves an empty site. Install it and restart Nomad Network, or switch Website Source back to Built-in.',
        ),
      )
    }
  }

  let siteVolume = ''
  if (site?.selection === 'shared') {
    const { volumeId, pagesFolder, filesFolder } = site.value
    // Read reactively: a revoked, reconnected or renamed volume restarts main,
    // so the site comes back on its own when the volume does. The node keeps
    // running meanwhile, serving an empty site.
    const grant = (await sdk.getSharedVolumes(effects).const()).find(
      (g) => g.id === volumeId,
    )
    const volume = grant?.name ?? site.value.volumeName
    siteVolume = volume
    const folders = [
      [pagesFolder, siteMountpoints.pages],
      [filesFolder, siteMountpoints.files],
    ] as const
    for (const [folder, mountpoint] of folders) {
      if (folder) siteDirs.push(mountpoint)
    }
    const present =
      grant && grant.availability !== 'unavailable'
        ? await sharedFoldersPresent(
            effects,
            volumeId,
            folders.flatMap(([folder]) => (folder ? [folder] : [])),
          )
        : null
    if (!grant) {
      siteProblems.push(
        i18n(
          "The shared volume ${volume} is no longer granted to Nomad Network, so your node serves an empty site. Grant it again on Nomad Network's Shared Volumes page in StartOS, or change Website Source.",
          { volume },
        ),
      )
    } else if (!present) {
      siteProblems.push(
        i18n(
          'The shared volume ${volume} is offline, so your node serves an empty site. It is served again once its drive or network share is back.',
          { volume },
        ),
      )
    } else {
      for (const [folder, mountpoint] of folders) {
        if (!folder) continue
        if (present[folder]) {
          mounts = mountSharedFolder(mounts, volumeId, folder, mountpoint)
        } else {
          siteProblems.push(
            i18n(
              'The folder "${folder}" was not found in the shared volume ${volume}, so nothing from it is served. Create it there and restart Nomad Network, or change Website Source.',
              { folder, volume },
            ),
          )
        }
      }
    }
  }

  const sub = sdk.SubContainer.of(
    effects,
    { imageId: 'nomadnet' },
    mounts,
    'nomadnet-sub',
  )

  const daemons = sdk.Daemons.of(effects)
    .addDaemon('nomadnet', {
      subcontainer: sub,
      exec: {
        command: ['nomadnet-session'],
        env: { SITE_DIRS: siteDirs.join(' ') },
      },
      ready: {
        display: i18n('Nomad Network'),
        gracePeriod: 30_000,
        fn: () =>
          sdk.healthCheck.runHealthScript(
            ['pgrep', '-f', '/usr/local/bin/nomadnet$'],
            sub,
            {
              message: () => i18n('Nomad Network is running'),
              errorMessage: i18n(
                'Nomad Network is not running. It restarts on its own; check the logs if this persists.',
              ),
            },
          ),
      },
      requires: [],
    })
    .addDaemon('terminal', {
      subcontainer: sub,
      exec: { command: ttydCommand(password) },
      ready: {
        display: i18n('Web Terminal'),
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, ttydPort, {
            successMessage: i18n('The web terminal is ready'),
            errorMessage: i18n('The web terminal is not ready'),
          }),
      },
      requires: ['nomadnet'],
    })
    .addHealthCheck('rns-tcp', {
      ready: {
        display: i18n('Reticulum TCP Server'),
        gracePeriod: 60_000,
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, rnsPort, {
            successMessage: i18n(
              'Accepting Reticulum connections on port 4242',
            ),
            errorMessage: i18n(
              'Nothing is listening on port 4242. Re-add a TCP Server Interface on that port, or run Reset Network Configuration.',
            ),
          }),
      },
      requires: ['nomadnet'],
    })

  if (site?.selection !== 'nextexplorer' && site?.selection !== 'shared') {
    return daemons
  }

  // Computed once above from what could be mounted; it cannot change until
  // main runs again, so check it once.
  const pagesFolder = site.value.pagesFolder
  return daemons.addHealthCheck('website', {
    ready: {
      display: i18n('Website'),
      gracePeriod: 0,
      trigger: sdk.trigger.onceTrigger,
      fn: async () =>
        siteProblems.length
          ? { result: 'failure', message: siteProblems.join(' ') }
          : {
              result: 'success',
              message:
                site.selection === 'shared'
                  ? i18n(
                      'Serving pages from the shared volume ${volume}: ${folder}',
                      { volume: siteVolume, folder: pagesFolder },
                    )
                  : i18n('Serving pages from NextExplorer: ${folder}', {
                      folder: pagesFolder,
                    }),
            },
    },
    requires: [],
  })
})
