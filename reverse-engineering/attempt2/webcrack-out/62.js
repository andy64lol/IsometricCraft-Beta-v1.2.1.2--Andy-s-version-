module.exports = class {
  constructor() {
    this._requestID = 0;
    this._openRequests = {};
  }
  sendRemoteRequest(A, e) {
    const t = this._requestID++;
    const n = new Promise((A, e) => {
      this._openRequests[t] = {
        resolve: A,
        reject: e,
      };
    });
    this._sendRequest(A, e, t);
    return n;
  }
  sendRemoteNotification(A, e) {
    this._sendRequest(A, e);
  }
  didReceiveCall() {
    throw new Error("Must override didReceiveCall");
  }
  _sendMessage() {
    throw new Error("Must override _sendMessage");
  }
  _sendRequest(A, e, t) {
    const n = {
      jsonrpc: "2.0",
      method: A,
      params: e,
    };
    if (t !== null) {
      n.id = t;
    }
    this._sendMessage(n);
  }
  _handleMessage(A) {
    if (A.jsonrpc !== "2.0") {
      throw new Error(`Bad or missing JSON-RPC version in message: ${A}`);
    }
    if (A.hasOwnProperty("method")) {
      this._handleRequest(A);
    } else {
      this._handleResponse(A);
    }
  }
  _sendResponse(A, e, t) {
    const n = {
      jsonrpc: "2.0",
      id: A,
    };
    if (t) {
      n.error = t;
    } else {
      n.result = e || null;
    }
    this._sendMessage(n);
  }
  _handleResponse(A) {
    const e = A.result;
    const t = A.error;
    const n = A.id;
    const i = this._openRequests[n];
    delete this._openRequests[n];
    if (i) {
      if (t) {
        i.reject(t);
      } else {
        i.resolve(e);
      }
    }
  }
  _handleRequest(A) {
    const e = A.method;
    const t = A.params;
    const n = A.id;
    const i = this.didReceiveCall(e, t);
    if (n) {
      Promise.resolve(i).then(
        (A) => {
          this._sendResponse(n, A);
        },
        (A) => {
          this._sendResponse(n, null, A);
        },
      );
    }
  }
};
