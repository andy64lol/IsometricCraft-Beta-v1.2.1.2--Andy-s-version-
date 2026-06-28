const n = require("./81.js");
const i = require("./134.js");
const r = require("./513.js");
const o = require("./517.js");
const s = (A) =>
  typeof A == "string"
    ? {
        url: A,
      }
    : A;
module.exports = class extends i {
  constructor(A) {
    super(A);
    this.stores = [];
    this.assetTool = new r();
    this.projectTool = new o();
  }
  addSource(A, e) {
    this.addStore(A, e);
  }
  addStore(A, e, t, n) {
    this.stores.push({
      types: A.map((A) => A.name),
      get: e,
      create: t,
      update: n,
    });
  }
  load(A, e, t) {
    const i = [];
    const r = this.stores.slice().filter((e) => e.types.indexOf(A.name) >= 0);
    const o = new n(A, e, t);
    let a = this.assetTool;
    if (A.name === "Project") {
      a = this.projectTool;
    }
    let B = 0;
    const c = (A) => {
      if (A) {
        i.push(A);
      }
      const e = r[B++];
      const n = e && e.get;
      if (n) {
        const A = s(n(o));
        if (A === false) {
          return c();
        } else {
          return a
            .get(A)
            .then((A) => (A ? (o.setData(A, t), o) : c()))
            .catch(c);
        }
      }
      if (i.length > 0) {
        return Promise.reject(i);
      } else {
        return Promise.resolve(null);
      }
    };
    return c();
  }
  store(A, e, t, n) {
    throw new Error("we don't web store in the editor!");
  }
};
