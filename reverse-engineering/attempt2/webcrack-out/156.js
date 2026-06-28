var A = require("./14.js");
var n =
  (A !== undefined && A) || (typeof self != "undefined" && self) || window;
var i = Function.prototype.apply;
function r(A, e) {
  this._id = A;
  this._clearFn = e;
}
exports.setTimeout = function () {
  return new r(i.call(setTimeout, n, arguments), clearTimeout);
};
exports.setInterval = function () {
  return new r(i.call(setInterval, n, arguments), clearInterval);
};
exports.clearTimeout = exports.clearInterval = function (A) {
  if (A) {
    A.close();
  }
};
r.prototype.unref = r.prototype.ref = function () {};
r.prototype.close = function () {
  this._clearFn.call(n, this._id);
};
exports.enroll = function (A, e) {
  clearTimeout(A._idleTimeoutId);
  A._idleTimeout = e;
};
exports.unenroll = function (A) {
  clearTimeout(A._idleTimeoutId);
  A._idleTimeout = -1;
};
exports._unrefActive = exports.active = function (A) {
  clearTimeout(A._idleTimeoutId);
  var e = A._idleTimeout;
  if (e >= 0) {
    A._idleTimeoutId = setTimeout(function () {
      if (A._onTimeout) {
        A._onTimeout();
      }
    }, e);
  }
};
require("./157.js");
exports.setImmediate =
  (typeof self != "undefined" && self.setImmediate) ||
  (A !== undefined && A.setImmediate) ||
  (this && this.setImmediate);
exports.clearImmediate =
  (typeof self != "undefined" && self.clearImmediate) ||
  (A !== undefined && A.clearImmediate) ||
  (this && this.clearImmediate);
