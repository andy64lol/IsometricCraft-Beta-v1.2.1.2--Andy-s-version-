const n = require("./158.js");
const i = require("./5.js");
module.exports = new (class extends n {
  constructor() {
    super();
    this.services = {};
    this.workerClass = typeof Worker == "undefined" ? null : Worker;
    this.workers = [];
  }
  callSync(A, e) {
    const t = this._getServiceProvider(A);
    const n = t.provider;
    const i = t.isRemote;
    if (n) {
      if (i) {
        throw new Error(
          `Cannot use 'callSync' on remote provider for service ${A}.`,
        );
      }
      for (
        var r = arguments.length, o = new Array(r > 2 ? r - 2 : 0), s = 2;
        s < r;
        s++
      ) {
        o[s - 2] = arguments[s];
      }
      return n[e].apply(n, o);
    }
    throw new Error(`Provider not found for service: ${A}`);
  }
  setServiceSync(A, e) {
    if (this.services.hasOwnProperty(A)) {
      i.warn(`Central dispatch replacing existing service provider for ${A}`);
    }
    this.services[A] = e;
  }
  setService(A, e) {
    try {
      this.setServiceSync(A, e);
      return Promise.resolve();
    } catch (A) {
      return Promise.reject(A);
    }
  }
  addWorker(A) {
    if (this.workers.indexOf(A) === -1) {
      this.workers.push(A);
      A.onmessage = this._onMessage.bind(this, A);
      this._remoteCall(A, "dispatch", "handshake").catch((A) => {
        i.error(`Could not handshake with worker: ${A}`);
      });
    } else {
      i.warn("Central dispatch ignoring attempt to add duplicate worker");
    }
  }
  _getServiceProvider(A) {
    const e = this.services[A];
    return (
      e && {
        provider: e,
        isRemote: Boolean(
          (this.workerClass && e instanceof this.workerClass) || e.isRemote,
        ),
      }
    );
  }
  _onDispatchMessage(A, e) {
    let t;
    switch (e.method) {
      case "setService":
        t = this.setService(e.args[0], A);
        break;
      default:
        i.error(
          `Central dispatch received message for unknown method: ${e.method}`,
        );
    }
    return t;
  }
})();
