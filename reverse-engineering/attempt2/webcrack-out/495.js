function n(A, e) {
  return (
    (function (A) {
      if (Array.isArray(A)) {
        return A;
      }
    })(A) ||
    (function (A, e) {
      var t =
        A == null
          ? null
          : (typeof Symbol != "undefined" && A[Symbol.iterator]) ||
            A["@@iterator"];
      if (t != null) {
        var n;
        var i;
        var r;
        var o;
        var s = [];
        var a = true;
        var B = false;
        try {
          r = (t = t.call(A)).next;
          if (e === 0) {
            if (Object(t) !== t) {
              return;
            }
            a = false;
          } else {
            for (
              ;
              !(a = (n = r.call(t)).done) && (s.push(n.value), s.length !== e);
              a = true
            );
          }
        } catch (A) {
          B = true;
          i = A;
        } finally {
          try {
            if (!a && t.return != null && ((o = t.return()), Object(o) !== o)) {
              return;
            }
          } finally {
            if (B) {
              throw i;
            }
          }
        }
        return s;
      }
    })(A, e) ||
    (function (A, e) {
      if (A) {
        if (typeof A == "string") {
          return i(A, e);
        }
        var t = {}.toString.call(A).slice(8, -1);
        if (t === "Object" && A.constructor) {
          t = A.constructor.name;
        }
        if (t === "Map" || t === "Set") {
          return Array.from(A);
        } else if (
          t === "Arguments" ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ) {
          return i(A, e);
        } else {
          return undefined;
        }
      }
    })(A, e) ||
    (function () {
      throw new TypeError(
        "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
      );
    })()
  );
}
function i(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
const r = require("./19.js");
const o = require("./35.js");
const s = require("./39.js");
const a = s.loadSvgString;
const B = s.serializeSvgToString;
const c = require("./46.js");
module.exports = class extends o {
  constructor(A, e) {
    super(A, e);
    this._svgImage = document.createElement("img");
    this._svgImageLoaded = false;
    this._size = [0, 0];
    this._transform = [0, 0];
    this._canvas = document.createElement("canvas");
    this._context = this._canvas.getContext("2d", {
      willReadFrequently: true,
    });
    this._scaledMIPs = [];
    this._largestMIPScale = 0;
    this._maxTextureScale = 1;
  }
  dispose() {
    this.resetMIPs();
    super.dispose();
  }
  get size() {
    return [this._size[0], this._size[1]];
  }
  useNearest(A, e) {
    return (
      (e.enabledEffects &
        (c.EFFECT_INFO.fisheye.mask |
          c.EFFECT_INFO.whirl.mask |
          c.EFFECT_INFO.pixelate.mask |
          c.EFFECT_INFO.mosaic.mask)) ==
        0 &&
      e._direction % 90 == 0 &&
      Math.abs(A[0]) > 99 &&
      Math.abs(A[0]) < 101 &&
      Math.abs(A[1]) > 99 &&
      Math.abs(A[1]) < 101
    );
  }
  createMIP(A, e) {
    const t = this._largestMIPScale < A;
    if (!t) {
      this._silhouette.unlazy();
    }
    e ||= [0, 0];
    if (!e[0]) {
      e = [0, 0];
    }
    if (!e[1]) {
      e = [0, 0];
    }
    const i = (e[0] * 100) / 200 + 1;
    const o = (e[1] * 100) / 200 + 1;
    const s = n(this._size, 2);
    const a = s[0];
    const B = s[1];
    this._canvas.width = a * A * i;
    this._canvas.height = B * A * o;
    if (
      this._canvas.width <= 0 ||
      this._canvas.height <= 0 ||
      this._svgImage.naturalWidth <= 0 ||
      this._svgImage.naturalHeight <= 0
    ) {
      return super.getTexture();
    }
    this._context.clearRect(0, 0, this._canvas.width, this._canvas.height);
    this._context.setTransform(A, e[0], e[1], A, 0, 0);
    this._context.drawImage(this._svgImage, 0, 0);
    const c = this._canvas;
    const g = {
      auto: false,
      wrap: this._renderer.gl.CLAMP_TO_EDGE,
      src: c,
      premultiplyAlpha: true,
    };
    const E = r.createTexture(this._renderer.gl, g);
    if (t) {
      this._silhouette.update(c);
      this._largestMIPScale = A;
    }
    return E;
  }
  updateSilhouette(A = [100, 100]) {
    this.getTexture(A);
    this._silhouette.unlazy();
  }
  getTexture(A, e) {
    e ||= [0, 0];
    if (typeof e[0] != "number") {
      e = [0, 0];
    }
    if (typeof e[1] != "number") {
      e = [0, 0];
    }
    const t = A ? Math.max(Math.abs(A[0]), Math.abs(A[1])) : 100;
    const n = Math.min(t / 100, this._maxTextureScale);
    const i = Math.max(Math.ceil(Math.log2(n)) + 8, 0);
    const r = Math.pow(2, i - 8);
    if (this._svgImageLoaded) {
      if (!this._scaledMIPs[i] || !this.isTransformEqual(this._transform, e)) {
        this._scaledMIPs[i] = this.createMIP(r, e || [0, 0]);
        this._transform = e;
      }
    }
    return this._scaledMIPs[i] || super.getTexture();
  }
  isTransformEqual(A, e) {
    if (!A) {
      return false;
    }
    if (!e) {
      return false;
    }
    let t = 0;
    if (A[0] === e[0]) {
      t++;
    }
    if (A[1] === e[1]) {
      t++;
    }
    return t === 2;
  }
  resetMIPs() {
    this._scaledMIPs.forEach((A) => this._renderer.gl.deleteTexture(A));
    this._scaledMIPs.length = 0;
    this._largestMIPScale = 0;
  }
  setSVG(A, e) {
    const t = a(A);
    const n = B(t, this._renderer.customFonts);
    this._svgImageLoaded = false;
    const i = t.viewBox.baseVal;
    const r = i.x;
    const o = i.y;
    const s = i.width;
    const c = i.height;
    this._size[0] = s;
    this._size[1] = c;
    this._svgImage.onload = () => {
      if (s === 0 || c === 0) {
        super.setEmptyImageData();
        return;
      }
      const A = Math.ceil(Math.max(s, c));
      const t = this._renderer.maxTextureDimension;
      let n = 2;
      for (; A * n <= t; n *= 2) {
        this._maxTextureScale = n;
      }
      this.resetMIPs();
      if (e === undefined) {
        e = this.calculateRotationCenter();
      }
      this._rotationCenter[0] = e[0] - r;
      this._rotationCenter[1] = e[1] - o;
      this._svgImageLoaded = true;
      this.emitWasAltered();
    };
    this._svgImage.src = `data:image/svg+xml;utf8,${encodeURIComponent(n)}`;
  }
};
