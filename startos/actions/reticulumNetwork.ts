import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

const inputSpec = InputSpec.of({
  connect: Value.toggle({
    name: i18n('Connect to Reticulum Network on This Server'),
    description: i18n(
      'Add Reticulum Network, installed on this server, as one of Nomad Network’s interfaces. Your node then reaches everything Reticulum Network is connected to: its peers, the nodes it discovers and your other servers. The interfaces you set up in Nomad Network stay as they are.',
    ),
    default: false,
  }),
})

export const reticulumNetwork = sdk.Action.withInput(
  'reticulum-network',
  {
    name: i18n('Reticulum Network'),
    description: i18n(
      'Connect Nomad Network to the Reticulum Network service on this server. Saving restarts Nomad Network if it is running.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },
  inputSpec,
  async () => ({
    connect: (await storeJson.read((s) => s?.reticulumHub).once()) ?? false,
  }),
  // main.ts reads it reactively: saving restarts Nomad Network.
  async ({ effects, input }) => {
    await storeJson.merge(effects, { reticulumHub: input.connect })
  },
)
