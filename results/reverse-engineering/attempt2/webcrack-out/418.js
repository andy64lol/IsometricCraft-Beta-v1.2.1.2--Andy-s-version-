const n = require("./27.js");
const i = require("./9.js");
const r = require("./17.js");
class o {
  constructor(A, e, t, n = [1, 1]) {
    this.id = e ?? i();
    this.name = t;
    this.type = "canvas";
    this.customId = o.customId;
    this.runtime = A;
    this.renderer = A.renderer;
    this.canvas = document.createElement("canvas");
    this._costumeDrawer = this.renderer.createDrawable(r.SPRITE_LAYER);
    this._skinId = this.renderer.createBitmapSkin(this.canvas, 1);
    this._monitorUpToDate = false;
    this._cachedMonContent = [null, 0];
    this._cameraStuff = {
      x: 0,
      y: 0,
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
    };
    if (Array.isArray(n)) {
      this.size = n;
    } else if (n) {
      this.loadImage(n);
    }
  }
  serialize(A) {
    const e = A ?? this;
    return [e.id, e.name, e.canvas.toDataURL()];
  }
  getSnapshot() {
    const A = new Image();
    A.src = this.canvas.toDataURL();
    return A;
  }
  toReporterContent() {
    return this.canvas;
  }
  toMonitorContent() {
    if (!this._monitorUpToDate) {
      this._cachedMonContent = this.getSnapshot();
      this._monitorUpToDate = true;
    }
    return this._cachedMonContent;
  }
  toListEditor() {
    return this.toString();
  }
  fromListEditor(A) {
    if (this.toString() !== A) {
      this.loadImage(A);
    }
    return this;
  }
  toString() {
    return this.canvas.toDataURL();
  }
  toXML(A) {
    return `<variable type="canvas" id="${this.id}" islocal="${A}" iscloud="false">${n(this.name)}</variable>`;
  }
  toToolboxDefault(A) {
    return `<field name="${A}" id="${this.id}" variabletype="canvas">${n(this.name)}</field>`;
  }
  get size() {
    return [this.canvas.width, this.canvas.height];
  }
  set size(A) {
    this.canvas.width = A[0];
    this.canvas.height = A[1];
  }
  async loadImage(A) {
    if (A instanceof Image && !A.complete) {
      await new Promise((e) => {
        A.onload = e;
        A.onerror = e;
      });
    }
    if (typeof A == "string") {
      await new Promise((e) => {
        const t = A;
        (A = new Image()).onload = e;
        A.onerror = e;
        A.src = t;
      });
    }
    this.canvas.width = A.width;
    this.canvas.height = A.height;
    this.canvas.getContext("2d").drawImage(A, 0, 0);
    this.updateCanvasContentRenders();
  }
  stampDrawable(A, e, t) {
    if (!this.renderer._allDrawables[A]) {
      return;
    }
    const n = this.renderer.extractDrawableScreenSpace(A);
    if (!n) {
      return;
    }
    this.canvas.getContext("2d").putImageData(n.imageData, e, t);
  }
  stampCostume(A, e, t, n) {
    const i =
      e !== "__current__"
        ? (() => {
            const t = A.getCostumeIndexByName(e);
            const n = A.getCostumes()[t];
            return this.renderer._allSkins[n.skinId];
          })()
        : this.renderer._allDrawables[A.drawableID].skin;
    const r = this.canvas.getContext("2d");
    if (i._svgImage) {
      r.drawImage(i._svgImage, t, n);
    } else if (i._canvas) {
      r.drawImage(i._canvas, t, n);
    } else {
      this.renderer.updateDrawableSkinId(this._costumeDrawer, i.id);
      this.stampDrawable(this._costumeDrawer);
    }
  }
  updateCanvasContentRenders() {
    this._monitorUpToDate = false;
    const A = Math.max(this.canvas.width, 1);
    const e = Math.max(this.canvas.height, 1);
    const t = this.canvas.getContext("2d");
    const n = this.renderer._allSkins[this._skinId];
    t.save();
    t.resetTransform();
    const i = t.getImageData(0, 0, A, e);
    t.restore();
    n._setTexture(i);
    n.emitWasAltered();
    this.runtime.requestRedraw();
  }
  applyCanvasToTarget(A) {
    this.renderer.updateDrawableSkinId(A.drawableID, this._skinId);
  }
}
var s;
var a;
var B;
s = o;
B = "canvasData";
if (
  (a = (function (A) {
    var e = (function (A, e) {
      if (typeof A != "object" || !A) {
        return A;
      }
      var t = A[Symbol.toPrimitive];
      if (t !== undefined) {
        var n = t.call(A, e || "default");
        if (typeof n != "object") {
          return n;
        }
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return (e === "string" ? String : Number)(A);
    })(A, "string");
    if (typeof e == "symbol") {
      return e;
    } else {
      return e + "";
    }
  })((a = "customId"))) in s
) {
  Object.defineProperty(s, a, {
    value: B,
    enumerable: true,
    configurable: true,
    writable: true,
  });
} else {
  s[a] = B;
}
module.exports = o;
