var e = require("./23.js").Buffer;
const n = require("./40.js");
const i = require("./81.js");
const r = require("./133.js");
const o = require("./82.js");
const s = require("./134.js");
const a = [
  {
    type: r.ImageBitmap,
    format: o.PNG,
    id: null,
    data: e.from(require("./509.js")),
  },
  {
    type: r.Sound,
    format: o.WAV,
    id: null,
    data: e.from(require("./510.js")),
  },
  {
    type: r.ImageVector,
    format: o.SVG,
    id: null,
    data: e.from(require("./511.js")),
  },
];
const B = a.concat([]);
module.exports = class extends s {
  constructor(A) {
    super(A);
    this.assets = {};
    B.forEach((A) => {
      A.id = this._store(A.type, A.format, A.data, A.id);
    });
  }
  registerDefaultAssets() {
    const A = a.length;
    for (let e = 0; e < A; ++e) {
      const A = a[e];
      this.parent.setDefaultAssetId(A.type, A.id);
    }
  }
  get(A) {
    let e = null;
    if (Object.prototype.hasOwnProperty.call(this.assets, A)) {
      const t = this.assets[A];
      e = new i(t.type, t.id, t.format, t.data);
    }
    return e;
  }
  cache(A, e, t, n) {
    return this.store(A, e, t, n);
  }
  store(A, e, t, n) {
    return this._store(A, e, t, n);
  }
  _store(A, e, t, i) {
    if (!e) {
      throw new Error("Data cached without specifying its format");
    }
    if (i !== "" && i != null) {
      if (Object.prototype.hasOwnProperty.call(this.assets, i) && A.immutable) {
        return i;
      }
    } else {
      if (!A.immutable) {
        throw new Error("Tried to cache data without an id");
      }
      i = n(t);
    }
    this.assets[i] = {
      type: A,
      format: e,
      id: i,
      data: t,
    };
    return i;
  }
  load(A, e) {
    if (this.get(e)) {
      return Promise.resolve(this.get(e));
    } else {
      return null;
    }
  }
};
