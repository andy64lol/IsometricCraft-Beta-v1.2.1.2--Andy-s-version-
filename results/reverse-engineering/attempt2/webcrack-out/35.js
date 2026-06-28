const n = require("./19.js");
const i = require("./58.js");
const r = require("./488.js");
module.exports = class {
  constructor(A, e) {
    this._renderer = e;
    this._id = A;
    this._rotationCenter = n.v3.create(0, 0);
    this._texture = null;
    this._uniforms = {
      u_skinSize: [0, 0],
      u_skin: null,
    };
    this._silhouette = new r();
    this.private = false;
  }
  dispose() {
    this._id = i.ID_NONE;
  }
  get id() {
    return this._id;
  }
  get rotationCenter() {
    return this._rotationCenter;
  }
  get size() {
    return [0, 0];
  }
  useNearest(A, e) {
    return true;
  }
  calculateRotationCenter() {
    return [this.size[0] / 2, this.size[1] / 2];
  }
  getTexture(A, e) {
    return this._emptyImageTexture;
  }
  getFenceBounds(A, e) {
    return A.getAABB(e);
  }
  getUniforms(A) {
    this._uniforms.u_skin = this.getTexture(A);
    this._uniforms.u_skinSize = this.size;
    return this._uniforms;
  }
  emitWasAltered() {
    this._renderer.skinWasAltered(this);
  }
  updateSilhouette() {
    this._silhouette.unlazy();
  }
  _setTexture(A) {
    const e = this._renderer.gl;
    e.bindTexture(e.TEXTURE_2D, this._texture);
    e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, A);
    e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    this._silhouette.update(A);
  }
  setEmptyImageData() {
    this._texture = null;
    if (!this._emptyImageData) {
      this._emptyImageData = new ImageData(1, 1);
      const A = this._renderer.gl;
      const e = {
        auto: true,
        wrap: A.CLAMP_TO_EDGE,
        src: this._emptyImageData,
      };
      this._emptyImageTexture = n.createTexture(A, e);
    }
    this._rotationCenter[0] = 0;
    this._rotationCenter[1] = 0;
    this._silhouette.update(this._emptyImageData);
    this.emitWasAltered();
  }
  isTouchingNearest(A) {
    return this._silhouette.isTouchingNearest(A);
  }
  isTouchingLinear(A) {
    return this._silhouette.isTouchingLinear(A);
  }
};
