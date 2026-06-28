const n = require("./7.js");
module.exports = class {
  constructor() {
    for (var A = arguments.length, e = new Array(A), t = 0; t < A; t++) {
      e[t] = arguments[t];
    }
    if (Array.isArray(e) && Array.isArray(e[0])) {
      this._nodes = e;
    } else {
      this._nodes = [];
      for (let A of e) {
        if (!Array.isArray(A)) {
          A = [];
        }
        if (typeof A[0] != "number") {
          A[0] = 0;
        }
        if (typeof A[1] != "number") {
          A[1] = 0;
        }
        this._nodes.push([Cast.toNumber(A[0]), Cast.toNumber(A[1])]);
      }
    }
  }
  push(A) {
    this._nodes.push(A);
  }
  getRaw() {
    return n.simple(this._nodes);
  }
  getAsObject() {
    const A = this.getRaw();
    const e = {};
    let t = 0;
    for (const n of A) {
      e[Cast.toString(t + 1)] = {
        x: n[0],
        y: n[1],
      };
      t++;
    }
    return e;
  }
  getObjects() {
    const A = this.getRaw();
    const e = [];
    for (const t of A) {
      e.push({
        x: t[0],
        y: t[1],
      });
    }
    return e;
  }
  getCommaSeperated() {
    return this.getRaw().flat(Infinity).join(",");
  }
};
