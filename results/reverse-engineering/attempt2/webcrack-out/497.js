const n = require("./19.js");
const i = require("./131.js");
const r = require("./80.js");
const o = require("./35.js");
module.exports = class extends o {
  constructor(A, e) {
    super(A);
    this._renderer = e;
    this._canvas = document.createElement("canvas");
    this._texture = null;
    this._size = [0, 0];
    this._renderedScale = 0;
    this._lines = [];
    this._textAreaSize = {
      width: 0,
      height: 0,
    };
    this._textDirty = true;
    this._textureDirty = true;
    this.measurementProvider = new r(
      this._canvas.getContext("2d", {
        willReadFrequently: true,
      }),
    );
    this.textWrapper = new i(this.measurementProvider);
    this.style = {};
  }
  dispose() {
    if (this._texture) {
      this._renderer.gl.deleteTexture(this._texture);
      this._texture = null;
    }
    this._canvas = null;
    this.textWrapper = null;
    this.measurementProvider = null;
  }
  setTextAndStyle(A) {
    this._text = A.text;
    this.style.FONT = A.font;
    this.style.COLOR = A.color;
    this.style.MAX_LINE_WIDTH = A.maxWidth;
    this.style.FONT_SIZE = A.size;
    this.style.LINE_HEIGHT = A.size + A.size / 7;
    this.style.ALIGN = A.align;
    this.style.STROKE_WIDTH = A.strokeWidth;
    this.style.STROKE_COLOR = A.strokeColor;
    this.style.VERTICAL_PADDING = A.size / 7;
    this.style.RAINBOW = A.rainbow;
    this.measurementProvider.setFontAndSize(
      this.style.FONT,
      this.style.FONT_SIZE,
    );
    this._textDirty = true;
    this._textureDirty = true;
    this.emitWasAltered();
  }
  _restyleCanvas() {
    this._canvas.getContext("2d", {
      willReadFrequently: true,
    }).font = `${this.style.FONT_SIZE}px ${this.style.FONT}, sans-serif`;
  }
  _reflowLines(A) {
    const e = this.style.MAX_LINE_WIDTH;
    this._lines = this.textWrapper.wrapText(
      e,
      this._text,
      this.style.FONT_SIZE,
      this.style.FONT,
    );
    this._size[0] = e;
    this._size[1] =
      this.style.LINE_HEIGHT * this._lines.length +
      this.style.VERTICAL_PADDING * 2;
    if (this.style.STROKE_WIDTH > 0) {
      this._size[0] += this.style.STROKE_WIDTH * 2;
      this._size[1] += this.style.STROKE_WIDTH * 2;
    }
    this._textDirty = false;
  }
  get width() {
    let A = 0;
    for (const e of this._lines) {
      A = Math.max(A, this.measurementProvider.measureText(e));
    }
    return A;
  }
  get height() {
    return this._size[1];
  }
  _renderText(A) {
    const e = this._canvas.getContext("2d", {
      willReadFrequently: true,
    });
    if (this._textDirty) {
      this._reflowLines(A);
    }
    this._canvas.width = Math.ceil(this._size[0] * A);
    this._canvas.height = Math.ceil(this._size[1] * A);
    this._restyleCanvas();
    e.setTransform(1, 0, 0, 1, 0, 0);
    e.clearRect(0, 0, this._canvas.width, this._canvas.height);
    e.scale(A, A);
    e.stroke();
    e.fill();
    e.fillStyle = this.style.COLOR;
    e.font = `${this.style.FONT_SIZE}px ${this.style.FONT}, sans-serif`;
    const t = this._lines;
    for (let A = 0; A < t.length; A++) {
      const n = t[A];
      const i = this.measurementProvider.measureText(n);
      let r = 0;
      if (this.style.ALIGN === "center") {
        r = this._size[0] / 2 - i / 2;
      }
      if (this.style.ALIGN === "right") {
        r = this._size[0] - i;
      }
      let o =
        this.style.LINE_HEIGHT * A +
        this.style.FONT_SIZE * 0.9 +
        this.style.VERTICAL_PADDING;
      if (this.style.STROKE_WIDTH > 0) {
        o += this.style.STROKE_WIDTH;
        e.lineWidth = this.style.STROKE_WIDTH * 2;
        e.strokeStyle = this.style.STROKE_COLOR;
        e.strokeText(n, r, o);
      }
      if (this.style.RAINBOW) {
        const A = e.createLinearGradient(r, 0, r + i, 0);
        const t = 12;
        for (let e = 0; e < t; e++) {
          A.addColorStop(e / t, `hsl(${(e * 360) / t}, 100%, 50%)`);
        }
        e.fillStyle = A;
      }
      e.fillText(n, r, o);
    }
    const n = [this._size[0] / 2, this.style.FONT_SIZE * 0.9];
    this._rotationCenter = n;
    this._renderedScale = A;
  }
  getTexture(A) {
    let e = (A ? Math.max(Math.abs(A[0]), Math.abs(A[1])) : 100) / 100;
    const t = this._renderer.customRenderConfig.textCostumeResolution;
    if (t.fixed || (t.capped && e > t.value)) {
      e = t.value;
    }
    if (this._textureDirty || this._renderedScale !== e) {
      if (this._renderedScale !== e) {
        this._textDirty = true;
      }
      this._renderText(e);
      if (this._canvas.width === 0 || this._canvas.height === 0) {
        return super.getTexture();
      }
      this._textureDirty = false;
      const A = this._canvas
        .getContext("2d", {
          willReadFrequently: true,
        })
        .getImageData(0, 0, this._canvas.width, this._canvas.height);
      const t = this._renderer.gl;
      if (this._texture === null) {
        const A = {
          auto: false,
          wrap: t.CLAMP_TO_EDGE,
        };
        this._texture = n.createTexture(t, A);
      }
      this._setTexture(A);
    }
    return this._texture;
  }
  get size() {
    if (this._textDirty) {
      this._reflowLines(this._renderedScale);
    }
    return this._size;
  }
  get maxScale() {
    return 10;
  }
};
