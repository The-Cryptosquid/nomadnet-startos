import type { T } from '@start9labs/start-sdk'
import { nomadnetConfig } from '../fileModels/nomadnetConfig'
import {
  type ExternalSiteSettings,
  type Site,
  siteRescan,
  storeJson,
} from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import {
  canMountNextexplorer,
  deleteIniKeys,
  normalizeFolder,
  setIniValues,
} from '../utils'
import { siteConfigKeys, siteFolders, stageSharedSiteFolder } from '../website'

const { InputSpec, Value, Variants } = sdk

// Start9 Pages' folder pattern: relative path segments, no "." or ".." segment.
const folderPath =
  /^\/?([a-zA-Z0-9_ -][a-zA-Z0-9_ .-]*|([a-zA-Z0-9_ .-][a-zA-Z0-9_ -]+\.*)+)(\/[a-zA-Z0-9_ -][a-zA-Z0-9_ .-]*|\/([a-zA-Z0-9_ .-][a-zA-Z0-9_ -]+\.*)+)*\/?$/
const pathPattern = {
  regex: folderPath.source,
  description: i18n(
    'Enter a folder path relative to the source, such as nomadnet/pages.',
  ),
}

function externalFolderInputs(
  prefix: string,
  pagesDescription: string,
  filesDescription: string,
) {
  return {
    pagesFolder: Value.text({
      name: i18n('Pages Folder'),
      description: pagesDescription,
      required: true,
      minLength: 1,
      default: `${prefix}/pages`,
      placeholder: `${prefix}/pages`,
      patterns: [pathPattern],
    }),
    filesFolder: Value.text({
      name: i18n('Files Folder'),
      description: filesDescription,
      required: false,
      default: null,
      placeholder: `${prefix}/files`,
      patterns: [pathPattern],
    }),
    refreshMinutes: Value.number({
      name: i18n('Rescan Interval'),
      description: i18n(
        'How often Nomad Network looks for pages and files you added or removed. Edits to a page that already exists are read fresh on every request.',
      ),
      required: true,
      ...siteRescan,
      step: 1,
      integer: true,
      units: 'minutes',
      placeholder: null,
    }),
  }
}

const inputSpec = InputSpec.of({
  site: Value.union({
    name: i18n('Source'),
    description: i18n(
      "Where your node's pages and files come from.\n- Built-in: folders inside Nomad Network, edited from My Node in the Web Terminal\n- NextExplorer: folders you manage in NextExplorer, served read-only and never copied\n- Shared volume: folders in a shared volume (a folder on the server, an attached drive or a network share), served read-only and never copied",
    ),
    default: 'local',
    variants: Variants.of({
      local: {
        name: i18n('Built-in'),
        spec: InputSpec.of({}),
      },
      nextexplorer: {
        name: i18n('NextExplorer'),
        spec: InputSpec.of(
          externalFolderInputs(
            'Files/nomadnet',
            i18n(
              'The NextExplorer folder holding your pages, starting with the location name (usually Files). Put your home page in it as index.mu.',
            ),
            i18n(
              'Optional. A NextExplorer folder whose files your node offers for download. Leave empty to keep the built-in files folder.',
            ),
          ),
        ),
      },
      shared: {
        name: i18n('Shared volume'),
        spec: InputSpec.of({
          volume: Value.dynamicSelect(async ({ effects }) => {
            const grants = await sdk.getSharedVolumes(effects).once()
            return {
              name: i18n('Volume'),
              description: i18n(
                'A shared volume granted to Nomad Network. Read access is enough: your node only reads it.',
              ),
              default: grants[0]?.id ?? null,
              values: Object.fromEntries(
                grants.map(({ id, name }) => [id, name]),
              ),
              disabled: grants.length
                ? false
                : i18n(
                    "No shared volume is granted to Nomad Network. Grant one on Nomad Network's Shared Volumes page in StartOS, then run this action again.",
                  ),
            }
          }),
          ...externalFolderInputs(
            'nomadnet',
            i18n(
              'The folder in the shared volume holding your pages, such as nomadnet/pages. Put your home page in it as index.mu.',
            ),
            i18n(
              'Optional. A folder in the shared volume whose files your node offers for download. Leave empty to keep the built-in files folder.',
            ),
          ),
        }),
      },
    }),
  }),
})

async function validateNextexplorer(
  effects: T.Effects,
  folders: ReturnType<typeof siteFolders>,
) {
  if (!(await canMountNextexplorer(effects, null))) {
    throw new Error(
      i18n('NextExplorer is not installed. Install it, then try again.'),
    )
  }
  for (const { folder } of folders) {
    if (!(await canMountNextexplorer(effects, folder))) {
      throw new Error(
        i18n(
          'The folder "${folder}" was not found in NextExplorer. Create it there, or check the path.',
          { folder },
        ),
      )
    }
  }
}

