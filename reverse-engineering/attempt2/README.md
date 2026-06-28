# Reverse Engineering — Attempt 2
## Tools: webcrack + @babel/parser

---

## Why Attempt 1 Failed

`js-deobfuscator` uses an old parser that crashes on **BigInt literals** and other
modern ES2020+ syntax present in this bundle.

---

## Tools Used Here

| Tool | Version | Purpose | Result |
|------|---------|---------|--------|
| `webcrack` | 2.16.0 | Webpack bundle splitter + deobfuscator | ✅ 560 modules extracted |
| `@babel/parser` | 8.0.0 | Modern AST parser (BigInt-safe) | ✅ Parsed with 0 errors |
| `npx prettier` | 3.9.1 | Formatter for all extracted modules | ✅ All 562 files formatted |

---

## What Was Produced

```
webcrack-out/
  deobfuscated.js   ← 8.4 MB — full bundle deobfuscated in one file
  index.js          ← 56 KB  — Scaffolding entry point (VM/Renderer/Audio exports)
  0.js              ← 978 KB — Three.js r153
  152.js            ← 42 KB  — Scratch VM core
  482.js            ← 43 KB  — scratch-render WebGL renderer
  290.js            ← 1.7 MB — IsometricCraft game extension (nested bundle)
  ... (560 modules total, all Prettier-formatted)

module-catalog.md   ← full module ID → library mapping
key-modules.md      ← annotated deep-reads of the most important modules
```

---

## Key Finding: 560 Clean Modules

webcrack successfully unwrapped all Webpack module closures into **individual ES module files**
that `import`/`export` from each other by number. Every file is also Prettier-formatted.

You can now read any module in isolation rather than searching a 4 MB minified file.

---

## How to Navigate

1. Start with `module-catalog.md` — maps module numbers to library/purpose
2. Use `key-modules.md` for deep annotations of the most important modules
3. Open individual `webcrack-out/NNN.js` files directly — they are readable
4. `deobfuscated.js` is the single-file version if you want grep across everything
