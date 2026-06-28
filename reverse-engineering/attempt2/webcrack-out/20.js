var A = require("./14.js");
var n = exports;
function i(A) {
  return A === "__proto__" || A === "prototype" || A === "constructor";
}
function r(A) {
  var e = typeof arguments[arguments.length - 1] == "boolean";
  var t = e ? arguments.length - 1 : arguments.length;
  e = e && arguments[arguments.length - 1];
  for (var n = 1; n < t; ++n) {
    var r = arguments[n];
    if (r) {
      for (var o = Object.keys(r), s = 0; s < o.length; ++s) {
        if (!i(o[s]) && (A[o[s]] === undefined || !e)) {
          A[o[s]] = r[o[s]];
        }
      }
    }
  }
  return A;
}
function o(A) {
  function e(A, t) {
    if (!(this instanceof e)) {
      return new e(A, t);
    }
    Object.defineProperty(this, "message", {
      get: function () {
        return A;
      },
    });
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, e);
    } else {
      Object.defineProperty(this, "stack", {
        value: new Error().stack || "",
      });
    }
    if (t) {
      r(this, t);
    }
  }
  e.prototype = Object.create(Error.prototype, {
    constructor: {
      value: e,
      writable: true,
      enumerable: false,
      configurable: true,
    },
    name: {
      get: function () {
        return A;
      },
      set: undefined,
      enumerable: false,
      configurable: true,
    },
    toString: {
      value: function () {
        return this.name + ": " + this.message;
      },
      writable: true,
      enumerable: false,
      configurable: true,
    },
  });
  return e;
}
n.asPromise = require("./136.js");
n.base64 = require("./523.js");
n.EventEmitter = require("./524.js");
n.float = require("./525.js");
n.utf8 = require("./526.js");
n.pool = require("./527.js");
n.LongBits = require("./528.js");
n.isUnsafeProperty = i;
n.isNode = Boolean(
  A !== undefined &&
  A &&
  A.process &&
  A.process.versions &&
  A.process.versions.node,
);
n.global =
  (n.isNode && A) ||
  (typeof window != "undefined" && window) ||
  (typeof self != "undefined" && self) ||
  this;
n.emptyArray = Object.freeze ? Object.freeze([]) : [];
n.emptyObject = Object.freeze ? Object.freeze({}) : {};
n.isInteger =
  Number.isInteger ||
  function (A) {
    return typeof A == "number" && isFinite(A) && Math.floor(A) === A;
  };
n.isString = function (A) {
  return typeof A == "string" || A instanceof String;
};
n.isObject = function (A) {
  return A && typeof A == "object";
};
n.isset = n.isSet = function (A, e) {
  var t = A[e];
  return (
    t != null &&
    !!Object.hasOwnProperty.call(A, e) &&
    (typeof t != "object" ||
      (Array.isArray(t) ? t.length : Object.keys(t).length) > 0)
  );
};
n.Buffer = (function () {
  try {
    var A = n.global.Buffer;
    if (A.prototype.utf8Write) {
      return A;
    } else {
      return null;
    }
  } catch (A) {
    return null;
  }
})();
n._Buffer_from = null;
n._Buffer_allocUnsafe = null;
n.newBuffer = function (A) {
  if (typeof A == "number") {
    if (n.Buffer) {
      return n._Buffer_allocUnsafe(A);
    } else {
      return new n.Array(A);
    }
  } else if (n.Buffer) {
    return n._Buffer_from(A);
  } else if (typeof Uint8Array == "undefined") {
    return A;
  } else {
    return new Uint8Array(A);
  }
};
n.Array = typeof Uint8Array != "undefined" ? Uint8Array : Array;
n.Long =
  (n.global.dcodeIO && n.global.dcodeIO.Long) ||
  n.global.Long ||
  (function () {
    try {
      var A = require("./529.js");
      if (A && A.isLong) {
        return A;
      } else {
        return null;
      }
    } catch (A) {
      return null;
    }
  })();
n.key2Re = /^true|false|0|1$/;
n.key32Re = /^-?(?:0|[1-9][0-9]*)$/;
n.key64Re = /^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/;
n.longToHash = function (A) {
  if (A) {
    return n.LongBits.from(A).toHash();
  } else {
    return n.LongBits.zeroHash;
  }
};
n.longFromHash = function (A, e) {
  var t = n.LongBits.fromHash(A);
  if (n.Long) {
    return n.Long.fromBits(t.lo, t.hi, e);
  } else {
    return t.toNumber(Boolean(e));
  }
};
n.merge = r;
n.nestingLimit = 32;
n.recursionLimit = 100;
n.makeProp = function (A, e) {
  Object.defineProperty(A, e, {
    enumerable: true,
    configurable: true,
    writable: true,
  });
};
n.lcFirst = function (A) {
  return A.charAt(0).toLowerCase() + A.substring(1);
};
n.newError = o;
n.ProtocolError = o("ProtocolError");
n.oneOfGetter = function (A) {
  var e = {};
  for (var t = 0; t < A.length; ++t) {
    e[A[t]] = 1;
  }
  return function () {
    var A = Object.keys(this);
    for (var t = A.length - 1; t > -1; --t) {
      if (e[A[t]] === 1 && this[A[t]] !== undefined && this[A[t]] !== null) {
        return A[t];
      }
    }
  };
};
n.oneOfSetter = function (A) {
  return function (e) {
    for (var t = 0; t < A.length; ++t) {
      if (A[t] !== e) {
        delete this[A[t]];
      }
    }
  };
};
n.toJSONOptions = {
  longs: String,
  enums: String,
  bytes: String,
  json: true,
};
n._configure = function () {
  var A = n.Buffer;
  if (A) {
    n._Buffer_from =
      (A.from !== Uint8Array.from && A.from) ||
      function (e, t) {
        return new A(e, t);
      };
    n._Buffer_allocUnsafe =
      A.allocUnsafe ||
      function (e) {
        return new A(e);
      };
  } else {
    n._Buffer_from = n._Buffer_allocUnsafe = null;
  }
};
