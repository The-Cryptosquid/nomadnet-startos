import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.5.1:0',
  releaseNotes: {
    en_US:
      'Updated Nomad Network to 1.5.1, with Reticulum 1.6.1 and LXMF 1.3.1. Network stamps are now generated and sent by default: the first start after the update can use noticeable CPU for a minute or two while your addresses get their one-time stamps. Peers now need a link stamp to connect to your node; the cost (default 17.8) and stamp values can be changed in the [node] and [client] sections of the text UI Config page.',
    es_ES:
      'Nomad Network actualizado a 1.5.1, con Reticulum 1.6.1 y LXMF 1.3.1. Los sellos de red ahora se generan y envían por defecto: el primer inicio tras la actualización puede usar bastante CPU durante uno o dos minutos mientras tus direcciones obtienen su sello único. Los pares ahora necesitan un sello de enlace para conectarse a tu nodo; el coste (17,8 por defecto) y los valores de sello se pueden cambiar en las secciones [node] y [client] de la página Config de la interfaz de texto.',
    de_DE:
      'Nomad Network auf 1.5.1 aktualisiert, mit Reticulum 1.6.1 und LXMF 1.3.1. Netzwerk-Stamps werden jetzt standardmäßig erzeugt und gesendet: Der erste Start nach dem Update kann ein bis zwei Minuten spürbar CPU beanspruchen, während deine Adressen ihren einmaligen Stamp erhalten. Gegenstellen brauchen jetzt einen Link-Stamp, um sich mit deinem Knoten zu verbinden; die Kosten (Standard 17,8) und Stamp-Werte lassen sich in den Abschnitten [node] und [client] der Config-Seite der Textoberfläche ändern.',
    pl_PL:
      'Zaktualizowano Nomad Network do 1.5.1, z Reticulum 1.6.1 i LXMF 1.3.1. Znaczniki sieciowe (stamps) są teraz domyślnie generowane i wysyłane: pierwsze uruchomienie po aktualizacji może przez minutę lub dwie wyraźnie obciążać CPU, gdy Twoje adresy otrzymują jednorazowe znaczniki. Węzły zdalne potrzebują teraz znacznika łącza, aby połączyć się z Twoim węzłem; koszt (domyślnie 17,8) i wartości znaczników można zmienić w sekcjach [node] i [client] na stronie Config interfejsu tekstowego.',
    fr_FR:
      "Nomad Network mis à jour vers 1.5.1, avec Reticulum 1.6.1 et LXMF 1.3.1. Les tampons réseau sont désormais générés et émis par défaut : le premier démarrage après la mise à jour peut solliciter nettement le processeur pendant une à deux minutes, le temps que vos adresses obtiennent leur tampon unique. Les pairs ont désormais besoin d'un tampon de lien pour se connecter à votre nœud ; le coût (17,8 par défaut) et les valeurs de tampon se modifient dans les sections [node] et [client] de la page Config de l'interface texte.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
