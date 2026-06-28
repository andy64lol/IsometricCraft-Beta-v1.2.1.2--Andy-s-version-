if (typeof TextDecoder == "undefined" || typeof TextEncoder == "undefined") {
  require("./97.js");
}
const n = require("./40.js");
let i = null;
const r = {};
const o = {};
const s =
  typeof FinalizationRegistry == "function"
    ? new FinalizationRegistry((A) => {
        const e = o[A];
        if (e === 1) {
          delete o[A];
          delete r[A];
        } else {
          o[A] = e - 1;
        }
      })
    : null;
const a = s
  ? (A) => {
      const e = A.assetId;
      const t = o[e] || 0;
      o[e] = t + 1;
      s.register(A, e);
    }
  : () => {};
module.exports = class {
  constructor(A, e, t, n, i) {
    this.assetType = A;
    this.assetId = e;
    this.setData(n, t || A.runtimeFormat, i);
    this.dependencies = [];
    a(this);
  }
  setData(A, e, t) {
    if (A && !e) {
      throw new Error("Data provided without specifying its format");
    }
    this.dataFormat = e;
    this.data = A;
    if (t) {
      this.assetId = n(A);
    }
    this.clean = !t;
  }
  decodeText() {
    return new TextDecoder().decode(this.data);
  }
  encodeTextData(A, e, t) {
    const n = new TextEncoder();
    this.setData(n.encode(A), e, t);
  }
  encodeDataURI(A) {
    A = A || this.assetType.contentType;
    return `data:${A};base64,${((A, e) => {
      if (!Object.prototype.hasOwnProperty.call(r, A)) {
        if (typeof btoa == "undefined") {
          const n = require("./508.js");
          r[A] = n.fromByteArray(e);
        } else {
          if (i === null) {
            i = new Array(256);
            for (let A = 0; A < 256; A++) {
              i[A] = String.fromCharCode(A);
            }
          }
          const t = e.length;
          let n = "";
          for (let A = 0, r = 0; A < t; A = r) {
            r = Math.min(r + 32766, t);
            let o = "";
            for (let t = A; t < r; t += 1) {
              o += i[e[t]];
            }
            n += btoa(o);
          }
          r[A] = n;
        }
      }
      return r[A];
    })(this.assetId, this.data)}`;
  }
};
