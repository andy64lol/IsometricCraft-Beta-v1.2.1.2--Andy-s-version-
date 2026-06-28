export class AssertionError extends Error {}
export class ValidationError extends AssertionError {}
const r = function (A, e) {
  if (!A) {
    throw new AssertionError(e);
  }
};
r.validate = function (A, e) {
  if (!A) {
    throw new ValidationError(e);
  }
};
class o {
  constructor(A, e = 0) {
    this.buffer = A;
    this.position = e;
    this.uint8a = new Uint8Array(this.buffer);
  }
  read(A) {
    const e = A.read(this.uint8a, this.position);
    if (A.size === 0) {
      this.position += A.sizeOf(this.uint8a, this.position);
    } else {
      this.position += A.size;
    }
    return e;
  }
  readStruct(A) {
    const e = new A(this.uint8a, this.position);
    this.position += A.size;
    return e;
  }
  resize(A) {
    if (this.buffer.byteLength < A) {
      const e = this.uint8a;
      const t = Math.pow(2, Math.ceil(Math.log(A) / Math.log(2)));
      this.buffer = new ArrayBuffer(t);
      this.uint8a = new Uint8Array(this.buffer);
      this.uint8a.set(e);
    }
  }
  write(A, e) {
    if (A.size === 0) {
      this.resize(this.position + A.writeSizeOf(e));
    } else {
      this.resize(this.position + A.size);
    }
    A.write(this.uint8a, this.position, e);
    if (A.size === 0) {
      this.position += A.writeSizeOf(this.uint8a, this.position);
    } else {
      this.position += A.size;
    }
    return e;
  }
  writeStruct(A, e) {
    this.resize(this.position + A.size);
    const t = Object.assign(new A(this.uint8a, this.position), e);
    this.position += A.size;
    return t;
  }
  writeBytes(A, e = 0, t = A.length) {
    r(A instanceof Uint8Array, "writeBytes must be passed an Uint8Array");
    this.resize(this.position + (t - e));
    for (let n = e; n < t; n++) {
      this.uint8a[this.position + n - e] = A[n];
    }
    this.position += t - e;
    return A;
  }
}
class s {
  constructor(A, e = Infinity) {
    this.iter = A;
    this.maxPosition = e;
  }
  [Symbol.iterator]() {
    return this;
  }
  next() {
    if (this.iter.stream.position >= this.maxPosition) {
      return {
        value: null,
        done: true,
      };
    } else {
      return this.iter.next();
    }
  }
}
const a = () => {
  throw new Error("Not implemented");
};
const B = (() => {
  const A = new Uint16Array(1);
  const e = new Uint8Array(A.buffer);
  A[0] = 43707;
  return e[0] === 187;
})();
class c {
  constructor(A) {
    let e = A.size;
    let t = e === undefined ? 0 : e;
    let n = A.sizeOf;
    let i = n === undefined ? () => t : n;
    let r = A.writeSizeOf;
    let o = r === undefined ? a : r;
    let s = A.toBytes;
    let B = s === undefined ? new Uint8Array(1) : s;
    let c = A.read;
    let g = A.write;
    let E = g === undefined ? a : g;
    this.size = t;
    this.sizeOf = i;
    this.writeSizeOf = o;
    this.toBytes = B;
    this.bytes = new Uint8Array(B.buffer);
    this.read = c;
    this.write = E;
  }
  asPropertyObject(A) {
    const e = this;
    return {
      get() {
        return e.read(this.uint8a, A + this.offset);
      },
      set(t) {
        return e.write(this.uint8a, A + this.offset, t);
      },
      enumerable: true,
    };
  }
  read() {
    return null;
  }
}
const g = new c({
  size: 1,
  read: (A, e) => A[e],
  write: (A, e, t) => {
    A[e] = t;
    return t;
  },
});
const E = {
  size: 2,
  read(A, e) {
    this.bytes[1] = A[e + 0];
    this.bytes[0] = A[e + 1];
    return this.toBytes[0];
  },
  write(A, e, t) {
    this.toBytes[0] = t;
    A[e + 0] = this.bytes[1];
    A[e + 1] = this.bytes[0];
    return t;
  },
};
const Q = {
  size: 2,
  read(A, e) {
    this.bytes[0] = A[e + 0];
    this.bytes[1] = A[e + 1];
    return this.toBytes[0];
  },
  write(A, e, t) {
    this.toBytes[0] = t;
    A[e + 0] = this.bytes[0];
    A[e + 1] = this.bytes[1];
    return t;
  },
};
let u;
u = B ? E : Q;
new c(
  Object.assign({}, u, {
    toBytes: new Uint16Array(1),
  }),
);
const l = new c(
  Object.assign({}, u, {
    toBytes: new Int16Array(1),
  }),
);
const h = {
  size: 4,
  read(A, e) {
    this.bytes[3] = A[e + 0];
    this.bytes[2] = A[e + 1];
    this.bytes[1] = A[e + 2];
    this.bytes[0] = A[e + 3];
    return this.toBytes[0];
  },
  write(A, e, t) {
    this.toBytes[0] = t;
    A[e + 0] = this.bytes[3];
    A[e + 1] = this.bytes[2];
    A[e + 2] = this.bytes[1];
    A[e + 3] = this.bytes[0];
    return t;
  },
};
const w = {
  size: 4,
  read(A, e) {
    this.bytes[0] = A[e + 0];
    this.bytes[1] = A[e + 1];
    this.bytes[2] = A[e + 2];
    this.bytes[3] = A[e + 3];
    return this.toBytes[0];
  },
  write(A, e, t) {
    this.toBytes[0] = t;
    A[e + 0] = this.bytes[0];
    A[e + 1] = this.bytes[1];
    A[e + 2] = this.bytes[2];
    A[e + 3] = this.bytes[3];
    return t;
  },
};
let C;
C = B ? h : w;
const I = new c(
  Object.assign({}, C, {
    toBytes: new Int32Array(1),
  }),
);
const M = new c(
  Object.assign({}, C, {
    toBytes: new Uint32Array(1),
  }),
);
let d;
d = B ? Q : E;
const p = new c(
  Object.assign({}, d, {
    toBytes: new Uint16Array(1),
  }),
);
let m;
m = B ? w : h;
const f = new c(
  Object.assign({}, m, {
    toBytes: new Uint32Array(1),
  }),
);
let F;
F = B
  ? {
      size: 8,
      read(A, e) {
        this.bytes[7] = A[e + 0];
        this.bytes[6] = A[e + 1];
        this.bytes[5] = A[e + 2];
        this.bytes[4] = A[e + 3];
        this.bytes[3] = A[e + 4];
        this.bytes[2] = A[e + 5];
        this.bytes[1] = A[e + 6];
        this.bytes[0] = A[e + 7];
        return this.toBytes[0];
      },
    }
  : {
      size: 8,
      read(A, e) {
        this.bytes[7] = A[e + 0];
        this.bytes[6] = A[e + 1];
        this.bytes[5] = A[e + 2];
        this.bytes[4] = A[e + 3];
        this.bytes[3] = A[e + 4];
        this.bytes[2] = A[e + 5];
        this.bytes[1] = A[e + 6];
        this.bytes[0] = A[e + 7];
        return this.toBytes[0];
      },
    };
