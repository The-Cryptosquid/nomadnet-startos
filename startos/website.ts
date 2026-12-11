import type { T } from '@start9labs/start-sdk'
import { execFile } from 'node:child_process'
import { mkdir, symlink } from 'node:fs/promises'
import { dirname } from 'node:path'
import { promisify } from 'node:util'
import type { ExternalSiteSettings, Site } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import {
  canMountNextexplorer,
  mainMounts,
  mountNextexplorerFolder,
} from './utils'

// Existing node configurations refer to these mountpoints.
const pages = {
  mountpoint: '/mnt/nextexplorer/pages',
  stagingPath: '/mnt/shared-website/pages',
  pathKey: 'pages_path',
  intervalKey: 'page_refresh_interval',
}

const files = {
  mountpoint: '/mnt/nextexplorer/files',
  stagingPath: '/mnt/shared-website/files',
  pathKey: 'files_path',
  intervalKey: 'file_refresh_interval',
}

export const siteConfigKeys = [pages, files].flatMap(
  ({ pathKey, intervalKey }) => [pathKey, intervalKey],
)

export function siteFolders({
  pagesFolder,
  filesFolder,
}: ExternalSiteSettings) {
  return [
    { ...pages, folder: pagesFolder },
    ...(filesFolder ? [{ ...files, folder: filesFolder }] : []),
  ] as const
}

type SiteFolders = ReturnType<typeof siteFolders>
type SiteFolder = SiteFolders[number]
type SiteContainer = Pick<
  | ReturnType<typeof sdk.SubContainer.of>
  | Awaited<ReturnType<typeof sdk.SubContainer.eager>>,
  'subpath' | 'tryMountSharedVolume'
>

const exec = promisify(execFile)

// Shared-volume pages are static and never follow links within the mounted tree.
const sharedSiteMountFlags = ['ro', 'noexec', 'nosymfollow']

async function protectSharedSiteMount(path: string) {
  const options = sharedSiteMountFlags.map((flag) => `${flag}=recursive`)
  await exec('mount', [
    '--internal-only',
    '-o',
    ['remount', 'bind', ...options].join(','),
    '--target',
    path,
  ])
  const { stdout } = await exec('findmnt', [
    '--uniq',
    '--submounts',
    '--noheadings',
    '--raw',
    '--output',
    'VFS-OPTIONS',
    '--mountpoint',
    path,
  ])
  const mounts = stdout.trim().split('\n')
  if (
    mounts.some((mount) => {
      const flags = mount.split(',')
      return sharedSiteMountFlags.some((flag) => !flags.includes(flag))
    })
  ) {
    throw new Error(`Unsafe shared website mount at ${path}`)
  }
}

export async function stageSharedSiteFolder(
  sub: SiteContainer,
  id: string,
  { folder, stagingPath }: SiteFolder,
) {
  try {
    const result = await sub.tryMountSharedVolume({
      id,
      subpath: folder,
      mountpoint: stagingPath,
      readonly: true,
    })
    if (result.kind === 'mounted') {
      await protectSharedSiteMount(await sub.subpath(stagingPath))
    }
    return result
  } catch (error) {
    console.warn(error)
    return { kind: 'rejected' as const }
  }
}

const siteContainer = (effects: T.Effects, mounts = mainMounts()) =>
  sdk.SubContainer.of(effects, { imageId: 'nomadnet' }, mounts, 'nomadnet-sub')

const failed = (message: string) => ({ result: 'failure' as const, message })

const siteHealth = (problems: string[], message: string) =>
  problems.length
    ? failed(problems.join(' '))
    : { result: 'success' as const, message }

async function prepareNextexplorerSite(
  effects: T.Effects,
  folders: SiteFolders,
) {
  let mounts = mainMounts()
  if (!(await canMountNextexplorer(effects, null))) {
    return {
      sub: siteContainer(effects, mounts),
      health: failed(
        i18n(
          'NextExplorer is not installed, so your node serves an empty site. Install it and restart Nomad Network, or switch Website Source back to Built-in.',
        ),
      ),
    }
  }

  const problems: string[] = []
  for (const { folder, mountpoint } of folders) {
    if (await canMountNextexplorer(effects, folder)) {
      mounts = mountNextexplorerFolder(mounts, folder, mountpoint)
    } else {
      problems.push(
        i18n(
          'The folder "${folder}" was not found in NextExplorer, so nothing from it is served. Create it there and restart Nomad Network, or change Website Source.',
          { folder },
        ),
      )
    }
  }
  return {
    sub: siteContainer(effects, mounts),
    health: siteHealth(
      problems,
      i18n('Mounted pages from NextExplorer: ${folder}', {
        folder: folders[0].folder,
      }),
    ),
  }
}

async function prepareSharedSite(
  effects: T.Effects,
  { volumeId, volumeName }: Extract<Site, { selection: 'shared' }>['value'],
  folders: SiteFolders,
) {
  const sub = siteContainer(effects)
  const grant = (await sdk.getSharedVolumes(effects).const()).find(
    ({ id }) => id === volumeId,
  )
  if (!grant) {
    return {
      sub,
      health: failed(
        i18n(
          "The shared volume ${volume} is no longer granted to Nomad Network, so your node serves an empty site. Grant it again on Nomad Network's Shared Volumes page in StartOS, or change Website Source.",
          { volume: volumeName },
        ),
      ),
    }
  }

  const volume = grant.name
  const offline = () => ({
    sub,
    health: failed(
      i18n(
        'The shared volume ${volume} is offline, so your node serves an empty site. It is served again once its drive or network share is back.',
        { volume },
      ),
    ),
  })
  if (grant.availability === 'unavailable') return offline()

  // Resolve the main volume before handling optional mount failures.
  await sub.rootfs
  const problems: string[] = []
  const mounted: SiteFolder[] = []
  for (const folder of folders) {
    const result = await stageSharedSiteFolder(sub, volumeId, folder)
    if (result.kind === 'unavailable') return offline()
    if (result.kind === 'mounted') {
      mounted.push(folder)
    } else {
      problems.push(
        i18n(
          'Could not mount "${folder}" from the shared volume ${volume}. Check the folder path and grant, then restart Nomad Network.',
          { folder: folder.folder, volume },
        ),
      )
    }
  }

  // Failed mounts can leave inaccessible placeholders. Publish only successful mounts.
  for (const { mountpoint, stagingPath } of mounted) {
    const path = await sub.subpath(mountpoint)
    await mkdir(dirname(path), { recursive: true })
    await symlink(stagingPath, path)
  }
  return {
    sub,
    health: siteHealth(
      problems,
      i18n('Mounted pages from the shared volume ${volume}: ${folder}', {
        volume,
        folder: folders[0].folder,
      }),
    ),
  }
}

export async function prepareWebsite(
  effects: T.Effects,
  site: Site | undefined,
) {
  if (!site || site.selection === 'local') {
    return { sub: siteContainer(effects), health: null, siteDirs: [] }
  }

  const folders = siteFolders(site.value)
  const source =
    site.selection === 'shared'
      ? await prepareSharedSite(effects, site.value, folders)
      : await prepareNextexplorerSite(effects, folders)
  return { ...source, siteDirs: folders.map(({ mountpoint }) => mountpoint) }
}
