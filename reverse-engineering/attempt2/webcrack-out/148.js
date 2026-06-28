module.exports = function (A) {
  var e = [];
  e.toString = function () {
    return this.map(function (e) {
      var t = A(e);
      if (e[2]) {
        return `@media ${e[2]} {${t}}`;
      } else {
        return t;
      }
    }).join("");
  };
  e.i = function (A, t, n) {
    if (typeof A == "string") {
      A = [[null, A, ""]];
    }
    var i = {};
    if (n) {
      for (var r = 0; r < this.length; r++) {
        var o = this[r][0];
        if (o != null) {
          i[o] = true;
        }
      }
    }
    for (var s = 0; s < A.length; s++) {
      var a = [].concat(A[s]);
      if (!n || !i[a[0]]) {
        if (t) {
          if (a[2]) {
            a[2] = `${t} and ${a[2]}`;
          } else {
            a[2] = t;
          }
        }
        e.push(a);
      }
    }
  };
  return e;
};
