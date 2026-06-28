const n = require("./3.js");
const i = require("./1.js");
const r = require("./2.js");
const o = require("./4.js");
const s = require("./9.js");
const a = require("./279.js");
const B = require("./26.js");
const c = require("./6.js");
const g = require("./63.js");
const E = require("./5.js");
const Q = 129;
const u = 130;
const l = 131;
const h = 225;
const w = 32;
const C = 96;
const I = 0;
const M = 128;
const d = 2;
const p = 175;
const m = 163;
const f = 179;
const F = 148;
const D = 1;
const Y = 0;
const N = 152;
const y = 157;
const U = 0;
const T = 0;
const x = 1;
const R = 50;
const G = 0;
const b = 32;
const S = {
  29: "color",
  30: "ultrasonic",
  32: "gyro",
  16: "touch",
  8: "mediumMotor",
  7: "largeMotor",
  126: "none",
  125: "none",
};
const H = {
  touch: 0,
  color: 1,
  ultrasonic: 1,
  none: 0,
};
const v = {
  touch: "button",
  color: "brightness",
  ultrasonic: "distance",
};
class k {
  constructor(A, e, t) {
    this._parent = A;
    this._index = e;
    this._type = t;
    this._direction = 1;
    this._power = 50;
    this._position = 0;
    this._commandID = null;
    this._coastDelay = 1000;
  }
  get type() {
    return this._type;
  }
  set type(A) {
    this._type = A;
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
    this._power = A;
  }
  get position() {
    return this._position;
  }
  set position(A) {
    let e = A[0] + A[1] * 256 + A[2] * 256 * 256 + A[3] * 256 * 256 * 256;
    if (e > 2147483647) {
      e -= 4294967296;
    }
    this._position = e;
  }
  turnOnFor(A) {
    if (this._power === 0) {
      return;
    }
    const e = this._portMask(this._index);
    let t = A;
    let n = this._power * this._direction;
    const i = R;
    let r = [];
    r[0] = p;
    if (n < 0) {
      n *= -1;
      t *= -1;
    }
    const o = t < 0 ? 256 - n : n;
    t = Math.abs(t);
    let s = i;
    let a = i;
    let B = t - i * 2;
    if (B < 0) {
      s = Math.floor(t / 2);
      B = 0;
      a = t - s;
    }
    const c = this._runValues(B);
    r = r.concat([U, e, Q, o & 255, Q, s]).concat(c.concat([Q, a, x]));
    const g = this._parent.generateCommand(M, r);
    this._parent.send(g);
    this.coastAfter(A);
  }
  coastAfter(A) {
    if (this._power === 0) {
      return;
    }
    const e = s();
    this._commandID = e;
    setTimeout(() => {
      if (this._commandID === e) {
        this.coast();
        this._commandID = null;
      }
    }, A + this._coastDelay);
  }
  coast() {
    if (this._power === 0) {
      return;
    }
    const A = this._parent.generateCommand(M, [
      m,
      U,
      this._portMask(this._index),
      T,
    ]);
    this._parent.send(A, false);
  }
  _runValues(A) {
    if (A < 32767) {
      return [u, A & 255, (A >> 8) & 255];
    } else {
      return [l, A & 255, (A >> 8) & 255, (A >> 16) & 255, (A >> 24) & 255];
    }
  }
  _portMask(A) {
    return Math.pow(2, A);
  }
}
class j {
  constructor(A, e) {
    this._runtime = A;
    this._runtime.on("PROJECT_STOP_ALL", this.stopAll.bind(this));
    this._extensionId = e;
    this._sensorPorts = [];
    this._motorPorts = [];
    this._sensors = {
      distance: 0,
      brightness: 0,
      buttons: [0, 0, 0, 0],
    };
    this._motors = [null, null, null, null];
    this._pollingInterval = 150;
    this._pollingIntervalID = null;
    this._pollingCounter = 0;
    this._bt = null;
    this._runtime.registerPeripheralExtension(e, this);
    this._rateLimiter = new g(40);
    this.reset = this.reset.bind(this);
    this._onConnect = this._onConnect.bind(this);
    this._onMessage = this._onMessage.bind(this);
    this._pollValues = this._pollValues.bind(this);
  }
  get distance() {
    let A = this._sensors.distance > 100 ? 100 : this._sensors.distance;
    A = A < 0 ? 0 : A;
    A = Math.round(A * 100) / 100;
    return A;
  }
  get brightness() {
    return this._sensors.brightness;
  }
  motor(A) {
    return this._motors[A];
  }
  isButtonPressed(A) {
    return this._sensors.buttons[A] === 1;
  }
  beep(A, e) {
    const t = this.generateCommand(M, [F, D, Q, 2, u, A, A >> 8, u, e, e >> 8]);
    this.send(t);
  }
  stopAll() {
    this.stopAllMotors();
    this.stopSound();
  }
  stopSound() {
    const A = this.generateCommand(M, [F, Y]);
    this.send(A, false);
  }
  stopAllMotors() {
    this._motors.forEach((A) => {
      if (A) {
        A.coast();
      }
    });
  }
  scan() {
    if (this._bt) {
      this._bt.disconnect();
    }
    this._bt = new a(
      this._runtime,
      this._extensionId,
      {
        majorDeviceClass: 8,
        minorDeviceClass: 1,
      },
      this._onConnect,
      this.reset,
      this._onMessage,
    );
  }
  connect(A) {
    if (this._bt) {
      this._bt.connectPeripheral(A, "1234");
    }
  }
  disconnect() {
    if (this._bt) {
      this._bt.disconnect();
    }
    this.reset();
  }
  reset() {
    this._sensorPorts = [];
    this._motorPorts = [];
    this._sensors = {
      distance: 0,
      brightness: 0,
      buttons: [0, 0, 0, 0],
    };
    this._motors = [null, null, null, null];
    if (this._pollingIntervalID) {
      window.clearInterval(this._pollingIntervalID);
      this._pollingIntervalID = null;
    }
  }
  isConnected() {
    let A = false;
    if (this._bt) {
      A = this._bt.isConnected();
    }
    return A;
  }
  send(A) {
    let e =
      !(arguments.length > 1) || arguments[1] === undefined || arguments[1];
    if (this.isConnected()) {
      if (e && !this._rateLimiter.okayToSend()) {
        return Promise.resolve();
      } else {
        return this._bt.sendMessage({
          message: B.uint8ArrayToBase64(A),
          encoding: "base64",
        });
      }
    } else {
      return Promise.resolve();
    }
  }
  generateCommand(A, e, t = 0) {
    let n = [];
    n[2] = 0;
    n[3] = 0;
    n[4] = A;
    n[5] = t & 255;
    n[6] = t >> 8 && 255;
    n = n.concat(e);
    const i = n.length - 2;
    n[0] = i & 255;
    n[1] = i >> 8 && 255;
    return n;
  }
  _onConnect() {
    this._pollingIntervalID = window.setInterval(
      this._pollValues,
      this._pollingInterval,
    );
  }
  _pollValues() {
    if (!this.isConnected()) {
      window.clearInterval(this._pollingIntervalID);
      return;
    }
    const A = [];
    let e = 0;
    let t = 0;
    if (this._pollingCounter % 20 == 0) {
      A[0] = N;
      A[1] = Q;
      A[2] = b;
      A[3] = C;
      A[4] = h;
      A[5] = w;
      e = 33;
      this._updateDevices = true;
    } else {
      let n = 0;
      for (let e = 0; e < 4; e++) {
        if (this._sensorPorts[e] !== "none") {
          A[n + 0] = y;
          A[n + 1] = U;
          A[n + 2] = e;
          A[n + 3] = G;
          A[n + 4] = H[this._sensorPorts[e]];
          A[n + 5] = h;
          A[n + 6] = t * 4;
          n += 7;
        }
        t++;
      }
      for (let e = 0; e < 4; e++) {
        A[n + 0] = f;
        A[n + 1] = U;
        A[n + 2] = e;
        A[n + 3] = h;
        A[n + 4] = t * 4;
        n += 5;
        t++;
      }
      e = t * 4;
    }
    const n = this.generateCommand(I, A, e);
    this.send(n);
    this._pollingCounter++;
  }
  _onMessage(A) {
    const e = A.message;
    const t = B.base64ToUint8Array(e);
    if (t[4] === d) {
      if (this._updateDevices) {
        for (let A = 0; A < 4; A++) {
          const e = S[t[A + 5]];
          this._sensorPorts[A] = e || "none";
        }
        for (let A = 0; A < 4; A++) {
          const e = S[t[A + 21]];
          this._motorPorts[A] = e || "none";
        }
        for (let A = 0; A < 4; A++) {
          const e = this._motorPorts[A];
          if (e !== "none" && !this._motors[A]) {
            this._motors[A] = new k(this, A, e);
          }
          if (e === "none" && this._motors[A]) {
            this._motors[A] = null;
          }
        }
        this._updateDevices = false;
      } else if (
        !this._sensorPorts.includes(undefined) &&
        !this._motorPorts.includes(undefined)
      ) {
        let A = 5;
        for (let e = 0; e < 4; e++) {
          const n = new Uint8Array([t[A], t[A + 1], t[A + 2], t[A + 3]]).buffer;
          const i = new DataView(n).getFloat32(0, true);
          if (v[this._sensorPorts[e]] === "button") {
            this._sensors.buttons[e] = i || 0;
          } else if (v[this._sensorPorts[e]]) {
            this._sensors[v[this._sensorPorts[e]]] = i || 0;
          }
          A += 4;
        }
        for (let e = 0; e < 4; e++) {
          const n = [t[A], t[A + 1], t[A + 2], t[A + 3]];
          if (this._motors[e]) {
            this._motors[e].position = n;
          }
          A += 4;
        }
      }
    }
  }
}
const J = ["A", "B", "C", "D"];
const z = ["1", "2", "3", "4"];
class L {
  static get EXTENSION_ID() {
    return "ev3";
  }
  constructor(A) {
    this.runtime = A;
    this._peripheral = new j(this.runtime, L.EXTENSION_ID);
    this._playNoteForPicker = this._playNoteForPicker.bind(this);
    this.runtime.on("PLAY_NOTE", this._playNoteForPicker);
  }
  getInfo() {
    return {
      id: L.EXTENSION_ID,
      name: "LEGO EV3",
      blockIconURI:
        "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iNDBweCIgaGVpZ2h0PSI0MHB4IiB2aWV3Qm94PSIwIDAgNDAgNDAiIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+CiAgICA8IS0tIEdlbmVyYXRvcjogU2tldGNoIDUwLjIgKDU1MDQ3KSAtIGh0dHA6Ly93d3cuYm9oZW1pYW5jb2RpbmcuY29tL3NrZXRjaCAtLT4KICAgIDx0aXRsZT5ldjMtYmxvY2staWNvbjwvdGl0bGU+CiAgICA8ZGVzYz5DcmVhdGVkIHdpdGggU2tldGNoLjwvZGVzYz4KICAgIDxkZWZzPjwvZGVmcz4KICAgIDxnIGlkPSJldjMtYmxvY2staWNvbiIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGcgaWQ9ImV2MyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNS41MDAwMDAsIDMuNTAwMDAwKSIgZmlsbC1ydWxlPSJub256ZXJvIj4KICAgICAgICAgICAgPHJlY3QgaWQ9IlJlY3RhbmdsZS1wYXRoIiBzdHJva2U9IiM3Qzg3QTUiIGZpbGw9IiNGRkZGRkYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgeD0iMC41IiB5PSIzLjU5IiB3aWR0aD0iMjgiIGhlaWdodD0iMjUuODEiIHJ4PSIxIj48L3JlY3Q+CiAgICAgICAgICAgIDxyZWN0IGlkPSJSZWN0YW5nbGUtcGF0aCIgc3Ryb2tlPSIjN0M4N0E1IiBmaWxsPSIjRTZFN0U4IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHg9IjIuNSIgeT0iMC41IiB3aWR0aD0iMjQiIGhlaWdodD0iMzIiIHJ4PSIxIj48L3JlY3Q+CiAgICAgICAgICAgIDxyZWN0IGlkPSJSZWN0YW5nbGUtcGF0aCIgc3Ryb2tlPSIjN0M4N0E1IiBmaWxsPSIjRkZGRkZGIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHg9IjIuNSIgeT0iMTQuNSIgd2lkdGg9IjI0IiBoZWlnaHQ9IjEzIj48L3JlY3Q+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik0xNC41LDEwLjUgTDE0LjUsMTQuNSIgaWQ9IlNoYXBlIiBzdHJva2U9IiM3Qzg3QTUiIGZpbGw9IiNFNkU3RTgiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PC9wYXRoPgogICAgICAgICAgICA8cmVjdCBpZD0iUmVjdGFuZ2xlLXBhdGgiIGZpbGw9IiM0MTQ3NTciIHg9IjQuNSIgeT0iMi41IiB3aWR0aD0iMjAiIGhlaWdodD0iMTAiIHJ4PSIxIj48L3JlY3Q+CiAgICAgICAgICAgIDxyZWN0IGlkPSJSZWN0YW5nbGUtcGF0aCIgZmlsbD0iIzdDODdBNSIgb3BhY2l0eT0iMC41IiB4PSIxMy41IiB5PSIyMC4xMyIgd2lkdGg9IjIiIGhlaWdodD0iMiIgcng9IjAuNSI+PC9yZWN0PgogICAgICAgICAgICA8cGF0aCBkPSJNOS4wNiwyMC4xMyBMMTAuNTYsMjAuMTMgQzEwLjgzNjE0MjQsMjAuMTMgMTEuMDYsMjAuMzUzODU3NiAxMS4wNiwyMC42MyBMMTEuMDYsMjEuNjMgQzExLjA2LDIxLjkwNjE0MjQgMTAuODM2MTQyNCwyMi4xMyAxMC41NiwyMi4xMyBMOS4wNiwyMi4xMyBDOC41MDc3MTUyNSwyMi4xMyA4LjA2LDIxLjY4MjI4NDcgOC4wNiwyMS4xMyBDOC4wNiwyMC41Nzc3MTUzIDguNTA3NzE1MjUsMjAuMTMgOS4wNiwyMC4xMyBaIiBpZD0iU2hhcGUiIGZpbGw9IiM3Qzg3QTUiIG9wYWNpdHk9IjAuNSI+PC9wYXRoPgogICAgICAgICAgICA8cGF0aCBkPSJNMTguOTEsMjAuMTMgTDIwLjQyLDIwLjEzIEMyMC42OTYxNDI0LDIwLjEzIDIwLjkyLDIwLjM1Mzg1NzYgMjAuOTIsMjAuNjMgTDIwLjkyLDIxLjYzIEMyMC45MiwyMS45MDYxNDI0IDIwLjY5NjE0MjQsMjIuMTMgMjAuNDIsMjIuMTMgTDE4LjkyLDIyLjEzIEMxOC4zNjc3MTUzLDIyLjEzIDE3LjkyLDIxLjY4MjI4NDcgMTcuOTIsMjEuMTMgQzE3LjkxOTk3MjYsMjAuNTgxNTk3IDE4LjM2MTYyNDUsMjAuMTM1NDg0IDE4LjkxLDIwLjEzIFoiIGlkPSJTaGFwZSIgZmlsbD0iIzdDODdBNSIgb3BhY2l0eT0iMC41IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxOS40MjAwMDAsIDIxLjEzMDAwMCkgcm90YXRlKC0xODAuMDAwMDAwKSB0cmFuc2xhdGUoLTE5LjQyMDAwMCwgLTIxLjEzMDAwMCkgIj48L3BhdGg+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik04LjIzLDE3LjUgTDUsMTcuNSBDNC43MjM4NTc2MywxNy41IDQuNSwxNy4yNzYxNDI0IDQuNSwxNyBMNC41LDE0LjUgTDEwLjUsMTQuNSBMOC42NSwxNy4yOCBDOC41NTQ2Njk2MSwxNy40MTc5MDgyIDguMzk3NjUwMDYsMTcuNTAwMTU2NiA4LjIzLDE3LjUgWiIgaWQ9IlNoYXBlIiBmaWxsPSIjN0M4N0E1IiBvcGFjaXR5PSIwLjUiPjwvcGF0aD4KICAgICAgICAgICAgPHBhdGggZD0iTTE4LjE1LDE4Ljg1IEwxNy42NSwxOS4zNSBDMTcuNTUyMzQxNiwxOS40NDQwNzU2IDE3LjQ5ODAzMzksMTkuNTc0NDE0MiAxNy41LDE5LjcxIEwxNy41LDIwIEMxNy41LDIwLjI3NjE0MjQgMTcuMjc2MTQyNCwyMC41IDE3LDIwLjUgTDE2LjUsMjAuNSBDMTYuMjIzODU3NiwyMC41IDE2LDIwLjI3NjE0MjQgMTYsMjAgQzE2LDE5LjcyMzg1NzYgMTUuNzc2MTQyNCwxOS41IDE1LjUsMTkuNSBMMTMuNSwxOS41IEMxMy4yMjM4NTc2LDE5LjUgMTMsMTkuNzIzODU3NiAxMywyMCBDMTMsMjAuMjc2MTQyNCAxMi43NzYxNDI0LDIwLjUgMTIuNSwyMC41IEwxMiwyMC41IEMxMS43MjM4NTc2LDIwLjUgMTEuNSwyMC4yNzYxNDI0IDExLjUsMjAgTDExLjUsMTkuNzEgQzExLjUwMTk2NjEsMTkuNTc0NDE0MiAxMS40NDc2NTg0LDE5LjQ0NDA3NTYgMTEuMzUsMTkuMzUgTDEwLjg1LDE4Ljg1IEMxMC42NTgyMTY3LDE4LjY1MjE4NjMgMTAuNjU4MjE2NywxOC4zMzc4MTM3IDEwLjg1LDE4LjE0IEwxMi4zNiwxNi42NSBDMTIuNDUwMjgwMywxNi41NTI4NjE3IDEyLjU3NzM5NjEsMTYuNDk4MzgzNSAxMi43MSwxNi41IEwxNi4yOSwxNi41IEMxNi40MjI2MDM5LDE2LjQ5ODM4MzUgMTYuNTQ5NzE5NywxNi41NTI4NjE3IDE2LjY0LDE2LjY1IEwxOC4xNSwxOC4xNCBDMTguMzQxNzgzMywxOC4zMzc4MTM3IDE4LjM0MTc4MzMsMTguNjUyMTg2MyAxOC4xNSwxOC44NSBaIiBpZD0iU2hhcGUiIGZpbGw9IiM3Qzg3QTUiIG9wYWNpdHk9IjAuNSI+PC9wYXRoPgogICAgICAgICAgICA8cGF0aCBkPSJNMTAuODUsMjMuNDUgTDExLjM1LDIyLjk1IEMxMS40NDc2NTg0LDIyLjg1NTkyNDQgMTEuNTAxOTY2MSwyMi43MjU1ODU4IDExLjUsMjIuNTkgTDExLjUsMjIuMyBDMTEuNSwyMi4wMjM4NTc2IDExLjcyMzg1NzYsMjEuOCAxMiwyMS44IEwxMi41LDIxLjggQzEyLjc3NjE0MjQsMjEuOCAxMywyMi4wMjM4NTc2IDEzLDIyLjMgQzEzLDIyLjU3NjE0MjQgMTMuMjIzODU3NiwyMi44IDEzLjUsMjIuOCBMMTUuNSwyMi44IEMxNS43NzYxNDI0LDIyLjggMTYsMjIuNTc2MTQyNCAxNiwyMi4zIEMxNiwyMi4wMjM4NTc2IDE2LjIyMzg1NzYsMjEuOCAxNi41LDIxLjggTDE3LDIxLjggQzE3LjI3NjE0MjQsMjEuOCAxNy41LDIyLjAyMzg1NzYgMTcuNSwyMi4zIEwxNy41LDIyLjU5IEMxNy40OTgwMzM5LDIyLjcyNTU4NTggMTcuNTUyMzQxNiwyMi44NTU5MjQ0IDE3LjY1LDIyLjk1IEwxOC4xNSwyMy40NSBDMTguMzQwNTcxNCwyMy42NDQ0MjE4IDE4LjM0MDU3MTQsMjMuOTU1NTc4MiAxOC4xNSwyNC4xNSBMMTYuNjQsMjUuNjUgQzE2LjU0OTcxOTcsMjUuNzQ3MTM4MyAxNi40MjI2MDM5LDI1LjgwMTYxNjUgMTYuMjksMjUuOCBMMTIuNzEsMjUuOCBDMTIuNTc3Mzk2MSwyNS44MDE2MTY1IDEyLjQ1MDI4MDMsMjUuNzQ3MTM4MyAxMi4zNiwyNS42NSBMMTAuODUsMjQuMTUgQzEwLjY1OTQyODYsMjMuOTU1NTc4MiAxMC42NTk0Mjg2LDIzLjY0NDQyMTggMTAuODUsMjMuNDUgWiIgaWQ9IlNoYXBlIiBmaWxsPSIjN0M4N0E1IiBvcGFjaXR5PSIwLjUiPjwvcGF0aD4KICAgICAgICAgICAgPHBhdGggZD0iTTIxLjUsMjcuNSBMMjYuNSwyNy41IEwyNi41LDMxLjUgQzI2LjUsMzIuMDUyMjg0NyAyNi4wNTIyODQ3LDMyLjUgMjUuNSwzMi41IEwyMS41LDMyLjUgTDIxLjUsMjcuNSBaIiBpZD0iU2hhcGUiIHN0cm9rZT0iI0NDNEMyMyIgZmlsbD0iI0YxNUEyOSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48L3BhdGg+CiAgICAgICAgPC9nPgogICAgPC9nPgo8L3N2Zz4=",
      showStatusButton: true,
      blocks: [
        {
          opcode: "motorTurnClockwise",
          text: o({
            id: "ev3.motorTurnClockwise",
            default: "motor [PORT] turn this way for [TIME] seconds",
            description: "turn a motor clockwise for some time",
          }),
          blockType: i.COMMAND,
          arguments: {
            PORT: {
              type: n.STRING,
              menu: "motorPorts",
              defaultValue: 0,
            },
            TIME: {
              type: n.NUMBER,
              defaultValue: 1,
            },
          },
        },
        {
          opcode: "motorTurnCounterClockwise",
          text: o({
            id: "ev3.motorTurnCounterClockwise",
            default: "motor [PORT] turn that way for [TIME] seconds",
            description: "turn a motor counter-clockwise for some time",
          }),
          blockType: i.COMMAND,
          arguments: {
            PORT: {
              type: n.STRING,
              menu: "motorPorts",
              defaultValue: 0,
            },
            TIME: {
              type: n.NUMBER,
              defaultValue: 1,
            },
          },
        },
        {
          opcode: "motorSetPower",
          text: o({
            id: "ev3.motorSetPower",
            default: "motor [PORT] set power [POWER] %",
            description: "set a motor's power to some value",
          }),
          blockType: i.COMMAND,
          arguments: {
            PORT: {
              type: n.STRING,
              menu: "motorPorts",
              defaultValue: 0,
            },
            POWER: {
              type: n.NUMBER,
              defaultValue: 100,
            },
          },
        },
        {
          opcode: "getMotorPosition",
          text: o({
            id: "ev3.getMotorPosition",
            default: "motor [PORT] position",
            description: "get the measured degrees a motor has turned",
          }),
          blockType: i.REPORTER,
          arguments: {
            PORT: {
              type: n.STRING,
              menu: "motorPorts",
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "whenButtonPressed",
          text: o({
            id: "ev3.whenButtonPressed",
            default: "when button [PORT] pressed",
            description: "when a button connected to a port is pressed",
          }),
          blockType: i.HAT,
          arguments: {
            PORT: {
              type: n.STRING,
              menu: "sensorPorts",
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "whenDistanceLessThan",
          text: o({
            id: "ev3.whenDistanceLessThan",
            default: "when distance < [DISTANCE]",
            description:
              "when the value measured by the distance sensor is less than some value",
          }),
          blockType: i.HAT,
          arguments: {
            DISTANCE: {
              type: n.NUMBER,
              defaultValue: 5,
            },
          },
        },
        {
          opcode: "whenBrightnessLessThan",
          text: o({
            id: "ev3.whenBrightnessLessThan",
            default: "when brightness < [DISTANCE]",
            description:
              "when value measured by brightness sensor is less than some value",
          }),
          blockType: i.HAT,
          arguments: {
            DISTANCE: {
              type: n.NUMBER,
              defaultValue: 50,
            },
          },
        },
        {
          opcode: "buttonPressed",
          text: o({
            id: "ev3.buttonPressed",
            default: "button [PORT] pressed?",
            description: "is a button on some port pressed?",
          }),
          blockType: i.BOOLEAN,
          arguments: {
            PORT: {
              type: n.STRING,
              menu: "sensorPorts",
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "getDistance",
          text: o({
            id: "ev3.getDistance",
            default: "distance",
            description: "gets measured distance",
          }),
          blockType: i.REPORTER,
        },
        {
          opcode: "getBrightness",
          text: o({
            id: "ev3.getBrightness",
            default: "brightness",
            description: "gets measured brightness",
          }),
          blockType: i.REPORTER,
        },
        {
          opcode: "beep",
          text: o({
            id: "ev3.beepNote",
            default: "beep note [NOTE] for [TIME] secs",
            description: "play some note on EV3 for some time",
          }),
          blockType: i.COMMAND,
          arguments: {
            NOTE: {
              type: n.NOTE,
              defaultValue: 60,
            },
            TIME: {
              type: n.NUMBER,
              defaultValue: 0.5,
            },
          },
        },
      ],
      menus: {
        motorPorts: {
          acceptReporters: true,
          items: this._formatMenu(J),
        },
        sensorPorts: {
          acceptReporters: true,
          items: this._formatMenu(z),
        },
      },
    };
  }
  motorTurnClockwise(A) {
    const e = r.toNumber(A.PORT);
    let t = r.toNumber(A.TIME) * 1000;
    t = c.clamp(t, 0, 15000);
    return new Promise((A) => {
      this._forEachMotor(e, (A) => {
        const e = this._peripheral.motor(A);
        if (e) {
          e.direction = 1;
          e.turnOnFor(t);
        }
      });
      setTimeout(A, t);
    });
  }
  motorTurnCounterClockwise(A) {
    const e = r.toNumber(A.PORT);
    let t = r.toNumber(A.TIME) * 1000;
    t = c.clamp(t, 0, 15000);
    return new Promise((A) => {
      this._forEachMotor(e, (A) => {
        const e = this._peripheral.motor(A);
        if (e) {
          e.direction = -1;
          e.turnOnFor(t);
        }
      });
      setTimeout(A, t);
    });
  }
  motorSetPower(A) {
    const e = r.toNumber(A.PORT);
    const t = c.clamp(r.toNumber(A.POWER), 0, 100);
    this._forEachMotor(e, (A) => {
      const e = this._peripheral.motor(A);
      if (e) {
        e.power = t;
      }
    });
  }
  getMotorPosition(A) {
    const e = r.toNumber(A.PORT);
    if (![0, 1, 2, 3].includes(e)) {
      return;
    }
    const t = this._peripheral.motor(e);
    let n = 0;
    if (t) {
      n = c.wrapClamp(t.position, 0, 360);
    }
    return n;
  }
  whenButtonPressed(A) {
    const e = r.toNumber(A.PORT);
    if ([0, 1, 2, 3].includes(e)) {
      return this._peripheral.isButtonPressed(e);
    }
  }
  whenDistanceLessThan(A) {
    const e = c.clamp(r.toNumber(A.DISTANCE), 0, 100);
    return this._peripheral.distance < e;
  }
  whenBrightnessLessThan(A) {
    const e = c.clamp(r.toNumber(A.DISTANCE), 0, 100);
    return this._peripheral.brightness < e;
  }
  buttonPressed(A) {
    const e = r.toNumber(A.PORT);
    if ([0, 1, 2, 3].includes(e)) {
      return this._peripheral.isButtonPressed(e);
    }
  }
  getDistance() {
    return this._peripheral.distance;
  }
  getBrightness() {
    return this._peripheral.brightness;
  }
  _playNoteForPicker(A, e) {
    if (e === this.getInfo().name) {
      this.beep({
        NOTE: A,
        TIME: 0.25,
      });
    }
  }
  beep(A) {
    const e = c.clamp(r.toNumber(A.NOTE), 47, 99);
    let t = r.toNumber(A.TIME) * 1000;
    t = c.clamp(t, 0, 3000);
    if (t !== 0) {
      return new Promise((A) => {
        const n = Math.pow(2, (e - 69 + 12) / 12) * 440;
        this._peripheral.beep(n, t);
        setTimeout(A, t);
      });
    }
  }
  _forEachMotor(A, e) {
    let t;
    switch (A) {
      case 0:
        t = [0];
        break;
      case 1:
        t = [1];
        break;
      case 2:
        t = [2];
        break;
      case 3:
        t = [3];
        break;
      default:
        E.warn(`Invalid motor ID: ${A}`);
        t = [];
    }
    for (const A of t) {
      e(A);
    }
  }
  _formatMenu(A) {
    const e = [];
    for (let t = 0; t < A.length; t++) {
      const n = {
        text: A[t],
      };
      n.value = t.toString();
      e.push(n);
    }
    return e;
  }
}
module.exports = L;
