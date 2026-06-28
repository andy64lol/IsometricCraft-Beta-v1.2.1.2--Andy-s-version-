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
const r = require("./1.js");
const o = require("./3.js");
require("./2.js");
const s = require("./6.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
    A.setRuntimeOptions({
      fencing: false,
    });
    A.ioDevices.mouse.bindToCamera(0);
  }
  getCamera(A) {
    return this.runtime.getCamera(this.getActiveCamera(A));
  }
  updateCamera(A, e) {
    this.runtime.updateCamera(this.getActiveCamera(A), e);
  }
  getActiveCamera(A) {
    let e = A._customState.CAMERA_INFO;
    if (!e) {
      e = A.cameraBound || "default";
      A.setCustomState("CAMERA_INFO", e);
    }
    return e;
  }
  setActiveCamera(A, e) {
    A.setCustomState("CAMERA_INFO", e);
  }
  getInfo() {
    return {
      id: "pmCamera",
      name: "Camera",
      color1: "#0586FF",
      blocks: [
        {
          opcode: "moveSteps",
          blockType: r.COMMAND,
          text: "move camera [STEPS] steps",
          arguments: {
            STEPS: {
              type: o.NUMBER,
              defaultValue: "10",
            },
          },
        },
        {
          opcode: "turnRight",
          blockType: r.COMMAND,
          text: "turn camera [DIRECTION] [DEGREES] degrees",
          arguments: {
            DIRECTION: {
              type: o.IMAGE,
              dataURI: `static/blocks-media/rotate-right.svg`,
            },
            DEGREES: {
              type: o.NUMBER,
              defaultValue: "15",
            },
          },
        },
        {
          opcode: "turnLeft",
          blockType: r.COMMAND,
          text: "turn camera [DIRECTION] [DEGREES] degrees",
          arguments: {
            DIRECTION: {
              type: o.IMAGE,
              dataURI: `static/blocks-media/rotate-left.svg`,
            },
            DEGREES: {
              type: o.NUMBER,
              defaultValue: "15",
            },
          },
        },
        {
          opcode: "bindTarget",
          blockType: r.COMMAND,
          text: "bind [TARGET] to camera [SCREEN]",
          arguments: {
            TARGET: {
              type: o.STRING,
              menu: "BINDABLE_TARGETS",
            },
            SCREEN: {
              type: o.STRING,
              defaultValue: "default",
            },
          },
        },
        {
          opcode: "unbindTarget",
          blockType: r.COMMAND,
          text: "unbind [TARGET] from the camera",
          arguments: {
            TARGET: {
              type: o.STRING,
              menu: "BINDABLE_TARGETS",
            },
          },
        },
        {
          opcode: "setCurrentCamera",
          blockType: r.COMMAND,
          text: "set current camera to [SCREEN]",
          arguments: {
            SCREEN: {
              type: o.STRING,
              defaultValue: "default",
            },
          },
        },
        {
          opcode: "setRenderImediat",
          blockType: r.COMMAND,
          text: "set render mode to [RENDER_MODE]",
          arguments: {
            RENDER_MODE: {
              type: o.STRING,
              menu: "RENDER_MODES",
            },
          },
        },
        {
          opcode: "manualRender",
          blockType: r.COMMAND,
          text: "render camera",
        },
        "---",
        {
          opcode: "gotoXY",
          blockType: r.COMMAND,
          text: "set camera x: [X] y: [Y]",
          arguments: {
            X: {
              type: o.NUMBER,
              defaultValue: "0",
            },
            Y: {
              type: o.NUMBER,
              defaultValue: "0",
            },
          },
        },
        {
          opcode: "setSize",
          blockType: r.COMMAND,
          text: "set camera zoom to [ZOOM]%",
          arguments: {
            ZOOM: {
              type: o.NUMBER,
              defaultValue: "100",
            },
          },
        },
        {
          opcode: "changeSize",
          blockType: r.COMMAND,
          text: "change camera zoom by [ZOOM]%",
          arguments: {
            ZOOM: {
              type: o.NUMBER,
              defaultValue: "10",
            },
          },
        },
        "---",
        {
          opcode: "pointTowards",
          blockType: r.COMMAND,
          text: "point camera in direction [DIRECTION]",
          arguments: {
            DIRECTION: {
              type: o.ANGLE,
              defaultValue: "90",
            },
          },
        },
        {
          opcode: "pointTowardsPoint",
          blockType: r.COMMAND,
          text: "point camera towards x: [X] y: [Y]",
          arguments: {
            X: {
              type: o.NUMBER,
              defaultValue: "0",
            },
            Y: {
              type: o.NUMBER,
              defaultValue: "0",
            },
          },
        },
        "---",
        {
          opcode: "changeXpos",
          blockType: r.COMMAND,
          text: "change camera x by [X]",
          arguments: {
            X: {
              type: o.NUMBER,
              defaultValue: "10",
            },
          },
        },
        {
          opcode: "setXpos",
          blockType: r.COMMAND,
          text: "set camera x to [X]",
          arguments: {
            X: {
              type: o.NUMBER,
              defaultValue: "0",
            },
          },
        },
        {
          opcode: "changeYpos",
          blockType: r.COMMAND,
          text: "change camera y by [Y]",
          arguments: {
            Y: {
              type: o.NUMBER,
              defaultValue: "10",
            },
          },
        },
        {
          opcode: "setYpos",
          blockType: r.COMMAND,
          text: "set camera y to [Y]",
          arguments: {
            Y: {
              type: o.NUMBER,
              defaultValue: "0",
            },
          },
        },
        "---",
        {
          opcode: "xPosition",
          blockType: r.REPORTER,
          text: "camera x",
        },
        {
          opcode: "yPosition",
          blockType: r.REPORTER,
          text: "camera y",
        },
        {
          opcode: "direction",
          blockType: r.REPORTER,
          text: "camera direction",
        },
        {
          opcode: "getSize",
          blockType: r.REPORTER,
          text: "camera zoom",
        },
        {
          opcode: "getCurrentCamera",
          blockType: r.REPORTER,
          text: "current camera",
        },
      ],
      menus: {
        BINDABLE_TARGETS: {
          items: "getBindableTargets",
          acceptReports: true,
        },
        RENDER_MODES: {
          items: ["immediate", "manual"],
        },
      },
    };
  }
  getBindableTargets() {
    const A = this.runtime.targets
      .filter(
        (A) =>
          !A.isStage && A.isOriginal && A.id !== this.runtime.vm.editingTarget,
      )
      .map((A) => A.getName());
    return [].concat(
      [
        {
          text: "this sprite",
          value: "__MYSELF__",
        },
        {
          text: "mouse-pointer",
          value: "__MOUSEPOINTER__",
        },
        {
          text: "backdrop",
          value: "__STAGE__",
        },
        {
          text: "all sprites",
          value: "__ALL__",
        },
      ],
      A,
    );
  }
  moveSteps(A, e) {
    let t = A.STEPS;
    const i = this.getCamera(e.target);
    const r = n(i.pos, 2);
    const o = r[0];
    const a = r[1];
    const B = i.dir;
    const c = s.degToRad(B);
    const g = t * Math.cos(c);
    const E = t * Math.sin(c);
    this.updateCamera(e.target, {
      pos: [o + g, a + E],
    });
  }
  turnRight(A, e) {
    let t = A.DEGREES;
    const n = this.getCamera(e.target).dir;
    this.updateCamera(e.target, {
      dir: n - t,
    });
  }
  turnLeft(A, e) {
    let t = A.DEGREES;
    const n = this.getCamera(e.target).dir;
    this.updateCamera(e.target, {
      dir: n + t,
    });
  }
  bindTarget(A, e) {
    let t = A.TARGET;
    let n = A.SCREEN;
    if (!n) {
      throw new Error("target screen MUST not be blank");
    }
    switch (t) {
      case "__MYSELF__":
        const A = e.target;
        A.bindToCamera(n);
        this.setActiveCamera(A, n);
        break;
      case "__MOUSEPOINTER__":
        e.ioQuery("mouse", "bindToCamera", [n]);
        break;
      case "__STAGE__":
        this.runtime.getTargetForStage().bindToCamera(n);
        break;
      case "__ALL__":
        for (const A of this.runtime.targets) {
          A.bindToCamera(n);
        }
        break;
      default:
        const i = this.runtime.getSpriteTargetByName(t);
        if (!i) {
          throw `unkown target ${t}`;
        }
        i.bindToCamera(n);
    }
  }
  unbindTarget(A, e) {
    let t = A.TARGET;
    switch (t) {
      case "__MYSELF__":
        e.target.removeCameraBinding();
        break;
      case "__MOUSEPOINTER__":
        e.ioQuery("mouse", "removeCameraBinding");
        break;
      case "__STAGE__":
        this.runtime.getTargetForStage().removeCameraBinding();
        break;
      case "__ALL__":
        for (const A of this.runtime.targets) {
          A.removeCameraBinding();
        }
        break;
      default: {
        const A = this.runtime.getSpriteTargetByName(t);
        if (!A) {
          throw `unkown target ${t}`;
        }
        A.removeCameraBinding();
        break;
      }
    }
  }
  setCurrentCamera(A, e) {
    let t = A.SCREEN;
    if (!t) {
      throw new Error("target screen MUST not be blank");
    }
    this.setActiveCamera(e.target, t);
  }
  setRenderImediat(A, e) {
    switch (A.RENDER_MODE) {
      case "immediate":
        this.updateCamera(e.target, {
          silent: false,
        });
        break;
      case "manual":
        this.updateCamera(e.target, {
          silent: true,
        });
    }
  }
  manualRender(A, e) {
    this.runtime.emitCameraChanged(this.getActiveCamera(e.target));
  }
  gotoXY(A, e) {
    let t = A.X;
    let n = A.Y;
    this.updateCamera(e.target, {
      pos: [t, n],
    });
  }
  setSize(A, e) {
    let t = A.ZOOM;
    this.updateCamera(e.target, {
      scale: t / 100,
    });
  }
  changeSize(A, e) {
    let t = A.ZOOM;
    const n = this.getCamera(e.target).scale;
    this.updateCamera(e.target, {
      scale: t / 100 + n,
    });
  }
  pointTowards(A, e) {
    let t = A.DIRECTION;
    this.updateCamera(e.target, {
      dir: t - 90,
    });
  }
  pointTowardsPoint(A, e) {
    let t = A.X;
    let i = A.Y;
    const r = n(this.getCamera(e.target).pos, 2);
    const o = r[0];
    const a = r[1];
    this.updateCamera(e.target, {
      dir: s.radToDeg(Math.atan2(t - o, i - a)),
    });
  }
  changeXpos(A, e) {
    let t = A.X;
    const i = n(this.getCamera(e.target).pos, 2);
    const r = i[0];
    const o = i[1];
    this.updateCamera(e.target, {
      pos: [t + r, o],
    });
  }
  setXpos(A, e) {
    let t = A.X;
    const i = n(this.getCamera(e.target).pos, 2);
    i[0];
    const r = i[1];
    this.updateCamera(e.target, {
      pos: [t, r],
    });
  }
  changeYpos(A, e) {
    let t = A.Y;
    const i = n(this.getCamera(e.target).pos, 2);
    const r = i[0];
    const o = i[1];
    this.updateCamera(e.target, {
      pos: [r, t + o],
    });
  }
  setYpos(A, e) {
    let t = A.Y;
    const i = n(this.getCamera(e.target).pos, 2);
    const r = i[0];
    i[1];
    this.updateCamera(e.target, {
      pos: [r, t],
    });
  }
  xPosition(A, e) {
    return this.getCamera(e.target).pos[0];
  }
  yPosition(A, e) {
    return this.getCamera(e.target).pos[1];
  }
  direction(A, e) {
    return this.getCamera(e.target).dir + 90;
  }
  getSize(A, e) {
    return this.getCamera(e.target).scale * 100;
  }
  getCurrentCamera(A, e) {
    return this.getActiveCamera(e.target);
  }
};
