var n;
var i;
var r = (module.exports = require("./20.js"));
var o = require("./138.js");
r.codegen = require("./533.js");
r.fetch = require("./534.js");
r.path = require("./537.js");
r.patterns = require("./538.js");
var s = r.patterns.reservedRe;
r.fs = require("./539.js");
r.checkDepth = function (A = 0) {
  if (A > r.recursionLimit) {
    throw Error("max depth exceeded");
  }
  return A;
};
r.toArray = function (A) {
  if (A) {
    for (
      var e = Object.keys(A), t = new Array(e.length), n = 0;
      n < e.length;
    ) {
      t[n] = A[e[n++]];
    }
    return t;
  }
  return [];
};
r.toObject = function (A) {
  var e = {};
  for (var t = 0; t < A.length;) {
    var n = A[t++];
    var i = A[t++];
    if (i !== undefined) {
      e[n] = i;
    }
  }
  return e;
};
r.isReserved = function (A) {
  return s.test(A);
};
r.safeProp = function (A) {
  if (!/^[$\w_]+$/.test(A) || s.test(A)) {
    return "[" + JSON.stringify(A) + "]";
  } else {
    return "." + A;
  }
};
r.ucFirst = function (A) {
  return A.charAt(0).toUpperCase() + A.substring(1);
};
var a = /_([a-z])/g;
r.camelCase = function (A) {
  return (
    A.substring(0, 1) +
    A.substring(1).replace(a, function (A, e) {
      return e.toUpperCase();
    })
  );
};
r.compareFieldsById = function (A, e) {
  return A.id - e.id;
};
r.decorateType = function (A, e) {
  if (A.$type) {
    if (e && A.$type.name !== e) {
      r.decorateRoot.remove(A.$type);
      A.$type.name = e;
      r.decorateRoot.add(A.$type);
    }
    return A.$type;
  }
  n ||= require("./86.js");
  var i = new n(e || A.name);
  r.decorateRoot.add(i);
  i.ctor = A;
  Object.defineProperty(A, "$type", {
    value: i,
    enumerable: false,
  });
  Object.defineProperty(A.prototype, "$type", {
    value: i,
    enumerable: false,
  });
  return i;
};
var B = 0;
r.decorateEnum = function (A) {
  if (A.$type) {
    return A.$type;
  }
  i ||= require("./21.js");
  var e = new i("Enum" + B++, A);
  r.decorateRoot.add(e);
  Object.defineProperty(A, "$type", {
    value: e,
    enumerable: false,
  });
  return e;
};
r.setProperty = function (A, e, t, n) {
  if (typeof A != "object") {
    throw TypeError("dst must be an object");
  }
  if (!e) {
    throw TypeError("path must be specified");
  }
  if ((e = e.split(".")).length > r.recursionLimit) {
    throw Error("max depth exceeded");
  }
  return (function A(e, t, i) {
    var o = t.shift();
    if (r.isUnsafeProperty(o)) {
      return e;
    }
    if (t.length > 0) {
      e[o] = A(e[o] || {}, t, i);
    } else {
      var s = e[o];
      if (s && n) {
        return e;
      }
      if (s) {
        i = [].concat(s).concat(i);
      }
      e[o] = i;
    }
    return e;
  })(A, e, t);
};
Object.defineProperty(r, "decorateRoot", {
  get: function () {
    return (o.decorated ||= new (require("./91.js"))());
  },
});
