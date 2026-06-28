module.exports = function (A, e) {
  if (typeof A == "string" && e[A]) {
    return A;
  }
  var t = [].concat(A || []);
  for (var n = 0, i = t.length; n < i; ++n) {
    for (var r = t[n].split("-"); r.length;) {
      var o = r.join("-");
      if (e[o]) {
        return o;
      }
      r.pop();
    }
  }
};
