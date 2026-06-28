module.exports = g;
var n;
var i = require("./20.js");
var r = i.LongBits;
var o = i.base64;
var s = i.utf8;
function a(A, e, t) {
  this.fn = A;
  this.len = e;
  this.next = undefined;
  this.val = t;
}
function B() {}
function c(A) {
  this.head = A.head;
  this.tail = A.tail;
  this.len = A.len;
  this.next = A.states;
}
function g() {
  this.len = 0;
  this.head = new a(B, 0, 0);
  this.tail = this.head;
  this.states = null;
}
function E() {
  if (i.Buffer) {
    return function () {
      return (g.create = function () {
        return new n();
      })();
    };
  } else {
    return function () {
      return new g();
    };
  }
}
function Q(A, e, t) {
  e[t] = A & 255;
}
function u(A, e) {
  this.len = A;
  this.next = undefined;
  this.val = e;
}
function l(A, e, t) {
  var n = A.lo;
  for (var i = A.hi; i;) {
    e[t++] = (n & 127) | 128;
    n = ((n >>> 7) | (i << 25)) >>> 0;
    i >>>= 7;
  }
  while (n > 127) {
    e[t++] = (n & 127) | 128;
    n >>>= 7;
  }
  e[t++] = n;
}
function h(A, e, t) {
  e[t] = A & 255;
  e[t + 1] = (A >>> 8) & 255;
  e[t + 2] = (A >>> 16) & 255;
  e[t + 3] = A >>> 24;
}
g.create = E();
g.alloc = function (A) {
  return new i.Array(A);
};
if (i.Array !== Array) {
  g.alloc = i.pool(g.alloc, i.Array.prototype.subarray);
}
g.prototype._push = function (A, e, t) {
  this.tail = this.tail.next = new a(A, e, t);
  this.len += e;
  return this;
};
u.prototype = Object.create(a.prototype);
u.prototype.fn = function (A, e, t) {
  while (A > 127) {
    e[t++] = (A & 127) | 128;
    A >>>= 7;
  }
  e[t] = A;
};
g.prototype.uint32 = function (A) {
  this.len += (this.tail = this.tail.next =
    new u(
      (A >>>= 0) < 128
        ? 1
        : A < 16384
          ? 2
          : A < 2097152
            ? 3
            : A < 268435456
              ? 4
              : 5,
      A,
    )).len;
  return this;
};
g.prototype.int32 = function (A) {
  if ((A |= 0) < 0) {
    return this._push(l, 10, r.fromNumber(A));
  } else {
    return this.uint32(A);
  }
};
g.prototype.sint32 = function (A) {
  return this.uint32(((A << 1) ^ (A >> 31)) >>> 0);
};
g.prototype.uint64 = function (A) {
  var e = r.from(A);
  return this._push(l, e.length(), e);
};
g.prototype.int64 = g.prototype.uint64;
g.prototype.sint64 = function (A) {
  var e = r.from(A).zzEncode();
  return this._push(l, e.length(), e);
};
g.prototype.bool = function (A) {
  return this._push(Q, 1, A ? 1 : 0);
};
g.prototype.fixed32 = function (A) {
  return this._push(h, 4, A >>> 0);
};
g.prototype.sfixed32 = g.prototype.fixed32;
g.prototype.fixed64 = function (A) {
  var e = r.from(A);
  return this._push(h, 4, e.lo)._push(h, 4, e.hi);
};
g.prototype.sfixed64 = g.prototype.fixed64;
g.prototype.float = function (A) {
  return this._push(i.float.writeFloatLE, 4, A);
};
g.prototype.double = function (A) {
  return this._push(i.float.writeDoubleLE, 8, A);
};
var w = i.Array.prototype.set
  ? function (A, e, t) {
      e.set(A, t);
    }
  : function (A, e, t) {
      for (var n = 0; n < A.length; ++n) {
        e[t + n] = A[n];
      }
    };
g.prototype.bytes = function (A) {
  var e = A.length >>> 0;
  if (!e) {
    return this._push(Q, 1, 0);
  }
  if (i.isString(A)) {
    var t = g.alloc((e = o.length(A)));
    o.decode(A, t, 0);
    A = t;
  }
  return this.uint32(e)._push(w, e, A);
};
g.prototype.string = function (A) {
  var e = s.length(A);
  if (e) {
    return this.uint32(e)._push(s.write, e, A);
  } else {
    return this._push(Q, 1, 0);
  }
};
g.prototype.fork = function () {
  this.states = new c(this);
  this.head = this.tail = new a(B, 0, 0);
  this.len = 0;
  return this;
};
g.prototype.reset = function () {
  if (this.states) {
    this.head = this.states.head;
    this.tail = this.states.tail;
    this.len = this.states.len;
    this.states = this.states.next;
  } else {
    this.head = this.tail = new a(B, 0, 0);
    this.len = 0;
  }
  return this;
};
g.prototype.ldelim = function () {
  var A = this.head;
  var e = this.tail;
  var t = this.len;
  this.reset().uint32(t);
  if (t) {
    this.tail.next = A.next;
    this.tail = e;
    this.len += t;
  }
  return this;
};
g.prototype.finish = function () {
  for (
    var A = this.head.next, e = this.constructor.alloc(this.len), t = 0;
    A;
  ) {
    A.fn(A.val, e, t);
    t += A.len;
    A = A.next;
  }
  return e;
};
g._configure = function (A) {
  n = A;
  g.create = E();
  n._configure();
};
