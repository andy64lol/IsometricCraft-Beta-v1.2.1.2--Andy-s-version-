const n = require("./2.js");
const i = require("./7.js");
const r = {
  grid: [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ],
  offset: {
    left: 0,
    top: 0,
  },
};
class o {
  constructor() {
    this.boxes = [];
  }
  static new() {
    for (var A = arguments.length, e = new Array(A), t = 0; t < A; t++) {
      e[t] = arguments[t];
    }
    return new o(...e);
  }
  add(A, e, t, i) {
    const r = {
      x1: (A = Math.round(n.toNumber(A))),
      y1: (e = Math.round(n.toNumber(e))),
      x2: (t = Math.round(n.toNumber(t))),
      y2: (i = Math.round(n.toNumber(i))),
    };
    if (t < A) {
      r.x1 = t;
      r.x2 = A;
    }
    if (i > e) {
      r.y1 = i;
      r.y2 = e;
    }
    const o = {
      x: r.x1,
      y: r.x2,
      width: r.x2 - r.x1,
      height: r.y1 - r.y2,
    };
    this.boxes.push(o);
    return o;
  }
  clear() {
    this.boxes = [];
  }
  toGrid() {
    if (!this.boxes) {
      return r;
    }
    if (this.boxes.length <= 0) {
      return r;
    }
    const A = [];
    let e = -Infinity;
    for (const A of this.boxes) {
      if (A.y > e) {
        e = A.y;
      }
    }
    let t = Infinity;
    let n = 0;
    for (const A of this.boxes) {
      if (A.y < t) {
        t = A.y;
        n = A.height;
      }
    }
    const o = [];
    let s = Infinity;
    for (const A of this.boxes) {
      if (A.x < s) {
        s = A.x;
      }
    }
    let a = -Infinity;
    let B = 0;
    for (const A of this.boxes) {
      if (A.x > a) {
        a = A.x;
        B = A.width;
      }
    }
    const c = a - s + B;
    for (let A = 0; A < c; A++) {
      o.push(0);
    }
    const g = e - t + n;
    for (let e = 0; e < g; e++) {
      const e = i.simple(o);
      A.push(e);
    }
    const E = i.simple({
      top: e,
      left: s,
    });
    for (const e of this.boxes) {
      const t = e.x - E.left;
      let n = t;
      let i = Math.abs(e.y - E.top);
      for (let r = 0; r < e.height; r++) {
        for (let t = 0; t < e.width; t++) {
          A[i][n] = 1;
          n++;
        }
        i++;
        n = t;
      }
    }
    return {
      grid: A,
      offset: E,
    };
  }
}
module.exports = o;
