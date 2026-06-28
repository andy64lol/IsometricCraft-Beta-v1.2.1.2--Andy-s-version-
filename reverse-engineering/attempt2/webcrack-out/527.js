module.exports = function (A, e, t) {
  var n = t || 8192;
  var i = n >>> 1;
  var r = null;
  var o = n;
  return function (t) {
    if (t < 1 || t > i) {
      return A(t);
    }
    if (o + t > n) {
      r = A(n);
      o = 0;
    }
    var s = e.call(r, o, (o += t));
    if (o & 7) {
      o = 1 + (o | 7);
    }
    return s;
  };
};
