const n = require("./3.js");
const i = require("./1.js");
const r = require("./5.js");
const o = require("./2.js");
const s = require("./4.js");
const a = require("./50.js");
const B = require("./26.js");
const c = 129;
const g = 130;
const E = 61445;
const Q = "5261da01-fa7e-42ab-850b-7c80220097cc";
const u = "5261da02-fa7e-42ab-850b-7c80220097cc";
class l {
  constructor(A, e) {
    this._runtime = A;
    this._ble = null;
    this._runtime.registerPeripheralExtension(e, this);
    this._extensionId = e;
    this._sensors = {
      tiltX: 0,
      tiltY: 0,
      buttonA: 0,
      buttonB: 0,
      touchPins: [0, 0, 0],
      gestureState: 0,
      ledMatrixState: new Uint8Array(5),
    };
    this._gestures = {
      moving: false,
      move: {
        active: false,
        timeout: false,
      },
      shake: {
        active: false,
        timeout: false,
      },
      jump: {
        active: false,
        timeout: false,
      },
    };
    this._timeoutID = null;
    this._busy = false;
    this._busyTimeoutID = null;
    this.reset = this.reset.bind(this);
    this._onConnect = this._onConnect.bind(this);
    this._onMessage = this._onMessage.bind(this);
  }
  displayText(A) {
    const e = new Uint8Array(A.length);
    for (let t = 0; t < A.length; t++) {
      e[t] = A.charCodeAt(t);
    }
    return this.send(c, e);
  }
  displayMatrix(A) {
    return this.send(g, A);
  }
  get tiltX() {
    return this._sensors.tiltX;
  }
  get tiltY() {
    return this._sensors.tiltY;
  }
  get buttonA() {
    return this._sensors.buttonA;
  }
  get buttonB() {
    return this._sensors.buttonB;
  }
  get gestureState() {
    return this._sensors.gestureState;
  }
  get ledMatrixState() {
    return this._sensors.ledMatrixState;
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
            services: [E],
          },
        ],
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
    if (this._timeoutID) {
      window.clearTimeout(this._timeoutID);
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
  send(A, e) {
    if (!this.isConnected()) {
      return;
    }
    if (this._busy) {
      return;
    }
    this._busy = true;
    this._busyTimeoutID = window.setTimeout(() => {
      this._busy = false;
    }, 5000);
    const t = new Uint8Array(e.length + 1);
    t[0] = A;
    for (let A = 0; A < e.length; A++) {
      t[A + 1] = e[A];
    }
    const n = B.uint8ArrayToBase64(t);
    this._ble.write(E, u, n, "base64", true).then(() => {
      this._busy = false;
      window.clearTimeout(this._busyTimeoutID);
    });
  }
  _onConnect() {
    this._ble.read(E, Q, true, this._onMessage);
    this._timeoutID = window.setTimeout(
      () =>
        this._ble.handleDisconnectError(
          "micro:bit extension stopped receiving data",
        ),
      4500,
    );
  }
  _onMessage(A) {
    const e = B.base64ToUint8Array(A);
    this._sensors.tiltX = e[1] | (e[0] << 8);
    if (this._sensors.tiltX > 32768) {
      this._sensors.tiltX -= 65536;
    }
    this._sensors.tiltY = e[3] | (e[2] << 8);
    if (this._sensors.tiltY > 32768) {
      this._sensors.tiltY -= 65536;
    }
    this._sensors.buttonA = e[4];
    this._sensors.buttonB = e[5];
    this._sensors.touchPins[0] = e[6];
    this._sensors.touchPins[1] = e[7];
    this._sensors.touchPins[2] = e[8];
    this._sensors.gestureState = e[9];
    window.clearTimeout(this._timeoutID);
    this._timeoutID = window.setTimeout(
      () =>
        this._ble.handleDisconnectError(
          "micro:bit extension stopped receiving data",
        ),
      4500,
    );
  }
  _checkPinState(A) {
    return this._sensors.touchPins[A];
  }
}
const h = "front";
const w = "back";
const C = "left";
const I = "right";
const M = "any";
const d = "moved";
const p = "shaken";
const m = "jumped";
const f = "A";
const F = "B";
const D = "any";
const Y = "on";
const N = "off";
class y {
  static get EXTENSION_NAME() {
    return "micro:bit";
  }
  static get EXTENSION_ID() {
    return "microbit";
  }
  static get TILT_THRESHOLD() {
    return 15;
  }
  get BUTTONS_MENU() {
    return [
      {
        text: "A",
        value: f,
      },
      {
        text: "B",
        value: F,
      },
      {
        text: s({
          id: "microbit.buttonsMenu.any",
          default: "any",
          description:
            'label for "any" element in button picker for micro:bit extension',
        }),
        value: D,
      },
    ];
  }
  get GESTURES_MENU() {
    return [
      {
        text: s({
          id: "microbit.gesturesMenu.moved",
          default: "moved",
          description:
            "label for moved gesture in gesture picker for micro:bit extension",
        }),
        value: d,
      },
      {
        text: s({
          id: "microbit.gesturesMenu.shaken",
          default: "shaken",
          description:
            "label for shaken gesture in gesture picker for micro:bit extension",
        }),
        value: p,
      },
      {
        text: s({
          id: "microbit.gesturesMenu.jumped",
          default: "jumped",
          description:
            "label for jumped gesture in gesture picker for micro:bit extension",
        }),
        value: m,
      },
    ];
  }
  get PIN_STATE_MENU() {
    return [
      {
        text: s({
          id: "microbit.pinStateMenu.on",
          default: "on",
          description:
            "label for on element in pin state picker for micro:bit extension",
        }),
        value: Y,
      },
      {
        text: s({
          id: "microbit.pinStateMenu.off",
          default: "off",
          description:
            "label for off element in pin state picker for micro:bit extension",
        }),
        value: N,
      },
    ];
  }
  get TILT_DIRECTION_MENU() {
    return [
      {
        text: s({
          id: "microbit.tiltDirectionMenu.front",
          default: "front",
          description:
            "label for front element in tilt direction picker for micro:bit extension",
        }),
        value: h,
      },
      {
        text: s({
          id: "microbit.tiltDirectionMenu.back",
          default: "back",
          description:
            "label for back element in tilt direction picker for micro:bit extension",
        }),
        value: w,
      },
      {
        text: s({
          id: "microbit.tiltDirectionMenu.left",
          default: "left",
          description:
            "label for left element in tilt direction picker for micro:bit extension",
        }),
        value: C,
      },
      {
        text: s({
          id: "microbit.tiltDirectionMenu.right",
          default: "right",
          description:
            "label for right element in tilt direction picker for micro:bit extension",
        }),
        value: I,
      },
    ];
  }
  get TILT_DIRECTION_ANY_MENU() {
    return [
      ...this.TILT_DIRECTION_MENU,
      {
        text: s({
          id: "microbit.tiltDirectionMenu.any",
          default: "any",
          description:
            "label for any direction element in tilt direction picker for micro:bit extension",
        }),
        value: M,
      },
    ];
  }
  constructor(A) {
    this.runtime = A;
    this._peripheral = new l(this.runtime, y.EXTENSION_ID);
  }
  getInfo() {
    return {
      id: y.EXTENSION_ID,
      name: y.EXTENSION_NAME,
      blockIconURI:
        "data:image/png;base64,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",
      showStatusButton: true,
      blocks: [
        {
          opcode: "whenButtonPressed",
          text: s({
            id: "microbit.whenButtonPressed",
            default: "when [BTN] button pressed",
            description: "when the selected button on the micro:bit is pressed",
          }),
          blockType: i.HAT,
          arguments: {
            BTN: {
              type: n.STRING,
              menu: "buttons",
              defaultValue: f,
            },
          },
        },
        {
          opcode: "isButtonPressed",
          text: s({
            id: "microbit.isButtonPressed",
            default: "[BTN] button pressed?",
            description: "is the selected button on the micro:bit pressed?",
          }),
          blockType: i.BOOLEAN,
          arguments: {
            BTN: {
              type: n.STRING,
              menu: "buttons",
              defaultValue: f,
            },
          },
        },
        "---",
        {
          opcode: "whenGesture",
          text: s({
            id: "microbit.whenGesture",
            default: "when [GESTURE]",
            description:
              "when the selected gesture is detected by the micro:bit",
          }),
          blockType: i.HAT,
          arguments: {
            GESTURE: {
              type: n.STRING,
              menu: "gestures",
              defaultValue: d,
            },
          },
        },
        "---",
        {
          opcode: "displaySymbol",
          text: s({
            id: "microbit.displaySymbol",
            default: "display [MATRIX]",
            description: "display a pattern on the micro:bit display",
          }),
          blockType: i.COMMAND,
          arguments: {
            MATRIX: {
              type: n.MATRIX,
              defaultValue: "0101010101100010101000100",
            },
          },
        },
        {
          opcode: "displayText",
          text: s({
            id: "microbit.displayText",
            default: "display text [TEXT]",
            description: "display text on the micro:bit display",
          }),
          blockType: i.COMMAND,
          arguments: {
            TEXT: {
              type: n.STRING,
              defaultValue: s({
                id: "microbit.defaultTextToDisplay",
                default: "Hello!",
                description:
                  'default text to display.\n                                IMPORTANT - the micro:bit only supports letters a-z, A-Z.\n                                Please substitute a default word in your language\n                                that can be written with those characters,\n                                substitute non-accented characters or leave it as "Hello!".\n                                Check the micro:bit site documentation for details',
              }),
            },
          },
        },
        {
          opcode: "displayClear",
          text: s({
            id: "microbit.clearDisplay",
            default: "clear display",
            description: "display nothing on the micro:bit display",
          }),
          blockType: i.COMMAND,
        },
        "---",
        {
          opcode: "whenTilted",
          text: s({
            id: "microbit.whenTilted",
            default: "when tilted [DIRECTION]",
            description: "when the micro:bit is tilted in a direction",
          }),
          blockType: i.HAT,
          arguments: {
            DIRECTION: {
              type: n.STRING,
              menu: "tiltDirectionAny",
              defaultValue: M,
            },
          },
        },
        {
          opcode: "isTilted",
          text: s({
            id: "microbit.isTilted",
            default: "tilted [DIRECTION]?",
            description: "is the micro:bit is tilted in a direction?",
          }),
          blockType: i.BOOLEAN,
          arguments: {
            DIRECTION: {
              type: n.STRING,
              menu: "tiltDirectionAny",
              defaultValue: M,
            },
          },
        },
        {
          opcode: "getTiltAngle",
          text: s({
            id: "microbit.tiltAngle",
            default: "tilt angle [DIRECTION]",
            description: "how much the micro:bit is tilted in a direction",
          }),
          blockType: i.REPORTER,
          arguments: {
            DIRECTION: {
              type: n.STRING,
              menu: "tiltDirection",
              defaultValue: h,
            },
          },
        },
        "---",
        {
          opcode: "whenPinConnected",
          text: s({
            id: "microbit.whenPinConnected",
            default: "when pin [PIN] connected",
            description: "when the pin detects a connection to Earth/Ground",
          }),
          blockType: i.HAT,
          arguments: {
            PIN: {
              type: n.STRING,
              menu: "touchPins",
              defaultValue: "0",
            },
          },
        },
      ],
      menus: {
        buttons: {
          acceptReporters: true,
          items: this.BUTTONS_MENU,
        },
        gestures: {
          acceptReporters: true,
          items: this.GESTURES_MENU,
        },
        pinState: {
          acceptReporters: true,
          items: this.PIN_STATE_MENU,
        },
        tiltDirection: {
          acceptReporters: true,
          items: this.TILT_DIRECTION_MENU,
        },
        tiltDirectionAny: {
          acceptReporters: true,
          items: this.TILT_DIRECTION_ANY_MENU,
        },
        touchPins: {
          acceptReporters: true,
          items: ["0", "1", "2"],
        },
      },
    };
  }
  whenButtonPressed(A) {
    if (A.BTN === "any") {
      return this._peripheral.buttonA | this._peripheral.buttonB;
    } else if (A.BTN === "A") {
      return this._peripheral.buttonA;
    } else {
      return A.BTN === "B" && this._peripheral.buttonB;
    }
  }
  isButtonPressed(A) {
    if (A.BTN === "any") {
      return (this._peripheral.buttonA | this._peripheral.buttonB) != 0;
    } else if (A.BTN === "A") {
      return this._peripheral.buttonA !== 0;
    } else {
      return A.BTN === "B" && this._peripheral.buttonB !== 0;
    }
  }
  whenGesture(A) {
    const e = o.toString(A.GESTURE);
    if (e === "moved") {
      return (this._peripheral.gestureState >> 2) & 1;
    } else if (e === "shaken") {
      return this._peripheral.gestureState & 1;
    } else {
      return e === "jumped" && (this._peripheral.gestureState >> 1) & 1;
    }
  }
  displaySymbol(A) {
    const e = o
      .toString(A.MATRIX)
      .replace(/\s/g, "")
      .split("")
      .reduce((A, e, t) => (e === "0" ? A : A + Math.pow(2, t)), 0);
    if (e !== null) {
      this._peripheral.ledMatrixState[0] = e & 31;
      this._peripheral.ledMatrixState[1] = (e >> 5) & 31;
      this._peripheral.ledMatrixState[2] = (e >> 10) & 31;
      this._peripheral.ledMatrixState[3] = (e >> 15) & 31;
      this._peripheral.ledMatrixState[4] = (e >> 20) & 31;
      this._peripheral.displayMatrix(this._peripheral.ledMatrixState);
    }
    return new Promise((A) => {
      setTimeout(() => {
        A();
      }, 100);
    });
  }
  displayText(A) {
    const e = String(A.TEXT).substring(0, 19);
    if (e.length > 0) {
      this._peripheral.displayText(e);
    }
    const t = (e.length * 6 + 6) * 120;
    return new Promise((A) => {
      setTimeout(() => {
        A();
      }, t);
    });
  }
  displayClear() {
    for (let A = 0; A < 5; A++) {
      this._peripheral.ledMatrixState[A] = 0;
    }
    this._peripheral.displayMatrix(this._peripheral.ledMatrixState);
    return new Promise((A) => {
      setTimeout(() => {
        A();
      }, 100);
    });
  }
  whenTilted(A) {
    return this._isTilted(A.DIRECTION);
  }
  isTilted(A) {
    return this._isTilted(A.DIRECTION);
  }
  getTiltAngle(A) {
    return this._getTiltAngle(A.DIRECTION);
  }
  _isTilted(A) {
    switch (A) {
      case M:
        return (
          Math.abs(this._peripheral.tiltX / 10) >= y.TILT_THRESHOLD ||
          Math.abs(this._peripheral.tiltY / 10) >= y.TILT_THRESHOLD
        );
      default:
        return this._getTiltAngle(A) >= y.TILT_THRESHOLD;
    }
  }
  _getTiltAngle(A) {
    switch (A) {
      case h:
        return Math.round(this._peripheral.tiltY / -10);
      case w:
        return Math.round(this._peripheral.tiltY / 10);
      case C:
        return Math.round(this._peripheral.tiltX / -10);
      case I:
        return Math.round(this._peripheral.tiltX / 10);
      default:
        r.warn(`Unknown tilt direction in _getTiltAngle: ${A}`);
    }
  }
  whenPinConnected(A) {
    const e = parseInt(A.PIN, 10);
    if (!isNaN(e)) {
      return !(e < 0) && !(e > 2) && this._peripheral._checkPinState(e);
    }
  }
}
module.exports = y;
