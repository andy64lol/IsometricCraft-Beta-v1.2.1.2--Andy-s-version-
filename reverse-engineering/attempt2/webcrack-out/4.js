var n = require("./169.js");
var i = require("./170.js");
var r = require("./103.js");
var o = require("./102.js");
var s = require("./101.js");
function a(A, e) {
  Object.keys(e).forEach(function (t) {
    A[t] = e[t];
  });
  return A;
}
module.exports = (function A() {
  var e = a({}, s);
  var t = "en";
  var B = {};
  function c(A) {
    return A;
  }
  var g = null;
  var E = "warning";
  var Q = {};
  function u(A, e, r) {
    var o = typeof A == "string" ? A : A.default;
    var s = w(o, (typeof A == "object" && A.id) || c(o), r || t);
    return (s.format ||= i(n(s.message), r || t, Q))(e);
  }
  u.rich = function (A, e, r) {
    var o = typeof A == "string" ? A : A.default;
    var s = w(o, (typeof A == "object" && A.id) || c(o), r || t);
    return (s.toParts ||= i.toParts(
      n(s.message, {
        tagsType: l,
      }),
      r || t,
      Q,
    ))(e);
  };
  var l = "<>";
  function h(A, e) {
    var t = A[2];
    return function (A, e) {
      var n =
        typeof t == "object"
          ? (function (A, e) {
              return Object.keys(A).reduce(function (t, n) {
                t[n] = A[n](e);
                return t;
              }, {});
            })(t, e)
          : t;
      if (typeof A == "function") {
        return A(n);
      } else {
        return A;
      }
    };
  }
  function w(A, e, t) {
    var n = o(t, B) || "en";
    var i = (B[n] ||= {});
    var r = i[e];
    if (typeof r == "string") {
      r = i[e] = {
        message: r,
      };
    }
    if (!r) {
      var s = 'Translation for "' + e + '" in "' + n + '" is missing';
      if (E === "warning") {
        if (typeof console != "undefined") {
          console.warn(s);
        }
      } else if (E !== "ignore") {
        throw new Error(s);
      }
      var a = typeof g == "function" ? g(A, e, n) || A : g || A;
      r = i[e] = {
        message: a,
      };
    }
    return r;
  }
  function C(A, e, n, i, s) {
    if (typeof n == "object" && typeof i != "object") {
      s = i;
      i = n;
      n = 0;
    }
    var a = o(s || t, r);
    var B = (a && r[a][A]) || I;
    return i["=" + +e] || i[B(e - n)] || i.other;
  }
  function I() {
    return "other";
  }
  Q[l] = h;
  u.setup = function (A) {
    if ((A = A || {}).locale) {
      t = A.locale;
    }
    if ("translations" in A) {
      B = A.translations || {};
    }
    if (A.generateId) {
      c = A.generateId;
    }
    if ("missingReplacement" in A) {
      g = A.missingReplacement;
    }
    if (A.missingTranslation) {
      E = A.missingTranslation;
    }
    if (A.formats) {
      if (A.formats.number) {
        a(e.number, A.formats.number);
      }
      if (A.formats.date) {
        a(e.date, A.formats.date);
      }
      if (A.formats.time) {
        a(e.time, A.formats.time);
      }
    }
    if (A.types) {
      (Q = A.types)[l] = h;
    }
    return {
      locale: t,
      translations: B,
      generateId: c,
      missingReplacement: g,
      missingTranslation: E,
      formats: e,
      types: Q,
    };
  };
  u.number = function (A, n, i) {
    var r = (n && e.number[n]) || e.parseNumberPattern(n) || e.number.default;
    return new Intl.NumberFormat(i || t, r).format(A);
  };
  u.date = function (A, n, i) {
    var r = (n && e.date[n]) || e.parseDatePattern(n) || e.date.default;
    return new Intl.DateTimeFormat(i || t, r).format(A);
  };
  u.time = function (A, n, i) {
    var r = (n && e.time[n]) || e.parseDatePattern(n) || e.time.default;
    return new Intl.DateTimeFormat(i || t, r).format(A);
  };
  u.select = function (A, e) {
    return e[A] || e.other;
  };
  u.custom = function (A, e, t, n) {
    if (A[1] in Q) {
      return Q[A[1]](A, e)(t, n);
    } else {
      return t;
    }
  };
  u.plural = C.bind(null, "cardinal");
  u.selectordinal = C.bind(null, "ordinal");
  u.namespace = A;
  return u;
})();
