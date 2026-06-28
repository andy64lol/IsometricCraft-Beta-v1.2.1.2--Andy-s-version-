const n = require("./2.js");
const i = require("./7.js");
class r {
  static _createArrayOfLength(A, e) {
    if ((A = n.toNumber(A)) <= 0) {
      return [];
    }
    if (!isFinite(A)) {
      return [];
    }
    const t = Array.from(Array(A).keys()).map(() => e);
    return i.simple(t);
  }
  static _validateUnsignedInteger(A) {
    if ((A = n.toNumber(A)) < 0) {
      A = 0;
    }
    if (!isFinite(A)) {
      A = 0;
    }
    return Math.round(A);
  }
  static _splitNumber(A) {
    const e = Math.round(n.toNumber(A));
    if (e === 0) {
      return [0, 0];
    } else if (isFinite(e)) {
      return [Math.ceil(e / 2), Math.floor(e / 2)];
    } else {
      return [0, 0];
    }
  }
  static marginGrid(A, e) {
    e = r._validateUnsignedInteger(e);
    const t = i.simple(A);
    const n = r._validateUnsignedInteger(t[0] ? t[0].length : 0);
    const o = r._createArrayOfLength(n, 0);
    for (let A = 0; A < e; A++) {
      const A = i.simple(o);
      const e = i.simple(o);
      t.unshift(A);
      t.push(e);
    }
    for (const A of t) {
      for (let t = 0; t < e; t++) {
        A.unshift(0);
        A.push(0);
      }
    }
    return t;
  }
  static padGrid(A, e, t) {
    const o = Math.max(0, n.toNumber(e) - 1);
    const s = Math.max(0, n.toNumber(t) - 1);
    const a = r._splitNumber(o);
    const B = r._splitNumber(s);
    const c = i.simple(A);
    const g = i.simple(A);
    const E = {
      row: 0,
      tile: 0,
    };
    for (const A of g) {
      for (const e of A) {
        if (c[E.row][E.tile] <= 0) {
          E.tile++;
        } else {
          for (let e = 0; e < a[0]; e++) {
            const t = E.tile + (e + 1);
            if (typeof A[t] == "number") {
              A[t] = 1;
            }
          }
          for (let e = 0; e < a[1]; e++) {
            const t = E.tile - (e + 1);
            if (typeof A[t] == "number") {
              A[t] = 1;
            }
          }
          for (let A = 0; A < B[0]; A++) {
            const e = E.row - (A + 1);
            if (!c[e]) {
              continue;
            }
            g[e][E.tile] = 1;
          }
          for (let A = 0; A < B[1]; A++) {
            const e = E.row + (A + 1);
            if (!c[e]) {
              continue;
            }
            g[e][E.tile] = 1;
          }
          for (let A = 0; A < 2; A++) {
            const e = A === 1;
            for (let A = 0; A < B[e ? 1 : 0]; A++) {
              let t = E.row - (A + 1);
              if (e) {
                t = E.row + (A + 1);
              }
              if (!c[t]) {
                continue;
              }
              const n = g[t];
              for (let A = 0; A < 2; A++) {
                const e = A === 1;
                for (let A = 0; A < a[e ? 1 : 0]; A++) {
                  let t = E.tile + (A + 1);
                  if (e) {
                    t = E.tile - (A + 1);
                  }
                  if (typeof n[t] == "number") {
                    n[t] = 1;
                  }
                }
              }
            }
          }
          E.tile++;
        }
      }
      E.row++;
      E.tile = 0;
    }
    return g;
  }
}
module.exports = r;
