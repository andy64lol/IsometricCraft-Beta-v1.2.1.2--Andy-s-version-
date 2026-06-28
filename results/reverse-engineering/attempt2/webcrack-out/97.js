var A = require("./14.js");
(function (A) {
  function e() {}
  function t() {}
  var n = String.fromCharCode;
  var i = {}.toString;
  var r = i.call(A.SharedArrayBuffer);
  var o = i();
  var s = A.Uint8Array;
  var a = s || Array;
  var B = s ? ArrayBuffer : a;
  var c =
    B.isView ||
    function (A) {
      return A && "length" in A;
    };
  var g = i.call(B.prototype);
  B = t.prototype;
  var E = A.TextEncoder;
  var Q = new (s ? Uint16Array : a)(32);
  e.prototype.decode = function (A) {
    if (!c(A)) {
      var e = i.call(A);
      if (e !== g && e !== r && e !== o) {
        throw TypeError(
          "Failed to execute 'decode' on 'TextDecoder': The provided value is not of type '(ArrayBuffer or ArrayBufferView)'",
        );
      }
      A = s ? new a(A) : A || [];
    }
    var t;
    for (
      var B,
        E,
        u = (e = ""),
        l = 0,
        h = A.length | 0,
        w = (h - 32) | 0,
        C = 0,
        I = 0,
        M = 0,
        d = -1;
      l < h;
    ) {
      for (
        t = l <= w ? 32 : (h - l) | 0;
        M < t;
        l = (l + 1) | 0, M = (M + 1) | 0
      ) {
        switch ((B = A[l] & 255) >> 4) {
          case 15:
            if ((E = A[(l = (l + 1) | 0)] & 255) >> 6 != 2 || B > 247) {
              l = (l - 1) | 0;
              break;
            }
            C = ((B & 7) << 6) | (E & 63);
            I = 5;
            B = 256;
          case 14:
            C <<= 6;
            C |= ((B & 15) << 6) | ((E = A[(l = (l + 1) | 0)] & 255) & 63);
            I = E >> 6 == 2 ? (I + 4) | 0 : 24;
            B = (B + 256) & 768;
          case 13:
          case 12:
            C <<= 6;
            C |= ((B & 31) << 6) | ((E = A[(l = (l + 1) | 0)] & 255) & 63);
            I = (I + 7) | 0;
            if (l < h && E >> 6 == 2 && C >> I && C < 1114112) {
              B = C;
              if ((C = (C - 65536) | 0) >= 0) {
                d = (55296 + (C >> 10)) | 0;
                B = (56320 + (C & 1023)) | 0;
                if (M < 31) {
                  Q[M] = d;
                  M = (M + 1) | 0;
                  d = -1;
                } else {
                  E = d;
                  d = B;
                  B = E;
                }
              }
            } else {
              l = (l - (B >>= 8) - 1) | 0;
              B = 65533;
            }
            C = I = 0;
            t = l <= w ? 32 : (h - l) | 0;
          default:
            Q[M] = B;
            continue;
          case 11:
          case 10:
          case 9:
          case 8:
        }
        Q[M] = 65533;
      }
      u += n(
        Q[0],
        Q[1],
        Q[2],
        Q[3],
        Q[4],
        Q[5],
        Q[6],
        Q[7],
        Q[8],
        Q[9],
        Q[10],
        Q[11],
        Q[12],
        Q[13],
        Q[14],
        Q[15],
        Q[16],
        Q[17],
        Q[18],
        Q[19],
        Q[20],
        Q[21],
        Q[22],
        Q[23],
        Q[24],
        Q[25],
        Q[26],
        Q[27],
        Q[28],
        Q[29],
        Q[30],
        Q[31],
      );
      if (M < 32) {
        u = u.slice(0, (M - 32) | 0);
      }
      if (l < h) {
        Q[0] = d;
        M = ~d >>> 31;
        d = -1;
        if (u.length < e.length) {
          continue;
        }
      } else if (d !== -1) {
        u += n(d);
      }
      e += u;
      u = "";
    }
    return e;
  };
  B.encode = function (A) {
    var e;
    var t = (A = A === undefined ? "" : "" + A).length | 0;
    var n = new a((8 + (t << 1)) | 0);
    var i = 0;
    var r = !s;
    for (e = 0; e < t; e = (e + 1) | 0, i = (i + 1) | 0) {
      var o = A.charCodeAt(e) | 0;
      if (o <= 127) {
        n[i] = o;
      } else {
        if (o <= 2047) {
          n[i] = (o >> 6) | 192;
        } else {
          A: {
            if (o >= 55296) {
              if (o <= 56319) {
                var B = A.charCodeAt((e = (e + 1) | 0)) | 0;
                if (B >= 56320 && B <= 57343) {
                  if ((o = ((o << 10) + B - 56613888) | 0) > 65535) {
                    n[i] = (o >> 18) | 240;
                    n[(i = (i + 1) | 0)] = ((o >> 12) & 63) | 128;
                    n[(i = (i + 1) | 0)] = ((o >> 6) & 63) | 128;
                    n[(i = (i + 1) | 0)] = (o & 63) | 128;
                    continue;
                  }
                  break A;
                }
                o = 65533;
              } else if (o <= 57343) {
                o = 65533;
              }
            }
            if (!r && e << 1 < i && e << 1 < ((i - 7) | 0)) {
              r = true;
              (B = new a(t * 3)).set(n);
              n = B;
            }
          }
          n[i] = (o >> 12) | 224;
          n[(i = (i + 1) | 0)] = ((o >> 6) & 63) | 128;
        }
        n[(i = (i + 1) | 0)] = (o & 63) | 128;
      }
    }
    if (s) {
      return n.subarray(0, i);
    } else {
      return n.slice(0, i);
    }
  };
  if (!E) {
    A.TextDecoder = e;
    A.TextEncoder = t;
  }
})(
  "" + undefined == typeof A
    ? "" + undefined == typeof self
      ? this
      : self
    : A,
);
