import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { rnsPort, ttydCommand, ttydPort } from './utils'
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

  if (!health) return daemons
  return daemons.addHealthCheck('website', {
    ready: {
      display: i18n('Website'),
      gracePeriod: 0,
      trigger: sdk.trigger.onceTrigger,
      fn: () => health,
    },
    requires: ['nomadnet'],
  })
})
