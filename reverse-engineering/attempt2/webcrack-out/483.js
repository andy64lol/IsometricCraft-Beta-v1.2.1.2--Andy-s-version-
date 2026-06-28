var n = require("./484.js");
var i = require("./485.js");
var r = require("./486.js");
var o = require("./487.js");
function s(A, e) {
  return Math.pow(e[0] - A[0], 2) + Math.pow(e[1] - A[1], 2);
}
function a(A, e, t) {
  var n = [e[0] - A[0], e[1] - A[1]];
  var i = [t[0] - A[0], t[1] - A[1]];
  var r = s(A, e);
  var o = s(A, t);
  return (n[0] * i[0] + n[1] * i[1]) / Math.sqrt(r * o);
}
function B(A, e) {
  for (var t = 0; t < e.length - 1; t++) {
    var i = [e[t], e[t + 1]];
    if (
      (A[0][0] !== i[0][0] || A[0][1] !== i[0][1]) &&
      (A[0][0] !== i[1][0] || A[0][1] !== i[1][1]) &&
      n(A, i)
    ) {
      return true;
    }
  }
  return false;
}
function c(A) {
  return [
    Math.min(A[0][0], A[1][0]),
    Math.min(A[0][1], A[1][1]),
    Math.max(A[0][0], A[1][0]),
    Math.max(A[0][1], A[1][1]),
  ];
}
function g(A, e, t) {
  var n;
  var i;
  var r = null;
  var o = E;
  var s = E;
  for (var c = 0; c < e.length; c++) {
    n = a(A[0], A[1], e[c]);
    i = a(A[1], A[0], e[c]);
    if (n > o && i > s && !B([A[0], e[c]], t) && !B([A[1], e[c]], t)) {
      o = n;
      s = i;
      r = e[c];
    }
  }
  return r;
}
var E = Math.cos(90 / (180 / Math.PI));
var Q = 0.6;
module.exports = function (A, e, t) {
  var n;
  var a;
  var B;
  var E;
  var u;
  var l;
  var h;
  var w = e || 20;
  if (A.length < 4) {
    return A.slice();
  } else {
    u = [
      (E = (function (A) {
        var e = Infinity;
        var t = Infinity;
        var n = -Infinity;
        var i = -Infinity;
        for (var r = A.length - 1; r >= 0; r--) {
          if (A[r][0] < e) {
            e = A[r][0];
          }
          if (A[r][1] < t) {
            t = A[r][1];
          }
          if (A[r][0] > n) {
            n = A[r][0];
          }
          if (A[r][1] > i) {
            i = A[r][1];
          }
        }
        return [n - e, i - t];
      })(
        (h = (function (A) {
          return A.filter(function (A, e, t) {
            var n = t[e - 1];
            return e === 0 || n[0] !== A[0] || n[1] !== A[1];
          });
        })(
          (function (A) {
            return A.sort(function (A, e) {
              if (A[0] == e[0]) {
                return A[1] - e[1];
              } else {
                return A[0] - e[0];
              }
            });
          })(r.toXy(A, t)),
        )),
      ))[0] * Q,
      E[1] * Q,
    ];
    n = o(h);
    B = h.filter(function (A) {
      return n.indexOf(A) < 0;
    });
    l = Math.ceil(1 / (h.length / (E[0] * E[1])));
    a = (function A(e, t, n, i, r) {
      var o;
      var a;
      var B;
      var E;
      var Q;
      var u;
      var l;
      var h = false;
      for (var w = 0; w < e.length - 1; w++) {
        a = (o = [e[w], e[w + 1]])[0].join() + "," + o[1].join();
        if (!(s(o[0], o[1]) < t) && r[a] !== true) {
          B = 0;
          Q = c(o);
          do {
            u = (Q = i.extendBbox(Q, B))[2] - Q[0];
            l = Q[3] - Q[1];
            E = g(o, i.rangePoints(Q), e);
            B++;
          } while (E === null && (n[0] > u || n[1] > l));
          if (u >= n[0] && l >= n[1]) {
            r[a] = true;
          }
          if (E !== null) {
            e.splice(w + 1, 0, E);
            i.removePoint(E);
            h = true;
          }
        }
      }
      if (h) {
        return A(e, t, n, i, r);
      } else {
        return e;
      }
    })(n, Math.pow(w, 2), u, i(B, l), {});
    return r.fromXy(a, t);
  }
};
