import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.5.2:6',
  releaseNotes: {
    en_US: `Nomad Network itself stays at 1.5.2.

- New installs no longer run a **propagation node**, matching Nomad Network's own default. A propagation node pairs with other propagation nodes and solves a proof of work for each one, which keeps every CPU core busy for a while and can drive the server's fans to full speed. Turn it on in **Node Settings** if you want your server to hold messages for you and your peers while you are offline.
- Existing installs keep their current setting. To stop the CPU spikes, turn off **Propagation Node** in **Node Settings**.`,
    es_ES: `Nomad Network sigue en la versión 1.5.2.

- Las instalaciones nuevas ya no funcionan como **nodo de propagación**, igual que Nomad Network por defecto. Un nodo de propagación se empareja con otros nodos de propagación y resuelve una prueba de trabajo para cada uno, lo que mantiene ocupados todos los núcleos de la CPU durante un rato y puede poner los ventiladores del servidor al máximo. Actívalo en **Ajustes del nodo** si quieres que tu servidor guarde mensajes para ti y tus pares mientras estáis desconectados.
- Las instalaciones existentes conservan su ajuste actual. Para evitar los picos de CPU, desactiva **Nodo de propagación** en **Ajustes del nodo**.`,
    de_DE: `Nomad Network selbst bleibt bei 1.5.2.

- Neue Installationen betreiben keinen **Propagation-Knoten** mehr, wie es auch Nomad Network standardmäßig hält. Ein Propagation-Knoten koppelt sich mit anderen Propagation-Knoten und löst für jeden einen Proof of Work, der eine Weile alle CPU-Kerne auslastet und die Lüfter des Servers auf volle Drehzahl bringen kann. Schalte ihn in **Knoteneinstellungen** ein, wenn dein Server Nachrichten für dich und deine Peers aufbewahren soll, solange ihr offline seid.
- Bestehende Installationen behalten ihre Einstellung. Um die CPU-Spitzen zu beenden, schalte **Propagation-Knoten** in **Knoteneinstellungen** aus.`,
    pl_PL: `Sam Nomad Network pozostaje w wersji 1.5.2.

- Nowe instalacje nie działają już jako **węzeł propagacyjny**, tak jak domyślnie Nomad Network. Węzeł propagacyjny łączy się w pary z innymi węzłami propagacyjnymi i dla każdego rozwiązuje dowód pracy (proof of work), który przez jakiś czas zajmuje wszystkie rdzenie procesora i może rozkręcić wentylatory serwera na pełne obroty. Włącz go w **Ustawieniach węzła**, jeśli chcesz, by serwer przechowywał wiadomości dla Ciebie i Twoich peerów, gdy jesteście offline.
- Istniejące instalacje zachowują obecne ustawienie. Aby pozbyć się skoków użycia procesora, wyłącz **Węzeł propagacyjny** w **Ustawieniach węzła**.`,
    fr_FR: `Nomad Network reste en version 1.5.2.

- Les nouvelles installations ne font plus tourner de **nœud de propagation**, comme Nomad Network par défaut. Un nœud de propagation s’associe à d’autres nœuds de propagation et résout une preuve de travail pour chacun, ce qui occupe tous les cœurs du processeur pendant un moment et peut faire tourner les ventilateurs du serveur à plein régime. Activez-le dans **Paramètres du nœud** si vous voulez que votre serveur conserve les messages pour vous et vos pairs pendant que vous êtes hors ligne.
- Les installations existantes gardent leur réglage actuel. Pour mettre fin aux pics de processeur, désactivez **Nœud de propagation** dans **Paramètres du nœud**.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
