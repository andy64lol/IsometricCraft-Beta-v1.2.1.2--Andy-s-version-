/**
 * @file scratch-vm-helpers.js
 * @tier engine
 * @origin webpack module 173.js (webcrack-extracted)
 *
 * Scratch VM support utilities. Object spread helpers, mixin functions and runtime support used throughout the VM.
 */
import _mod49_0 from "../reverse-engineering/attempt2/webcrack-out/49.js";
import a from "./scratch-argument-types.js";
import B from "./scratch-block-types.js";
import c from "../reverse-engineering/attempt2/webcrack-out/15.js";
import g from "./scratch-cast.js";
import E from "../reverse-engineering/attempt2/webcrack-out/7.js";
import Q from "../reverse-engineering/attempt2/webcrack-out/8.js";
import l from "../reverse-engineering/attempt2/webcrack-out/4.js";
import h from "../reverse-engineering/attempt2/webcrack-out/6.js";
import w from "../reverse-engineering/attempt2/webcrack-out/5.js";
import C from "../reverse-engineering/attempt2/webcrack-out/17.js";

const u = _mod49_0.translateForCamera;

function n(A, e) {
  var t = Object.keys(A);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(A);
    if (e) {
      n = n.filter(function (e) {
        return Object.getOwnPropertyDescriptor(A, e).enumerable;
      });
    }
    t.push.apply(t, n);
  }
  return t;
}
function i(A) {
  for (var e = 1; e < arguments.length; e++) {
    var t = arguments[e] ?? {};
    if (e % 2) {
      n(Object(t), true).forEach(function (e) {
        r(A, e, t[e]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(A, Object.getOwnPropertyDescriptors(t));
    } else {
      n(Object(t)).forEach(function (e) {
        Object.defineProperty(A, e, Object.getOwnPropertyDescriptor(t, e));
      });
    }
  }
  return A;
}
function r(A, e, t) {
  if (
    (e = (function (A) {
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
    })(e)) in A
  ) {
    Object.defineProperty(A, e, {
      value: t,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  } else {
    A[e] = t;
  }
  return A;
}
function o(A, e) {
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
          return s(A, e);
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
          return s(A, e);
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
function s(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
const I = "color";
const M = "saturation";
const d = "brightness";
const p = "transparency";
const m = "front";
const f = "back";
const F = "on";
const D = "off";
const Y = {
  front: C.PEN_LAYER,
  back: C.SPRITE_LAYER,
};
class N {
  constructor(A) {
    this.runtime = A;
    this._penDrawableId = -1;
    this._penSkinId = -1;
    this.printTextAttribute = {
      weight: "400",
      italic: false,
      size: "28",
      font: "Arial",
      color: "#000000",
      strokeColor: "#000000",
      strokeWidth: 0,
    };
    this._onTargetCreated = this._onTargetCreated.bind(this);
    this._onTargetMoved = this._onTargetMoved.bind(this);
    this._onCameraMoved = this._onCameraMoved.bind(this);
    A.on("targetWasCreated", this._onTargetCreated);
    A.on("RUNTIME_DISPOSED", this.clear.bind(this));
    this.preloadedImages = {};
    this.cameraBound = -1;
  }
  static get DEFAULT_PEN_STATE() {
    return {
      penDown: false,
      color: 66.66,
      saturation: 100,
      brightness: 100,
      transparency: 0,
      _shade: 50,
      penAttributes: {
        color4f: [0, 0, 1, 1],
        diameter: 1,
      },
    };
  }
  static get PEN_SIZE_RANGE() {
    return {
      min: 1,
      max: 1e308,
    };
  }
  static get STATE_KEY() {
    return "Scratch.pen";
  }
  _clampPenSize(A) {
    if (
      (this.runtime.renderer && this.runtime.renderer.useHighQualityRender) ||
      !this.runtime.runtimeOptions.miscLimits
    ) {
      return Math.max(0, A);
    } else {
      return h.clamp(A, N.PEN_SIZE_RANGE.min, N.PEN_SIZE_RANGE.max);
    }
  }
  _getPenLayerID() {
    const A = this.runtime.renderer;
    if (this._penSkinId < 0 && A) {
      this._penSkinId = A.createPenSkin();
      this._penDrawableId = A.createDrawable(C.PEN_LAYER);
      if (A.markDrawableAsNoninteractive) {
        A.markDrawableAsNoninteractive(this._penDrawableId);
      }
      A.updateDrawableSkinId(this._penDrawableId, this._penSkinId);
      this.bitmapCanvas = document.createElement("canvas");
      this.bitmapCanvas.width = this.runtime.stageWidth;
      this.bitmapCanvas.height = this.runtime.stageHeight;
      this.bitmapSkinID = A.createBitmapSkin(this.bitmapCanvas, 1);
      this.bitmapDrawableID = A.createDrawable(C.PEN_LAYER);
      A.updateDrawableSkinId(this.bitmapDrawableID, this.bitmapSkinID);
      A.updateDrawableVisible(this.bitmapDrawableID, false);
    }
    return this._penSkinId;
  }
  _getPenState(A) {
    let e = A._customState["Scratch.pen"];
    if (!e) {
      e = E.simple(N.DEFAULT_PEN_STATE);
      A.setCustomState(N.STATE_KEY, e);
    }
    return e;
  }
  _onTargetCreated(A, e) {
    if (e) {
      const t = e.getCustomState(N.STATE_KEY);
      if (t) {
        A.setCustomState(N.STATE_KEY, E.simple(t));
        if (t.penDown) {
          A.onTargetMoved = this._onTargetMoved;
        }
      }
    }
  }
  _onTargetMoved(A, e, t, n) {
    if (!n) {
      const n = this._getPenLayerID();
      if (n >= 0) {
        const r = this._getPenState(A);
        const s = o(A._translatePossitionToCamera(), 2);
        const a = s[0];
        const B = s[1];
        if (A.cameraBound >= 0) {
          var i = o(u(this.runtime, A.cameraBound, e, t), 2);
          e = i[0];
          t = i[1];
        }
        this.runtime.renderer.penLine(n, r.penAttributes, e, t, a, B);
        this.runtime.requestRedraw();
      }
    }
  }
  _onCameraMoved(A) {
    if (A !== this.cameraBound) {
      return;
    }
    const e = this.runtime.cameraStates[A];
    const t = this._getPenLayerID();
    if (t >= 0) {
      this.runtime.renderer.penTranslate(t, ...e.pos, e.scale, e.dir);
    }
    this.runtime.requestRedraw();
  }
  bindToCamera(A) {
    this.cameraBound = A;
    this._onCameraMoved();
  }
  removeCameraBinding() {
    this.cameraBound = -1;
    const A = this._getPenLayerID();
    if (A >= 0) {
      this.runtime.renderer.penTranslate(A, 0, 0, 1, 0);
    }
  }
  _toCanvasColor(A, e) {
    let t;
    if (Object.prototype.hasOwnProperty.call(A, "a")) {
      t = A.a / 255;
    } else if (e) {
      const A = this._getPenState(e);
      t = this._transparencyToAlpha(A.transparency);
    } else {
      t = 1;
    }
    return `rgba(${A.r}, ${A.g}, ${A.b}, ${t})`;
  }
  _wrapColor(A) {
    return h.wrapClamp(A, 0, 100);
  }
  _initColorParam() {
    return [
      {
        text: l({
          id: "pen.colorMenu.color",
          default: "color",
          description:
            "label for color element in color picker for pen extension",
        }),
        value: I,
      },
      {
        text: l({
          id: "pen.colorMenu.saturation",
          default: "saturation",
          description:
            "label for saturation element in color picker for pen extension",
        }),
        value: M,
      },
      {
        text: l({
          id: "pen.colorMenu.brightness",
          default: "brightness",
          description:
            "label for brightness element in color picker for pen extension",
        }),
        value: d,
      },
      {
        text: l({
          id: "pen.colorMenu.transparency",
          default: "transparency",
          description:
            "label for transparency element in color picker for pen extension",
        }),
        value: p,
      },
    ];
  }
  getLayerParam() {
    return [
      {
        text: l({
          id: "pen.layerMenu.front",
          default: "front",
          description: "label for front",
        }),
        value: m,
      },
      {
        text: l({
          id: "pen.layerMenu.back",
          default: "back",
          description: "label for back",
        }),
        value: f,
      },
    ];
  }
  getItalicsToggleParam() {
    return [
      {
        text: l({
          id: "pen.italicsToggle.on",
          default: "on",
          description: "label for on",
        }),
        value: F,
      },
      {
        text: l({
          id: "pen.italicsToggle.off",
          default: "off",
          description: "label for off",
        }),
        value: D,
      },
    ];
  }
  _clampColorParam(A) {
    return h.clamp(A, 0, 100);
  }
  _alphaToTransparency(A) {
    return (1 - A) * 100;
  }
  _transparencyToAlpha(A) {
    return 1 - A / 100;
  }
  _getFonts() {
    return [
      {
        text: "Sans Serif",
        value: "Sans Serif",
      },
      {
        text: "Serif",
        value: "Serif",
      },
      {
        text: "Handwriting",
        value: "Handwriting",
      },
      {
        text: "Marker",
        value: "Marker",
      },
      {
        text: "Curly",
        value: "Curly",
      },
      {
        text: "Pixel",
        value: "Pixel",
      },
      {
        text: "Playful",
        value: "Playful",
      },
      {
        text: "Bubbly",
        value: "Bubbly",
      },
      {
        text: "Arcade",
        value: "Arcade",
      },
      {
        text: "Bits and Bytes",
        value: "Bits and Bytes",
      },
      {
        text: "Technological",
        value: "Technological",
      },
      {
        text: "Scratch",
        value: "Scratch",
      },
      {
        text: "Archivo",
        value: "Archivo",
      },
      {
        text: "Archivo Black",
        value: "Archivo Black",
      },
      ...this.runtime.fontManager.getFonts().map((A) => ({
        text: A.name,
        value: A.family,
      })),
      {
        text: "random font",
        value: "Random",
      },
    ];
  }
  getInfo() {
    return {
      id: "pen",
      name: l({
        id: "pen.categoryName",
        default: "Pen",
        description: "Label for the pen extension category",
      }),
      blockIconURI:
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU+cGVuLWljb248L3RpdGxlPjxnIHN0cm9rZT0iIzU3NUU3NSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik04Ljc1MyAzNC42MDJsLTQuMjUgMS43OCAxLjc4My00LjIzN2MxLjIxOC0yLjg5MiAyLjkwNy01LjQyMyA1LjAzLTcuNTM4TDMxLjA2NiA0LjkzYy44NDYtLjg0MiAyLjY1LS40MSA0LjAzMi45NjcgMS4zOCAxLjM3NSAxLjgxNiAzLjE3My45NyA0LjAxNUwxNi4zMTggMjkuNTljLTIuMTIzIDIuMTE2LTQuNjY0IDMuOC03LjU2NSA1LjAxMiIgZmlsbD0iI0ZGRiIvPjxwYXRoIGQ9Ik0yOS40MSA2LjExcy00LjQ1LTIuMzc4LTguMjAyIDUuNzcyYy0xLjczNCAzLjc2Ni00LjM1IDEuNTQ2LTQuMzUgMS41NDYiLz48cGF0aCBkPSJNMzYuNDIgOC44MjVjMCAuNDYzLS4xNC44NzMtLjQzMiAxLjE2NGwtOS4zMzUgOS4zYy4yODItLjI5LjQxLS42NjguNDEtMS4xMiAwLS44NzQtLjUwNy0xLjk2My0xLjQwNi0yLjg2OC0xLjM2Mi0xLjM1OC0zLjE0Ny0xLjgtNC4wMDItLjk5TDMwLjk5IDUuMDFjLjg0NC0uODQgMi42NS0uNDEgNC4wMzUuOTYuODk4LjkwNCAxLjM5NiAxLjk4MiAxLjM5NiAyLjg1NU0xMC41MTUgMzMuNzc0Yy0uNTczLjMwMi0xLjE1Ny41Ny0xLjc2NC44M0w0LjUgMzYuMzgybDEuNzg2LTQuMjM1Yy4yNTgtLjYwNC41My0xLjE4Ni44MzMtMS43NTcuNjkuMTgzIDEuNDQ4LjYyNSAyLjEwOCAxLjI4Mi42Ni42NTggMS4xMDIgMS40MTIgMS4yODcgMi4xMDIiIGZpbGw9IiM0Qzk3RkYiLz48cGF0aCBkPSJNMzYuNDk4IDguNzQ4YzAgLjQ2NC0uMTQuODc0LS40MzMgMS4xNjVsLTE5Ljc0MiAxOS42OGMtMi4xMyAyLjExLTQuNjczIDMuNzkzLTcuNTcyIDUuMDFMNC41IDM2LjM4bC45NzQtMi4zMTYgMS45MjUtLjgwOGMyLjg5OC0xLjIxOCA1LjQ0LTIuOSA3LjU3LTUuMDFsMTkuNzQzLTE5LjY4Yy4yOTItLjI5Mi40MzItLjcwMi40MzItMS4xNjUgMC0uNjQ2LS4yNy0xLjQtLjc4LTIuMTIyLjI1LjE3Mi41LjM3Ny43MzcuNjE0Ljg5OC45MDUgMS4zOTYgMS45ODMgMS4zOTYgMi44NTYiIGZpbGw9IiM1NzVFNzUiIG9wYWNpdHk9Ii4xNSIvPjxwYXRoIGQ9Ik0xOC40NSAxMi44M2MwIC41LS40MDQuOTA1LS45MDQuOTA1cy0uOTA1LS40MDUtLjkwNS0uOTA0YzAtLjUuNDA3LS45MDMuOTA2LS45MDMuNSAwIC45MDQuNDA0LjkwNC45MDR6IiBmaWxsPSIjNTc1RTc1Ii8+PC9nPjwvc3ZnPg==",
      blocks: [
        {
          blockType: B.LABEL,
          text: l({
            id: "pm.pen.stageSelected",
            default: "Stage selected: less pen blocks",
            description:
              "Label that appears in the Pen category when the stage is selected",
          }),
          filter: [c.STAGE],
        },
        {
          opcode: "clear",
          blockType: B.COMMAND,
          text: l({
            id: "pen.clear",
            default: "erase all",
            description: "erase all pen trails and stamps",
          }),
        },
        {
          opcode: "stamp",
          blockType: B.COMMAND,
          text: l({
            id: "pen.stamp",
            default: "stamp",
            description: "render current costume on the background",
          }),
          filter: [c.SPRITE],
        },
        {
          opcode: "penDown",
          blockType: B.COMMAND,
          text: l({
            id: "pen.penDown",
            default: "pen down",
            description: "start leaving a trail when the sprite moves",
          }),
          filter: [c.SPRITE],
        },
        {
          opcode: "penUp",
          blockType: B.COMMAND,
          text: l({
            id: "pen.penUp",
            default: "pen up",
            description: "stop leaving a trail behind the sprite",
          }),
          filter: [c.SPRITE],
        },
        {
          opcode: "setPenColorToColor",
          blockType: B.COMMAND,
          text: l({
            id: "pen.setColor",
            default: "set pen color to [COLOR]",
            description: "set the pen color to a particular (RGB) value",
          }),
          arguments: {
            COLOR: {
              type: a.COLOR,
            },
          },
          filter: [c.SPRITE],
        },
        {
          opcode: "changePenColorParamBy",
          blockType: B.COMMAND,
          text: l({
            id: "pen.changeColorParam",
            default: "change pen [COLOR_PARAM] by [VALUE]",
            description: "change the state of a pen color parameter",
          }),
          arguments: {
            COLOR_PARAM: {
              type: a.STRING,
              menu: "colorParam",
              defaultValue: I,
            },
            VALUE: {
              type: a.NUMBER,
              defaultValue: 10,
            },
          },
          filter: [c.SPRITE],
        },
        {
          opcode: "setPenColorParamTo",
          blockType: B.COMMAND,
          text: l({
            id: "pen.setColorParam",
            default: "set pen [COLOR_PARAM] to [VALUE]",
            description:
              "set the state for a pen color parameter e.g. saturation",
          }),
          arguments: {
            COLOR_PARAM: {
              type: a.STRING,
              menu: "colorParam",
              defaultValue: I,
            },
            VALUE: {
              type: a.NUMBER,
              defaultValue: 50,
            },
          },
          filter: [c.SPRITE],
        },
        {
          opcode: "changePenSizeBy",
          blockType: B.COMMAND,
          text: l({
            id: "pen.changeSize",
            default: "change pen size by [SIZE]",
            description: "change the diameter of the trail left by a sprite",
          }),
          arguments: {
            SIZE: {
              type: a.NUMBER,
              defaultValue: 1,
            },
          },
          filter: [c.SPRITE],
        },
        {
          opcode: "setPenSizeTo",
          blockType: B.COMMAND,
          text: l({
            id: "pen.setSize",
            default: "set pen size to [SIZE]",
            description: "set the diameter of a trail left by a sprite",
          }),
          arguments: {
            SIZE: {
              type: a.NUMBER,
              defaultValue: 1,
            },
          },
          filter: [c.SPRITE],
        },
        "---",
        {
          opcode: "drawRect",
          blockType: B.COMMAND,
          text: l({
            id: "pen.drawRect",
            default:
              "use [COLOR] to draw a square on x:[X] y:[Y] width:[WIDTH] height:[HEIGHT]",
            description: "draw a square",
          }),
          arguments: {
            COLOR: {
              type: a.COLOR,
            },
            X: {
              type: a.NUMBER,
              defaultValue: 0,
            },
            Y: {
              type: a.NUMBER,
              defaultValue: 0,
            },
            WIDTH: {
              type: a.NUMBER,
              defaultValue: 10,
            },
            HEIGHT: {
              type: a.NUMBER,
              defaultValue: 10,
            },
          },
        },
        {
          opcode: "drawArrayComplexShape",
          blockType: B.COMMAND,
          text: "draw polygon from points [SHAPE] with fill [COLOR]",
          arguments: {
            SHAPE: {
              type: a.STRING,
              defaultValue: "[-20, 20, 20, 20, 0, -20]",
            },
            COLOR: {
              type: a.COLOR,
            },
          },
          hideFromPalette: false,
        },
        "---",
        {
          opcode: "preloadUriImage",
          blockType: B.COMMAND,
          text: "preload image [URI] as [NAME]",
          arguments: {
            URI: {
              type: a.STRING,
              defaultValue: "data:image/png;base64,",
            },
            NAME: {
              type: a.STRING,
              defaultValue: "preloaded image",
            },
          },
        },
        {
          opcode: "unloadUriImage",
          blockType: B.COMMAND,
          text: "unload image [NAME]",
          arguments: {
            NAME: {
              type: a.STRING,
              defaultValue: "preloaded image",
            },
          },
        },
        {
          opcode: "drawUriImage",
          blockType: B.COMMAND,
          text: l({
            id: "pen.drawUriImage",
            default: "draw image [URI] at x:[X] y:[Y]",
            description: "draw image",
          }),
          arguments: {
            URI: {
              type: a.STRING,
              defaultValue: "data:image/png;base64,",
            },
            X: {
              type: a.NUMBER,
              defaultValue: 0,
            },
            Y: {
              type: a.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "drawUriImageWHR",
          blockType: B.COMMAND,
          text: l({
            id: "pen.drawUriImageWHR",
            default:
              "draw image [URI] at x:[X] y:[Y] width:[WIDTH] height:[HEIGHT] pointed at: [ROTATE]",
            description: "draw image width height rotation",
          }),
          arguments: {
            URI: {
              type: a.STRING,
              defaultValue: "data:image/png;base64,",
            },
            X: {
              type: a.NUMBER,
              defaultValue: 0,
            },
            Y: {
              type: a.NUMBER,
              defaultValue: 0,
            },
            WIDTH: {
              type: a.NUMBER,
              defaultValue: 64,
            },
            HEIGHT: {
              type: a.NUMBER,
              defaultValue: 64,
            },
            ROTATE: {
              type: a.ANGLE,
              defaultValue: 90,
            },
          },
        },
        {
          opcode: "drawUriImageWHCX1Y1X2Y2R",
          blockType: B.COMMAND,
          text: "draw image [URI] at x:[X] y:[Y] width:[WIDTH] height:[HEIGHT] cropping from x:[CROPX] y:[CROPY] width:[CROPW] height:[CROPH] pointed at: [ROTATE]",
          arguments: {
            URI: {
              type: a.STRING,
              defaultValue: "data:image/png;base64,",
            },
            X: {
              type: a.NUMBER,
              defaultValue: 0,
            },
            Y: {
              type: a.NUMBER,
              defaultValue: 0,
            },
            WIDTH: {
              type: a.NUMBER,
              defaultValue: 64,
            },
            HEIGHT: {
              type: a.NUMBER,
              defaultValue: 64,
            },
            CROPX: {
              type: a.NUMBER,
              defaultValue: 0,
            },
            CROPY: {
              type: a.NUMBER,
              defaultValue: 0,
            },
            CROPW: {
              type: a.NUMBER,
              defaultValue: 100,
            },
            CROPH: {
              type: a.NUMBER,
              defaultValue: 100,
            },
            ROTATE: {
              type: a.ANGLE,
              defaultValue: 90,
            },
          },
        },
        "---",
        {
          opcode: "printText",
          blockType: B.COMMAND,
          text: l({
            id: "pen.printText",
            default: "print [TEXT] on x:[X] y:[Y]",
            description: "print text",
          }),
          arguments: {
            TEXT: {
              type: a.STRING,
              defaultValue: "Foobars are yummy",
            },
            X: {
              type: a.NUMBER,
              defaultValue: 0,
            },
            Y: {
              type: a.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "setPrintFont",
          blockType: B.COMMAND,
          text: l({
            id: "pen.setPrintFont",
            default: "set print font to [FONT]",
            description: "set print font",
          }),
          arguments: {
            FONT: {
              type: a.STRING,
              defaultValue: "Arial",
              menu: "FONT",
            },
          },
        },
        {
          opcode: "setPrintFontSize",
          blockType: B.COMMAND,
          text: l({
            id: "pen.setPrintFontSize",
            default: "set print font size to [SIZE]",
            description: "set print font size",
          }),
          arguments: {
            SIZE: {
              type: a.NUMBER,
              defaultValue: 24,
            },
          },
        },
        {
          opcode: "setPrintFontColor",
          blockType: B.COMMAND,
          text: l({
            id: "pen.setPrintFontColor",
            default: "set print font color to [COLOR]",
            description: "set print font color",
          }),
          arguments: {
            COLOR: {
              type: a.COLOR,
            },
          },
        },
        {
          opcode: "setPrintFontStrokeColor",
          blockType: B.COMMAND,
          text: l({
            id: "pen.setPrintFontStrokeColor",
            default: "set print stroke color to [COLOR]",
            description: "set print stroke color",
          }),
          arguments: {
            COLOR: {
              type: a.COLOR,
            },
          },
        },
        {
          opcode: "setPrintFontStrokeWidth",
          blockType: B.COMMAND,
          text: l({
            id: "pen.setPrintFontStrokeWidth",
            default: "set print stroke width to [WIDTH]",
            description: "set print stroke width",
          }),
          arguments: {
            WIDTH: {
              type: a.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "setPrintFontWeight",
          blockType: B.COMMAND,
          text: l({
            id: "pen.setPrintFontWeight",
            default: "set print font weight to [WEIGHT]",
            description: "set print font weight",
          }),
          arguments: {
            WEIGHT: {
              type: a.NUMBER,
              defaultValue: 700,
            },
          },
        },
        {
          opcode: "setPrintFontItalics",
          blockType: B.COMMAND,
          text: l({
            id: "pen.setPrintFontItalics",
            default: "turn print font italics [OPTION]",
            description: "toggle print font italics",
          }),
          arguments: {
            OPTION: {
              type: a.STRING,
              menu: "italicsToggleParam",
              defaultValue: F,
            },
          },
        },
        {
          opcode: "drawComplexShape",
          blockType: B.COMMAND,
          text: "draw triangle [SHAPE] with fill [COLOR]",
          arguments: {
            SHAPE: {
              type: a.POLYGON,
              nodes: 3,
            },
            COLOR: {
              type: a.COLOR,
            },
          },
          hideFromPalette: true,
        },
        {
          opcode: "draw4SidedComplexShape",
          blockType: B.COMMAND,
          text: "draw quadrilateral [SHAPE] with fill [COLOR]",
          arguments: {
            SHAPE: {
              type: a.POLYGON,
              nodes: 4,
            },
            COLOR: {
              type: a.COLOR,
            },
          },
          hideFromPalette: true,
        },
        {
          opcode: "setPenShadeToNumber",
          blockType: B.COMMAND,
          text: l({
            id: "pen.setShade",
            default: "LEGACY - set pen shade to [SHADE]",
            description: "legacy pen blocks - set pen shade",
          }),
          arguments: {
            SHADE: {
              type: a.NUMBER,
              defaultValue: 1,
            },
          },
          hideFromPalette: true,
        },
        {
          opcode: "changePenShadeBy",
          blockType: B.COMMAND,
          text: l({
            id: "pen.changeShade",
            default: "LEGACY - change pen shade by [SHADE]",
            description: "legacy pen blocks - change pen shade",
          }),
          arguments: {
            SHADE: {
              type: a.NUMBER,
              defaultValue: 1,
            },
          },
          hideFromPalette: true,
        },
        {
          opcode: "setPenHueToNumber",
          blockType: B.COMMAND,
          text: l({
            id: "pen.setHue",
            default: "LEGACY - set pen color to [HUE]",
            description: "legacy pen blocks - set pen color to number",
          }),
          arguments: {
            HUE: {
              type: a.NUMBER,
              defaultValue: 1,
            },
          },
          hideFromPalette: true,
        },
        {
          opcode: "changePenHueBy",
          blockType: B.COMMAND,
          text: l({
            id: "pen.changeHue",
            default: "LEGACY - change pen color by [HUE]",
            description: "legacy pen blocks - change pen color",
          }),
          arguments: {
            HUE: {
              type: a.NUMBER,
              defaultValue: 1,
            },
          },
          hideFromPalette: true,
        },
        {
          opcode: "goPenLayer",
          blockType: B.COMMAND,
          hideFromPalette: true,
          text: l({
            id: "pen.GoPenLayer",
            default: "go to [OPTION] layer",
            description: "go to front layer(pen)",
          }),
          arguments: {
            OPTION: {
              type: a.STRING,
              menu: "layerParam",
              defaultValue: m,
            },
          },
        },
      ],
      menus: {
        colorParam: {
          acceptReporters: true,
          items: this._initColorParam(),
        },
        layerParam: {
          acceptReporters: false,
          items: this.getLayerParam(),
        },
        italicsToggleParam: {
          acceptReporters: false,
          items: this.getItalicsToggleParam(),
        },
        FONT: {
          items: "_getFonts",
          isTypeable: true,
        },
      },
    };
  }
  clear() {
    const A = this._getPenLayerID();
    if (A >= 0) {
      this.runtime.renderer.penClear(A);
      this.runtime.requestRedraw();
    }
  }
  setPrintFont(A) {
    this.printTextAttribute.font = A.FONT;
  }
  setPrintFontSize(A) {
    this.printTextAttribute.size = A.SIZE;
  }
  setPrintFontColor(A, e) {
    const t = g.toRgbColorObject(A.COLOR);
    this.printTextAttribute.color = this._toCanvasColor(t, e.target);
  }
  setPrintFontStrokeColor(A, e) {
    const t = g.toRgbColorObject(A.COLOR);
    this.printTextAttribute.strokeColor = this._toCanvasColor(t, e.target);
  }
  setPrintFontStrokeWidth(A) {
    this.printTextAttribute.strokeWidth = A.WIDTH;
  }
  setPrintFontWeight(A) {
    this.printTextAttribute.weight = A.WEIGHT;
  }
  setPrintFontItalics(A) {
    this.printTextAttribute.italic = A.OPTION === F;
  }
  printText(A) {
    const e = this._getBitmapCanvas();
    let t = "";
    t += `${this.printTextAttribute.italic ? "italic " : ""}`;
    t += `${this.printTextAttribute.weight} `;
    t += `${this.printTextAttribute.size}px `;
    t += this.printTextAttribute.font;
    e.font = t;
    e.strokeStyle =
      this.printTextAttribute.strokeWidth > 0
        ? this.printTextAttribute.strokeColor
        : this.printTextAttribute.color;
    e.lineWidth = this.printTextAttribute.strokeWidth;
    e.fillStyle = this.printTextAttribute.color;
    if (this.printTextAttribute.strokeWidth > 0) {
      e.strokeText(A.TEXT, A.X, -A.Y);
    }
    e.fillText(A.TEXT, A.X, -A.Y);
    this._drawContextToPen(e);
  }
  async _drawUriImage(A) {
    let t = A.URI;
    let n = A.X;
    let i = A.Y;
    let r = A.WIDTH;
    let o = A.HEIGHT;
    let s = A.ROTATE;
    let a = A.CROPX;
    let B = A.CROPY;
    let c = A.CROPW;
    let g = A.CROPH;
    const E =
      this.preloadedImages[t] ??
      (await new Promise((A, e) => {
        const n = new Image();
        n.onload = () => A(n);
        n.onerror = (A) => {
          console.error("failed to load", t, A);
          e("Image failed to load");
        };
        n.src = t;
      }));
    if (!E.complete) {
      throw new Error("the provided image never loaded");
    }
    if (E.width <= 0) {
      throw new Error(`the image has an invalid width of ${E.width}`);
    }
    if (E.height <= 0) {
      throw new Error(`the image has an invalid height of ${E.height}`);
    }
    const Q = this._getBitmapCanvas();
    if (Q.canvas.width <= 0 && Q.canvas.height <= 0) {
      return;
    }
    Q.rotate(h.degToRad(s - 90));
    const u = r ?? E.width;
    const l = o ?? E.height;
    const w = [a, B, c, g, n - u / 2, -i - l / 2, u, l];
    if (typeof a != "number" || typeof B != "number" || !g || !g) {
      w.splice(0, 4);
    }
    Q.drawImage(E, ...w);
    this._drawContextToPen(Q);
  }
  drawUriImage(A) {
    const e = this.preloadedImages[A.URI];
    const t = this._drawUriImage(A);
    if (!e) {
      return t;
    }
  }
  drawUriImageWHR(A) {
    const e = this.preloadedImages[A.URI];
    const t = this._drawUriImage(A);
    if (!e) {
      return t;
    }
  }
  drawUriImageWHCX1Y1X2Y2R(A) {
    const e = this.preloadedImages[A.URI];
    const t = this._drawUriImage(A);
    if (!e) {
      return t;
    }
  }
  preloadUriImage(A) {
    let e = A.URI;
    let t = A.NAME;
    return new Promise((A) => {
      const n = new Image();
      n.crossOrigin = "anonymous";
      n.onload = () => {
        this.preloadedImages[g.toString(t)] = n;
        A();
      };
      n.onerror = A;
      n.src = g.toString(e);
    });
  }
  unloadUriImage(A) {
    let e = A.NAME;
    const t = g.toString(e);
    if (this.preloadedImages.hasOwnProperty(t)) {
      this.preloadedImages[t].remove();
      delete this.preloadedImages[t];
    }
  }
  drawRect(A, e) {
    const t = this._getBitmapCanvas();
    const n = g.toRgbColorObject(A.COLOR);
    const i = this._toCanvasColor(n, e.target);
    t.fillStyle = i;
    t.strokeStyle = i;
    t.fillRect(A.X, -A.Y, A.WIDTH, A.HEIGHT);
    this._drawContextToPen(t);
  }
  _drawContextToPen(A) {
    const e = this._getPenLayerID();
    const t = this.bitmapCanvas.width;
    const n = this.bitmapCanvas.height;
    A.restore();
    const i = this.runtime.renderer._allSkins[this.bitmapSkinID];
    const r = A.getImageData(0, 0, t, n);
    i._setTexture(r);
    this.runtime.renderer.penStamp(e, this.bitmapDrawableID);
    this.runtime.requestRedraw();
  }
  _getBitmapCanvas() {
    const A = this._getPenLayerID();
    const e = this.runtime.renderer._allSkins[A];
    const t = e._size[0];
    const n = e._size[1];
    this.bitmapCanvas.width = t;
    this.bitmapCanvas.height = n;
    const i = this.bitmapCanvas.getContext("2d");
    i.clearRect(0, 0, t, n);
    i.translate(t / 2, n / 2);
    i.scale(e.renderQuality, e.renderQuality);
    return i;
  }
  stamp(A, e) {
    this._stamp(e.target);
  }
  _stamp(A) {
    const e = this._getPenLayerID();
    if (e >= 0) {
      this.runtime.renderer.penStamp(e, A.drawableID);
      this.runtime.requestRedraw();
    }
  }
  penDown(A, e) {
    this._penDown(e.target);
  }
  _penDown(A) {
    const e = this._getPenState(A);
    if (!e.penDown) {
      e.penDown = true;
      A.onTargetMoved = this._onTargetMoved;
    }
    const t = this._getPenLayerID();
    if (t >= 0) {
      this.runtime.renderer.penPoint(t, e.penAttributes, A.x, A.y);
      this.runtime.requestRedraw();
    }
  }
  penUp(A, e) {
    this._penUp(e.target);
  }
  _penUp(A) {
    const e = this._getPenState(A);
    if (e.penDown) {
      e.penDown = false;
      A.onTargetMoved = null;
    }
  }
  setPenColorToColor(A, e) {
    this._setPenColorToColor(A.COLOR, e.target);
  }
  _setPenColorToColor(A, e) {
    const t = this._getPenState(e);
    const n = g.toRgbColorObject(A);
    const i = Q.rgbToHsv(n);
    t.color = (i.h / 360) * 100;
    t.saturation = i.s * 100;
    t.brightness = i.v * 100;
    if (n.hasOwnProperty("a")) {
      t.transparency = (1 - n.a / 255) * 100;
    } else {
      t.transparency = 0;
    }
    t._shade = t.brightness / 2;
    this._updatePenColor(t);
  }
  _updatePenColor(A) {
    const e = Q.hsvToRgb({
      h: (A.color * 360) / 100,
      s: A.saturation / 100,
      v: A.brightness / 100,
    });
    A.penAttributes.color4f[0] = e.r / 255;
    A.penAttributes.color4f[1] = e.g / 255;
    A.penAttributes.color4f[2] = e.b / 255;
    A.penAttributes.color4f[3] = this._transparencyToAlpha(A.transparency);
  }
  _setOrChangeColorParam(A, e, t, n) {
    switch (A) {
      case I:
        t.color = this._wrapColor(e + (n ? t.color : 0));
        break;
      case M:
        t.saturation = this._clampColorParam(e + (n ? t.saturation : 0));
        break;
      case d:
        t.brightness = this._clampColorParam(e + (n ? t.brightness : 0));
        break;
      case p:
        t.transparency = this._clampColorParam(e + (n ? t.transparency : 0));
        break;
      default:
        w.warn(`Tried to set or change unknown color parameter: ${A}`);
    }
    this._updatePenColor(t);
  }
  changePenColorParamBy(A, e) {
    const t = this._getPenState(e.target);
    this._setOrChangeColorParam(A.COLOR_PARAM, g.toNumber(A.VALUE), t, true);
  }
  setPenColorParamTo(A, e) {
    const t = this._getPenState(e.target);
    this._setOrChangeColorParam(A.COLOR_PARAM, g.toNumber(A.VALUE), t, false);
  }
  changePenSizeBy(A, e) {
    this._changePenSizeBy(g.toNumber(A.SIZE), e.target);
  }
  _changePenSizeBy(A, e) {
    const t = this._getPenState(e).penAttributes;
    t.diameter = this._clampPenSize(t.diameter + A);
  }
  setPenSizeTo(A, e) {
    this._setPenSizeTo(g.toNumber(A.SIZE), e.target);
  }
  _setPenSizeTo(A, e) {
    this._getPenState(e).penAttributes.diameter = this._clampPenSize(A);
  }
  setPenHueToNumber(A, e) {
    this._setPenHueToNumber(g.toNumber(A.HUE), e.target);
  }
  _setPenHueToNumber(A, e) {
    const t = this._getPenState(e);
    const n = A / 2;
    this._setOrChangeColorParam(I, n, t, false);
    this._setOrChangeColorParam(p, 0, t, false);
    this._legacyUpdatePenColor(t);
  }
  changePenHueBy(A, e) {
    this._changePenHueBy(g.toNumber(A.HUE), e.target);
  }
  _changePenHueBy(A, e) {
    const t = this._getPenState(e);
    const n = A / 2;
    this._setOrChangeColorParam(I, n, t, true);
    this._legacyUpdatePenColor(t);
  }
  setPenShadeToNumber(A, e) {
    this._setPenShadeToNumber(g.toNumber(A.SHADE), e.target);
  }
  _setPenShadeToNumber(A, e) {
    const t = this._getPenState(e);
    let n = g.toNumber(A);
    n %= 200;
    if (n < 0) {
      n += 200;
    }
    t._shade = n;
    this._legacyUpdatePenColor(t);
  }
  changePenShadeBy(A, e) {
    this._changePenShadeBy(A.SHADE, e.target);
  }
  _changePenShadeBy(A, e) {
    const t = this._getPenState(e);
    const n = g.toNumber(A);
    this._setPenShadeToNumber(t._shade + n, e);
  }
  _legacyUpdatePenColor(A) {
    let e = Q.hsvToRgb({
      h: (A.color * 360) / 100,
      s: 1,
      v: 1,
    });
    const t = A._shade > 100 ? 200 - A._shade : A._shade;
    e =
      t < 50
        ? Q.mixRgb(Q.RGB_BLACK, e, (10 + t) / 60)
        : Q.mixRgb(e, Q.RGB_WHITE, (t - 50) / 60);
    const n = Q.rgbToHsv(e);
    A.color = (n.h * 100) / 360;
    A.saturation = n.s * 100;
    A.brightness = n.v * 100;
    this._updatePenColor(A);
  }
  goPenLayer(A) {
    this._getPenLayerID();
    if (
      this._penDrawableId &&
      this.runtime.renderer._groupOrdering.at(-1) !== Y[A.OPTION]
    ) {
      if (A.OPTION === m) {
        console.log("setting the layer order to", C.LAYER_GROUPS_PEN);
        this.runtime.renderer.setLayerGroupOrdering(C.LAYER_GROUPS_PEN);
        this._penDrawableId = this.runtime.renderer.setDrawableOrder(
          this._penDrawableId,
          Infinity,
          C.PEN_LAYER,
        );
      } else {
        console.log("setting the layer order to", C.LAYER_GROUPS);
        this.runtime.renderer.setLayerGroupOrdering(C.LAYER_GROUPS);
        this._penDrawableId = this.runtime.renderer.setDrawableOrder(
          this._penDrawableId,
          -Infinity,
          C.PEN_LAYER,
        );
      }
    }
  }
  _getPenColor(A) {
    const e = {};
    const t = this._getPenState(A);
    e.r = t.penAttributes.color4f[0] * 255;
    e.g = t.penAttributes.color4f[1] * 255;
    e.b = t.penAttributes.color4f[2] * 255;
    e.a = this._alphaToTransparency(t.penAttributes.color4f[3]);
    return Q.rgbToHex(e);
  }
  drawComplexShape(A, e) {
    const t = e.target;
    const n = this._getPenState(t);
    const i = n.penAttributes;
    const r = this._getPenColor(e.target);
    const o = A.SHAPE;
    const s = o.at(-1);
    const a = this._getBitmapCanvas();
    const B = g.toRgbColorObject(A.COLOR);
    a.fillStyle = this._toCanvasColor(B, e.target);
    a.strokeStyle = r;
    a.lineWidth = i.diameter;
    a.beginPath();
    a.moveTo(s.x, -s.y);
    for (const A of o) {
      a.lineTo(A.x, -A.y);
    }
    a.closePath();
    if (n.penDown) {
      a.stroke();
    }
    a.fill();
    this._drawContextToPen(a);
  }
  draw4SidedComplexShape(A, e) {
    this.drawComplexShape(A, e);
  }
  drawArrayComplexShape(A, e) {
    const t = ((A) => {
      let e;
      try {
        e = JSON.parse(A);
      } catch (A) {
        e = [];
      }
      if (Array.isArray(e)) {
        return e;
      } else {
        return [];
      }
    })(g.toString(A.SHAPE));
    if (t.length <= 0) {
      return;
    }
    if (t.length % 2 != 0) {
      t.push(0);
    }
    const n = [];
    let r = {};
    let o = true;
    for (const A of t) {
      if (o) {
        r.x = g.toNumber(A);
        o = false;
      } else {
        r.y = g.toNumber(A);
        n.push(r);
        r = {};
        o = true;
      }
    }
    this.drawComplexShape(
      i(
        i({}, A),
        {},
        {
          SHAPE: n,
        },
      ),
      e,
    );
  }
}
export default N;
