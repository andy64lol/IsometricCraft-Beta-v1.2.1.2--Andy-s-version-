const n = require("./277.js");
const i = n.motionVector;
const r = n.scratchAtan2;
module.exports = class {
  constructor() {
    this.frameNumber = 0;
    this.lastAnalyzedFrame = 0;
    this.motionAmount = 0;
    this.motionDirection = 0;
    this.curr = null;
    this.prev = null;
    this._arrays = new ArrayBuffer(345600);
    this._curr = new Uint8ClampedArray(this._arrays, 0, 172800);
    this._prev = new Uint8ClampedArray(this._arrays, 172800, 172800);
  }
  reset() {
    this.frameNumber = 0;
    this.lastAnalyzedFrame = 0;
    this.motionAmount = this.motionDirection = 0;
    this.prev = this.curr = null;
  }
  addFrame(A) {
    this.frameNumber++;
    this.prev = this.curr;
    this.curr = new Uint32Array(A.buffer.slice(0));
    const e = this._prev;
    this._prev = this._curr;
    this._curr = e;
    for (let A = 0; A < this.curr.length; A++) {
      this._curr[A] = this.curr[A] & 255;
    }
  }
  analyzeFrame() {
    if (!this.curr || !this.prev) {
      this.motionAmount = this.motionDirection = -1;
      return;
    }
    if (this.lastAnalyzedFrame === this.frameNumber) {
      return;
    }
    this.lastAnalyzedFrame = this.frameNumber;
    const A = this._curr;
    const e = this._prev;
    let t = 0;
    let n = 0;
    let o = 0;
    for (let r = 9; r < 351; r += 17) {
      for (let s = 9; s < 471; s += 17) {
        let a = 0;
        let B = 0;
        let c = 0;
        let g = 0;
        let E = 0;
        let Q = (r - 8) * 480 + s - 8;
        let u = Q + 17;
        const l = (r + 8) * 480 + s + 8;
        for (; Q <= l; Q += 463, u += 480) {
          for (; Q <= u; Q += 1) {
            const t = e[Q] - A[Q];
            const n = A[Q - 1] - A[Q + 1];
            const i = A[Q - 480] - A[Q + 480];
            a += n * n;
            B += n * i;
            c += i * i;
            E += n * t;
            g += i * t;
          }
        }
        const h = i(a, B, c, E, g);
        const w = h.u;
        const C = h.v;
        if (w > -17 && w < 17 && C > -17 && C < 17) {
          t += w;
          n += C;
          o++;
        }
      }
    }
    t /= o;
    n /= o;
    this.motionAmount = Math.round(Math.hypot(t, n) * 100);
    if (this.motionAmount > 10) {
      this.motionDirection = r(n, t);
    }
  }
  getLocalMotion(A, e) {
    if (this.curr && this.prev) {
      if (e.motionFrameNumber !== this.frameNumber) {
        const t = this._prev;
        const n = this._curr;
        A.updateCPURenderAttributes();
        const o = A.getFastBounds();
        const s = Math.max(Math.floor(o.left + 240), 1);
        const a = Math.min(Math.floor(o.right + 240), 479);
        const B = Math.max(Math.floor(180 - o.top), 1);
        const c = Math.min(Math.floor(180 - o.bottom), 359);
        let g = 0;
        let E = 0;
        let Q = 0;
        let u = 0;
        let l = 0;
        let h = 0;
        const w = [0, 0, 0];
        for (let e = B; e < c; e++) {
          for (let i = s; i < a; i++) {
            w[0] = i - 240;
            w[1] = 180 - e;
            if (A.isTouching(w)) {
              const A = e * 480 + i;
              const r = t[A] - n[A];
              const o = n[A - 1] - n[A + 1];
              const s = n[A - 480] - n[A + 480];
              g += o * o;
              E += o * s;
              Q += s * s;
              l += o * r;
              u += s * r;
              h++;
            }
          }
        }
        let C = i(g, E, Q, l, u);
        let I = C.u;
        let M = C.v;
        let d = 0;
        if (h) {
          d = h;
          h /= 256;
          I /= h;
          M /= h;
        }
        e.motionAmount = Math.round(d * 0.02 * Math.hypot(I, M));
        if (e.motionAmount > 100) {
          e.motionAmount = 100;
        }
        if (e.motionAmount > 10 / 3) {
          e.motionDirection = r(M, I);
        }
        e.motionFrameNumber = this.frameNumber;
      }
    } else {
      e.motionAmount = e.motionDirection = -1;
    }
  }
};
