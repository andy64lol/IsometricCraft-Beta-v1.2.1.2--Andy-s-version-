module.exports = o;
var n = require("./30.js");
((o.prototype = Object.create(n.prototype)).constructor = o).className = "Enum";
var i = require("./47.js");
var r = require("./11.js");
function o(A, e, t, i, r, o) {
  n.call(this, A, t);
  if (e && typeof e != "object") {
    throw TypeError("values must be an object");
  }
  this.valuesById = {};
  this.values = Object.create(this.valuesById);
  this.comment = i;
  this.comments = r || {};
  this.valuesOptions = o;
  this._valuesFeatures = {};
  this.reserved = undefined;
  if (e) {
    for (var s = Object.keys(e), a = 0; a < s.length; ++a) {
      if (s[a] !== "__proto__" && typeof e[s[a]] == "number") {
        this.valuesById[(this.values[s[a]] = e[s[a]])] = s[a];
      }
    }
  }
}
o.prototype._resolveFeatures = function (A) {
  A = this._edition || A;
  n.prototype._resolveFeatures.call(this, A);
  Object.keys(this.values).forEach((A) => {
    var e = r.merge({}, this._features);
    this._valuesFeatures[A] = r.merge(
      e,
      (this.valuesOptions &&
        this.valuesOptions[A] &&
        this.valuesOptions[A].features) ||
        {},
    );
  });
  return this;
};
o.fromJSON = function (A, e) {
  var t = new o(A, e.values, e.options, e.comment, e.comments);
  t.reserved = e.reserved;
  if (e.edition) {
    t._edition = e.edition;
  }
  t._defaultEdition = "proto3";
  return t;
};
o.prototype.toJSON = function (A) {
  var e = !!A && Boolean(A.keepComments);
  return r.toObject([
    "edition",
    this._editionToJSON(),
    "options",
    this.options,
    "valuesOptions",
    this.valuesOptions,
    "values",
    this.values,
    "reserved",
    this.reserved && this.reserved.length ? this.reserved : undefined,
    "comment",
    e ? this.comment : undefined,
    "comments",
    e ? this.comments : undefined,
  ]);
};
o.prototype.add = function (A, e, t, n) {
  if (!r.isString(A)) {
    throw TypeError("name must be a string");
  }
  if (!r.isInteger(e)) {
    throw TypeError("id must be an integer");
  }
  if (A === "__proto__") {
    return this;
  }
  if (this.values[A] !== undefined) {
    throw Error("duplicate name '" + A + "' in " + this);
  }
  if (this.isReservedId(e)) {
    throw Error("id " + e + " is reserved in " + this);
  }
  if (this.isReservedName(A)) {
    throw Error("name '" + A + "' is reserved in " + this);
  }
  if (this.valuesById[e] !== undefined) {
    if (!this.options || !this.options.allow_alias) {
      throw Error("duplicate id " + e + " in " + this);
    }
    this.values[A] = e;
  } else {
    this.valuesById[(this.values[A] = e)] = A;
  }
  if (n) {
    if (this.valuesOptions === undefined) {
      this.valuesOptions = {};
    }
    this.valuesOptions[A] = n || null;
  }
  this.comments[A] = t || null;
  return this;
};
o.prototype.remove = function (A) {
  if (!r.isString(A)) {
    throw TypeError("name must be a string");
  }
  var e = this.values[A];
  if (e == null) {
    throw Error("name '" + A + "' does not exist in " + this);
  }
  delete this.valuesById[e];
  delete this.values[A];
  delete this.comments[A];
  if (this.valuesOptions) {
    delete this.valuesOptions[A];
  }
  return this;
};
o.prototype.isReservedId = function (A) {
  return i.isReservedId(this.reserved, A);
};
o.prototype.isReservedName = function (A) {
  return i.isReservedName(this.reserved, A);
};
