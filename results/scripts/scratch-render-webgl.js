/**
 * @file scratch-render-webgl.js
 * @tier engine
 * @origin webpack module 482.js (webcrack-extracted)
 *
 * scratch-render WebGL renderer. Manages the game canvas, sprite drawing, skin updates, and the overlay DOM layer.
 */
import r from "../reverse-engineering/attempt2/webcrack-out/32.js";
import o from "../reverse-engineering/attempt2/webcrack-out/483.js";
import s from "./twgl-webgl-helper.js";
import a from "../reverse-engineering/attempt2/webcrack-out/39.js";
import B from "../reverse-engineering/attempt2/webcrack-out/35.js";
import c from "../reverse-engineering/attempt2/webcrack-out/489.js";
import g from "../reverse-engineering/attempt2/webcrack-out/490.js";
import E from "../reverse-engineering/attempt2/webcrack-out/128.js";
import Q from "../reverse-engineering/attempt2/webcrack-out/494.js";
import u from "../reverse-engineering/attempt2/webcrack-out/58.js";
import l from "../reverse-engineering/attempt2/webcrack-out/46.js";
import h from "../reverse-engineering/attempt2/webcrack-out/495.js";
import w from "../reverse-engineering/attempt2/webcrack-out/496.js";
import C from "../reverse-engineering/attempt2/webcrack-out/497.js";
import I from "../reverse-engineering/attempt2/webcrack-out/129.js";
import M from "../reverse-engineering/attempt2/webcrack-out/80.js";
import d from "../reverse-engineering/attempt2/webcrack-out/130.js";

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
const p = s.v3.create();
const m = new E();
const f = new E();
const F = new Uint8ClampedArray(4);
const D = new Uint8ClampedArray(4);
const Y = [3, 3];
const N = (A, e, t) =>
  (A[0] & 248) == (e[t + 0] & 248) &&
  (A[1] & 248) == (e[t + 1] & 248) &&
  (A[2] & 240) == (e[t + 2] & 240);
