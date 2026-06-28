const n = require("./19.js");
const i = require("./35.js");
class r extends i {
  constructor(A, e) {
    super(A, e);
    this._costumeResolution = 1;
    this._textureSize = [0, 0];
  }
  dispose() {
    if (this._texture) {
      this._renderer.gl.deleteTexture(this._texture);
      this._texture = null;
    }
    super.dispose();
  }
  get size() {
    return [
      this._textureSize[0] / this._costumeResolution,
      this._textureSize[1] / this._costumeResolution,
    ];
  }
  getTexture(A) {
    return this._texture || super.getTexture();
  }
  setBitmap(A, e, t) {
    if (!A.width || !A.height) {
      super.setEmptyImageData();
      return;
    }
    const i = this._renderer.gl;
    let o = A;
    if (A instanceof HTMLCanvasElement && A.reusable !== false) {
      o = A.getContext("2d", {
        willReadFrequently: true,
      }).getImageData(0, 0, A.width, A.height);
    }
    if (this._texture === null) {
      const A = {
        auto: false,
        wrap: i.CLAMP_TO_EDGE,
      };
      this._texture = n.createTexture(i, A);
    }
    this._setTexture(o);
    this._costumeResolution = e || 2;
    this._textureSize = r._getBitmapSize(A);
    if (t === undefined) {
      t = this.calculateRotationCenter();
    }
    this._rotationCenter[0] = t[0];
    this._rotationCenter[1] = t[1];
    this.emitWasAltered();
  }
  static _getBitmapSize(A) {
    if (A instanceof HTMLImageElement) {
      return [A.naturalWidth || A.width, A.naturalHeight || A.height];
    } else if (A instanceof HTMLVideoElement) {
      return [A.videoWidth || A.width, A.videoHeight || A.height];
    } else {
      return [A.width, A.height];
    }
  }
}
module.exports = r;
