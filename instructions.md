# Nomad Network

## Documentation

- [Nomad Network README](https://github.com/markqvist/NomadNet/blob/master/README.md) — upstream overview, features, and community tools for nodes.
- [Reticulum Manual](https://reticulum.network/manual/*) — the networking stack underneath: interfaces, connecting to other networks, transport nodes.

Nomad Network's full user guide is built into the program: open the Web Terminal and choose **Guide** in the top menu.

## What you get on StartOS

- **Web Terminal** — Nomad Network's text interface in your browser: conversations, the page browser, your node's pages, live channels, and network interfaces. It keeps running when you close the tab, so your node stays online and messages keep arriving.
- **Reticulum TCP Server** — an address your own phone, laptop, or a friend's node connects to, so they reach the mesh through your server.
- Out of the box your server **hosts a node** (pages and files) and **routes traffic** for devices that connect to it.
- It can also act as a **propagation node**, holding encrypted messages for you and your peers while you are offline. This is off by default, as in Nomad Network itself: a propagation node pairs with other propagation nodes and solves a proof of work for each one, which keeps every CPU core busy for a while and spins up the fans. Turn it on in **Node Settings** if you want it.

## Getting set up

1. Run **Set Web Terminal Password** when prompted. Save the username (`admin`) and the password it shows you.
2. Start the service, then open the **Web Terminal** interface and sign in with those credentials.
3. Give yourself a name: in the **Network** section, edit **Name** and save.
4. Connect to other people. Your node starts out connected to nobody.
   1. Find an entry point to join: a friend's node, a community you trust, or a public one from [directory.rns.recipes](https://directory.rns.recipes/) or [rmap.world](https://rmap.world/).
   2. Open the **Interfaces** section and add a **TCP Client Interface** with that host and port.
   3. When it says a restart is required, choose **Quit** in the top menu. Nomad Network starts again by itself with the new interface a few seconds later.
5. Run **Node Settings** to give your node a name other people will see.
6. Run **Node Information** to copy your LXMF address and share it with the people you want to hear from.

## Using Nomad Network

### Copying text from the Web Terminal

Nomad Network uses the mouse for its own buttons and lists, so a normal click-and-drag doesn't select text. To select an address or anything else on screen:

- **Windows and Linux:** hold **Shift** while you drag.
- **macOS:** hold **Option** while you drag.

The selection is copied to your clipboard as soon as you release the mouse (a ✂ briefly appears). Paste it anywhere with your usual paste shortcut.

### Connecting your phone or laptop

Point your other Reticulum apps (Sideband, Columba, MeshChat, or Nomad Network on another computer) at this server: add a TCP Client interface using the host and port shown on the **Reticulum TCP Server** interface.

To have your devices pick up messages from this server after coming back online:

1. In **Node Settings**, turn on **Propagation Node** and keep **Host a Node** on.
2. Run **Node Information** and copy the **Propagation Node Address**.
3. Set that address as the propagation node on each device.

If you publish this service through a tunnel to keep your home IP private, send its outbound traffic through that tunnel too. Otherwise the nodes and entry points your server connects to see your home IP. If you use the tunnel for another reason, such as a port your router can't forward, there is nothing to change.

### Connecting through Reticulum Network

If Reticulum Network is installed on this server, run **Reticulum Network** and turn on **Connect to Reticulum Network on This Server**. Your node then reaches everything Reticulum Network is connected to: its peers, the nodes it discovers and your other servers. The interfaces you set up in Nomad Network stay as they are, and you can manage the server's connections in one place, in Reticulum Network.

### Hosting pages and files

Your node serves what you put in its pages and files folders. Open **My Node** in the Web Terminal to write pages in the built-in page editor. The Guide covers the page format (micron) and dynamic pages.

### Hosting your site from NextExplorer

You can keep your pages in NextExplorer instead, and edit them there like any other files.

1. In NextExplorer, create a folder for your pages, for example `nomadnet/pages` in your **Files** location, and put your home page in it as `index.mu`. Optionally create a second folder for files you want to offer for download.
2. Run **Website Source**, choose **NextExplorer**, and enter the folder paths starting with the location name, for example `Files/nomadnet/pages`.
3. Save. Nomad Network restarts and serves your pages from that folder.

Edits to a page show up the next time someone opens it. New or deleted pages show up after the **Rescan Interval** you chose. Nomad Network only reads these folders, so the **My Node** editor can't save pages that live in NextExplorer. To go back to the built-in folders, run **Website Source** again and choose **Built-in**; your built-in pages are still there.

### Hosting your site from a shared volume

A shared volume is a folder on the server, an attached drive or a network share (NAS) that you manage in StartOS and can give to several services. You can serve your pages from one without installing NextExplorer.

1. Open **System → Shared Volumes** and add the volume. Put your pages in a folder in it, for example `nomadnet/pages`, with your home page as `index.mu`. Optionally add a second folder for files to offer for download.
2. On Nomad Network's **Shared Volumes** page, give Nomad Network **Read** access to it. Nomad Network only reads it.
3. Run **Website Source**, choose **Shared volume**, pick the volume and enter the folder paths inside it, for example `nomadnet/pages`.
4. Save. Nomad Network restarts and serves your pages from that folder.

Edits and new pages show up as described above. Shared-volume pages are static: Nomad Network doesn't run files or follow symbolic links in those folders. Keep any dynamic pages in the built-in pages folder.

If the drive or share goes offline, or you remove Nomad Network's access, your node keeps running but serves an empty site until the volume is back; the **Website** check on the service page says why. The volume is backed up on its own in StartOS backups, not with Nomad Network.

### Actions

- **Node Information** — see and copy your display name and your LXMF address (for people to message you). It also shows your node's name and address when hosting is on, and your propagation address when both hosting and propagation are on.
- **Node Settings** — set your node's name, turn hosting or the propagation node on or off, and cap how much disk space stored messages may use. Saving restarts Nomad Network if it is running, which briefly disconnects the Web Terminal.
- **Website Source** — serve your pages and files from folders in NextExplorer or a shared volume, or switch back to the built-in folders.
- **Reticulum Network** — connect Nomad Network to the Reticulum Network service on this server. Saving restarts Nomad Network if it is running.
- **Reset Web Terminal Password** — generate a new password. The old one stops working right away, and Nomad Network restarts if it is running, which briefly disconnects the Web Terminal.
- **Reset Network Configuration** — use this if an interface change stops Nomad Network from starting. It puts the default network settings back, removes every interface you added, and restarts. Your identity, conversations, pages, and files are kept.

## Limitations

- Radio, LoRa (RNode), and serial interfaces can't be used, because the service has no access to the server's USB devices. Use network interfaces such as TCP.
- Every browser tab shows the same terminal screen, so two people typing at once will interfere with each other.