const D = new c(
  Object.assign({}, F, {
    toBytes: new Float64Array(1),
  }),
);
class Y extends c {
  constructor(A) {
    super({
      size: A,
      read(e, t) {
        let n = "";
        for (let i = 0; i < A; i++) {
          const A = e[t + i];
          r(A <= 127, "Non-ascii character in FixedAsciiString");
          n += String.fromCharCode(A);
        }
        return n;
      },
      write(e, t, n) {
        for (let i = 0; i < A; i++) {
          const A = n.charCodeAt(i);
          r(A <= 127, "Non-ascii character in FixedAsciiString");
          e[t + i] = A;
        }
        return n;
      },
    });
  }
}
import * as N from "./38.js";
let y;
y = new c(
  B
    ? {
        size: 3,
        read: (A, e) => (A[e + 0] << 16) | (A[e + 1] << 8) | A[e + 2],
      }
    : {
        size: 3,
        read: (A, e) => (A[e + 2] << 16) | (A[e + 1] << 8) | A[e + 0],
      },
);
const U = new c({
  sizeOf(A, e) {
    const t = l.read(A, e);
    return l.size + t;
  },
  read(A, e) {
    let t = 0;
    let n = 0;
    const i = l.read(A, e);
    for (let r = 0; r < i; r++) {
      t += n * g.read(A, e++);
      n *= 256;
    }
    return t;
  },
});
const T = new c({
  sizeOf(A, e) {
    const t = M.read(A, e);
    return M.size + t;
  },
  read(A, e) {
    const t = M.read(A, e);
    r(t < 10485760, "asciiString too big");
    e += 4;
    let n = "";
    for (let i = 0; i < t; i++) {
      n += String.fromCharCode(A[e++]);
    }
    return n;
  },
});
const x = new c({
  sizeOf: (A, e) => M.size + M.read(A, e),
  read(A, e) {
    const t = M.read(A, e);
    r(t < 10485760, "bytes too big");
    e += M.size;
    r(t < 10485760, "uint8a array too big");
    return new Uint8Array(A.buffer, e, t);
  },
});
const R = new c({
  sizeOf: (A, e) => M.size + M.read(A, e) * 2,
  read(A, e) {
    const t = M.read(A, e);
    r(t < 10485760, "sound too big");
    e += M.size;
    const n = t * 2;
    r(n < 10485760, "uint8a array too big");
    return new Uint8Array(A.buffer, e, n);
  },
});
const G = new c({
  sizeOf: (A, e) => M.size + M.read(A, e) * M.size,
  read(A, e) {
    const t = M.read(A, e);
    r(t < 10485760, "bitmap too big");
    e += M.size;
    r(t < 10485760, "uint8a array too big");
    const n = new Uint32Array(t);
    for (let i = 0; i < t; i++) {
      n[i] = M.read(A, e);
      e += M.size;
    }
    return n;
  },
});
let b;
b = typeof TextDecoder == "undefined" ? new N.TextDecoder() : new TextDecoder();
const S = new c({
  sizeOf: (A, e) => M.size + M.read(A, e),
  read(A, e) {
    const t = M.read(A, e);
    r(t < 10485760, "utf8 too big");
    e += M.size;
    r(t < 10485760, "uint8a array too big");
    return b.decode(new Uint8Array(A.buffer, e, t));
  },
});
const H = new c({
  size: 4,
  read(A, e) {
    const t = M.read(A, e);
    return (
      ((((t >> 22) & 255) << 16) |
        -16777216 |
        (((t >> 12) & 255) << 8) |
        ((t >> 2) & 255)) >>>
      0
    );
  },
});
const v = new c({
  size: 5,
  read(A, e) {
    const t = M.read(A, e);
    return (
      ((g.read(A, e) << 24) |
        (((t >> 22) & 255) << 16) |
        (((t >> 12) & 255) << 8) |
        ((t >> 2) & 255)) >>>
      0
    );
  },
});
function k(A, e) {
  return (
    (function (A) {
      if (Array.isArray(A)) {
        return A;
      }
    })(A) ||
    (function (A, e) {
      var t =
        A == null
          ? null
          : (typeof Symbol != "undefined" && A[Symbol.iterator]) ||
            A["@@iterator"];
      if (t != null) {
        var n;
        var i;
        var r;
        var o;
        var s = [];
        var a = true;
        var B = false;
        try {
          r = (t = t.call(A)).next;
          if (e === 0) {
            if (Object(t) !== t) {
              return;
            }
            a = false;
          } else {
            for (
              ;
              !(a = (n = r.call(t)).done) && (s.push(n.value), s.length !== e);
              a = true
            );
          }
        } catch (A) {
          B = true;
          i = A;
        } finally {
          try {
            if (!a && t.return != null && ((o = t.return()), Object(o) !== o)) {
              return;
            }
          } finally {
            if (B) {
              throw i;
            }
          }
        }
        return s;
      }
    })(A, e) ||
    (function (A, e) {
      if (A) {
        if (typeof A == "string") {
          return j(A, e);
        }
        var t = {}.toString.call(A).slice(8, -1);
        if (t === "Object" && A.constructor) {
          t = A.constructor.name;
        }
        if (t === "Map" || t === "Set") {
          return Array.from(A);
        } else if (
          t === "Arguments" ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ) {
          return j(A, e);
        } else {
          return undefined;
        }
      }
    })(A, e) ||
    (function () {
      throw new TypeError(
        "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
      );
    })()
  );
}
function j(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
const J = {
  NULL: 1,
  TRUE: 2,
  FALSE: 3,
  SMALL_INT: 4,
  SMALL_INT_16: 5,
  LARGE_INT_POSITIVE: 6,
  LARGE_INT_NEGATIVE: 7,
  FLOATING: 8,
  STRING: 9,
  SYMBOL: 10,
  BYTES: 11,
  SOUND: 12,
  BITMAP: 13,
  UTF8: 14,
  ARRAY: 20,
  ORDERED_COLLECTION: 21,
  SET: 22,
  IDENTITY_SET: 23,
  DICTIONARY: 24,
  IDENTITY_DICTIONARY: 25,
  COLOR: 30,
  TRANSLUCENT_COLOR: 31,
  POINT: 32,
  RECTANGLE: 33,
  FORM: 34,
  SQUEAK: 35,
  OBJECT_REF: 99,
  MORPH: 100,
  ALIGNMENT: 104,
  STATIC_STRING: 105,
  UPDATING_STRING: 106,
  SAMPLED_SOUND: 109,
  IMAGE_MORPH: 110,
  SPRITE: 124,
  STAGE: 125,
  WATCHER: 155,
  IMAGE_MEDIA: 162,
  SOUND_MEDIA: 164,
  MULTILINE_STRING: 171,
  WATCHER_READOUT_FRAME: 173,
  WATCHER_SLIDER: 174,
  LIST_WATCHER: 175,
};
const z = Object.entries(J).reduce((A, e) => {
  let t = k(e, 2);
  let n = t[0];
  A[t[1]] = n;
  return A;
}, {});
class L {
  constructor(A, e) {
    this.classId = A;
    this.position = e;
  }
}
const O = (A) => (typeof A == "object" && A ? A.valueOf() : A);
class P extends L {
  constructor(A, e, t) {
    super(A, e);
    this.value = t;
  }
  valueOf() {
    return this.value;
  }
  toJSON() {
    if (this.classId === J.TRANSLUCENT_COLOR || this.classId === J.COLOR) {
      return this.value & 16777215;
    } else {
      return this.value;
    }
  }
  toString() {
    return this.value;
  }
}
class V extends L {
  constructor(A, e, t) {
    super(A, e);
    this.size = t;
  }
}
class W extends L {
  constructor(A, e, t) {
    super(A, e);
    this.index = t;
  }
  valueOf() {
    return `Ref(${this.index})`;
  }
}
class K extends V {
  constructor(A, e, t, n) {
    super(A, e, n);
    this.version = t;
  }
}
class X {
  constructor(A) {
    let e = A.type;
    let t = e === undefined ? P : e;
    let n = A.read;
    let i = A.value;
    let r = i === undefined ? (n ? (A) => A.read(n) : null) : i;
    this.type = t;
    this.value = r;
  }
  next(A, e, t) {
    return {
      value: new this.type(e, t, this.value(A)),
      done: false,
    };
  }
}
const _ = {
  [J.NULL]: {
    value: () => null,
  },
  [J.TRUE]: {
    value: () => true,
  },
  [J.FALSE]: {
    value: () => false,
  },
  [J.SMALL_INT]: {
    read: I,
  },
  [J.SMALL_INT_16]: {
    read: l,
  },
  [J.LARGE_INT_POSITIVE]: {
    read: U,
  },
  [J.LARGE_INT_NEGATIVE]: {
    read: U,
  },
  [J.FLOATING]: {
    read: D,
  },
  [J.STRING]: {
    read: T,
  },
  [J.SYMBOL]: {
    read: T,
  },
  [J.BYTES]: {
    read: x,
  },
  [J.SOUND]: {
    read: R,
  },
  [J.BITMAP]: {
    read: G,
  },
  [J.UTF8]: {
    read: S,
  },
  [J.ARRAY]: {
    type: V,
    read: I,
  },
  [J.ORDERED_COLLECTION]: {
    type: V,
    read: I,
  },
  [J.SET]: {
    type: V,
    read: I,
  },
  [J.IDENTITY_SET]: {
    type: V,
    read: I,
  },
  [J.DICTIONARY]: {
    type: V,
    value: (A) => A.read(I) * 2,
  },
  [J.IDENTITY_DICTIONARY]: {
    type: V,
    value: (A) => A.read(I) * 2,
  },
  [J.COLOR]: {
    read: H,
  },
  [J.TRANSLUCENT_COLOR]: {
    read: v,
  },
  [J.POINT]: {
    type: V,
    value: () => 2,
  },
  [J.RECTANGLE]: {
    type: V,
    value: () => 4,
  },
  [J.FORM]: {
    type: V,
    value: () => 5,
  },
  [J.SQUEAK]: {
    type: V,
    value: () => 6,
  },
  [J.OBJECT_REF]: {
    type: W,
    read: y,
  },
};
const Z = Array.from(
  {
    length: 256,
  },
  (A, e) => (_[e] ? new X(_[e]) : null),
);
const q = new X({
  type: class extends V {
    constructor(A, e) {
      super(A, e, 0);
    }
  },
  value: () => null,
});
class $ {
  constructor(A, e) {
    this.buffer = A;
    this.stream = new o(A, e);
  }
  [Symbol.iterator]() {
    return this;
  }
  next() {
    if (this.stream.position >= this.stream.uint8a.length) {
      return {
        value: null,
        done: true,
      };
    }
    const A = this.stream.position;
    const e = this.stream.read(g);
    const t = Z[e];
    if (t !== null) {
      return t.next(this.stream, e, A);
    }
    if (e < J.OBJECT_REF) {
      return q.next(this.stream, e, A);
    }
    const n = this.stream.read(g);
    const i = this.stream.read(g);
    return {
      value: new K(e, A, n, i),
      done: false,
    };
  }
}
function AA(A, e) {
  return (
    (function (A) {
      if (Array.isArray(A)) {
        return A;
      }
    })(A) ||
    (function (A, e) {
      var t =
        A == null
          ? null
          : (typeof Symbol != "undefined" && A[Symbol.iterator]) ||
            A["@@iterator"];
      if (t != null) {
        var n;
        var i;
        var r;
        var o;
        var s = [];
        var a = true;
        var B = false;
        try {
          r = (t = t.call(A)).next;
          if (e === 0) {
            if (Object(t) !== t) {
              return;
            }
            a = false;
          } else {
            for (
              ;
              !(a = (n = r.call(t)).done) && (s.push(n.value), s.length !== e);
              a = true
            );
          }
        } catch (A) {
          B = true;
          i = A;
        } finally {
          try {
            if (!a && t.return != null && ((o = t.return()), Object(o) !== o)) {
              return;
            }
          } finally {
            if (B) {
              throw i;
            }
          }
        }
        return s;
      }
    })(A, e) ||
    (function (A, e) {
      if (A) {
        if (typeof A == "string") {
          return eA(A, e);
        }
        var t = {}.toString.call(A).slice(8, -1);
        if (t === "Object" && A.constructor) {
          t = A.constructor.name;
        }
        if (t === "Map" || t === "Set") {
          return Array.from(A);
        } else if (
          t === "Arguments" ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ) {
          return eA(A, e);
        } else {
          return undefined;
        }
      }
    })(A, e) ||
    (function () {
      throw new TypeError(
        "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
      );
    })()
  );
}
function eA(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
class tA {
  constructor(A) {
    let e = A.classId;
    let t = A.version;
    let n = A.fields;
    this.classId = e;
    this.version = t;
    this.fields = n;
  }
  get FIELDS() {
    return [];
  }
  get RAW_FIELDS() {
    return this.fields;
  }
  string(A) {
    return String(this.fields[A]);
  }
  number(A) {
    return +this.fields[A];
  }
  boolean(A) {
    return !!this.fields[A];
  }
  toString() {
    if (this.constructor === tA) {
      return `${this.constructor.name} ${this.classId} ${z[this.classId]}`;
    } else {
      return this.constructor.name;
    }
  }
  static define(A, e = tA) {
    class t extends e {
      get FIELDS() {
        return A;
      }
      static get FIELDS() {
        return A;
      }
    }
    Object.keys(A).forEach((e) => {
      const n = A[e];
      Object.defineProperty(
        t.prototype,
        e.toLowerCase().replace(/_(\w)/g, (A) => AA(A, 2)[1].toUpperCase()),
        {
          get() {
            return this.fields[n];
          },
        },
      );
    });
    return t;
  }
}
class nA {
  constructor() {
    let A;
    this.bit = new Uint32Array(1);
    this.crc = 0;
    this.c = 0;
    this.table = [];
    for (let e = 0; e < 256; e++) {
      A = e;
      for (let e = 0; e < 8; e++) {
        A = A & 1 ? (A >>> 1) ^ 3988292384 : A >>> 1;
      }
      this.table[e] = A >>> 0;
    }
  }
  update(A, e = 0, t = A.length) {
    let n = ~this.crc >>> 0;
    for (let i = 0; i < t; i++) {
      n = (n >>> 8) ^ this.table[(n ^ A[e + i]) & 255];
    }
    this.crc = ~n >>> 0;
    return this;
  }
  get digest() {
    return this.crc;
  }
}
const iA = [
  0, 4278190080, 4294967295, 4286611584, 4294901760, 4278255360, 4278190335,
  4278255615, 4294967040, 4294902015, 4280295456, 4282400832, 4284506208,
  4288651167, 4290756543, 4292861919, 4278716424, 4279242768, 4279769112,
  4280821800, 4281348144, 4281874488, 4282927176, 4283453520, 4283979864,
  4285032552, 4285558896, 4286085240, 4287072135, 4287598479, 4288124823,
  4289177511, 4289703855, 4290230199, 4291282887, 4291809231, 4292335575,
  4293388263, 4293914607, 4294440951, 4278190080, 4278203136, 4278216192,
  4278229248, 4278242304, 4278255360, 4278190131, 4278203187, 4278216243,
  4278229299, 4278242355, 4278255411, 4278190182, 4278203238, 4278216294,
  4278229350, 4278242406, 4278255462, 4278190233, 4278203289, 4278216345,
  4278229401, 4278242457, 4278255513, 4278190284, 4278203340, 4278216396,
  4278229452, 4278242508, 4278255564, 4278190335, 4278203391, 4278216447,
  4278229503, 4278242559, 4278255615, 4281532416, 4281545472, 4281558528,
  4281571584, 4281584640, 4281597696, 4281532467, 4281545523, 4281558579,
  4281571635, 4281584691, 4281597747, 4281532518, 4281545574, 4281558630,
  4281571686, 4281584742, 4281597798, 4281532569, 4281545625, 4281558681,
  4281571737, 4281584793, 4281597849, 4281532620, 4281545676, 4281558732,
  4281571788, 4281584844, 4281597900, 4281532671, 4281545727, 4281558783,
  4281571839, 4281584895, 4281597951, 4284874752, 4284887808, 4284900864,
  4284913920, 4284926976, 4284940032, 4284874803, 4284887859, 4284900915,
  4284913971, 4284927027, 4284940083, 4284874854, 4284887910, 4284900966,
  4284914022, 4284927078, 4284940134, 4284874905, 4284887961, 4284901017,
  4284914073, 4284927129, 4284940185, 4284874956, 4284888012, 4284901068,
  4284914124, 4284927180, 4284940236, 4284875007, 4284888063, 4284901119,
  4284914175, 4284927231, 4284940287, 4288217088, 4288230144, 4288243200,
  4288256256, 4288269312, 4288282368, 4288217139, 4288230195, 4288243251,
  4288256307, 4288269363, 4288282419, 4288217190, 4288230246, 4288243302,
  4288256358, 4288269414, 4288282470, 4288217241, 4288230297, 4288243353,
  4288256409, 4288269465, 4288282521, 4288217292, 4288230348, 4288243404,
  4288256460, 4288269516, 4288282572, 4288217343, 4288230399, 4288243455,
  4288256511, 4288269567, 4288282623, 4291559424, 4291572480, 4291585536,
  4291598592, 4291611648, 4291624704, 4291559475, 4291572531, 4291585587,
  4291598643, 4291611699, 4291624755, 4291559526, 4291572582, 4291585638,
  4291598694, 4291611750, 4291624806, 4291559577, 4291572633, 4291585689,
  4291598745, 4291611801, 4291624857, 4291559628, 4291572684, 4291585740,
  4291598796, 4291611852, 4291624908, 4291559679, 4291572735, 4291585791,
  4291598847, 4291611903, 4291624959, 4294901760, 4294914816, 4294927872,
  4294940928, 4294953984, 4294967040, 4294901811, 4294914867, 4294927923,
  4294940979, 4294954035, 4294967091, 4294901862, 4294914918, 4294927974,
  4294941030, 4294954086, 4294967142, 4294901913, 4294914969, 4294928025,
  4294941081, 4294954137, 4294967193, 4294901964, 4294915020, 4294928076,
  4294941132, 4294954188, 4294967244, 4294902015, 4294915071, 4294928127,
  4294941183, 4294954239, 4294967295,
];
const rA = [4294967295, 4278190080];
const oA = new c({
  sizeOf(A, e) {
    const t = A[e];
    if (t <= 223) {
      return 1;
    } else if (t <= 254) {
      return 2;
    } else {
      return 5;
    }
  },
  read(A, e) {
    const t = A[e];
    if (t <= 223) {
      return t;
    } else if (t <= 254) {
      return (t - 224) * 256 + A[e + 1];
    } else {
      return M.read(A, e + 1);
    }
  },
});
class sA {
  decode(A, e, t, n, i) {
    const r = this.decodePixels(n, t === 32);
    if (t <= 8) {
      i ||= t === 1 ? rA : iA;
      return this.unpackPixels(r, A, e, t, i);
    }
    if (t === 16) {
      return this.raster16To32(r, A, e);
    }
    if (t === 32) {
      return r;
    }
    throw new Error("Unhandled Squeak Image depth.");
  }
  decodePixels(A, e) {
    let t;
    if (Array.isArray(A) || A instanceof Uint32Array) {
      t = new Uint32Array(A);
      if (e) {
        for (let A = 0; A < t.length; A++) {
          if (t[A] !== 0) {
            t[A] = t[A] | 4278190080;
          }
        }
      }
      return t;
    }
    const n = new o(A.buffer, A.byteOffset);
    const i = n.read(oA);
    t = new Uint32Array(i);
    let r = 0;
    while (r < i) {
      const A = n.read(oA);
      const i = A >> 2;
      let o;
      switch (A & 3) {
        case 0:
          r += i;
          break;
        case 1:
          o = n.read(g);
          o |= (o << 24) | (o << 16) | (o << 8);
          if (e && o !== 0) {
            o |= 4278190080;
          }
          for (let A = 0; A < i; A++) {
            t[r++] = o;
          }
          break;
        case 2:
          o = n.read(M);
          if (e && o !== 0) {
            o |= 4278190080;
          }
          for (let A = 0; A < i; A++) {
            t[r++] = o;
          }
          break;
        case 3:
          for (let A = 0; A < i; A++) {
            o = n.read(M);
            if (e && o !== 0) {
              o |= 4278190080;
            }
            t[r++] = o;
          }
      }
    }
    return t;
  }
  unpackPixels(A, e, t, n, i) {
    const r = new Uint32Array(e * t);
    const o = (1 << n) - 1;
    const s = 32 / n;
    let a = 0;
    let B = 0;
    for (let c = 0; c < t; c++) {
      let t;
      let c = -1;
      for (let g = 0; g < e; g++) {
        if (c < 0) {
          c = n * (s - 1);
          t = A[B++];
        }
        r[a++] = i[(t >> c) & o];
        c -= n;
      }
    }
    return r;
  }
  raster16To32(A, e, t) {
    const n = new Uint32Array(A.length * 2);
    let i;
    let r;
    let o;
    let s = 0;
    let a = 0;
    for (let B = 0; B < t; B++) {
      i = -1;
      for (let t = 0; t < e; t++) {
        if (i < 0) {
          i = 16;
          r = A[s++];
        }
        o = (r >> i) & 65535;
        if (o !== 0) {
          o =
            (((o >> 7) & 248) << 16) |
            4278190080 |
            (((o >> 2) & 248) << 8) |
            ((o << 3) & 248);
        }
        n[a++] = o;
        i -= 16;
      }
    }
    return n;
  }
  buildCustomColormap(A, e, t) {
    const n = new Uint32Array(1 << A);
    for (let A = 0; A < e.length; A++) {
      n[A] = t[e[A].index - 1];
    }
    return n;
  }
}
const aA = [
  7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45,
  50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230,
  253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963,
  1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327,
  3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442,
  11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794,
  32767,
];
const BA = {
  2: [-1, 2, -1, 2],
  3: [-1, -1, 2, 4, -1, -1, 2, 4],
  4: [-1, -1, -1, -1, 2, 4, 6, 8, -1, -1, -1, -1, 2, 4, 6, 8],
  5: [
    -1, -1, -1, -1, -1, -1, -1, -1, 1, 2, 4, 6, 8, 10, 13, 16, -1, -1, -1, -1,
    -1, -1, -1, -1, 1, 2, 4, 6, 8, 10, 13, 16,
  ],
};
class cA {
  constructor(A) {
    this.bitsPerSample = A;
    this.indexTable = BA[A];
    this.signMask = 1 << (A - 1);
    this.valueMask = this.signMask - 1;
    this.valueHighBit = this.signMask >> 1;
    this.bitPosition = 0;
    this.currentByte = 0;
    this.stream = null;
    this.end = 0;
  }
  decode(A) {
    this.bitPosition = 0;
    this.currentByte = 0;
    this.stream = new o(A.buffer, A.byteOffset);
    this.end = A.byteOffset + A.length;
    const e = Math.floor((A.length * 8) / this.bitsPerSample);
    const t = new Int16Array(e);
    let n = 0;
    let i = 0;
    for (let A = 0; A < e; A++) {
      const e = this.nextCode();
      r(e >= 0, "Ran out of bits in Squeak Sound");
      let o = aA[i];
      let s = 0;
      for (let A = this.valueHighBit; A > 0; A >>= 1) {
        if ((e & A) != 0) {
          s += o;
        }
        o >>= 1;
      }
      s += o;
      n += (e & this.signMask) == 0 ? s : -s;
      i += this.indexTable[e];
      if (i < 0) {
        i = 0;
      }
      if (i > 88) {
        i = 88;
      }
      if (n > 32767) {
        n = 32767;
      }
      if (n < -32768) {
        n = -32768;
      }
      t[A] = n;
    }
    return t;
  }
  nextCode() {
    let A = this.bitsPerSample;
    let e = A - this.bitPosition;
    let t = e < 0 ? this.currentByte >> -e : this.currentByte << e;
    while (e > 0) {
      A -= this.bitPosition;
      if (!(this.end - this.stream.position > 0)) {
        this.currentByte = 0;
        this.bitPosition = 0;
        return -1;
      }
      this.currentByte = this.stream.read(g);
      this.bitPosition = 8;
      e = A - this.bitPosition;
      t += e < 0 ? this.currentByte >> -e : this.currentByte << e;
    }
    this.bitPosition -= A;
    this.currentByte = this.currentByte & (255 >> (8 - this.bitPosition));
    return t;
  }
  static samples(A, e) {
    return (e.length * 8) / A;
  }
}
class gA {
  constructor(A = new Uint8Array(this.size), e = 0) {
    this.uint8a = A;
    this.offset = e;
  }
  equals(A) {
    for (const e in A) {
      if (this[e] !== A[e]) {
        return false;
      }
    }
    return true;
  }
  view() {
    const A = this.constructor.name;
    const e = {
      toString: () => A,
    };
    for (const A in this.shape) {
      e[A] = this[A];
    }
    return e;
  }
  static initConstructor(A) {
    A.size = A.prototype.size;
    return A;
  }
  static extend(A) {
    const e = class extends gA {
      get shape() {
        return A;
      }
    };
    let t = 0;
    Object.keys(A).forEach((n) => {
      Object.defineProperty(e.prototype, n, A[n].asPropertyObject(t));
      if (A[n].size === 0) {
        throw new Error(
          "Packet cannot be defined with variable sized members.",
        );
      }
      t += A[n].size;
    });
    e.prototype.size = t;
    e.size = t;
    return e;
  }
}
class EA extends gA.extend({
  riff: new Y(4),
  length: f,
  wave: new Y(4),
}) {}
gA.initConstructor(EA);
class QA extends gA.extend({
  chunkType: new Y(4),
  length: f,
}) {}
gA.initConstructor(QA);
class uA extends gA.extend({
  format: p,
  channels: p,
  sampleRate: f,
  bytesPerSec: f,
  blockAlignment: p,
  bitsPerSample: p,
}) {}
gA.initConstructor(uA);
class lA {
  encode(A, e = {}) {
    let t = e.channels;
    let n = t === undefined ? 1 : t;
    let i = e.sampleRate;
    let r = i === undefined ? 22050 : i;
    const s = new Uint8Array(A.buffer, A.byteOffset, A.byteLength);
    const a = EA.size + QA.size + uA.size + QA.size + s.length;
    const B = new o(new ArrayBuffer(a));
    B.writeStruct(EA, {
      riff: "RIFF",
      length: a - 8,
      wave: "WAVE",
    });
    B.writeStruct(QA, {
      chunkType: "fmt ",
      length: uA.size,
    });
    B.writeStruct(uA, {
      format: 1,
      channels: n,
      sampleRate: r,
      bytesPerSec: r * 2 * n,
      blockAlignment: n * 2,
      bitsPerSample: 16,
    });
    B.writeStruct(QA, {
      chunkType: "data",
      length: a - B.position - QA.size,
    });
    B.writeBytes(s);
    return B.uint8a;
  }
  static encode(A, e) {
    return new lA().encode(A, e);
  }
  static samples(A) {
    const e = new QA(A, EA.size).length;
    return new QA(A, EA.size + QA.size + e).length / 2;
  }
}
import * as hA from "./40.js";
var wA = hA;
class CA extends tA.define({
  X: 0,
  Y: 1,
}) {}
class IA extends tA.define({
  X: 0,
  Y: 1,
  X2: 2,
  Y2: 3,
}) {
  get width() {
    return this.x2 - this.x;
  }
  get height() {
    return this.y2 - this.y;
  }
}
class MA extends tA.define({
  WIDTH: 0,
  HEIGHT: 1,
  DEPTH: 2,
  BYTES: 4,
  COLORMAP: 5,
}) {
  get decoded() {
    this._decoded ||= ((A) => {
      for (let e = 0; e < A.length; e += 4) {
        const t = A[e + 2];
        const n = A[e + 0];
        A[e + 2] = n;
        A[e + 0] = t;
      }
      return A;
    })(
      new Uint8Array(
        new sA().decode(
          this.width.value,
          this.height.value,
          this.depth.value,
          this.bytes.value,
          this.colormap && this.colormap.map((A) => A.valueOf()),
        ).buffer,
      ),
    );
    return this._decoded;
  }
  get extension() {
    return "uncompressed";
  }
}
class dA extends tA.define({
  STAGE_CONTENTS: 2,
  OBJ_NAME: 6,
  VARS: 7,
  BLOCKS_BIN: 8,
  IS_CLONE: 9,
  MEDIA: 10,
  CURRENT_COSTUME: 11,
  ZOOM: 12,
  H_PAN: 13,
  V_PAN: 14,
  OBSOLETE_SAVED_STATE: 15,
  SPRITE_ORDER_IN_LIBRARY: 16,
  VOLUME: 17,
  TEMPO_BPM: 18,
  SCENE_STATES: 19,
  LISTS: 20,
}) {
  get spriteOrderInLibrary() {
    return this.fields[this.FIELDS.SPRITE_ORDER_IN_LIBRARY] || null;
  }
  get tempoBPM() {
    return this.fields[this.FIELDS.TEMPO_BPM] || 0;
  }
  get lists() {
    return this.fields[this.FIELDS.LISTS] || [];
  }
}
class pA extends tA.define({
  BOX: 0,
  PARENT: 1,
  COLOR: 3,
  VISIBLE: 4,
  OBJ_NAME: 6,
  VARS: 7,
  BLOCKS_BIN: 8,
  IS_CLONE: 9,
  MEDIA: 10,
  CURRENT_COSTUME: 11,
  VISIBILITY: 12,
  SCALE_POINT: 13,
  ROTATION_DEGREES: 14,
  ROTATION_STYLE: 15,
  VOLUME: 16,
  TEMPO_BPM: 17,
  DRAGGABLE: 18,
  SCENE_STATES: 19,
  LISTS: 20,
}) {
  get scratchX() {
    return this.box.x + this.currentCostume.rotationCenter.x - 240;
  }
  get scratchY() {
    return 180 - (this.box.y + this.currentCostume.rotationCenter.y);
  }
  get visible() {
    return (this.fields[this.FIELDS.VISIBLE] & 1) == 0;
  }
  get tempoBPM() {
    return this.fields[this.FIELDS.TEMPO_BPM] || 0;
  }
  get lists() {
    return this.fields[this.FIELDS.LISTS] || [];
  }
}
tA.define({
  RECTANGLE: 0,
  FONT: 8,
  COLOR: 9,
  LINES: 11,
});
class mA extends tA.define({
  COSTUME_NAME: 0,
  BITMAP: 1,
  ROTATION_CENTER: 2,
  TEXT_DETAILS: 3,
  BASE_LAYER_DATA: 4,
  OLD_COMPOSITE: 5,
}) {
  get image() {
    if (this.oldComposite instanceof MA) {
      return this.oldComposite;
    } else if (this.baseLayerData.value) {
      return null;
    } else {
      return this.bitmap;
    }
  }
  get width() {
    if (this.image === null) {
      return -1;
    } else {
      return this.image.width;
    }
  }
  get height() {
    if (this.image === null) {
      return -1;
    } else {
      return this.image.height;
    }
  }
  get rawBytes() {
    if (this.image === null) {
      return this.baseLayerData.value.slice();
    } else {
      return this.image.bytes.value;
    }
  }
  get decoded() {
    if (this.image === null) {
      return this.baseLayerData.value.slice();
    } else {
      return this.image.decoded;
    }
  }
  get crc() {
    if (!this._crc) {
      const A = new nA()
        .update(new Uint8Array(new Uint32Array([this.bitmap.width]).buffer))
        .update(new Uint8Array(new Uint32Array([this.bitmap.height]).buffer))
        .update(new Uint8Array(new Uint32Array([this.bitmap.depth]).buffer))
        .update(this.rawBytes);
      this._crc = A.digest;
    }
    return this._crc;
  }
  get extension() {
    if (this.oldComposite instanceof MA) {
      return "uncompressed";
    } else if (this.baseLayerData.value) {
      return "jpg";
    } else {
      return "uncompressed";
    }
  }
  toString() {
    return `ImageMediaData "${this.costumeName}"`;
  }
}
class fA extends tA.define({
  DATA: 3,
  RATE: 4,
}) {}
class FA extends tA.define({
  NAME: 0,
  UNCOMPRESSED: 1,
  RATE: 4,
  BITS_PER_SAMPLE: 5,
  DATA: 6,
}) {
  get rate() {
    if (this.uncompressed.data.value.length !== 0) {
      return this.uncompressed.rate;
    } else {
      return this.fields[this.FIELDS.RATE];
    }
  }
  get rawBytes() {
    if (this.data && this.data.value) {
      return this.data.value;
    } else {
      return this.uncompressed.data.value;
    }
  }
  get decoded() {
    if (!this._decoded) {
      if (this.data && this.data.value) {
        this._decoded = new cA(this.bitsPerSample.value).decode(
          this.data.value,
        );
      } else {
        this._decoded = new Int16Array(
          ((A) => {
            const e = new Uint8Array(A);
            for (let t = 0; t < e.length; t += 2) {
              e[t] = A[t + 1];
              e[t + 1] = A[t];
            }
            return e;
          })(this.uncompressed.data.value.slice()).buffer,
        );
      }
    }
    return this._decoded;
  }
  get crc() {
    this._crc ||= new nA()
      .update(new Uint32Array([this.rate]))
      .update(this.rawBytes).digest;
    return this._crc;
  }
  get sampleCount() {
    if (this.data && this.data.value) {
      return cA.samples(this.bitsPerSample.value, this.data.value);
    } else {
      return this.uncompressed.data.value.length / 2;
    }
  }
  get extension() {
    return "pcm";
  }
  get wavEncodedData() {
    this._wavEncodedData ||= new Uint8Array(
      lA.encode(this.decoded, {
        sampleRate: this.rate && this.rate.value,
      }),
    );
    return this._wavEncodedData;
  }
  get md5() {
    this._md5 ||= wA(this.wavEncodedData);
    return this._md5;
  }
  toString() {
    return `SoundMediaData "${this.name}"`;
  }
}
class DA extends tA.define({
  BOX: 0,
  HIDDEN_WHEN_NULL: 1,
  LIST_NAME: 8,
  CONTENTS: 9,
  TARGET: 10,
}) {
  get x() {
    if (O(this.hiddenWhenNull) === null) {
      return 5;
    } else {
      return this.box.x + 1;
    }
  }
  get y() {
    if (O(this.hiddenWhenNull) === null) {
      return 5;
    } else {
      return this.box.y + 1;
    }
  }
  get width() {
    return this.box.width - 2;
  }
  get height() {
    return this.box.height - 2;
  }
}
class YA extends tA.define({
  BOX: 0,
  PARENT: 1,
  FRAMES: 2,
  COLOR: 3,
  DIRECTION: 8,
  ALIGNMENT: 9,
}) {}
class NA extends tA.define({
  BOX: 0,
  PARENT: 1,
  COLOR: 3,
}) {}
class yA extends tA.define({
  BOX: 0,
  COLOR: 3,
  VALUE: 8,
}) {}
class UA extends tA.define({
  BOX: 0,
  READOUT_FRAME: 1,
  COLOR: 3,
  FONT: 6,
  VALUE: 8,
  TARGET: 10,
  CMD: 11,
  PARAM: 13,
}) {}
class TA extends tA.define({
  BOX: 0,
}) {}
const xA = 1;
const RA = 2;
const GA = 3;
class bA extends tA.define({
  BOX: 0,
  TARGET: 1,
  SHAPE: 2,
  READOUT: 14,
  READOUT_FRAME: 15,
  SLIDER: 16,
  ALIGNMENT: 17,
  SLIDER_MIN: 20,
  SLIDER_MAX: 21,
}) {
  get x() {
    return this.box.x;
  }
  get y() {
    return this.box.y;
  }
  get mode() {
    if (O(this.slider) === null) {
      if (this.readoutFrame.box.height <= 14) {
        return xA;
      } else {
        return RA;
      }
    } else {
      return GA;
    }
  }
  get isDiscrete() {
    return (
      Math.floor(this.sliderMin) === this.sliderMin &&
      Math.floor(this.sliderMax) === this.sliderMax &&
      Math.floor(this.readout.value) === this.readout.value
    );
  }
}
const SA = {
  [J.POINT]: CA,
  [J.RECTANGLE]: IA,
  [J.FORM]: MA,
  [J.SQUEAK]: MA,
  [J.SAMPLED_SOUND]: fA,
  [J.SPRITE]: pA,
  [J.STAGE]: dA,
  [J.IMAGE_MEDIA]: mA,
  [J.SOUND_MEDIA]: FA,
  [J.ALIGNMENT]: YA,
  [J.MORPH]: NA,
  [J.WATCHER_READOUT_FRAME]: TA,
  [J.STATIC_STRING]: yA,
  [J.UPDATING_STRING]: UA,
  [J.WATCHER]: bA,
  [J.LIST_WATCHER]: DA,
};
const HA = Array.from(
  {
    length: 256,
  },
  (A, e) => SA[e] || null,
);
class vA {
  constructor(A) {
    this.valueIterator = A;
  }
  [Symbol.iterator]() {
    return this;
  }
  next() {
    const A = this.valueIterator.next();
    if (A.done) {
      return A;
    }
    const e = A.value;
    const t = e.classId;
    let n = e;
    if (e instanceof V) {
      n = [];
      for (let A = 0; A < e.size; A++) {
        n.push(this.next().value);
      }
    }
    if (HA[t] !== null || e instanceof K) {
      n = new (HA[e.classId] || tA)({
        classId: e.classId,
        version: e.version,
        fields: n,
      });
    }
    return {
      value: n,
      done: false,
    };
  }
}
class kA {
  constructor(A) {
    this.table = Array.from(A);
    this.fixed = this.fix(this.table);
  }
  fix() {
    const A = [];
    for (let e = 0; e < this.table.length; e++) {
      this.fixItem(this.table[e]);
      A.push(this.table[e]);
    }
    return A;
  }
  fixItem(A) {
    if (A.fields !== undefined) {
      A = A.fields;
    }
    if (Array.isArray(A)) {
      for (let e = 0; e < A.length; e++) {
        A[e] = this.deref(A[e]);
      }
    }
  }
  deref(A) {
    if (A instanceof W) {
      return this.table[A.index - 1];
    } else {
      return A;
    }
  }
}
class jA extends gA.extend({
  support8Bit: g,
  png: new Y(3),
  dosLineEnding: new Y(2),
  dosEndOfFile: new Y(1),
  unixLineEnding: new Y(1),
}) {
  static validate() {
    r(
      this.equals({
        support8Bit: 137,
        png: "PNG",
        dosLineEnding: "\r\n",
        dosEndOfFile: "",
        unixLineEnding: "\n",
      }),
      "PNGSignature does not match the expected values",
    );
  }
}
gA.initConstructor(jA);
class JA extends gA.extend({
  length: M,
  chunkType: new Y(4),
}) {}
gA.initConstructor(JA);
class zA extends gA.extend({
  checksum: M,
}) {}
gA.initConstructor(zA);
class LA extends gA.extend({
  width: M,
  height: M,
  bitDepth: g,
  colorType: g,
  compressionMethod: g,
  filterMethod: g,
  interlaceMethod: g,
}) {}
gA.initConstructor(LA);
class OA extends gA.extend({
  method: g,
}) {}
gA.initConstructor(OA);
class PA {
  constructor() {
    this.adler = 1;
  }
  update(A, e, t) {
    let n = this.adler & 65535;
    let i = this.adler >>> 16;
    for (let r = 0; r < t; r++) {
      n = (n + A[e + r]) % 65521;
      i = (i + n) % 65521;
    }
    this.adler = (i << 16) | n;
    return this;
  }
  get digest() {
    return this.adler;
  }
}
class VA extends gA.extend({
  cmf: g,
  flag: g,
}) {}
gA.initConstructor(VA);
class WA extends gA.extend({
  lastPacket: g,
  length: p,
  lengthCheck: p,
}) {}
gA.initConstructor(WA);
class KA extends gA.extend({
  checksum: f,
}) {}
gA.initConstructor(KA);
class XA {
  constructor(A) {
    this.stream = A;
  }
  get uint8a() {
    return this.stream.uint8a;
  }
  set uint8a(A) {
    this.stream.uint8a = A;
    return this.stream.uint8a;
  }
  get position() {
    return this.stream.position;
  }
  set position(A) {
    this.stream.position = A;
    return this.stream.position;
  }
  writeStruct(A, e) {
    return this.stream.writeStruct(A, e);
  }
  writeBytes(A, e = 0, t = A.length) {
    return this.stream.writeBytes(A, e, t);
  }
}
class _A extends XA {
  constructor(A) {
    super(A);
    this.stream.writeStruct(VA, {
      cmf: 8,
      flag: 29,
    });
    this.adler = new PA();
    this.chunk = this.stream.writeStruct(WA, {
      lastPacket: 0,
      length: 0,
      lengthCheck: 65535,
    });
  }
  get _deflateIndex() {
    return this.chunk.length;
  }
  set _deflateIndex(A) {
    this.chunk.length = A;
    this.chunk.lengthCheck = A ^ 65535;
    return this.chunk.length;
  }
  writeStruct(A, e) {
    this.writeBytes(Object.assign(new A(), e).uint8a);
  }
  writeBytes(A, e = 0, t = A.length) {
    let n = e;
    while (t - n > 0) {
      if (this._deflateIndex === 65535) {
        this.chunk = this.stream.writeStruct(WA, {
          lastPacket: 0,
          length: 0,
          lengthCheck: 65535,
        });
      }
      const e = Math.min(t - n, 65535 - this._deflateIndex);
      this.stream.writeBytes(A, n, n + e);
      this._deflateIndex += e;
      n += e;
    }
    this.adler.update(A, e, t - e);
  }
  finish() {
    this.chunk.lastPacket = 1;
    this.stream.writeStruct(KA, {
      checksum: this.adler.digest,
    });
  }
  static estimateSize(A) {
    const e = Math.ceil(A / 65535);
    return VA.size + e * WA.size + KA.size + A;
  }
}
class ZA extends XA {
  constructor(A, e = "IHDR") {
    super(A);
    this.start = this.stream.writeStruct(JA, {
      length: 0,
      chunkType: e,
    });
    this.crc = new nA();
  }
  finish() {
    const A = this.start.offset + this.start.size;
    const e = this.position - A;
    this.start.length = e;
    this.crc.update(this.stream.uint8a, A - M.size, e + M.size);
    this.stream.writeStruct(zA, {
      checksum: this.crc.digest,
    });
  }
  static size(A) {
    return JA.size + A + zA.size;
  }
}
class qA {
  encode(A, e, t) {
    const n = A * 4 + OA.size;
    const i = n * e;
    const r =
      jA.size + ZA.size(LA.size) + ZA.size(_A.estimateSize(i)) + ZA.size(0);
    const s = new o(new ArrayBuffer(r));
    s.writeStruct(jA, {
      support8Bit: 137,
      png: "PNG",
      dosLineEnding: "\r\n",
      dosEndOfFile: "",
      unixLineEnding: "\n",
    });
    const a = new ZA(s, "IHDR");
    a.writeStruct(LA, {
      width: A,
      height: e,
      bitDepth: 8,
      colorType: 6,
      compressionMethod: 0,
      filterMethod: 0,
      interlaceMethod: 0,
    });
    a.finish();
    const B = new ZA(s, "IDAT");
    const c = new _A(B);
    let g = 0;
    while (g < t.length) {
      c.writeStruct(OA, {
        method: 0,
      });
      const A = Math.min(t.length - g, n - OA.size);
      c.writeBytes(t, g, g + A);
      g += A;
    }
    c.finish();
    B.finish();
    new ZA(s, "IEND").finish();
    return s.buffer;
  }
  static encode(A, e, t) {
    return new qA().encode(A, e, t);
  }
}
class $A {
  constructor(A) {
    this.file = A;
  }
  async(A) {
    r(A === "uint8array", "SB1FakeZipFile only supports uint8array");
    return Promise.resolve(this.file.bytes);
  }
}
class Ae {
  constructor(A) {
    this.files = A;
  }
  file(A) {
    if (A in this.files) {
      return new $A(this.files[A]);
    }
  }
}
const ee = (A) =>
  A.extension === "uncompressed"
    ? new Uint8Array(qA.encode(A.width, A.height, A.decoded))
    : A.decoded;
function te(A, e) {
  return (
    (function (A) {
      if (Array.isArray(A)) {
        return A;
      }
    })(A) ||
    (function (A, e) {
      var t =
        A == null
          ? null
          : (typeof Symbol != "undefined" && A[Symbol.iterator]) ||
            A["@@iterator"];
      if (t != null) {
        var n;
        var i;
        var r;
        var o;
        var s = [];
        var a = true;
        var B = false;
        try {
          r = (t = t.call(A)).next;
          if (e === 0) {
            if (Object(t) !== t) {
              return;
            }
            a = false;
          } else {
            for (
              ;
              !(a = (n = r.call(t)).done) && (s.push(n.value), s.length !== e);
              a = true
            );
          }
        } catch (A) {
          B = true;
          i = A;
        } finally {
          try {
            if (!a && t.return != null && ((o = t.return()), Object(o) !== o)) {
              return;
            }
          } finally {
            if (B) {
              throw i;
            }
          }
        }
        return s;
      }
    })(A, e) ||
    (function (A, e) {
      if (A) {
        if (typeof A == "string") {
          return ne(A, e);
        }
        var t = {}.toString.call(A).slice(8, -1);
        if (t === "Object" && A.constructor) {
          t = A.constructor.name;
        }
        if (t === "Map" || t === "Set") {
          return Array.from(A);
        } else if (
          t === "Arguments" ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ) {
          return ne(A, e);
        } else {
          return undefined;
        }
      }
    })(A, e) ||
    (function () {
      throw new TypeError(
        "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
      );
    })()
  );
}
function ne(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
const ie = (A) => {
  const e = String(A[A.length - 1]);
  const t = A.length - 1;
  if (e === "mouse") {
    A[t] = "_mouse_";
  } else if (e === "edge") {
    A[t] = "_edge_";
  } else if (A[A.length - 1] instanceof dA) {
    A[t] = "_stage_";
  }
  return A;
};
const re = {
  getParam: (A) => {
    let e = te(A, 4);
    return [e[0], e[1], e[2], e[3] || "r"];
  },
  changeVariable: (A) => [A[2], A[1], A[3]],
  EventHatMorph: (A) =>
    String(A[1]) === "Scratch-StartClicked"
      ? ["whenGreenFlag"]
      : ["whenIReceive", A[1]],
  MouseClickEventHatMorph: () => ["whenClicked"],
  KeyEventHatMorph: (A) => ["whenKeyPressed", A[1]],
  stopScripts: (A) =>
    String(A[1]) === "other scripts" ? [A[0], "other scripts in sprite"] : A,
  abs: (A) => ["computeFunction:of:", "abs", A[1]],
  sqrt: (A) => ["computeFunction:of:", "sqrt", A[1]],
  "\\\\": (A) => ["%", ...A.slice(1)],
  doReturn: () => ["stopScripts", "this script"],
  stopAll: () => ["stopScripts", "all"],
  "showBackground:": (A) => ["startScene", A[1]],
  nextBackground: () => ["nextScene"],
  doForeverIf: (A) => ["doForever", [["doIf", A[1], A[2]]]],
  "getAttribute:of:": ie,
  "gotoSpriteOrMouse:": ie,
  "distanceTo:": ie,
  "pointTowards:": ie,
  "touching:": ie,
};
const oe = (A) => {
  const e = A.info;
  const t = A.stageData;
  const n = A.images;
  const i = A.sounds;
  const r = (A) => {
    const e = [];
    for (let t = 0; t < A.length; t += 2) {
      e.push([A[t], A[t + 1]]);
    }
    return e;
  };
  const o = (A) => {
    let e = te(A, 2);
    return {
      name: e[0],
      value: e[1],
      isPersistent: false,
    };
  };
  const s = (A) => {
    let e = te(A, 2)[1];
    let t = e.listName;
    let n = e.contents;
    let i = e.x;
    let r = e.y;
    let o = e.width;
    let s = e.height;
    let a = e.hiddenWhenNull;
    return {
      listName: t,
      contents: n,
      isPersistent: false,
      x: i,
      y: r,
      width: o,
      height: s,
      visible: ((B = a), typeof B == "object" && B ? B.valueOf() : B) !== null,
    };
    var B;
  };
  const a = (A) => {
    const e = i.findIndex((e) => e.crc === A.crc);
    return {
      soundName: A.name,
      soundID: e,
      md5: `${A.md5}.wav`,
      sampleCount: A.sampleCount,
      rate: A.rate,
      format: "",
    };
  };
  const B = (A) => {
    const e = n.findIndex((e) => e.crc === A.crc);
    return {
      costumeName: A.costumeName,
      baseLayerID: e,
      baseLayerMD5: `${wA(A.rawBytes)}.${((t = A), t.extension === "uncompressed" ? "png" : "jpg")}`,
      bitmapResolution: 1,
      rotationCenterX: A.rotationCenter.x,
      rotationCenterY: A.rotationCenter.y,
    };
    var t;
  };
  const c = (A) => {
    let e = A.map(E);
    const t = re[e[0]];
    if (t) {
      e = t(e);
    }
    return e;
  };
  const g = (A) => A.map(c);
  const E = (A) =>
    A instanceof pA
      ? A.objName
      : Array.isArray(A)
        ? A.length === 0 || Array.isArray(A[0])
          ? g(A)
          : c(A)
        : A;
  const Q = (A) => [A[0].x, A[0].y, g(A[1])];
  const u = (A) =>
    A instanceof pA
      ? ((A) => {
          const e = A.media.filter((A) => A instanceof mA);
          const n = A.media.filter((A) => A instanceof FA);
          return {
            objName: A.objName,
            variables: r(A.vars).map(o),
            lists: r(A.lists).map(s),
            scripts: A.blocksBin.map(Q),
            costumes: e.map(B),
            currentCostumeIndex: e.findIndex(
              (e) => e.crc === A.currentCostume.crc,
            ),
            sounds: n.map(a),
            scratchX: A.scratchX,
            scratchY: A.scratchY,
            scale: A.scalePoint.x,
            direction: Math.round(A.rotationDegrees * 1000000) / 1000000 - 270,
            rotationStyle: A.rotationStyle,
            isDraggable: A.draggable,
            indexInLibrary: t.spriteOrderInLibrary.indexOf(A),
            visible: A.visible,
            spriteInfo: {},
          };
        })(A)
      : null;
  return JSON.parse(
    JSON.stringify(
      Object.assign(
        ((A) => {
          const e = A.media.filter((A) => A instanceof mA);
          const t = A.media.filter((A) => A instanceof FA);
          return {
            objName: A.objName,
            variables: r(A.vars).map(o),
            lists: r(A.lists).map(s),
            scripts: A.blocksBin.map(Q),
            costumes: e.map(B),
            currentCostumeIndex: e.findIndex(
              (e) => e.crc === A.currentCostume.crc,
            ),
            sounds: t.map(a),
            penLayerMD5: "5c81a336fab8be57adc039a8a2b33ca9.png",
            penLayerID: 0,
            tempoBPM: A.tempoBPM,
            videoAlpha: 0.5,
            children: A.stageContents.map(u).filter(Boolean).reverse(),
          };
        })(t),
        {
          info: ((A) => {
            const e = {};
            for (let t = 0; t < A.length; t += 2) {
              if (String(A[t]) !== "thumbnail") {
                e[String(A[t])] = String(A[t + 1]);
              }
            }
            return e;
          })(e),
        },
      ),
    ),
  );
};
class se extends gA.extend({
  version: new Y(10),
  infoByteLength: M,
}) {
  validate() {
    r.validate(
      this.equals({
        version: "ScratchV01",
      }) ||
        this.equals({
          version: "ScratchV02",
        }),
      "Invalid Scratch file signature.",
    );
  }
}
gA.initConstructor(se);
class ae extends gA.extend({
  ObjS: new Y(4),
  ObjSValue: g,
  Stch: new Y(4),
  StchValue: g,
  numObjects: M,
}) {
  validate() {
    r.validate(
      this.equals({
        ObjS: "ObjS",
        ObjSValue: 1,
        Stch: "Stch",
        StchValue: 1,
      }),
      "Invalid Scratch file info packet header.",
    );
  }
}
gA.initConstructor(ae);
export class SB1File {
  constructor(A) {
    this.buffer = A;
    this.stream = new o(A);
    this.signature = this.stream.readStruct(se);
    this.signature.validate();
    this.infoHeader = this.stream.readStruct(ae);
    this.infoHeader.validate();
    this.stream.position += this.signature.infoByteLength - ae.size;
    this.dataHeader = this.stream.readStruct(ae);
    this.dataHeader.validate();
  }
  get json() {
    return oe({
      info: this.info(),
      stageData: this.data(),
      images: this.images(),
      sounds: this.sounds(),
    });
  }
  get zip() {
    return ((A) => {
      let e = A.images;
      let t = A.sounds;
      const n = {};
      let i = 0;
      for (const A of e) {
        n[
          `${i++}.${((r = A), r.extension === "uncompressed" ? "png" : "jpg")}`
        ] = {
          bytes: ee(A),
        };
      }
      var r;
      var o;
      i = 0;
      for (const A of t) {
        n[`${i++}.wav`] = {
          bytes: ((o = A), o.wavEncodedData),
        };
      }
      return new Ae(n);
    })({
      images: this.images(),
      sounds: this.sounds(),
    });
  }
  view() {
    return {
      signature: this.signature,
      infoHeader: this.infoHeader,
      dataHeader: this.dataHeader,
      toString: () => "SB1File",
    };
  }
  infoRaw() {
    return new s(
      new $(this.buffer, this.infoHeader.offset + ae.size),
      this.signature.infoByteLength + se.size,
    );
  }
  infoTable() {
    return new vA(this.infoRaw());
  }
  info() {
    this._info ||= new kA(this.infoTable()).table[0];
    return this._info;
  }
  dataRaw() {
    return new s(
      new $(this.buffer, this.dataHeader.offset + ae.size),
      this.stream.uint8a.length,
    );
  }
  dataTable() {
    return new vA(this.dataRaw());
  }
  dataFixed() {
    this._data ||= new kA(this.dataTable()).table;
    return this._data;
  }
  data() {
    return this.dataFixed()[0];
  }
  images() {
    const A = new Set();
    return this.dataFixed().filter(
      (e) => e instanceof mA && !A.has(e.crc) && (A.add(e.crc), true),
    );
  }
  sounds() {
    const A = new Set();
    return this.dataFixed().filter(
      (e) => e instanceof FA && !A.has(e.crc) && (A.add(e.crc), true),
    );
  }
}
