import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.5.2:2',
  releaseNotes: {
    en_US: `Packaging update; Nomad Network itself stays at 1.5.2.

- Requires StartOS 0.4.3 or later
- Port 4242 now accepts TCP only; it no longer opens UDP
- Fixes package commands that could hang until they timed out
- Stopping the service no longer waits for a health check in progress`,
    es_ES: `Actualización del paquete; Nomad Network sigue en la versión 1.5.2.

- Requiere StartOS 0.4.3 o posterior
- El puerto 4242 ahora solo acepta TCP; ya no abre UDP
- Corrige comandos del paquete que podían quedarse colgados hasta agotar su tiempo de espera
- Detener el servicio ya no espera a que termine una comprobación de estado en curso`,
    de_DE: `Paketaktualisierung; Nomad Network selbst bleibt bei 1.5.2.

- Erfordert StartOS 0.4.3 oder neuer
- Port 4242 nimmt nur noch TCP an und öffnet kein UDP mehr
- Behebt Paketbefehle, die bis zu ihrem Zeitlimit hängen bleiben konnten
- Das Stoppen des Dienstes wartet nicht mehr auf eine laufende Zustandsprüfung`,
    pl_PL: `Aktualizacja pakietu; sam Nomad Network pozostaje w wersji 1.5.2.

- Wymaga StartOS 0.4.3 lub nowszego
- Port 4242 przyjmuje teraz tylko TCP i nie otwiera już UDP
- Naprawia polecenia pakietu, które mogły zawiesić się aż do upływu limitu czasu
- Zatrzymanie usługi nie czeka już na trwające sprawdzanie stanu`,
    fr_FR: `Mise à jour du paquet ; Nomad Network reste en version 1.5.2.

- Nécessite StartOS 0.4.3 ou version ultérieure
- Le port 4242 n'accepte plus que le TCP et n'ouvre plus d'UDP
- Corrige des commandes du paquet qui pouvaient rester bloquées jusqu'à leur délai d'expiration
- L'arrêt du service n'attend plus la fin d'une vérification d'état en cours`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
