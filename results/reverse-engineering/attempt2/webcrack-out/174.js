const n = require("./3.js");
const i = require("./1.js");
const r = require("./2.js");
const o = require("./4.js");
const s = require("./8.js");
const a = require("./50.js");
const B = require("./26.js");
const c = require("./6.js");
const g = require("./63.js");
const E = require("./5.js");
const Q = "00001523-1212-efde-1523-785feabcd123";
const u = "00004f0e-1212-efde-1523-785feabcd123";
const l = "00001527-1212-efde-1523-785feabcd123";
const h = "00001528-1212-efde-1523-785feabcd123";
const w = "00001560-1212-efde-1523-785feabcd123";
const C = "00001563-1212-efde-1523-785feabcd123";
const I = "00001565-1212-efde-1523-785feabcd123";
const M = 1;
const d = 23;
const p = 34;
const m = 35;
const f = 6;
const F = 5;
const D = 1;
const Y = 2;
const N = 3;
const y = 4;
const U = {
  TILT: 0,
  DISTANCE: 0,
  LED: 1,
};
const T = {
  TILT: 0,
  DISTANCE: 1,
  LED: 0,
};
class x {
  constructor(A, e) {
    this._parent = A;
    this._index = e;
    this._direction = 1;
    this._power = 100;
    this._isOn = false;
    this._pendingTimeoutId = null;
    this._pendingTimeoutStartTime = null;
    this._pendingTimeoutDelay = null;
    this.startBraking = this.startBraking.bind(this);
    this.turnOff = this.turnOff.bind(this);
  }
  static get BRAKE_TIME_MS() {
    return 1000;
  }
  get direction() {
    return this._direction;
  }
  set direction(A) {
    this._direction = A < 0 ? -1 : 1;
  }
  get power() {
    return this._power;
  }
  set power(A) {
    const e = Math.max(0, Math.min(A, 100));
    if (e === 0) {
      this._power = 0;
    } else {
      const A = 100 / e;
      this._power = 30 + 70 / A;
    }
  }
  get isOn() {
    return this._isOn;
  }
  get pendingTimeoutStartTime() {
    return this._pendingTimeoutStartTime;
  }
  get pendingTimeoutDelay() {
    return this._pendingTimeoutDelay;
  }
  turnOn() {
    if (this._power === 0) {
      return;
    }
    const A = this._parent.generateOutputCommand(this._index + 1, D, [
      this._power * this._direction,
    ]);
    this._parent.send(I, A);
    this._isOn = true;
    this._clearTimeout();
  }
  turnOnFor(A) {
    if (this._power !== 0) {
      A = Math.max(0, A);
      this.turnOn();
      this._setNewTimeout(this.startBraking, A);
    }
  }
  startBraking() {
    if (this._power === 0) {
      return;
    }
    const A = this._parent.generateOutputCommand(this._index + 1, D, [127]);
    this._parent.send(I, A);
    this._isOn = false;
    this._setNewTimeout(this.turnOff, x.BRAKE_TIME_MS);
  }
  turnOff() {
    let A =
      !(arguments.length > 0) || arguments[0] === undefined || arguments[0];
    if (this._power === 0) {
      return;
    }
    const e = this._parent.generateOutputCommand(this._index + 1, D, [0]);
    this._parent.send(I, e, A);
    this._isOn = false;
  }
  _clearTimeout() {
    if (this._pendingTimeoutId !== null) {
      clearTimeout(this._pendingTimeoutId);
      this._pendingTimeoutId = null;
      this._pendingTimeoutStartTime = null;
      this._pendingTimeoutDelay = null;
    }
  }
  _setNewTimeout(A, e) {
    this._clearTimeout();
    const t = setTimeout(() => {
      if (this._pendingTimeoutId === t) {
        this._pendingTimeoutId = null;
        this._pendingTimeoutStartTime = null;
        this._pendingTimeoutDelay = null;
      }
      A();
    }, e);
    this._pendingTimeoutId = t;
    this._pendingTimeoutStartTime = Date.now();
    this._pendingTimeoutDelay = e;
  }
}
class R {
  constructor(A, e) {
    this._runtime = A;
    this._runtime.on("PROJECT_STOP_ALL", this.stopAll.bind(this));
    this._extensionId = e;
    this._ports = ["none", "none"];
    this._motors = [null, null];
    this._sensors = {
      tiltX: 0,
      tiltY: 0,
      distance: 0,
    };
    this._ble = null;
    this._runtime.registerPeripheralExtension(e, this);
    this._rateLimiter = new g(20);
    this._batteryLevelIntervalId = null;
    this.reset = this.reset.bind(this);
    this._onConnect = this._onConnect.bind(this);
    this._onMessage = this._onMessage.bind(this);
    this._checkBatteryLevel = this._checkBatteryLevel.bind(this);
  }
  get tiltX() {
    return this._sensors.tiltX;
  }
  get tiltY() {
    return this._sensors.tiltY;
  }
  get distance() {
    return this._sensors.distance;
  }
  motor(A) {
    return this._motors[A];
  }
  stopAllMotors() {
    this._motors.forEach((A) => {
      if (A) {
        A.turnOff(false);
      }
    });
  }
  setLED(A) {
    const e = [(A >> 16) & 255, (A >> 8) & 255, A & 255];
    const t = this.generateOutputCommand(f, y, e);
    return this.send(I, t);
  }
  setLEDMode() {
    const A = this.generateInputCommand(f, d, U.LED, 0, T.LED, false);
    return this.send(C, A);
  }
  stopLED() {
    const A = this.generateOutputCommand(f, y, [0, 0, 0]);
    return this.send(I, A);
  }
  playTone(A, e) {
    const t = this.generateOutputCommand(F, Y, [A, A >> 8, e, e >> 8]);
    return this.send(I, t);
  }
  stopTone() {
    const A = this.generateOutputCommand(F, N);
    return this.send(I, A, false);
  }
  stopAll() {
    if (this.isConnected()) {
      this.stopTone();
      this.stopAllMotors();
    }
  }
  scan() {
    if (this._ble) {
      this._ble.disconnect();
    }
    this._ble = new a(
      this._runtime,
      this._extensionId,
      {
        filters: [
          {
            services: [Q],
          },
        ],
        optionalServices: [u],
      },
      this._onConnect,
      this.reset,
    );
  }
  connect(A) {
    if (this._ble) {
      this._ble.connectPeripheral(A);
    }
  }
  disconnect() {
    if (this._ble) {
      this._ble.disconnect();
    }
    this.reset();
  }
  reset() {
    this._ports = ["none", "none"];
    this._motors = [null, null];
    this._sensors = {
      tiltX: 0,
      tiltY: 0,
      distance: 0,
    };
    if (this._batteryLevelIntervalId) {
      window.clearInterval(this._batteryLevelIntervalId);
      this._batteryLevelIntervalId = null;
    }
  }
  isConnected() {
    let A = false;
    if (this._ble) {
      A = this._ble.isConnected();
    }
    return A;
  }
  send(A, e) {
    let t =
      !(arguments.length > 2) || arguments[2] === undefined || arguments[2];
    if (this.isConnected()) {
      if (t && !this._rateLimiter.okayToSend()) {
        return Promise.resolve();
      } else {
        return this._ble.write(u, A, B.uint8ArrayToBase64(e), "base64");
      }
    } else {
      return Promise.resolve();
    }
  }
  generateOutputCommand(A, e, t = null) {
    let n = [A, e];
    if (t) {
      n = n.concat(t.length).concat(t);
    }
    return n;
  }
  generateInputCommand(A, e, t, n, i, r) {
    return [1, 2, A, e, t, n, 0, 0, 0, i, r ? 1 : 0];
  }
  _onConnect() {
    this.setLEDMode();
    this.setLED(255);
    this._ble.startNotifications(Q, l, this._onMessage);
    this._batteryLevelIntervalId = window.setInterval(
      this._checkBatteryLevel,
      5000,
    );
  }
  _onMessage(A) {
    const e = B.base64ToUint8Array(A);
    switch (e[0]) {
      case 1:
      case 2: {
        const A = e[0];
        if (e[1] === 0) {
          this._clearPort(A);
        } else {
          this._registerSensorOrMotor(A, e[3]);
        }
        break;
      }
      default: {
        const A = e[1];
        const t = this._ports[A - 1];
        if (t === m) {
          this._sensors.distance = e[2];
        }
        if (t === p) {
          this._sensors.tiltX = e[2];
          this._sensors.tiltY = e[3];
        }
        break;
      }
    }
  }
  _checkBatteryLevel() {
    this._ble.read(Q, h, false);
  }
  _registerSensorOrMotor(A, e) {
    this._ports[A - 1] = e;
    if (e === M) {
      this._motors[A - 1] = new x(this, A - 1);
    } else {
      const t = e === m ? "DISTANCE" : "TILT";
      const n = this.generateInputCommand(A, e, U[t], 1, T[t], true);
      this.send(C, n);
      this._ble.startNotifications(u, w, this._onMessage);
    }
  }
  _clearPort(A) {
    const e = this._ports[A - 1];
    if (e === p) {
      this._sensors.tiltX = this._sensors.tiltY = 0;
    }
    if (e === m) {
      this._sensors.distance = 0;
    }
    this._ports[A - 1] = "none";
    this._motors[A - 1] = null;
  }
}
const G = "motor";
const b = "motor A";
const S = "motor B";
const H = "all motors";
const v = "this way";
const k = "that way";
const j = "reverse";
const J = "up";
const z = "down";
const L = "left";
const O = "right";
const P = "any";
class V {
  static get EXTENSION_ID() {
    return "wedo2";
  }
  static get TILT_THRESHOLD() {
    return 15;
  }
  constructor(A) {
    this.runtime = A;
    this._peripheral = new R(this.runtime, V.EXTENSION_ID);
  }
  getInfo() {
    return {
      id: V.EXTENSION_ID,
      name: "WeDo 2.0",
      blockIconURI:
        "data:image/png;base64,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",
      showStatusButton: true,
      blocks: [
        {
          opcode: "motorOnFor",
          text: o({
            id: "wedo2.motorOnFor",
            default: "turn [MOTOR_ID] on for [DURATION] seconds",
            description: "turn a motor on for some time",
          }),
          blockType: i.COMMAND,
          arguments: {
            MOTOR_ID: {
              type: n.STRING,
              menu: "MOTOR_ID",
              defaultValue: G,
            },
            DURATION: {
              type: n.NUMBER,
              defaultValue: 1,
            },
          },
        },
        {
          opcode: "motorOn",
          text: o({
            id: "wedo2.motorOn",
            default: "turn [MOTOR_ID] on",
            description: "turn a motor on indefinitely",
          }),
          blockType: i.COMMAND,
          arguments: {
            MOTOR_ID: {
              type: n.STRING,
              menu: "MOTOR_ID",
              defaultValue: G,
            },
          },
        },
        {
          opcode: "motorOff",
          text: o({
            id: "wedo2.motorOff",
            default: "turn [MOTOR_ID] off",
            description: "turn a motor off",
          }),
          blockType: i.COMMAND,
          arguments: {
            MOTOR_ID: {
              type: n.STRING,
              menu: "MOTOR_ID",
              defaultValue: G,
            },
          },
        },
        {
          opcode: "startMotorPower",
          text: o({
            id: "wedo2.startMotorPower",
            default: "set [MOTOR_ID] power to [POWER]",
            description: "set the motor's power and turn it on",
          }),
          blockType: i.COMMAND,
          arguments: {
            MOTOR_ID: {
              type: n.STRING,
              menu: "MOTOR_ID",
              defaultValue: G,
            },
            POWER: {
              type: n.NUMBER,
              defaultValue: 100,
            },
          },
        },
        {
          opcode: "setMotorDirection",
          text: o({
            id: "wedo2.setMotorDirection",
            default: "set [MOTOR_ID] direction to [MOTOR_DIRECTION]",
            description: "set the motor's turn direction",
          }),
          blockType: i.COMMAND,
          arguments: {
            MOTOR_ID: {
              type: n.STRING,
              menu: "MOTOR_ID",
              defaultValue: G,
            },
            MOTOR_DIRECTION: {
              type: n.STRING,
              menu: "MOTOR_DIRECTION",
              defaultValue: v,
            },
          },
        },
        {
          opcode: "setLightHue",
          text: o({
            id: "wedo2.setLightHue",
            default: "set light color to [HUE]",
            description: "set the LED color",
          }),
          blockType: i.COMMAND,
          arguments: {
            HUE: {
              type: n.NUMBER,
              defaultValue: 50,
            },
          },
        },
        {
          opcode: "playNoteFor",
          text: o({
            id: "wedo2.playNoteFor",
            default: "play note [NOTE] for [DURATION] seconds",
            description: "play a certain note for some time",
          }),
          blockType: i.COMMAND,
          arguments: {
            NOTE: {
              type: n.NUMBER,
              defaultValue: 60,
            },
            DURATION: {
              type: n.NUMBER,
              defaultValue: 0.5,
            },
          },
          hideFromPalette: true,
        },
        {
          opcode: "whenDistance",
          text: o({
            id: "wedo2.whenDistance",
            default: "when distance [OP] [REFERENCE]",
            description: "check for when distance is < or > than reference",
          }),
          blockType: i.HAT,
          arguments: {
            OP: {
              type: n.STRING,
              menu: "OP",
              defaultValue: "<",
            },
            REFERENCE: {
              type: n.NUMBER,
              defaultValue: 50,
            },
          },
        },
        {
          opcode: "whenTilted",
          text: o({
            id: "wedo2.whenTilted",
            default: "when tilted [TILT_DIRECTION_ANY]",
            description: "check when tilted in a certain direction",
          }),
          func: "isTilted",
          blockType: i.HAT,
          arguments: {
            TILT_DIRECTION_ANY: {
              type: n.STRING,
              menu: "TILT_DIRECTION_ANY",
              defaultValue: P,
            },
          },
        },
        {
          opcode: "getDistance",
          text: o({
            id: "wedo2.getDistance",
            default: "distance",
            description: "the value returned by the distance sensor",
          }),
          blockType: i.REPORTER,
        },
        {
          opcode: "isTilted",
          text: o({
            id: "wedo2.isTilted",
            default: "tilted [TILT_DIRECTION_ANY]?",
            description: "whether the tilt sensor is tilted",
          }),
          blockType: i.BOOLEAN,
          arguments: {
            TILT_DIRECTION_ANY: {
              type: n.STRING,
              menu: "TILT_DIRECTION_ANY",
              defaultValue: P,
            },
          },
        },
        {
          opcode: "getTiltAngle",
          text: o({
            id: "wedo2.getTiltAngle",
            default: "tilt angle [TILT_DIRECTION]",
            description: "the angle returned by the tilt sensor",
          }),
          blockType: i.REPORTER,
          arguments: {
            TILT_DIRECTION: {
              type: n.STRING,
              menu: "TILT_DIRECTION",
              defaultValue: J,
            },
          },
        },
      ],
      menus: {
        MOTOR_ID: {
          acceptReporters: true,
          items: [
            {
              text: o({
                id: "wedo2.motorId.default",
                default: "motor",
                description:
                  "label for motor element in motor menu for LEGO WeDo 2 extension",
              }),
              value: G,
            },
            {
              text: o({
                id: "wedo2.motorId.a",
                default: "motor A",
                description:
                  "label for motor A element in motor menu for LEGO WeDo 2 extension",
              }),
              value: b,
            },
            {
              text: o({
                id: "wedo2.motorId.b",
                default: "motor B",
                description:
                  "label for motor B element in motor menu for LEGO WeDo 2 extension",
              }),
              value: S,
            },
            {
              text: o({
                id: "wedo2.motorId.all",
                default: "all motors",
                description:
                  "label for all motors element in motor menu for LEGO WeDo 2 extension",
              }),
              value: H,
            },
          ],
        },
        MOTOR_DIRECTION: {
          acceptReporters: true,
          items: [
            {
              text: o({
                id: "wedo2.motorDirection.forward",
                default: "this way",
                description:
                  "label for forward element in motor direction menu for LEGO WeDo 2 extension",
              }),
              value: v,
            },
            {
              text: o({
                id: "wedo2.motorDirection.backward",
                default: "that way",
                description:
                  "label for backward element in motor direction menu for LEGO WeDo 2 extension",
              }),
              value: k,
            },
            {
              text: o({
                id: "wedo2.motorDirection.reverse",
                default: "reverse",
                description:
                  "label for reverse element in motor direction menu for LEGO WeDo 2 extension",
              }),
              value: j,
            },
          ],
        },
        TILT_DIRECTION: {
          acceptReporters: true,
          items: [
            {
              text: o({
                id: "wedo2.tiltDirection.up",
                default: "up",
                description:
                  "label for up element in tilt direction menu for LEGO WeDo 2 extension",
              }),
              value: J,
            },
            {
              text: o({
                id: "wedo2.tiltDirection.down",
                default: "down",
                description:
                  "label for down element in tilt direction menu for LEGO WeDo 2 extension",
              }),
              value: z,
            },
            {
              text: o({
                id: "wedo2.tiltDirection.left",
                default: "left",
                description:
                  "label for left element in tilt direction menu for LEGO WeDo 2 extension",
              }),
              value: L,
            },
            {
              text: o({
                id: "wedo2.tiltDirection.right",
                default: "right",
                description:
                  "label for right element in tilt direction menu for LEGO WeDo 2 extension",
              }),
              value: O,
            },
          ],
        },
        TILT_DIRECTION_ANY: {
          acceptReporters: true,
          items: [
            {
              text: o({
                id: "wedo2.tiltDirection.up",
                default: "up",
              }),
              value: J,
            },
            {
              text: o({
                id: "wedo2.tiltDirection.down",
                default: "down",
              }),
              value: z,
            },
            {
              text: o({
                id: "wedo2.tiltDirection.left",
                default: "left",
              }),
              value: L,
            },
            {
              text: o({
                id: "wedo2.tiltDirection.right",
                default: "right",
              }),
              value: O,
            },
            {
              text: o({
                id: "wedo2.tiltDirection.any",
                default: "any",
                description:
                  "label for any element in tilt direction menu for LEGO WeDo 2 extension",
              }),
              value: P,
            },
          ],
        },
        OP: {
          acceptReporters: true,
          items: ["<", ">"],
        },
      },
    };
  }
  motorOnFor(A) {
    let e = r.toNumber(A.DURATION) * 1000;
    e = c.clamp(e, 0, 15000);
    return new Promise((t) => {
      this._forEachMotor(A.MOTOR_ID, (A) => {
        const t = this._peripheral.motor(A);
        if (t) {
          t.turnOnFor(e);
        }
      });
      setTimeout(t, e);
    });
  }
  motorOn(A) {
    this._forEachMotor(A.MOTOR_ID, (A) => {
      const e = this._peripheral.motor(A);
      if (e) {
        e.turnOn();
      }
    });
    return new Promise((A) => {
      window.setTimeout(() => {
        A();
      }, 100);
    });
  }
  motorOff(A) {
    this._forEachMotor(A.MOTOR_ID, (A) => {
      const e = this._peripheral.motor(A);
      if (e) {
        e.turnOff();
      }
    });
    return new Promise((A) => {
      window.setTimeout(() => {
        A();
      }, 100);
    });
  }
  startMotorPower(A) {
    this._forEachMotor(A.MOTOR_ID, (e) => {
      const t = this._peripheral.motor(e);
      if (t) {
        t.power = c.clamp(r.toNumber(A.POWER), 0, 100);
        t.turnOn();
      }
    });
    return new Promise((A) => {
      window.setTimeout(() => {
        A();
      }, 100);
    });
  }
  setMotorDirection(A) {
    this._forEachMotor(A.MOTOR_ID, (e) => {
      const t = this._peripheral.motor(e);
      if (t) {
        switch (A.MOTOR_DIRECTION) {
          case v:
            t.direction = 1;
            break;
          case k:
            t.direction = -1;
            break;
          case j:
            t.direction = -t.direction;
            break;
          default:
            E.warn(
              `Unknown motor direction in setMotorDirection: ${A.DIRECTION}`,
            );
        }
        if (t.isOn) {
          if (t.pendingTimeoutDelay) {
            t.turnOnFor(
              t.pendingTimeoutStartTime + t.pendingTimeoutDelay - Date.now(),
            );
          } else {
            t.turnOn();
          }
        }
      }
    });
    return new Promise((A) => {
      window.setTimeout(() => {
        A();
      }, 100);
    });
  }
  setLightHue(A) {
    let e = r.toNumber(A.HUE);
    e = c.wrapClamp(e, 0, 100);
    const t = (e * 360) / 100;
    const n = s.hsvToRgb({
      h: t,
      s: 1,
      v: 1,
    });
    const i = s.rgbToDecimal(n);
    this._peripheral.setLED(i);
    return new Promise((A) => {
      window.setTimeout(() => {
        A();
      }, 100);
    });
  }
  playNoteFor(A) {
    let e = r.toNumber(A.DURATION) * 1000;
    e = c.clamp(e, 0, 3000);
    const t = c.clamp(r.toNumber(A.NOTE), 25, 125);
    if (e !== 0) {
      return new Promise((A) => {
        const n = this._noteToTone(t);
        this._peripheral.playTone(n, e);
        setTimeout(A, e);
      });
    }
  }
  whenDistance(A) {
    switch (A.OP) {
      case "<":
        return this._peripheral.distance < r.toNumber(A.REFERENCE);
      case ">":
        return this._peripheral.distance > r.toNumber(A.REFERENCE);
      default:
        E.warn(`Unknown comparison operator in whenDistance: ${A.OP}`);
        return false;
    }
  }
  whenTilted(A) {
    return this._isTilted(A.TILT_DIRECTION_ANY);
  }
  getDistance() {
    return this._peripheral.distance;
  }
  isTilted(A) {
    return this._isTilted(A.TILT_DIRECTION_ANY);
  }
  getTiltAngle(A) {
    return this._getTiltAngle(A.TILT_DIRECTION);
  }
  _isTilted(A) {
    switch (A) {
      case P:
        return (
          this._getTiltAngle(J) >= V.TILT_THRESHOLD ||
          this._getTiltAngle(z) >= V.TILT_THRESHOLD ||
          this._getTiltAngle(L) >= V.TILT_THRESHOLD ||
          this._getTiltAngle(O) >= V.TILT_THRESHOLD
        );
      default:
        return this._getTiltAngle(A) >= V.TILT_THRESHOLD;
    }
  }
  _getTiltAngle(A) {
    switch (A) {
      case J:
        if (this._peripheral.tiltY > 45) {
          return 256 - this._peripheral.tiltY;
        } else {
          return -this._peripheral.tiltY;
        }
      case z:
        if (this._peripheral.tiltY > 45) {
          return this._peripheral.tiltY - 256;
        } else {
          return this._peripheral.tiltY;
        }
      case L:
        if (this._peripheral.tiltX > 45) {
          return 256 - this._peripheral.tiltX;
        } else {
          return -this._peripheral.tiltX;
        }
      case O:
        if (this._peripheral.tiltX > 45) {
          return this._peripheral.tiltX - 256;
        } else {
          return this._peripheral.tiltX;
        }
      default:
        E.warn(`Unknown tilt direction in _getTiltAngle: ${A}`);
    }
  }
  _forEachMotor(A, e) {
    let t;
    switch (A) {
      case b:
        t = [0];
        break;
      case S:
        t = [1];
        break;
      case H:
      case G:
        t = [0, 1];
        break;
      default:
        E.warn(`Invalid motor ID: ${A}`);
        t = [];
    }
    for (const A of t) {
      e(A);
    }
  }
  _noteToTone(A) {
    return Math.pow(2, (A - 69) / 12) * 440;
  }
}
module.exports = V;
