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
const Q = "00001623-1212-efde-1623-785feabcd123";
const u = "00001624-1212-efde-1623-785feabcd123";
const l = 100;
const h = 20;
const w = 20;
const C = 21;
const I = 23;
const M = 37;
const d = 38;
const p = 39;
const m = 40;
const f = 1;
const F = 2;
const D = 4;
const Y = {
  A: 55,
  B: 56,
  C: 1,
  D: 2,
};
const N = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};
let y = N;
const U = "any";
const T = "none";
const x = "red";
const R = "blue";
const G = "green";
const b = "yellow";
const S = "white";
const H = "black";
const v = {
  [T]: 255,
  [x]: 9,
  [R]: 3,
  [G]: 5,
  [b]: 7,
  [S]: 10,
  [H]: 0,
};
const k = {
  HUB_PROPERTIES: 1,
  HUB_ACTIONS: 2,
  HUB_ALERTS: 3,
  HUB_ATTACHED_IO: 4,
  ERROR: 5,
  PORT_INPUT_FORMAT_SETUP_SINGLE: 65,
  PORT_INPUT_FORMAT_SETUP_COMBINED: 66,
  PORT_INFORMATION: 67,
  PORT_MODEINFORMATION: 68,
  PORT_VALUE: 69,
  PORT_VALUE_COMBINED: 70,
  PORT_INPUT_FORMAT: 71,
  PORT_INPUT_FORMAT_COMBINED: 72,
  OUTPUT: 129,
  PORT_FEEDBACK: 130,
};
const j = 3;
const J = 5;
const z = 1;
const L = 7;
const O = 11;
const P = 81;
const V = 16;
const W = 1;
const K = 0;
const X = 127;
const _ = 0;
const Z = 1;
const q = 0;
const $ = 0;
const AA = 1;
const eA = 0;
const tA = 2;
const nA = 0;
const iA = 0;
const rA = 1;
const oA = 2;
const sA = 3;
const aA = function (A) {
  const e = new ArrayBuffer(4);
  const t = new DataView(e);
  t.setInt32(0, A);
  return [t.getInt8(3), t.getInt8(2), t.getInt8(1), t.getInt8(0)];
};
const BA = function (A) {
  const e = Uint8Array.from(A);
  return new DataView(e.buffer).getInt32(0, true);
};
class cA {
  constructor(A, e) {
    this._parent = A;
    this._index = e;
    this._direction = 1;
    this._power = 50;
    this._position = 0;
    this._status = iA;
    this._pendingDurationTimeoutId = null;
    this._pendingDurationTimeoutStartTime = null;
    this._pendingDurationTimeoutDelay = null;
    this._pendingRotationDestination = null;
    this._pendingRotationPromise = null;
    this.turnOff = this.turnOff.bind(this);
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
    this._power = A === 0 ? 0 : c.scale(A, 1, 100, 10, 100);
  }
  get position() {
    return this._position;
  }
  set position(A) {
    this._position = A;
  }
  get status() {
    return this._status;
  }
  set status(A) {
    this._clearRotationState();
    this._clearDurationTimeout();
    this._status = A;
  }
  get pendingDurationTimeoutStartTime() {
    return this._pendingDurationTimeoutStartTime;
  }
  get pendingDurationTimeoutDelay() {
    return this._pendingDurationTimeoutDelay;
  }
  get pendingRotationDestination() {
    return this._pendingRotationDestination;
  }
  get pendingRotationPromise() {
    return this._pendingRotationPromise;
  }
  set pendingRotationPromise(A) {
    this._pendingRotationPromise = A;
  }
  _turnOn() {
    const A = this._parent.generateOutputCommand(this._index, V, L, [
      this.power * this.direction,
      c.clamp(this.power + 10, 0, 100),
      _,
    ]);
    this._parent.send(u, A);
  }
  turnOnForever() {
    this.status = rA;
    this._turnOn();
  }
  turnOnFor(A) {
    A = Math.max(0, A);
    this.status = oA;
    this._turnOn();
    this._setNewDurationTimeout(this.turnOff, A);
  }
  turnOnForDegrees(A, e) {
    A = Math.max(0, A);
    const t = this._parent.generateOutputCommand(this._index, V ^ W, O, [
      ...aA(A),
      this.power * this.direction * e,
      c.clamp(this.power + 10, 0, 100),
      X,
      _,
    ]);
    this.status = sA;
    this._pendingRotationDestination = this.position + A * this.direction * e;
    this._parent.send(u, t);
  }
  turnOff() {
    let A =
      !(arguments.length > 0) || arguments[0] === undefined || arguments[0];
    const e = this._parent.generateOutputCommand(this._index, V, z, [K]);
    this.status = iA;
    this._parent.send(u, e, A);
  }
  _clearDurationTimeout() {
    if (this._pendingDurationTimeoutId !== null) {
      clearTimeout(this._pendingDurationTimeoutId);
      this._pendingDurationTimeoutId = null;
      this._pendingDurationTimeoutStartTime = null;
      this._pendingDurationTimeoutDelay = null;
    }
  }
  _setNewDurationTimeout(A, e) {
    this._clearDurationTimeout();
    const t = setTimeout(() => {
      if (this._pendingDurationTimeoutId === t) {
        this._pendingDurationTimeoutId = null;
        this._pendingDurationTimeoutStartTime = null;
        this._pendingDurationTimeoutDelay = null;
      }
      A();
    }, e);
    this._pendingDurationTimeoutId = t;
    this._pendingDurationTimeoutStartTime = Date.now();
    this._pendingDurationTimeoutDelay = e;
  }
  _clearRotationState() {
    if (this._pendingRotationPromise !== null) {
      this._pendingRotationPromise();
      this._pendingRotationPromise = null;
    }
    this._pendingRotationDestination = null;
  }
}
class gA {
  constructor(A, e) {
    this._runtime = A;
    this._runtime.on("PROJECT_STOP_ALL", this.stopAll.bind(this));
    this._extensionId = e;
    this._ports = [];
    this._motors = [];
    this._sensors = {
      tiltX: 0,
      tiltY: 0,
      color: T,
      previousColor: T,
    };
    this._colorSamples = [];
    this._ble = null;
    this._runtime.registerPeripheralExtension(e, this);
    this._rateLimiter = new g(h);
    this._pingDeviceId = null;
    this.reset = this.reset.bind(this);
    this._onConnect = this._onConnect.bind(this);
    this._onMessage = this._onMessage.bind(this);
    this._pingDevice = this._pingDevice.bind(this);
  }
  get tiltX() {
    return this._sensors.tiltX;
  }
  get tiltY() {
    return this._sensors.tiltY;
  }
  get color() {
    return this._sensors.color;
  }
  get previousColor() {
    return this._sensors.previousColor;
  }
  boostColorForIndex(A) {
    return Object.keys(v).find((e) => v[e] === A) || T;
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
    const t = this.generateOutputCommand(this._ports.indexOf(I), V ^ W, P, [
      AA,
      ...e,
    ]);
    return this.send(u, t);
  }
  setLEDMode() {
    const A = this.generateInputCommand(this._ports.indexOf(I), AA, 0, false);
    return this.send(u, A);
  }
  stopAll() {
    if (this.isConnected()) {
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
            manufacturerData: {
              919: {
                dataPrefix: [0, 64],
                mask: [0, 255],
              },
            },
          },
        ],
        optionalServices: [],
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
    this._ports = [];
    this._motors = [];
    this._sensors = {
      tiltX: 0,
      tiltY: 0,
      color: T,
      previousColor: T,
    };
    if (this._pingDeviceId) {
      window.clearInterval(this._pingDeviceId);
      this._pingDeviceId = null;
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
        return this._ble.write(Q, A, B.uint8ArrayToBase64(e), "base64");
      }
    } else {
      return Promise.resolve();
    }
  }
  generateOutputCommand(A, e, t, n) {
    const i = [0, k.OUTPUT, A, e, t, ...n];
    i.unshift(i.length + 1);
    return i;
  }
  generateInputCommand(A, e, t, n) {
    const i = [0, k.PORT_INPUT_FORMAT_SETUP_SINGLE, A, e]
      .concat(aA(t))
      .concat([n]);
    i.unshift(i.length + 1);
    return i;
  }
  _onConnect() {
    this._ble.startNotifications(Q, u, this._onMessage);
    this._pingDeviceId = window.setInterval(this._pingDevice, 5000);
    setTimeout(() => {
      const A = [0, k.HUB_PROPERTIES, j, J];
      A.unshift(A.length + 1);
      this.send(u, A, false);
    }, 500);
  }
  _onMessage(A) {
    const e = B.base64ToUint8Array(A);
    const t = e[2];
    const n = e[3];
    switch (t) {
      case k.HUB_PROPERTIES:
        switch (e[3]) {
          case j: {
            const A = BA([36, 2, 0, 16]);
            if (BA(e.slice(5, e.length)) < A) {
              y = Y;
              E.info(
                "Move Hub firmware older than version 1.0.00.0224 detected. Using old port mapping.",
              );
            } else {
              y = N;
            }
            break;
          }
        }
        break;
      case k.HUB_ATTACHED_IO: {
        const A = e[4];
        const t = e[5];
        switch (A) {
          case Z:
            this._registerSensorOrMotor(n, t);
            break;
          case q:
            this._clearPort(n);
        }
        break;
      }
      case k.PORT_VALUE: {
        const A = this._ports[n];
        switch (A) {
          case m:
            this._sensors.tiltX = e[4];
            this._sensors.tiltY = e[5];
            break;
          case M:
            this._colorSamples.unshift(e[4]);
            if (this._colorSamples.length > 5) {
              this._colorSamples.pop();
              if (this._colorSamples.every((A, e, t) => A === t[0])) {
                this._sensors.previousColor = this._sensors.color;
                this._sensors.color = this.boostColorForIndex(
                  this._colorSamples[0],
                );
              } else {
                this._sensors.color = T;
              }
            } else {
              this._sensors.color = T;
            }
            break;
          case d:
          case p:
            this.motor(n).position = BA(e.slice(4, 8));
            break;
          case C:
          case w:
          case I:
            break;
          default:
            E.warn(`Unknown sensor value! Type: ${A}`);
        }
        break;
      }
      case k.PORT_FEEDBACK: {
        const A = e[4];
        const t = this.motor(n);
        if (t) {
          const e = A & (F ^ D);
          if (!(A & f) && e && t.status === sA) {
            t.status = iA;
          }
        }
        break;
      }
      case k.ERROR:
        E.warn(`Error reported by hub: ${e}`);
    }
  }
  _pingDevice() {
    this._ble.read(Q, u, false);
  }
  _registerSensorOrMotor(A, e) {
    this._ports[A] = e;
    if (e === p || e === d) {
      this._motors[A] = new cA(this, A);
    }
    let t = null;
    let n = 1;
    switch (e) {
      case p:
      case d:
        t = tA;
        break;
      case M:
        t = eA;
        n = 0;
        break;
      case I:
        t = AA;
        this.setLEDMode();
        this.setLED(255);
        break;
      case m:
        t = $;
        break;
      default:
        t = nA;
    }
    const i = this.generateInputCommand(A, t, n, true);
    this.send(u, i);
  }
  _clearPort(A) {
    const e = this._ports[A];
    if (e === m) {
      this._sensors.tiltX = this._sensors.tiltY = 0;
    }
    if (e === M) {
      this._sensors.color = T;
    }
    this._ports[A] = "none";
    this._motors[A] = null;
  }
}
const EA = "A";
const QA = "B";
const uA = "C";
const lA = "D";
const hA = "AB";
const wA = "ABCD";
const CA = "this way";
const IA = "that way";
const MA = "reverse";
const dA = "up";
const pA = "down";
const mA = "left";
const fA = "right";
const FA = "any";
class DA {
  static get EXTENSION_ID() {
    return "boost";
  }
  static get TILT_THRESHOLD() {
    return 15;
  }
  constructor(A) {
    this.runtime = A;
    this._peripheral = new gA(this.runtime, DA.EXTENSION_ID);
  }
  getInfo() {
    return {
      id: DA.EXTENSION_ID,
      name: "BOOST",
      blockIconURI:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAMAAAC5zwKfAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAACpQTFRF////fIel5ufolZ62/2YavsPS+YZOkJmy9/j53+Hk6+zs6N/b6dfO////tDhMHAAAAA50Uk5T/////////////////wBFwNzIAAAA6ElEQVR42uzX2w6DIBAEUGDVtlr//3dLaLwgiwUd2z7MJPJg5EQWiGhGcAxBggQJEiT436CIfqXJPTn3MKNYYMSDFpoAmp24OaYgvwKnFgL2zvVTCwHrMoMi+nUQLFthaNCCa0iwclLkDgYVsQp0mzxuqXgK1MRzoCLWgkPXNN2wI/q6Kvt7u/cX0HtejN8x2sXpnpb8J8D3b0Keuhh3X975M+i0xNVbg3s1TIasgK21bQyGO+s2PykaGMYbge8KrNrssvkOWDXkErB8UuBHETjoYLkKBA8ZfuDkbwVBggQJEiR4MC8BBgDTtMZLx2nFCQAAAABJRU5ErkJggg==",
      showStatusButton: true,
      blocks: [
        {
          opcode: "motorOnFor",
          text: o({
            id: "boost.motorOnFor",
            default: "turn motor [MOTOR_ID] for [DURATION] seconds",
            description: "turn a motor on for some time",
          }),
          blockType: i.COMMAND,
          arguments: {
            MOTOR_ID: {
              type: n.STRING,
              menu: "MOTOR_ID",
              defaultValue: EA,
            },
            DURATION: {
              type: n.NUMBER,
              defaultValue: 1,
            },
          },
        },
        {
          opcode: "motorOnForRotation",
          text: o({
            id: "boost.motorOnForRotation",
            default: "turn motor [MOTOR_ID] for [ROTATION] rotations",
            description: "turn a motor on for rotation",
          }),
          blockType: i.COMMAND,
          arguments: {
            MOTOR_ID: {
              type: n.STRING,
              menu: "MOTOR_ID",
              defaultValue: EA,
            },
            ROTATION: {
              type: n.NUMBER,
              defaultValue: 1,
            },
          },
        },
        {
          opcode: "motorOn",
          text: o({
            id: "boost.motorOn",
            default: "turn motor [MOTOR_ID] on",
            description: "turn a motor on indefinitely",
          }),
          blockType: i.COMMAND,
          arguments: {
            MOTOR_ID: {
              type: n.STRING,
              menu: "MOTOR_ID",
              defaultValue: EA,
            },
          },
        },
        {
          opcode: "motorOff",
          text: o({
            id: "boost.motorOff",
            default: "turn motor [MOTOR_ID] off",
            description: "turn a motor off",
          }),
          blockType: i.COMMAND,
          arguments: {
            MOTOR_ID: {
              type: n.STRING,
              menu: "MOTOR_ID",
              defaultValue: EA,
            },
          },
        },
        {
          opcode: "setMotorPower",
          text: o({
            id: "boost.setMotorPower",
            default: "set motor [MOTOR_ID] speed to [POWER] %",
            description: "set the motor's speed without turning it on",
          }),
          blockType: i.COMMAND,
          arguments: {
            MOTOR_ID: {
              type: n.STRING,
              menu: "MOTOR_ID",
              defaultValue: wA,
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
            id: "boost.setMotorDirection",
            default: "set motor [MOTOR_ID] direction [MOTOR_DIRECTION]",
            description: "set the motor's turn direction without turning it on",
          }),
          blockType: i.COMMAND,
          arguments: {
            MOTOR_ID: {
              type: n.STRING,
              menu: "MOTOR_ID",
              defaultValue: EA,
            },
            MOTOR_DIRECTION: {
              type: n.STRING,
              menu: "MOTOR_DIRECTION",
              defaultValue: CA,
            },
          },
        },
        {
          opcode: "getMotorPosition",
          text: o({
            id: "boost.getMotorPosition",
            default: "motor [MOTOR_REPORTER_ID] position",
            description: "the position returned by the motor",
          }),
          blockType: i.REPORTER,
          arguments: {
            MOTOR_REPORTER_ID: {
              type: n.STRING,
              menu: "MOTOR_REPORTER_ID",
              defaultValue: EA,
            },
          },
        },
        {
          opcode: "whenColor",
          text: o({
            id: "boost.whenColor",
            default: "when [COLOR] brick seen",
            description: "check for when color",
          }),
          blockType: i.HAT,
          arguments: {
            COLOR: {
              type: n.STRING,
              menu: "COLOR",
              defaultValue: U,
            },
          },
        },
        {
          opcode: "seeingColor",
          text: o({
            id: "boost.seeingColor",
            default: "seeing [COLOR] brick?",
            description: "is the color sensor seeing a certain color?",
          }),
          blockType: i.BOOLEAN,
          arguments: {
            COLOR: {
              type: n.STRING,
              menu: "COLOR",
              defaultValue: U,
            },
          },
        },
        {
          opcode: "whenTilted",
          text: o({
            id: "boost.whenTilted",
            default: "when tilted [TILT_DIRECTION_ANY]",
            description: "check when tilted in a certain direction",
          }),
          func: "isTilted",
          blockType: i.HAT,
          arguments: {
            TILT_DIRECTION_ANY: {
              type: n.STRING,
              menu: "TILT_DIRECTION_ANY",
              defaultValue: FA,
            },
          },
        },
        {
          opcode: "getTiltAngle",
          text: o({
            id: "boost.getTiltAngle",
            default: "tilt angle [TILT_DIRECTION]",
            description: "the angle returned by the tilt sensor",
          }),
          blockType: i.REPORTER,
          arguments: {
            TILT_DIRECTION: {
              type: n.STRING,
              menu: "TILT_DIRECTION",
              defaultValue: dA,
            },
          },
        },
        {
          opcode: "setLightHue",
          text: o({
            id: "boost.setLightHue",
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
      ],
      menus: {
        MOTOR_ID: {
          acceptReporters: true,
          items: [
            {
              text: "A",
              value: EA,
            },
            {
              text: "B",
              value: QA,
            },
            {
              text: "C",
              value: uA,
            },
            {
              text: "D",
              value: lA,
            },
            {
              text: "AB",
              value: hA,
            },
            {
              text: "ABCD",
              value: wA,
            },
          ],
        },
        MOTOR_REPORTER_ID: {
          acceptReporters: true,
          items: [
            {
              text: "A",
              value: EA,
            },
            {
              text: "B",
              value: QA,
            },
            {
              text: "C",
              value: uA,
            },
            {
              text: "D",
              value: lA,
            },
          ],
        },
        MOTOR_DIRECTION: {
          acceptReporters: true,
          items: [
            {
              text: o({
                id: "boost.motorDirection.forward",
                default: "this way",
                description:
                  "label for forward element in motor direction menu for LEGO Boost extension",
              }),
              value: CA,
            },
            {
              text: o({
                id: "boost.motorDirection.backward",
                default: "that way",
                description:
                  "label for backward element in motor direction menu for LEGO Boost extension",
              }),
              value: IA,
            },
            {
              text: o({
                id: "boost.motorDirection.reverse",
                default: "reverse",
                description:
                  "label for reverse element in motor direction menu for LEGO Boost extension",
              }),
              value: MA,
            },
          ],
        },
        TILT_DIRECTION: {
          acceptReporters: true,
          items: [
            {
              text: o({
                id: "boost.tiltDirection.up",
                default: "up",
                description:
                  "label for up element in tilt direction menu for LEGO Boost extension",
              }),
              value: dA,
            },
            {
              text: o({
                id: "boost.tiltDirection.down",
                default: "down",
                description:
                  "label for down element in tilt direction menu for LEGO Boost extension",
              }),
              value: pA,
            },
            {
              text: o({
                id: "boost.tiltDirection.left",
                default: "left",
                description:
                  "label for left element in tilt direction menu for LEGO Boost extension",
              }),
              value: mA,
            },
            {
              text: o({
                id: "boost.tiltDirection.right",
                default: "right",
                description:
                  "label for right element in tilt direction menu for LEGO Boost extension",
              }),
              value: fA,
            },
          ],
        },
        TILT_DIRECTION_ANY: {
          acceptReporters: true,
          items: [
            {
              text: o({
                id: "boost.tiltDirection.up",
                default: "up",
              }),
              value: dA,
            },
            {
              text: o({
                id: "boost.tiltDirection.down",
                default: "down",
              }),
              value: pA,
            },
            {
              text: o({
                id: "boost.tiltDirection.left",
                default: "left",
              }),
              value: mA,
            },
            {
              text: o({
                id: "boost.tiltDirection.right",
                default: "right",
              }),
              value: fA,
            },
            {
              text: o({
                id: "boost.tiltDirection.any",
                default: "any",
                description:
                  "label for any element in tilt direction menu for LEGO Boost extension",
              }),
              value: FA,
            },
          ],
        },
        COLOR: {
          acceptReporters: true,
          items: [
            {
              text: o({
                id: "boost.color.red",
                default: "red",
                description: "the color red",
              }),
              value: x,
            },
            {
              text: o({
                id: "boost.color.blue",
                default: "blue",
                description: "the color blue",
              }),
              value: R,
            },
            {
              text: o({
                id: "boost.color.green",
                default: "green",
                description: "the color green",
              }),
              value: G,
            },
            {
              text: o({
                id: "boost.color.yellow",
                default: "yellow",
                description: "the color yellow",
              }),
              value: b,
            },
            {
              text: o({
                id: "boost.color.white",
                default: "white",
                desription: "the color white",
              }),
              value: S,
            },
            {
              text: o({
                id: "boost.color.black",
                default: "black",
                description: "the color black",
              }),
              value: H,
            },
            {
              text: o({
                id: "boost.color.any",
                default: "any color",
                description: "any color",
              }),
              value: U,
            },
          ],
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
  motorOnForRotation(A) {
    let e = r.toNumber(A.ROTATION) * 360;
    const t = Math.sign(e);
    e = Math.abs(c.clamp(e, -360000, 360000));
    const n = [];
    this._forEachMotor(A.MOTOR_ID, (A) => {
      n.push(A);
    });
    const i = n.map((A) => {
      const n = this._peripheral.motor(A);
      if (n) {
        if (n.power === 0) {
          return Promise.resolve();
        } else {
          return new Promise((A) => {
            n.turnOnForDegrees(e, t);
            n.pendingRotationPromise = A;
          });
        }
      } else {
        return null;
      }
    });
    return Promise.all(i).then(() => {});
  }
  motorOn(A) {
    this._forEachMotor(A.MOTOR_ID, (A) => {
      const e = this._peripheral.motor(A);
      if (e) {
        e.turnOnForever();
      }
    });
    return new Promise((A) => {
      window.setTimeout(() => {
        A();
      }, l);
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
      }, l);
    });
  }
  setMotorPower(A) {
    this._forEachMotor(A.MOTOR_ID, (e) => {
      const t = this._peripheral.motor(e);
      if (t) {
        t.power = c.clamp(r.toNumber(A.POWER), 0, 100);
        switch (t.status) {
          case rA:
            t.turnOnForever();
            break;
          case oA:
            t.turnOnFor(
              t.pendingDurationTimeoutStartTime +
                t.pendingDurationTimeoutDelay -
                Date.now(),
            );
        }
      }
    });
    return new Promise((A) => {
      window.setTimeout(() => {
        A();
      }, l);
    });
  }
  setMotorDirection(A) {
    this._forEachMotor(A.MOTOR_ID, (e) => {
      const t = this._peripheral.motor(e);
      if (t) {
        switch (A.MOTOR_DIRECTION) {
          case CA:
            t.direction = 1;
            break;
          case IA:
            t.direction = -1;
            break;
          case MA:
            t.direction = -t.direction;
            break;
          default:
            E.warn(
              `Unknown motor direction in setMotorDirection: ${A.DIRECTION}`,
            );
        }
        if (t) {
          switch (t.status) {
            case rA:
              t.turnOnForever();
              break;
            case oA:
              t.turnOnFor(
                t.pendingDurationTimeoutStartTime +
                  t.pendingDurationTimeoutDelay -
                  Date.now(),
              );
          }
        }
      }
    });
    return new Promise((A) => {
      window.setTimeout(() => {
        A();
      }, l);
    });
  }
  getMotorPosition(A) {
    let e = null;
    switch (A.MOTOR_REPORTER_ID) {
      case EA:
        e = y.A;
        break;
      case QA:
        e = y.B;
        break;
      case uA:
        e = y.C;
        break;
      case lA:
        e = y.D;
        break;
      default:
        E.warn("Asked for a motor position that doesnt exist!");
        return false;
    }
    if (e !== null && this._peripheral.motor(e)) {
      let A = this._peripheral.motor(e).position;
      if (e === y.A) {
        A *= -1;
      }
      return c.wrapClamp(A, 0, 360);
    }
    return 0;
  }
  _forEachMotor(A, e) {
    let t;
    switch (A) {
      case EA:
        t = [y.A];
        break;
      case QA:
        t = [y.B];
        break;
      case uA:
        t = [y.C];
        break;
      case lA:
        t = [y.D];
        break;
      case hA:
        t = [y.A, y.B];
        break;
      case wA:
        t = [y.A, y.B, y.C, y.D];
        break;
      default:
        E.warn(`Invalid motor ID: ${A}`);
        t = [];
    }
    for (const A of t) {
      e(A);
    }
  }
  whenTilted(A) {
    return this._isTilted(A.TILT_DIRECTION_ANY);
  }
  isTilted(A) {
    return this._isTilted(A.TILT_DIRECTION_ANY);
  }
  getTiltAngle(A) {
    return this._getTiltAngle(A.TILT_DIRECTION);
  }
  _isTilted(A) {
    switch (A) {
      case FA:
        return (
          Math.abs(this._peripheral.tiltX) >= DA.TILT_THRESHOLD ||
          Math.abs(this._peripheral.tiltY) >= DA.TILT_THRESHOLD
        );
      default:
        return this._getTiltAngle(A) >= DA.TILT_THRESHOLD;
    }
  }
  _getTiltAngle(A) {
    switch (A) {
      case dA:
        if (this._peripheral.tiltY > 90) {
          return 256 - this._peripheral.tiltY;
        } else {
          return -this._peripheral.tiltY;
        }
      case pA:
        if (this._peripheral.tiltY > 90) {
          return this._peripheral.tiltY - 256;
        } else {
          return this._peripheral.tiltY;
        }
      case mA:
        if (this._peripheral.tiltX > 90) {
          return this._peripheral.tiltX - 256;
        } else {
          return this._peripheral.tiltX;
        }
      case fA:
        if (this._peripheral.tiltX > 90) {
          return 256 - this._peripheral.tiltX;
        } else {
          return -this._peripheral.tiltX;
        }
      default:
        E.warn(`Unknown tilt direction in _getTiltAngle: ${A}`);
    }
  }
  whenColor(A) {
    if (A.COLOR === U) {
      return (
        this._peripheral.color !== T &&
        this._peripheral.color !== this._peripheral.previousColor
      );
    } else {
      return A.COLOR === this._peripheral.color;
    }
  }
  seeingColor(A) {
    if (A.COLOR === U) {
      return this._peripheral.color !== T;
    } else {
      return A.COLOR === this._peripheral.color;
    }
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
    this._peripheral._led = e;
    this._peripheral.setLED(i);
    return new Promise((A) => {
      window.setTimeout(() => {
        A();
      }, l);
    });
  }
}
module.exports = DA;
