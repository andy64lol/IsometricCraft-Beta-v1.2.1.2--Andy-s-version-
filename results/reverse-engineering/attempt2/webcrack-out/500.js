(function (A) {
  "use strict";

  var e = typeof Uint8Array != "undefined" ? Uint8Array : Array;
  var t = "+".charCodeAt(0);
  var n = "/".charCodeAt(0);
  var i = "0".charCodeAt(0);
  var r = "a".charCodeAt(0);
  var o = "A".charCodeAt(0);
  var s = "-".charCodeAt(0);
  var a = "_".charCodeAt(0);
  function B(A) {
    var e = A.charCodeAt(0);
    if (e === t || e === s) {
      return 62;
    } else if (e === n || e === a) {
      return 63;
    } else if (e < i) {
      return -1;
    } else if (e < i + 10) {
      return e - i + 26 + 26;
    } else if (e < o + 26) {
      return e - o;
    } else if (e < r + 26) {
      return e - r + 26;
    } else {
      return undefined;
    }
  }
  A.toByteArray = function (A) {
    var t;
    var n;
    var i;
    var r;
    var o;
    var s;
    if (A.length % 4 > 0) {
      throw new Error("Invalid string. Length must be a multiple of 4");
    }
    var a = A.length;
    o = A.charAt(a - 2) === "=" ? 2 : A.charAt(a - 1) === "=" ? 1 : 0;
    s = new e((A.length * 3) / 4 - o);
    i = o > 0 ? A.length - 4 : A.length;
    var c = 0;
    function g(A) {
      s[c++] = A;
    }
    t = 0;
    n = 0;
    for (; t < i; t += 4, n += 3) {
      g(
        ((r =
          (B(A.charAt(t)) << 18) |
          (B(A.charAt(t + 1)) << 12) |
          (B(A.charAt(t + 2)) << 6) |
          B(A.charAt(t + 3))) &
          16711680) >>
          16,
      );
      g((r & 65280) >> 8);
      g(r & 255);
    }
    if (o === 2) {
      g((r = (B(A.charAt(t)) << 2) | (B(A.charAt(t + 1)) >> 4)) & 255);
    } else if (o === 1) {
      g(
        ((r =
          (B(A.charAt(t)) << 10) |
          (B(A.charAt(t + 1)) << 4) |
          (B(A.charAt(t + 2)) >> 2)) >>
          8) &
          255,
      );
      g(r & 255);
    }
    return s;
  };
  A.fromByteArray = function (A) {
    var e;
    var t;
    var n;
    var i;
    var r = A.length % 3;
    var o = "";
    function s(A) {
      return "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charAt(
        A,
      );
    }
    e = 0;
    n = A.length - r;
    for (; e < n; e += 3) {
      t = (A[e] << 16) + (A[e + 1] << 8) + A[e + 2];
      o +=
        s(((i = t) >> 18) & 63) +
        s((i >> 12) & 63) +
        s((i >> 6) & 63) +
        s(i & 63);
    }
    switch (r) {
      case 1:
        o += s((t = A[A.length - 1]) >> 2);
        o += s((t << 4) & 63);
        o += "==";
        break;
      case 2:
        o += s((t = (A[A.length - 2] << 8) + A[A.length - 1]) >> 10);
        o += s((t >> 4) & 63);
        o += s((t << 2) & 63);
        o += "=";
    }
    return o;
  };
})(exports);
