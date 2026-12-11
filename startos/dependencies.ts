import { storeJson } from './fileModels/store.json'
import { sdk } from './sdk'

export const dependencies = sdk.Dependencies.of()
  .addDependency(
    sdk.Dependency.optional('nextexplorer', {
      description: {
        en_US:
          'Serves your node’s pages and files from folders you manage in NextExplorer',
        es_ES:
          'Sirve las páginas y archivos de tu nodo desde carpetas que gestionas en NextExplorer',
        de_DE:
          'Liefert die Seiten und Dateien deines Knotens aus Ordnern aus, die du in NextExplorer verwaltest',
        pl_PL:
          'Udostępnia strony i pliki Twojego węzła z folderów zarządzanych w NextExplorer',
        fr_FR:
          'Sert les pages et fichiers de votre nœud depuis des dossiers que vous gérez dans NextExplorer',
      },
      metadata: {
        title: 'NextExplorer',
        icon: 'https://raw.githubusercontent.com/Start9Labs/nextexplorer-startos/04f7ecbfc31ad2205e0222dd7568fb881aa06c79/icon.svg',
      },
      // The same floor Start9 Pages and Audiobookshelf mount NextExplorer's
      // `data` volume against.
      versionRange: '>=2.2.7:0',
      // Only its files are needed, not the running service.
      kind: 'exists',
      enabled: async ({ effects }) =>
        (await storeJson.read((s) => s?.site.selection).const(effects)) ===
        'nextexplorer',
    }),
  )
  .addDependency(
    sdk.Dependency.optional('reticulum', {
      description: {
        en_US:
          'Connects your node to everything Reticulum Network on this server is connected to',
        es_ES:
          'Conecta tu nodo a todo aquello a lo que está conectada Red Reticulum en este servidor',
        de_DE:
          'Verbindet deinen Knoten mit allem, womit Reticulum Network auf diesem Server verbunden ist',
        pl_PL:
          'Łączy Twój węzeł ze wszystkim, z czym połączona jest usługa Reticulum Network na tym serwerze',
        fr_FR:
          'Relie votre nœud à tout ce à quoi Reticulum Network est connecté sur ce serveur',
      },
      metadata: {
        title: 'Reticulum Network',
        icon: 'https://raw.githubusercontent.com/markqvist/Reticulum/f62d9946ac612fffe7e239a6d6d0bbb90ffa9b96/docs/source/graphics/rns_logo_512.png',
      },
      // The release that became the server's Reticulum hub, serving host
      // 'peer-multi' on 4242 for apps like this one.
      versionRange: '>=1.6.2:3',
      kind: 'running',
      healthChecks: [],
      enabled: async ({ effects }) =>
        !!(await storeJson.read((s) => s?.reticulumHub).const(effects)),
    }),
  )
