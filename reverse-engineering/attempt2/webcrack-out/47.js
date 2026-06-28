module.exports = g;
var n = require("./30.js");
((g.prototype = Object.create(n.prototype)).constructor = g).className =
  "Namespace";
var i;
var r;
var o;
var s = require("./31.js");
var a = require("./11.js");
var B = require("./36.js");
function c(A, e) {
  if (A && A.length) {
    var t = {};
    for (var n = 0; n < A.length; ++n) {
      t[A[n].name] = A[n].toJSON(e);
    }
    return t;
  }
}
function g(A, e) {
  n.call(this, A, e);
  this.nested = undefined;
  this._nestedArray = null;
  this._lookupCache = Object.create(null);
  this._needsRecursiveFeatureResolution = true;
  this._needsRecursiveResolve = true;
}
function E(A) {
  A._nestedArray = null;
  A._lookupCache = Object.create(null);
  for (var e = A; (e = e.parent);) {
    e._lookupCache = Object.create(null);
  }
  return A;
}
g.fromJSON = function (A, e, t) {
  t = a.checkDepth(t);
  return new g(A, e.options).addJSON(e.nested, t);
};
g.arrayToJSON = c;
g.isReservedId = function (A, e) {
  if (A) {
    for (var t = 0; t < A.length; ++t) {
      if (typeof A[t] != "string" && A[t][0] <= e && A[t][1] > e) {
        return true;
      }
    }
  }
  return false;
};
g.isReservedName = function (A, e) {
  if (A) {
    for (var t = 0; t < A.length; ++t) {
      if (A[t] === e) {
        return true;
      }
    }
  }
  return false;
};
Object.defineProperty(g.prototype, "nestedArray", {
  get: function () {
    return (this._nestedArray ||= a.toArray(this.nested));
  },
});
g.prototype.toJSON = function (A) {
  return a.toObject([
    "options",
    this.options,
    "nested",
    c(this.nestedArray, A),
  ]);
};
g.prototype.addJSON = function (A, e) {
  e = a.checkDepth(e);
  if (A) {
    var t;
    for (var n = Object.keys(A), B = 0; B < n.length; ++B) {
      t = A[n[B]];
      this.add(
        (t.fields !== undefined
          ? i.fromJSON
          : t.values !== undefined
            ? o.fromJSON
            : t.methods !== undefined
              ? r.fromJSON
              : t.id !== undefined
                ? s.fromJSON
                : g.fromJSON)(n[B], t, e + 1),
      );
    }
  }
  return this;
};
g.prototype.get = function (A) {
  if (this.nested && Object.prototype.hasOwnProperty.call(this.nested, A)) {
    return this.nested[A];
  } else {
    return null;
  }
};
g.prototype.getEnum = function (A) {
  if (
    this.nested &&
    Object.prototype.hasOwnProperty.call(this.nested, A) &&
    this.nested[A] instanceof o
  ) {
    return this.nested[A].values;
  }
  throw Error("no such enum: " + A);
};
g.prototype.add = function (A) {
  if (
    (!(A instanceof s) || A.extend === undefined) &&
    !(A instanceof i) &&
    !(A instanceof B) &&
    !(A instanceof o) &&
    !(A instanceof r) &&
    !(A instanceof g)
  ) {
    throw TypeError("object must be a valid nested object");
  }
  if (A.name === "__proto__") {
    return this;
  }
  if (this.nested) {
    var e = this.get(A.name);
    if (e) {
      if (
        !(e instanceof g) ||
        !(A instanceof g) ||
        e instanceof i ||
        e instanceof r
      ) {
        throw Error("duplicate name '" + A.name + "' in " + this);
      }
      for (var t = e.nestedArray, n = 0; n < t.length; ++n) {
        A.add(t[n]);
      }
      this.remove(e);
      this.nested ||= {};
      A.setOptions(e.options, true);
    }
  } else {
    this.nested = {};
  }
  this.nested[A.name] = A;
  if (
    !(this instanceof i) &&
    !(this instanceof r) &&
    !(this instanceof o) &&
    !(this instanceof s) &&
    !A._edition
  ) {
    A._edition = A._defaultEdition;
  }
  this._needsRecursiveFeatureResolution = true;
  this._needsRecursiveResolve = true;
  for (var a = this; (a = a.parent);) {
    a._needsRecursiveFeatureResolution = true;
    a._needsRecursiveResolve = true;
  }
  A.onAdd(this);
  return E(this);
};
g.prototype.remove = function (A) {
  if (!(A instanceof n)) {
    throw TypeError("object must be a ReflectionObject");
  }
  if (A.parent !== this) {
    throw Error(A + " is not a member of " + this);
  }
  delete this.nested[A.name];
  if (!Object.keys(this.nested).length) {
    this.nested = undefined;
  }
  A.onRemove(this);
  return E(this);
};
g.prototype.define = function (A, e) {
  if (a.isString(A)) {
    A = A.split(".");
  } else if (!Array.isArray(A)) {
    throw TypeError("illegal path");
  }
  if (A && A.length && A[0] === "") {
    throw Error("path must be relative");
  }
  if (A.length > a.recursionLimit) {
    throw Error("max depth exceeded");
  }
  var t = this;
  while (A.length > 0) {
    var n = A.shift();
    if (t.nested && t.nested[n]) {
      if (!((t = t.nested[n]) instanceof g)) {
        throw Error("path conflicts with non-namespace objects");
      }
    } else {
      t.add((t = new g(n)));
    }
  }
  if (e) {
    t.addJSON(e);
  }
  return t;
};
g.prototype.resolveAll = function () {
  if (!this._needsRecursiveResolve) {
    return this;
  }
  this._resolveFeaturesRecursive(this._edition);
  var A = this.nestedArray;
  var e = 0;
  for (this.resolve(); e < A.length;) {
    if (A[e] instanceof g) {
      A[e++].resolveAll();
    } else {
      A[e++].resolve();
    }
  }
  this._needsRecursiveResolve = false;
  return this;
};
g.prototype._resolveFeaturesRecursive = function (A) {
  if (this._needsRecursiveFeatureResolution) {
    this._needsRecursiveFeatureResolution = false;
    A = this._edition || A;
    n.prototype._resolveFeaturesRecursive.call(this, A);
    this.nestedArray.forEach((e) => {
      e._resolveFeaturesRecursive(A);
    });
    return this;
  } else {
    return this;
  }
};
g.prototype.lookup = function (A, e, t) {
  if (typeof e == "boolean") {
    t = e;
    e = undefined;
  } else if (e && !Array.isArray(e)) {
    e = [e];
  }
  if (a.isString(A) && A.length) {
    if (A === ".") {
      return this.root;
    }
    A = A.split(".");
  } else if (!A.length) {
    return this;
  }
  var n = A.join(".");
  if (A[0] === "") {
    return this.root.lookup(A.slice(1), e);
  }
  var i =
    this.root._fullyQualifiedObjects &&
    this.root._fullyQualifiedObjects["." + n];
  if (i && (!e || e.indexOf(i.constructor) > -1)) {
    return i;
  }
  if ((i = this._lookupImpl(A, n)) && (!e || e.indexOf(i.constructor) > -1)) {
    return i;
  }
  if (t) {
    return null;
  }
  for (var r = this; r.parent;) {
    if (
      (i = r.parent._lookupImpl(A, n)) &&
      (!e || e.indexOf(i.constructor) > -1)
    ) {
      return i;
    }
    r = r.parent;
  }
  return null;
};
g.prototype._lookupImpl = function (A, e) {
  if (Object.prototype.hasOwnProperty.call(this._lookupCache, e)) {
    return this._lookupCache[e];
  }
  var t = this.get(A[0]);
  var n = null;
  if (t) {
    if (A.length === 1) {
      n = t;
    } else if (t instanceof g) {
      A = A.slice(1);
      n = t._lookupImpl(A, A.join("."));
    }
  } else {
    for (var i = 0; i < this.nestedArray.length; ++i) {
      if (
        this._nestedArray[i] instanceof g &&
        (t = this._nestedArray[i]._lookupImpl(A, e))
      ) {
        n = t;
        break;
      }
    }
  }
  this._lookupCache[e] = n;
  return n;
};
g.prototype.lookupType = function (A) {
  var e = this.lookup(A, [i]);
  if (!e) {
    throw Error("no such type: " + A);
  }
  return e;
};
g.prototype.lookupEnum = function (A) {
  var e = this.lookup(A, [o]);
  if (!e) {
    throw Error("no such Enum '" + A + "' in " + this);
  }
  return e;
};
g.prototype.lookupTypeOrEnum = function (A) {
  var e = this.lookup(A, [i, o]);
  if (!e) {
    throw Error("no such Type or Enum '" + A + "' in " + this);
  }
  return e;
};
g.prototype.lookupService = function (A) {
  var e = this.lookup(A, [r]);
  if (!e) {
    throw Error("no such Service '" + A + "' in " + this);
  }
  return e;
};
g._configure = function (A, e, t) {
  i = A;
  r = e;
  o = t;
};
