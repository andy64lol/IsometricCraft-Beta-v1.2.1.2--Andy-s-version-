class t {
  static get RGB_BLACK() {
    return {
      r: 0,
      g: 0,
      b: 0,
    };
  }
  static get RGB_WHITE() {
    return {
      r: 255,
      g: 255,
      b: 255,
    };
  }
  static decimalToHex(A) {
    if (A < 0) {
      A += 16777216;
    }
    let e = Math.round(Number(A)).toString(16);
    e = `#${"000000".substr(0, 6 - e.length)}${e}`;
    return e;
  }
  static decimalToRgb(A) {
    const e = (A >> 24) & 255;
    return {
      r: (A >> 16) & 255,
      g: (A >> 8) & 255,
      b: A & 255,
      a: e > 0 ? e : 255,
    };
  }
  static hexToRgb(A) {
    if (A.startsWith("#")) {
      A = A.substring(1);
    }
    if (A.length === 8) {
      A = A.slice(0, 6);
    }
    const e = parseInt(A, 16);
    if (isNaN(e)) {
      return null;
    }
    if (A.length === 6) {
      return {
        r: (e >> 16) & 255,
        g: (e >> 8) & 255,
        b: e & 255,
      };
    }
    if (A.length === 3) {
      const A = (e >> 8) & 15;
      const t = (e >> 4) & 15;
      const n = e & 15;
      return {
        r: (A << 4) | A,
        g: (t << 4) | t,
        b: (n << 4) | n,
      };
    }
    return null;
  }
  static rgbToHex(A) {
    return t.decimalToHex(t.rgbToDecimal(A));
  }
  static rgbToDecimal(A) {
    return (A.r << 16) + (A.g << 8) + A.b;
  }
  static hexToDecimal(A) {
    return t.rgbToDecimal(t.hexToRgb(A));
  }
  static hsvToRgb(A) {
    let e = A.h % 360;
    if (e < 0) {
      e += 360;
    }
    const t = Math.max(0, Math.min(A.s, 1));
    const n = Math.max(0, Math.min(A.v, 1));
    const i = Math.floor(e / 60);
    const r = e / 60 - i;
    const o = n * (1 - t);
    const s = n * (1 - t * r);
    const a = n * (1 - t * (1 - r));
    let B;
    let c;
    let g;
    switch (i) {
      default:
      case 0:
        B = n;
        c = a;
        g = o;
        break;
      case 1:
        B = s;
        c = n;
        g = o;
        break;
      case 2:
        B = o;
        c = n;
        g = a;
        break;
      case 3:
        B = o;
        c = s;
        g = n;
        break;
      case 4:
        B = a;
        c = o;
        g = n;
        break;
      case 5:
        B = n;
        c = o;
        g = s;
    }
    return {
      r: Math.floor(B * 255),
      g: Math.floor(c * 255),
      b: Math.floor(g * 255),
    };
  }
  static rgbToHsv(A) {
    const e = A.r / 255;
    const t = A.g / 255;
    const n = A.b / 255;
    const i = Math.min(Math.min(e, t), n);
    const r = Math.max(Math.max(e, t), n);
    let o = 0;
    let s = 0;
    if (i !== r) {
      o =
        (((e === i ? 3 : t === i ? 5 : 1) -
          (e === i ? t - n : t === i ? n - e : e - t) / (r - i)) *
          60) %
        360;
      s = (r - i) / r;
    }
    return {
      h: o,
      s: s,
      v: r,
    };
  }
  static mixRgb(A, e, t) {
    if (t <= 0) {
      return A;
    }
    if (t >= 1) {
      return e;
    }
    const n = 1 - t;
    return {
      r: n * A.r + t * e.r,
      g: n * A.g + t * e.g,
      b: n * A.b + t * e.b,
    };
  }
}
module.exports = t;
