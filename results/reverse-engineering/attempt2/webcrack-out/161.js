var n = require("./24.js");
var i = {
  debug: 1,
  info: 2,
  warn: 3,
  error: 4,
};
function r() {
  this.enabled = true;
  this.defaultResult = true;
  this.clear();
}
function o(A, e) {
  if (A.n.test) {
    return A.n.test(e);
  } else {
    return A.n == e;
  }
}
n.mixin(r);
r.prototype.allow = function (A, e) {
  this._white.push({
    n: A,
    l: i[e],
  });
  return this;
};
r.prototype.deny = function (A, e) {
  this._black.push({
    n: A,
    l: i[e],
  });
  return this;
};
r.prototype.clear = function () {
  this._white = [];
  this._black = [];
  return this;
};
r.prototype.test = function (A, e) {
  var t;
  var n = Math.max(this._white.length, this._black.length);
  for (t = 0; t < n; t++) {
    if (this._white[t] && o(this._white[t], A) && i[e] >= this._white[t].l) {
      return true;
    }
    if (this._black[t] && o(this._black[t], A) && i[e] <= this._black[t].l) {
      return false;
    }
  }
  return this.defaultResult;
};
r.prototype.write = function (A, e, t) {
  if (!this.enabled || this.test(A, e)) {
    return this.emit("item", A, e, t);
  }
};
module.exports = r;
