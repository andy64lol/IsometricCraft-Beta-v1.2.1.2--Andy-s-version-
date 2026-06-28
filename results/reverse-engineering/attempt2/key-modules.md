# Key Modules — Deep Annotations

---

## `index.js` — Scaffolding Entry Point (56 KB)

The root module. Re-exports everything the `index.html` init script needs.

```js
export let VM        = r.a;   // ← module 93 → 152 (Scratch VM)
export let Renderer  = s.a;   // ← module 94 → 482 (scratch-render)
export let AudioEngine = Q.a; // ← module 95 → 544 (scratch-audioengine)
export let JSZip     = h.a;   // ← module 39 → 33  (JSZip)
export var Storage   = c;     // inline Storage class (progress-tracking wrapper)
```

**Storage class** — thin wrapper around the scratch-storage base class.
Adds `onprogress(total, loaded)` tracking for the loading bar in `index.html`.

**Cloud setup** (also in index.js):
```js
new Scaffolding.Cloud.WebSocketProvider(
  ["wss://clouddata.turbowarp.org", "wss://clouddata.turbowarp.xyz"],
  "p4-@IsometricCraft Beta v1.2.1.2 (Andy's version).pmp"
)
```

---

## `152.js` — Scratch VM Core (42 KB)

The `VirtualMachine` class. Key methods:
- `loadProject(projectData)` — deserializes `project.json`
- `start()` / `stop()` / `greenFlag()` — project control
- `setPaused(bool)` — pause/resume (emits `P4_PAUSE` event)
- `attachRenderer(renderer)` / `attachAudioEngine(engine)`
- `extensionManager.loadExtensionURL(url)` — loads extensions
- `runtime` — the `Runtime` object (targets, threads, timers)

**Injection point**: `window.vm` is this instance.

---

## `482.js` — scratch-render WebGL Renderer (43 KB)

Manages the WebGL canvas. Key members:
- `draw()` — renders one frame
- `createSkin()` / `updateBitmapSkin()` / `updateSVGSkin()` — costume management
- `setLayerGroupOrdering()` — z-order of sprite layers
- `overlayContainer` — the DOM div `.scratch-render-overlays` placed above canvas

**Injection point**: `window.Scratch.renderer` is this instance.

---

## `0.js` — Three.js r153 (978 KB)

Full Three.js library.

**Why it's here**: IsometricCraft is an isometric 3D game — it uses Three.js for the
3D scene rendering (cubes, terrain), separate from the Scratch WebGL renderer which
handles the 2D Scratch sprite layer.

Key exports: `REVISION = "153"`, `Scene`, `WebGLRenderer`, `Camera`, `Mesh`, `Geometry`, etc.

**Injection point**: `window.Scratch.renderer` does NOT use Three.js.
Three.js is used by a Scratch extension (likely inside `290.js`) that renders a 3D canvas
and composites it with the Scratch stage.

---

## `290.js` — IsometricCraft Game Extension (1.7 MB)

The **biggest and most important** module for understanding the game logic.

This is itself a **nested Browserify/Webpack bundle** embedded as a factory inside the outer
Webpack bundle. It contains:

- A `complex.js` math library (complex number arithmetic — module 1977 inside it)
- Trigonometric helpers (`cosh`, `sinh`)
- Game-specific Scratch extension(s) that use Three.js to render the isometric world

The nested bundle has its own module registry and loader:
```js
t = () => (() => {
  var A = {
    1977: function(A, e) { /* complex.js */ },
    ...
  };
  var t = {}; // module cache
  function i(e) { /* require() */ }
  ...
})()
```

**To read it properly**: extract the inner module map from `290.js` lines 1–end,
look for `1977:` (complex math), and trace which inner modules expose the Three.js scene.

---

## `395.js` — matter-js 0.20.0 (172 KB)

Full Matter.js physics engine (MIT, by Liam Brummitt).

Used by a PenguinMod physics extension — likely exposes rigid body simulation
to Scratch blocks.

Key classes: `Engine`, `World`, `Body`, `Bodies`, `Constraint`, `Composite`, `Render`.

---

## `19.js` — TWGL.js 4.4.0 (143 KB)

TWGL (Tiny WebGL helper library, MIT, by Gregg Tavares).

Used by `scratch-render` to simplify WebGL attribute/uniform management,
shader compilation, and texture creation.

---

## `417.js` — PenguinMod Canvas Compositing Extension (73 KB)

Exposes **all 26 CSS composite operations** (`globalCompositeOperation`) as Scratch blocks.
Also exposes `filter`, `font`, `fontKerning`, `fontStretch`, `shadowBlur`, etc.

This is a drawing/effects extension — lets the game apply visual filters and blend modes
to sprite renders without custom code.

Block categories visible in the module:
- Compositing method (source-over, multiply, screen, overlay…)
- CSS filter
- Font / font kerning / font stretch
- Shadow blur, shadow color, shadow offset

---

## `398.js` — ExpantaNum (75 KB)

Arbitrary-precision number library. Likely used by the game's resource counter
(item quantities that exceed JavaScript's safe integer range).

---

## `77.js` — DOMPurify 2.5.9 (38 KB)

HTML sanitizer. Used to sanitize user input or cloud variable values before they are
inserted into the DOM (prevents XSS via cloud-variable injection).

---

## `1.js`, `2.js`, `3.js` — Scratch Extension API Surface (small)

These three modules are required by **every** Scratch extension in the bundle.

```js
// 1.js — BlockType
module.exports = {
  BOOLEAN: "Boolean", BUTTON: "button", COMMAND: "command",
  CONDITIONAL: "conditional", EVENT: "event", HAT: "hat",
  LOOP: "loop", REPORTER: "reporter", XML: "xml", ...
}

// 2.js — Cast (type coercion)
class Cast {
  static toNumber(A) { ... }
  static toBoolean(A) { ... }
  static toString(A) { ... }
  static toRgbColorList(A) { ... }
}

// 3.js — ArgumentType
module.exports = {
  ANGLE: "angle", BOOLEAN: "Boolean", COLOR: "color",
  NUMBER: "number", STRING: "string", IMAGE: "image",
  VARIABLE: "variable", LIST: "list", ...
}
```

---

## `334.js` — Embedded PNG (52 KB base64)

A PNG image asset baked directly into the JS bundle as a base64 data URI.
Likely a font texture atlas, sprite sheet, or fallback costume.

```js
exports.default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUg...";
```

---

## `106.js` — Locale / Language Map (96 KB)

Maps language codes to display names and locale data.

```js
module.exports = {
  menuMap: {
    cs: [{ code: "cs", name: "čeština" }, ...],
    de: [...], en: [...], es: [...], fr: [...], ...
  }
}
```

~30 languages supported (Scratch's standard locale set).

---

## Recommended Reading Order

If you want to understand how the IsometricCraft game works:

1. **`index.js`** — understand Scaffolding setup and what's exposed
2. **`152.js`** — understand how the Scratch VM drives everything
3. **`417.js`** — understand the compositing extension (visual effects)
4. **`290.js`** — the game's own extension (3D scene via Three.js)
5. **`0.js`** — Three.js API reference (if you need to patch 3D scene)
