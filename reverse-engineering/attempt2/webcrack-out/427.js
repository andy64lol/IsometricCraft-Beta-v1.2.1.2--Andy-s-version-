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
const r = new (require("./54.js"))(true);
const o =
  "data:image/svg+xml," +
  encodeURIComponent(
    '\n    <svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0,0,200,200">\n      <circle r="100" cx="100" cy="100" fill="#9966ff"/>\n      <path d="M122,61v-4a12,12 0,0,0 -12,-12h-4m-17,0h-16m-17,0h-4a12,12 0,0,0 -12,12v4m0,17v16m0,17v4a12,12 0,0,0 12,12h4" stroke="#ffffff" stroke-width="11" stroke-linecap="round" fill="none"/>\n      <g fill="#ffffff" stroke="#9966ff" stroke-width="7.5">\n        <circle r="32" cx="118" cy="102"/>\n        <circle r="32" cx="96" cy="137"/>\n        <circle r="32" cx="140" cy="137"/>\n      </g>\n    </svg>',
  );
let s = null;
let a = false;
let B = false;
const c = r.vm;
const g = c.runtime;
const E = c.renderer;
const Q = E._drawThese;
const u = E._gl;
const l = E.canvas;
let h = 0;
let w = 0;
let C = 480;
let I = 360;
let M = false;
E._drawThese = function (A, e, t, i) {
  a = true;
  var r = n(E.getNativeSize(), 2);
  C = r[0];
  I = r[1];
  Q.call(this, A, e, t, i);
  u.disable(u.SCISSOR_TEST);
  u.blendFunc(u.ONE, u.ONE_MINUS_SRC_ALPHA);
  a = false;
};
const d = u.bindFramebuffer;
u.bindFramebuffer = function (A, e) {
  if (A == u.FRAMEBUFFER) {
    if (e == null) {
      s = true;
      B = false;
      h = l.width;
      w = l.height;
    } else if (E._penSkinId) {
      const A = E._allSkins[E._penSkinId]._framebuffer;
      if (e == A.framebuffer) {
        s = true;
        B = true;
        h = A.width;
        w = A.height;
      } else {
        s = false;
      }
    } else {
      s = false;
    }
  }
  d.call(this, A, e);
};
const p = E.createDrawable("background");
const m = E._allDrawables[p].__proto__;
function f(A, e, t) {
  if (A) {
    u.enable(u.SCISSOR_TEST);
    let e = ((A.x_min / C + 0.5) * h) | 0;
    let n = ((A.y_min / I + 0.5) * w) | 0;
    let i = (((A.x_max / C + 0.5) * h) | 0) - e;
    let r = (((A.y_max / I + 0.5) * w) | 0) - n;
    if (t) {
      n = ((-A.y_max / I + 0.5) * w) | 0;
    }
    u.scissor(e, n, i, r);
  } else {
    u.disable(u.SCISSOR_TEST);
  }
  switch (e) {
    case "additive":
      u.blendEquation(u.FUNC_ADD);
      u.blendFunc(u.ONE, u.ONE);
      break;
    case "subtract":
      u.blendEquation(u.FUNC_REVERSE_SUBTRACT);
      u.blendFunc(u.ONE, u.ONE);
      break;
    case "multiply":
      u.blendEquation(u.FUNC_ADD);
      u.blendFunc(u.DST_COLOR, u.ONE_MINUS_SRC_ALPHA);
      break;
    case "invert":
      u.blendEquation(u.FUNC_ADD);
      u.blendFunc(u.ONE_MINUS_DST_COLOR, u.ONE_MINUS_SRC_COLOR);
      break;
    default:
      u.blendEquation(u.FUNC_ADD);
      u.blendFunc(u.ONE, u.ONE_MINUS_SRC_ALPHA);
  }
}
E.destroyDrawable(p, "background");
const F = m.getUniforms;
m.getUniforms = function () {
  if (a && s) {
    f(this.clipbox, this.blendMode, B);
  }
  return F.call(this);
};
m.updateClipBox = function (A) {
  this.clipbox = A;
};
m.updateBlendMode = function (A) {
  this.blendMode = A;
};
E.updateDrawableClipBox = function (A, e) {
  const t = this._allDrawables[A];
  if (t) {
    t.updateClipBox(e);
  }
};
E.updateDrawableBlendMode = function (A, e) {
  const t = this._allDrawables[A];
  if (t) {
    t.updateBlendMode(e);
  }
};
const D = function (A) {
  if (A.editingTarget) {
    c.removeListener("targetsUpdate", D);
    const A = c.runtime.targets[0].__proto__;
    const e = A.onStopAll;
    A.onStopAll = function () {
      this.renderer.updateDrawableClipBox.call(E, this.drawableID, null);
      this.renderer.updateDrawableBlendMode.call(E, this.drawableID, null);
      e.call(this);
    };
    const t = A.makeClone;
    A.makeClone = function () {
      const A = t.call(this);
      if (this.clipbox || this.blendMode) {
        A.clipbox = Object.assign({}, this.clipbox);
        A.blendMode = this.blendMode;
        E.updateDrawableClipBox.call(E, A.drawableID, this.clipbox);
        E.updateDrawableBlendMode.call(E, A.drawableID, this.blendMode);
      }
      return A;
    };
  }
};
c.on("targetsUpdate", D);
let Y = {};
let N = Y;
let y = {};
let U = "default";
function T(A) {
  const e = g.ext_pen;
  A._lineOnBufferDrawRegionId.exit = () => {
    A._exitDrawLineOnBuffer();
    u.blendFunc(u.ONE, u.ONE_MINUS_SRC_ALPHA);
    u.disable(u.SCISSOR_TEST);
    N = Y;
    y = null;
    U = "default";
  };
  const t = function (e) {
    if (!M && e == N) {
      return;
    }
    M = false;
    const t = e.clipbox;
    if (
      !y ^ !t ||
      U != e.blendMode ||
      (t &&
        (t.x_min != y.x_min ||
          t.y_min != y.y_min ||
          t.x_max != y.x_max ||
          t.y_max != y.y_max))
    ) {
      if (A.a_lineColorIndex) {
        A._flushLines();
      }
      N = e;
      y = t
        ? {
            x_min: t.x_min,
            y_min: t.y_min,
            x_max: t.x_max,
            y_max: t.y_max,
          }
        : null;
      U = e.blendMode;
    }
  };
  const n = e._onTargetMoved;
  e._onTargetMoved = function (A, e, i, r) {
    t(A);
    n.call(this, A, e, i, r);
  };
  for (let A in g.tragets) {
    if (A.onTargetMoved == n) {
      A.onTargetMoved = e._onTargetMoved;
    }
  }
  const i = e._penDown;
  e._penDown = function (A) {
    t(A);
    i.call(this, A);
  };
  const r = A.__proto__._flushLines;
  A.__proto__._flushLines = function () {
    f(y, U, true);
    r.call(this);
  };
}
if (E._allSkins[E._penSkinId]) {
  T(E._allSkins[E._penSkinId]);
} else {
  const A = E.createPenSkin;
  E.createPenSkin = function () {
    let e = A.call(this);
    T(E._allSkins[e]);
    E.createPenSkin = A;
    return e;
  };
}
module.exports = class {
  getInfo() {
    return {
      id: "xeltallivclipblend",
      name: "Clipping and Blending",
      color1: "#9966FF",
      color2: "#855CD6",
      color3: "#774DCB",
      menuIconURI: o,
      blocks: [
        {
          opcode: "setClipbox",
          blockType: r.BlockType.COMMAND,
          text: "set clipping box x1:[X1] y1:[Y1] x2:[X2] y2:[Y2]",
          arguments: {
            X1: {
              type: r.ArgumentType.NUMBER,
              defaultValue: "0",
            },
            Y1: {
              type: r.ArgumentType.NUMBER,
              defaultValue: "0",
            },
            X2: {
              type: r.ArgumentType.NUMBER,
              defaultValue: "100",
            },
            Y2: {
              type: r.ArgumentType.NUMBER,
              defaultValue: "100",
            },
          },
          filter: [r.TargetType.SPRITE],
        },
        {
          opcode: "clearClipbox",
          blockType: r.BlockType.COMMAND,
          text: "clear clipping box",
          filter: [r.TargetType.SPRITE],
        },
        {
          opcode: "getClipbox",
          blockType: r.BlockType.REPORTER,
          text: "clipping box [PROP]",
          arguments: {
            PROP: {
              type: r.ArgumentType.STRING,
              defaultValue: "width",
              menu: "props",
            },
          },
          filter: [r.TargetType.SPRITE],
        },
        "---",
        {
          opcode: "setBlend",
          blockType: r.BlockType.COMMAND,
          text: "use [BLENDMODE] blending ",
          arguments: {
            BLENDMODE: {
              type: r.ArgumentType.STRING,
              defaultValue: "default",
              menu: "blends",
            },
          },
          filter: [r.TargetType.SPRITE],
        },
        {
          opcode: "getBlend",
          blockType: r.BlockType.REPORTER,
          text: "blending",
          filter: [r.TargetType.SPRITE],
          disableMonitor: true,
        },
        "---",
        {
          opcode: "setAdditiveBlend",
          blockType: r.BlockType.COMMAND,
          text: "turn additive blending [STATE]",
          arguments: {
            STATE: {
              type: r.ArgumentType.STRING,
              defaultValue: "on",
              menu: "states",
            },
          },
          filter: [r.TargetType.SPRITE],
          hideFromPalette: true,
        },
        {
          opcode: "getAdditiveBlend",
          blockType: r.BlockType.BOOLEAN,
          text: "is additive blending on?",
          filter: [r.TargetType.SPRITE],
          hideFromPalette: true,
        },
      ],
      menus: {
        states: {
          acceptReporters: true,
          items: ["on", "off"],
        },
        blends: {
          acceptReporters: true,
          items: ["default", "additive", "subtract", "multiply", "invert"],
        },
        props: {
          acceptReporters: true,
          items: ["width", "height", "min x", "min y", "max x", "max y"],
        },
      },
    };
  }
  setClipbox(A, e) {
    let t = A.X1;
    let n = A.Y1;
    let i = A.X2;
    let r = A.Y2;
    let o = e.target;
    if (o.isStage) {
      return;
    }
    const s = {
      x_min: Math.min(t, i),
      y_min: Math.min(n, r),
      x_max: Math.max(t, i),
      y_max: Math.max(n, r),
    };
    M = true;
    o.clipbox = s;
    E.updateDrawableClipBox.call(E, o.drawableID, s);
    if (o.visible) {
      E.dirty = true;
      o.emitVisualChange();
      o.runtime.requestRedraw();
      o.runtime.requestTargetsUpdate(o);
    }
  }
  clearClipbox(A, e) {
    let t = e.target;
    if (!t.isStage) {
      t.clipbox = null;
      M = true;
      E.updateDrawableClipBox.call(E, t.drawableID, null);
      if (t.visible) {
        E.dirty = true;
        t.emitVisualChange();
        t.runtime.requestRedraw();
        t.runtime.requestTargetsUpdate(t);
      }
    }
  }
  getClipbox(A, e) {
    let t = A.PROP;
    const n = e.target.clipbox;
    if (!n) {
      return "";
    }
    switch (t) {
      case "width":
        return n.x_max - n.x_min;
      case "height":
        return n.y_max - n.y_min;
      case "min x":
        return n.x_min;
      case "min y":
        return n.y_min;
      case "max x":
        return n.x_max;
      case "max y":
        return n.y_max;
      default:
        return "";
    }
  }
  setBlend(A, e) {
    let t = A.BLENDMODE;
    let n = e.target;
    let i = null;
    switch (t) {
      case "default":
      case "additive":
      case "subtract":
      case "multiply":
      case "invert":
        i = t;
        break;
      default:
        return;
    }
    if (!n.isStage) {
      M = true;
      n.blendMode = i;
      E.updateDrawableBlendMode.call(E, n.drawableID, i);
      if (n.visible) {
        E.dirty = true;
        n.emitVisualChange();
        n.runtime.requestRedraw();
        n.runtime.requestTargetsUpdate(n);
      }
    }
  }
  getBlend(A, e) {
    return e.target.blendMode ?? "default";
  }
  setAdditiveBlend(A, e) {
    let t = A.STATE;
    if (t === "on") {
      this.setBlend(
        {
          BLENDMODE: "additive",
        },
        e,
      );
    }
    if (t === "off") {
      this.setBlend(
        {
          BLENDMODE: "default",
        },
        e,
      );
    }
  }
  getAdditiveBlend(A, e) {
    return e.target.blendMode === "additive";
  }
};