let y;
let U;
class T extends r {
  static isSupported(A) {
    try {
      A = A || document.createElement("canvas");
      const e = {
        alpha: true,
        stencil: true,
        antialias: false,
        xrCompatible: true,
      };
      return (
        !!A.getContext("webgl2", e) ||
        !!A.getContext("experimental-webgl", e) ||
        !!A.getContext("webgl", e)
      );
    } catch (A) {
      return false;
    }
  }
  static _getContext(A) {
    const e = {
      alpha: true,
      stencil: true,
      antialias: false,
      xrCompatible: true,
      powerPreference: T.powerPreference,
    };
    return s.getContext(A, e) || s.getWebGLContext(A, e);
  }
  constructor(A, e, n, i, r) {
    super();
    const o = (this._gl = T._getContext(A));
    if (!o) {
      throw new Error(
        "Could not get WebGL context: this browser or environment may not support WebGL.",
      );
    }
    this._useGpuMode = T.UseGpuModes.Automatic;
    this._allDrawables = [];
    this._allSkins = [];
    this._drawList = [];
    this._groupOrdering = [];
    this._layerGroups = {};
    this._nextDrawableId = u.ID_NONE + 1;
    this._nextSkinId = u.ID_NONE + 1;
    this._projection = s.m4.identity();
    this._shaderManager = new l(o);
    this._regionId = null;
    this._exitRegion = null;
    this._backgroundDrawRegionId = {
      enter: () => this._enterDrawBackground(),
      exit: () => this._exitDrawBackground(),
    };
    this._snapshotCallbacks = [];
    this._backgroundColor4f = [0, 0, 0, 1];
    this._backgroundColor3b = new Uint8ClampedArray(3);
    this._penSkinId = null;
    this.customRenderConfig = {
      textCostumeResolution: {
        capped: false,
        fixed: false,
        value: 1,
      },
    };
    this.useHighQualityRender = true;
    this.offscreenTouching = false;
    this.dirty = true;
    this.overlayContainer = document.createElement("div");
    this.overlayContainer.className = "scratch-render-overlays";
    this._overlays = [];
    if (!U) {
      U = document.createElement("style");
      U.textContent = require("./505.js");
      U.className = "scratch-render-styles";
      document.head.appendChild(U);
    }
    this._createGeometry();
    this.on(u.Events.NativeSizeChanged, this.onNativeSizeChanged);
    this.setBackgroundColor(1, 1, 1);
    this.setStageSize(e || -240, n || 240, i || -180, r || 180);
    this.resize(this._nativeSize[0], this._nativeSize[1]);
    o.disable(o.DEPTH_TEST);
    o.enable(o.BLEND);
    o.blendFunc(o.ONE, o.ONE_MINUS_SRC_ALPHA);
    this.xrEnabled = false;
    this.xrSplitting = false;
    this.xrSplitOffset = 0;
    this.xrLayer = null;
    this.renderOffscreen = true;
    this.allowPrivateSkinAccess = true;
    this.maxTextureDimension = 2048;
    this.customFonts = {};
    this._customFontStyles = null;
    this.exports = {
      twgl: s,
      SVGRenderer: a,
      Drawable: g,
      Skin: B,
      BitmapSkin: c,
      TextBubbleSkin: w,
      PenSkin: Q,
      SVGSkin: h,
      CanvasMeasurementProvider: M,
      Rectangle: E,
    };
  }
  setRenderOffscreen(A) {
    this.renderOffscreen = A;
    this.dirty = true;
    this.draw();
  }
  setUseHighQualityRender(A) {
    this.dirty = true;
    this.useHighQualityRender = A;
    this.emit(u.Events.UseHighQualityRenderChanged, A);
    this._updateRenderQuality();
  }
  _updateRenderQuality() {
    if (this._penSkinId !== null) {
      const A = this._allSkins[this._penSkinId];
      if (A) {
        if (this.useHighQualityRender) {
          A.setRenderQuality(this.canvas.width / this._nativeSize[0]);
        } else {
          A.setRenderQuality(1);
        }
      }
    }
    for (const A of this._allDrawables) {
      if (A) {
        A.setHighQuality(this.useHighQualityRender);
      }
    }
  }
  setPrivateSkinAccess(A) {
    this.allowPrivateSkinAccess = A;
    this.emit(u.Events.AllowPrivateSkinAccessChanged, A);
  }
  setMaxTextureDimension(A) {
    const e = this._gl.getParameter(this._gl.MAX_TEXTURE_SIZE);
    this.maxTextureDimension = Math.min(A, e);
  }
  get gl() {
    return this._gl;
  }
  get canvas() {
    return this._gl && this._gl.canvas;
  }
  resize(A, e) {
    const t = this._gl.canvas;
    const n = window.devicePixelRatio || 1;
    const i = A * n;
    const r = e * n;
    if (t.width !== i || t.height !== r) {
      t.width = i;
      t.height = r;
      this._updateRenderQuality();
      this._updateOverlays();
      this.dirty = true;
      this.draw();
    }
  }
  setBackgroundColor(A, e, t, n = 1) {
    this.dirty = true;
    this._backgroundColor4f[0] = A * n;
    this._backgroundColor4f[1] = e * n;
    this._backgroundColor4f[2] = t * n;
    this._backgroundColor4f[3] = n;
    this._backgroundColor3b[0] = A * n * 255;
    this._backgroundColor3b[1] = e * n * 255;
    this._backgroundColor3b[2] = t * n * 255;
  }
  setDebugCanvas(A) {
    this._debugCanvas = A;
  }
  setUseGpuMode(A) {
    this._useGpuMode = A;
  }
  setStageSize(A, e, t, n) {
    this._xLeft = A;
    this._xRight = e;
    this._yBottom = t;
    this._yTop = n;
    this._projection = s.m4.ortho(A, e, t, n, -1, 1);
    this._setNativeSize(Math.abs(e - A), Math.abs(t - n));
  }
  getNativeSize() {
    return [this._nativeSize[0], this._nativeSize[1]];
  }
  _setNativeSize(A, e) {
    this._nativeSize = [A, e];
    this._updateOverlays();
    this.emit(u.Events.NativeSizeChanged, {
      newSize: this._nativeSize,
    });
  }
  addOverlay(A, e = "scale") {
    const t = document.createElement("div");
    t.appendChild(A);
    this.overlayContainer.appendChild(t);
    const n = {
      container: t,
      userElement: A,
      mode: e,
    };
    this._overlays.push(n);
    this._updateOverlays();
    return n;
  }
  removeOverlay(A) {
    const e = this._overlays.findIndex((e) => e.userElement === A);
    if (e !== -1) {
      this._overlays[e].container.remove();
      this._overlays.splice(e, 1);
    }
  }
  _updateOverlays() {
    const A = n(this._nativeSize, 2);
    const e = A[0];
    const t = A[1];
    const i = this.canvas.width / window.devicePixelRatio;
    const r = this.canvas.height / window.devicePixelRatio;
    this.overlayContainer.style.width = `${i}px`;
    this.overlayContainer.style.height = `${r}px`;
    for (const A of this._overlays) {
      const n = A.container;
      if (A.mode === "scale" || A.mode === "scale-centered") {
        const o = i / e;
        const s = r / t;
        n.style.width = `${e}px`;
        n.style.height = `${t}px`;
        const a = `scale(${o}, ${s})`;
        n.style.transformOrigin = "top left";
        if (A.mode === "scale") {
          n.style.transform = a;
        } else {
          const A = `translate(${e / 2}px, ${t / 2}px)`;
          n.style.transform = `${a} ${A}`;
        }
      } else {
        n.style.transform = "";
        n.style.width = "100%";
        n.style.height = "100%";
      }
    }
  }
  createBitmapSkin(A, e, t) {
    const n = this._nextSkinId++;
    const i = new c(n, this);
    i.setBitmap(A, e, t);
    this._allSkins[n] = i;
    return n;
  }
  createSVGSkin(A, e) {
    const t = this._nextSkinId++;
    const n = new h(t, this);
    n.setSVG(A, e);
    this._allSkins[t] = n;
    return t;
  }
  createPenSkin() {
    const A = this._nextSkinId++;
    const e = new Q(A, this);
    this._allSkins[A] = e;
    this._penSkinId = A;
    this._updateRenderQuality();
    return A;
  }
  createTextSkin(A, e, t, n) {
    const i = this._nextSkinId++;
    const r = new w(i, this);
    r.setTextBubble(A, e, t, n);
    this._allSkins[i] = r;
    return i;
  }
  updateSVGSkin(A, e, t) {
    if (this._allSkins[A] instanceof h) {
      this._allSkins[A].setSVG(e, t);
      return;
    }
    const n = new h(A, this);
    n.setSVG(e, t);
    this._reskin(A, n);
  }
  updateBitmapSkin(A, e, t, n) {
    if (this._allSkins[A] instanceof c) {
      this._allSkins[A].setBitmap(e, t, n);
      return;
    }
    const i = new c(A, this);
    i.setBitmap(e, t, n);
    this._reskin(A, i);
  }
  _reskin(A, e) {
    const t = this._allSkins[A];
    this._allSkins[A] = e;
    for (const A of this._allDrawables) {
      if (A && A.skin === t) {
        A.skin = e;
      }
    }
    t.dispose();
  }
  updateTextSkin(A, e, t, n, i) {
    if (this._allSkins[A] instanceof w) {
      this._allSkins[A].setTextBubble(e, t, n, i);
      return;
    }
    const r = new w(A, this);
    r.setTextBubble(e, t, n, i);
    this._reskin(A, r);
  }
  updateTextCostumeSkin(A) {
    if (A.skinId && this._allSkins[A.skinId] instanceof C) {
      this._allSkins[A.skinId].setTextAndStyle(A);
      return A.skinId;
    }
    const e = this._nextSkinId++;
    const t = new C(e, this);
    this._allSkins[e] = t;
    t.setTextAndStyle(A);
    return e;
  }
  destroySkin(A) {
    this._allSkins[A].dispose();
    delete this._allSkins[A];
  }
  createDrawable(A) {
    if (!A || !Object.prototype.hasOwnProperty.call(this._layerGroups, A)) {
      d.warn("Cannot create a drawable without a known layer group");
      return;
    }
    const e = this._nextDrawableId++;
    const t = new g(e, this);
    this._allDrawables[e] = t;
    this._addToDrawList(e, A);
    t.setHighQuality(this.useHighQualityRender);
    t.skin = null;
    return e;
  }
  createTextWrapper(A) {
    return new ((y ||= require("./131.js")), y)(A);
  }
  markSkinAsPrivate(A) {
    const e = this._allSkins[A];
    if (e) {
      e.private = true;
    }
  }
  markDrawableAsNoninteractive(A) {
    const e = this._allDrawables[A];
    if (e) {
      e.interactive = false;
    }
  }
  setLayerGroupOrdering(A) {
    const e = {};
    for (let A = 0; A < this._groupOrdering.length; A++) {
      const t = this._groupOrdering[A];
      const n = this._layerGroups[t];
      const i = n.drawListOffset;
      const r = this._endIndexForKnownLayerGroup(n);
      e[t] = this._drawList.slice(i, r);
    }
    this._drawList = [];
    this._groupOrdering = A;
    for (let A = 0; A < this._groupOrdering.length; A++) {
      const t = this._groupOrdering[A];
      const n = e[t];
      if (n) {
        this._drawList = this._drawList.concat(n);
      }
      this._layerGroups[t] = {
        groupIndex: A,
        drawListOffset: this._drawList.length,
      };
    }
  }
  _addToDrawList(A, e) {
    const t = this._layerGroups[e];
    const n = t.groupIndex;
    const i = this._endIndexForKnownLayerGroup(t);
    this._drawList.splice(i, 0, A);
    this._updateOffsets("add", n);
  }
  _updateOffsets(A, e) {
    for (let t = e + 1; t < this._groupOrdering.length; t++) {
      const e = this._groupOrdering[t];
      if (A === "add") {
        this._layerGroups[e].drawListOffset++;
      } else if (A === "delete") {
        this._layerGroups[e].drawListOffset--;
      }
    }
  }
  get _visibleDrawList() {
    return this._drawList.filter((A) => this._allDrawables[A]._visible);
  }
  _endIndexForKnownLayerGroup(A) {
    const e = A.groupIndex;
    if (e === this._groupOrdering.length - 1) {
      return this._drawList.length;
    } else {
      return this._layerGroups[this._groupOrdering[e + 1]].drawListOffset;
    }
  }
  destroyDrawable(A, e) {
    if (!e || !Object.prototype.hasOwnProperty.call(this._layerGroups, e)) {
      d.warn("Cannot destroy drawable without known layer group.");
      return;
    }
    this.dirty = true;
    this._allDrawables[A].dispose();
    delete this._allDrawables[A];
    const t = this._layerGroups[e];
    const n = this._endIndexForKnownLayerGroup(t);
    let i = t.drawListOffset;
    while (i < n && this._drawList[i] !== A) {
      i++;
    }
    if (i < n) {
      this._drawList.splice(i, 1);
      this._updateOffsets("delete", t.groupIndex);
    } else {
      d.warn(
        "Could not destroy drawable that could not be found in layer group.",
      );
    }
  }
  getDrawableOrder(A) {
    return this._drawList.indexOf(A);
  }
  setDrawableOrder(A, e, t, n, i) {
    if (!t || !Object.prototype.hasOwnProperty.call(this._layerGroups, t)) {
      d.warn("Cannot set the order of a drawable without a known layer group.");
      return;
    }
    this.dirty = true;
    const r = this._layerGroups[t];
    const o = r.drawListOffset;
    const s = this._endIndexForKnownLayerGroup(r);
    let a = o;
    while (a < s && this._drawList[a] !== A) {
      a++;
    }
    if (a < s) {
      if (e === 0) {
        return a;
      }
      this._drawList.splice(a, 1)[0];
      let t = e;
      if (n) {
        t += a;
      }
      const r = (i || 0) + o;
      const B = r >= o && r < s ? r : o;
      t = Math.max(t, B);
      t = Math.min(t, s);
      this._drawList.splice(t, 0, A);
      return t;
    }
    return null;
  }
  skinWasAltered(A) {
    for (let e = 0; e < this._drawList.length; e++) {
      const t = this._drawList[e];
      const n = this._allDrawables[t];
      if (n._skin === A) {
        n._skinWasAltered();
      }
    }
  }
  draw() {
    if (!this.dirty) {
      return;
    }
    if (this.xrEnabled && !this.xrLayer) {
      return;
    }
    this.dirty = false;
    this._doExitDrawRegion();
    const A = this._gl;
    const e = this.xrLayer;
    if (this.xrEnabled) {
      A.bindFramebuffer(A.FRAMEBUFFER, e.framebuffer);
      A.viewport(0, 0, e.framebufferWidth, e.framebufferHeight);
      A.clearColor(0, 0, 0, 0);
    } else {
      s.bindFramebufferInfo(A, null);
      A.viewport(0, 0, A.canvas.width, A.canvas.height);
      A.clearColor(...this._backgroundColor4f);
    }
    A.clear(A.COLOR_BUFFER_BIT);
    const t = this._snapshotCallbacks.length > 0;
    if (this.xrSplitting) {
      const n = this.xrEnabled ? e.framebufferWidth : A.canvas.width;
      const i = this.xrEnabled ? e.framebufferHeight : A.canvas.height;
      const r = this._xRight - this._xLeft;
      const o = s.m4.ortho(
        this._xLeft + this.xrSplitOffset,
        this._xRight + r + this.xrSplitOffset,
        this._yBottom,
        this._yTop,
        -1,
        1,
      );
      const a = s.m4.ortho(
        this._xLeft - r - this.xrSplitOffset,
        this._xRight + r - r - this.xrSplitOffset,
        this._yBottom,
        this._yTop,
        -1,
        1,
      );
      A.enable(A.SCISSOR_TEST);
      A.scissor(0, 0, n / 2, i);
      this._drawThese(this._drawList, l.DRAW_MODE.default, o, {
        framebufferWidth: n,
        framebufferHeight: i,
        skipPrivateSkins: t,
      });
      A.scissor(n / 2, 0, n / 2, i);
      this._drawThese(this._drawList, l.DRAW_MODE.default, a, {
        framebufferWidth: n,
        framebufferHeight: i,
        skipPrivateSkins: t,
      });
      A.disable(A.SCISSOR_TEST);
    } else {
      this._drawThese(this._drawList, l.DRAW_MODE.default, this._projection, {
        framebufferWidth: A.canvas.width,
        framebufferHeight: A.canvas.height,
        skipPrivateSkins: t,
      });
    }
    if (t) {
      const e = A.canvas.toDataURL();
      this._snapshotCallbacks.forEach((A) => A(e));
      this._snapshotCallbacks = [];
      this.dirty = true;
    }
  }
  getBounds(A) {
    const e = this._allDrawables[A];
    if (e.needsConvexHullPoints()) {
      const t = this._getConvexHullPointsForDrawable(A);
      e.setConvexHullPoints(t);
    }
    const t = e.getFastBounds();
    if (this._debugCanvas) {
      const A = this._gl;
      this._debugCanvas.width = A.canvas.width;
      this._debugCanvas.height = A.canvas.height;
      const e = this._debugCanvas.getContext("2d", {
        willReadFrequently: true,
      });
      e.drawImage(A.canvas, 0, 0);
      e.strokeStyle = "#FF0000";
      const n = window.devicePixelRatio;
      e.strokeRect(
        n * (t.left + this._nativeSize[0] / 2),
        n * (-t.top + this._nativeSize[1] / 2),
        n * (t.right - t.left),
        n * (-t.bottom + t.top),
      );
    }
    return t;
  }
  getBoundsForBubble(A) {
    const e = this._allDrawables[A];
    if (e.needsConvexHullPoints()) {
      const t = this._getConvexHullPointsForDrawable(A);
      e.setConvexHullPoints(t);
    }
    const t = e.getBoundsForBubble();
    if (this._debugCanvas) {
      const A = this._gl;
      this._debugCanvas.width = A.canvas.width;
      this._debugCanvas.height = A.canvas.height;
      const e = this._debugCanvas.getContext("2d", {
        willReadFrequently: true,
      });
      e.drawImage(A.canvas, 0, 0);
      e.strokeStyle = "#FF0000";
      const n = window.devicePixelRatio;
      e.strokeRect(
        n * (t.left + this._nativeSize[0] / 2),
        n * (-t.top + this._nativeSize[1] / 2),
        n * (t.right - t.left),
        n * (-t.bottom + t.top),
      );
    }
    return t;
  }
  getCurrentSkinSize(A) {
    const e = this._allDrawables[A];
    return this.getSkinSize(e.skin.id);
  }
  getSkinSize(A) {
    return this._allSkins[A].size;
  }
  getSkinRotationCenter(A) {
    return this._allSkins[A].calculateRotationCenter();
  }
  isTouchingColor(A, e, t) {
    const n = this._candidatesTouching(A, this._visibleDrawList);
    let i;
    if (N(e, this._backgroundColor3b, 0)) {
      i = this._touchingBounds(A);
      if (i === null) {
        return false;
      }
    } else {
      if (n.length === 0) {
        return false;
      }
      i = this._candidatesBounds(n);
    }
    const r = this._getMaxPixelsForCPU();
    const o =
      this._debugCanvas &&
      this._debugCanvas.getContext("2d", {
        willReadFrequently: true,
      });
    if (o) {
      this._debugCanvas.width = i.width;
      this._debugCanvas.height = i.height;
    }
    if (i.width * i.height * (n.length + 1) >= r) {
      this._isTouchingColorGpuStart(A, n.map((A) => A.id).reverse(), i, e, t);
    }
    const s = this._allDrawables[A];
    const a = p;
    const B = F;
    const c = Boolean(t);
    s.updateCPURenderAttributes();
    const E = ~l.EFFECT_INFO.ghost.mask;
    for (let A = i.bottom; A <= i.top; A++) {
      if (i.width * (A - i.bottom) * (n.length + 1) >= r) {
        return this._isTouchingColorGpuFin(i, e, A - i.bottom);
      }
      for (let r = i.left; r <= i.right; r++) {
        a[1] = A;
        a[0] = r;
        if (
          (c
            ? ((Q = g.sampleColor4b(a, s, B, E)),
              (u = t),
              Q[3] > 0 &&
                (Q[0] & 252) == (u[0] & 252) &&
                (Q[1] & 252) == (u[1] & 252) &&
                (Q[2] & 252) == (u[2] & 252))
            : s.isTouching(a)) &&
          (T.sampleColor3b(a, n, B),
          o &&
            ((o.fillStyle = `rgb(${B[0]},${B[1]},${B[2]})`),
            o.fillRect(r - i.left, i.bottom - A, 1, 1)),
          N(B, e, 0))
        ) {
          return true;
        }
      }
    }
    var Q;
    var u;
    return false;
  }
  _getMaxPixelsForCPU() {
    switch (this._useGpuMode) {
      case T.UseGpuModes.ForceCPU:
        return Infinity;
      case T.UseGpuModes.ForceGPU:
        return 0;
      case T.UseGpuModes.Automatic:
      default:
        return 40000;
    }
  }
  _enterDrawBackground() {
    const A = this.gl;
    const e = this._shaderManager.getShader(l.DRAW_MODE.background, 0);
    A.disable(A.BLEND);
    A.useProgram(e.program);
    s.setBuffersAndAttributes(A, e, this._bufferInfo);
  }
  _exitDrawBackground() {
    const A = this.gl;
    A.enable(A.BLEND);
  }
  _isTouchingColorGpuStart(A, e, t, n, i) {
    this._doExitDrawRegion();
    const r = this._gl;
    s.bindFramebufferInfo(r, this._queryBufferInfo);
    r.viewport(0, 0, t.width, t.height);
    const o = s.m4.ortho(t.left, t.right, t.top, t.bottom, -1, 1);
    let a;
    r.clearColor(0, 0, 0, 0);
    r.clear(r.COLOR_BUFFER_BIT | r.STENCIL_BUFFER_BIT);
    if (i) {
      a = {
        u_colorMask: [i[0] / 255, i[1] / 255, i[2] / 255],
        u_colorMaskTolerance: 2 / 255,
      };
    }
    try {
      r.enable(r.STENCIL_TEST);
      r.stencilFunc(r.ALWAYS, 1, 1);
      r.stencilOp(r.KEEP, r.KEEP, r.REPLACE);
      r.colorMask(false, false, false, false);
      this._drawThese(
        [A],
        i ? l.DRAW_MODE.colorMask : l.DRAW_MODE.silhouette,
        o,
        {
          extraUniforms: a,
          ignoreVisibility: true,
          effectMask: ~l.EFFECT_INFO.ghost.mask,
        },
      );
      r.stencilFunc(r.EQUAL, 1, 1);
      r.stencilOp(r.KEEP, r.KEEP, r.KEEP);
      r.colorMask(true, true, true, true);
      this.enterDrawRegion(this._backgroundDrawRegionId);
      const t = {
        u_backgroundColor: this._backgroundColor4f,
      };
      const n = this._shaderManager.getShader(l.DRAW_MODE.background, 0);
      s.setUniforms(n, t);
      s.drawBufferInfo(r, this._bufferInfo, r.TRIANGLES);
      this._drawThese(e, l.DRAW_MODE.default, o, {
        idFilterFunc: (e) => e !== A,
      });
    } finally {
      r.colorMask(true, true, true, true);
      r.disable(r.STENCIL_TEST);
      this._doExitDrawRegion();
    }
  }
  _isTouchingColorGpuFin(A, e, t) {
    const n = this._gl;
    const i = new Uint8Array(Math.floor(A.width * (A.height - t) * 4));
    n.readPixels(0, 0, A.width, A.height - t, n.RGBA, n.UNSIGNED_BYTE, i);
    if (this._debugCanvas) {
      this._debugCanvas.width = A.width;
      this._debugCanvas.height = A.height;
      const e = this._debugCanvas.getContext("2d", {
        willReadFrequently: true,
      });
      const n = e.getImageData(0, 0, A.width, A.height - t);
      n.data.set(i);
      e.putImageData(n, 0, 0);
    }
    for (let A = 0; A < i.length; A += 4) {
      if (i[A + 3] !== 0 && N(e, i, A)) {
        return true;
      }
    }
    return false;
  }
  isTouchingDrawables(A, e = this._drawList) {
    const t = this._candidatesTouching(
      A,
      e.filter((A) => this._allDrawables[A]._visible),
    );
    if (t.length === 0 || !this._allDrawables[A]._visible) {
      return false;
    }
    const n = this._candidatesBounds(t);
    const i = this._allDrawables[A];
    const r = p;
    i.updateCPURenderAttributes();
    for (let A = n.left; A <= n.right; A++) {
      r[0] = A;
      for (let A = n.bottom; A <= n.top; A++) {
        r[1] = A;
        if (i.isTouching(r)) {
          for (let A = 0; A < t.length; A++) {
            if (t[A].drawable.isTouching(r)) {
              return true;
            }
          }
        }
      }
    }
    return false;
  }
  getTouchingDrawablesPoint(A, e = this._drawList) {
    const t = this._candidatesTouching(
      A,
      e.filter((A) => this._allDrawables[A]._visible),
    );
    if (t.length === 0 || !this._allDrawables[A]._visible) {
      return null;
    }
    const n = this._candidatesBounds(t);
    const i = this._allDrawables[A];
    const r = p;
    i.updateCPURenderAttributes();
    for (let A = n.left; A <= n.right; A++) {
      r[0] = A;
      for (let A = n.bottom; A <= n.top; A++) {
        r[1] = A;
        if (i.isTouching(r)) {
          for (let A = 0; A < t.length; A++) {
            if (t[A].drawable.isTouching(r)) {
              return r;
            }
          }
        }
      }
    }
    return null;
  }
  clientSpaceToScratchBounds(A, e, t = 1, n = 1) {
    const i = this._gl;
    const r = this._nativeSize[0] / i.canvas.clientWidth;
    const o = this._nativeSize[1] / i.canvas.clientHeight;
    t *= r;
    n *= o;
    t = Math.max(1, Math.min(Math.round(t), Y[0]));
    n = Math.max(1, Math.min(Math.round(n), Y[1]));
    const s = A * r - (t - 1) / 2;
    const a = e * o + (n - 1) / 2;
    const B = t % 2 ? 0 : -0.5;
    const c = n % 2 ? 0 : -0.5;
    const g = new E();
    g.initFromBounds(
      Math.floor(this._xLeft + s + B),
      Math.floor(this._xLeft + s + B + t - 1),
      Math.ceil(this._yTop - a + c),
      Math.ceil(this._yTop - a + c + n - 1),
    );
    return g;
  }
  drawableTouching(A, e, t, n, i) {
    const r = this._allDrawables[A];
    if (!r) {
      return false;
    }
    const o = this.clientSpaceToScratchBounds(e, t, n, i);
    const a = r.getFastBounds();
    a.snapToInt();
    if (!a.intersects(o)) {
      return false;
    }
    r.updateCPURenderAttributes();
    const B = s.v3.create();
    for (B[1] = o.bottom; B[1] <= o.top; B[1]++) {
      for (B[0] = o.left; B[0] <= o.right; B[0]++) {
        if (r.isTouching(B)) {
          return true;
        }
      }
    }
    return false;
  }
  pick(A, e, t, n, i) {
    const r = this.clientSpaceToScratchBounds(A, e, t, n);
    if (r.left === -Infinity || r.bottom === -Infinity) {
      return false;
    }
    if (
      (i = (i || this._drawList).filter((A) => {
        const e = this._allDrawables[A];
        if (!i && !e.interactive) {
          return false;
        }
        if (e.getVisible() && e.getUniforms().u_ghost !== 0) {
          const A = e.getFastBounds();
          return !!r.intersects(A) && (e.updateCPURenderAttributes(), true);
        }
        return false;
      })).length === 0
    ) {
      return false;
    }
    const o = [];
    const a = s.v3.create(0, 0, 0);
    for (a[1] = r.bottom; a[1] <= r.top; a[1]++) {
      for (a[0] = r.left; a[0] <= r.right; a[0]++) {
        for (let A = i.length - 1; A >= 0; A--) {
          const e = i[A];
          if (this._allDrawables[e].isTouching(a)) {
            o[e] = (o[e] || 0) + 1;
            break;
          }
        }
      }
    }
    o[u.ID_NONE] = 0;
    let B = u.ID_NONE;
    for (const A in o) {
      if (Object.prototype.hasOwnProperty.call(o, A) && o[A] > o[B]) {
        B = A;
      }
    }
    return Number(B);
  }
  extractDrawableScreenSpace(A) {
    const e = this._allDrawables[A];
    if (!e) {
      throw new Error(
        `Could not extract drawable with ID ${A}; it does not exist`,
      );
    }
    this._doExitDrawRegion();
    const t = this._nativeSize[0] * 0.5;
    const n = this._nativeSize[1] * 0.5;
    const i = e.getFastBounds();
    const r = this.canvas;
    const o = r.width / this._nativeSize[0];
    const a = new E();
    a.initFromBounds(
      (i.left + t) * o,
      (i.right + t) * o,
      (n - i.top) * o,
      (n - i.bottom) * o,
    );
    a.snapToInt();
    i.initFromBounds(
      a.left / o - t,
      a.right / o - t,
      n - a.top / o,
      n - a.bottom / o,
    );
    const B = this._gl;
    const c = B.getParameter(B.MAX_TEXTURE_SIZE);
    const g = Math.min(2048, a.width, c);
    const Q = Math.min(2048, a.height, c);
    const u = s.createFramebufferInfo(
      B,
      [
        {
          format: B.RGBA,
        },
      ],
      g,
      Q,
    );
    try {
      s.bindFramebufferInfo(B, u);
      B.viewport(0, 0, g, Q);
      const e = s.m4.ortho(i.left, i.right, i.top, i.bottom, -1, 1);
      B.clearColor(0, 0, 0, 0);
      B.clear(B.COLOR_BUFFER_BIT);
      this._drawThese([A], l.DRAW_MODE.straightAlpha, e, {
        framebufferWidth: r.width,
        framebufferHeight: r.height,
      });
      const t = new Uint8Array(Math.floor(g * Q * 4));
      B.readPixels(0, 0, g, Q, B.RGBA, B.UNSIGNED_BYTE, t);
      const n = new ImageData(new Uint8ClampedArray(t.buffer), g, Q);
      const o = r.getBoundingClientRect().width / r.width;
      return {
        imageData: n,
        x: a.left * o,
        y: a.bottom * o,
        width: a.width * o,
        height: a.height * o,
      };
    } finally {
      B.deleteFramebuffer(u.framebuffer);
    }
  }
  extractColor(A, e, t) {
    this._doExitDrawRegion();
    const n = Math.round(
      this._nativeSize[0] * (A / this._gl.canvas.clientWidth - 0.5),
    );
    const i = Math.round(
      -this._nativeSize[1] * (e / this._gl.canvas.clientHeight - 0.5),
    );
    const r = this._gl;
    s.bindFramebufferInfo(r, this._queryBufferInfo);
    const o = new E();
    o.initFromBounds(n - t, n + t, i - t, i + t);
    const a = n - o.left;
    const B = o.top - i;
    r.viewport(0, 0, o.width, o.height);
    const c = s.m4.ortho(o.left, o.right, o.top, o.bottom, -1, 1);
    r.clearColor(...this._backgroundColor4f);
    r.clear(r.COLOR_BUFFER_BIT);
    this._drawThese(this._drawList, l.DRAW_MODE.default, c);
    const g = new Uint8Array(Math.floor(o.width * o.height * 4));
    r.readPixels(0, 0, o.width, o.height, r.RGBA, r.UNSIGNED_BYTE, g);
    const Q = Math.floor((B * o.width + a) * 4);
    const u = {
      r: g[Q],
      g: g[Q + 1],
      b: g[Q + 2],
      a: g[Q + 3],
    };
    if (this._debugCanvas) {
      this._debugCanvas.width = o.width;
      this._debugCanvas.height = o.height;
      const A = this._debugCanvas.getContext("2d", {
        willReadFrequently: true,
      });
      const e = A.createImageData(o.width, o.height);
      e.data.set(g);
      A.putImageData(e, 0, 0);
      A.strokeStyle = "black";
      A.fillStyle = `rgba(${u.r}, ${u.g}, ${u.b}, ${u.a})`;
      A.rect(a - 4, B - 4, 8, 8);
      A.fill();
      A.stroke();
    }
    return {
      data: g,
      width: o.width,
      height: o.height,
      color: u,
    };
  }
  _touchingBounds(A) {
    const e = this._allDrawables[A];
    if (!e.skin || !e.skin.getTexture([100, 100])) {
      return null;
    }
    const t = e.getFastBounds();
    if (!this.offscreenTouching) {
      t.clamp(this._xLeft, this._xRight, this._yBottom, this._yTop);
    }
    t.snapToInt();
    if (t.width === 0 || t.height === 0) {
      return null;
    } else {
      return t;
    }
  }
  _unsnappedTouchingBounds(A) {
    const e = this._allDrawables[A];
    if (!e.skin || !e.skin.getTexture([100, 100])) {
      return null;
    }
    const t = e.getFastBounds();
    if (!this.offscreenTouching) {
      t.clamp(this._xLeft, this._xRight, this._yBottom, this._yTop);
    }
    if (t.width === 0 || t.height === 0) {
      return null;
    } else {
      return t;
    }
  }
  _candidatesTouching(A, e) {
    const t = this._touchingBounds(A);
    const n = [];
    if (t === null) {
      return n;
    }
    for (let i = e.length - 1; i >= 0; i--) {
      const r = e[i];
      if (r !== A) {
        const A = this._allDrawables[r];
        if (A.skin instanceof w) {
          continue;
        }
        if (A.skin && A._visible) {
          if (!this.allowPrivateSkinAccess && A.skin.private) {
            continue;
          }
          A.updateCPURenderAttributes();
          const e = A.getFastBounds();
          e.snapToInt();
          if (t.intersects(e)) {
            n.push({
              id: r,
              drawable: A,
              intersection: E.intersect(t, e),
            });
          }
        }
      }
    }
    return n;
  }
  _candidatesBounds(A) {
    return A.reduce((A, e) => {
      let t = e.intersection;
      if (A) {
        return E.union(A, t, m);
      } else {
        return t;
      }
    }, null);
  }
  updateDrawableSkinId(A, e) {
    const t = this._allDrawables[A];
    if (t) {
      t.skin = this._allSkins[e];
    }
  }
  updateDrawablePosition(A, e) {
    const t = this._allDrawables[A];
    if (t) {
      t.updatePosition(e);
    }
  }
  updateDrawableDirection(A, e) {
    const t = this._allDrawables[A];
    if (t) {
      t.updateDirection(e);
    }
  }
  updateDrawableScale(A, e) {
    const t = this._allDrawables[A];
    if (t) {
      t.updateScale(e);
    }
  }
  updateDrawableDirectionScale(A, e, t, n) {
    const i = this._allDrawables[A];
    if (i) {
      i.updateDirection(e);
      i.updateScale(t);
      if (n) {
        i.updateTransform(n);
      }
    }
  }
  updateDrawableVisible(A, e) {
    const t = this._allDrawables[A];
    if (t) {
      t.updateVisible(e);
    }
  }
  updateDrawableEffect(A, e, t) {
    const n = this._allDrawables[A];
    if (n) {
      n.updateEffect(e, t);
    }
  }
  updateDrawableProperties(A, e) {
    const t = this._allDrawables[A];
    if (t) {
      if ("skinId" in e) {
        this.updateDrawableSkinId(A, e.skinId);
      }
      t.updateProperties(e);
    }
  }
  getFencedPositionOfDrawable(A, e) {
    let t = e[0];
    let n = e[1];
    const i = this._allDrawables[A];
    if (!i) {
      return [t, n];
    }
    const r = t - i._position[0];
    const o = n - i._position[1];
    const s = i._skin.getFenceBounds(i, f);
    const a = Math.floor(Math.min(s.width, s.height) / 2);
    const B = this._xRight - Math.min(15, a);
    if (s.right + r < -B) {
      t = Math.ceil(i._position[0] - (B + s.right));
    } else if (s.left + r > B) {
      t = Math.floor(i._position[0] + (B - s.left));
    }
    const c = this._yTop - Math.min(15, a);
    if (s.top + o < -c) {
      n = Math.ceil(i._position[1] - (c + s.top));
    } else if (s.bottom + o > c) {
      n = Math.floor(i._position[1] + (c - s.bottom));
    }
    return [t, n];
  }
  penTranslate(A, e, t, n, i) {
    this.dirty = true;
    this._allSkins[A].updatePenPointOffset(e, t, n, i);
  }
  penClear(A) {
    this.dirty = true;
    this._allSkins[A].clear();
  }
  penPoint(A, e, t, n) {
    this.dirty = true;
    this._allSkins[A].drawPoint(e, t, n);
  }
  penLine(A, e, t, n, i, r) {
    this.dirty = true;
    this._allSkins[A].drawLine(e, t, n, i, r);
  }
  penStamp(A, e) {
    this.dirty = true;
    if (!this._allDrawables[e]) {
      return;
    }
    const t = this._unsnappedTouchingBounds(e);
    if (!t) {
      return;
    }
    this._doExitDrawRegion();
    const n = this._allSkins[A];
    const i = this._gl;
    s.bindFramebufferInfo(i, n._framebuffer);
    const r = n.renderQuality;
    t.left *= r;
    t.right *= r;
    t.top *= r;
    t.bottom *= r;
    t.snapToInt();
    i.viewport(
      this._nativeSize[0] * 0.5 * r + t.left,
      this._nativeSize[1] * 0.5 * r - t.top,
      t.width,
      t.height,
    );
    const o = s.m4.ortho(
      t.left / r,
      t.right / r,
      t.top / r,
      t.bottom / r,
      -1,
      1,
    );
    this._drawThese([e], l.DRAW_MODE.default, o, {
      ignoreVisibility: true,
      framebufferWidth: this._nativeSize[0] * r,
      framebufferHeight: this._nativeSize[1] * r,
    });
    n._silhouetteDirty = true;
  }
  _createGeometry() {
    this._bufferInfo = s.createBufferInfoFromArrays(this._gl, {
      a_position: {
        numComponents: 2,
        data: [
          -0.5, -0.5, 0.5, -0.5, -0.5, 0.5, -0.5, 0.5, 0.5, -0.5, 0.5, 0.5,
        ],
      },
      a_texCoord: {
        numComponents: 2,
        data: [1, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 1],
      },
    });
  }
  onNativeSizeChanged(A) {
    this.dirty = true;
    const e = n(A.newSize, 2);
    const t = e[0];
    const i = e[1];
    const r = this._gl;
    const o = [
      {
        format: r.RGBA,
      },
      {
        format: r.DEPTH_STENCIL,
      },
    ];
    this._pickBufferInfo ||= s.createFramebufferInfo(r, o, Y[0], Y[1]);
    if (this._queryBufferInfo) {
      s.resizeFramebufferInfo(r, this._queryBufferInfo, o, t, i);
    } else {
      this._queryBufferInfo = s.createFramebufferInfo(r, o, t, i);
    }
  }
  enterDrawRegion(A, e = A.enter, t = A.exit) {
    if (this._regionId !== A) {
      this._doExitDrawRegion();
      this._regionId = A;
      e();
      this._exitRegion = t;
    }
  }
  _doExitDrawRegion() {
    if (this._exitRegion !== null) {
      this._exitRegion();
    }
    this._exitRegion = null;
    this._regionId = null;
  }
  _drawThese(A, e, t, n = {}) {
    const i = this._gl;
    let r = null;
    const o = this._nativeSize[0] / 2;
    const a = this._nativeSize[1] / 2;
    const B =
      "framebufferWidth" in n &&
      "framebufferHeight" in n &&
      n.framebufferWidth !== this._nativeSize[0] &&
      n.framebufferHeight !== this._nativeSize[1];
    const c = A.length;
    for (let g = 0; g < c; ++g) {
      const c = A[g];
      if (n.filter && !n.filter(c)) {
        continue;
      }
      const E = this._allDrawables[c];
      if (!E) {
        continue;
      }
      const Q = {};
      if (!this.renderOffscreen && E.uniformApplied) {
        if (e === l.DRAW_MODE.default && E.skin) {
          let A = false;
          if (E.transformBeforeCheckViewport()) {
            Object.assign(Q, E.getUniforms());
            A = true;
          }
          if (!E.inViewport(o, a)) {
            continue;
          }
          if (!A) {
            Object.assign(Q, E.getUniforms());
          }
        } else {
          Object.assign(Q, E.getUniforms());
        }
      }
      if (!E.getVisible() && !n.ignoreVisibility) {
        continue;
      }
      const u = B
        ? [
            (E.scale[0] * n.framebufferWidth) / this._nativeSize[0],
            (E.scale[1] * n.framebufferHeight) / this._nativeSize[1],
          ]
        : E.scale;
      const h = E.transform || [0, 0];
      if (!E.skin || !E.skin.getTexture(u, h)) {
        continue;
      }
      if (n.skipPrivateSkins && E.skin.private) {
        continue;
      }
      let w = E.enabledEffects;
      w &= Object.prototype.hasOwnProperty.call(n, "effectMask")
        ? n.effectMask
        : w;
      const C = this._shaderManager.getShader(e, w);
      if (this._regionId !== C) {
        this._doExitDrawRegion();
        this._regionId = C;
        r = C;
        i.useProgram(r.program);
        s.setBuffersAndAttributes(i, r, this._bufferInfo);
        Object.assign(Q, {
          u_projectionMatrix: t,
        });
      }
      E.uniformApplied = true;
      Object.assign(Q, E.skin.getUniforms(u), E.getUniforms());
      if (n.extraUniforms) {
        Object.assign(Q, n.extraUniforms);
      }
      if (Q.u_skin) {
        s.setTextureParameters(i, Q.u_skin, {
          minMag: E.skin.useNearest(u, E) ? i.NEAREST : i.LINEAR,
        });
      }
      s.setUniforms(r, Q);
      s.drawBufferInfo(i, this._bufferInfo, i.TRIANGLES);
    }
    this._regionId = null;
  }
  _getConvexHullPointsForDrawable(A) {
    const e = this._allDrawables[A];
    const t = n(e.skin.size, 2);
    const i = t[0];
    const r = t[1];
    if (!e.getVisible() || i === 0 || r === 0) {
      return [];
    }
    e.updateCPURenderAttributes();
    const a = function (A, e, t) {
      return (e[0] - A[0]) * (t[1] - A[1]) - (e[1] - A[1]) * (t[0] - A[0]);
    };
    const B = [];
    const c = [];
    let g = -1;
    let E = -1;
    const Q = s.v3.create();
    const u = s.v3.create();
    let l;
    for (let A = 0; A < r; A++) {
      Q[1] = A / r;
      let t = 0;
      for (; t < i; t++) {
        Q[0] = t / i;
        I.transformPoint(e, Q, u);
        if (e.skin.isTouchingLinear(u)) {
          l = [t, A];
          break;
        }
      }
      if (!(t >= i)) {
        while (g > 0 && !(a(B[g], B[g - 1], l) > 0)) {
          --g;
        }
        B[++g] = l;
        t = i - 1;
        for (; t >= 0; t--) {
          Q[0] = t / i;
          I.transformPoint(e, Q, u);
          if (e.skin.isTouchingLinear(u)) {
            l = [t, A];
            break;
          }
        }
        while (E > 0 && !(a(c[E], c[E - 1], l) < 0)) {
          --E;
        }
        c[++E] = l;
      }
    }
    const h = B;
    h.length = g + 1;
    for (let A = E; A >= 0; --A) {
      h.push(c[A]);
    }
    return o(h, Infinity);
  }
  static sampleColor3b(A, e, t) {
    (t = t || new Uint8ClampedArray(3)).fill(0);
    let n = 1;
    for (let i = 0; n !== 0 && i < e.length; i++) {
      g.sampleColor4b(A, e[i].drawable, D);
      t[0] += D[0] * n;
      t[1] += D[1] * n;
      t[2] += D[2] * n;
      n *= 1 - D[3] / 255;
    }
    t[0] += n * 255;
    t[1] += n * 255;
    t[2] += n * 255;
    return t;
  }
  requestSnapshot(A) {
    this.dirty = true;
    this._snapshotCallbacks.push(A);
  }
  getBubbleDefaults() {
    const A = new w();
    const e = A.getAllProps();
    A.dispose();
    return e;
  }
  getPenDrawableId() {
    return this._allDrawables.findIndex((A) => A._skin._id === this._penSkinId);
  }
  setCustomFonts(A) {
    this.customFonts = A;
    const e = Object.values(A).join("\n");
    if (e.length) {
      if (!this._customFontStyles) {
        this._customFontStyles = document.createElement("style");
        this._customFontStyles.className = "renderer-custom-fonts";
        document.head.appendChild(this._customFontStyles);
      }
      this._customFontStyles.textContent = e;
    } else if (this._customFontStyles) {
      this._customFontStyles.remove();
      this._customFontStyles = null;
    }
  }
}
T.prototype.canHazPixels = T.prototype.extractDrawableScreenSpace;
T.UseGpuModes = {
  Automatic: "Automatic",
  ForceGPU: "ForceGPU",
  ForceCPU: "ForceCPU",
};
T.powerPreference = "default";
export default T;
