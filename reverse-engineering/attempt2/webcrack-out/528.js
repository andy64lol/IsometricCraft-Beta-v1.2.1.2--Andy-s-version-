module.exports = i;
var n = require("./20.js");
function i(A, e) {
  this.lo = A >>> 0;
  this.hi = e >>> 0;
}
var r = (i.zero = new i(0, 0));
r.toNumber = function () {
  return 0;
};
r.zzEncode = r.zzDecode = function () {
  return this;
};
r.length = function () {
  return 1;
};
var o = (i.zeroHash = "\0\0\0\0\0\0\0\0");
i.fromNumber = function (A) {
  if (A === 0) {
    return r;
  }
  var e = A < 0;
  if (e) {
    A = -A;
  }
  var t = A >>> 0;
  var n = ((A - t) / 4294967296) >>> 0;
  if (e) {
    n = ~n >>> 0;
    t = ~t >>> 0;
    if (++t > 4294967295) {
      t = 0;
      if (++n > 4294967295) {
        n = 0;
      }
    }
  }
  return new i(t, n);
};
i.from = function (A) {
  if (typeof A == "number") {
    return i.fromNumber(A);
  }
  if (n.isString(A)) {
    if (!n.Long) {
      return i.fromNumber(parseInt(A, 10));
    }
    A = n.Long.fromString(A);
  }
  if (A.low || A.high) {
    return new i(A.low >>> 0, A.high >>> 0);
  } else {
    return r;
  }
};
i.prototype.toNumber = function (A) {
  if (!A && this.hi >>> 31) {
    var e = (1 + ~this.lo) >>> 0;
    var t = ~this.hi >>> 0;
    if (!e) {
      t = (t + 1) >>> 0;
    }
    return -(e + t * 4294967296);
  }
  return this.lo + this.hi * 4294967296;
};
i.prototype.toLong = function (A) {
  if (n.Long) {
    return new n.Long(this.lo | 0, this.hi | 0, Boolean(A));
  } else {
    return {
      low: this.lo | 0,
      high: this.hi | 0,
      unsigned: Boolean(A),
    };
  }
};
var s = String.prototype.charCodeAt;
i.fromHash = function (A) {
  if (A === o) {
    return r;
  } else {
    return new i(
      (s.call(A, 0) |
        (s.call(A, 1) << 8) |
        (s.call(A, 2) << 16) |
        (s.call(A, 3) << 24)) >>>
        0,
      (s.call(A, 4) |
        (s.call(A, 5) << 8) |
        (s.call(A, 6) << 16) |
        (s.call(A, 7) << 24)) >>>
        0,
    );
  }
};
i.prototype.toHash = function () {
  return String.fromCharCode(
    this.lo & 255,
    (this.lo >>> 8) & 255,
    (this.lo >>> 16) & 255,
    this.lo >>> 24,
    this.hi & 255,
    (this.hi >>> 8) & 255,
    (this.hi >>> 16) & 255,
    this.hi >>> 24,
  );
};
i.prototype.zzEncode = function () {
  var A = this.hi >> 31;
  this.hi = (((this.hi << 1) | (this.lo >>> 31)) ^ A) >>> 0;
  this.lo = ((this.lo << 1) ^ A) >>> 0;
  return this;
};
i.prototype.zzDecode = function () {
  var A = -(this.lo & 1);
  this.lo = (((this.lo >>> 1) | (this.hi << 31)) ^ A) >>> 0;
  this.hi = ((this.hi >>> 1) ^ A) >>> 0;
  return this;
};
i.prototype.length = function () {
  var A = this.lo;
  var e = ((this.lo >>> 28) | (this.hi << 4)) >>> 0;
  var t = this.hi >>> 24;
  if (t === 0) {
    if (e === 0) {
      if (A < 16384) {
        if (A < 128) {
          return 1;
        } else {
          return 2;
        }
      } else if (A < 2097152) {
        return 3;
      } else {
        return 4;
      }
    } else if (e < 16384) {
      if (e < 128) {
        return 5;
      } else {
        return 6;
      }
    } else if (e < 2097152) {
      return 7;
    } else {
      return 8;
    }
  } else if (t < 128) {
    return 9;
  } else {
    return 10;
  }
};
