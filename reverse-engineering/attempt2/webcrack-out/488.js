let t;
const n = (A, e) => e ^ ((A ^ e) & ((A - e) >> 31));
const i = (A, e) => A ^ ((A ^ e) & ((A - e) >> 31));
const r = (A, e, t) => {
  let n = A._width;
  let i = A._height;
  let r = A._colorData;
  if (e >= n || t >= i || e < 0 || t < 0) {
    return 0;
  } else {
    return r[(t * n + e) * 4 + 3];
  }
};
const o = [
  new Uint8ClampedArray(4),
  new Uint8ClampedArray(4),
  new Uint8ClampedArray(4),
  new Uint8ClampedArray(4),
];
const s = (A, e, t, r) => {
  let o = A._width;
  let s = A._height;
  let a = A._colorData;
  e = i(0, n(e, o - 1));
  t = i(0, n(t, s - 1));
  if (e >= o || t >= s || e < 0 || t < 0) {
    return r.fill(0);
  }
  const B = (t * o + e) * 4;
  const c = a[B + 3] / 255;
  r[0] = a[B] * c;
  r[1] = a[B + 1] * c;
  r[2] = a[B + 2] * c;
  r[3] = a[B + 3];
  return r;
};
const a = (A, e, t, r) => {
  let o = A._width;
  let s = A._height;
  let a = A._colorData;
  e = i(0, n(e, o - 1));
  const B = ((t = i(0, n(t, s - 1))) * o + e) * 4;
  r[0] = a[B];
  r[1] = a[B + 1];
  r[2] = a[B + 2];
  r[3] = a[B + 3];
  return r;
};
class B {
  constructor() {
    this._width = 0;
    this._height = 0;
    this._lazyData = null;
    this._colorData = null;
    this._getColor = s;
    this.colorAtNearest = this.colorAtLinear = (A, e) => e.fill(0);
  }
  update(A) {
    let e;
    let t = arguments.length > 1 && arguments[1] !== undefined && arguments[1];
    if (A instanceof ImageData) {
      e = A;
      this._width = A.width;
      this._height = A.height;
      this._lazyData = null;
      this._colorData = e.data;
    } else {
      this._width = A.width;
      this._height = A.height;
      if (!this._width || !this._height) {
        return;
      }
      this._lazyData = A;
      this._colorData = null;
    }
    this._getColor = t ? a : s;
    delete this.colorAtNearest;
    delete this.colorAtLinear;
  }
  unlazy() {
    if (!this._lazyData) {
      return;
    }
    const A = this._lazyData.width;
    const e = this._lazyData.height;
    if (A && e) {
      const t = B._updateCanvas();
      t.width = A;
      t.height = e;
      const n = t.getContext("2d", {
        willReadFrequently: true,
      });
      n.clearRect(0, 0, A, e);
      n.drawImage(this._lazyData, 0, 0, A, e);
      const i = n.getImageData(0, 0, A, e);
      this._colorData = i.data;
    }
    this._lazyData = null;
  }
  colorAtNearest(A, e) {
    return this._getColor(
      this,
      Math.floor(A[0] * (this._width - 1)),
      Math.floor(A[1] * (this._height - 1)),
      e,
    );
  }
  colorAtLinear(A, e) {
    const t = A[0] * (this._width - 1);
    const n = A[1] * (this._height - 1);
    const i = t % 1;
    const r = n % 1;
    const s = 1 - i;
    const a = 1 - r;
    const B = Math.floor(t);
    const c = Math.floor(n);
    const g = this._getColor(this, B, c, o[0]);
    const E = this._getColor(this, B + 1, c, o[1]);
    const Q = this._getColor(this, B, c + 1, o[2]);
    const u = this._getColor(this, B + 1, c + 1, o[3]);
    e[0] = g[0] * s * a + Q[0] * s * r + E[0] * i * a + u[0] * i * r;
    e[1] = g[1] * s * a + Q[1] * s * r + E[1] * i * a + u[1] * i * r;
    e[2] = g[2] * s * a + Q[2] * s * r + E[2] * i * a + u[2] * i * r;
    e[3] = g[3] * s * a + Q[3] * s * r + E[3] * i * a + u[3] * i * r;
    return e;
  }
  isTouchingNearest(A) {
    if (this._colorData) {
      return (
        r(
          this,
          Math.floor(A[0] * (this._width - 1)),
          Math.floor(A[1] * (this._height - 1)),
        ) > 0
      );
    }
  }
  isTouchingLinear(A) {
    if (!this._colorData) {
      return;
    }
    const e = Math.floor(A[0] * (this._width - 1));
    const t = Math.floor(A[1] * (this._height - 1));
    return (
      r(this, e, t) > 0 ||
      r(this, e + 1, t) > 0 ||
      r(this, e, t + 1) > 0 ||
      r(this, e + 1, t + 1) > 0
    );
  }
  static _updateCanvas() {
    if (t === undefined) {
      t = document.createElement("canvas");
    }
    return t;
  }
}
module.exports = B;
