const n = require("./3.js");
const i = require("./1.js");
const r = require("./5.js");
const o = require("./4.js");
const s = require("./6.js");
const a = require("./50.js");
const B = require("./283.js");
const c = require("./284.js");
const g = {
  service: "d91714ef-28b9-4f91-ba16-f0d9a604f112",
  commandChar: "f4bf14a6-c7d5-4b6d-8aa8-df1a7c83adcb",
  responseChar: "b41e6675-a329-40e0-aa01-44d2f444babe",
};
const E = 1;
const Q = 2;
const u = 3;
const l = 4;
const h = 5;
const w = 6;
const C = 7;
class I {
  constructor(A, e) {
    this._runtime = A;
    this._ble = null;
    this._device = null;
    this._runtime.registerPeripheralExtension(e, this);
    this._extensionId = e;
    this._sensors = {
      force: 0,
      accelerationX: 0,
      accelerationY: 0,
      accelerationZ: 0,
      spinSpeedX: 0,
      spinSpeedY: 0,
      spinSpeedZ: 0,
    };
    this._timeoutID = null;
    this.reset = this.reset.bind(this);
    this._onConnect = this._onConnect.bind(this);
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
            namePrefix: "GDX-FOR",
          },
        ],
        optionalServices: [g.service],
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
    this._sensors = {
      force: 0,
      accelerationX: 0,
      accelerationY: 0,
      accelerationZ: 0,
      spinSpeedX: 0,
      spinSpeedY: 0,
      spinSpeedZ: 0,
    };
    if (this._timeoutID) {
      window.clearInterval(this._timeoutID);
      this._timeoutID = null;
    }
  }
  isConnected() {
    let A = false;
    if (this._ble) {
      A = this._ble.isConnected();
    }
    return A;
  }
  _onConnect() {
    const A = new c(this._ble, g);
    B.createDevice(A, {
      open: true,
      startMeasurements: false,
    }).then((A) => {
      this._device = A;
      this._device.keepValues = false;
      this._device.sensors.forEach((A) => {
        A.setEnabled(true);
      });
      this._device.on("measurements-started", () => {
        this._device.sensors
          .filter((A) => A.enabled)
          .forEach((A) => {
            A.on("value-changed", (A) => {
              this._onSensorValueChanged(A);
            });
          });
        this._timeoutID = window.setInterval(
          () =>
            this._ble.handleDisconnectError(
              "Force and Acceleration extension stopped receiving data",
            ),
          4500,
        );
      });
      this._device.start(80);
    });
  }
  _onSensorValueChanged(A) {
    switch (A.number) {
      case E:
        this._sensors.force = s.clamp(A.value * 2, -100, 100);
        break;
      case Q:
        this._sensors.accelerationX = A.value;
        break;
      case u:
        this._sensors.accelerationY = A.value;
        break;
      case l:
        this._sensors.accelerationZ = A.value;
        break;
      case h:
        this._sensors.spinSpeedX = this._spinSpeedFromGyro(A.value);
        break;
      case w:
        this._sensors.spinSpeedY = this._spinSpeedFromGyro(A.value);
        break;
      case C:
        this._sensors.spinSpeedZ = this._spinSpeedFromGyro(A.value);
    }
    window.clearInterval(this._timeoutID);
    this._timeoutID = window.setInterval(
      () =>
        this._ble.handleDisconnectError(
          "Force and Acceleration extension stopped receiving data",
        ),
      4500,
    );
  }
  _spinSpeedFromGyro(A) {
    const e = 1000 / this._runtime.currentStepTime;
    A = s.radToDeg(A);
    A /= e;
    return (A *= -1);
  }
  getForce() {
    return this._sensors.force;
  }
  getTiltFrontBack(A = false) {
    const e = this.getAccelerationX();
    const t = this.getAccelerationY();
    const n = this.getAccelerationZ();
    let i = t * t + n * n;
    i = Math.sqrt(i);
    if (i < 0.35) {
      i = e < 0 ? 90 : -90;
    } else {
      i = e / i;
      i = Math.atan(i);
      i = s.radToDeg(i) * -1;
    }
    if (A) {
      i *= -1;
    }
    return i;
  }
  getTiltLeftRight(A = false) {
    const e = this.getAccelerationX();
    const t = this.getAccelerationY();
    const n = this.getAccelerationZ();
    let i = e * e + n * n;
    i = Math.sqrt(i);
    if (i < 0.35) {
      i = t < 0 ? 90 : -90;
    } else {
      i = t / i;
      i = Math.atan(i);
      i = s.radToDeg(i) * -1;
    }
    if (A) {
      i *= -1;
    }
    return i;
  }
  getAccelerationX() {
    return this._sensors.accelerationX;
  }
  getAccelerationY() {
    return this._sensors.accelerationY;
  }
  getAccelerationZ() {
    return this._sensors.accelerationZ;
  }
  getSpinSpeedX() {
    return this._sensors.spinSpeedX;
  }
  getSpinSpeedY() {
    return this._sensors.spinSpeedY;
  }
  getSpinSpeedZ() {
    return this._sensors.spinSpeedZ;
  }
}
const M = "pushed";
const d = "pulled";
const p = "shaken";
const m = "started falling";
const f = "turned face up";
const F = "turned face down";
const D = "front";
const Y = "back";
const N = "left";
const y = "right";
const U = "any";
const T = "x";
const x = "y";
const R = "z";
class G {
  static get EXTENSION_NAME() {
    return "Force and Acceleration";
  }
  static get EXTENSION_ID() {
    return "gdxfor";
  }
  get AXIS_MENU() {
    return [
      {
        text: "x",
        value: T,
      },
      {
        text: "y",
        value: x,
      },
      {
        text: "z",
        value: R,
      },
    ];
  }
  get TILT_MENU() {
    return [
      {
        text: o({
          id: "gdxfor.tiltDirectionMenu.front",
          default: "front",
          description:
            "label for front element in tilt direction picker for gdxfor extension",
        }),
        value: D,
      },
      {
        text: o({
          id: "gdxfor.tiltDirectionMenu.back",
          default: "back",
          description:
            "label for back element in tilt direction picker for gdxfor extension",
        }),
        value: Y,
      },
      {
        text: o({
          id: "gdxfor.tiltDirectionMenu.left",
          default: "left",
          description:
            "label for left element in tilt direction picker for gdxfor extension",
        }),
        value: N,
      },
      {
        text: o({
          id: "gdxfor.tiltDirectionMenu.right",
          default: "right",
          description:
            "label for right element in tilt direction picker for gdxfor extension",
        }),
        value: y,
      },
    ];
  }
  get TILT_MENU_ANY() {
    return [
      ...this.TILT_MENU,
      {
        text: o({
          id: "gdxfor.tiltDirectionMenu.any",
          default: "any",
          description:
            "label for any direction element in tilt direction picker for gdxfor extension",
        }),
        value: U,
      },
    ];
  }
  get PUSH_PULL_MENU() {
    return [
      {
        text: o({
          id: "gdxfor.pushed",
          default: "pushed",
          description: "the force sensor was pushed inward",
        }),
        value: M,
      },
      {
        text: o({
          id: "gdxfor.pulled",
          default: "pulled",
          description: "the force sensor was pulled outward",
        }),
        value: d,
      },
    ];
  }
  get GESTURE_MENU() {
    return [
      {
        text: o({
          id: "gdxfor.shaken",
          default: "shaken",
          description: "the sensor was shaken",
        }),
        value: p,
      },
      {
        text: o({
          id: "gdxfor.startedFalling",
          default: "started falling",
          description: "the sensor started free falling",
        }),
        value: m,
      },
      {
        text: o({
          id: "gdxfor.turnedFaceUp",
          default: "turned face up",
          description: "the sensor was turned to face up",
        }),
        value: f,
      },
      {
        text: o({
          id: "gdxfor.turnedFaceDown",
          default: "turned face down",
          description: "the sensor was turned to face down",
        }),
        value: F,
      },
    ];
  }
  constructor(A) {
    this.runtime = A;
    this._peripheral = new I(this.runtime, G.EXTENSION_ID);
  }
  getInfo() {
    return {
      id: G.EXTENSION_ID,
      name: G.EXTENSION_NAME,
      blockIconURI:
        "data:image/png;base64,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",
      menuIconURI:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAABGdBTUEAALGPC/xhBQAAA9dJREFUWAnNmE2IFEcUgF/9dE/v7LoaM9kkK4JBRA0EFBIPRm85hBAvEXHXwyo5eFE87GFcReMkObgJiQnkkJzEg9n8HIJixKNe1IMKihgiCbviwV11V3d0d3pmuqsqr5ppcEnb3TNVggVFVVe9eu+r97qqq4tASqp8/fsboQgmU0TMugi571K29bPy9ovPU8Sf16HbpQj3EkYFBcJcr5Am2nZfs94AIWVfqMQeHNwhICUBZ4ypUIA/X2sbIm2AW8AJK0lkEP6TJpfqwXgg4QxmF/fB7Gtvxk1G5ZKHU1CqTgPJoSUXYJYeohSUJu+qrqdVUGh2/pVX4VFffx77WaqBZkrkEFj271+qWH0sXcU3FBzyQe/Mg7B//LbKMTRTxNiDbsMHHjTJlyM7HEJIBHXs2KXFj+oTNSdoQOCYLS5jD9IwBMm5H8NplwwPb/QV4yEIcycaAza9IuA76B38fuz1OF5RXUkmHCdu6rg0BpSMgV/sAe7DdzGFrvvdi0D3mSZjQA0wt7REQsY+iWF0XbfFzyal8SLRxuteD+Du4h4Z/flbqaBHibAQtZmQtcZaAZSMwtTylaR/4vaw1ju5YhWG10pwwAqghmp2FeHO2+t11WqyM80W0m7vAOhsM1kD7CGz8L57Jsq6bitZC/GcWgLf1H6KuHT92cTDAFy/BgXMXm0OCpgV50Bo9kK3BqiBboabQMMU/WoL5im4jToeq/AIgXsiRx5KKCjcwPEsiAv/BQMu9EwyDHXd/3kqCOSzDk6t5/YglQKKeJwq+PNRmJI8kwSTaj1HZy5AhSHqnXkIvU9mMUwEw4Q5wTM57LUtkg8QPw/cdcBJ+PhvKJ0Gj80nGq6JXrg6/XFiX97GXIBpyqTieKpKViOl+WEhWXMaUavvvdIZ8Giy5+Lh3bwKm/t+Be3JazMfxc1tldY26rastiHcsQevTG9pw0znovkAcRWHzSDKnZtaOJLSfMFLB5RqtRBS4LbCurqLCy0YPkU3C0IIPEimMqR2ei7ZX2+KQdRi/WahNT/GmfOD4Vyzhx/66pcjp85dUvcmp6J8+txldXh07PPskdkS+V6EbD0vTOKlB0x9B/O6BS8ULly9PgE6x4kDPR/XX5pyYKj8xcCucsUmkNUQE0JvKKm2VioVK5HRE7UKOHbi6B94RzP+93jtpC0vWgXUF0hr3ipuw8uadwd3jXxoA9IK4Pah8t6BneV9GgjD28Svw1mlxFobgFbeFTz13cKbth93fDryp2CEq0a4hTA+aAPQ/ESJFDdvXLzzzrqNjlTqOP6uDeFf0uhvJ0ZP2QD8D6ZzU6u8YIbBAAAAAElFTkSuQmCC",
      showStatusButton: true,
      blocks: [
        {
          opcode: "whenGesture",
          text: o({
            id: "gdxfor.whenGesture",
            default: "when [GESTURE]",
            description: "when the sensor detects a gesture",
          }),
          blockType: i.HAT,
          arguments: {
            GESTURE: {
              type: n.STRING,
              menu: "gestureOptions",
              defaultValue: p,
            },
          },
        },
        {
          opcode: "whenForcePushedOrPulled",
          text: o({
            id: "gdxfor.whenForcePushedOrPulled",
            default: "when force sensor [PUSH_PULL]",
            description: "when the force sensor is pushed or pulled",
          }),
          blockType: i.HAT,
          arguments: {
            PUSH_PULL: {
              type: n.STRING,
              menu: "pushPullOptions",
              defaultValue: M,
            },
          },
        },
        {
          opcode: "getForce",
          text: o({
            id: "gdxfor.getForce",
            default: "force",
            description: "gets force",
          }),
          blockType: i.REPORTER,
        },
        "---",
        {
          opcode: "whenTilted",
          text: o({
            id: "gdxfor.whenTilted",
            default: "when tilted [TILT]",
            description: "when the sensor detects tilt",
          }),
          blockType: i.HAT,
          arguments: {
            TILT: {
              type: n.STRING,
              menu: "tiltAnyOptions",
              defaultValue: U,
            },
          },
        },
        {
          opcode: "isTilted",
          text: o({
            id: "gdxfor.isTilted",
            default: "tilted [TILT]?",
            description: "is the device tilted?",
          }),
          blockType: i.BOOLEAN,
          arguments: {
            TILT: {
              type: n.STRING,
              menu: "tiltAnyOptions",
              defaultValue: U,
            },
          },
        },
        {
          opcode: "getTilt",
          text: o({
            id: "gdxfor.getTilt",
            default: "tilt angle [TILT]",
            description: "gets tilt",
          }),
          blockType: i.REPORTER,
          arguments: {
            TILT: {
              type: n.STRING,
              menu: "tiltOptions",
              defaultValue: D,
            },
          },
        },
        "---",
        {
          opcode: "isFreeFalling",
          text: o({
            id: "gdxfor.isFreeFalling",
            default: "falling?",
            description: "is the device in free fall?",
          }),
          blockType: i.BOOLEAN,
        },
        {
          opcode: "getSpinSpeed",
          text: o({
            id: "gdxfor.getSpin",
            default: "spin speed [DIRECTION]",
            description: "gets spin speed",
          }),
          blockType: i.REPORTER,
          arguments: {
            DIRECTION: {
              type: n.STRING,
              menu: "axisOptions",
              defaultValue: R,
            },
          },
        },
        {
          opcode: "getAcceleration",
          text: o({
            id: "gdxfor.getAcceleration",
            default: "acceleration [DIRECTION]",
            description: "gets acceleration",
          }),
          blockType: i.REPORTER,
          arguments: {
            DIRECTION: {
              type: n.STRING,
              menu: "axisOptions",
              defaultValue: T,
            },
          },
        },
      ],
      menus: {
        pushPullOptions: {
          acceptReporters: true,
          items: this.PUSH_PULL_MENU,
        },
        gestureOptions: {
          acceptReporters: true,
          items: this.GESTURE_MENU,
        },
        axisOptions: {
          acceptReporters: true,
          items: this.AXIS_MENU,
        },
        tiltOptions: {
          acceptReporters: true,
          items: this.TILT_MENU,
        },
        tiltAnyOptions: {
          acceptReporters: true,
          items: this.TILT_MENU_ANY,
        },
      },
    };
  }
  whenForcePushedOrPulled(A) {
    switch (A.PUSH_PULL) {
      case M:
        return this._peripheral.getForce() < -5;
      case d:
        return this._peripheral.getForce() > 5;
      default:
        r.warn(
          `unknown push/pull value in whenForcePushedOrPulled: ${A.PUSH_PULL}`,
        );
        return false;
    }
  }
  getForce() {
    return Math.round(this._peripheral.getForce());
  }
  whenGesture(A) {
    switch (A.GESTURE) {
      case p:
        return this.gestureMagnitude() > 30;
      case m:
        return this.isFreeFalling();
      case f:
        return this._isFacing(f);
      case F:
        return this._isFacing(F);
      default:
        r.warn(`unknown gesture value in whenGesture: ${A.GESTURE}`);
        return false;
    }
  }
  _isFacing(A) {
    if (this._facingUp === undefined) {
      this._facingUp = false;
    }
    if (this._facingDown === undefined) {
      this._facingDown = false;
    }
    let e = 9;
    if (this._facingUp || this._facingDown) {
      e -= 5;
    }
    this._facingUp = this._peripheral.getAccelerationZ() > e;
    this._facingDown = this._peripheral.getAccelerationZ() < e * -1;
    switch (A) {
      case f:
        return this._facingUp;
      case F:
        return this._facingDown;
      default:
        return false;
    }
  }
  whenTilted(A) {
    return this._isTilted(A.TILT);
  }
  isTilted(A) {
    return this._isTilted(A.TILT);
  }
  getTilt(A) {
    return this._getTiltAngle(A.TILT);
  }
  _isTilted(A) {
    switch (A) {
      case U:
        return (
          this._getTiltAngle(D) > 15 ||
          this._getTiltAngle(Y) > 15 ||
          this._getTiltAngle(N) > 15 ||
          this._getTiltAngle(y) > 15
        );
      default:
        return this._getTiltAngle(A) > 15;
    }
  }
  _getTiltAngle(A) {
    if (!this._peripheral.isConnected()) {
      return 0;
    }
    switch (A) {
      case D:
        return Math.round(this._peripheral.getTiltFrontBack(true));
      case Y:
        return Math.round(this._peripheral.getTiltFrontBack(false));
      case N:
        return Math.round(this._peripheral.getTiltLeftRight(true));
      case y:
        return Math.round(this._peripheral.getTiltLeftRight(false));
      default:
        r.warn(`Unknown direction in getTilt: ${A}`);
    }
  }
  getSpinSpeed(A) {
    switch (A.DIRECTION) {
      case T:
        return Math.round(this._peripheral.getSpinSpeedX());
      case x:
        return Math.round(this._peripheral.getSpinSpeedY());
      case R:
        return Math.round(this._peripheral.getSpinSpeedZ());
      default:
        r.warn(`Unknown direction in getSpinSpeed: ${A.DIRECTION}`);
    }
  }
  getAcceleration(A) {
    switch (A.DIRECTION) {
      case T:
        return Math.round(this._peripheral.getAccelerationX());
      case x:
        return Math.round(this._peripheral.getAccelerationY());
      case R:
        return Math.round(this._peripheral.getAccelerationZ());
      default:
        r.warn(`Unknown direction in getAcceleration: ${A.DIRECTION}`);
    }
  }
  magnitude(A, e, t) {
    return Math.sqrt(A * A + e * e + t * t);
  }
  accelMagnitude() {
    return this.magnitude(
      this._peripheral.getAccelerationX(),
      this._peripheral.getAccelerationY(),
      this._peripheral.getAccelerationZ(),
    );
  }
  gestureMagnitude() {
    return this.accelMagnitude() - 9.8;
  }
  spinMagnitude() {
    return this.magnitude(
      this._peripheral.getSpinSpeedX(),
      this._peripheral.getSpinSpeedY(),
      this._peripheral.getSpinSpeedZ(),
    );
  }
  isFreeFalling() {
    if (!this._peripheral.isConnected()) {
      return false;
    }
    return this.accelMagnitude() < 0.5 + this.spinMagnitude() * 0.3;
  }
}
module.exports = G;
