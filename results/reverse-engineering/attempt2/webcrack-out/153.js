exports.byteLength = function (A) {
  var e = B(A);
  var t = e[0];
  var n = e[1];
  return ((t + n) * 3) / 4 - n;
};
exports.toByteArray = function (A) {
  var e;
  var t;
  var n = B(A);
  var o = n[0];
  var s = n[1];
  var a = new r(
    (function (A, e, t) {
      return ((e + t) * 3) / 4 - t;
    })(0, o, s),
  );
  var c = 0;
  var g = s > 0 ? o - 4 : o;
  for (t = 0; t < g; t += 4) {
    e =
      (i[A.charCodeAt(t)] << 18) |
      (i[A.charCodeAt(t + 1)] << 12) |
      (i[A.charCodeAt(t + 2)] << 6) |
      i[A.charCodeAt(t + 3)];
    a[c++] = (e >> 16) & 255;
    a[c++] = (e >> 8) & 255;
    a[c++] = e & 255;
  }
  if (s === 2) {
    e = (i[A.charCodeAt(t)] << 2) | (i[A.charCodeAt(t + 1)] >> 4);
    a[c++] = e & 255;
  }
  if (s === 1) {
    e =
      (i[A.charCodeAt(t)] << 10) |
      (i[A.charCodeAt(t + 1)] << 4) |
      (i[A.charCodeAt(t + 2)] >> 2);
    a[c++] = (e >> 8) & 255;
    a[c++] = e & 255;
  }
  return a;
};
exports.fromByteArray = function (A) {
  var e;
  var t = A.length;
  var i = t % 3;
  var r = [];
  for (var o = 0, s = t - i; o < s; o += 16383) {
    r.push(c(A, o, o + 16383 > s ? s : o + 16383));
  }
  if (i === 1) {
    e = A[t - 1];
    r.push(n[e >> 2] + n[(e << 4) & 63] + "==");
  } else if (i === 2) {
    e = (A[t - 2] << 8) + A[t - 1];
    r.push(n[e >> 10] + n[(e >> 4) & 63] + n[(e << 2) & 63] + "=");
  }
  return r.join("");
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
  var t = A.indexOf("=");
  if (t === -1) {
    t = e;
  }
  return [t, t === e ? 0 : 4 - (t % 4)];
}
function c(A, e, t) {
  var i;
  var r;
  var o = [];
  for (var s = e; s < t; s += 3) {
    i =
      ((A[s] << 16) & 16711680) + ((A[s + 1] << 8) & 65280) + (A[s + 2] & 255);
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
