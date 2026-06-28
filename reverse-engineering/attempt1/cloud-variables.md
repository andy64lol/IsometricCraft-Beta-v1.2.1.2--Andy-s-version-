# Cloud Variables Analysis

## Connection Details

- **Protocol**: WebSocket (wss://)
- **Primary server**: `clouddata.turbowarp.org`
- **Fallback server**: `clouddata.turbowarp.xyz`
- **Project ID**: `p4-@IsometricCraft Beta v1.2.1.2 (Andy's version).pmp`

---

## Cloud Variables Found (☁ prefix = cloud-synced)

All cloud variable names extracted from the bundle:

| Variable | Likely Purpose |
|---|---|
| `☁ ` | (bare cloud — possibly a counter or placeholder) |
| `☁ eval` | Code evaluation input — sends a JS expression to eval |
| `☁ eval error` | Returns error string from a failed eval |
| `☁ eval output` | Returns result of a successful eval |
| `☁ open link` | Triggers opening a URL in browser |
| `☁ pasted` | Clipboard paste detection |
| `☁ redirect` | Triggers a page redirect |
| `☁ room id` | Multiplayer room identifier |
| `☁ set clipboard` | Writes text to clipboard |
| `☁ url` | Current or target URL |
| `☁ username` | Player username (synced across clients) |

---

## Notes

- `☁ eval` / `☁ eval output` / `☁ eval error` suggest a **remote code execution** pattern
  used by PenguinMod's JavaScript extension — the project can run arbitrary JS through cloud variable messages.
- `☁ room id` confirms **multiplayer** functionality — clients share a room identifier.
- `☁ username` syncs the local username (set as `player####`) to the server.

---

## Reading Cloud Variables at Runtime

From the browser console after the project loads:

```js
// Get current value of a cloud variable
vm.runtime.getEditingTarget().lookupVariableByNameAndType('☁ room id', 'broadcast_msg')
// or via the cloud provider:
window.scaffolding._cloudProvider  // WebSocketProvider instance
```

---

## Intercepting Cloud Messages

```js
// Patch cloud variable updates (read-only inspection)
const origSet = window.scaffolding._cloudProvider.handleUpdateVariable?.bind(window.scaffolding._cloudProvider);
if (origSet) {
  window.scaffolding._cloudProvider.handleUpdateVariable = function(name, value) {
    console.log('[cloud]', name, '=', value);
    return origSet(name, value);
  };
}
```
