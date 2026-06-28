const n = require("./498.js");
const i = require("./503.js");
module.exports = class {
  constructor(A) {
    this._measurementProvider = A;
    this._cache = {};
  }
  wrapText(A, e) {
    e = e.normalize();
    const t = `${A}-${e}`;
    if (this._cache[t]) {
      return this._cache[t];
    }
    const r = this._measurementProvider.beginMeasurementSession();
    const o = new n(e);
    let s;
    let a = 0;
    let B = null;
    const c = [];
    while ((s = o.nextBreak())) {
      const t = e.slice(a, s.position).replace(/\n+$/, "");
      let n = (B || "").concat(t);
      let r = this._measurementProvider.measureText(n);
      if (r > A) {
        if (this._measurementProvider.measureText(t) > A) {
          let e;
          let o = 0;
          while (o !== (e = i.nextBreak(t, o))) {
            const i = t.substring(o, e);
            n = (B || "").concat(i);
            r = this._measurementProvider.measureText(n);
            if (B === null || r <= A) {
              B = n;
            } else {
              c.push(B);
              B = i;
            }
            o = e;
          }
        } else {
          if (B !== null) {
            c.push(B);
          }
          B = t;
        }
      } else {
        B = n;
      }
      if (s.required) {
        if (B !== null) {
          c.push(B);
        }
        B = null;
      }
      a = s.position;
    }
    B = B || "";
    if (B.length > 0 || c.length === 0) {
      c.push(B);
    }
    this._cache[t] = c;
    this._measurementProvider.endMeasurementSession(r);
    return c;
  }
};
