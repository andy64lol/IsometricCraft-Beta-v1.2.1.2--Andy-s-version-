var n;
var i = (function () {
  var A = String.fromCharCode;
  var e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
  var t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$";
  var n = {};
  function i(A, e) {
    if (!n[A]) {
      n[A] = {};
      for (var t = 0; t < A.length; t++) {
        n[A][A.charAt(t)] = t;
      }
    }
    return n[A][e];
  }
  var r = {
    compressToBase64: function (A) {
      if (A == null) {
        return "";
      }
      var t = r._compress(A, 6, function (A) {
        return e.charAt(A);
      });
      switch (t.length % 4) {
        default:
        case 0:
          return t;
        case 1:
          return t + "===";
        case 2:
          return t + "==";
        case 3:
          return t + "=";
      }
    },
    decompressFromBase64: function (A) {
      if (A == null) {
        return "";
      } else if (A == "") {
        return null;
      } else {
        return r._decompress(A.length, 32, function (t) {
          return i(e, A.charAt(t));
        });
      }
    },
    compressToUTF16: function (e) {
      if (e == null) {
        return "";
      } else {
        return (
          r._compress(e, 15, function (e) {
            return A(e + 32);
          }) + " "
        );
      }
    },
    decompressFromUTF16: function (A) {
      if (A == null) {
        return "";
      } else if (A == "") {
        return null;
      } else {
        return r._decompress(A.length, 16384, function (e) {
          return A.charCodeAt(e) - 32;
        });
      }
    },
    compressToUint8Array: function (A) {
      var e = r.compress(A);
      var t = new Uint8Array(e.length * 2);
      for (var n = 0, i = e.length; n < i; n++) {
        var o = e.charCodeAt(n);
        t[n * 2] = o >>> 8;
        t[n * 2 + 1] = o % 256;
      }
      return t;
    },
    decompressFromUint8Array: function (e) {
      if (e == null) {
        return r.decompress(e);
      }
      var t = new Array(e.length / 2);
      for (var n = 0, i = t.length; n < i; n++) {
        t[n] = e[n * 2] * 256 + e[n * 2 + 1];
      }
      var o = [];
      t.forEach(function (e) {
        o.push(A(e));
      });
      return r.decompress(o.join(""));
    },
    compressToEncodedURIComponent: function (A) {
      if (A == null) {
        return "";
      } else {
        return r._compress(A, 6, function (A) {
          return t.charAt(A);
        });
      }
    },
    decompressFromEncodedURIComponent: function (A) {
      if (A == null) {
        return "";
      } else if (A == "") {
        return null;
      } else {
        A = A.replace(/ /g, "+");
        return r._decompress(A.length, 32, function (e) {
          return i(t, A.charAt(e));
        });
      }
    },
    compress: function (e) {
      return r._compress(e, 16, function (e) {
        return A(e);
      });
    },
    _compress: function (A, e, t) {
      if (A == null) {
        return "";
      }
      var n;
      var i;
      var r;
      var o = {};
      var s = {};
      var a = "";
      var B = "";
      var c = "";
      var g = 2;
      var E = 3;
      var Q = 2;
      var u = [];
      var l = 0;
      var h = 0;
      for (r = 0; r < A.length; r += 1) {
        a = A.charAt(r);
        if (!Object.prototype.hasOwnProperty.call(o, a)) {
          o[a] = E++;
          s[a] = true;
        }
        B = c + a;
        if (Object.prototype.hasOwnProperty.call(o, B)) {
          c = B;
        } else {
          if (Object.prototype.hasOwnProperty.call(s, c)) {
            if (c.charCodeAt(0) < 256) {
              for (n = 0; n < Q; n++) {
                l <<= 1;
                if (h == e - 1) {
                  h = 0;
                  u.push(t(l));
                  l = 0;
                } else {
                  h++;
                }
              }
              i = c.charCodeAt(0);
              n = 0;
              for (; n < 8; n++) {
                l = (l << 1) | (i & 1);
                if (h == e - 1) {
                  h = 0;
                  u.push(t(l));
                  l = 0;
                } else {
                  h++;
                }
                i >>= 1;
              }
            } else {
              i = 1;
              n = 0;
              for (; n < Q; n++) {
                l = (l << 1) | i;
                if (h == e - 1) {
                  h = 0;
                  u.push(t(l));
                  l = 0;
                } else {
                  h++;
                }
                i = 0;
              }
              i = c.charCodeAt(0);
              n = 0;
              for (; n < 16; n++) {
                l = (l << 1) | (i & 1);
                if (h == e - 1) {
                  h = 0;
                  u.push(t(l));
                  l = 0;
                } else {
                  h++;
                }
                i >>= 1;
              }
            }
            if (--g == 0) {
              g = Math.pow(2, Q);
              Q++;
            }
            delete s[c];
          } else {
            i = o[c];
            n = 0;
            for (; n < Q; n++) {
              l = (l << 1) | (i & 1);
              if (h == e - 1) {
                h = 0;
                u.push(t(l));
                l = 0;
              } else {
                h++;
              }
              i >>= 1;
            }
          }
          if (--g == 0) {
            g = Math.pow(2, Q);
            Q++;
          }
          o[B] = E++;
          c = String(a);
        }
      }
      if (c !== "") {
        if (Object.prototype.hasOwnProperty.call(s, c)) {
          if (c.charCodeAt(0) < 256) {
            for (n = 0; n < Q; n++) {
              l <<= 1;
              if (h == e - 1) {
                h = 0;
                u.push(t(l));
                l = 0;
              } else {
                h++;
              }
            }
            i = c.charCodeAt(0);
            n = 0;
            for (; n < 8; n++) {
              l = (l << 1) | (i & 1);
              if (h == e - 1) {
                h = 0;
                u.push(t(l));
                l = 0;
              } else {
                h++;
              }
              i >>= 1;
            }
          } else {
            i = 1;
            n = 0;
            for (; n < Q; n++) {
              l = (l << 1) | i;
              if (h == e - 1) {
                h = 0;
                u.push(t(l));
                l = 0;
              } else {
                h++;
              }
              i = 0;
            }
            i = c.charCodeAt(0);
            n = 0;
            for (; n < 16; n++) {
              l = (l << 1) | (i & 1);
              if (h == e - 1) {
                h = 0;
                u.push(t(l));
                l = 0;
              } else {
                h++;
              }
              i >>= 1;
            }
          }
          if (--g == 0) {
            g = Math.pow(2, Q);
            Q++;
          }
          delete s[c];
        } else {
          i = o[c];
          n = 0;
          for (; n < Q; n++) {
            l = (l << 1) | (i & 1);
            if (h == e - 1) {
              h = 0;
              u.push(t(l));
              l = 0;
            } else {
              h++;
            }
            i >>= 1;
          }
        }
        if (--g == 0) {
          g = Math.pow(2, Q);
          Q++;
        }
      }
      i = 2;
      n = 0;
      for (; n < Q; n++) {
        l = (l << 1) | (i & 1);
        if (h == e - 1) {
          h = 0;
          u.push(t(l));
          l = 0;
        } else {
          h++;
        }
        i >>= 1;
      }
      while (true) {
        l <<= 1;
        if (h == e - 1) {
          u.push(t(l));
          break;
        }
        h++;
      }
      return u.join("");
    },
    decompress: function (A) {
      if (A == null) {
        return "";
      } else if (A == "") {
        return null;
      } else {
        return r._decompress(A.length, 32768, function (e) {
          return A.charCodeAt(e);
        });
      }
    },
    _decompress: function (e, t, n) {
      var i;
      var r;
      var o;
      var s;
      var a;
      var B;
      var c;
      var g = [];
      var E = 4;
      var Q = 4;
      var u = 3;
      var l = "";
      var h = [];
      var w = {
        val: n(0),
        position: t,
        index: 1,
      };
      for (i = 0; i < 3; i += 1) {
        g[i] = i;
      }
      o = 0;
      a = Math.pow(2, 2);
      B = 1;
      while (B != a) {
        s = w.val & w.position;
        w.position >>= 1;
        if (w.position == 0) {
          w.position = t;
          w.val = n(w.index++);
        }
        o |= (s > 0 ? 1 : 0) * B;
        B <<= 1;
      }
      switch (o) {
        case 0:
          o = 0;
          a = Math.pow(2, 8);
          B = 1;
          while (B != a) {
            s = w.val & w.position;
            w.position >>= 1;
            if (w.position == 0) {
              w.position = t;
              w.val = n(w.index++);
            }
            o |= (s > 0 ? 1 : 0) * B;
            B <<= 1;
          }
          c = A(o);
          break;
        case 1:
          o = 0;
          a = Math.pow(2, 16);
          B = 1;
          while (B != a) {
            s = w.val & w.position;
            w.position >>= 1;
            if (w.position == 0) {
              w.position = t;
              w.val = n(w.index++);
            }
            o |= (s > 0 ? 1 : 0) * B;
            B <<= 1;
          }
          c = A(o);
          break;
        case 2:
          return "";
      }
      g[3] = c;
      r = c;
      h.push(c);
      while (true) {
        if (w.index > e) {
          return "";
        }
        o = 0;
        a = Math.pow(2, u);
        B = 1;
        while (B != a) {
          s = w.val & w.position;
          w.position >>= 1;
          if (w.position == 0) {
            w.position = t;
            w.val = n(w.index++);
          }
          o |= (s > 0 ? 1 : 0) * B;
          B <<= 1;
        }
        switch ((c = o)) {
          case 0:
            o = 0;
            a = Math.pow(2, 8);
            B = 1;
            while (B != a) {
              s = w.val & w.position;
              w.position >>= 1;
              if (w.position == 0) {
                w.position = t;
                w.val = n(w.index++);
              }
              o |= (s > 0 ? 1 : 0) * B;
              B <<= 1;
            }
            g[Q++] = A(o);
            c = Q - 1;
            E--;
            break;
          case 1:
            o = 0;
            a = Math.pow(2, 16);
            B = 1;
            while (B != a) {
              s = w.val & w.position;
              w.position >>= 1;
              if (w.position == 0) {
                w.position = t;
                w.val = n(w.index++);
              }
              o |= (s > 0 ? 1 : 0) * B;
              B <<= 1;
            }
            g[Q++] = A(o);
            c = Q - 1;
            E--;
            break;
          case 2:
            return h.join("");
        }
        if (E == 0) {
          E = Math.pow(2, u);
          u++;
        }
        if (g[c]) {
          l = g[c];
        } else {
          if (c !== Q) {
            return null;
          }
          l = r + r.charAt(0);
        }
        h.push(l);
        g[Q++] = r + l.charAt(0);
        r = l;
        if (--E == 0) {
          E = Math.pow(2, u);
          u++;
        }
      }
    },
  };
  return r;
})();
if (
  (n = function () {
    return i;
  }.call(exports, require, exports, module)) !== undefined
) {
  module.exports = n;
}
