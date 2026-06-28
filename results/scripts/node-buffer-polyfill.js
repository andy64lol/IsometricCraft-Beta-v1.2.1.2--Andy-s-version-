/**
 * @file node-buffer-polyfill.js
 * @tier polyfills
 * @origin webpack module 23.js (webcrack-extracted)
 *
 * Node.js Buffer polyfill for the browser. Provides Buffer.from(), Buffer.alloc() etc. required by JSZip and other modules.
 */
import A from "../reverse-engineering/attempt2/webcrack-out/14.js";
import n from "../reverse-engineering/attempt2/webcrack-out/153.js";
import i from "../reverse-engineering/attempt2/webcrack-out/154.js";
import r from "../reverse-engineering/attempt2/webcrack-out/155.js";

/*!
 * The buffer module from node.js, for the browser.
 *
 * @author   Feross Aboukhadijeh <http://feross.org>
 * @license  MIT
 */
function o() {
  if (a.TYPED_ARRAY_SUPPORT) {
    return 2147483647;
  } else {
    return 1073741823;
  }
}
function s(A, e) {
  if (o() < e) {
    throw new RangeError("Invalid typed array length");
  }
  if (a.TYPED_ARRAY_SUPPORT) {
    (A = new Uint8Array(e)).__proto__ = a.prototype;
  } else {
    if (A === null) {
      A = new a(e);
    }
    A.length = e;
  }
  return A;
}
function a(A, e, t) {
  if (!a.TYPED_ARRAY_SUPPORT && !(this instanceof a)) {
    return new a(A, e, t);
  }
  if (typeof A == "number") {
    if (typeof e == "string") {
      throw new Error(
        "If encoding is specified then the first argument must be a string",
      );
    }
    return g(this, A);
  }
  return B(this, A, e, t);
}
function B(A, e, t, n) {
  if (typeof e == "number") {
    throw new TypeError('"value" argument must not be a number');
  }
  if (typeof ArrayBuffer != "undefined" && e instanceof ArrayBuffer) {
    return (function (A, e, t, n) {
      e.byteLength;
      if (t < 0 || e.byteLength < t) {
        throw new RangeError("'offset' is out of bounds");
      }
      if (e.byteLength < t + (n || 0)) {
        throw new RangeError("'length' is out of bounds");
      }
      e =
        t === undefined && n === undefined
          ? new Uint8Array(e)
          : n === undefined
            ? new Uint8Array(e, t)
            : new Uint8Array(e, t, n);
      if (a.TYPED_ARRAY_SUPPORT) {
        (A = e).__proto__ = a.prototype;
      } else {
        A = E(A, e);
      }
      return A;
    })(A, e, t, n);
  } else if (typeof e == "string") {
    return (function (A, e, t) {
      if (typeof t != "string" || t === "") {
        t = "utf8";
      }
      if (!a.isEncoding(t)) {
        throw new TypeError('"encoding" must be a valid string encoding');
      }
      var n = u(e, t) | 0;
      var i = (A = s(A, n)).write(e, t);
      if (i !== n) {
        A = A.slice(0, i);
      }
      return A;
    })(A, e, t);
  } else {
    return (function (A, e) {
      if (a.isBuffer(e)) {
        var t = Q(e.length) | 0;
        if ((A = s(A, t)).length !== 0) {
          e.copy(A, 0, 0, t);
        }
        return A;
      }
      if (e) {
        if (
          (typeof ArrayBuffer != "undefined" &&
            e.buffer instanceof ArrayBuffer) ||
          "length" in e
        ) {
          if (typeof e.length != "number" || (n = e.length) != n) {
            return s(A, 0);
          } else {
            return E(A, e);
          }
        }
        if (e.type === "Buffer" && r(e.data)) {
          return E(A, e.data);
        }
      }
      var n;
      throw new TypeError(
        "First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.",
      );
    })(A, e);
  }
}
function c(A) {
  if (typeof A != "number") {
    throw new TypeError('"size" argument must be a number');
  }
  if (A < 0) {
    throw new RangeError('"size" argument must not be negative');
  }
}
function g(A, e) {
  c(e);
  A = s(A, e < 0 ? 0 : Q(e) | 0);
  if (!a.TYPED_ARRAY_SUPPORT) {
    for (var t = 0; t < e; ++t) {
      A[t] = 0;
    }
  }
  return A;
}
function E(A, e) {
  var t = e.length < 0 ? 0 : Q(e.length) | 0;
  A = s(A, t);
  for (var n = 0; n < t; n += 1) {
    A[n] = e[n] & 255;
  }
  return A;
}
function Q(A) {
  if (A >= o()) {
    throw new RangeError(
      "Attempt to allocate Buffer larger than maximum size: 0x" +
        o().toString(16) +
        " bytes",
    );
  }
  return A | 0;
}
function u(A, e) {
  if (a.isBuffer(A)) {
    return A.length;
  }
  if (
    typeof ArrayBuffer != "undefined" &&
    typeof ArrayBuffer.isView == "function" &&
    (ArrayBuffer.isView(A) || A instanceof ArrayBuffer)
  ) {
    return A.byteLength;
  }
  if (typeof A != "string") {
    A = "" + A;
  }
  var t = A.length;
  if (t === 0) {
    return 0;
  }
  var n = false;
  while (true) {
    switch (e) {
      case "ascii":
      case "latin1":
      case "binary":
        return t;
      case "utf8":
      case "utf-8":
      case undefined:
        return j(A).length;
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return t * 2;
      case "hex":
        return t >>> 1;
      case "base64":
        return J(A).length;
      default:
        if (n) {
          return j(A).length;
        }
        e = ("" + e).toLowerCase();
        n = true;
    }
  }
}
function l(A, e, t) {
  var n = false;
  if (e === undefined || e < 0) {
    e = 0;
  }
  if (e > this.length) {
    return "";
  }
  if (t === undefined || t > this.length) {
    t = this.length;
  }
  if (t <= 0) {
    return "";
  }
  if ((t >>>= 0) <= (e >>>= 0)) {
    return "";
  }
  for (A ||= "utf8"; ;) {
    switch (A) {
      case "hex":
        return y(this, e, t);
      case "utf8":
      case "utf-8":
        return D(this, e, t);
      case "ascii":
        return Y(this, e, t);
      case "latin1":
      case "binary":
        return N(this, e, t);
      case "base64":
        return F(this, e, t);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return U(this, e, t);
      default:
        if (n) {
          throw new TypeError("Unknown encoding: " + A);
        }
        A = (A + "").toLowerCase();
        n = true;
    }
  }
}
function h(A, e, t) {
  var n = A[e];
  A[e] = A[t];
  A[t] = n;
}
function w(A, e, t, n, i) {
  if (A.length === 0) {
    return -1;
  }
  if (typeof t == "string") {
    n = t;
    t = 0;
  } else if (t > 2147483647) {
    t = 2147483647;
  } else if (t < -2147483648) {
    t = -2147483648;
  }
  t = +t;
  if (isNaN(t)) {
    t = i ? 0 : A.length - 1;
  }
  if (t < 0) {
    t = A.length + t;
  }
  if (t >= A.length) {
    if (i) {
      return -1;
    }
    t = A.length - 1;
  } else if (t < 0) {
    if (!i) {
      return -1;
    }
    t = 0;
  }
  if (typeof e == "string") {
    e = a.from(e, n);
  }
  if (a.isBuffer(e)) {
    if (e.length === 0) {
      return -1;
    } else {
      return C(A, e, t, n, i);
    }
  }
  if (typeof e == "number") {
    e &= 255;
    if (
      a.TYPED_ARRAY_SUPPORT &&
      typeof Uint8Array.prototype.indexOf == "function"
    ) {
      if (i) {
        return Uint8Array.prototype.indexOf.call(A, e, t);
      } else {
        return Uint8Array.prototype.lastIndexOf.call(A, e, t);
      }
    } else {
      return C(A, [e], t, n, i);
    }
  }
  throw new TypeError("val must be string, number or Buffer");
}
function C(A, e, t, n, i) {
  var r;
  var o = 1;
  var s = A.length;
  var a = e.length;
  if (
    n !== undefined &&
    ((n = String(n).toLowerCase()) === "ucs2" ||
      n === "ucs-2" ||
      n === "utf16le" ||
      n === "utf-16le")
  ) {
    if (A.length < 2 || e.length < 2) {
      return -1;
    }
    o = 2;
    s /= 2;
    a /= 2;
    t /= 2;
  }
  function B(A, e) {
    if (o === 1) {
      return A[e];
    } else {
      return A.readUInt16BE(e * o);
    }
  }
  if (i) {
    var c = -1;
    for (r = t; r < s; r++) {
      if (B(A, r) === B(e, c === -1 ? 0 : r - c)) {
        if (c === -1) {
          c = r;
        }
        if (r - c + 1 === a) {
          return c * o;
        }
      } else {
        if (c !== -1) {
          r -= r - c;
        }
        c = -1;
      }
    }
  } else {
    if (t + a > s) {
      t = s - a;
    }
    r = t;
    for (; r >= 0; r--) {
      var g = true;
      for (var E = 0; E < a; E++) {
        if (B(A, r + E) !== B(e, E)) {
          g = false;
          break;
        }
      }
      if (g) {
        return r;
      }
    }
  }
  return -1;
}
function I(A, e, t, n) {
  t = Number(t) || 0;
  var i = A.length - t;
  if (n) {
    if ((n = Number(n)) > i) {
      n = i;
    }
  } else {
    n = i;
  }
  var r = e.length;
  if (r % 2 != 0) {
    throw new TypeError("Invalid hex string");
  }
  if (n > r / 2) {
    n = r / 2;
  }
  for (var o = 0; o < n; ++o) {
    var s = parseInt(e.substr(o * 2, 2), 16);
    if (isNaN(s)) {
      return o;
    }
    A[t + o] = s;
  }
  return o;
}
function M(A, e, t, n) {
  return z(j(e, A.length - t), A, t, n);
}
function d(A, e, t, n) {
  return z(
    (function (A) {
      var e = [];
      for (var t = 0; t < A.length; ++t) {
        e.push(A.charCodeAt(t) & 255);
      }
      return e;
    })(e),
    A,
    t,
    n,
  );
}
function p(A, e, t, n) {
  return d(A, e, t, n);
}
function m(A, e, t, n) {
  return z(J(e), A, t, n);
}
function f(A, e, t, n) {
  return z(
    (function (A, e) {
      var t;
      var n;
      var i;
      var r = [];
      for (var o = 0; o < A.length && !((e -= 2) < 0); ++o) {
        t = A.charCodeAt(o);
        n = t >> 8;
        i = t % 256;
        r.push(i);
        r.push(n);
      }
      return r;
    })(e, A.length - t),
    A,
    t,
    n,
  );
}
function F(A, e, t) {
  if (e === 0 && t === A.length) {
    return n.fromByteArray(A);
  } else {
    return n.fromByteArray(A.slice(e, t));
  }
}
function D(A, e, t) {
  t = Math.min(A.length, t);
  var n = [];
  for (var i = e; i < t;) {
    var r;
    var o;
    var s;
    var a;
    var B = A[i];
    var c = null;
    var g = B > 239 ? 4 : B > 223 ? 3 : B > 191 ? 2 : 1;
    if (i + g <= t) {
      switch (g) {
        case 1:
          if (B < 128) {
            c = B;
          }
          break;
        case 2:
          if (
            ((r = A[i + 1]) & 192) == 128 &&
            (a = ((B & 31) << 6) | (r & 63)) > 127
          ) {
            c = a;
          }
          break;
        case 3:
          r = A[i + 1];
          o = A[i + 2];
          if (
            (r & 192) == 128 &&
            (o & 192) == 128 &&
            (a = ((B & 15) << 12) | ((r & 63) << 6) | (o & 63)) > 2047 &&
            (a < 55296 || a > 57343)
          ) {
            c = a;
          }
          break;
        case 4:
          r = A[i + 1];
          o = A[i + 2];
          s = A[i + 3];
          if (
            (r & 192) == 128 &&
            (o & 192) == 128 &&
            (s & 192) == 128 &&
            (a =
              ((B & 15) << 18) |
              ((r & 63) << 12) |
              ((o & 63) << 6) |
              (s & 63)) > 65535 &&
            a < 1114112
          ) {
            c = a;
          }
      }
    }
    if (c === null) {
      c = 65533;
      g = 1;
    } else if (c > 65535) {
      c -= 65536;
      n.push(((c >>> 10) & 1023) | 55296);
      c = (c & 1023) | 56320;
    }
    n.push(c);
    i += g;
  }
  return (function (A) {
    var e = A.length;
    if (e <= 4096) {
      return String.fromCharCode.apply(String, A);
    }
    var t = "";
    var n = 0;
    while (n < e) {
      t += String.fromCharCode.apply(String, A.slice(n, (n += 4096)));
    }
    return t;
  })(n);
}
export const Buffer = a;
export const SlowBuffer = function (A) {
  if (+A != A) {
    A = 0;
  }
  return a.alloc(+A);
};
export const INSPECT_MAX_BYTES = 50;
a.TYPED_ARRAY_SUPPORT =
  A.TYPED_ARRAY_SUPPORT !== undefined
    ? A.TYPED_ARRAY_SUPPORT
    : (function () {
        try {
          var A = new Uint8Array(1);
          A.__proto__ = {
            __proto__: Uint8Array.prototype,
            foo: function () {
              return 42;
            },
          };
          return (
            A.foo() === 42 &&
            typeof A.subarray == "function" &&
            A.subarray(1, 1).byteLength === 0
          );
        } catch (A) {
          return false;
        }
      })();
