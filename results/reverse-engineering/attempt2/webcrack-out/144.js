module.exports = Q;
var n = /[\s{}=;:[\],'"()<>]/g;
var i = /(?:"([^"\\]*(?:\\.[^"\\]*)*)")/g;
var r = /(?:'([^'\\]*(?:\\.[^'\\]*)*)')/g;
var o = /^ *[*/]+ */;
var s = /^\s*\*?\/*/;
var a = /\n/g;
var B = /\s/;
var c = /\\(.?)/g;
var g = {
  0: "\0",
  r: "\r",
  n: "\n",
  t: "\t",
};
function E(A) {
  return A.replace(c, function (A, e) {
    switch (e) {
      case "\\":
      case "":
        return e;
      default:
        return g[e] || "";
    }
  });
}
function Q(A, e) {
  A = A.toString();
  var t = 0;
  var c = A.length;
  var g = 1;
  var Q = 0;
  var u = {};
  var l = [];
  var h = null;
  function w(A) {
    return Error("illegal " + A + " (line " + g + ")");
  }
  function C(e) {
    return A.charAt(e);
  }
  function I(t, n, i) {
    var r;
    var B = {
      type: A.charAt(t++),
      lineEmpty: false,
      leading: i,
    };
    var c = t - (e ? 2 : 3);
    do {
      if (--c < 0 || (r = A.charAt(c)) === "\n") {
        B.lineEmpty = true;
        break;
      }
    } while (r === " " || r === "\t");
    for (var E = A.substring(t, n).split(a), l = 0; l < E.length; ++l) {
      E[l] = E[l].replace(e ? s : o, "").trim();
    }
    B.text = E.join("\n").trim();
    u[g] = B;
    Q = g;
  }
  function M(e) {
    var t = d(e);
    var n = A.substring(e, t);
    return /^\s*\/\//.test(n);
  }
  function d(A) {
    for (var e = A; e < c && C(e) !== "\n";) {
      e++;
    }
    return e;
  }
  function p() {
    if (l.length > 0) {
      return l.shift();
    }
    if (h) {
      return (function () {
        var e = h === "'" ? r : i;
        e.lastIndex = t - 1;
        var n = e.exec(A);
        if (!n) {
          throw w("string");
        }
        t = e.lastIndex;
        m(h);
        h = null;
        return E(n[1]);
      })();
    }
    var o;
    var s;
    var a;
    var Q;
    var u;
    var p = t === 0;
    do {
      if (t === c) {
        return null;
      }
      for (o = false; B.test((a = C(t)));) {
        if (a === "\n") {
          p = true;
          ++g;
        }
        if (++t === c) {
          return null;
        }
      }
      if (C(t) === "/") {
        if (++t === c) {
          throw w("comment");
        }
        if (C(t) === "/") {
          if (e) {
            Q = t;
            u = false;
            if (M(t - 1)) {
              u = true;
              do {
                if ((t = d(t)) === c) {
                  break;
                }
                t++;
                if (!p) {
                  break;
                }
              } while (M(t));
            } else {
              t = Math.min(c, d(t) + 1);
            }
            if (u) {
              I(Q, t, p);
              p = true;
            }
            g++;
            o = true;
          } else {
            for (u = C((Q = t + 1)) === "/"; C(++t) !== "\n";) {
              if (t === c) {
                return null;
              }
            }
            ++t;
            if (u) {
              I(Q, t - 1, p);
              p = true;
            }
            ++g;
            o = true;
          }
        } else {
          if ((a = C(t)) !== "*") {
            return "/";
          }
          Q = t + 1;
          u = e || C(Q) === "*";
          do {
            if (a === "\n") {
              ++g;
            }
            if (++t === c) {
              throw w("comment");
            }
            s = a;
            a = C(t);
          } while (s !== "*" || a !== "/");
          ++t;
          if (u) {
            I(Q, t - 2, p);
            p = true;
          }
          o = true;
        }
      }
    } while (o);
    var f = t;
    n.lastIndex = 0;
    if (!n.test(C(f++))) {
      while (f < c && !n.test(C(f))) {
        ++f;
      }
    }
    var F = A.substring(t, (t = f));
    if (F === '"' || F === "'") {
      h = F;
    }
    return F;
  }
  function m(A) {
    l.push(A);
  }
  function f() {
    if (!l.length) {
      var A = p();
      if (A === null) {
        return null;
      }
      m(A);
    }
    return l[0];
  }
  return Object.defineProperty(
    {
      next: p,
      peek: f,
      push: m,
      skip: function (A, e) {
        var t = f();
        if (t === A) {
          p();
          return true;
        }
        if (!e) {
          throw w("token '" + t + "', '" + A + "' expected");
        }
        return false;
      },
      cmnt: function (A) {
        var t;
        var n = null;
        if (A === undefined) {
          t = u[g - 1];
          delete u[g - 1];
          if (t && (e || t.type === "*" || t.lineEmpty)) {
            n = t.leading ? t.text : null;
          }
        } else {
          if (Q < A) {
            f();
          }
          t = u[A];
          delete u[A];
          if (!!t && !t.lineEmpty && (!!e || t.type === "/")) {
            n = t.leading ? null : t.text;
          }
        }
        return n;
      },
    },
    "line",
    {
      get: function () {
        return g;
      },
    },
  );
}
Q.unescape = E;
