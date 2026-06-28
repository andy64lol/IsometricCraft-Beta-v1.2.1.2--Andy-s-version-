const n = require("./19.js");
const i = require("./80.js");
const r = require("./35.js");
const o = {
  MAX_LINE_WIDTH: 170,
  MIN_WIDTH: 50,
  STROKE_WIDTH: 4,
  PADDING: 10,
  CORNER_RADIUS: 16,
  TAIL_HEIGHT: 12,
  FONT: "Helvetica",
  FONT_SIZE: 14,
  FONT_HEIGHT_RATIO: 0.9,
  LINE_HEIGHT: 16,
  COLORS: {
    BUBBLE_FILL: "white",
    BUBBLE_STROKE: "rgba(0, 0, 0, 0.15)",
    TEXT_FILL: "#575E75",
  },
};
module.exports = class extends r {
  constructor(A, e) {
    super(A, e);
    this._canvas = document.createElement("canvas");
    this._size = [0, 0];
    this._renderedScale = 0;
    this._lines = [];
    this._textAreaSize = {
      width: 0,
      height: 0,
    };
    this._bubbleType = "";
    this._pointsLeft = false;
    this._textDirty = true;
    this._textureDirty = true;
    this.measurementProvider = new i(this._canvas.getContext("2d"));
    this.textWrapper = e.createTextWrapper(this.measurementProvider);
    this._props = o;
    this._restyleCanvas();
  }
  dispose() {
    if (this._texture) {
      this._renderer.gl.deleteTexture(this._texture);
      this._texture = null;
    }
    this._canvas = null;
    super.dispose();
  }
  get size() {
    if (this._textDirty) {
      this._reflowLines();
    }
    return this._size;
  }
  setTextBubble(A, e, t, n) {
    this._text = e;
    this._bubbleType = A;
    this._pointsLeft = t;
    if (typeof n == "object") {
      this._props = n;
    }
    this._restyleCanvas();
    this._textDirty = true;
    this._textureDirty = true;
    this.emitWasAltered();
  }
  _restyleCanvas() {
    this._canvas.getContext("2d").font =
      `${this._props.FONT_SIZE}px ${this._props.FONT}, sans-serif`;
  }
  _reflowLines() {
    this._canvas.getContext("2d");
    this._lines = this.textWrapper.wrapText(
      this._props.MAX_LINE_WIDTH,
      this._text,
    );
    let A = 0;
    for (const e of this._lines) {
      A = Math.max(A, this.measurementProvider.measureText(e));
    }
    this._props.LINE_HEIGHT = this._props.FONT_SIZE * 1.23;
    const e = Math.max(A, this._props.MIN_WIDTH) + this._props.PADDING * 2;
    const t =
      this._props.LINE_HEIGHT * this._lines.length + this._props.PADDING * 2;
    this._textAreaSize.width = e;
    this._textAreaSize.height = t;
    this._size[0] = e + this._props.STROKE_WIDTH;
    this._size[1] = t + this._props.STROKE_WIDTH + this._props.TAIL_HEIGHT;
    this._textDirty = false;
  }
  _renderTextBubble(A) {
    const e = this._canvas.getContext("2d");
    if (this._textDirty) {
      this._reflowLines();
    }
    const t = this._textAreaSize.width;
    const n = this._textAreaSize.height;
    this._canvas.width = Math.ceil(this._size[0] * A);
    this._canvas.height = Math.ceil(this._size[1] * A);
    this._restyleCanvas();
    e.setTransform(1, 0, 0, 1, 0, 0);
    e.clearRect(0, 0, this._canvas.width, this._canvas.height);
    e.scale(A, A);
    e.translate(this._props.STROKE_WIDTH * 0.5, this._props.STROKE_WIDTH * 0.5);
    e.save();
    if (this._pointsLeft) {
      e.scale(-1, 1);
      e.translate(-t, 0);
    }
    e.beginPath();
    e.moveTo(this._props.CORNER_RADIUS, n);
    e.arcTo(0, n, 0, n - this._props.CORNER_RADIUS, this._props.CORNER_RADIUS);
    e.arcTo(0, 0, t, 0, this._props.CORNER_RADIUS);
    e.arcTo(t, 0, t, n, this._props.CORNER_RADIUS);
    e.arcTo(t, n, t - this._props.CORNER_RADIUS, n, this._props.CORNER_RADIUS);
    e.save();
    e.translate(t - this._props.CORNER_RADIUS, n);
    if (this._bubbleType === "say") {
      e.bezierCurveTo(0, 4, 4, 8, 4, 10);
      e.arcTo(4, 12, 2, 12, 2);
      e.bezierCurveTo(-1, 12, -11, 8, -16, 0);
      e.closePath();
    } else {
      e.arc(-16, 0, 4, 0, Math.PI);
      e.closePath();
      e.moveTo(-7, 7.25);
      e.arc(-9.25, 7.25, 2.25, 0, Math.PI * 2);
      e.moveTo(0, 9.5);
      e.arc(-1.5, 9.5, 1.5, 0, Math.PI * 2);
    }
    e.restore();
    e.fillStyle = this._props.COLORS.BUBBLE_FILL;
    e.strokeStyle = this._props.COLORS.BUBBLE_STROKE;
    e.lineWidth = this._props.STROKE_WIDTH;
    e.stroke();
    e.fill();
    e.restore();
    e.fillStyle = this._props.COLORS.TEXT_FILL;
    e.font = `${this._props.FONT_SIZE}px ${this._props.FONT}, sans-serif`;
    const i = this._lines;
    for (let A = 0; A < i.length; A++) {
      const t = i[A];
      e.fillText(
        t,
        this._props.PADDING,
        this._props.PADDING +
          this._props.LINE_HEIGHT * A +
          this._props.FONT_HEIGHT_RATIO * this._props.FONT_SIZE,
      );
    }
    this._renderedScale = A;
  }
  updateSilhouette(A = [100, 100]) {
    this.getTexture(A);
  }
  getTexture(A) {
    const e = A ? Math.max(Math.abs(A[0]), Math.abs(A[1])) : 100;
    const t = Math.min(10, e / 100);
    if (this._textureDirty || this._renderedScale !== t) {
      this._renderTextBubble(t);
      this._textureDirty = false;
      const A = this._canvas
        .getContext("2d")
        .getImageData(0, 0, this._canvas.width, this._canvas.height);
      const e = this._renderer.gl;
      if (this._texture === null) {
        const A = {
          auto: false,
          wrap: e.CLAMP_TO_EDGE,
        };
        this._texture = n.createTexture(e, A);
      }
      this._setTexture(A);
    }
    return this._texture;
  }
  getAllProps() {
    return o;
  }
};
