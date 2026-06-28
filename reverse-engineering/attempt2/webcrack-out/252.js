module.exports = class {
  constructor(A) {
    this._type = A;
    this._onOpen = null;
    this._onClose = null;
    this._onError = null;
    this._handleMessage = null;
    this._ws = null;
  }
  open() {
    if (
      !this._onOpen ||
      !this._onClose ||
      !this._onError ||
      !this._handleMessage
    ) {
      throw new Error(
        "Must set open, close, message and error handlers before calling open on the socket",
      );
    }
    let A;
    switch (this._type) {
      case "BLE":
        A = "scratch/ble";
        break;
      case "BT":
        A = "scratch/bt";
        break;
      default:
        throw new Error(`Unknown ScratchLink socket Type: ${this._type}`);
    }
    const e = (A, e) => {
      e.onopen = e.onerror = null;
      e.close();
      this._ws = A;
      this._ws.onopen = this._onOpen;
      this._ws.onclose = this._onClose;
      this._ws.onerror = this._onError;
      this._ws.onmessage = this._onMessage.bind(this);
    };
    const t = new WebSocket(`ws://127.0.0.1:20111/${A}`);
    const n = new WebSocket(`wss://device-manager.scratch.mit.edu:20110/${A}`);
    const i = setTimeout(() => {
      e(t, n);
      this._ws.onerror(new Event("timeout"));
    }, 15000);
    let r;
    let o;
    t.onopen = (A) => {
      clearTimeout(i);
      e(t, n);
      this._ws.onopen(A);
    };
    n.onopen = (A) => {
      clearTimeout(i);
      e(n, t);
      this._ws.onopen(A);
    };
    const s = () => {
      if (r && o) {
        clearTimeout(i);
        e(t, n);
        this._ws.onerror(r);
      }
    };
    t.onerror = (A) => {
      r = A;
      s();
    };
    n.onerror = (A) => {
      o = A;
      s();
    };
  }
  close() {
    if (this.isOpen()) {
      this._ws.close();
      this._ws = null;
    }
  }
  sendMessage(A) {
    const e = JSON.stringify(A);
    this._ws.send(e);
  }
  setOnOpen(A) {
    this._onOpen = A;
  }
  setOnClose(A) {
    this._onClose = A;
  }
  setOnError(A) {
    this._onError = A;
  }
  setHandleMessage(A) {
    this._handleMessage = A;
  }
  isOpen() {
    return this._ws && this._ws.readyState === this._ws.OPEN;
  }
  _onMessage(A) {
    const e = JSON.parse(A.data);
    this._handleMessage(e);
  }
};
