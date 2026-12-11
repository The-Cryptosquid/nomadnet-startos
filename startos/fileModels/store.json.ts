import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

const localSite = { selection: 'local' as const, value: {} }

export const siteRescan = { default: 5, min: 1, max: 1440 }

const externalSiteShape = z.looseObject({
  pagesFolder: z.string(),
  filesFolder: z.string().nullable().catch(null),
  refreshMinutes: z
    .number()
    .int()
    .min(siteRescan.min)
    .catch(siteRescan.default),
})

const siteShape = z
  .union([
    z.looseObject({
      selection: z.literal('local'),
      value: z.looseObject({}),
    }),
    z.looseObject({
      selection: z.literal('nextexplorer'),
      value: externalSiteShape,
    }),
    // Folders in a StartOS shared volume granted to Nomad Network: the grant's
    // stable id, its name when chosen (for messages; the live name wins when
    // known) and the folders inside it.
    z.looseObject({
      selection: z.literal('shared'),
      value: externalSiteShape.extend({
        volumeId: z.string(),
        volumeName: z.string(),
      }),
    }),
  ])
  .catch(localSite)

const shape = z.looseObject({
  // Credential for the reverse-proxy auth gate on the web terminal (interfaces.ts).
  uiPassword: z.string().optional().catch(undefined),
  // Where the node's pages and files come from (actions/websiteSource.ts).
  site: siteShape,
  // Connect to Reticulum Network on this server (actions/reticulumNetwork.ts).
  reticulumHub: z.boolean().catch(false),
})

export type Site = z.infer<typeof siteShape>
export type ExternalSiteSettings = z.infer<typeof externalSiteShape>

export const storeJson = FileHelper.json(
  { base: sdk.volumes.main, subpath: './store.json' },
  shape,
)
