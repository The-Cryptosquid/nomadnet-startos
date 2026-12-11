import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.5.2:3',
  releaseNotes: {
    en_US: `Nomad Network itself stays at 1.5.2.

- **Website Source** can now serve your node's pages and files from a shared volume: a folder on the server, an attached drive or a network share, without NextExplorer. Grant the volume to Nomad Network on its **Shared Volumes** page (Read access is enough), then choose it in **Website Source**.`,
    es_ES: `Nomad Network sigue en la versión 1.5.2.

- **Origen del sitio web** ahora puede servir las páginas y archivos de tu nodo desde un volumen compartido: una carpeta del servidor, una unidad conectada o una carpeta compartida en red, sin NextExplorer. Concede el volumen a Nomad Network en su página **Volúmenes compartidos** (basta con acceso de Lectura) y elígelo en **Origen del sitio web**.`,
    de_DE: `Nomad Network selbst bleibt bei 1.5.2.

- **Website-Quelle** kann die Seiten und Dateien deines Knotens jetzt aus einem freigegebenen Volume ausliefern: einem Ordner auf dem Server, einem angeschlossenen Laufwerk oder einer Netzwerkfreigabe, ohne NextExplorer. Gib das Volume auf der Seite **Freigegebene Volumes** von Nomad Network frei (Lesen genügt) und wähle es dann in **Website-Quelle**.`,
    pl_PL: `Sam Nomad Network pozostaje w wersji 1.5.2.

- **Źródło strony** może teraz udostępniać strony i pliki Twojego węzła z woluminu współdzielonego: folderu na serwerze, podłączonego dysku lub udziału sieciowego, bez NextExplorer. Udostępnij wolumin usłudze Nomad Network na jej stronie **Woluminy współdzielone** (wystarczy dostęp Odczyt), a potem wybierz go w **Źródło strony**.`,
    fr_FR: `Nomad Network reste en version 1.5.2.

- **Source du site** peut désormais servir les pages et fichiers de votre nœud depuis un volume partagé : un dossier du serveur, un disque connecté ou un partage réseau, sans NextExplorer. Accordez le volume à Nomad Network sur sa page **Volumes partagés** (l'accès Lecture suffit), puis choisissez-le dans **Source du site**.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
