function n(A, e) {
  return (
    (function (A) {
      if (Array.isArray(A)) {
        return A;
      }
    })(A) ||
    (function (A, e) {
      var t =
        A == null
          ? null
          : (typeof Symbol != "undefined" && A[Symbol.iterator]) ||
            A["@@iterator"];
      if (t != null) {
        var n;
        var i;
        var r;
        var o;
        var s = [];
        var a = true;
        var B = false;
        try {
          r = (t = t.call(A)).next;
          if (e === 0) {
            if (Object(t) !== t) {
              return;
            }
            a = false;
          } else {
            for (
              ;
              !(a = (n = r.call(t)).done) && (s.push(n.value), s.length !== e);
              a = true
            );
          }
        } catch (A) {
          B = true;
          i = A;
        } finally {
          try {
            if (!a && t.return != null && ((o = t.return()), Object(o) !== o)) {
              return;
            }
          } finally {
            if (B) {
              throw i;
            }
          }
        }
        return s;
      }
    })(A, e) ||
    (function (A, e) {
      if (A) {
        if (typeof A == "string") {
          return i(A, e);
        }
        var t = {}.toString.call(A).slice(8, -1);
        if (t === "Object" && A.constructor) {
          t = A.constructor.name;
        }
        if (t === "Map" || t === "Set") {
          return Array.from(A);
        } else if (
          t === "Arguments" ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ) {
          return i(A, e);
        } else {
          return undefined;
        }
      }
    })(A, e) ||
    (function () {
      throw new TypeError(
        "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
      );
    })()
  );
}
function i(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
const r = require("./5.js");
module.exports = class {
  constructor() {
    this.callbacks = [];
    this.nextResponseId = 0;
  }
  call(A, e) {
    for (
      var t = arguments.length, n = new Array(t > 2 ? t - 2 : 0), i = 2;
      i < t;
      i++
    ) {
      n[i - 2] = arguments[i];
    }
    return this.transferCall(A, e, null, ...n);
  }
  transferCall(A, e, t) {
    try {
      const o = this._getServiceProvider(A);
      const s = o.provider;
      const a = o.isRemote;
      if (s) {
        for (
          var n = arguments.length, i = new Array(n > 3 ? n - 3 : 0), r = 3;
          r < n;
          r++
        ) {
          i[r - 3] = arguments[r];
        }
        if (a) {
          return this._remoteTransferCall(s, A, e, t, ...i);
        }
        const o = s[e].apply(s, i);
        return Promise.resolve(o);
      }
      return Promise.reject(new Error(`Service not found: ${A}`));
    } catch (A) {
      return Promise.reject(A);
    }
  }
  _isRemoteService(A) {
    var e;
    return (
      (e = this._getServiceProvider(A)?.isRemote) !== null &&
      e !== undefined &&
      e
    );
  }
  _remoteCall(A, e, t) {
    for (
      var n = arguments.length, i = new Array(n > 3 ? n - 3 : 0), r = 3;
      r < n;
      r++
    ) {
      i[r - 3] = arguments[r];
    }
    return this._remoteTransferCall(A, e, t, null, ...i);
  }
  _remoteTransferCall(A, e, t, n) {
    for (
      var i = arguments.length, r = new Array(i > 4 ? i - 4 : 0), o = 4;
      o < i;
      o++
    ) {
      r[o - 4] = arguments[o];
    }
    return new Promise((i, o) => {
      const s = this._storeCallbacks(i, o);
      if (r.length > 0 && typeof r[r.length - 1].func == "function") {
        r.pop();
        r.pop();
      }
      if (n) {
        A.postMessage(
          {
            service: e,
            method: t,
            responseId: s,
            args: r,
          },
          n,
        );
      } else {
        A.postMessage({
          service: e,
          method: t,
          responseId: s,
          args: r,
        });
      }
    });
  }
  _storeCallbacks(A, e) {
    const t = this.nextResponseId++;
    this.callbacks[t] = [A, e];
    return t;
  }
  _deliverResponse(A, e) {
    try {
      const t = n(this.callbacks[A], 2);
      const i = t[0];
      const r = t[1];
      delete this.callbacks[A];
      if (e.error) {
        r(e.error);
      } else {
        i(e.result);
      }
    } catch (A) {
      r.error(`Dispatch callback failed: ${A}`);
    }
  }
  _onMessage(A, e) {
    const t = e.data;
    let n;
    t.args = t.args || [];
    if (t.service) {
      n =
        t.service === "dispatch"
          ? this._onDispatchMessage(A, t)
          : this.call(t.service, t.method, ...t.args);
    } else if (t.responseId === undefined) {
      r.error(
        `Dispatch caught malformed message from a worker: ${JSON.stringify(e)}`,
      );
    } else {
      this._deliverResponse(t.responseId, t);
    }
    if (n) {
      if (t.responseId === undefined) {
        r.error(
          `Dispatch message missing required response ID: ${JSON.stringify(e)}`,
        );
      } else {
        n.then(
          (e) =>
            A.postMessage({
              responseId: t.responseId,
              result: e,
            }),
          (e) =>
            A.postMessage({
              responseId: t.responseId,
              error: `${e}`,
            }),
        );
      }
    }
  }
  _getServiceProvider(A) {
    throw new Error(
      `Could not get provider for ${A}: _getServiceProvider not implemented`,
    );
  }
  _onDispatchMessage(A, e) {
    throw new Error(
      `Unimplemented dispatch message handler cannot handle ${e.method} method`,
    );
  }
};