export const kMaxLength = o();
a.poolSize = 8192;
a._augment = function (A) {
  A.__proto__ = a.prototype;
  return A;
};
a.from = function (A, e, t) {
  return B(null, A, e, t);
};
if (a.TYPED_ARRAY_SUPPORT) {
  a.prototype.__proto__ = Uint8Array.prototype;
  a.__proto__ = Uint8Array;
  if (
    typeof Symbol != "undefined" &&
    Symbol.species &&
    a[Symbol.species] === a
  ) {
    Object.defineProperty(a, Symbol.species, {
      value: null,
      configurable: true,
    });
  }
}
a.alloc = function (A, e, t) {
  return (function (A, e, t, n) {
    c(e);
    if (e <= 0) {
      return s(A, e);
    } else if (t !== undefined) {
      if (typeof n == "string") {
        return s(A, e).fill(t, n);
      } else {
        return s(A, e).fill(t);
      }
    } else {
      return s(A, e);
    }
  })(null, A, e, t);
};
a.allocUnsafe = function (A) {
  return g(null, A);
};
a.allocUnsafeSlow = function (A) {
  return g(null, A);
};
a.isBuffer = function (A) {
  return A != null && !!A._isBuffer;
};
a.compare = function (A, e) {
  if (!a.isBuffer(A) || !a.isBuffer(e)) {
    throw new TypeError("Arguments must be Buffers");
  }
  if (A === e) {
    return 0;
  }
  var t = A.length;
  var n = e.length;
  for (var i = 0, r = Math.min(t, n); i < r; ++i) {
    if (A[i] !== e[i]) {
      t = A[i];
      n = e[i];
      break;
    }
  }
  if (t < n) {
    return -1;
  } else if (n < t) {
    return 1;
  } else {
    return 0;
  }
};
a.isEncoding = function (A) {
  switch (String(A).toLowerCase()) {
    case "hex":
    case "utf8":
    case "utf-8":
    case "ascii":
    case "latin1":
    case "binary":
    case "base64":
    case "ucs2":
    case "ucs-2":
    case "utf16le":
    case "utf-16le":
      return true;
    default:
      return false;
  }
};
a.concat = function (A, e) {
  if (!r(A)) {
    throw new TypeError('"list" argument must be an Array of Buffers');
  }
  if (A.length === 0) {
    return a.alloc(0);
  }
  var t;
  if (e === undefined) {
    e = 0;
    t = 0;
    for (; t < A.length; ++t) {
      e += A[t].length;
    }
  }
  var n = a.allocUnsafe(e);
  var i = 0;
  for (t = 0; t < A.length; ++t) {
    var o = A[t];
    if (!a.isBuffer(o)) {
      throw new TypeError('"list" argument must be an Array of Buffers');
    }
    o.copy(n, i);
    i += o.length;
  }
  return n;
};
a.byteLength = u;
a.prototype._isBuffer = true;
a.prototype.swap16 = function () {
  var A = this.length;
  if (A % 2 != 0) {
    throw new RangeError("Buffer size must be a multiple of 16-bits");
  }
  for (var e = 0; e < A; e += 2) {
    h(this, e, e + 1);
  }
  return this;
};
a.prototype.swap32 = function () {
  var A = this.length;
  if (A % 4 != 0) {
    throw new RangeError("Buffer size must be a multiple of 32-bits");
  }
  for (var e = 0; e < A; e += 4) {
    h(this, e, e + 3);
    h(this, e + 1, e + 2);
  }
  return this;
};
a.prototype.swap64 = function () {
  var A = this.length;
  if (A % 8 != 0) {
    throw new RangeError("Buffer size must be a multiple of 64-bits");
  }
  for (var e = 0; e < A; e += 8) {
    h(this, e, e + 7);
    h(this, e + 1, e + 6);
    h(this, e + 2, e + 5);
    h(this, e + 3, e + 4);
  }
  return this;
};
a.prototype.toString = function () {
  var A = this.length | 0;
  if (A === 0) {
    return "";
  } else if (arguments.length === 0) {
    return D(this, 0, A);
  } else {
    return l.apply(this, arguments);
  }
};
a.prototype.equals = function (A) {
  if (!a.isBuffer(A)) {
    throw new TypeError("Argument must be a Buffer");
  }
  return this === A || a.compare(this, A) === 0;
};
a.prototype.inspect = function () {
  var A = "";
  var t = exports.INSPECT_MAX_BYTES;
  if (this.length > 0) {
    A = this.toString("hex", 0, t).match(/.{2}/g).join(" ");
    if (this.length > t) {
      A += " ... ";
    }
  }
  return "<Buffer " + A + ">";
};
a.prototype.compare = function (A, e, t, n, i) {
  if (!a.isBuffer(A)) {
    throw new TypeError("Argument must be a Buffer");
  }
  if (e === undefined) {
    e = 0;
  }
  if (t === undefined) {
    t = A ? A.length : 0;
  }
  if (n === undefined) {
    n = 0;
  }
  if (i === undefined) {
    i = this.length;
  }
  if (e < 0 || t > A.length || n < 0 || i > this.length) {
    throw new RangeError("out of range index");
  }
  if (n >= i && e >= t) {
    return 0;
  }
  if (n >= i) {
    return -1;
  }
  if (e >= t) {
    return 1;
  }
  if (this === A) {
    return 0;
  }
  var r = (i >>>= 0) - (n >>>= 0);
  var o = (t >>>= 0) - (e >>>= 0);
  for (
    var s = Math.min(r, o), B = this.slice(n, i), c = A.slice(e, t), g = 0;
    g < s;
    ++g
  ) {
    if (B[g] !== c[g]) {
      r = B[g];
      o = c[g];
      break;
    }
  }
  if (r < o) {
    return -1;
  } else if (o < r) {
    return 1;
  } else {
    return 0;
  }
};
a.prototype.includes = function (A, e, t) {
  return this.indexOf(A, e, t) !== -1;
};
a.prototype.indexOf = function (A, e, t) {
  return w(this, A, e, t, true);
};
a.prototype.lastIndexOf = function (A, e, t) {
  return w(this, A, e, t, false);
};
a.prototype.write = function (A, e, t, n) {
  if (e === undefined) {
    n = "utf8";
    t = this.length;
    e = 0;
  } else if (t === undefined && typeof e == "string") {
    n = e;
    t = this.length;
    e = 0;
  } else {
    if (!isFinite(e)) {
      throw new Error(
        "Buffer.write(string, encoding, offset[, length]) is no longer supported",
      );
    }
    e |= 0;
    if (isFinite(t)) {
      t |= 0;
      if (n === undefined) {
        n = "utf8";
      }
    } else {
      n = t;
      t = undefined;
    }
  }
  var i = this.length - e;
  if (t === undefined || t > i) {
    t = i;
  }
  if ((A.length > 0 && (t < 0 || e < 0)) || e > this.length) {
    throw new RangeError("Attempt to write outside buffer bounds");
  }
  n ||= "utf8";
  var r = false;
  while (true) {
    switch (n) {
      case "hex":
        return I(this, A, e, t);
      case "utf8":
      case "utf-8":
        return M(this, A, e, t);
      case "ascii":
        return d(this, A, e, t);
      case "latin1":
      case "binary":
        return p(this, A, e, t);
      case "base64":
        return m(this, A, e, t);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return f(this, A, e, t);
      default:
        if (r) {
          throw new TypeError("Unknown encoding: " + n);
        }
        n = ("" + n).toLowerCase();
        r = true;
    }
  }
};
a.prototype.toJSON = function () {
  return {
    type: "Buffer",
    data: Array.prototype.slice.call(this._arr || this, 0),
  };
};
function Y(A, e, t) {
  var n = "";
  t = Math.min(A.length, t);
  for (var i = e; i < t; ++i) {
    n += String.fromCharCode(A[i] & 127);
  }
  return n;
}
function N(A, e, t) {
  var n = "";
  t = Math.min(A.length, t);
  for (var i = e; i < t; ++i) {
    n += String.fromCharCode(A[i]);
  }
  return n;
}
function y(A, e, t) {
  var n = A.length;
  if (!e || e < 0) {
    e = 0;
  }
  if (!t || t < 0 || t > n) {
    t = n;
  }
  var i = "";
  for (var r = e; r < t; ++r) {
    i += k(A[r]);
  }
  return i;
}
function U(A, e, t) {
  for (var n = A.slice(e, t), i = "", r = 0; r < n.length; r += 2) {
    i += String.fromCharCode(n[r] + n[r + 1] * 256);
  }
  return i;
}
function T(A, e, t) {
  if (A % 1 != 0 || A < 0) {
    throw new RangeError("offset is not uint");
  }
  if (A + e > t) {
    throw new RangeError("Trying to access beyond buffer length");
  }
}
function x(A, e, t, n, i, r) {
  if (!a.isBuffer(A)) {
    throw new TypeError('"buffer" argument must be a Buffer instance');
  }
  if (e > i || e < r) {
    throw new RangeError('"value" argument is out of bounds');
  }
  if (t + n > A.length) {
    throw new RangeError("Index out of range");
  }
}
function R(A, e, t, n) {
  if (e < 0) {
    e = 65535 + e + 1;
  }
  for (var i = 0, r = Math.min(A.length - t, 2); i < r; ++i) {
    A[t + i] = (e & (255 << ((n ? i : 1 - i) * 8))) >>> ((n ? i : 1 - i) * 8);
  }
}
function G(A, e, t, n) {
  if (e < 0) {
    e = 4294967295 + e + 1;
  }
  for (var i = 0, r = Math.min(A.length - t, 4); i < r; ++i) {
    A[t + i] = (e >>> ((n ? i : 3 - i) * 8)) & 255;
  }
}
function b(A, e, t, n, i, r) {
  if (t + n > A.length) {
    throw new RangeError("Index out of range");
  }
  if (t < 0) {
    throw new RangeError("Index out of range");
  }
}
function S(A, e, t, n, r) {
  if (!r) {
    b(A, 0, t, 4);
  }
  i.write(A, e, t, n, 23, 4);
  return t + 4;
}
function H(A, e, t, n, r) {
  if (!r) {
    b(A, 0, t, 8);
  }
  i.write(A, e, t, n, 52, 8);
  return t + 8;
}
a.prototype.slice = function (A, e) {
  var t;
  var n = this.length;
  if ((A = ~~A) < 0) {
    if ((A += n) < 0) {
      A = 0;
    }
  } else if (A > n) {
    A = n;
  }
  if ((e = e === undefined ? n : ~~e) < 0) {
    if ((e += n) < 0) {
      e = 0;
    }
  } else if (e > n) {
    e = n;
  }
  if (e < A) {
    e = A;
  }
  if (a.TYPED_ARRAY_SUPPORT) {
    (t = this.subarray(A, e)).__proto__ = a.prototype;
  } else {
    var i = e - A;
    t = new a(i, undefined);
    for (var r = 0; r < i; ++r) {
      t[r] = this[r + A];
    }
  }
  return t;
};
a.prototype.readUIntLE = function (A, e, t) {
  A |= 0;
  e |= 0;
  if (!t) {
    T(A, e, this.length);
  }
  var n = this[A];
  for (var i = 1, r = 0; ++r < e && (i *= 256);) {
    n += this[A + r] * i;
  }
  return n;
};
a.prototype.readUIntBE = function (A, e, t) {
  A |= 0;
  e |= 0;
  if (!t) {
    T(A, e, this.length);
  }
  var n = this[A + --e];
  for (var i = 1; e > 0 && (i *= 256);) {
    n += this[A + --e] * i;
  }
  return n;
};
a.prototype.readUInt8 = function (A, e) {
  if (!e) {
    T(A, 1, this.length);
  }
  return this[A];
};
a.prototype.readUInt16LE = function (A, e) {
  if (!e) {
    T(A, 2, this.length);
  }
  return this[A] | (this[A + 1] << 8);
};
a.prototype.readUInt16BE = function (A, e) {
  if (!e) {
    T(A, 2, this.length);
  }
  return (this[A] << 8) | this[A + 1];
};
a.prototype.readUInt32LE = function (A, e) {
  if (!e) {
    T(A, 4, this.length);
  }
  return (
    (this[A] | (this[A + 1] << 8) | (this[A + 2] << 16)) +
    this[A + 3] * 16777216
  );
};
a.prototype.readUInt32BE = function (A, e) {
  if (!e) {
    T(A, 4, this.length);
  }
  return (
    this[A] * 16777216 +
    ((this[A + 1] << 16) | (this[A + 2] << 8) | this[A + 3])
  );
};
a.prototype.readIntLE = function (A, e, t) {
  A |= 0;
  e |= 0;
  if (!t) {
    T(A, e, this.length);
  }
  var n = this[A];
  for (var i = 1, r = 0; ++r < e && (i *= 256);) {
    n += this[A + r] * i;
  }
  if (n >= (i *= 128)) {
    n -= Math.pow(2, e * 8);
  }
  return n;
};
a.prototype.readIntBE = function (A, e, t) {
  A |= 0;
  e |= 0;
  if (!t) {
    T(A, e, this.length);
  }
  for (var n = e, i = 1, r = this[A + --n]; n > 0 && (i *= 256);) {
    r += this[A + --n] * i;
  }
  if (r >= (i *= 128)) {
    r -= Math.pow(2, e * 8);
  }
  return r;
};
a.prototype.readInt8 = function (A, e) {
  if (!e) {
    T(A, 1, this.length);
  }
  if (this[A] & 128) {
    return (255 - this[A] + 1) * -1;
  } else {
    return this[A];
  }
};
a.prototype.readInt16LE = function (A, e) {
  if (!e) {
    T(A, 2, this.length);
  }
  var t = this[A] | (this[A + 1] << 8);
  if (t & 32768) {
    return t | 4294901760;
  } else {
    return t;
  }
};
a.prototype.readInt16BE = function (A, e) {
  if (!e) {
    T(A, 2, this.length);
  }
  var t = this[A + 1] | (this[A] << 8);
  if (t & 32768) {
    return t | 4294901760;
  } else {
    return t;
  }
};
a.prototype.readInt32LE = function (A, e) {
  if (!e) {
    T(A, 4, this.length);
  }
  return (
    this[A] | (this[A + 1] << 8) | (this[A + 2] << 16) | (this[A + 3] << 24)
  );
};
a.prototype.readInt32BE = function (A, e) {
  if (!e) {
    T(A, 4, this.length);
  }
  return (
    (this[A] << 24) | (this[A + 1] << 16) | (this[A + 2] << 8) | this[A + 3]
  );
};
a.prototype.readFloatLE = function (A, e) {
  if (!e) {
    T(A, 4, this.length);
  }
  return i.read(this, A, true, 23, 4);
};
a.prototype.readFloatBE = function (A, e) {
  if (!e) {
    T(A, 4, this.length);
  }
  return i.read(this, A, false, 23, 4);
};
a.prototype.readDoubleLE = function (A, e) {
  if (!e) {
    T(A, 8, this.length);
  }
  return i.read(this, A, true, 52, 8);
};
a.prototype.readDoubleBE = function (A, e) {
  if (!e) {
    T(A, 8, this.length);
  }
  return i.read(this, A, false, 52, 8);
};
a.prototype.writeUIntLE = function (A, e, t, n) {
  if (!((A = +A), (e |= 0), (t |= 0), n)) {
    x(this, A, e, t, Math.pow(2, t * 8) - 1, 0);
  }
  var i = 1;
  var r = 0;
  for (this[e] = A & 255; ++r < t && (i *= 256);) {
    this[e + r] = (A / i) & 255;
  }
  return e + t;
};
a.prototype.writeUIntBE = function (A, e, t, n) {
  if (!((A = +A), (e |= 0), (t |= 0), n)) {
    x(this, A, e, t, Math.pow(2, t * 8) - 1, 0);
  }
  var i = t - 1;
  var r = 1;
  for (this[e + i] = A & 255; --i >= 0 && (r *= 256);) {
    this[e + i] = (A / r) & 255;
  }
  return e + t;
};
a.prototype.writeUInt8 = function (A, e, t) {
  A = +A;
  e |= 0;
  if (!t) {
    x(this, A, e, 1, 255, 0);
  }
  if (!a.TYPED_ARRAY_SUPPORT) {
    A = Math.floor(A);
  }
  this[e] = A & 255;
  return e + 1;
};
a.prototype.writeUInt16LE = function (A, e, t) {
  A = +A;
  e |= 0;
  if (!t) {
    x(this, A, e, 2, 65535, 0);
  }
  if (a.TYPED_ARRAY_SUPPORT) {
    this[e] = A & 255;
    this[e + 1] = A >>> 8;
  } else {
    R(this, A, e, true);
  }
  return e + 2;
};
a.prototype.writeUInt16BE = function (A, e, t) {
  A = +A;
  e |= 0;
  if (!t) {
    x(this, A, e, 2, 65535, 0);
  }
  if (a.TYPED_ARRAY_SUPPORT) {
    this[e] = A >>> 8;
    this[e + 1] = A & 255;
  } else {
    R(this, A, e, false);
  }
  return e + 2;
};
a.prototype.writeUInt32LE = function (A, e, t) {
  A = +A;
  e |= 0;
  if (!t) {
    x(this, A, e, 4, 4294967295, 0);
  }
  if (a.TYPED_ARRAY_SUPPORT) {
    this[e + 3] = A >>> 24;
    this[e + 2] = A >>> 16;
    this[e + 1] = A >>> 8;
    this[e] = A & 255;
  } else {
    G(this, A, e, true);
  }
  return e + 4;
};
a.prototype.writeUInt32BE = function (A, e, t) {
  A = +A;
  e |= 0;
  if (!t) {
    x(this, A, e, 4, 4294967295, 0);
  }
  if (a.TYPED_ARRAY_SUPPORT) {
    this[e] = A >>> 24;
    this[e + 1] = A >>> 16;
    this[e + 2] = A >>> 8;
    this[e + 3] = A & 255;
  } else {
    G(this, A, e, false);
  }
  return e + 4;
};
a.prototype.writeIntLE = function (A, e, t, n) {
  A = +A;
  e |= 0;
  if (!n) {
    var i = Math.pow(2, t * 8 - 1);
    x(this, A, e, t, i - 1, -i);
  }
  var r = 0;
  var o = 1;
  var s = 0;
  for (this[e] = A & 255; ++r < t && (o *= 256);) {
    if (A < 0 && s === 0 && this[e + r - 1] !== 0) {
      s = 1;
    }
    this[e + r] = (((A / o) >> 0) - s) & 255;
  }
  return e + t;
};
a.prototype.writeIntBE = function (A, e, t, n) {
  A = +A;
  e |= 0;
  if (!n) {
    var i = Math.pow(2, t * 8 - 1);
    x(this, A, e, t, i - 1, -i);
  }
  var r = t - 1;
  var o = 1;
  var s = 0;
  for (this[e + r] = A & 255; --r >= 0 && (o *= 256);) {
    if (A < 0 && s === 0 && this[e + r + 1] !== 0) {
      s = 1;
    }
    this[e + r] = (((A / o) >> 0) - s) & 255;
  }
  return e + t;
};
a.prototype.writeInt8 = function (A, e, t) {
  A = +A;
  e |= 0;
  if (!t) {
    x(this, A, e, 1, 127, -128);
  }
  if (!a.TYPED_ARRAY_SUPPORT) {
    A = Math.floor(A);
  }
  if (A < 0) {
    A = 255 + A + 1;
  }
  this[e] = A & 255;
  return e + 1;
};
a.prototype.writeInt16LE = function (A, e, t) {
  A = +A;
  e |= 0;
  if (!t) {
    x(this, A, e, 2, 32767, -32768);
  }
  if (a.TYPED_ARRAY_SUPPORT) {
    this[e] = A & 255;
    this[e + 1] = A >>> 8;
  } else {
    R(this, A, e, true);
  }
  return e + 2;
};
a.prototype.writeInt16BE = function (A, e, t) {
  A = +A;
  e |= 0;
  if (!t) {
    x(this, A, e, 2, 32767, -32768);
  }
  if (a.TYPED_ARRAY_SUPPORT) {
    this[e] = A >>> 8;
    this[e + 1] = A & 255;
  } else {
    R(this, A, e, false);
  }
  return e + 2;
};
a.prototype.writeInt32LE = function (A, e, t) {
  A = +A;
  e |= 0;
  if (!t) {
    x(this, A, e, 4, 2147483647, -2147483648);
  }
  if (a.TYPED_ARRAY_SUPPORT) {
    this[e] = A & 255;
    this[e + 1] = A >>> 8;
    this[e + 2] = A >>> 16;
    this[e + 3] = A >>> 24;
  } else {
    G(this, A, e, true);
  }
  return e + 4;
};
a.prototype.writeInt32BE = function (A, e, t) {
  A = +A;
  e |= 0;
  if (!t) {
    x(this, A, e, 4, 2147483647, -2147483648);
  }
  if (A < 0) {
    A = 4294967295 + A + 1;
  }
  if (a.TYPED_ARRAY_SUPPORT) {
    this[e] = A >>> 24;
    this[e + 1] = A >>> 16;
    this[e + 2] = A >>> 8;
    this[e + 3] = A & 255;
  } else {
    G(this, A, e, false);
  }
  return e + 4;
};
a.prototype.writeFloatLE = function (A, e, t) {
  return S(this, A, e, true, t);
};
a.prototype.writeFloatBE = function (A, e, t) {
  return S(this, A, e, false, t);
};
a.prototype.writeDoubleLE = function (A, e, t) {
  return H(this, A, e, true, t);
};
a.prototype.writeDoubleBE = function (A, e, t) {
  return H(this, A, e, false, t);
};
a.prototype.copy = function (A, e, t, n) {
  t ||= 0;
  if (!n && n !== 0) {
    n = this.length;
  }
  if (e >= A.length) {
    e = A.length;
  }
  e ||= 0;
  if (n > 0 && n < t) {
    n = t;
  }
  if (n === t) {
    return 0;
  }
  if (A.length === 0 || this.length === 0) {
    return 0;
  }
  if (e < 0) {
    throw new RangeError("targetStart out of bounds");
  }
  if (t < 0 || t >= this.length) {
    throw new RangeError("sourceStart out of bounds");
  }
  if (n < 0) {
    throw new RangeError("sourceEnd out of bounds");
  }
  if (n > this.length) {
    n = this.length;
  }
  if (A.length - e < n - t) {
    n = A.length - e + t;
  }
  var i;
  var r = n - t;
  if (this === A && t < e && e < n) {
    for (i = r - 1; i >= 0; --i) {
      A[i + e] = this[i + t];
    }
  } else if (r < 1000 || !a.TYPED_ARRAY_SUPPORT) {
    for (i = 0; i < r; ++i) {
      A[i + e] = this[i + t];
    }
  } else {
    Uint8Array.prototype.set.call(A, this.subarray(t, t + r), e);
  }
  return r;
};
a.prototype.fill = function (A, e, t, n) {
  if (typeof A == "string") {
    if (typeof e == "string") {
      n = e;
      e = 0;
      t = this.length;
    } else if (typeof t == "string") {
      n = t;
      t = this.length;
    }
    if (A.length === 1) {
      var i = A.charCodeAt(0);
      if (i < 256) {
        A = i;
      }
    }
    if (n !== undefined && typeof n != "string") {
      throw new TypeError("encoding must be a string");
    }
    if (typeof n == "string" && !a.isEncoding(n)) {
      throw new TypeError("Unknown encoding: " + n);
    }
  } else if (typeof A == "number") {
    A &= 255;
  }
  if (e < 0 || this.length < e || this.length < t) {
    throw new RangeError("Out of range index");
  }
  if (t <= e) {
    return this;
  }
  var r;
  e >>>= 0;
  t = t === undefined ? this.length : t >>> 0;
  A ||= 0;
  if (typeof A == "number") {
    for (r = e; r < t; ++r) {
      this[r] = A;
    }
  } else {
    var o = a.isBuffer(A) ? A : j(new a(A, n).toString());
    var s = o.length;
    for (r = 0; r < t - e; ++r) {
      this[r + e] = o[r % s];
    }
  }
  return this;
};
var v = /[^+\/0-9A-Za-z-_]/g;
function k(A) {
  if (A < 16) {
    return "0" + A.toString(16);
  } else {
    return A.toString(16);
  }
}
function j(A, e) {
  var t;
  e = e || Infinity;
  for (var n = A.length, i = null, r = [], o = 0; o < n; ++o) {
    if ((t = A.charCodeAt(o)) > 55295 && t < 57344) {
      if (!i) {
        if (t > 56319) {
          if ((e -= 3) > -1) {
            r.push(239, 191, 189);
          }
          continue;
        }
        if (o + 1 === n) {
          if ((e -= 3) > -1) {
            r.push(239, 191, 189);
          }
          continue;
        }
        i = t;
        continue;
      }
      if (t < 56320) {
        if ((e -= 3) > -1) {
          r.push(239, 191, 189);
        }
        i = t;
        continue;
      }
      t = 65536 + (((i - 55296) << 10) | (t - 56320));
    } else if (i && (e -= 3) > -1) {
      r.push(239, 191, 189);
    }
    i = null;
    if (t < 128) {
      if ((e -= 1) < 0) {
        break;
      }
      r.push(t);
    } else if (t < 2048) {
      if ((e -= 2) < 0) {
        break;
      }
      r.push((t >> 6) | 192, (t & 63) | 128);
    } else if (t < 65536) {
      if ((e -= 3) < 0) {
        break;
      }
      r.push((t >> 12) | 224, ((t >> 6) & 63) | 128, (t & 63) | 128);
    } else {
      if (!(t < 1114112)) {
        throw new Error("Invalid code point");
      }
      if ((e -= 4) < 0) {
        break;
      }
      r.push(
        (t >> 18) | 240,
        ((t >> 12) & 63) | 128,
        ((t >> 6) & 63) | 128,
        (t & 63) | 128,
      );
    }
  }
  return r;
}
function J(A) {
  return n.toByteArray(
    (function (A) {
      if (
        (A = (function (A) {
          if (A.trim) {
            return A.trim();
          } else {
            return A.replace(/^\s+|\s+$/g, "");
          }
        })(A).replace(v, "")).length < 2
      ) {
        return "";
      }
      while (A.length % 4 != 0) {
        A += "=";
      }
      return A;
    })(A),
  );
}
function z(A, e, t, n) {
  for (var i = 0; i < n && !(i + t >= e.length) && !(i >= A.length); ++i) {
    e[i + t] = A[i];
  }
  return i;
}
