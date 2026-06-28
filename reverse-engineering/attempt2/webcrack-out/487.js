function t(A, e, t) {
  return (e[0] - A[0]) * (t[1] - A[1]) - (e[1] - A[1]) * (t[0] - A[0]);
}
module.exports = function (A) {
  var e;
  var n = (function (A) {
    var e = [];
    for (var n = 0; n < A.length; n++) {
      while (e.length >= 2 && t(e[e.length - 2], e[e.length - 1], A[n]) <= 0) {
        e.pop();
      }
      e.push(A[n]);
    }
    e.pop();
    return e;
  })(A);
  (e = (function (A) {
    for (var e = A.reverse(), n = [], i = 0; i < e.length; i++) {
      while (n.length >= 2 && t(n[n.length - 2], n[n.length - 1], e[i]) <= 0) {
        n.pop();
      }
      n.push(e[i]);
    }
    n.pop();
    return n;
  })(A).concat(n)).push(A[0]);
  return e;
};
