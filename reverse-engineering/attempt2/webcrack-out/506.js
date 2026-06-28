const n = require("./507.js");
const i = require("./512.js");
const r = require("./81.js");
const o = require("./133.js");
const s = require("./82.js");
module.exports = class {
  constructor() {
    this.defaultAssetId = {};
    this.builtinHelper = new n(this);
    this.webHelper = new i(this);
    this.builtinHelper.registerDefaultAssets(this);
    this._helpers = [
      {
        helper: this.builtinHelper,
        priority: 100,
      },
      {
        helper: this.webHelper,
        priority: -100,
      },
    ];
  }
  get Asset() {
    return r;
  }
  get AssetType() {
    return o;
  }
  get DataFormat() {
    return s;
  }
  static get Asset() {
    return r;
  }
  static get AssetType() {
    return o;
  }
  addHelper(A, e = 0) {
    this._helpers.push({
      helper: A,
      priority: e,
    });
    this._helpers.sort((A, e) => e.priority - A.priority);
  }
  get(A) {
    return this.builtinHelper.get(A);
  }
  cache(A, e, t, n) {
    return this.builtinHelper._store(A, e, t, n);
  }
  createAsset(A, e, t, n, i) {
    if (!e) {
      throw new Error("Tried to create asset without a dataFormat");
    }
    return new r(A, n, e, t, i);
  }
  addWebStore(A, e, t, n) {
    this.webHelper.addStore(A, e, t, n);
  }
  addWebSource(A, e) {
    this.addWebStore(A, e);
  }
  getDefaultAssetId(A) {
    if (Object.prototype.hasOwnProperty.call(this.defaultAssetId, A.name)) {
      return this.defaultAssetId[A.name];
    }
  }
  setDefaultAssetId(A, e) {
    this.defaultAssetId[A.name] = e;
  }
  load(A, e, t) {
    const n = this._helpers.map((A) => A.helper);
    const i = [];
    t = t || A.runtimeFormat;
    let r;
    let o = 0;
    const s = (a) => {
      if (a) {
        i.push(a);
      }
      r = n[o++];
      if (r) {
        const n = r.load(A, e, t);
        if (n === null) {
          return s();
        } else {
          return n.catch(s);
        }
      }
      if (i.length > 0) {
        return Promise.reject(i);
      } else {
        return Promise.resolve(null);
      }
    };
    return s();
  }
  store(A, e, t, n) {
    e = e || A.runtimeFormat;
    return new Promise((i, r) =>
      this.webHelper
        .store(A, e, t, n)
        .then((n) => {
          this.builtinHelper._store(A, e, t, n.id);
          return i(n);
        })
        .catch((A) => r(A)),
    );
  }
};
