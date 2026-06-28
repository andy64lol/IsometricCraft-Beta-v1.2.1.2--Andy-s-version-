const n = ["url"];
class i {
  constructor() {
    this._workerSupport = {
      fetch: typeof fetch != "undefined",
    };
    this._supportError = null;
    this.worker = null;
    this.jobs = {};
    try {
      if (this.isGetSupported) {
        const A = require("./515.js");
        this.worker = new A();
        this.worker.addEventListener("message", (A) => {
          let e = A.data;
          if (e.support) {
            this._workerSupport = e.support;
          } else {
            for (const A of e) {
              if (this.jobs[A.id]) {
                if (A.error) {
                  this.jobs[A.id].reject(A.error);
                } else {
                  this.jobs[A.id].resolve(A.buffer);
                }
                delete this.jobs[A.id];
              }
            }
          }
        });
      }
    } catch (A) {
      this._supportError = A;
    }
  }
  get isGetSupported() {
    return (
      typeof Worker != "undefined" &&
      this._workerSupport.fetch &&
      !this._supportError
    );
  }
  get(A) {
    let e = A.url;
    let t = (function (A, e) {
      if (A == null) {
        return {};
      }
      var t;
      var n;
      var i = (function (A, e) {
        if (A == null) {
          return {};
        }
        var t = {};
        for (var n in A) {
          if ({}.hasOwnProperty.call(A, n)) {
            if (e.indexOf(n) !== -1) {
              continue;
            }
            t[n] = A[n];
          }
        }
        return t;
      })(A, e);
      if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(A);
        for (n = 0; n < r.length; n++) {
          t = r[n];
          if (e.indexOf(t) === -1 && {}.propertyIsEnumerable.call(A, t)) {
            i[t] = A[t];
          }
        }
      }
      return i;
    })(A, n);
    return new Promise((A, n) => {
      const i = Math.random().toString(16).substring(2);
      this.worker.postMessage({
        id: i,
        url: e,
        options: Object.assign(
          {
            method: "GET",
          },
          t,
        ),
      });
      this.jobs[i] = {
        id: i,
        resolve: A,
        reject: n,
      };
    }).then((A) => (A ? new Uint8Array(A) : null));
  }
  get isSendSupported() {
    return false;
  }
  send() {
    throw new Error("Not implemented.");
  }
  static get instance() {
    this._instance ||= new i();
    return this._instance;
  }
}
module.exports = class {
  constructor() {
    this.inner = i.instance;
  }
  get isGetSupported() {
    return this.inner.isGetSupported;
  }
  get(A) {
    return this.inner.get(A);
  }
  get isSendSupported() {
    return false;
  }
  send() {
    throw new Error("Not implemented.");
  }
};
