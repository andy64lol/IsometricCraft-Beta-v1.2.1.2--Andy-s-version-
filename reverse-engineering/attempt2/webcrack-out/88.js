module.exports = s;
var n = require("./47.js");
((s.prototype = Object.create(n.prototype)).constructor = s).className =
  "Service";
var i = require("./89.js");
var r = require("./11.js");
var o = require("./137.js");
function s(A, e) {
  n.call(this, A, e);
  this.methods = {};
  this._methodsArray = null;
}
function a(A) {
  A._methodsArray = null;
  return A;
}
s.fromJSON = function (A, e, t) {
  t = r.checkDepth(t);
  var n = new s(A, e.options);
  if (e.methods) {
    for (var o = Object.keys(e.methods), a = 0; a < o.length; ++a) {
      n.add(i.fromJSON(o[a], e.methods[o[a]]));
    }
  }
  if (e.nested) {
    n.addJSON(e.nested, t);
  }
  if (e.edition) {
    n._edition = e.edition;
  }
  n.comment = e.comment;
  n._defaultEdition = "proto3";
  return n;
};
s.prototype.toJSON = function (A) {
  var e = n.prototype.toJSON.call(this, A);
  var t = !!A && Boolean(A.keepComments);
  return r.toObject([
    "edition",
    this._editionToJSON(),
    "options",
    (e && e.options) || undefined,
    "methods",
    n.arrayToJSON(this.methodsArray, A) || {},
    "nested",
    (e && e.nested) || undefined,
    "comment",
    t ? this.comment : undefined,
  ]);
};
Object.defineProperty(s.prototype, "methodsArray", {
  get: function () {
    return (this._methodsArray ||= r.toArray(this.methods));
  },
});
s.prototype.get = function (A) {
  if (Object.prototype.hasOwnProperty.call(this.methods, A)) {
    return this.methods[A];
  } else {
    return n.prototype.get.call(this, A);
  }
};
s.prototype.resolveAll = function () {
  if (!this._needsRecursiveResolve) {
    return this;
  }
  n.prototype.resolve.call(this);
  for (var A = this.methodsArray, e = 0; e < A.length; ++e) {
    A[e].resolve();
  }
  return this;
};
s.prototype._resolveFeaturesRecursive = function (A) {
  if (this._needsRecursiveFeatureResolution) {
    A = this._edition || A;
    n.prototype._resolveFeaturesRecursive.call(this, A);
    this.methodsArray.forEach((e) => {
      e._resolveFeaturesRecursive(A);
    });
    return this;
  } else {
    return this;
  }
};
s.prototype.add = function (A) {
  if (this.get(A.name)) {
    throw Error("duplicate name '" + A.name + "' in " + this);
  }
  if (A instanceof i) {
    if (A.name === "__proto__") {
      return this;
    } else {
      this.methods[A.name] = A;
      A.parent = this;
      return a(this);
    }
  } else {
    return n.prototype.add.call(this, A);
  }
};
s.prototype.remove = function (A) {
  if (A instanceof i) {
    if (this.methods[A.name] !== A) {
      throw Error(A + " is not a member of " + this);
    }
    delete this.methods[A.name];
    A.parent = null;
    return a(this);
  }
  return n.prototype.remove.call(this, A);
};
s.prototype.create = function (A, e, t) {
  var n;
  var i = new o.Service(A, e, t);
  for (var s = 0; s < this.methodsArray.length; ++s) {
    i[
      r
        .lcFirst((n = this._methodsArray[s]).resolve().name)
        .replace(/[^$\w_]/g, "")
    ] = (function (A, e, t) {
      return function (n, i) {
        return o.Service.prototype.rpcCall.call(this, A, e, t, n, i);
      };
    })(n, n.resolvedRequestType.ctor, n.resolvedResponseType.ctor);
  }
  return i;
};
