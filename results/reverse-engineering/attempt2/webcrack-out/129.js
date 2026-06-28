const n = require("./19.js");
const i = require("./493.js");
const r = i.rgbToHsv;
const o = i.hsvToRgb;
const s = require("./46.js");
const a = [0, 0, 0];
module.exports = class {
  static transformColor(A, e, t) {
    if (e[3] === 0) {
      return e;
    }
    let n = A.enabledEffects;
    if (typeof t == "number") {
      n &= t;
    }
    const i = A.getUniforms();
    const B = (n & s.EFFECT_INFO.color.mask) != 0;
    const c = (n & s.EFFECT_INFO.saturation.mask) != 0;
    const g = (n & s.EFFECT_INFO.brightness.mask) != 0;
    const E = (n & s.EFFECT_INFO.tintColor.mask) != 0;
    if (B || c || g || E) {
      const A = e[3] / 255;
      e[0] /= A;
      e[1] /= A;
      e[2] /= A;
      if (B) {
        const A = r(e, a);
        A[0] = i.u_color + A[0] + 1;
        o(A, e);
      }
      if (c) {
        const A = r(e, a);
        A[1] = i.u_saturation * A[1];
        o(A, e);
      }
      if (g) {
        const A = i.u_brightness * 255;
        e[0] += A;
        e[1] += A;
        e[2] += A;
      }
      if (E) {
        const A = ((A) => {
          const e = (A >> 24) & 255;
          return {
            r: (A >> 16) & 255,
            g: (A >> 8) & 255,
            b: A & 255,
            a: e > 0 ? e : 255,
          };
        })(i.u_tintColor);
        e[0];
        A.r;
        e[1];
        A.g;
        e[2];
        A.b;
      }
      e[0] *= A;
      e[1] *= A;
      e[2] *= A;
    }
    if ((n & s.EFFECT_INFO.ghost.mask) != 0) {
      e[0] *= i.u_ghost;
      e[1] *= i.u_ghost;
      e[2] *= i.u_ghost;
      e[3] *= i.u_ghost;
    }
    return e;
  }
  static transformPoint(A, e, t) {
    n.v3.copy(e, t);
    const i = A.enabledEffects;
    const r = A.getUniforms();
    if ((i & s.EFFECT_INFO.mosaic.mask) != 0) {
      t[0] = (r.u_mosaic * t[0]) % 1;
      t[1] = (r.u_mosaic * t[1]) % 1;
    }
    if ((i & s.EFFECT_INFO.pixelate.mask) != 0) {
      const e = A.skin.getUniforms();
      const n = e.u_skinSize[0] / r.u_pixelate;
      const i = e.u_skinSize[1] / r.u_pixelate;
      t[0] = (Math.floor(t[0] * n) + 0.5) / n;
      t[1] = (Math.floor(t[1] * i) + 0.5) / i;
    }
    if ((i & s.EFFECT_INFO.whirl.mask) != 0) {
      const A = 0.5;
      const e = t[0] - 0.5;
      const n = t[1] - 0.5;
      const i = Math.sqrt(Math.pow(e, 2) + Math.pow(n, 2));
      const o = Math.max(1 - i / A, 0);
      const s = r.u_whirl * o * o;
      const a = Math.sin(s);
      const B = Math.cos(s);
      const c = B;
      const g = -a;
      const E = a;
      const Q = B;
      t[0] = c * e + E * n + 0.5;
      t[1] = g * e + Q * n + 0.5;
    }
    if ((i & s.EFFECT_INFO.fisheye.mask) != 0) {
      const A = (t[0] - 0.5) / 0.5;
      const e = (t[1] - 0.5) / 0.5;
      const n = Math.sqrt(A * A + e * e);
      const i = Math.pow(Math.min(n, 1), r.u_fisheye) * Math.max(1, n);
      const o = A / n;
      const s = e / n;
      t[0] = 0.5 + i * o * 0.5;
      t[1] = 0.5 + i * s * 0.5;
    }
    return t;
  }
};
