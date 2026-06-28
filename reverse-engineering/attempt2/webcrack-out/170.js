var n = require("./101.js");
var i = require("./102.js");
var r = require("./103.js");
function o(A, e, t, n, i) {
  var r = A.map(function (A) {
    return (function (A, e, t, n, i) {
      if (typeof A == "string") {
        var r = A;
        return function () {
          return r;
        };
      }
      var a;
      var B = A[0];
      var c = A[1];
      if (e && A[0] === "#") {
        B = e[0];
        var g = e[2];
        var Q = (n.number || E.number)([B, "number"], t);
        return function (A) {
          return Q(s(B, A) - g, A);
        };
      }
      if (c === "plural" || c === "selectordinal") {
        a = {};
        Object.keys(A[3]).forEach(function (e) {
          a[e] = o(A[3][e], A, t, n, i);
        });
        A = [A[0], A[1], A[2], a];
      } else if (A[2] && typeof A[2] == "object") {
        a = {};
        Object.keys(A[2]).forEach(function (e) {
          a[e] = o(A[2][e], A, t, n, i);
        });
        A = [A[0], A[1], a];
      }
      var u = c && (n[c] || E[c]);
      if (u) {
        var l = u(A, t);
        return function (A) {
          return l(s(B, A), A);
        };
      }
      if (i) {
        return function (A) {
          return String(s(B, A));
        };
      } else {
        return function (A) {
          return s(B, A);
        };
      }
    })(A, e, t, n, i);
  });
  if (i) {
    if (r.length === 1) {
      return r[0];
    } else {
      return function (A) {
        var e = "";
        for (var t = 0; t < r.length; ++t) {
          e += r[t](A);
        }
        return e;
      };
    }
  } else {
    return function (A) {
      return r.reduce(function (e, t) {
        return e.concat(t(A));
      }, []);
    };
  }
}
function s(A, e) {
  if (e && A in e) {
    return e[A];
  }
  var t = A.split(".");
  for (var n = e, i = 0, r = t.length; n && i < r; ++i) {
    n = n[t[i]];
  }
  return n;
}
function a(A, e) {
  var t = A[2];
  var i = n.number[t] || n.parseNumberPattern(t) || n.number.default;
  return new Intl.NumberFormat(e, i).format;
}
function B(A, e) {
  var t = A[1];
  var i = A[2];
  var r = n[t][i] || n.parseDatePattern(i) || n[t].default;
  return new Intl.DateTimeFormat(e, r).format;
}
function c(A, e) {
  var t;
  var n = A[1] === "selectordinal" ? "ordinal" : "cardinal";
  var o = A[2];
  var s = A[3];
  if (Intl.PluralRules && Intl.PluralRules.supportedLocalesOf(e).length > 0) {
    t = new Intl.PluralRules(e, {
      type: n,
    });
  } else {
    var a = i(e, r);
    var B = (a && r[a][n]) || g;
    t = {
      select: B,
    };
  }
  return function (A, e) {
    return (s["=" + +A] || s[t.select(A - o)] || s.other)(e);
  };
}
function g() {
  return "other";
}
(exports = module.exports =
  function (A, e, t) {
    return o(A, null, e || "en", t || {}, true);
  }).toParts = function (A, e, t) {
  return o(A, null, e || "en", t || {}, false);
};
var E = {
  number: a,
  ordinal: a,
  spellout: a,
  duration: function (A, e) {
    var t = A[2];
    var i = n.duration[t] || n.duration.default;
    var r = new Intl.NumberFormat(e, i.seconds).format;
    var o = new Intl.NumberFormat(e, i.minutes).format;
    var s = new Intl.NumberFormat(e, i.hours).format;
    var a = /^fi$|^fi-|^da/.test(String(e)) ? "." : ":";
    return function (A, e) {
      A = +A;
      if (!isFinite(A)) {
        return r(A);
      }
      var t = ~~(A / 60 / 60);
      var n = ~~((A / 60) % 60);
      var i =
        (t ? s(Math.abs(t)) + a : "") +
        o(Math.abs(n)) +
        a +
        r(Math.abs(A % 60));
      if (A < 0) {
        return s(-1).replace(s(1), i);
      } else {
        return i;
      }
    };
  },
  date: B,
  time: B,
  plural: c,
  selectordinal: c,
  select: function (A, e) {
    var t = A[2];
    return function (A, e) {
      return (t[A] || t.other)(e);
    };
  },
};
exports.types = E;
