var n = exports;
n.length = function (A) {
  var e = 0;
  var t = 0;
  for (var n = 0; n < A.length; ++n) {
    if ((t = A.charCodeAt(n)) < 128) {
      e += 1;
    } else if (t < 2048) {
      e += 2;
    } else if ((t & 64512) == 55296 && (A.charCodeAt(n + 1) & 64512) == 56320) {
      ++n;
      e += 4;
    } else {
      e += 3;
    }
  }
  return e;
};
n.read = function (A, e, t) {
  if (t - e < 1) {
    return "";
  }
  for (var n = "", i = e; i < t;) {
    var r = A[i++];
    if (r <= 127) {
      n += String.fromCharCode(r);
    } else if (r >= 192 && r < 224) {
      var o = ((r & 31) << 6) | (A[i++] & 63);
      n += o >= 128 ? String.fromCharCode(o) : "�";
    } else if (r >= 224 && r < 240) {
      var s = ((r & 15) << 12) | ((A[i++] & 63) << 6) | (A[i++] & 63);
      n += s >= 2048 ? String.fromCharCode(s) : "�";
    } else if (r >= 240) {
      var a =
        ((r & 7) << 18) |
        ((A[i++] & 63) << 12) |
        ((A[i++] & 63) << 6) |
        (A[i++] & 63);
      if (a < 65536 || a > 1114111) {
        n += "�";
      } else {
        a -= 65536;
        n += String.fromCharCode(55296 + (a >> 10));
        n += String.fromCharCode(56320 + (a & 1023));
      }
    }
  }
  return n;
};
n.write = function (A, e, t) {
  var n;
  var i;
  var r = t;
  for (var o = 0; o < A.length; ++o) {
    if ((n = A.charCodeAt(o)) < 128) {
      e[t++] = n;
    } else if (n < 2048) {
      e[t++] = (n >> 6) | 192;
      e[t++] = (n & 63) | 128;
    } else if (
      (n & 64512) == 55296 &&
      ((i = A.charCodeAt(o + 1)) & 64512) == 56320
    ) {
      n = 65536 + ((n & 1023) << 10) + (i & 1023);
      ++o;
      e[t++] = (n >> 18) | 240;
      e[t++] = ((n >> 12) & 63) | 128;
      e[t++] = ((n >> 6) & 63) | 128;
      e[t++] = (n & 63) | 128;
    } else {
      e[t++] = (n >> 12) | 224;
      e[t++] = ((n >> 6) & 63) | 128;
      e[t++] = (n & 63) | 128;
    }
  }
  return t - r;
};
