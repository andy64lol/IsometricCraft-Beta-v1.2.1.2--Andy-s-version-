function n(A) {
  if (typeof Float32Array != "undefined") {
    (function () {
      var e = new Float32Array([-0]);
      var t = new Uint8Array(e.buffer);
      var n = t[3] === 128;
      function i(A, n, i) {
        e[0] = A;
        n[i] = t[0];
        n[i + 1] = t[1];
        n[i + 2] = t[2];
        n[i + 3] = t[3];
      }
      function r(A, n, i) {
        e[0] = A;
        n[i] = t[3];
        n[i + 1] = t[2];
        n[i + 2] = t[1];
        n[i + 3] = t[0];
      }
      function o(A, n) {
        t[0] = A[n];
        t[1] = A[n + 1];
        t[2] = A[n + 2];
        t[3] = A[n + 3];
        return e[0];
      }
      function s(A, n) {
        t[3] = A[n];
        t[2] = A[n + 1];
        t[1] = A[n + 2];
        t[0] = A[n + 3];
        return e[0];
      }
      A.writeFloatLE = n ? i : r;
      A.writeFloatBE = n ? r : i;
      A.readFloatLE = n ? o : s;
      A.readFloatBE = n ? s : o;
    })();
  } else {
    (function () {
      function e(A, e, t, n) {
        var i = e < 0 ? 1 : 0;
        if (i) {
          e = -e;
        }
        if (e === 0) {
          A(1 / e > 0 ? 0 : 2147483648, t, n);
        } else if (isNaN(e)) {
          A(2143289344, t, n);
        } else if (e > 3.4028234663852886e38) {
          A(((i << 31) | 2139095040) >>> 0, t, n);
        } else if (e < 1.1754943508222875e-38) {
          A(((i << 31) | Math.round(e / 1.401298464324817e-45)) >>> 0, t, n);
        } else {
          var r = Math.floor(Math.log(e) / Math.LN2);
          A(
            ((i << 31) |
              ((r + 127) << 23) |
              (Math.round(e * Math.pow(2, -r) * 8388608) & 8388607)) >>>
              0,
            t,
            n,
          );
        }
      }
      function t(A, e, t) {
        var n = A(e, t);
        var i = (n >> 31) * 2 + 1;
        var r = (n >>> 23) & 255;
        var o = n & 8388607;
        if (r === 255) {
          if (o) {
            return NaN;
          } else {
            return i * Infinity;
          }
        } else if (r === 0) {
          return i * 1.401298464324817e-45 * o;
        } else {
          return i * Math.pow(2, r - 150) * (o + 8388608);
        }
      }
      A.writeFloatLE = e.bind(null, i);
      A.writeFloatBE = e.bind(null, r);
      A.readFloatLE = t.bind(null, o);
      A.readFloatBE = t.bind(null, s);
    })();
  }
  if (typeof Float64Array != "undefined") {
    (function () {
      var e = new Float64Array([-0]);
      var t = new Uint8Array(e.buffer);
      var n = t[7] === 128;
      function i(A, n, i) {
        e[0] = A;
        n[i] = t[0];
        n[i + 1] = t[1];
        n[i + 2] = t[2];
        n[i + 3] = t[3];
        n[i + 4] = t[4];
        n[i + 5] = t[5];
        n[i + 6] = t[6];
        n[i + 7] = t[7];
      }
      function r(A, n, i) {
        e[0] = A;
        n[i] = t[7];
        n[i + 1] = t[6];
        n[i + 2] = t[5];
        n[i + 3] = t[4];
        n[i + 4] = t[3];
        n[i + 5] = t[2];
        n[i + 6] = t[1];
        n[i + 7] = t[0];
      }
      function o(A, n) {
        t[0] = A[n];
        t[1] = A[n + 1];
        t[2] = A[n + 2];
        t[3] = A[n + 3];
        t[4] = A[n + 4];
        t[5] = A[n + 5];
        t[6] = A[n + 6];
        t[7] = A[n + 7];
        return e[0];
      }
      function s(A, n) {
        t[7] = A[n];
        t[6] = A[n + 1];
        t[5] = A[n + 2];
        t[4] = A[n + 3];
        t[3] = A[n + 4];
        t[2] = A[n + 5];
        t[1] = A[n + 6];
        t[0] = A[n + 7];
        return e[0];
      }
      A.writeDoubleLE = n ? i : r;
      A.writeDoubleBE = n ? r : i;
      A.readDoubleLE = n ? o : s;
      A.readDoubleBE = n ? s : o;
    })();
  } else {
    (function () {
      function e(A, e, t, n, i, r) {
        var o = n < 0 ? 1 : 0;
        if (o) {
          n = -n;
        }
        if (n === 0) {
          A(0, i, r + e);
          A(1 / n > 0 ? 0 : 2147483648, i, r + t);
        } else if (isNaN(n)) {
          A(0, i, r + e);
          A(2146959360, i, r + t);
        } else if (n > 1.7976931348623157e308) {
          A(0, i, r + e);
          A(((o << 31) | 2146435072) >>> 0, i, r + t);
        } else {
          var s;
          if (n < 2.2250738585072014e-308) {
            A((s = n / 5e-324) >>> 0, i, r + e);
            A(((o << 31) | (s / 4294967296)) >>> 0, i, r + t);
          } else {
            var a = Math.floor(Math.log(n) / Math.LN2);
            if (a === 1024) {
              a = 1023;
            }
            A(((s = n * Math.pow(2, -a)) * 4503599627370496) >>> 0, i, r + e);
            A(
              ((o << 31) | ((a + 1023) << 20) | ((s * 1048576) & 1048575)) >>>
                0,
              i,
              r + t,
            );
          }
        }
      }
      function t(A, e, t, n, i) {
        var r = A(n, i + e);
        var o = A(n, i + t);
        var s = (o >> 31) * 2 + 1;
        var a = (o >>> 20) & 2047;
        var B = (o & 1048575) * 4294967296 + r;
        if (a === 2047) {
          if (B) {
            return NaN;
          } else {
            return s * Infinity;
          }
        } else if (a === 0) {
          return s * 5e-324 * B;
        } else {
          return s * Math.pow(2, a - 1075) * (B + 4503599627370496);
        }
      }
      A.writeDoubleLE = e.bind(null, i, 0, 4);
      A.writeDoubleBE = e.bind(null, r, 4, 0);
      A.readDoubleLE = t.bind(null, o, 0, 4);
      A.readDoubleBE = t.bind(null, s, 4, 0);
    })();
  }
  return A;
}
function i(A, e, t) {
  e[t] = A & 255;
  e[t + 1] = (A >>> 8) & 255;
  e[t + 2] = (A >>> 16) & 255;
  e[t + 3] = A >>> 24;
}
function r(A, e, t) {
  e[t] = A >>> 24;
  e[t + 1] = (A >>> 16) & 255;
  e[t + 2] = (A >>> 8) & 255;
  e[t + 3] = A & 255;
}
function o(A, e) {
  return (A[e] | (A[e + 1] << 8) | (A[e + 2] << 16) | (A[e + 3] << 24)) >>> 0;
}
function s(A, e) {
  return ((A[e] << 24) | (A[e + 1] << 16) | (A[e + 2] << 8) | A[e + 3]) >>> 0;
}
module.exports = n(n);
