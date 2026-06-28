const n = require("./4.js");
const i = require("./1.js");
const r = require("./3.js");
const o = require("./2.js");
const s = (A, e, t) => A * (t - e) + e;
const a = (A, e) => {
  switch (e) {
    case "in":
      return 1 - a(1 - A, "out");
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
        return (1 - a(1 - A * 2, "out")) / 2;
      } else {
        return (1 + a(A * 2 - 1, "out")) / 2;
      }
    default:
      return 0;
  }
};
const B = {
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
    const t = 1.70158;
    const n = t * 1.525;
    switch (e) {
      case "in":
        return A * 2.70158 * A * A - t * A * A;
      case "out":
        return 1 + Math.pow(A - 1, 3) * 2.70158 + t * Math.pow(A - 1, 2);
      case "in out":
        if (A < 0.5) {
          return (Math.pow(A * 2, 2) * (A * 7.189819 - n)) / 2;
        } else {
          return (Math.pow(A * 2 - 2, 2) * ((n + 1) * (A * 2 - 2) + n) + 2) / 2;
        }
      default:
        return 0;
    }
  },
  elastic: (A, e) => {
    const t = (Math.PI * 2) / 3;
    const n = (Math.PI * 2) / 4.5;
    switch (e) {
      case "in":
        if (A === 0) {
          return 0;
        } else if (A === 1) {
          return 1;
        } else {
          return -Math.pow(2, A * 10 - 10) * Math.sin((A * 10 - 10.75) * t);
        }
      case "out":
        if (A === 0) {
          return 0;
        } else if (A === 1) {
          return 1;
        } else {
          return Math.pow(2, A * -10) * Math.sin((A * 10 - 0.75) * t) + 1;
        }
      case "in out":
        if (A === 0) {
          return 0;
        } else if (A === 1) {
          return 1;
        } else if (A < 0.5) {
          return (
            (-Math.pow(2, A * 20 - 10) * Math.sin((A * 20 - 11.125) * n)) / 2
          );
        } else {
          return (
            (Math.pow(2, A * -20 + 10) * Math.sin((A * 20 - 11.125) * n)) / 2 +
            1
          );
        }
      default:
        return 0;
    }
  },
  bounce: a,
};
module.exports = class {
  constructor(A) {
    this.runtime = A;
  }
  getInfo() {
    return {
      id: "jgTween",
      name: "Tweening",
      blocks: [
        {
          opcode: "tweenValue",
          text: n({
            id: "jgTween.blocks.tweenValue",
            default: "[MODE] ease [DIRECTION] [START] to [END] by [AMOUNT]%",
            description:
              "Block for easing a value with a certain mode and direction by a certain amount.",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            MODE: {
              type: r.STRING,
              menu: "modes",
            },
            DIRECTION: {
              type: r.STRING,
              menu: "direction",
            },
            START: {
              type: r.NUMBER,
              defaultValue: 0,
            },
            END: {
              type: r.NUMBER,
              defaultValue: 100,
            },
            AMOUNT: {
              type: r.NUMBER,
              defaultValue: 50,
            },
          },
        },
        {
          opcode: "tweenVariable",
          text: "tween variable [VAR] to [VALUE] over [SEC] seconds using [MODE] ease [DIRECTION]",
          blockType: i.COMMAND,
          arguments: {
            VAR: {
              type: r.STRING,
              menu: "vars",
            },
            VALUE: {
              type: r.NUMBER,
              defaultValue: 100,
            },
            SEC: {
              type: r.NUMBER,
              defaultValue: 1,
            },
            MODE: {
              type: r.STRING,
              menu: "modes",
            },
            DIRECTION: {
              type: r.STRING,
              menu: "direction",
            },
          },
        },
        {
          opcode: "tweenXY",
          text: "tween to x: [X] y: [Y] over [SEC] seconds using [MODE] ease [DIRECTION]",
          blockType: i.COMMAND,
          arguments: {
            PROPERTY: {
              type: r.STRING,
              menu: "properties",
            },
            X: {
              type: r.NUMBER,
              defaultValue: 100,
            },
            Y: {
              type: r.NUMBER,
              defaultValue: 100,
            },
            SEC: {
              type: r.NUMBER,
              defaultValue: 1,
            },
            MODE: {
              type: r.STRING,
              menu: "modes",
            },
            DIRECTION: {
              type: r.STRING,
              menu: "direction",
            },
          },
        },
        {
          opcode: "tweenProperty",
          text: "tween [PROPERTY] to [VALUE] over [SEC] seconds using [MODE] ease [DIRECTION]",
          blockType: i.COMMAND,
          arguments: {
            PROPERTY: {
              type: r.STRING,
              menu: "properties",
            },
            VALUE: {
              type: r.NUMBER,
              defaultValue: 100,
            },
            SEC: {
              type: r.NUMBER,
              defaultValue: 1,
            },
            MODE: {
              type: r.STRING,
              menu: "modes",
            },
            DIRECTION: {
              type: r.STRING,
              menu: "direction",
            },
          },
        },
        "---",
        {
          opcode: "tweenVariableCancel",
          text: "cancel tween for variable [VAR]",
          blockType: i.COMMAND,
          arguments: {
            VAR: {
              type: r.STRING,
              menu: "vars",
            },
          },
        },
        {
          opcode: "tweenPropertyCancel",
          text: "cancel tween for [PROPERTY]",
          blockType: i.COMMAND,
          arguments: {
            PROPERTY: {
              type: r.STRING,
              menu: "properties",
            },
          },
        },
        "---",
        {
          opcode: "tweenC",
          blockType: i.LOOP,
          text: "[MODE] ease [DIRECTION] [CHANGE] [START] to [END] in [SEC] secs",
          arguments: {
            MODE: {
              type: r.STRING,
              menu: "modes",
            },
            DIRECTION: {
              type: r.STRING,
              menu: "direction",
            },
            CHANGE: {
              type: r.STRING,
              fillIn: "tweenVal",
            },
            START: {
              type: r.NUMBER,
              defaultValue: 0,
            },
            END: {
              type: r.NUMBER,
              defaultValue: 100,
            },
            SEC: {
              type: r.NUMBER,
              defaultValue: 1,
            },
          },
        },
        {
          opcode: "tweenVal",
          blockType: i.REPORTER,
          text: "tween value",
          canDragDuplicate: true,
          hideFromPalette: true,
        },
      ],
      menus: {
        modes: {
          acceptReporters: true,
          items: Object.keys(B),
        },
        direction: {
          acceptReporters: true,
          items: ["in", "out", "in out"],
        },
        vars: {
          acceptReporters: false,
          items: "getVariables",
        },
        properties: {
          acceptReporters: true,
          items: ["x position", "y position", "direction", "size"],
        },
      },
    };
  }
  getVariables() {
    const A =
      typeof Blockly == "undefined"
        ? []
        : Blockly.getMainWorkspace()
            .getVariableMap()
            .getVariablesOfType("")
            .map((A) => ({
              text: A.name,
              value: A.getId(),
            }));
    if (A.length > 0) {
      return A;
    } else {
      return [
        {
          text: "",
          value: "",
        },
      ];
    }
  }
  tweenValue(A) {
    const e = o.toString(A.MODE);
    const t = o.toString(A.DIRECTION);
    const n = o.toNumber(A.START);
    const i = o.toNumber(A.END);
    const r = o.toNumber(A.AMOUNT) / 100;
    if (!Object.prototype.hasOwnProperty.call(B, e)) {
      return n;
    }
    const a = (0, B[e])(r, t);
    return s(a, n, i);
  }
  _tweenValue(A, e, t, n, i, r) {
    const a = e.stackFrame[t];
    if (!a) {
      e.yield();
      if (e.stackTimerNeedsInit()) {
        const t = Math.max(0, o.toNumber(A.SEC) * 1000);
        e.startStackTimer(t);
      }
      const s = o.toString(A.MODE);
      const a = o.toString(A.DIRECTION);
      const c = i;
      const g = o.toNumber(A[n]);
      let E;
      E = Object.prototype.hasOwnProperty.call(B, s) ? B[s] : B.linear;
      e.stackFrame[t] = {
        easingFunction: E,
        easeDirection: a,
        start: c,
        end: g,
        propertyName: r,
      };
      return c;
    }
    if (e.stackTimerFinished()) {
      return e.stackFrame[t].end;
    }
    e.yield();
    const c = e.stackFrame.timer.timeElapsed() / e.stackFrame.duration;
    const g = a.easingFunction(c, a.easeDirection);
    return s(g, a.start, a.end);
  }
  tweenVariable(A, e) {
    const t = e.target.lookupVariableById(A.VAR);
    if (e.stackFrame[""] && e.stackFrame[""].cancelled) {
      return;
    }
    const n = this._tweenValue(A, e, "", "VALUE", t.value, A.VAR);
    if (t && t.type === "") {
      t.value = n;
    }
  }
  tweenXY(A, e) {
    const t = e.stackFrame.x || {};
    const n = e.stackFrame.y || {};
    const i = t.cancelled
      ? e.target.x
      : this._tweenValue(A, e, "x", "X", e.target.x, "x position");
    const r = n.cancelled
      ? e.target.y
      : this._tweenValue(A, e, "y", "Y", e.target.y, "y position");
    e.target.setXY(i, r);
  }
  tweenProperty(A, e) {
    let t = 0;
    if (A.PROPERTY === "x position") {
      t = e.target.x;
    } else if (A.PROPERTY === "y position") {
      t = e.target.y;
    } else if (A.PROPERTY === "direction") {
      t = e.target.direction;
    } else if (A.PROPERTY === "size") {
      t = e.target.size;
    }
    if (e.stackFrame[""] && e.stackFrame[""].cancelled) {
      return;
    }
    const n = this._tweenValue(A, e, "", "VALUE", t, A.PROPERTY);
    if (A.PROPERTY === "x position") {
      e.target.setXY(n, e.target.y);
    } else if (A.PROPERTY === "y position") {
      e.target.setXY(e.target.x, n);
    } else if (A.PROPERTY === "direction") {
      e.target.setDirection(n);
    } else if (A.PROPERTY === "size") {
      e.target.setSize(n);
    }
  }
  tweenVariableCancel(A, e) {
    const t = A.VAR;
    this.tweenPropertyCancel(
      {
        PROPERTY: t,
      },
      e,
    );
  }
  tweenPropertyCancel(A, e) {
    const t = A.PROPERTY;
    const n = e.target.id;
    for (let A = 0; A < this.runtime.threads.length; A++) {
      const e = this.runtime.threads[A];
      if (!e.target) {
        continue;
      }
      if (e.target.id !== n) {
        continue;
      }
      if (!e.compatibilityStackFrame) {
        continue;
      }
      const i =
        e.compatibilityStackFrame[""] ||
        (t === "x position" ? e.compatibilityStackFrame.x : null) ||
        (t === "y position" ? e.compatibilityStackFrame.y : null);
      if (i) {
        if (i.propertyName === t) {
          i.cancelled = true;
        }
      }
    }
  }
  tweenC(A, e) {
    const t = "loopedVal";
    const n = e.stackFrame[t];
    if (n) {
      if (e.stackTimerFinished()) {
        e.thread.stackFrames[0].tweenValue = e.stackFrame[t].end;
        if (e.stackFrame[t].canContinue !== "stop") {
          e.stackFrame[t].canContinue = "stop";
          e.startBranch(1, true);
        }
      } else {
        const A = e.stackFrame.timer.timeElapsed() / e.stackFrame.duration;
        const i = n.easingFunction(A, n.easeDirection);
        e.thread.stackFrames[0].tweenValue = s(i, n.start, n.end);
        if (e.stackFrame[t].canContinue !== "stop") {
          e.startBranch(1, true);
        }
      }
    } else {
      if (e.stackTimerNeedsInit()) {
        const t = Math.max(0, o.toNumber(A.SEC) * 1000);
        e.startStackTimer(t);
      }
      const n = o.toString(A.MODE);
      const i = o.toString(A.DIRECTION);
      const r = o.toNumber(A.START);
      const s = o.toNumber(A.END);
      let a;
      if (e.thread.tweenValue === undefined) {
        e.thread.stackFrames[0].tweenValue = r;
      }
      a = Object.prototype.hasOwnProperty.call(B, n) ? B[n] : B.linear;
      e.stackFrame[t] = {
        easingFunction: a,
        easeDirection: i,
        start: r,
        end: s,
      };
      e.startBranch(1, true);
    }
  }
  tweenVal(A, e) {
    return e.thread.stackFrames[0].tweenValue ?? "";
  }
};
