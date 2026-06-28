const n = require("./119.js");
const i = require("./122.js");
module.exports = class {
  constructor(A) {
    this._canvas = A || document.createElement("canvas");
    this._context = this._canvas.getContext("2d");
    this._measurements = {
      x: 0,
      y: 0,
      width: 0,
      height: 0,
    };
    this._cachedImage = null;
    this.loaded = false;
  }
  get canvas() {
    return this._canvas;
  }
  get size() {
    return [this._measurements.width, this._measurements.height];
  }
  get viewOffset() {
    return [this._measurements.x, this._measurements.y];
  }
  loadString(A, e) {
    this._cachedImage = null;
    const t = n(A, e);
    this._svgTag = t;
    this._measurements = {
      width: t.viewBox.baseVal.width,
      height: t.viewBox.baseVal.height,
      x: t.viewBox.baseVal.x,
      y: t.viewBox.baseVal.y,
    };
  }
  loadSVG(A, e, t) {
    this.loadString(A, e);
    this._createSVGImage(t);
  }
  _createSVGImage(A) {
    if (this._cachedImage === null) {
      this._cachedImage = new Image();
    }
    const e = this._cachedImage;
    e.onload = () => {
      this.loaded = true;
      if (A) {
        A();
      }
    };
    const t = this.toString(true);
    e.src = `data:image/svg+xml;utf8,${encodeURIComponent(t)}`;
    this.loaded = false;
  }
  toString(A) {
    return i(this._svgTag, A);
  }
  draw(A) {
    if (!this.loaded) {
      throw new Error("SVG image has not finished loading");
    }
    this._drawFromImage(A);
  }
  _drawFromImage(A) {
    if (this._cachedImage === null) {
      return;
    }
    const e = Number.isFinite(A) ? A : 1;
    const t = this._measurements;
    this._canvas.width = t.width * e;
    this._canvas.height = t.height * e;
    if (
      !(this._canvas.width <= 0) &&
      !(this._canvas.height <= 0) &&
      !(this._cachedImage.naturalWidth <= 0) &&
      !(this._cachedImage.naturalHeight <= 0)
    ) {
      this._context.clearRect(0, 0, this._canvas.width, this._canvas.height);
      this._context.setTransform(e, 0, 0, e, 0, 0);
      this._context.drawImage(this._cachedImage, 0, 0);
    }
  }
};
