window;
module.exports = (function (A) {
  var e = {};
  function t(n) {
    if (e[n]) {
      return e[n].exports;
    }
    var i = (e[n] = {
      i: n,
      l: false,
      exports: {},
    });
    A[n].call(i.exports, i, i.exports, t);
    i.l = true;
    return i.exports;
  }
  t.m = A;
  t.c = e;
  t.d = function (A, e, n) {
    if (!t.o(A, e)) {
      Object.defineProperty(A, e, {
        enumerable: true,
        get: n,
      });
    }
  };
  t.r = function (A) {
    if (typeof Symbol != "undefined" && Symbol.toStringTag) {
      Object.defineProperty(A, Symbol.toStringTag, {
        value: "Module",
      });
    }
    Object.defineProperty(A, "__esModule", {
      value: true,
    });
  };
  t.t = function (A, e) {
    if (e & 1) {
      A = t(A);
    }
    if (e & 8) {
      return A;
    }
    if (e & 4 && typeof A == "object" && A && A.__esModule) {
      return A;
    }
    var n = Object.create(null);
    t.r(n);
    Object.defineProperty(n, "default", {
      enumerable: true,
      value: A,
    });
    if (e & 2 && typeof A != "string") {
      for (var i in A) {
        t.d(
          n,
          i,
          function (e) {
            return A[e];
          }.bind(null, i),
        );
      }
    }
    return n;
  };
  t.n = function (A) {
    var e =
      A && A.__esModule
        ? function () {
            return A.default;
          }
        : function () {
            return A;
          };
    t.d(e, "a", e);
    return e;
  };
  t.o = function (A, e) {
    return Object.prototype.hasOwnProperty.call(A, e);
  };
  t.p = "";
  return t((t.s = 0));
})([
  function (A, e, t) {
    "use strict";

    function n(A, e) {
      if (Array.isArray(e)) {
        return [A.a * e[0] + A.c * e[1] + A.e, A.b * e[0] + A.d * e[1] + A.f];
      } else {
        return {
          x: A.a * e.x + A.c * e.y + A.e,
          y: A.b * e.x + A.d * e.y + A.f,
        };
      }
    }
    function i(A, e) {
      return e.map(function (e) {
        return n(A, e);
      });
    }
    function r(A) {
      return {
        a: parseFloat(A.a),
        b: parseFloat(A.b),
        c: parseFloat(A.c),
        d: parseFloat(A.d),
        e: parseFloat(A.e),
        f: parseFloat(A.f),
      };
    }
    t.r(e);
    var o =
      /^matrix\(\s*([0-9_+-.e]+)\s*,\s*([0-9_+-.e]+)\s*,\s*([0-9_+-.e]+)\s*,\s*([0-9_+-.e]+)\s*,\s*([0-9_+-.e]+)\s*,\s*([0-9_+-.e]+)\s*\)$/i;
    function s(A) {
      var e = A.match(o);
      if (e === null || e.length < 7) {
        throw new Error("'" + A + "' is not a matrix");
      }
      return {
        a: parseFloat(e[1]),
        b: parseFloat(e[2]),
        c: parseFloat(e[3]),
        d: parseFloat(e[4]),
        e: parseFloat(e[5]),
        f: parseFloat(e[6]),
      };
    }
    function a() {
      return {
        a: 1,
        c: 0,
        e: 0,
        b: 0,
        d: 1,
        f: 0,
      };
    }
    function B(A) {
      var e = A.a;
      var t = A.b;
      var n = A.c;
      var i = A.d;
      var r = A.e;
      var o = A.f;
      var s = e * i - t * n;
      return {
        a: i / s,
        b: t / -s,
        c: n / -s,
        d: e / s,
        e: (i * r - n * o) / -s,
        f: (t * r - e * o) / s,
      };
    }
    var c =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (A) {
            return typeof A;
          }
        : function (A) {
            if (
              A &&
              typeof Symbol == "function" &&
              A.constructor === Symbol &&
              A !== Symbol.prototype
            ) {
              return "symbol";
            } else {
              return typeof A;
            }
          };
    function g(A) {
      return typeof A == "number" && !isNaN(A) && isFinite(A);
    }
    function E(A) {
      return (
        (function (A) {
          return (
            A != null && (A === undefined ? "undefined" : c(A)) === "object"
          );
        })(A) &&
        A.hasOwnProperty("a") &&
        g(A.a) &&
        A.hasOwnProperty("b") &&
        g(A.b) &&
        A.hasOwnProperty("c") &&
        g(A.c) &&
        A.hasOwnProperty("d") &&
        g(A.d) &&
        A.hasOwnProperty("e") &&
        g(A.e) &&
        A.hasOwnProperty("f") &&
        g(A.f)
      );
    }
    function Q(A) {
      return A === undefined;
    }
    function u(A) {
      return {
        a: 1,
        c: 0,
        e: A,
        b: 0,
        d: 1,
        f:
          arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0,
      };
    }
    function l() {
      for (var A = arguments.length, e = Array(A), t = 0; t < A; t++) {
        e[t] = arguments[t];
      }
      function n(A, e) {
        return {
          a: A.a * e.a + A.c * e.b,
          c: A.a * e.c + A.c * e.d,
          e: A.a * e.e + A.c * e.f + A.e,
          b: A.b * e.a + A.d * e.b,
          d: A.b * e.c + A.d * e.d,
          f: A.b * e.e + A.d * e.f + A.f,
        };
      }
      switch ((e = Array.isArray(e[0]) ? e[0] : e).length) {
        case 0:
          throw new Error("no matrices provided");
        case 1:
          return e[0];
        case 2:
          return n(e[0], e[1]);
        default:
          var i = (function (A) {
            if (Array.isArray(A)) {
              return A;
            } else {
              return Array.from(A);
            }
          })(e);
          var r = i[0];
          var o = i[1];
          var s = i.slice(2);
          var a = n(r, o);
          return l.apply(
            undefined,
            [a].concat(
              (function (A) {
                if (Array.isArray(A)) {
                  for (var e = 0, t = Array(A.length); e < A.length; e++) {
                    t[e] = A[e];
                  }
                  return t;
                }
                return Array.from(A);
              })(s),
            ),
          );
      }
    }
    function h() {
      return l.apply(undefined, arguments);
    }
    var w = Math.cos;
    var C = Math.sin;
    var I = Math.PI;
    function M(A, e, t) {
      var n = w(A);
      var i = C(A);
      var r = {
        a: n,
        c: -i,
        e: 0,
        b: i,
        d: n,
        f: 0,
      };
      if (Q(e) || Q(t)) {
        return r;
      } else {
        return l([u(e, t), r, u(-e, -t)]);
      }
    }
    function d(A, e = undefined, t = undefined) {
      return M((A * I) / 180, e, t);
    }
    function p(A, e = undefined) {
      if (Q(e)) {
        e = A;
      }
      return {
        a: A,
        c: 0,
        e: 0,
        b: 0,
        d: e,
        f: 0,
      };
    }
    function m(A, e) {
      return {
        a: 1,
        c: A,
        e: 0,
        b: e,
        d: 1,
        f: 0,
      };
    }
    var f = Math.tan;
    function F(A, e) {
      return {
        a: 1,
        c: f(A),
        e: 0,
        b: f(e),
        d: 1,
        f: 0,
      };
    }
    function D(A, e) {
      return F((A * Math.PI) / 180, (e * Math.PI) / 180);
    }
    function Y(A) {
      return y(A);
    }
    function N(A) {
      return y(A);
    }
    function y(A) {
      return (
        "matrix(" +
        A.a +
        "," +
        A.b +
        "," +
        A.c +
        "," +
        A.d +
        "," +
        A.e +
        "," +
        A.f +
        ")"
      );
    }
    t.d(e, "applyToPoint", function () {
      return n;
    });
    t.d(e, "applyToPoints", function () {
      return i;
    });
    t.d(e, "fromObject", function () {
      return r;
    });
    t.d(e, "fromString", function () {
      return s;
    });
    t.d(e, "identity", function () {
      return a;
    });
    t.d(e, "inverse", function () {
      return B;
    });
    t.d(e, "isAffineMatrix", function () {
      return E;
    });
    t.d(e, "rotate", function () {
      return M;
    });
    t.d(e, "rotateDEG", function () {
      return d;
    });
    t.d(e, "scale", function () {
      return p;
    });
    t.d(e, "shear", function () {
      return m;
    });
    t.d(e, "skew", function () {
      return F;
    });
    t.d(e, "skewDEG", function () {
      return D;
    });
    t.d(e, "toCSS", function () {
      return Y;
    });
    t.d(e, "toSVG", function () {
      return N;
    });
    t.d(e, "toString", function () {
      return y;
    });
    t.d(e, "transform", function () {
      return l;
    });
    t.d(e, "compose", function () {
      return h;
    });
    t.d(e, "translate", function () {
      return u;
    });
  },
]);
