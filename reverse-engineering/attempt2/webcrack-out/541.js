module.exports = f;
f.filename = null;
f.defaults = {
  keepCase: false,
};
var n = require("./144.js");
var i = require("./91.js");
var r = require("./86.js");
var o = require("./31.js");
var s = require("./87.js");
var a = require("./36.js");
var B = require("./21.js");
var c = require("./88.js");
var g = require("./89.js");
var E = require("./30.js");
var Q = require("./37.js");
var u = require("./11.js");
var l = /^[1-9][0-9]*$/;
var h = /^-?[1-9][0-9]*$/;
var w = /^0[x][0-9a-fA-F]+$/;
var C = /^-?0[x][0-9a-fA-F]+$/;
var I = /^0[0-7]+$/;
var M = /^-?0[0-7]+$/;
var d = u.patterns.numberRe;
var p = /^[a-zA-Z_][a-zA-Z_0-9]*$/;
var m = u.patterns.typeRefRe;
function f(A, e, t) {
  if (!(e instanceof i)) {
    t = e;
    e = new i();
  }
  t ||= f.defaults;
  var F;
  var D;
  var Y;
  var N;
  var y = t.preferTrailingComment || false;
  var U = n(A, t.alternateCommentMode || false);
  var T = U.next;
  var x = U.push;
  var R = U.peek;
  var G = U.skip;
  var b = U.cmnt;
  var S = true;
  var H = "proto2";
  var v = e;
  var k = [];
  var j = {};
  var J = t.keepCase
    ? function (A) {
        return A;
      }
    : u.camelCase;
  function z(A, e, t) {
    var n = f.filename;
    if (!t) {
      f.filename = null;
    }
    return Error(
      "illegal " +
        (e || "token") +
        " '" +
        A +
        "' (" +
        (n ? n + ", " : "") +
        "line " +
        U.line +
        ")",
    );
  }
  function L() {
    var A;
    var e = [];
    do {
      if ((A = T()) !== '"' && A !== "'") {
        throw z(A);
      }
      e.push(T());
      G(A);
      A = R();
    } while (A === '"' || A === "'");
    return e.join("");
  }
  function O(A) {
    var e = T();
    switch (e) {
      case "'":
      case '"':
        x(e);
        return L();
      case "true":
      case "TRUE":
        return true;
      case "false":
      case "FALSE":
        return false;
    }
    try {
      return (function (A, e) {
        var t = 1;
        if (A.charAt(0) === "-") {
          t = -1;
          A = A.substring(1);
        }
        switch (A) {
          case "inf":
          case "INF":
          case "Inf":
            return t * Infinity;
          case "nan":
          case "NAN":
          case "Nan":
          case "NaN":
            return NaN;
          case "0":
            return 0;
        }
        if (l.test(A)) {
          return t * parseInt(A, 10);
        }
        if (w.test(A)) {
          return t * parseInt(A, 16);
        }
        if (I.test(A)) {
          return t * parseInt(A, 8);
        }
        if (d.test(A)) {
          return t * parseFloat(A);
        }
        throw z(A, "number", e);
      })(e, true);
    } catch (t) {
      if (A && m.test(e)) {
        return e;
      }
      throw z(e, "value");
    }
  }
  function P(A, e) {
    var t;
    var n;
    do {
      if (!e || ((t = R()) !== '"' && t !== "'")) {
        try {
          A.push([(n = V(T())), G("to", true) ? V(T()) : n]);
        } catch (n) {
          if (!e || !m.test(t) || !(H >= 2023)) {
            throw n;
          }
          A.push(t);
        }
      } else {
        var i = L();
        A.push(i);
        if (H >= 2023) {
          throw z(i, "id");
        }
      }
    } while (G(",", true));
    var r = {
      options: undefined,
      setOption: function (A, e) {
        if (this.options === undefined) {
          this.options = {};
        }
        this.options[A] = e;
      },
    };
    q(
      r,
      function (A) {
        if (A !== "option") {
          throw z(A);
        }
        tA(r, A);
        G(";");
      },
      function () {
        rA(r);
      },
    );
  }
  function V(A, e) {
    switch (A) {
      case "max":
      case "MAX":
      case "Max":
        return 536870911;
      case "0":
        return 0;
    }
    if (!e && A.charAt(0) === "-") {
      throw z(A, "id");
    }
    if (h.test(A)) {
      return parseInt(A, 10);
    }
    if (C.test(A)) {
      return parseInt(A, 16);
    }
    if (M.test(A)) {
      return parseInt(A, 8);
    }
    throw z(A, "id");
  }
  function W() {
    if (F !== undefined) {
      throw z("package");
    }
    F = T();
    if (!m.test(F)) {
      throw z(F, "name");
    }
    v = v.define(F);
    G(";");
  }
  function K() {
    var A;
    var e = R();
    switch (e) {
      case "weak":
        A = Y ||= [];
        T();
        break;
      case "public":
        T();
      default:
        A = D ||= [];
    }
    e = L();
    G(";");
    A.push(e);
  }
  function X() {
    G("=");
    if ((H = L()) < 2023) {
      throw z(H, "syntax");
    }
    G(";");
  }
  function _() {
    G("=");
    H = L();
    if (!["2023"].includes(H)) {
      throw z(H, "edition");
    }
    G(";");
  }
  function Z(A, e, t = 0) {
    switch (e) {
      case "option":
        tA(A, e);
        G(";");
        return true;
      case "message":
        $(A, e, t + 1);
        return true;
      case "enum":
        eA(A, e);
        return true;
      case "service":
        (function (A, e, t = 0) {
          if (t > u.recursionLimit) {
            throw Error("max depth exceeded");
          }
          if (!p.test((e = T()))) {
            throw z(e, "service name");
          }
          var n = new c(e);
          q(n, function (A) {
            if (!Z(n, A, t)) {
              if (A !== "rpc") {
                throw z(A);
              }
              (function (A, e) {
                var t = b();
                var n = e;
                if (!p.test((e = T()))) {
                  throw z(e, "name");
                }
                var i;
                var r;
                var o;
                var s;
                var a = e;
                G("(");
                if (G("stream", true)) {
                  r = true;
                }
                if (!m.test((e = T()))) {
                  throw z(e);
                }
                i = e;
                G(")");
                G("returns");
                G("(");
                if (G("stream", true)) {
                  s = true;
                }
                if (!m.test((e = T()))) {
                  throw z(e);
                }
                o = e;
                G(")");
                var B = new g(a, n, i, o, r, s);
                B.comment = t;
                q(B, function (A) {
                  if (A !== "option") {
                    throw z(A);
                  }
                  tA(B, A);
                  G(";");
                });
                A.add(B);
              })(n, A);
            }
          });
          A.add(n);
          if (A === v) {
            k.push(n);
          }
        })(A, e, t + 1);
        return true;
      case "extend":
        (function (A, e, t) {
          if (!m.test((e = T()))) {
            throw z(e, "reference");
          }
          var n = e;
          q(null, function (e) {
            switch (e) {
              case "required":
              case "repeated":
                AA(A, e, n, t + 1);
                break;
              case "optional":
                AA(
                  A,
                  H === "proto3" ? "proto3_optional" : "optional",
                  n,
                  t + 1,
                );
                break;
              default:
                if (H === "proto2" || !m.test(e)) {
                  throw z(e);
                }
                x(e);
                AA(A, "optional", n, t + 1);
            }
          });
        })(A, e, t);
        return true;
    }
    return false;
  }
  function q(A, e, t) {
    var n = U.line;
    if (A) {
      if (typeof A.comment != "string") {
        A.comment = b();
      }
      A.filename = f.filename;
    }
    if (G("{", true)) {
      for (var i; (i = T()) !== "}";) {
        e(i);
      }
      G(";", true);
    } else {
      if (t) {
        t();
      }
      G(";");
      if (A && (typeof A.comment != "string" || y)) {
        A.comment = b(n) || A.comment;
      }
    }
  }
  function $(A, e, t = 0) {
    if (t > u.nestingLimit) {
      throw Error("max depth exceeded");
    }
    if (!p.test((e = T()))) {
      throw z(e, "type name");
    }
    var n = new r(e);
    q(n, function (A) {
      if (!Z(n, A, t)) {
        switch (A) {
          case "map":
            (function (A) {
              G("<");
              var e = T();
              if (Q.mapKey[e] === undefined) {
                throw z(e, "type");
              }
              G(",");
              var t = T();
              if (!m.test(t)) {
                throw z(t, "type");
              }
              G(">");
              var n = T();
              if (!p.test(n)) {
                throw z(n, "name");
              }
              G("=");
              var i = new s(J(n), V(T()), e, t);
              q(
                i,
                function (A) {
                  if (A !== "option") {
                    throw z(A);
                  }
                  tA(i, A);
                  G(";");
                },
                function () {
                  rA(i);
                },
              );
              A.add(i);
            })(n);
            break;
          case "required":
            if (H !== "proto2") {
              throw z(A);
            }
          case "repeated":
            AA(n, A, undefined, t + 1);
            break;
          case "optional":
            if (H === "proto3") {
              AA(n, "proto3_optional", undefined, t + 1);
            } else {
              if (H !== "proto2") {
                throw z(A);
              }
              AA(n, "optional", undefined, t + 1);
            }
            break;
          case "oneof":
            (function (A, e, t) {
              if (!p.test((e = T()))) {
                throw z(e, "name");
              }
              var n = new a(J(e));
              q(n, function (A) {
                if (A === "option") {
                  tA(n, A);
                  G(";");
                } else {
                  x(A);
                  AA(n, "optional", undefined, t);
                }
              });
              A.add(n);
            })(n, A, t + 1);
            break;
          case "extensions":
            P((n.extensions ||= []));
            break;
          case "reserved":
            P((n.reserved ||= []), true);
            break;
          default:
            if (H === "proto2" || !m.test(A)) {
              throw z(A);
            }
            x(A);
            AA(n, "optional", undefined, t + 1);
        }
      }
    });
    A.add(n);
    if (A === v) {
      k.push(n);
    }
  }
  function AA(A, e, t, n) {
    var i = T();
    if (i !== "group") {
      while (i.endsWith(".") || R().startsWith(".")) {
        i += T();
      }
      if (!m.test(i)) {
        throw z(i, "type");
      }
      var s = T();
      if (!p.test(s)) {
        throw z(s, "name");
      }
      s = J(s);
      G("=");
      var B = new o(s, V(T()), i, e, t);
      q(
        B,
        function (A) {
          if (A !== "option") {
            throw z(A);
          }
          tA(B, A);
          G(";");
        },
        function () {
          rA(B);
        },
      );
      if (e === "proto3_optional") {
        var c = new a("_" + s);
        B.setOption("proto3_optional", true);
        c.add(B);
        A.add(c);
      } else {
        A.add(B);
      }
      if (A === v) {
        k.push(B);
      }
    } else {
      (function (A, e, t = 0) {
        if (t > u.nestingLimit) {
          throw Error("max depth exceeded");
        }
        if (H >= 2023) {
          throw z("group");
        }
        var n = T();
        if (!p.test(n)) {
          throw z(n, "name");
        }
        var i = u.lcFirst(n);
        if (n === i) {
          n = u.ucFirst(n);
        }
        G("=");
        var s = V(T());
        var a = new r(n);
        a.group = true;
        var B = new o(i, s, n, e);
        B.filename = f.filename;
        q(a, function (A) {
          switch (A) {
            case "option":
              tA(a, A);
              G(";");
              break;
            case "required":
            case "repeated":
              AA(a, A, undefined, t + 1);
              break;
            case "optional":
              AA(
                a,
                H === "proto3" ? "proto3_optional" : "optional",
                undefined,
                t + 1,
              );
              break;
            case "message":
              $(a, A, t + 1);
              break;
            case "enum":
              eA(a, A);
              break;
            case "reserved":
              P((a.reserved ||= []), true);
              break;
            default:
              throw z(A);
          }
        });
        A.add(a).add(B);
      })(A, e, n);
    }
  }
  function eA(A, e) {
    if (!p.test((e = T()))) {
      throw z(e, "name");
    }
    var t = new B(e);
    q(t, function (A) {
      switch (A) {
        case "option":
          tA(t, A);
          G(";");
          break;
        case "reserved":
          P((t.reserved ||= []), true);
          if (t.reserved === undefined) {
            t.reserved = [];
          }
          break;
        default:
          (function (A, e) {
            if (!p.test(e)) {
              throw z(e, "name");
            }
            G("=");
            var t = V(T(), true);
            var n = {
              options: undefined,
              getOption: function (A) {
                return this.options[A];
              },
            };
            n.setOption = function (A, e) {
              E.prototype.setOption.call(n, A, e);
            };
            n.setParsedOption = function () {};
            q(
              n,
              function (A) {
                if (A !== "option") {
                  throw z(A);
                }
                tA(n, A);
                G(";");
              },
              function () {
                rA(n);
              },
            );
            A.add(e, t, n.comment, n.parsedOptions || n.options);
          })(t, A);
      }
    });
    A.add(t);
    if (A === v) {
      k.push(t);
    }
  }
  function tA(A, e) {
    var t;
    var n;
    var i = true;
    for (e === "option" && (e = T()); e !== "=";) {
      if (e === "(") {
        var r = T();
        G(")");
        e = "(" + r + ")";
      }
      if (i) {
        i = false;
        if (e.includes(".") && !e.includes("(")) {
          var o = e.split(".");
          t = o[0] + ".";
          e = o[1];
          continue;
        }
        t = e;
      } else {
        n = n ? (n += e) : e;
      }
      e = T();
    }
    var s = nA(A, n ? t.concat(n) : t);
    n = n && n[0] === "." ? n.slice(1) : n;
    (function (A, e, t, n) {
      if (A.setParsedOption) {
        A.setParsedOption(e, t, n);
      }
    })(A, (t = t && t[t.length - 1] === "." ? t.slice(0, -1) : t), s, n);
  }
  function nA(A, e, t = 0) {
    if (t > u.recursionLimit) {
      throw Error("max depth exceeded");
    }
    if (G("{", true)) {
      var n = {};
      while (!G("}", true)) {
        if (!p.test((N = T()))) {
          throw z(N, "name");
        }
        if (N === null) {
          throw z(N, "end of input");
        }
        var i;
        var r = N;
        G(":", true);
        if (R() === "{") {
          i = nA(A, e + "." + N, t + 1);
        } else if (R() === "[") {
          var o;
          i = [];
          if (G("[", true)) {
            do {
              o = O(true);
              i.push(o);
            } while (G(",", true));
            G("]");
            if (o !== undefined) {
              iA(A, e + "." + N, o);
            }
          }
        } else {
          i = O(true);
          iA(A, e + "." + N, i);
        }
        var s = n[r];
        if (s) {
          i = [].concat(s).concat(i);
        }
        if (r !== "__proto__") {
          n[r] = i;
        }
        G(",", true);
        G(";", true);
      }
      return n;
    }
    var a = O(true);
    iA(A, e, a);
    return a;
  }
  function iA(A, e, t) {
    if (v === A && /^features\./.test(e)) {
      j[e] = t;
    } else if (A.setOption) {
      A.setOption(e, t);
    }
  }
  function rA(A) {
    if (G("[", true)) {
      do {
        tA(A, "option");
      } while (G(",", true));
      G("]");
    }
    return A;
  }
  while ((N = T()) !== null) {
    switch (N) {
      case "package":
        if (!S) {
          throw z(N);
        }
        W();
        break;
      case "import":
        if (!S) {
          throw z(N);
        }
        K();
        break;
      case "syntax":
        if (!S) {
          throw z(N);
        }
        X();
        break;
      case "edition":
        if (!S) {
          throw z(N);
        }
        _();
        break;
      case "option":
        tA(v, N);
        G(";", true);
        break;
      default:
        if (Z(v, N, 0)) {
          S = false;
          continue;
        }
        throw z(N);
    }
  }
  k.forEach((A) => {
    A._edition = H;
    Object.keys(j).forEach((e) => {
      if (A.getOption(e) === undefined) {
        A.setOption(e, j[e], true);
      }
    });
  });
  f.filename = null;
  return {
    package: F,
    imports: D,
    weakImports: Y,
    root: e,
  };
}
