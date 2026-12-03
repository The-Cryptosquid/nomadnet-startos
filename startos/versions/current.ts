import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.5.2:0',
  releaseNotes: {
    en_US:
      'Updated Nomad Network to 1.5.2, with Reticulum 1.6.2 and LXMF 1.3.2. Network stamps are now fully enforced, and LXMF stamps use the same format as Reticulum, so a given cost now takes less work than before. New installs default to a propagation cost of 23 and an inbound message stamp cost of 20. Existing nodes keep their current values; to match the new defaults, raise propagation_cost in the [node] section and required_stamp_cost in the [client] section of the text UI Config page. The browser can now also open pages that a node serves as plain files.',
    es_ES:
      'Nomad Network actualizado a 1.5.2, con Reticulum 1.6.2 y LXMF 1.3.2. Los sellos de red ahora se exigen por completo, y los sellos de LXMF usan el mismo formato que Reticulum, así que un mismo coste requiere ahora menos trabajo que antes. Las instalaciones nuevas usan por defecto un coste de propagación de 23 y un coste de sello para mensajes entrantes de 20. Los nodos existentes conservan sus valores actuales; para igualar los nuevos valores por defecto, aumenta propagation_cost en la sección [node] y required_stamp_cost en la sección [client] de la página Config de la interfaz de texto. El navegador ahora también puede abrir páginas que un nodo sirve como archivos simples.',
    de_DE:
      'Nomad Network auf 1.5.2 aktualisiert, mit Reticulum 1.6.2 und LXMF 1.3.2. Netzwerk-Stamps werden jetzt vollständig durchgesetzt, und LXMF-Stamps verwenden dasselbe Format wie Reticulum, sodass dieselben Kosten jetzt weniger Rechenarbeit erfordern als zuvor. Neuinstallationen verwenden standardmäßig Propagationskosten von 23 und Stamp-Kosten von 20 für eingehende Nachrichten. Bestehende Knoten behalten ihre aktuellen Werte; um die neuen Standardwerte zu übernehmen, erhöhe propagation_cost im Abschnitt [node] und required_stamp_cost im Abschnitt [client] der Config-Seite der Textoberfläche. Der Browser kann jetzt auch Seiten öffnen, die ein Knoten als einfache Dateien ausliefert.',
    pl_PL:
      'Zaktualizowano Nomad Network do 1.5.2, z Reticulum 1.6.2 i LXMF 1.3.2. Znaczniki sieciowe (stamps) są teraz w pełni egzekwowane, a znaczniki LXMF używają tego samego formatu co Reticulum, więc ten sam koszt wymaga teraz mniej pracy niż wcześniej. Nowe instalacje domyślnie używają kosztu propagacji 23 i kosztu znacznika dla wiadomości przychodzących 20. Istniejące węzły zachowują obecne wartości; aby dopasować je do nowych domyślnych, zwiększ propagation_cost w sekcji [node] i required_stamp_cost w sekcji [client] na stronie Config interfejsu tekstowego. Przeglądarka potrafi teraz także otwierać strony, które węzeł udostępnia jako zwykłe pliki.',
    fr_FR:
      "Nomad Network mis à jour vers 1.5.2, avec Reticulum 1.6.2 et LXMF 1.3.2. Les tampons réseau sont désormais pleinement exigés, et les tampons LXMF utilisent le même format que Reticulum : un même coût demande donc moins de calcul qu'auparavant. Les nouvelles installations utilisent par défaut un coût de propagation de 23 et un coût de tampon de 20 pour les messages entrants. Les nœuds existants conservent leurs valeurs actuelles ; pour adopter les nouvelles valeurs par défaut, augmentez propagation_cost dans la section [node] et required_stamp_cost dans la section [client] de la page Config de l'interface texte. Le navigateur peut désormais aussi ouvrir les pages qu'un nœud sert sous forme de simples fichiers.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
