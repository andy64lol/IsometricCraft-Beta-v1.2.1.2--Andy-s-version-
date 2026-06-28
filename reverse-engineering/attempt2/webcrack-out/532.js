module.exports = i;
var n = require("./20.js");
function i(A, e, t) {
  if (typeof A != "function") {
    throw TypeError("rpcImpl must be a function");
  }
  n.EventEmitter.call(this);
  this.rpcImpl = A;
  this.requestDelimited = Boolean(e);
  this.responseDelimited = Boolean(t);
}
(i.prototype = Object.create(n.EventEmitter.prototype)).constructor = i;
i.prototype.rpcCall = function A(e, t, i, r, o) {
  if (!r) {
    throw TypeError("request must be specified");
  }
  var s = this;
  if (!o) {
    return n.asPromise(A, s, e, t, i, r);
  }
  if (s.rpcImpl) {
    try {
      return s.rpcImpl(
        e,
        t[s.requestDelimited ? "encodeDelimited" : "encode"](r).finish(),
        function (A, t) {
          if (A) {
            s.emit("error", A, e);
            return o(A);
          }
          if (t !== null) {
            if (!(t instanceof i)) {
              try {
                t = i[s.responseDelimited ? "decodeDelimited" : "decode"](t);
              } catch (A) {
                s.emit("error", A, e);
                return o(A);
              }
            }
            s.emit("data", t, e);
            return o(null, t);
          }
          s.end(true);
        },
      );
    } catch (A) {
      s.emit("error", A, e);
      setTimeout(function () {
        o(A);
      }, 0);
      return;
    }
  } else {
    setTimeout(function () {
      o(Error("already ended"));
    }, 0);
  }
};
i.prototype.end = function (A) {
  if (this.rpcImpl) {
    if (!A) {
      this.rpcImpl(null, null, null);
    }
    this.rpcImpl = null;
    this.emit("end").off();
  }
  return this;
};
