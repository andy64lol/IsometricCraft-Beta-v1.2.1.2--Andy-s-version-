module.exports = r;
var n = require("./84.js");
(r.prototype = Object.create(n.prototype)).constructor = r;
var i = require("./20.js");
function r() {
  n.call(this);
}
function o(A, e, t) {
  if (A.length < 40) {
    i.utf8.write(A, e, t);
  } else if (e.utf8Write) {
    e.utf8Write(A, t);
  } else {
    e.write(A, t);
  }
}
r._configure = function () {
  r.alloc = i._Buffer_allocUnsafe;
  r.writeBytesBuffer =
    i.Buffer &&
    i.Buffer.prototype instanceof Uint8Array &&
    i.Buffer.prototype.set.name === "set"
      ? function (A, e, t) {
          e.set(A, t);
        }
      : function (A, e, t) {
          if (A.copy) {
            A.copy(e, t, 0, A.length);
          } else {
            for (var n = 0; n < A.length;) {
              e[t++] = A[n++];
            }
          }
        };
};
r.prototype.bytes = function (A) {
  if (i.isString(A)) {
    A = i._Buffer_from(A, "base64");
  }
  var e = A.length >>> 0;
  this.uint32(e);
  if (e) {
    this._push(r.writeBytesBuffer, e, A);
  }
  return this;
};
r.prototype.string = function (A) {
  var e = i.Buffer.byteLength(A);
  this.uint32(e);
  if (e) {
    this._push(o, e, A);
  }
  return this;
};
r._configure();
