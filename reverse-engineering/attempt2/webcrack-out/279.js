const n = require("./62.js");
module.exports = class extends n {
  constructor(A, e, t, n, i = null, r) {
    super();
    this._socket = A.getScratchLinkSocket("BT");
    this._socket.setOnOpen(this.requestPeripheral.bind(this));
    this._socket.setOnError(this._handleRequestError.bind(this));
    this._socket.setOnClose(this.handleDisconnectError.bind(this));
    this._socket.setHandleMessage(this._handleMessage.bind(this));
    this._sendMessage = this._socket.sendMessage.bind(this._socket);
    this._availablePeripherals = {};
    this._connectCallback = n;
    this._connected = false;
    this._characteristicDidChangeCallback = null;
    this._resetCallback = i;
    this._discoverTimeoutID = null;
    this._extensionId = e;
    this._peripheralOptions = t;
    this._messageCallback = r;
    this._runtime = A;
    this._socket.open();
  }
  requestPeripheral() {
    this._availablePeripherals = {};
    if (this._discoverTimeoutID) {
      window.clearTimeout(this._discoverTimeoutID);
    }
    this._discoverTimeoutID = window.setTimeout(
      this._handleDiscoverTimeout.bind(this),
      15000,
    );
    this.sendRemoteRequest("discover", this._peripheralOptions).catch((A) =>
      this._handleRequestError(A),
    );
  }
  connectPeripheral(A, e = null) {
    const t = {
      peripheralId: A,
    };
    if (e) {
      t.pin = e;
    }
    this.sendRemoteRequest("connect", t)
      .then(() => {
        this._connected = true;
        this._runtime.emit(this._runtime.constructor.PERIPHERAL_CONNECTED);
        this._connectCallback();
      })
      .catch((A) => {
        this._handleRequestError(A);
      });
  }
  disconnect() {
    this._connected &&= false;
    if (this._socket.isOpen()) {
      this._socket.close();
    }
    if (this._discoverTimeoutID) {
      window.clearTimeout(this._discoverTimeoutID);
    }
    this._runtime.emit(this._runtime.constructor.PERIPHERAL_DISCONNECTED);
  }
  isConnected() {
    return this._connected;
  }
  sendMessage(A) {
    return this.sendRemoteRequest("send", A).catch((A) => {
      this.handleDisconnectError(A);
    });
  }
  didReceiveCall(A, e) {
    switch (A) {
      case "didDiscoverPeripheral":
        this._availablePeripherals[e.peripheralId] = e;
        this._runtime.emit(
          this._runtime.constructor.PERIPHERAL_LIST_UPDATE,
          this._availablePeripherals,
        );
        if (this._discoverTimeoutID) {
          window.clearTimeout(this._discoverTimeoutID);
        }
        break;
      case "userDidPickPeripheral":
        this._availablePeripherals[e.peripheralId] = e;
        this._runtime.emit(
          this._runtime.constructor.USER_PICKED_PERIPHERAL,
          this._availablePeripherals,
        );
        if (this._discoverTimeoutID) {
          window.clearTimeout(this._discoverTimeoutID);
        }
        break;
      case "userDidNotPickPeripheral":
        this._runtime.emit(this._runtime.constructor.PERIPHERAL_SCAN_TIMEOUT);
        if (this._discoverTimeoutID) {
          window.clearTimeout(this._discoverTimeoutID);
        }
        break;
      case "didReceiveMessage":
        this._messageCallback(e);
        break;
      default:
        return "nah";
    }
  }
  handleDisconnectError() {
    if (this._connected) {
      this.disconnect();
      if (this._resetCallback) {
        this._resetCallback();
      }
      this._runtime.emit(
        this._runtime.constructor.PERIPHERAL_CONNECTION_LOST_ERROR,
        {
          message: "Scratch lost connection to",
          extensionId: this._extensionId,
        },
      );
    }
  }
  _handleRequestError() {
    this._runtime.emit(this._runtime.constructor.PERIPHERAL_REQUEST_ERROR, {
      message: "Scratch lost connection to",
      extensionId: this._extensionId,
    });
  }
  _handleDiscoverTimeout() {
    if (this._discoverTimeoutID) {
      window.clearTimeout(this._discoverTimeoutID);
    }
    this._runtime.emit(this._runtime.constructor.PERIPHERAL_SCAN_TIMEOUT);
  }
};
