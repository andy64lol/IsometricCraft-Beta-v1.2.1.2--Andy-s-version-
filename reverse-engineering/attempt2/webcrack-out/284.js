const n = require("./26.js");
module.exports = class {
  constructor(A, e) {
    let t = e.service;
    let n = e.commandChar;
    let i = e.responseChar;
    this.socket = A;
    this._service = t;
    this._commandChar = n;
    this._responseChar = i;
    this._onResponse = this._onResponse.bind(this);
    this._deviceOnResponse = null;
  }
  get godirectAdapter() {
    return true;
  }
  writeCommand(A) {
    const e = n.uint8ArrayToBase64(A);
    return this.socket.write(this._service, this._commandChar, e, "base64");
  }
  setup(A) {
    let e = A.onResponse;
    this._deviceOnResponse = e;
    return this.socket.startNotifications(
      this._service,
      this._responseChar,
      this._onResponse,
    );
  }
  _onResponse(A) {
    const e = n.base64ToUint8Array(A);
    const t = new DataView(e.buffer);
    return this._deviceOnResponse(t);
  }
};
