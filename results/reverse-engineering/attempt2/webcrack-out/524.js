function n() {
  this._listeners = Object.create(null);
}
module.exports = n;
n.prototype.on = function (A, e, t) {
  (this._listeners[A] ||= []).push({
    fn: e,
    ctx: t || this,
  });
  return this;
};
n.prototype.off = function (A, e) {
  if (A === undefined) {
    this._listeners = Object.create(null);
  } else if (e === undefined) {
    this._listeners[A] = [];
  } else {
    var t = this._listeners[A];
    if (!t) {
      return this;
    }
    for (var n = 0; n < t.length;) {
      if (t[n].fn === e) {
        t.splice(n, 1);
      } else {
        ++n;
      }
    }
  }
  return this;
};
n.prototype.emit = function (A) {
  var e = this._listeners[A];
  if (e) {
    var t = [];
    for (var n = 1; n < arguments.length;) {
      t.push(arguments[n++]);
    }
    for (n = 0; n < e.length;) {
      e[n].fn.apply(e[n++].ctx, t);
    }
  }
  return this;
};
