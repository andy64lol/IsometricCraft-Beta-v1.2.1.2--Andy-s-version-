module.exports = a;
var n;
var i = require("./20.js");
var r = i.LongBits;
var o = i.utf8;
function s(A, e) {
  return RangeError(
    "index out of range: " + A.pos + " + " + (e || 1) + " > " + A.len,
  );
}
function a(A) {
  this.buf = A;
  this.pos = 0;
  this.len = A.length;
}
var B;
var c =
  typeof Uint8Array != "undefined"
    ? function (A) {
        if (A instanceof Uint8Array || Array.isArray(A)) {
          return new a(A);
        }
        throw Error("illegal buffer");
      }
    : function (A) {
        if (Array.isArray(A)) {
          return new a(A);
        }
        throw Error("illegal buffer");
      };
function g() {
  if (i.Buffer) {
    return function (A) {
      return (a.create = function (A) {
        if (i.Buffer.isBuffer(A)) {
          return new n(A);
        } else {
          return c(A);
        }
      })(A);
    };
  } else {
    return c;
  }
}
function E() {
  var A = new r(0, 0);
  var e = 0;
  if (!(this.len - this.pos > 4)) {
    for (; e < 3; ++e) {
      if (this.pos >= this.len) {
        throw s(this);
      }
      A.lo = (A.lo | ((this.buf[this.pos] & 127) << (e * 7))) >>> 0;
      if (this.buf[this.pos++] < 128) {
        return A;
      }
    }
    A.lo = (A.lo | ((this.buf[this.pos++] & 127) << (e * 7))) >>> 0;
    return A;
  }
  for (; e < 4; ++e) {
    A.lo = (A.lo | ((this.buf[this.pos] & 127) << (e * 7))) >>> 0;
    if (this.buf[this.pos++] < 128) {
      return A;
    }
  }
  A.lo = (A.lo | ((this.buf[this.pos] & 127) << 28)) >>> 0;
  A.hi = (A.hi | ((this.buf[this.pos] & 127) >> 4)) >>> 0;
  if (this.buf[this.pos++] < 128) {
    return A;
  }
  e = 0;
  if (this.len - this.pos > 4) {
    for (; e < 5; ++e) {
      A.hi = (A.hi | ((this.buf[this.pos] & 127) << (e * 7 + 3))) >>> 0;
      if (this.buf[this.pos++] < 128) {
        return A;
      }
    }
  } else {
    for (; e < 5; ++e) {
      if (this.pos >= this.len) {
        throw s(this);
      }
      A.hi = (A.hi | ((this.buf[this.pos] & 127) << (e * 7 + 3))) >>> 0;
      if (this.buf[this.pos++] < 128) {
        return A;
      }
    }
  }
  throw Error("invalid varint encoding");
}
function Q(A, e) {
  return (
    (A[e - 4] | (A[e - 3] << 8) | (A[e - 2] << 16) | (A[e - 1] << 24)) >>> 0
  );
}
function u() {
  if (this.pos + 8 > this.len) {
    throw s(this, 8);
  }
  return new r(Q(this.buf, (this.pos += 4)), Q(this.buf, (this.pos += 4)));
}
a.create = g();
a.prototype._slice = i.Array.prototype.subarray || i.Array.prototype.slice;
a.prototype.uint32 =
  ((B = 4294967295),
  function () {
    B = (this.buf[this.pos] & 127) >>> 0;
    if (this.buf[this.pos++] < 128) {
      return B;
    }
    B = (B | ((this.buf[this.pos] & 127) << 7)) >>> 0;
    if (this.buf[this.pos++] < 128) {
      return B;
    }
    B = (B | ((this.buf[this.pos] & 127) << 14)) >>> 0;
    if (this.buf[this.pos++] < 128) {
      return B;
    }
    B = (B | ((this.buf[this.pos] & 127) << 21)) >>> 0;
    if (this.buf[this.pos++] < 128) {
      return B;
    }
    B = (B | ((this.buf[this.pos] & 15) << 28)) >>> 0;
    if (this.buf[this.pos++] < 128) {
      return B;
    }
    if ((this.pos += 5) > this.len) {
      this.pos = this.len;
      throw s(this, 10);
    }
    return B;
  });
a.prototype.int32 = function () {
  return this.uint32() | 0;
};
a.prototype.sint32 = function () {
  var A = this.uint32();
  return ((A >>> 1) ^ -(A & 1)) | 0;
};
a.prototype.bool = function () {
  return this.uint32() !== 0;
};
a.prototype.fixed32 = function () {
  if (this.pos + 4 > this.len) {
    throw s(this, 4);
  }
  return Q(this.buf, (this.pos += 4));
};
a.prototype.sfixed32 = function () {
  if (this.pos + 4 > this.len) {
    throw s(this, 4);
  }
  return Q(this.buf, (this.pos += 4)) | 0;
};
a.prototype.float = function () {
  if (this.pos + 4 > this.len) {
    throw s(this, 4);
  }
  var A = i.float.readFloatLE(this.buf, this.pos);
  this.pos += 4;
  return A;
};
a.prototype.double = function () {
  if (this.pos + 8 > this.len) {
    throw s(this, 4);
  }
  var A = i.float.readDoubleLE(this.buf, this.pos);
  this.pos += 8;
  return A;
};
a.prototype.bytes = function () {
  var A = this.uint32();
  var e = this.pos;
  var t = this.pos + A;
  if (t > this.len) {
    throw s(this, A);
  }
  this.pos += A;
  if (Array.isArray(this.buf)) {
    return this.buf.slice(e, t);
  }
  if (e === t) {
    var n = i.Buffer;
    if (n) {
      return n.alloc(0);
    } else {
      return new this.buf.constructor(0);
    }
  }
  return this._slice.call(this.buf, e, t);
};
a.prototype.string = function () {
  var A = this.bytes();
  return o.read(A, 0, A.length);
};
a.prototype.skip = function (A) {
  if (typeof A == "number") {
    if (this.pos + A > this.len) {
      throw s(this, A);
    }
    this.pos += A;
  } else {
    do {
      if (this.pos >= this.len) {
        throw s(this);
      }
    } while (this.buf[this.pos++] & 128);
  }
  return this;
};
a.recursionLimit = i.recursionLimit;
a.prototype.skipType = function (A, e = 0) {
  if (e > a.recursionLimit) {
    throw Error("maximum nesting depth exceeded");
  }
  switch (A) {
    case 0:
      this.skip();
      break;
    case 1:
      this.skip(8);
      break;
    case 2:
      this.skip(this.uint32());
      break;
    case 3:
      while ((A = this.uint32() & 7) != 4) {
        this.skipType(A, e + 1);
      }
      break;
    case 5:
      this.skip(4);
      break;
    default:
      throw Error("invalid wire type " + A + " at offset " + this.pos);
  }
  return this;
};
a._configure = function (A) {
  n = A;
  a.create = g();
  n._configure();
  var e = i.Long ? "toLong" : "toNumber";
  i.merge(a.prototype, {
    int64: function () {
      return E.call(this)[e](false);
    },
    uint64: function () {
      return E.call(this)[e](true);
    },
    sint64: function () {
      return E.call(this).zzDecode()[e](false);
    },
    fixed64: function () {
      return u.call(this)[e](true);
    },
    sfixed64: function () {
      return u.call(this)[e](false);
    },
  });
};
