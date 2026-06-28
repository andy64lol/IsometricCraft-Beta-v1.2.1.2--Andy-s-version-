exports.byteLength = function (A) {
  return (A.length * 3) / 4 - B(A);
};
exports.toByteArray = function (A) {
  var e;
  var t;
  var n;
  var o;
  var s;
  var a = A.length;
  o = B(A);
  s = new r((a * 3) / 4 - o);
  t = o > 0 ? a - 4 : a;
  var c = 0;
  for (e = 0; e < t; e += 4) {
    n =
      (i[A.charCodeAt(e)] << 18) |
      (i[A.charCodeAt(e + 1)] << 12) |
      (i[A.charCodeAt(e + 2)] << 6) |
      i[A.charCodeAt(e + 3)];
    s[c++] = (n >> 16) & 255;
    s[c++] = (n >> 8) & 255;
    s[c++] = n & 255;
  }
  if (o === 2) {
    n = (i[A.charCodeAt(e)] << 2) | (i[A.charCodeAt(e + 1)] >> 4);
    s[c++] = n & 255;
  } else if (o === 1) {
    n =
      (i[A.charCodeAt(e)] << 10) |
      (i[A.charCodeAt(e + 1)] << 4) |
      (i[A.charCodeAt(e + 2)] >> 2);
    s[c++] = (n >> 8) & 255;
    s[c++] = n & 255;
  }
  return s;
};
exports.fromByteArray = function (A) {
  var e;
  var t = A.length;
  var i = t % 3;
  var r = "";
  var o = [];
  for (var s = 0, a = t - i; s < a; s += 16383) {
    o.push(c(A, s, s + 16383 > a ? a : s + 16383));
  }
  if (i === 1) {
    e = A[t - 1];
    r += n[e >> 2];
    r += n[(e << 4) & 63];
    r += "==";
  } else if (i === 2) {
    e = (A[t - 2] << 8) + A[t - 1];
    r += n[e >> 10];
    r += n[(e >> 4) & 63];
    r += n[(e << 2) & 63];
    r += "=";
  }
  o.push(r);
  return o.join("");
};
var n = [];
var i = [];
var r = typeof Uint8Array != "undefined" ? Uint8Array : Array;
var o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var s = 0, a = o.length; s < a; ++s) {
  n[s] = o[s];
  i[o.charCodeAt(s)] = s;
}
function B(A) {
  var e = A.length;
  if (e % 4 > 0) {
    throw new Error("Invalid string. Length must be a multiple of 4");
  }
  if (A[e - 2] === "=") {
    return 2;
  } else if (A[e - 1] === "=") {
    return 1;
  } else {
    return 0;
  }
}
function c(A, e, t) {
  var i;
  var r;
  var o = [];
  for (var s = e; s < t; s += 3) {
    i = (A[s] << 16) + (A[s + 1] << 8) + A[s + 2];
    o.push(
      n[((r = i) >> 18) & 63] +
        n[(r >> 12) & 63] +
        n[(r >> 6) & 63] +
        n[r & 63],
    );
  }
  return o.join("");
}
i["-".charCodeAt(0)] = 62;
i["_".charCodeAt(0)] = 63;
