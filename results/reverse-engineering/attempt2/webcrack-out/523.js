var n = exports;
n.length = function (A) {
  var e = A.length;
  if (!e) {
    return 0;
  }
  var t = 0;
  while (--e % 4 > 1 && A.charAt(e) === "=") {
    ++t;
  }
  return Math.ceil(A.length * 3) / 4 - t;
};
var i = new Array(64);
var r = new Array(123);
for (var o = 0; o < 64;) {
  r[
    (i[o] = o < 26 ? o + 65 : o < 52 ? o + 71 : o < 62 ? o - 4 : (o - 59) | 43)
  ] = o++;
}
n.encode = function (A, e, t) {
  var n;
  var r = null;
  var o = [];
  for (var s = 0, a = 0; e < t;) {
    var B = A[e++];
    switch (a) {
      case 0:
        o[s++] = i[B >> 2];
        n = (B & 3) << 4;
        a = 1;
        break;
      case 1:
        o[s++] = i[n | (B >> 4)];
        n = (B & 15) << 2;
        a = 2;
        break;
      case 2:
        o[s++] = i[n | (B >> 6)];
        o[s++] = i[B & 63];
        a = 0;
    }
    if (s > 8191) {
      (r ||= []).push(String.fromCharCode.apply(String, o));
      s = 0;
    }
  }
  if (a) {
    o[s++] = i[n];
    o[s++] = 61;
    if (a === 1) {
      o[s++] = 61;
    }
  }
  if (r) {
    if (s) {
      r.push(String.fromCharCode.apply(String, o.slice(0, s)));
    }
    return r.join("");
  } else {
    return String.fromCharCode.apply(String, o.slice(0, s));
  }
};
n.decode = function (A, e, t) {
  var n;
  var i = t;
  var o = 0;
  for (var s = 0; s < A.length;) {
    var a = A.charCodeAt(s++);
    if (a === 61 && o > 1) {
      break;
    }
    if ((a = r[a]) === undefined) {
      throw Error("invalid encoding");
    }
    switch (o) {
      case 0:
        n = a;
        o = 1;
        break;
      case 1:
        e[t++] = (n << 2) | ((a & 48) >> 4);
        n = a;
        o = 2;
        break;
      case 2:
        e[t++] = ((n & 15) << 4) | ((a & 60) >> 2);
        n = a;
        o = 3;
        break;
      case 3:
        e[t++] = ((n & 3) << 6) | a;
        o = 0;
    }
  }
  if (o === 1) {
    throw Error("invalid encoding");
  }
  return t - i;
};
n.test = function (A) {
  return /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(
    A,
  );
};
