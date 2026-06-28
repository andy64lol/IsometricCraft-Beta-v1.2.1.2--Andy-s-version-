require("./4.js");
const n = require("./1.js");
const i = require("./3.js");
const r = require("./2.js");
const o = require("./334.js");
const s = require("./335.js");
function a(A) {
  const e = (function (A) {
    return A * (180 / Math.PI);
  })(A);
  if (!String(e).includes(".")) {
    return e;
  }
  const t = String(e).split(".");
  const n = t[1].substring(0, 3);
  if (n === "999" && t[1].charAt(3) === "9") {
    return Number(t[0]) + 1;
  } else {
    return Number(t[0] + "." + n);
  }
}
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.open = false;
    this._3d = {};
    this.three = {};
    this.wakeLock = null;
    if (this.runtime.ext_jg3d) {
      this._3d = this.runtime.ext_jg3d;
      this.three = this._3d.three;
    } else {
      vm.extensionManager.loadExtensionURL("jg3d").then(() => {
        this._3d = this.runtime.ext_jg3d;
        this.three = this._3d.three;
      });
    }
  }
  getInfo() {
    return {
      id: "jg3dVr",
      name: "3D VR",
      color1: "#B100FE",
      color2: "#8000BC",
      blockIconURI: o,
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
          opcode: "attachObject",
          text: "attach camera to object named [OBJECT]",
          blockType: n.COMMAND,
          arguments: {
            OBJECT: {
              type: i.STRING,
              defaultValue: "Object1",
            },
          },
        },
        {
          opcode: "detachObject",
          text: "detach camera from object",
          blockType: n.COMMAND,
        },
        "---",
        {
          opcode: "getControllerPosition",
          text: "controller #[INDEX] position [VECTOR3]",
          blockType: n.REPORTER,
          blockIconURI: s,
          disableMonitor: true,
          arguments: {
            INDEX: {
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
          opcode: "getControllerRotation",
          text: "controller #[INDEX] rotation [VECTOR3]",
          blockType: n.REPORTER,
          blockIconURI: s,
          disableMonitor: true,
          arguments: {
            INDEX: {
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
          opcode: "getControllerSide",
          text: "side of controller #[INDEX]",
          blockType: n.REPORTER,
          blockIconURI: s,
          disableMonitor: true,
          arguments: {
            INDEX: {
              type: i.NUMBER,
              menu: "count",
            },
          },
        },
        "---",
        {
          opcode: "getControllerStick",
          text: "joystick axis [XY] of controller #[INDEX]",
          blockType: n.REPORTER,
          blockIconURI: s,
          disableMonitor: true,
          arguments: {
            XY: {
              type: i.STRING,
              menu: "vector2",
            },
            INDEX: {
              type: i.NUMBER,
              menu: "count",
            },
          },
        },
        {
          opcode: "getControllerTrig",
          text: "analog value of [TRIGGER] trigger on controller #[INDEX]",
          blockType: n.REPORTER,
          blockIconURI: s,
          disableMonitor: true,
          arguments: {
            TRIGGER: {
              type: i.STRING,
              menu: "trig",
            },
            INDEX: {
              type: i.NUMBER,
              menu: "count",
            },
          },
        },
        {
          opcode: "getControllerButton",
          text: "button [BUTTON] on controller #[INDEX] pressed?",
          blockType: n.BOOLEAN,
          blockIconURI: s,
          disableMonitor: true,
          arguments: {
            BUTTON: {
              type: i.STRING,
              menu: "butt",
            },
            INDEX: {
              type: i.NUMBER,
              menu: "count",
            },
          },
        },
        {
          opcode: "getControllerTouching",
          text: "[BUTTON] on controller #[INDEX] touched?",
          blockType: n.BOOLEAN,
          blockIconURI: s,
          disableMonitor: true,
          arguments: {
            BUTTON: {
              type: i.STRING,
              menu: "buttAll",
            },
            INDEX: {
              type: i.NUMBER,
              menu: "count",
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
        vector2: {
          acceptReporters: true,
          items: ["x", "y"].map((A) => ({
            text: A,
            value: A,
          })),
        },
        butt: {
          acceptReporters: true,
          items: ["a", "b", "x", "y", "joystick"].map((A) => ({
            text: A,
            value: A,
          })),
        },
        trig: {
          acceptReporters: true,
          items: ["back", "side"].map((A) => ({
            text: A,
            value: A,
          })),
        },
        buttAll: {
          acceptReporters: true,
          items: [
            "a button",
            "b button",
            "x button",
            "y button",
            "joystick",
            "back trigger",
            "side trigger",
          ].map((A) => ({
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
      },
    };
  }
  _getRenderer() {
    if (this._3d) {
      return this._3d.renderer;
    }
  }
  _getGamepad(A) {
    const e = r.toNumber(A) - 1;
    if (!this._3d.scene) {
      return;
    }
    const t = this._getRenderer();
    if (!t) {
      return;
    }
    const n = t.xr.getSession();
    if (!n) {
      return;
    }
    const i = n.inputSources[e];
    if (!i) {
      return;
    }
    return i.gamepad;
  }
  _getController(A) {
    const e = this._getRenderer();
    if (!e) {
      return null;
    }
    return e.xr.getControllerGrip(A) || e.xr.getController(A);
  }
  _getInputSource(A) {
    const e = this._getRenderer();
    if (!e) {
      return null;
    }
    const t = e.xr.getSession();
    if (!t) {
      return null;
    }
    return t.inputSources[A] || null;
  }
  _disposeImmersive() {
    this.session = null;
    const A = this._getRenderer();
    if (A) {
      A.xr.enabled = false;
      A.setAnimationLoop(null);
    }
  }
  async _requestWakeLock() {
    if ("wakeLock" in navigator) {
      try {
        this.wakeLock = await navigator.wakeLock.request("screen");
        this.wakeLock.addEventListener("release", () => {
          console.log("Wake Lock was released");
        });
        console.log("Wake Lock is active");
      } catch (A) {
        console.error("Failed to acquire wake lock:", A);
      }
    }
  }
  _releaseWakeLock() {
    if (this.wakeLock) {
      this.wakeLock.release();
      this.wakeLock = null;
    }
  }
  async _createImmersive() {
    if (!("xr" in navigator)) {
      return false;
    }
    const A = this._getRenderer();
    if (!A) {
      return false;
    }
    const e = await navigator.xr.requestSession("immersive-vr", {
      optionalFeatures: [
        "local-floor",
        "bounded-floor",
        "hand-tracking",
        "layers",
      ],
    });
    this.session = e;
    this.open = true;
    A.xr.enabled = true;
    await A.xr.setSession(e);
    await this._requestWakeLock();
    e.addEventListener("end", () => {
      this.open = false;
      this._disposeImmersive();
      this._releaseWakeLock();
    });
    e.requestReferenceSpace("local").then((A) => {
      this.localSpace = A;
    });
    A.setAnimationLoop((t, n) => {
      if (!this.open) {
        return;
      }
      const i = this._3d;
      if (
        i.camera &&
        i.scene &&
        (A.render(i.scene, i.camera), this.localSpace && n)
      ) {
        this.controllerPoses = {};
        const A = e.inputSources;
        for (let e = 0; e < A.length; e++) {
          const t = A[e];
          const i = n.getPose(t.targetRaySpace, this.localSpace);
          if (i) {
            this.controllerPoses[e] = {
              position: i.transform.position,
              orientation: i.transform.orientation,
            };
          }
        }
      }
    });
    return e;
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
  attachObject(A) {
    const e = this._3d;
    if (!e.scene) {
      return;
    }
    if (!e.camera) {
      return;
    }
    const t = r.toString(A.OBJECT);
    const n = e.scene.getObjectByName(t);
    if (n) {
      n.add(e.camera);
    }
  }
  detachObject() {
    const A = this._3d;
    if (A.scene && A.camera) {
      A.scene.add(A.camera);
    }
  }
  getControllerPosition(A) {
    if (!this._3d || !this._3d.scene) {
      return "";
    }
    const e = r.toNumber(A.INDEX) - 1;
    const t = A.VECTOR3;
    if (!t || !["x", "y", "z"].includes(t)) {
      return "";
    }
    if (this.controllerPoses && this.controllerPoses[e]) {
      return r.toNumber(this.controllerPoses[e].position[t]);
    }
    if (!this._getRenderer()) {
      return "";
    }
    const n = this._getController(e);
    if (!n) {
      return "";
    }
    n.updateMatrixWorld(true);
    const i = new (
      this.three && this.three.three && this.three.three.Vector3
        ? this.three.three.Vector3
        : this.three.Vector3
    )();
    n.getWorldPosition(i);
    return r.toNumber(i[t]);
  }
  getControllerRotation(A) {
    if (!this._3d || !this._3d.scene) {
      return "";
    }
    const e = r.toNumber(A.INDEX) - 1;
    const t = A.VECTOR3;
    if (!t || !["x", "y", "z"].includes(t)) {
      return "";
    }
    if (this.controllerPoses && this.controllerPoses[e]) {
      const A = this.controllerPoses[e].orientation;
      const n = new (
        this.three && this.three.three && this.three.three.Quaternion
          ? this.three.three.Quaternion
          : this.three.Quaternion
      )(A.x, A.y, A.z, A.w);
      const i = new (
        this.three && this.three.three && this.three.three.Euler
          ? this.three.three.Euler
          : this.three.Euler
      )(0, 0, 0, "YXZ");
      i.setFromQuaternion(n, "YXZ");
      return a(i[t]);
    }
    if (!this._getRenderer()) {
      return "";
    }
    const n = this._getController(e);
    if (!n) {
      return "";
    }
    n.updateMatrixWorld(true);
    const i = new (
      this.three && this.three.three && this.three.three.Quaternion
        ? this.three.three.Quaternion
        : this.three.Quaternion
    )();
    n.getWorldQuaternion(i);
    const o = new (
      this.three && this.three.three && this.three.three.Euler
        ? this.three.three.Euler
        : this.three.Euler
    )(0, 0, 0, "YXZ");
    o.setFromQuaternion(i, "YXZ");
    return a(o[t]);
  }
  getControllerSide(A) {
    if (!this._3d.scene) {
      return "";
    }
    const e = this._getRenderer();
    if (!e) {
      return "";
    }
    const t = e.xr.getSession();
    if (!t) {
      return "";
    }
    const n = t.inputSources[r.toNumber(A.INDEX) - 1];
    if (n) {
      return n.handedness;
    } else {
      return "";
    }
  }
  getControllerStick(A) {
    const e = this._getGamepad(A.INDEX);
    if (e) {
      if (r.toString(A.XY) === "y") {
        return e.axes[3];
      } else {
        return e.axes[2];
      }
    } else {
      return 0;
    }
  }
  getControllerTrig(A) {
    const e = this._getGamepad(A.INDEX);
    if (e) {
      if (r.toString(A.TRIGGER) === "side") {
        if (e.buttons[1]) {
          return e.buttons[1].value;
        } else {
          return 0;
        }
      } else if (e.buttons[0]) {
        return e.buttons[0].value;
      } else {
        return 0;
      }
    } else {
      return 0;
    }
  }
  getControllerButton(A) {
    const e = this._getGamepad(A.INDEX);
    if (!e) {
      return false;
    }
    const t = this._getInputSource(r.toNumber(A.INDEX) - 1);
    let n = "right";
    if (t && t.handedness) {
      n = t.handedness;
    }
    const i = r.toString(A.BUTTON).toLowerCase();
    if (n === "right") {
      switch (i) {
        case "a":
          return e.buttons[4] && e.buttons[4].pressed;
        case "b":
          return e.buttons[5] && e.buttons[5].pressed;
        case "joystick":
          return e.buttons[3] && e.buttons[3].pressed;
      }
    } else if (n === "left") {
      switch (i) {
        case "x":
          return e.buttons[4] && e.buttons[4].pressed;
        case "y":
          return e.buttons[5] && e.buttons[5].pressed;
        case "joystick":
          return e.buttons[3] && e.buttons[3].pressed;
      }
    }
    return false;
  }
  getControllerTouching(A) {
    const e = this._getGamepad(A.INDEX);
    if (!e) {
      return false;
    }
    const t = this._getInputSource(r.toNumber(A.INDEX) - 1);
    let n = "right";
    if (t && t.handedness) {
      n = t.handedness;
    }
    const i = r.toString(A.BUTTON).toLowerCase();
    if (n === "right") {
      switch (i) {
        case "a button":
          return e.buttons[4] && e.buttons[4].touched;
        case "b button":
          return e.buttons[5] && e.buttons[5].touched;
        case "joystick":
          return e.buttons[3] && e.buttons[3].touched;
        case "back trigger":
          return e.buttons[0] && e.buttons[0].touched;
        case "side trigger":
          return e.buttons[1] && e.buttons[1].touched;
      }
    } else if (n === "left") {
      switch (i) {
        case "x button":
          return e.buttons[4] && e.buttons[4].touched;
        case "y button":
          return e.buttons[5] && e.buttons[5].touched;
        case "joystick":
          return e.buttons[3] && e.buttons[3].touched;
        case "back trigger":
          return e.buttons[0] && e.buttons[0].touched;
        case "side trigger":
          return e.buttons[1] && e.buttons[1].touched;
      }
    }
    return false;
  }
};
