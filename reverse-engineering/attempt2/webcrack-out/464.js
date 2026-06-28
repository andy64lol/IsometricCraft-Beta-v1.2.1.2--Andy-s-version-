const n = require("./465.js");
module.exports = class {
  constructor(A, e) {
    this._makeImage = A || (() => new Image());
    this._makeCanvas = e || (() => document.createElement("canvas"));
    this.stageWidth = 480;
    this.stageHeight = 360;
  }
  setStageSize(A, e) {
    this.stageWidth = A;
    this.stageHeight = e;
  }
  resize(A, e, t) {
    const n = this._makeCanvas();
    n.width = e;
    n.height = A.height;
    let i = n.getContext("2d");
    i.imageSmoothingEnabled = false;
    i.drawImage(A, 0, 0, n.width, n.height);
    const r = this._makeCanvas();
    r.width = e;
    r.height = t;
    i = r.getContext("2d");
    i.imageSmoothingEnabled = false;
    i.drawImage(n, 0, 0, r.width, r.height);
    return r;
  }
  convertResolution1Bitmap(A, e) {
    const t = this._makeImage();
    t.src = A;
    t.onload = () => {
      e(null, this.resize(t, t.width * 2, t.height * 2).toDataURL());
    };
    t.onerror = () => {
      e("Image load failed");
    };
  }
  getResizedWidthHeight(A, e) {
    const t = this.stageWidth;
    const n = this.stageHeight;
    if (A <= t && e <= n) {
      return {
        width: A * 2,
        height: e * 2,
      };
    }
    if (A <= t * 2 && e <= n * 2) {
      return {
        width: A,
        height: e,
      };
    }
    const i = A / e;
    if (i >= t / n) {
      return {
        width: t * 2,
        height: (t * 2) / i,
      };
    } else {
      return {
        width: n * 2 * i,
        height: n * 2,
      };
    }
  }
  importBitmap(A, e) {
    let t = A;
    if (A instanceof ArrayBuffer) {
      t = this.convertBinaryToDataURI(A, e);
    }
    return new Promise((A, e) => {
      const n = this._makeImage();
      n.src = t;
      n.onload = () => {
        const e = this.getResizedWidthHeight(n.width, n.height);
        const t = this.resize(n, e.width, e.height).toDataURL();
        A(this.convertDataURIToBinary(t));
      };
      n.onerror = () => {
        e("Image load failed");
      };
    });
  }
  convertDataURIToBinary(A) {
    const e = A.indexOf(";base64,") + ";base64,".length;
    const t = A.substring(e);
    const n = window.atob(t);
    const i = n.length;
    const r = new Uint8Array(new ArrayBuffer(i));
    for (let A = 0; A < i; A++) {
      r[A] = n.charCodeAt(A);
    }
    return r;
  }
  convertBinaryToDataURI(A, e) {
    return `data:${e};base64,${n.fromByteArray(new Uint8Array(A))}`;
  }
};
