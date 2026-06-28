const n = require("./12.js");
module.exports = class {
  static getByMd5ext(A, e, t, i) {
    const r = A.storage;
    const o = n.splitFirst(i, ".");
    const s = o[0];
    const a = o[1].toLowerCase();
    if (e) {
      let n = e.file(i);
      if (!n) {
        const A = new RegExp(`^([^/]*/)?${i}\$`);
        n = e.file(A)[0];
      }
      if (n) {
        return n
          .async("uint8array")
          .then((e) => A.storage.createAsset(t, a, e, s, false));
      }
    }
    return r.load(t, s, a);
  }
};