async function validateSharedVolume(
  effects: T.Effects,
  volumeId: string,
  folders: ReturnType<typeof siteFolders>,
) {
  const grant = (await sdk.getSharedVolumes(effects).once()).find(
    ({ id }) => id === volumeId,
  )
  if (!grant) {
    throw new Error(
      i18n(
        "The selected shared volume is not granted to Nomad Network. Check its grant on Nomad Network's Shared Volumes page in StartOS, then try again.",
      ),
    )
  }
  const volume = grant.name
  await sdk.SubContainer.withTemp(
    effects,
    { imageId: 'nomadnet' },
    null,
    'check-shared-volume',
    async (sub) => {
      for (const folder of folders) {
        const result = await stageSharedSiteFolder(sub, volumeId, folder)
        if (result.kind === 'unavailable') {
          throw new Error(
            i18n(
              'The shared volume ${volume} is offline. Reconnect its drive or network share, then try again.',
              { volume },
            ),
          )
        }
        if (result.kind === 'rejected') {
          throw new Error(
            i18n(
              'Could not mount "${folder}" from the shared volume ${volume}. Check the folder path and grant, then try again.',
              { folder: folder.folder, volume },
            ),
          )
        }
      }
    },
  )
  return grant
}

async function configuredSite(
  effects: T.Effects,
  input: (typeof inputSpec._TYPE)['site'],
): Promise<Site> {
  if (input.selection === 'local') return { selection: 'local', value: {} }

  const value: ExternalSiteSettings = {
    pagesFolder: normalizeFolder(input.value.pagesFolder),
    filesFolder: normalizeFolder(input.value.filesFolder ?? '') || null,
    refreshMinutes: input.value.refreshMinutes,
  }
  const folders = siteFolders(value)
  if (folders.some(({ folder }) => !folderPath.test(folder))) {
    throw new Error(pathPattern.description)
  }

  if (input.selection === 'nextexplorer') {
    await validateNextexplorer(effects, folders)
    return { selection: 'nextexplorer', value }
  }

  const { id, name } = await validateSharedVolume(
    effects,
    input.value.volume,
    folders,
  )
  return {
    selection: 'shared',
    value: { ...value, volumeId: id, volumeName: name },
  }
}

function websiteConfig(config: string, site: Site) {
  const base = deleteIniKeys(config, 'node', siteConfigKeys)
  if (site.selection === 'local') return base
  const interval = String(site.value.refreshMinutes)
  const values = siteFolders(site.value).flatMap(
    ({ mountpoint, pathKey, intervalKey }) => [
      [pathKey, mountpoint],
      [intervalKey, interval],
    ],
  )
  return setIniValues(base, 'node', Object.fromEntries(values))
}

export const websiteSource = sdk.Action.withInput(
  'website-source',
  {
    name: i18n('Website Source'),
    description: i18n(
      "Serve your node's pages and files from NextExplorer or a shared volume instead of the built-in folders. Changing it restarts Nomad Network if it is running.",
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },
  inputSpec,

  async ({ effects }) => {
    const site = await storeJson.read((s) => s?.site).once()
    if (site?.selection === 'shared') {
      const { volumeId, pagesFolder, filesFolder, refreshMinutes } = site.value
      return {
        site: {
          selection: 'shared' as const,
          value: { volume: volumeId, pagesFolder, filesFolder, refreshMinutes },
        },
      }
    }
    if (site?.selection !== 'nextexplorer') {
      return { site: { selection: 'local' as const, value: {} } }
    }
    const { pagesFolder, filesFolder, refreshMinutes } = site.value
    return {
      site: {
        selection: 'nextexplorer' as const,
        value: { pagesFolder, filesFolder, refreshMinutes },
      },
    }
  },

  async ({ effects, input }) => {
    const config = await nomadnetConfig.read().once()
    if (config === null) {
      throw new Error(
        i18n(
          'Nomad Network has not created its configuration yet. Start the service once, then try again.',
        ),
      )
    }
    const site = await configuredSite(effects, input.site)

    // Config first: main watches `site` in store.json, and the restart that
    // write triggers must find the matching config already on disk.
    await nomadnetConfig.write(effects, websiteConfig(config, site))
    const store = await storeJson.read().once()
    // Written whole, not merged, so switching back to Built-in drops the folders.
    await storeJson.write(effects, { reticulumHub: false, ...store, site })
    return null
  },
)
