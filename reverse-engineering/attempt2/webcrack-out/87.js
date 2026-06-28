module.exports = o;
var n = require("./31.js");
((o.prototype = Object.create(n.prototype)).constructor = o).className =
  "MapField";
var i = require("./37.js");
var r = require("./11.js");
function o(A, e, t, i, o, s) {
  n.call(this, A, e, i, undefined, undefined, o, s);
  if (!r.isString(t)) {
    throw TypeError("keyType must be a string");
  }
  this.keyType = t;
  this.resolvedKeyType = null;
  this.map = true;
}
o.fromJSON = function (A, e) {
  return new o(A, e.id, e.keyType, e.type, e.options, e.comment);
};
o.prototype.toJSON = function (A) {
  var e = !!A && Boolean(A.keepComments);
  return r.toObject([
    "keyType",
    this.keyType,
    "type",
    this.type,
    "id",
    this.id,
    "extend",
    this.extend,
    "options",
    this.options,
    "comment",
    e ? this.comment : undefined,
  ]);
};
o.prototype.resolve = function () {
  if (this.resolved) {
    return this;
  }
  if (i.mapKey[this.keyType] === undefined) {
    throw Error("invalid key type: " + this.keyType);
  }
  return n.prototype.resolve.call(this);
};
o.d = function (A, e, t) {
  if (typeof t == "function") {
    t = r.decorateType(t).name;
  } else if (t && typeof t == "object") {
    t = r.decorateEnum(t).name;
  }
  return function (n, i) {
    r.decorateType(n.constructor).add(new o(i, A, e, t));
  };
};
