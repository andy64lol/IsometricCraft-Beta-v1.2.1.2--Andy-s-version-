const n = require("./1.js");
const i = require("./3.js");
const r = require("./2.js");
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.open = false;
    this.session = null;
    this.view = null;
    this.localSpace = null;
    this.splitState = false;
  }
  getInfo() {
    return {
      id: "jgVr",
      name: "Virtual Reality",
      color1: "#3888cf",
      color2: "#2f72ad",
      blocks: [
        {
          opcode: "isSupported",
          text: "is vr supported?",
          blockType: n.BOOLEAN,
          disableMonitor: true,
        },
        {
          opcode: "createSession",
          text: "create vr session",
          blockType: n.COMMAND,
        },
        {
          opcode: "closeSession",
          text: "close vr session",
          blockType: n.COMMAND,
        },
        {
          opcode: "isOpened",
          text: "is vr open?",
          blockType: n.BOOLEAN,
          disableMonitor: true,
        },
        "---",
        {
          opcode: "enableDisableSplitting",
          text: "turn auto-splitting [ONOFF]",
          blockType: n.COMMAND,
          arguments: {
            ONOFF: {
              type: i.STRING,
              menu: "onoff",
            },
          },
        },
        {
          opcode: "splittingOffset",
          text: "set auto-split offset to [PX] pixels",
          blockType: n.COMMAND,
          arguments: {
            PX: {
              type: i.NUMBER,
              defaultValue: 40,
            },
          },
        },
        {
          opcode: "placement169",
          text: "[SIDE] x placement",
          blockType: n.REPORTER,
          disableMonitor: true,
          arguments: {
            SIDE: {
              type: i.STRING,
              menu: "side",
            },
          },
        },
        "---",
        {
          opcode: "headsetPosition",
          text: "headset position [VECTOR3]",
          blockType: n.REPORTER,
          disableMonitor: true,
          arguments: {
            VECTOR3: {
              type: i.STRING,
              menu: "vector3",
            },
          },
        },
        {
          opcode: "headsetRotation",
          text: "headset rotation [VECTOR3]",
          blockType: n.REPORTER,
          disableMonitor: true,
          arguments: {
            VECTOR3: {
              type: i.STRING,
              menu: "vector3",
            },
          },
        },
        "---",
        {
          opcode: "controllerPosition",
          text: "controller #[COUNT] position [VECTOR3]",
          blockType: n.REPORTER,
          disableMonitor: true,
          arguments: {
            COUNT: {
              type: i.NUMBER,
              menu: "count",
            },
            VECTOR3: {
              type: i.STRING,
              menu: "vector3",
            },
          },
        },
        {
          opcode: "controllerRotation",
          text: "controller #[COUNT] rotation [VECTOR3]",
          blockType: n.REPORTER,
          disableMonitor: true,
          arguments: {
            COUNT: {
              type: i.NUMBER,
              menu: "count",
            },
            VECTOR3: {
              type: i.STRING,
              menu: "vector3",
            },
          },
        },
      ],
      menus: {
        vector3: {
          acceptReporters: true,
          items: ["x", "y", "z"].map((A) => ({
            text: A,
            value: A,
          })),
        },
        count: {
          acceptReporters: true,
          items: ["1", "2"].map((A) => ({
            text: A,
            value: A,
          })),
        },
        side: {
          acceptReporters: false,
          items: ["left", "right"].map((A) => ({
            text: A,
            value: A,
          })),
        },
        onoff: {
          acceptReporters: false,
          items: ["on", "off"].map((A) => ({
            text: A,
            value: A,
          })),
        },
      },
    };
  }
  _isVector3Menu(A) {
    const e = r.toString(A).toLowerCase().trim();
    return ["x", "y", "z"].includes(e);
  }
  _onOffBoolean(A) {
    return r.toString(A).toLowerCase().trim() === "on";
  }
  _getCanvas() {
    if (this.runtime && this.runtime.renderer) {
      return this.runtime.renderer.canvas;
    }
  }
  _getContext() {
    if (this.runtime && this.runtime.renderer) {
      return this.runtime.renderer.gl;
    }
  }
  _getRenderer() {
    if (this.runtime) {
      return this.runtime.renderer;
    }
  }
  _disposeImmersive() {
    this.session = null;
    const A = this._getContext();
    if (!A) {
      return;
    }
    A.bindFramebuffer(A.FRAMEBUFFER, null);
    const e = this._getRenderer();
    if (e) {
      e.xrEnabled = false;
      e.xrSplitting = false;
      e.xrLayer = null;
    }
  }
  async _createImmersive() {
    if (!("xr" in navigator)) {
      return false;
    }
    const A = this._getContext();
    if (!A) {
      return;
    }
    const e = this._getRenderer();
    if (!e) {
      return;
    }
    await A.makeXRCompatible();
    const t = await navigator.xr.requestSession("immersive-vr");
    this.session = t;
    this.open = true;
    e.xrEnabled = true;
    e.xrSplitting = this.splitState;
    t.addEventListener("end", () => {
      this.open = false;
      this._disposeImmersive();
    });
    const n = new XRWebGLLayer(t, A, {
      alpha: true,
      stencil: true,
      antialias: false,
    });
    t.updateRenderState({
      baseLayer: n,
    });
    e.xrLayer = n;
    e._xrSession = t;
    const i = (A, n) => {
      if (!this.open) {
        return;
      }
      const r = n.getViewerPose(this.localSpace).transform;
      this.view = {
        position: [r.position.x, r.position.y, r.position.z],
        quaternion: [
          r.orientation.w,
          r.orientation.y,
          r.orientation.x,
          r.orientation.z,
        ],
      };
      e.dirty = true;
      e.draw();
      t.requestAnimationFrame(i);
    };
    t.requestAnimationFrame(i);
    t.requestReferenceSpace("local").then((A) => {
      this.localSpace = A;
    });
    return t;
  }
  isSupported() {
    return "xr" in navigator && navigator.xr.isSessionSupported("immersive-vr");
  }
  isOpened() {
    return this.open;
  }
  createSession() {
    if (!this.open && !this.session) {
      return this._createImmersive();
    }
  }
  closeSession() {
    this.open = false;
    if (this.session) {
      return this.session.end();
    }
  }
  enableDisableSplitting(A) {
    const e = this._getRenderer();
    if (!e) {
      return;
    }
    const t = this._onOffBoolean(A.ONOFF);
    this.splitState = t;
    if (e.xrEnabled) {
      e.xrSplitting = this.splitState;
    }
  }
  splittingOffset(A) {
    const e = this._getRenderer();
    if (!e) {
      return;
    }
    const t = r.toNumber(A.PX);
    e.xrSplitOffset = 0 - t;
  }
  headsetPosition(A) {
    if (!this.open) {
      return 0;
    }
    if (!this.session) {
      return 0;
    }
    if (!this.view) {
      return 0;
    }
    const e = r.toString(A.VECTOR3).toLowerCase().trim();
    if (!this._isVector3Menu(e)) {
      return 0;
    }
    const t = ["x", "y", "z"].indexOf(e);
    return this.view.position[t] * 100;
  }
  headsetRotation(A) {
    if (!this.open) {
      return 0;
    }
    if (!this.session) {
      return 0;
    }
    if (!this.view) {
      return 0;
    }
    const e = r.toString(A.VECTOR3).toLowerCase().trim();
    if (!this._isVector3Menu(e)) {
      return 0;
    }
    const t = ["x", "y", "z"].indexOf(e);
    const n = (function (A) {
      const e = A[0];
      const t = A[1];
      const n = A[2];
      const i = A[3];
      return [
        Math.atan2((e * t + n * i) * 2, 1 - (t * t + n * n) * 2),
        Math.asin((e * n - i * t) * 2),
        Math.atan2((e * i + t * n) * 2, 1 - (n * n + i * i) * 2),
      ];
    })(this.view.quaternion);
    return n[t] * (180 / Math.PI);
  }
  placement169(A) {
    const e = r.toString(A.SIDE).toLowerCase().trim();
    const t = (this.runtime.stageWidth / 640) * 120;
    if (e === "right") {
      return t;
    } else {
      return 0 - t;
    }
  }
};
