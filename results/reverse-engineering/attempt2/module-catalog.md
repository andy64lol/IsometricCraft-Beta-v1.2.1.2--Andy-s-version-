# Module Catalog — All 560 Webpack Modules

Sorted by file size (largest = most important).
All files are in `webcrack-out/` and are Prettier-formatted.

---

## Tier 1 — Core Libraries (>100 KB)

| Module | Size | Library / Purpose |
|--------|------|-------------------|
| `deobfuscated.js` | 8.4 MB | Full bundle in one file (webcrack output) |
| `290.js` | 1.7 MB | **IsometricCraft game extension** — nested webpack bundle, game-specific logic |
| `0.js` | 978 KB | **Three.js r153** — 3D renderer (MIT license) |
| `433.js` | 253 KB | Nested bundle — likely JSZip internals or additional game code |
| `33.js` | 219 KB | **JSZip 3.x** — zip file read/write (Buffer + base64 encode/decode) |
| `395.js` | 172 KB | **matter-js 0.20.0** — 2D physics engine (MIT, by @liabru) |
| `19.js` | 143 KB | **TWGL.js 4.4.0** — WebGL helper library (MIT, Gregg Tavares) |
| `106.js` | 96 KB | **Locale / language map** — `menuMap` with ~30 language codes |
| `41.js` | 100 KB | Utility bundle — likely Browserify-wrapped Node.js polyfills |

---

## Tier 2 — Scratch / PenguinMod Core (40–100 KB)

| Module | Size | Library / Purpose |
|--------|------|-------------------|
| `index.js` | 56 KB | **Scaffolding entry point** — exports VM, Renderer, AudioEngine, JSZip, Storage |
| `152.js` | 42 KB | **Scratch VM core** (`VirtualMachine` class) |
| `482.js` | 43 KB | **scratch-render** — WebGL renderer class |
| `173.js` | 41 KB | Scratch VM support module (object spread helpers + VM logic) |
| `68.js` | 76 KB | **PenguinMod extension** — BlockType + ArgumentType heavy |
| `417.js` | 73 KB | **PenguinMod compositing extension** — `globalCompositeOperation`, blend modes |
| `413.js` | 59 KB | **PenguinMod extension** — BlockType, ArgumentType, Cast, SandboxRunner |
| `425.js` | 51 KB | **PenguinMod extension** — BlockType, ArgumentType, SandboxRunner |
| `299.js` | 49 KB | **Scratch extension** — uses BlockType, ArgumentType, Cast |
| `283.js` | 56 KB | Nested bundle (Browserify-style) |

---

## Tier 3 — Three.js Add-ons and Renderers (30–80 KB)

| Module | Size | Library / Purpose |
|--------|------|-------------------|
| `558.js` | 77 KB | **fflate** — fast compression; creates Worker blobs; imports Three.js |
| `332.js` | 71 KB | **Three.js BufferGeometryUtils** — imports `0.js` + `60.js` (MikkTSpace tangents) |
| `398.js` | 75 KB | **ExpantaNum** — arbitrary-precision number library |
| `66.js` | 65 KB | Three.js geometry/shader module |
| `45.js` | 37 KB | Three.js scene/object module |
| `107.js` | 69 KB | Scratch VM / runtime helper module |
| `60.js` | ? | Three.js BufferGeometryUtils (MikkTSpace) |

---

## Tier 4 — Security and Validation

| Module | Size | Library / Purpose |
|--------|------|-------------------|
| `77.js` | 38 KB | **DOMPurify 2.5.9** — HTML sanitizer (Apache 2.0 + MPL 2.0) |
| `556.js` | 55 KB | AssertionError / ValidationError — assertion utility |

---

## Tier 5 — Data / Assets

| Module | Size | Library / Purpose |
|--------|------|-------------------|
| `334.js` | 52 KB | PNG base64 — embedded image asset (data:image/png;base64,…) |
| `543.js` | 28 KB | Nested Scratch project JSON — `nested: { project: { … } }` |

---

## Tier 6 — Node.js Browser Polyfills

| Module | Size | Library / Purpose |
|--------|------|-------------------|
| `23.js` | 31 KB | **buffer** — Node.js Buffer for browser |
| `14.js` | small | global / process polyfill |
| `156.js` | small | setImmediate polyfill |
| `48.js` | small | process polyfill |

---

## Tier 7 — Scratch VM Sub-modules

| Module | Size | Library / Purpose |
|--------|------|-------------------|
| `1.js` | small | **BlockType** constants |
| `2.js` | small | **Cast** — type casting utilities |
| `3.js` | small | **ArgumentType** constants |
| `4.js` | small | Scratch utilities |
| `5.js` | small | Runtime constants |
| `6.js` | small | Extension registration helper |
| `9.js` | small | Color utilities |
| `10.js` | small | Math utilities |
| `12.js` | small | Variable/list utilities |

---

## Entry Chain

```
index.js
  ├── ./93.js  → ./152.js   = Scratch VM
  ├── ./94.js  → ./482.js   = scratch-render (Renderer)
  ├── ./95.js  → ./544.js   = scratch-audioengine
  ├── ./146.js              = Storage base class
  └── ./39.js  → ./33.js   = JSZip
```

---

## Notes

- Module numbers are Webpack numeric IDs, not meaningful names — use this catalog to map them
- `290.js` is itself a nested Webpack/Browserify bundle and likely contains the custom IsometricCraft Scratch extension (the game's game logic exposed as Scratch blocks)
- Modules `1.js`, `2.js`, `3.js` (BlockType, Cast, ArgumentType) are required by nearly every extension module — they are the Scratch extension API surface
