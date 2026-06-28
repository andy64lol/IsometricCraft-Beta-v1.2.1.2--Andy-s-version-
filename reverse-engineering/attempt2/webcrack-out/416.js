const n = require("./9.js");
module.exports = class {
  constructor() {
    this.canvases = {};
  }
  attachRuntime(A) {
    this.runtime = A;
  }
  getCanvas(A) {
    return this.canvases[A];
  }
  deleteCanvas(A) {
    const e = this.canvases[A];
    delete this.canvases[A];
    return e;
  }
  newCanvas(A, e, t, i) {
    e = e || this.runtime.stageWidth;
    t = t || this.runtime.stageHeight;
    const r = i || n();
    const o = document.createElement("canvas");
    o.id = r;
    o.width = e;
    o.height = t;
    const s = {
      name: A,
      id: r,
      element: o,
      skinId: this.runtime.renderer
        ? this.runtime.renderer.createBitmapSkin(o, 1)
        : null,
      width: e,
      height: t,
      context: o.getContext("2d"),
    };
    this.canvases[r] = s;
    return s;
  }
  getCanvasByName(A) {
    return Object.values(this.canvases).find((e) => e.name === A);
  }
  getAllCanvases() {
    return Object.values(this.canvases);
  }
};
