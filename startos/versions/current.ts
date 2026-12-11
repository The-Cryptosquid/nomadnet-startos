import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.5.2:5',
  releaseNotes: {
    en_US: `Nomad Network itself stays at 1.5.2.

- **Website Source** can now serve your node's pages and files from a shared volume: a folder on the server, an attached drive or a network share, without NextExplorer. Grant the volume to Nomad Network on its **Shared Volumes** page (Read access is enough), then choose it in **Website Source**.
- Safer shared volumes, after Start9's review: a missing folder or an offline volume no longer keeps the node from starting, and pages from a shared volume are served as static content: nothing on it is run and links on it are not followed.
- New **Connect to Reticulum Network on This Server** action: your node reaches everything the Reticulum Network service on this server is connected to: its peers, the nodes it discovers and your other servers.`,
    es_ES: `Nomad Network sigue en la versión 1.5.2.

- **Origen del sitio web** ahora puede servir las páginas y archivos de tu nodo desde un volumen compartido: una carpeta del servidor, una unidad conectada o una carpeta compartida en red, sin NextExplorer. Concede el volumen a Nomad Network en su página **Volúmenes compartidos** (basta con acceso de Lectura) y elígelo en **Origen del sitio web**.
- Volúmenes compartidos más seguros, tras la revisión de Start9: una carpeta que falta o un volumen desconectado ya no impiden que el nodo arranque, y las páginas de un volumen compartido se sirven como contenido estático: no se ejecuta nada de él ni se siguen sus enlaces.
- Nueva acción **Conectar a Red Reticulum en este servidor**: tu nodo llega a todo aquello a lo que está conectado el servicio Red Reticulum de este servidor: sus pares, los nodos que descubre y tus otros servidores.`,
    de_DE: `Nomad Network selbst bleibt bei 1.5.2.

- **Website-Quelle** kann die Seiten und Dateien deines Knotens jetzt aus einem freigegebenen Volume ausliefern: einem Ordner auf dem Server, einem angeschlossenen Laufwerk oder einer Netzwerkfreigabe, ohne NextExplorer. Gib das Volume auf der Seite **Freigegebene Volumes** von Nomad Network frei (Lesen genügt) und wähle es dann in **Website-Quelle**.
- Sicherere freigegebene Volumes nach dem Review von Start9: Ein fehlender Ordner oder ein Volume, das offline ist, verhindert den Start des Knotens nicht mehr, und Seiten aus einem freigegebenen Volume werden als statische Inhalte ausgeliefert: Nichts darauf wird ausgeführt, und Links darauf werden nicht verfolgt.
- Neue Aktion **Mit Reticulum Network auf diesem Server verbinden**: Dein Knoten erreicht alles, womit der Dienst Reticulum Network auf diesem Server verbunden ist: seine Peers, die Knoten, die er entdeckt, und deine anderen Server.`,
    pl_PL: `Sam Nomad Network pozostaje w wersji 1.5.2.

- **Źródło strony** może teraz udostępniać strony i pliki Twojego węzła z woluminu współdzielonego: folderu na serwerze, podłączonego dysku lub udziału sieciowego, bez NextExplorer. Udostępnij wolumin usłudze Nomad Network na jej stronie **Woluminy współdzielone** (wystarczy dostęp Odczyt), a potem wybierz go w **Źródło strony**.
- Bezpieczniejsze woluminy współdzielone po przeglądzie Start9: brakujący folder lub wolumin offline nie blokuje już uruchomienia węzła, a strony z woluminu współdzielonego są serwowane jako treść statyczna: nic z niego nie jest uruchamiane, a linki na nim nie są śledzone.
- Nowa akcja **Połącz z Reticulum Network na tym serwerze**: Twój węzeł dociera do wszystkiego, z czym połączona jest usługa Reticulum Network na tym serwerze: jej peerów, odkrytych węzłów i Twoich innych serwerów.`,
    fr_FR: `Nomad Network reste en version 1.5.2.

- **Source du site** peut désormais servir les pages et fichiers de votre nœud depuis un volume partagé : un dossier du serveur, un disque connecté ou un partage réseau, sans NextExplorer. Accordez le volume à Nomad Network sur sa page **Volumes partagés** (l'accès Lecture suffit), puis choisissez-le dans **Source du site**.
- Volumes partagés plus sûrs, après la revue de Start9 : un dossier manquant ou un volume hors ligne n'empêche plus le nœud de démarrer, et les pages d'un volume partagé sont servies comme contenu statique : rien n'y est exécuté et ses liens ne sont pas suivis.
- Nouvelle action **Se connecter à Reticulum Network sur ce serveur** : votre nœud atteint tout ce à quoi le service Reticulum Network de ce serveur est connecté : ses pairs, les nœuds qu'il découvre et vos autres serveurs.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
