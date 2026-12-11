import { rnsConfig } from './fileModels/rnsConfig'
import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import {
  hubSectionName,
  reticulumHub,
  rnsPort,
  setInterfaceSection,
  ttydCommand,
  ttydPort,
} from './utils'
import { prepareWebsite } from './website'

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
  // Reticulum Network on this server
  // ==================================
  // One interface in the user's Reticulum config, kept in step with the
  // switch and with Reticulum Network's bridge address; nothing else changes.
  const useHub = !!(await storeJson.read((s) => s?.reticulumHub).const(effects))
  const hubAddress = useHub
    ? await sdk.host.getBridgeAddress(effects, reticulumHub).const()
    : null
  const config = await rnsConfig.read().once()
  if (config !== null) {
    const at = hubAddress?.lastIndexOf(':') ?? -1
    const next = setInterfaceSection(
      config,
      hubSectionName,
      hubAddress
        ? {
            type: 'TCPClientInterface',
            enabled: 'yes',
            target_host: hubAddress.slice(0, at),
            target_port: hubAddress.slice(at + 1),
          }
        : null,
    )
    if (next !== config) await rnsConfig.write(effects, next)
  }

  const site = await storeJson.read((s) => s?.site).const(effects)
  const { sub, siteDirs, health } = await prepareWebsite(
    effects,
    site ?? undefined,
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

  const withHub = !useHub
    ? daemons
    : daemons.addHealthCheck('reticulum-network', {
        ready: {
          display: i18n('Reticulum Network'),
          fn: () =>
            hubAddress
              ? {
                  result: 'success',
                  message: i18n('Connected through Reticulum Network'),
                }
              : {
                  result: 'failure',
                  message: i18n(
                    'Reticulum Network is not installed on this server. Install it, or turn off Connect to Reticulum Network.',
                  ),
                },
        },
        requires: ['nomadnet'],
      })

  if (!health) return withHub
  return withHub.addHealthCheck('website', {
    ready: {
      display: i18n('Website'),
      gracePeriod: 0,
      trigger: sdk.trigger.onceTrigger,
      fn: () => health,
    },
    requires: ['nomadnet'],
  })
})
