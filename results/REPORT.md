# IsometricCraft — Reverse Engineering Report

**Date:** June 28, 2026  
**Subject:** IsometricCraft Beta v1.2.1.2 (Andy's version)  
**Source file:** `original-app/script.js` (4.2 MB Webpack bundle)

---

## Summary Verdict

| Goal | Result |
|------|--------|
| Identify bundler & engine | ✅ Complete |
| Extract all Webpack modules | ✅ 560 modules extracted cleanly |
| Deobfuscate the bundle | ✅ Partial — structure deobfuscated, variable names still minified |
| Read the game extension code | ✅ Readable (56,000+ lines, formatted) |
| Identify injection points | ✅ Complete — `window.vm`, `window.scaffolding`, `window.Scratch` |
| Full deobfuscation (rename variables) | ❌ Not achieved — inner game bundle uses 1–2 letter names throughout |

---

## Attempt 1 — Prettier + js-deobfuscator

**Tools:** `npx prettier`, `js-deobfuscator`

| Step | Outcome |
|------|---------|
| Prettier formatting | ✅ Produced a 213,897-line readable version (`attempt1/script.raw.js`) |
| js-deobfuscator | ❌ **Failed** — crashed on BigInt literals and ES2020+ syntax in the bundle |

**What was salvaged:** Manual structural analysis of the formatted file. Found the module map starts at ~line 92,000, identified the Scaffolding entry chunk, mapped all globals exposed on `window`, and documented the cloud networking setup. See `attempt1/structure.md`.

---

## Attempt 2 — webcrack + @babel/parser

**Tools:** `webcrack 2.16.0`, `@babel/parser 8.0.0`, `npx prettier`

| Step | Outcome |
|------|---------|
| webcrack bundle splitting | ✅ 560 individual modules extracted |
| @babel/parser | ✅ Parsed with 0 errors (BigInt-safe) |
| Prettier formatting | ✅ All 562 files formatted |
| Full variable renaming | ❌ Not possible — no source map available |

**This is the key output.** Every module is now its own readable file in `attempt2/webcrack-out/`.

---

## What Was Extracted

### Key modules identified

| File | Size | What it is |
|------|------|------------|
| `290.js` | 1.7 MB / 56,655 lines | **IsometricCraft game extension** — the entire 3D game logic |
| `0.js` | 978 KB | Three.js r153 — the 3D renderer |
| `152.js` | 42 KB | Scratch VM core (`VirtualMachine` class) |
| `482.js` | 43 KB | scratch-render WebGL renderer |
| `395.js` | 172 KB | matter-js 0.20.0 physics engine |
| `19.js` | 143 KB | TWGL.js 4.4.0 WebGL helper |
| `398.js` | 75 KB | ExpantaNum — big number library for resource counters |
| `417.js` | 73 KB | PenguinMod canvas compositing extension |
| `77.js` | 38 KB | DOMPurify 2.5.9 — HTML sanitizer |
| `deobfuscated.js` | 8.4 MB | Full bundle in one searchable file |

### Named scripts (in `results/scripts/`)

These are human-named copies of the most important modules, copied out for easy reference:

| File | Source module |
|------|--------------|
| `isometriccraft-game-ext.js` | `290.js` |
| `three-r153.js` | `0.js` |
| `scratch-vm-core.js` | `152.js` |
| `scratch-render-webgl.js` | `482.js` |
| `matter-physics-engine.js` | `395.js` |
| `penguinmod-compositing-ext.js` | `417.js` |
| ... | ... |

---

## What the Game Extension (`290.js`) Contains

The `290.js` module is itself a **nested Webpack/Browserify bundle** — a bundle inside the bundle. Inside it:

- A **complex number math library** (`complex.js`) — inner module `1977`
- A **Three.js scene setup** for the isometric 3D world
- The **Scratch block definitions** that expose 3D world operations as Scratch commands
- The game's **world renderer** — compositing the 3D Three.js canvas over the 2D Scratch stage

The inner bundle uses its own module registry (`A = { 1977: function... }`) and has its own `require()` implementation. Variable names inside are still 1–2 character minified.

---

## Injection Points Confirmed

These globals are available in the browser console or from a `<script>` injected after `script.js`:

```js
window.vm           // Scratch VirtualMachine — access all sprites, variables, runtime
window.scaffolding  // Scaffolding — controls layout, cloud, buttons
window.Scratch = {
  vm,
  renderer,         // scratch-render WebGLRenderer
  audioEngine,      // scratch-audioengine
  bitmapAdapter,
  videoProvider,
}
```

A working HUD injection example is at `reverse-engineering/attempt1/custom-overlay-example.js`.

---

## What You CAN Do Now

- ✅ **Read the game's Scratch block definitions** — in `290.js`, search for `BlockType`, `getInfo()`, `implementedBlocks`
- ✅ **Intercept cloud variable changes** — `vm.runtime.on("CLOUD_VAR_UPDATE", (name, val) => ...)`
- ✅ **Read/write any Scratch variable** — via `vm.runtime.getTargetForStage().variables`
- ✅ **Inject a custom HUD** on top of the game — see `custom-overlay-example.js`
- ✅ **Patch VM behaviour** — e.g. override `window.close()` on project stop
- ✅ **Trace the 3D rendering pipeline** — Three.js r153 is fully readable in `0.js`
- ✅ **Understand the physics system** — matter-js 0.20.0 is fully readable in `395.js`

## What You CANNOT Do (Without More Work)

- ❌ **Rename minified variables in the game extension** — no source map exists; automated renaming would require manual tracing through 56,000 lines
- ❌ **Rebuild the bundle from sources** — the extracted modules use Webpack-assigned numeric IDs; re-bundling would require a full Webpack config reconstruction
- ❌ **Modify Scratch block logic and repack** — possible but very manual; you'd need to edit `290.js` and re-inject it as a custom extension URL

---

## Limitations

1. **Variable names are still minified** inside `290.js` and most engine modules. `webcrack` removed the Webpack wrapper and deobfuscated string encoding, but could not rename `A`, `e`, `t`, `n` etc. without a source map.
2. **The game extension is a nested bundle.** `290.js` has its own inner `require()` system — to fully explore it you need to trace the inner module map starting from `1977:`.
3. **No source map was present** in `script.js`, so perfect reconstruction is not possible.

---

## Recommended Next Steps

1. **To understand the game's Scratch blocks:** search `290.js` for `getInfo` — this is the standard Scratch extension method that lists all block definitions
2. **To trace the 3D world:** search `290.js` for `new THREE` or `WebGLRenderer` — these are the Three.js scene construction calls
3. **To modify behaviour without touching the bundle:** use the injection pattern in `custom-overlay-example.js` — add a `<script>` after `script.js` in `original-app/index.html`
