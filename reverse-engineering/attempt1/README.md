# Reverse Engineering — Attempt 1
## IsometricCraft Beta v1.2.1.2 (Andy's version)

---

## What Was Done

| Step | Tool | Result |
|------|------|--------|
| 1 | Bundler identification (grep) | Webpack confirmed |
| 2 | `npx prettier --write script.raw.js` | 125 lines → 213,897 lines |
| 3 | `js-deobfuscator` | Failed (parser error at complex syntax) |
| 4 | Manual structural analysis (grep) | See below |

---

## Files in This Folder

| File | Description |
|------|-------------|
| `script.raw.js` | Prettier-formatted version of script.js (213,897 lines, readable) |
| `index.raw.html` | Prettier-formatted version of index.html |
| `README.md` | This file — top-level analysis |
| `structure.md` | Deep breakdown of systems, modules, and globals |
| `cloud-variables.md` | All cloud variables found in the project |
| `custom-overlay-example.js` | Example overlay/HUD injection script |

---

## Quick Summary

- **Engine**: PenguinMod Packager (Scaffolding runtime), wrapping the Scratch VM
- **Bundler**: Webpack (4 uses of `__webpack_require__`)
- **Renderer**: `scratch-render` (WebGL via TWGL.js + Three.js)
- **Audio**: `scratch-audioengine`
- **Networking**: WebSocket cloud data via `clouddata.turbowarp.org`
- **Canvas size**: 480×360, stretched to fill browser window
- **Key globals exposed**: `window.vm`, `window.scaffolding`, `window.Scratch`

---

## Entry Point Flow

```
index.html
  └─ loads script.js (Webpack bundle, 4.2 MB)
  └─ inline <script>:
       new Scaffolding.Scaffolding()
       → scaffolding.setup() + appendTo(#app)
       → scaffolding.addCloudProvider(WebSocketProvider)
       → vm.extensionManager.loadExtensionURL(...)
  └─ getProjectData()
       → XHR to ./assets/project.json
  └─ scaffolding.loadProject(projectData)
  └─ scaffolding.start()   ← green flag auto-fires
```

---

## How to Modify Safely

See `structure.md` for system details.
See `custom-overlay-example.js` for a working injection template.

**Golden rule**: never edit `script.raw.js` for behaviour changes.
Inject everything via `index.html` or a separate JS file loaded after `script.js`.
