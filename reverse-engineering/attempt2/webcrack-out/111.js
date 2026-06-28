exports.getScripts = function () {
  throw new Error("blocks.js has not initialized BlocksRuntimeCache");
};
exports._RuntimeScriptCache = class {
  constructor(A, e) {
    this.container = A;
    this.blockId = e;
    const t = A.getBlock(e);
    const n = A.getFields(t);
    this.fieldsOfInputs = Object.assign({}, n);
    if (Object.keys(n).length === 0) {
      const e = A.getInputs(t);
      for (const t in e) {
        if (!e.hasOwnProperty(t)) {
          continue;
        }
        const n = e[t].block;
        const i = A.getBlock(n);
        const r = A.getFields(i);
        Object.assign(this.fieldsOfInputs, r);
      }
    }
    for (const A in this.fieldsOfInputs) {
      const e = (this.fieldsOfInputs[A] = Object.assign(
        {},
        this.fieldsOfInputs[A],
      ));
      if (e.value.toUpperCase) {
        e.value = e.value.toUpperCase();
      }
    }
  }
};
require("./25.js");
