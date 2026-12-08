# GOXO CLOUD (Tauri 2 desktop shell)

Status: UNTESTED. Written in a Linux sandbox with no internet, so it was never compiled and no .exe was produced.
The UI in src/index.html is the same as the published preview. Cloud streaming, store connections,
uploads, catalog artwork and the backend are NOT implemented.

## Get the Setup.exe without installing anything (recommended for a weak PC)
1. Create a GitHub repository and upload this folder.
2. Open Actions > build-windows > Run workflow (or push to main).
3. Download the artifact GOXO-CLOUD-Setup (contains GOXO CLOUD_0.1.0_x64-setup.exe).

## Build locally on Windows 10/11
1. Install Node.js 20+, Rust (rustup, MSVC toolchain) and Visual Studio Build Tools ("Desktop development with C++").
2. In this folder:
   npm install
   npm run icons
   npm run build
3. Installer: src-tauri/target/release/bundle/nsis/GOXO CLOUD_0.1.0_x64-setup.exe
WebView2 is built into Windows 11 and is installed by the Tauri installer on Windows 10 if missing.

## Works in the desktop app
Frameless window with working minimize/maximize/close and drag, sidebar and 16 pages, catalog of 58 titles
(names, genres, year, developer), search, filters, sorting, pagination, favorites (saved locally),
graphics presets Low/Balanced/Ultra, 3D on/off, reduced-motion support.

## Not implemented yet
Real cover art and screenshots (needs RAWG/IGDB/Steam keys and a fetch layer), Steam/Epic/Ubisoft/Xbox sign-in,
uploads, backend (auth, PostgreSQL, roles), cloud streaming, installer code signing, auto-update.

## Cloud infrastructure required
- GPU Windows hosts (e.g. AWS g4dn/g5, Azure NV-series) with NVIDIA drivers and a streaming host
  (Sunshine/Moonlight protocol or a WebRTC capture and encode service).
- Session allocator API (queueing, machine assignment, reconnection, teardown) and a PostgreSQL database.
- TURN/STUN servers (e.g. coturn) and low-latency regions near users.
- Input forwarding for keyboard, mouse and controller in the client.
- Isolated, ephemeral VMs per session for installing user-owned games; never run uploads on the API server.
- Each store's own licensing and API terms (Steam, Epic, Ubisoft, Xbox) and legal clearance for streaming owned games.
