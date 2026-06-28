const n = require("./17.js");
class i {
  constructor(A) {
    this.runtime = A;
    this.provider = null;
    this._skinId = -1;
    this._drawable = -1;
    this._ghost = 0;
    this._forceTransparentPreview = false;
  }
  static get FORMAT_IMAGE_DATA() {
    return "image-data";
  }
  static get FORMAT_CANVAS() {
    return "canvas";
  }
  static get DIMENSIONS() {
    return [480, 360];
  }
  static get ORDER() {
    return 1;
  }
  setProvider(A) {
    this.provider = A;
  }
  enableVideo() {
    if (this.provider) {
      return this.provider.enableVideo().then(() => this._setupPreview());
    } else {
      return null;
    }
  }
  disableVideo() {
    this._disablePreview();
    if (!this.provider) {
      return null;
    }
    this.provider.disableVideo();
  }
  getFrame(A) {
    let e = A.dimensions;
    let t = e === undefined ? i.DIMENSIONS : e;
    let n = A.mirror;
    let r = n === undefined ? this.mirror : n;
    let o = A.format;
    let s = o === undefined ? i.FORMAT_IMAGE_DATA : o;
    let a = A.cacheTimeout;
    let B = a === undefined ? this._frameCacheTimeout : a;
    if (this.provider) {
      return this.provider.getFrame({
        dimensions: t,
        mirror: r,
        format: s,
        cacheTimeout: B,
      });
    } else {
      return null;
    }
  }
  setPreviewGhost(A) {
    this._ghost = A;
    if (this._drawable !== -1) {
      this.runtime.renderer.updateDrawableEffect(
        this._drawable,
        "ghost",
        this._forceTransparentPreview ? 100 : A,
      );
    }
  }
  _disablePreview() {
    if (this._skinId !== -1) {
      this.runtime.renderer.updateBitmapSkin(
        this._skinId,
        new ImageData(...i.DIMENSIONS),
        1,
      );
      this.runtime.renderer.updateDrawableVisible(this._drawable, false);
    }
    this._renderPreviewFrame = null;
  }
  _setupPreview() {
    const A = this.runtime.renderer;
    if (A) {
      if (this._skinId === -1 && this._drawable === -1) {
        this._skinId = A.createBitmapSkin(new ImageData(...i.DIMENSIONS), 1);
        this._drawable = A.createDrawable(n.VIDEO_LAYER);
        A.updateDrawableSkinId(this._drawable, this._skinId);
        if (A.markSkinAsPrivate) {
          A.markSkinAsPrivate(this._skinId);
        }
      }
      if (!this._renderPreviewFrame) {
        A.updateDrawableEffect(
          this._drawable,
          "ghost",
          this._forceTransparentPreview ? 100 : this._ghost,
        );
        A.updateDrawableVisible(this._drawable, true);
        this._renderPreviewFrame = () => {
          clearTimeout(this._renderPreviewTimeout);
          if (!this._renderPreviewFrame) {
            return;
          }
          this._renderPreviewTimeout = setTimeout(
            this._renderPreviewFrame,
            this.runtime.currentStepTime,
          );
          const e = this.getFrame({
            format: i.FORMAT_IMAGE_DATA,
            cacheTimeout: this.runtime.currentStepTime,
          });
          if (e) {
            A.updateBitmapSkin(this._skinId, e, 1);
            this.runtime.requestRedraw();
          } else {
            A.updateBitmapSkin(this._skinId, new ImageData(...i.DIMENSIONS), 1);
          }
        };
        this._renderPreviewFrame();
      }
    }
  }
  get videoReady() {
    return !!this.provider && this.provider.videoReady;
  }
  postData(A) {
    let e = A.forceTransparentPreview;
    this._forceTransparentPreview = e;
    this.setPreviewGhost(this._ghost);
  }
}
module.exports = i;
