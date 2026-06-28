module.exports = o;
var n = require("./30.js");
((o.prototype = Object.create(n.prototype)).constructor = o).className =
  "OneOf";
var i = require("./31.js");
var r = require("./11.js");
function o(A, e, t, i) {
  if (!Array.isArray(e)) {
    t = e;
    e = undefined;
  }
  n.call(this, A, t);
  if (e !== undefined && !Array.isArray(e)) {
    throw TypeError("fieldNames must be an Array");
  }
  this.oneof = e || [];
  this.fieldsArray = [];
  this.comment = i;
}
function s(A) {
  if (A.parent) {
    for (var e = 0; e < A.fieldsArray.length; ++e) {
      if (!A.fieldsArray[e].parent) {
        A.parent.add(A.fieldsArray[e]);
      }
    }
  }
}
o.fromJSON = function (A, e) {
  return new o(A, e.oneof, e.options, e.comment);
};
o.prototype.toJSON = function (A) {
  var e = !!A && Boolean(A.keepComments);
  return r.toObject([
    "options",
    this.options,
    "oneof",
    this.oneof,
    "comment",
    e ? this.comment : undefined,
  ]);
};
o.prototype.add = function (A) {
  if (!(A instanceof i)) {
    throw TypeError("field must be a Field");
  }
  if (A.parent && A.parent !== this.parent) {
    A.parent.remove(A);
  }
  this.oneof.push(A.name);
  this.fieldsArray.push(A);
  A.partOf = this;
  s(this);
  return this;
};
o.prototype.remove = function (A) {
  if (!(A instanceof i)) {
    throw TypeError("field must be a Field");
  }
  var e = this.fieldsArray.indexOf(A);
  if (e < 0) {
    throw Error(A + " is not a member of " + this);
  }
  this.fieldsArray.splice(e, 1);
  if ((e = this.oneof.indexOf(A.name)) > -1) {
    this.oneof.splice(e, 1);
  }
  A.partOf = null;
  return this;
};
o.prototype.onAdd = function (A) {
  n.prototype.onAdd.call(this, A);
  for (var e = 0; e < this.oneof.length; ++e) {
    var t = A.get(this.oneof[e]);
    if (t && !t.partOf) {
      t.partOf = this;
      this.fieldsArray.push(t);
    }
  }
  s(this);
};
o.prototype.onRemove = function (A) {
  var e;
  for (var t = 0; t < this.fieldsArray.length; ++t) {
    if ((e = this.fieldsArray[t]).parent) {
      e.parent.remove(e);
    }
  }
  n.prototype.onRemove.call(this, A);
};
Object.defineProperty(o.prototype, "isProto3Optional", {
  get: function () {
    if (this.fieldsArray == null || this.fieldsArray.length !== 1) {
      return false;
    }
    var A = this.fieldsArray[0];
    return A.options != null && A.options.proto3_optional === true;
  },
});
o.d = function () {
  var A = new Array(arguments.length);
  for (var e = 0; e < arguments.length;) {
    A[e] = arguments[e++];
  }
  return function (e, t) {
    r.decorateType(e.constructor).add(new o(t, A));
    Object.defineProperty(e, t, {
      get: r.oneOfGetter(A),
      set: r.oneOfSetter(A),
    });
  };
};
