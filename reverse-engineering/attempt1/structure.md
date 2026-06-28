# Project Structure — Deep Analysis

## 1. Bundler: Webpack

Confirmed via grep: `__webpack_require__` appears 4 times in script.js.
The bundle uses a **module map** — a large object literal where keys are numeric module IDs
and values are factory functions `(module, exports, __webpack_require__) => { ... }`.

Module map starts at approximately **line 92,000** of the formatted script.
Example module IDs found: 1977, 7928, 5628, 3228, 6377, 4832, 9049, 8652, 3618, 2030, 801 …

The Scaffolding entry chunk is at approximately **line 212,879**:
```js
154: function (module, __webpack_exports__, __webpack_require__) { ... }
```

---

## 2. Core Runtime Modules

| Named String | Purpose |
|---|---|
| `scratch-vm` | Scratch Virtual Machine — executes Scratch blocks |
| `scratch-render` | WebGL renderer — draws sprites to canvas |
| `scratch-audioengine` | Audio subsystem |
| `scratch-svg-render` | SVG costume renderer |
| `scratch-font-styles` | CSS font injection |
| `scratch-render-overlays` | DOM overlay container above the canvas |
| `scratch-render-styles` | CSS injected for the render layer |
| `penguinmod` | PenguinMod-specific patches |

The renderer is confirmed at **line 70,001**:
```js
n.enable(), (A.exports = n("scratch-render"));
```

---

## 3. Key Class Names (minified, from `class X` scan)

The bundle uses **single- and double-letter minified class names** (A, B, C … AA, AB …).
Notable constructors found via `this.X = new Y` pattern:

| Field | Type | Hint |
|---|---|---|
| `this.audioContext` | `AudioContext` | Web Audio API |
| `this.audioEngine` | `Q` | Scratch audio engine wrapper |
| `this.audioPlayer` | `Audio` | HTML5 Audio element |
| `this.boundingBox` | `Dn` | Sprite/costume bounding box |
| `this.compilingProcedures` | `Map` | Scratch procedure compiler |
| `this._connectionPromise` | `Promise` | Cloud WebSocket connection |
| `this.runtime` | (implicit) | Scratch Runtime |
| `this.vm` | (implicit) | Virtual Machine |
| `this.overlayContainer` | (div) | `.scratch-render-overlays` div |

---

## 4. Exposed Hardware Extensions (unused in game)

These Scratch hardware extensions are compiled into the bundle but not actively loaded:

| Extension ID | Hardware |
|---|---|
| `wedo2` | LEGO WeDo 2.0 |
| `microbit` | BBC micro:bit |
| `ev3` | LEGO MINDSTORMS EV3 |
| `boost` | LEGO BOOST |
| `gdxfor` | Go Direct Force & Acceleration |

---

## 5. Window Globals (Injection Points)

The init script in `index.html` exposes these on `window`:

```js
window.scaffolding   // Scaffolding instance — controls layout, buttons, cloud
window.vm            // Scratch VirtualMachine — access blocks, sprites, runtime
window.Scratch = {
  vm,
  renderer,          // scratch-render WebGLRenderer
  audioEngine,       // scratch-audioengine AudioEngine
  bitmapAdapter,     // v2 bitmap adapter
  videoProvider,     // video IO device provider
}
```

Use these from the browser console or from a `<script>` tag injected after `script.js`.

---

## 6. Scaffolding Configuration

Set in `index.html` before project load:

```js
scaffolding.width = 480;
scaffolding.height = 360;
scaffolding.resizeMode = "stretch";        // canvas stretches to fill window
scaffolding.editableLists = false;
scaffolding.usePackagedRuntime = true;
vm.runtime.isPackagedProject = true;
vm.runtime.extensionRuntimeOptions.javascriptUnsandboxed = true;
vm.runtime.isProjectPermissionManagerDisabled = true;
```

Username format: `player####` (4 random digits, set before project loads).

---

## 7. Cloud Networking

Provider: `Scaffolding.Cloud.WebSocketProvider`  
Project ID string: `p4-@IsometricCraft Beta v1.2.1.2 (Andy's version).pmp`

WebSocket endpoints (tried in order):
1. `wss://clouddata.turbowarp.org`
2. `wss://clouddata.turbowarp.xyz`

See `cloud-variables.md` for all cloud variable names.

---

## 8. Asset Loading

```
./assets/project.json      ← main Scratch project data (XHR, arraybuffer)
./assets/<assetId>.<ext>   ← images (png/svg), sounds (wav/mp3), fonts
```

Progress tracking:
- 0.0 → 0.1 : startup
- 0.1 → 0.2 : XHR project.json download
- 0.2 → 0.98: asset loading
- 1.0        : complete, loading screen hidden

---

## 9. Render Overlay DOM Structure

At runtime the engine injects:
```html
<div class="scratch-render-overlays">
  <!-- speech bubbles, ask inputs, monitor overlays go here -->
</div>
<style class="scratch-render-styles">…</style>
```

To add a custom HUD on top:
```js
const hud = document.createElement('div');
hud.id = 'custom-hud';
hud.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;';
document.getElementById('app').appendChild(hud);
```

---

## 10. Auto-start Behaviour

The project auto-starts (green flag fires immediately on load):
```js
if (true) {
  scaffolding.start();   // ← hardcoded true — always auto-starts
}
```

The `vm.runtime.on("PROJECT_RUN_STOP", () => { window.close(); })` call means
the game window closes when the project stops — override this to prevent it:
```js
vm.runtime.removeAllListeners("PROJECT_RUN_STOP");
```
