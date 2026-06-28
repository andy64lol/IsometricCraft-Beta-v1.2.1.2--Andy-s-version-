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
const o = require("./1.js");
const s = require("./3.js");
const a = require("./2.js");
const B = require("./7.js");
const c = (A) => ({
  x: A.x,
  y: A.y,
  size: A.size,
  stretch: B.simple(A.stretch),
  transform: B.simple(A.transform),
  direction: A.direction,
  rotationStyle: A.rotationStyle,
  visible: A.visible,
  effects: B.simple(A.effects || {}),
  currentCostume: A.currentCostume,
  tintColor: A.tintColor,
});
const g = (A, e) => {
  A.setXY(e.x, e.y);
  A.setSize(e.size);
  A.setStretch(...e.stretch);
  A.setTransform(e.transform);
  A.setDirection(e.direction);
  A.setRotationStyle(e.rotationStyle);
  A.setVisible(e.visible);
  if (e.effects) {
    for (const t in e.effects) {
      A.setEffect(t, e.effects[t]);
    }
  }
  A.setCostume(e.currentCostume);
};
function E(
  A,
  e = {
    h: 0,
    s: 0,
    v: 0,
  },
) {
  const t = (A >> 16) & 255;
  const n = (A >> 8) & 255;
  const i = A & 255;
  const r = Math.max(t, n, i);
  const o = Math.min(t, n, i);
  const s = r - o;
  let a;
  a =
    s === 0
      ? 0
      : r === t
        ? (0.5 + (((n - i) / s) % 6)) | 0
        : r === n
          ? ((i - t) / s + 2 + 0.5) | 0
          : ((t - n) / s + 4 + 0.5) | 0;
  e.h = (0.5 + ((a * 60 + 360) % 360)) | 0;
  e.s = r === 0 ? 0 : s / r;
  e.v = r / 255;
  return e;
}
function Q(A, e, t) {
  const n = t * e;
  const i = n * (1 - Math.abs(((A / 60) % 2) - 1));
  const r = t - n;
  let o;
  let s;
  let a;
  if (A < 60) {
    o = n;
    s = i;
    a = 0;
  } else if (A < 120) {
    o = i;
    s = n;
    a = 0;
  } else if (A < 180) {
    o = 0;
    s = n;
    a = i;
  } else if (A < 240) {
    o = 0;
    s = i;
    a = n;
  } else if (A < 300) {
    o = i;
    s = 0;
    a = n;
  } else {
    o = n;
    s = 0;
    a = i;
  }
  return (
    (((0.5 + (o + r) * 255) | 0) << 16) |
    (((0.5 + (s + r) * 255) | 0) << 8) |
    ((0.5 + (a + r) * 255) | 0)
  );
}
const u = (A, e) => {
  switch (e) {
    case "in":
      return 1 - u(1 - A, "out");
    case "out": {
      const e = 7.5625;
      const t = 2.75;
      if (A < 1 / t) {
        return e * A * A;
      } else if (A < 2 / t) {
        return e * (A -= 1.5 / t) * A + 0.75;
      } else if (A < 2.5 / t) {
        return e * (A -= 2.25 / t) * A + 0.9375;
      } else {
        return e * (A -= 2.625 / t) * A + 0.984375;
      }
    }
    case "in out":
      if (A < 0.5) {
        return (1 - u(1 - A * 2, "out")) / 2;
      } else {
        return (1 + u(A * 2 - 1, "out")) / 2;
      }
    default:
      return 0;
  }
};
const l = {
  linear: (A) => A,
  sine: (A, e) => {
    switch (e) {
      case "in":
        return 1 - Math.cos((A * Math.PI) / 2);
      case "out":
        return Math.sin((A * Math.PI) / 2);
      case "in out":
        return -(Math.cos(Math.PI * A) - 1) / 2;
      default:
        return 0;
    }
  },
  quad: (A, e) => {
    switch (e) {
      case "in":
        return A * A;
      case "out":
        return 1 - (1 - A) * (1 - A);
      case "in out":
        if (A < 0.5) {
          return A * 2 * A;
        } else {
          return 1 - Math.pow(A * -2 + 2, 2) / 2;
        }
      default:
        return 0;
    }
  },
  cubic: (A, e) => {
    switch (e) {
      case "in":
        return A * A * A;
      case "out":
        return 1 - Math.pow(1 - A, 3);
      case "in out":
        if (A < 0.5) {
          return A * 4 * A * A;
        } else {
          return 1 - Math.pow(A * -2 + 2, 3) / 2;
        }
      default:
        return 0;
    }
  },
  quart: (A, e) => {
    switch (e) {
      case "in":
        return A * A * A * A;
      case "out":
        return 1 - Math.pow(1 - A, 4);
      case "in out":
        if (A < 0.5) {
          return A * 8 * A * A * A;
        } else {
          return 1 - Math.pow(A * -2 + 2, 4) / 2;
        }
      default:
        return 0;
    }
  },
  quint: (A, e) => {
    switch (e) {
      case "in":
        return A * A * A * A * A;
      case "out":
        return 1 - Math.pow(1 - A, 5);
      case "in out":
        if (A < 0.5) {
          return A * 16 * A * A * A * A;
        } else {
          return 1 - Math.pow(A * -2 + 2, 5) / 2;
        }
      default:
        return 0;
    }
  },
  expo: (A, e) => {
    switch (e) {
      case "in":
        if (A === 0) {
          return 0;
        } else {
          return Math.pow(2, A * 10 - 10);
        }
      case "out":
        if (A === 1) {
          return 1;
        } else {
          return 1 - Math.pow(2, A * -10);
        }
      case "in out":
        if (A === 0) {
          return 0;
        } else if (A === 1) {
          return 1;
        } else if (A < 0.5) {
          return Math.pow(2, A * 20 - 10) / 2;
        } else {
          return (2 - Math.pow(2, A * -20 + 10)) / 2;
        }
      default:
        return 0;
    }
  },
  circ: (A, e) => {
    switch (e) {
      case "in":
        return 1 - Math.sqrt(1 - Math.pow(A, 2));
      case "out":
        return Math.sqrt(1 - Math.pow(A - 1, 2));
      case "in out":
        if (A < 0.5) {
          return (1 - Math.sqrt(1 - Math.pow(A * 2, 2))) / 2;
        } else {
          return (Math.sqrt(1 - Math.pow(A * -2 + 2, 2)) + 1) / 2;
        }
      default:
        return 0;
    }
  },
  back: (A, e) => {
    switch (e) {
      case "in": {
        const e = 1.70158;
        return (e + 1) * A * A * A - e * A * A;
      }
      case "out": {
        const e = 1.70158;
        return 1 + (e + 1) * Math.pow(A - 1, 3) + e * Math.pow(A - 1, 2);
      }
      case "in out": {
        const e = 2.5949095;
        if (A < 0.5) {
          return (Math.pow(A * 2, 2) * ((e + 1) * 2 * A - e)) / 2;
        } else {
          return (Math.pow(A * 2 - 2, 2) * ((e + 1) * (A * 2 - 2) + e) + 2) / 2;
        }
      }
      default:
        return 0;
    }
  },
  elastic: (A, e) => {
    switch (e) {
      case "in": {
        const e = (Math.PI * 2) / 3;
        if (A === 0) {
          return 0;
        } else if (A === 1) {
          return 1;
        } else {
          return -Math.pow(2, A * 10 - 10) * Math.sin((A * 10 - 10.75) * e);
        }
      }
      case "out": {
        const e = (Math.PI * 2) / 3;
        if (A === 0) {
          return 0;
        } else if (A === 1) {
          return 1;
        } else {
          return Math.pow(2, A * -10) * Math.sin((A * 10 - 0.75) * e) + 1;
        }
      }
      case "in out": {
        const e = (Math.PI * 2) / 4.5;
        if (A === 0) {
          return 0;
        } else if (A === 1) {
          return 1;
        } else if (A < 0.5) {
          return (
            (-Math.pow(2, A * 20 - 10) * Math.sin((A * 20 - 11.125) * e)) / 2
          );
        } else {
          return (
            (Math.pow(2, A * -20 + 10) * Math.sin((A * 20 - 11.125) * e)) / 2 +
            1
          );
        }
      }
      default:
        return 0;
    }
  },
  bounce: u,
  snap: (A) => 1,
  snapcenter: (A) => Math.round(A),
  snapend: (A) => Math.ceil(A),
};
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.animations = Object.create(null);
    this.progressingTargets = [];
    this.progressingTargetData = Object.create(null);
    this.runtime.on("RUNTIME_PRE_PAUSED", () => {
      for (const A in this.progressingTargetData) {
        const e = this.progressingTargetData[A];
        for (const A in e) {
          e[A].projectPaused = true;
        }
      }
      this.runtime.updateCurrentMSecs();
      this.runtime.emit("ANIMATIONS_FORCE_STEP");
    });
    this.runtime.on("RUNTIME_UNPAUSED", () => {
      this.runtime.updateCurrentMSecs();
      for (const A in this.progressingTargetData) {
        const e = this.progressingTargetData[A];
        for (const A in e) {
          e[A].projectPaused = false;
        }
      }
    });
  }
  now() {
    return this.runtime.currentMSecs;
  }
  deserialize(A) {
    this.animations = A;
  }
  serialize() {
    return this.animations;
  }
  orderCategoryBlocks(A) {
    const e = {
      create: A[0],
      delete: A[1],
    };
    const t = A[2];
    A.splice(0, 3);
    const n = Object.keys(this.animations).map((A) =>
      t.replace("{animationId}", A),
    );
    if (n.length <= 0) {
      return [e.create];
    } else {
      n.reverse();
      n.push(e.delete);
      n.push(e.create);
      return (A = n.reverse().concat(A));
    }
  }
  getInfo() {
    return {
      id: "jgAnimation",
      name: "Animation",
      isDynamic: true,
      orderBlocks: this.orderCategoryBlocks.bind(this),
      blocks: [
        {
          opcode: "createAnimation",
          text: "New Animation",
          blockType: o.BUTTON,
        },
        {
          opcode: "deleteAnimation",
          text: "Delete an Animation",
          blockType: o.BUTTON,
        },
        {
          opcode: "getAnimation",
          text: "[ANIMATION]",
          blockType: o.REPORTER,
          arguments: {
            ANIMATION: {
              menu: "animations",
              defaultValue: "{animationId}",
              type: s.STRING,
            },
          },
        },
        {
          text: "Animations",
          blockType: o.LABEL,
        },
        {
          opcode: "playAnimation",
          blockType: o.COMMAND,
          text: "play [ANIM] [OFFSET] and [FORWARDS] after last keyframe",
          arguments: {
            ANIM: {
              type: s.STRING,
              menu: "animations",
            },
            OFFSET: {
              type: s.STRING,
              menu: "offsetMenu",
            },
            FORWARDS: {
              type: s.STRING,
              menu: "forwardsMenu",
            },
          },
        },
        {
          opcode: "pauseAnimation",
          blockType: o.COMMAND,
          text: "pause [ANIM]",
          arguments: {
            ANIM: {
              type: s.STRING,
              menu: "animations",
            },
          },
        },
        {
          opcode: "unpauseAnimation",
          blockType: o.COMMAND,
          text: "unpause [ANIM]",
          arguments: {
            ANIM: {
              type: s.STRING,
              menu: "animations",
            },
          },
        },
        {
          opcode: "stopAnimation",
          blockType: o.COMMAND,
          text: "stop [ANIM]",
          arguments: {
            ANIM: {
              type: s.STRING,
              menu: "animations",
            },
          },
        },
        {
          text: "Keyframes",
          blockType: o.LABEL,
        },
        {
          opcode: "addStateKeyframe",
          blockType: o.COMMAND,
          text: "add current state with [EASING] [DIRECTION] as keyframe with duration [LENGTH] in animation [ANIM]",
          arguments: {
            EASING: {
              type: s.STRING,
              menu: "easingMode",
            },
            DIRECTION: {
              type: s.STRING,
              menu: "easingDir",
            },
            LENGTH: {
              type: s.NUMBER,
              defaultValue: 1,
            },
            ANIM: {
              type: s.STRING,
              menu: "animations",
            },
          },
        },
        {
          opcode: "addJSONKeyframe",
          blockType: o.COMMAND,
          text: "add keyframe JSON [JSON] as keyframe in animation [ANIM]",
          arguments: {
            JSON: {
              type: s.STRING,
              defaultValue: "{}",
            },
            ANIM: {
              type: s.STRING,
              menu: "animations",
            },
          },
        },
        {
          opcode: "setStateKeyframe",
          blockType: o.COMMAND,
          text: "set keyframe [IDX] in animation [ANIM] to current state with [EASING] [DIRECTION] and duration [LENGTH] ",
          arguments: {
            IDX: {
              type: s.NUMBER,
              defaultValue: "1",
            },
            EASING: {
              type: s.STRING,
              menu: "easingMode",
            },
            DIRECTION: {
              type: s.STRING,
              menu: "easingDir",
            },
            LENGTH: {
              type: s.NUMBER,
              defaultValue: 1,
            },
            ANIM: {
              type: s.STRING,
              menu: "animations",
            },
          },
        },
        {
          opcode: "setJSONKeyframe",
          blockType: o.COMMAND,
          text: "set keyframe [IDX] in animation [ANIM] to JSON [JSON]",
          arguments: {
            IDX: {
              type: s.NUMBER,
              defaultValue: "1",
            },
            JSON: {
              type: s.STRING,
              defaultValue: "{}",
            },
            ANIM: {
              type: s.STRING,
              menu: "animations",
            },
          },
        },
        {
          opcode: "deleteKeyframe",
          blockType: o.COMMAND,
          text: "delete keyframe [IDX] from [ANIM]",
          arguments: {
            IDX: {
              type: s.NUMBER,
              defaultValue: "1",
            },
            ANIM: {
              type: s.STRING,
              menu: "animations",
            },
          },
        },
        {
          opcode: "deleteAllKeyframes",
          blockType: o.COMMAND,
          text: "delete all keyframes [ANIM]",
          arguments: {
            ANIM: {
              type: s.STRING,
              menu: "animations",
            },
          },
        },
        {
          opcode: "getKeyframe",
          blockType: o.REPORTER,
          text: "get keyframe [IDX] from [ANIM]",
          arguments: {
            IDX: {
              type: s.NUMBER,
              defaultValue: "1",
            },
            ANIM: {
              type: s.STRING,
              menu: "animations",
            },
          },
        },
        {
          opcode: "getKeyframeCount",
          blockType: o.REPORTER,
          disableMonitor: true,
          text: "amount of keyframes in [ANIM]",
          arguments: {
            ANIM: {
              type: s.STRING,
              menu: "animations",
            },
          },
        },
        {
          opcode: "isPausedAnimation",
          blockType: o.BOOLEAN,
          disableMonitor: true,
          hideFromPalette: true,
          text: "is [ANIM] paused?",
          arguments: {
            ANIM: {
              type: s.STRING,
              menu: "animations",
            },
          },
        },
        {
          opcode: "isPropertyAnimation",
          blockType: o.BOOLEAN,
          disableMonitor: true,
          text: "is [ANIM] [ANIMPROP]?",
          arguments: {
            ANIM: {
              type: s.STRING,
              menu: "animations",
            },
            ANIMPROP: {
              type: s.STRING,
              menu: "animationDataProperty",
            },
          },
        },
        {
          text: "Operations",
          blockType: o.LABEL,
        },
        {
          opcode: "goToKeyframe",
          blockType: o.COMMAND,
          text: "go to keyframe [IDX] in [ANIM]",
          arguments: {
            IDX: {
              type: s.NUMBER,
              defaultValue: "1",
            },
            ANIM: {
              type: s.STRING,
              menu: "animations",
            },
          },
        },
        {
          opcode: "snapToKeyframe",
          blockType: o.COMMAND,
          text: "snap to keyframe [IDX] in [ANIM]",
          arguments: {
            IDX: {
              type: s.NUMBER,
              defaultValue: "1",
            },
            ANIM: {
              type: s.STRING,
              menu: "animations",
            },
          },
        },
      ],
      menus: {
        animations: "_animationsMenu",
        easingMode: {
          acceptReporters: true,
          items: Object.keys(l),
        },
        easingDir: {
          acceptReporters: true,
          items: ["in", "out", "in out"],
        },
        animationDataProperty: {
          acceptReporters: false,
          items: ["playing", "paused"],
        },
        offsetMenu: {
          acceptReporters: false,
          items: [
            {
              text: "relative to current state",
              value: "relative",
            },
            {
              text: "snapped to first keyframe",
              value: "snapped",
            },
          ],
        },
        forwardsMenu: {
          acceptReporters: false,
          items: [
            {
              text: "stay",
              value: "stay",
            },
            {
              text: "reset to original state",
              value: "reset",
            },
          ],
        },
      },
    };
  }
  _animationsMenu() {
    const A = Object.keys(this.animations);
    if (A.length <= 0) {
      return [
        {
          text: "",
          value: "",
        },
      ];
    } else {
      return A.map((A) => ({
        text: A,
        value: A,
      }));
    }
  }
  _parseKeyframeOrKeyframes(A) {
    let e;
    try {
      e = JSON.parse(A);
    } catch (A) {
      e = {};
    }
    if (typeof e != "object") {
      return {};
    }
    if (Array.isArray(e)) {
      for (const A of e) {
        if (typeof A != "object") {
          return {};
        }
      }
    }
    return e;
  }
  _tweenValue(A, e, t, n, i) {
    if (!Object.prototype.hasOwnProperty.call(l, t)) {
      return A;
    }
    const r = (0, l[t])(i, n);
    return r * (e - (o = A)) + o;
    var o;
  }
  _progressAnimation(A, e, t, n, i, r) {
    const o = (A, e) => this._tweenValue(A, e, n, i, r);
    const s = o(0, 1);
    A.setXY(o(e.x, t.x), o(e.y, t.y));
    A.setSize(o(e.size, t.size));
    A.setStretch(o(e.stretch[0], t.stretch[0]), o(e.stretch[1], t.stretch[1]));
    A.setTransform([
      o(e.transform[0], t.transform[0]),
      o(e.transform[1], t.transform[1]),
    ]);
    A.setDirection(o(e.direction, t.direction));
    A.setRotationStyle(Math.round(s) === 0 ? e.rotationStyle : t.rotationStyle);
    A.setVisible(Math.round(s) === 0 ? e.visible : t.visible);
    for (const n in e.effects) {
      if (n !== "tintColor" || e.effects.tintColor === t.effects.tintColor) {
        A.setEffect(n, o(e.effects[n], t.effects[n]));
      } else {
        const n = E(e.effects.tintColor - 1);
        const i = E(t.effects.tintColor - 1);
        const r = {
          h: o(n.h, i.h),
          s: o(n.s, i.s),
          v: o(n.v, i.v),
        };
        A.setEffect("tintColor", Q(r.h, r.s, r.v));
      }
    }
    A.setCostume(Math.round(s) === 0 ? e.currentCostume : t.currentCostume);
  }
  createAnimation() {
    const A = prompt(
      "Create animation named:",
      "animation " + (Object.keys(this.animations).length + 1),
    );
    if (A) {
      if (A in this.animations) {
        return alert(`"${A}" is taken!`);
      }
      this.animations[A] = {
        keyframes: [],
      };
      vm.emitWorkspaceUpdate();
      this.serialize();
    }
  }
  deleteAnimation() {
    const A = prompt("Which animation would you like to delete?");
    if (A in this.animations) {
      for (const e of this.runtime.targets) {
        this.stopAnimation(
          {
            ANIM: A,
          },
          {
            target: e,
          },
        );
      }
      delete this.animations[A];
    }
    vm.emitWorkspaceUpdate();
    this.serialize();
  }
  getAnimation(A) {
    const e = a.toString(A.ANIMATION);
    if (e in this.animations) {
      return JSON.stringify(this.animations[e]);
    } else {
      return "{}";
    }
  }
  addKeyframe(A, e) {
    if (A in this.animations) {
      this.animations[A].keyframes.push(e);
    }
  }
  setKeyframe(A, e, t) {
    if (!(A in this.animations)) {
      return;
    }
    const n = this.animations[A].keyframes;
    if (!(t > n.length - 1) && !(t < 0)) {
      n[t] = e;
    }
  }
  addStateKeyframe(A, e) {
    const t = a.toString(A.ANIM);
    const n = c(e.target);
    this.addKeyframe(
      t,
      i(
        i({}, n),
        {},
        {
          easingMode: a.toString(A.EASING),
          easingDir: a.toString(A.DIRECTION),
          keyframeLength: a.toNumber(A.LENGTH),
        },
      ),
    );
  }
  addJSONKeyframe(A) {
    const e = a.toString(A.ANIM);
    const t = this._parseKeyframeOrKeyframes(A.JSON);
    if (Array.isArray(t)) {
      for (const A of t) {
        this.addKeyframe(e, A);
      }
    } else {
      this.addKeyframe(e, t);
    }
  }
  setStateKeyframe(A, e) {
    const t = a.toString(A.ANIM);
    const n = a.toNumber(A.IDX) - 1;
    const r = c(e.target);
    this.setKeyframe(
      t,
      i(
        i({}, r),
        {},
        {
          easingMode: a.toString(A.EASING),
          easingDir: a.toString(A.DIRECTION),
          keyframeLength: a.toNumber(A.LENGTH),
        },
      ),
      n,
    );
  }
  setJSONKeyframe(A) {
    const e = a.toString(A.ANIM);
    const t = a.toNumber(A.IDX) - 1;
    const n = this._parseKeyframeOrKeyframes(A.JSON);
    if (!Array.isArray(n)) {
      this.setKeyframe(e, n, t);
    }
  }
  deleteKeyframe(A) {
    const e = a.toString(A.ANIM);
    const t = a.toNumber(A.IDX);
    if (e in this.animations) {
      this.animations[e].keyframes.splice(t - 1, 1);
    }
  }
  deleteAllKeyframes(A) {
    const e = a.toString(A.ANIM);
    if (e in this.animations) {
      this.animations[e].keyframes = [];
    }
  }
  getKeyframe(A) {
    const e = a.toString(A.ANIM);
    const t = a.toNumber(A.IDX) - 1;
    if (!(e in this.animations)) {
      return "{}";
    }
    const n = this.animations[e].keyframes[t];
    if (n) {
      return JSON.stringify(n);
    } else {
      return "{}";
    }
  }
  getKeyframeCount(A) {
    const e = a.toString(A.ANIM);
    if (!(e in this.animations)) {
      return "{}";
    }
    return this.animations[e].keyframes.length;
  }
  goToKeyframe(A, e) {
    const t = a.toString(A.ANIM);
    const n = a.toNumber(A.IDX) - 1;
    if (!(t in this.animations)) {
      return;
    }
    const i = this.animations[t].keyframes[n];
    if (!i) {
      return;
    }
    const r = e.target;
    const o = c(r);
    const s = this.now();
    const B = this.now() + i.keyframeLength * 1000;
    if (B <= s) {
      g(r, i);
      return;
    }
    let E = false;
    const Q = () => {
      const A = this.now();
      if (A >= B) {
        this.runtime.off("RUNTIME_STEP_START", Q);
        g(r, i);
        E = true;
        return;
      }
      const e = (A - s) / (B - s);
      this._progressAnimation(r, o, i, i.easingMode, i.easingDir, e);
    };
    Q();
    this.runtime.once("PROJECT_STOP_ALL", () => {
      if (!E) {
        this.runtime.off("RUNTIME_STEP_START", Q);
      }
    });
    this.runtime.on("RUNTIME_STEP_START", Q);
  }
  snapToKeyframe(A, e) {
    const t = a.toString(A.ANIM);
    const n = a.toNumber(A.IDX) - 1;
    if (!(t in this.animations)) {
      return;
    }
    const i = this.animations[t].keyframes[n];
    if (i) {
      g(e.target, i);
    }
  }
  playAnimation(A, e) {
    const t = e.target;
    const n = t.id;
    const i = a.toString(A.ANIM);
    const r = A.OFFSET !== "snapped";
    const o = A.FORWARDS !== "reset";
    if (!(i in this.animations)) {
      return;
    }
    const s = this.animations[i];
    const E = s.keyframes[0];
    let Q = this.progressingTargetData[n];
    if (this.progressingTargets.includes(n) && Q && Q[i]) {
      const A = Q[i];
      if (A.paused) {
        A.paused = false;
        return;
      }
      if (!A.forceStop) {
        return;
      }
      this.runtime.emit("ANIMATIONS_FORCE_SPECIFIC_STEP", n, i);
    }
    if (!E) {
      return;
    }
    if (!s.keyframes[1]) {
      if (o && !r) {
        g(t, E);
      }
      return;
    }
    if (!this.progressingTargets.includes(n)) {
      this.progressingTargets.push(n);
    }
    if (!Q) {
      const A = Object.create(null);
      this.progressingTargetData[n] = A;
      Q = this.progressingTargetData[n];
    }
    Q[i] = {};
    const u = Q[i];
    u.forceStop = false;
    u.paused = false;
    u.projectPaused = false;
    const l = B.simple(s);
    l.keyframes[0].keyframeLength = 0.001;
    const h = c(t);
    const w = {
      tintColor: 16777216,
    };
    if (r) {
      let A = E.currentCostume ?? h.currentCostume;
      let e = E.rotationStyle ?? h.rotationStyle;
      let t = (E.effects || w).tintColor ?? w.tintColor;
      let n = false;
      let i = false;
      let r = false;
      for (const o of l.keyframes) {
        o.x -= E.x;
        o.y -= E.y;
        o.size /= E.size / 100;
        o.stretch = [
          o.stretch[0] / (E.stretch[0] / 100),
          o.stretch[1] / (E.stretch[1] / 100),
        ];
        o.transform = [
          o.transform[0] - E.transform[0],
          o.transform[1] - E.transform[1],
        ];
        o.direction -= E.direction - 90;
        o.x += h.x;
        o.y += h.y;
        o.size *= h.size / 100;
        o.stretch = [
          o.stretch[0] * (h.stretch[0] / 100),
          o.stretch[1] * (h.stretch[1] / 100),
        ];
        o.transform = [
          o.transform[0] + h.transform[0],
          o.transform[1] + h.transform[1],
        ];
        o.direction += h.direction - 90;
        n ||= A !== o.currentCostume;
        i ||= e !== o.rotationStyle;
        r ||= t !== (o.effects || w).tintColor;
        if (!n) {
          o.currentCostume = h.currentCostume;
        }
        if (!i) {
          o.rotationStyle = h.rotationStyle;
        }
        if (!r) {
          o.effects ||= {};
          o.effects.tintColor = h.effects.tintColor;
        }
        for (const A in o.effects) {
          if (A === "tintColor") {
            continue;
          }
          const e = o.effects[A];
          const t = h.effects[A];
          switch (A) {
            case "ghost":
              const n = (1 - e / 100) * (1 - t / 100);
              o.effects[A] = (1 - n) * 100;
              break;
            default:
              o.effects[A] += h.effects[A];
          }
        }
      }
    }
    if (!r) {
      g(t, E);
    }
    const d = () => {
      u.forceStop = true;
      this.runtime.emit("ANIMATIONS_FORCE_SPECIFIC_STEP", n, i);
    };
    const p = (A, e) => {
      if (A === n && e === i) {
        b();
      }
    };
    const m = (A) => {
      if (o) {
        if (!A) {
          const A = l.keyframes[l.keyframes.length - 1];
          g(t, A);
        }
      } else {
        g(t, h);
      }
      this.runtime.off("RUNTIME_STEP_START", b);
      this.runtime.off("ANIMATIONS_FORCE_STEP", b);
      this.runtime.off("ANIMATIONS_FORCE_SPECIFIC_STEP", p);
      this.runtime.off("PROJECT_STOP_ALL", d);
      const e = this.progressingTargetData[n];
      if (e) {
        if (e[i]) {
          delete e[i];
        }
        if (
          Object.keys(e).length <= 0 &&
          (delete this.progressingTargetData[n],
          this.progressingTargets.includes(n))
        ) {
          const A = this.progressingTargets.indexOf(n);
          this.progressingTargets.splice(A, 1);
        }
      }
    };
    let f = this.now();
    let F = 0;
    let D = [];
    let Y = [];
    let N = 0;
    for (const A of l.keyframes) {
      F += A.keyframeLength * 1000;
      D.push(f + N);
      Y.push(f + A.keyframeLength * 1000 + N);
      N += A.keyframeLength * 1000;
    }
    let y = 0;
    let U = c(t);
    const T = l.keyframes.length - 1;
    let x = this.now() + F;
    let R = false;
    let G = 0;
    const b = () => {
      const A = this.now();
      if (u.forceStop) {
        m(true);
        return;
      }
      if (u.paused || u.projectPaused) {
        R = true;
        if (G === 0) {
          G = this.now();
        }
      }
      if (R) {
        if (!u.paused && !u.projectPaused) {
          R = false;
          const A = this.now() - G;
          f += A;
          x += A;
          D = D.map((e) => e + A);
          Y = Y.map((e) => e + A);
          G = 0;
        }
        if (R) {
          return;
        }
      }
      if (A >= x) {
        m();
        return;
      }
      const e = l.keyframes[y];
      const n = D[y];
      const i = (A - n) / (Y[y] - n);
      if (i > 1) {
        if (y + 1 > T) {
          return m();
        } else {
          g(t, e);
          U = c(t);
          y += 1;
          return;
        }
      }
      this._progressAnimation(t, U, e, e.easingMode, e.easingDir, i);
    };
    b();
    this.runtime.once("PROJECT_STOP_ALL", d);
    this.runtime.on("RUNTIME_STEP_START", b);
    this.runtime.on("ANIMATIONS_FORCE_STEP", b);
    this.runtime.on("ANIMATIONS_FORCE_SPECIFIC_STEP", p);
  }
  pauseAnimation(A, e) {
    const t = e.target.id;
    if (!this.progressingTargets.includes(t)) {
      return;
    }
    const n = a.toString(A.ANIM);
    if (!(n in this.animations)) {
      return;
    }
    const i = this.progressingTargetData[t];
    if (i && n in i) {
      i[n].paused = true;
    }
  }
  unpauseAnimation(A, e) {
    const t = e.target.id;
    if (!this.progressingTargets.includes(t)) {
      return;
    }
    const n = a.toString(A.ANIM);
    if (!(n in this.animations)) {
      return;
    }
    const i = this.progressingTargetData[t];
    if (i && n in i) {
      i[n].paused = false;
    }
  }
  stopAnimation(A, e) {
    const t = e.target.id;
    if (!this.progressingTargets.includes(t)) {
      return;
    }
    const n = a.toString(A.ANIM);
    if (!(n in this.animations)) {
      return;
    }
    const i = this.progressingTargetData[t];
    if (i && n in i) {
      i[n].forceStop = true;
      this.runtime.emit("ANIMATIONS_FORCE_SPECIFIC_STEP", t, n);
    }
  }
  isPausedAnimation(A, e) {
    const t = e.target.id;
    if (!this.progressingTargets.includes(t)) {
      return false;
    }
    const n = a.toString(A.ANIM);
    if (!(n in this.animations)) {
      return false;
    }
    const i = this.progressingTargetData[t];
    if (i) {
      return n in i && i[n].paused;
    } else {
      return undefined;
    }
  }
  isPropertyAnimation(A, e) {
    const t = e.target.id;
    if (!this.progressingTargets.includes(t)) {
      return false;
    }
    const n = a.toString(A.ANIM);
    const i = a.toString(A.ANIMPROP);
    if (!(n in this.animations)) {
      return false;
    }
    const r = this.progressingTargetData[t];
    return !!r && n in r && (i !== "paused" || r[n].paused);
  }
};
