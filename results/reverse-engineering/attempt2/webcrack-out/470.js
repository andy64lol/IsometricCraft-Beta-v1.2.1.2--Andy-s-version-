function indexOf(A, e) {
  if (A.indexOf) {
    return A.indexOf(e);
  }
  for (var t = 0; t < A.length; t++) {
    if (A[t] === e) {
      return t;
    }
  }
  return -1;
}
function Object_keys(A) {
  if (Object.keys) {
    return Object.keys(A);
  }
  var e = [];
  for (var t in A) {
    e.push(t);
  }
  return e;
}
function forEach(A, e) {
  if (A.forEach) {
    return A.forEach(e);
  }
  for (var t = 0; t < A.length; t++) {
    e(A[t], t, A);
  }
}
var defineProp = (function () {
  try {
    Object.defineProperty({}, "_", {});
    return function (A, e, t) {
      Object.defineProperty(A, e, {
        writable: true,
        enumerable: false,
        configurable: true,
        value: t,
      });
    };
  } catch (A) {
    return function (A, e, t) {
      A[e] = t;
    };
  }
})();
var globals = [
  "Array",
  "Boolean",
  "Date",
  "Error",
  "EvalError",
  "Function",
  "Infinity",
  "JSON",
  "Math",
  "NaN",
  "Number",
  "Object",
  "RangeError",
  "ReferenceError",
  "RegExp",
  "String",
  "SyntaxError",
  "TypeError",
  "URIError",
  "decodeURI",
  "decodeURIComponent",
  "encodeURI",
  "encodeURIComponent",
  "escape",
  "eval",
  "isFinite",
  "isNaN",
  "parseFloat",
  "parseInt",
  "undefined",
  "unescape",
];
function Context() {}
Context.prototype = {};
var Script = (exports.Script = function (A) {
  if (!(this instanceof Script)) {
    return new Script(A);
  }
  this.code = A;
});
Script.prototype.runInContext = function (A) {
  if (!(A instanceof Context)) {
    throw new TypeError("needs a 'context' argument.");
  }
  var e = document.createElement("iframe");
  e.style ||= {};
  e.style.display = "none";
  document.body.appendChild(e);
  var t = e.contentWindow;
  var n = t.eval;
  var i = t.execScript;
  if (!n && i) {
    i.call(t, "null");
    n = t.eval;
  }
  forEach(Object_keys(A), function (e) {
    t[e] = A[e];
  });
  forEach(globals, function (e) {
    if (A[e]) {
      t[e] = A[e];
    }
  });
  var r = Object_keys(t);
  var o = n.call(t, this.code);
  forEach(Object_keys(t), function (e) {
    if (e in A || indexOf(r, e) === -1) {
      A[e] = t[e];
    }
  });
  forEach(globals, function (e) {
    if (!(e in A)) {
      defineProp(A, e, t[e]);
    }
  });
  document.body.removeChild(e);
  return o;
};
Script.prototype.runInThisContext = function () {
  return eval(this.code);
};
Script.prototype.runInNewContext = function (A) {
  var e = Script.createContext(A);
  var t = this.runInContext(e);
  if (A) {
    forEach(Object_keys(e), function (t) {
      A[t] = e[t];
    });
  }
  return t;
};
forEach(Object_keys(Script.prototype), function (A) {
  exports[A] = Script[A] = function (e) {
    var t = Script(e);
    return t[A].apply(t, [].slice.call(arguments, 1));
  };
});
exports.isContext = function (A) {
  return A instanceof Context;
};
exports.createScript = function (A) {
  return exports.Script(A);
};
exports.createContext = Script.createContext = function (A) {
  var e = new Context();
  if (typeof A == "object") {
    forEach(Object_keys(A), function (t) {
      e[t] = A[t];
    });
  }
  return e;
};
