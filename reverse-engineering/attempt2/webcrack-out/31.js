module.exports = B;
var n = require("./30.js");
((B.prototype = Object.create(n.prototype)).constructor = B).className =
  "Field";
var i;
var r = require("./21.js");
var o = require("./37.js");
var s = require("./11.js");
var a = /^required|optional|repeated$/;
function B(A, e, t, i, r, B, c) {
  if (s.isObject(i)) {
    c = r;
    B = i;
    i = r = undefined;
  } else if (s.isObject(r)) {
    c = B;
    B = r;
    r = undefined;
  }
  n.call(this, A, B);
  if (!s.isInteger(e) || e < 0) {
    throw TypeError("id must be a non-negative integer");
  }
  if (!s.isString(t)) {
    throw TypeError("type must be a string");
  }
  if (i !== undefined && !a.test((i = i.toString().toLowerCase()))) {
    throw TypeError("rule must be a string rule");
  }
  if (r !== undefined && !s.isString(r)) {
    throw TypeError("extend must be a string");
  }
  if (i === "proto3_optional") {
    i = "optional";
  }
  this.rule = i && i !== "optional" ? i : undefined;
  this.type = t;
  this.id = e;
  this.extend = r || undefined;
  this.repeated = i === "repeated";
  this.map = false;
  this.message = null;
  this.partOf = null;
  this.typeDefault = null;
  this.defaultValue = null;
  this.long = !!s.Long && o.long[t] !== undefined;
  this.bytes = t === "bytes";
  this.resolvedType = null;
  this.extensionField = null;
  this.declaringField = null;
  this.comment = c;
}
B.fromJSON = function (A, e) {
  var t = new B(A, e.id, e.type, e.rule, e.extend, e.options, e.comment);
  if (e.edition) {
    t._edition = e.edition;
  }
  t._defaultEdition = "proto3";
  return t;
};
Object.defineProperty(B.prototype, "required", {
  get: function () {
    return this._features.field_presence === "LEGACY_REQUIRED";
  },
});
Object.defineProperty(B.prototype, "optional", {
  get: function () {
    return !this.required;
  },
});
Object.defineProperty(B.prototype, "delimited", {
  get: function () {
    return (
      this.resolvedType instanceof i &&
      this._features.message_encoding === "DELIMITED"
    );
  },
});
Object.defineProperty(B.prototype, "packed", {
  get: function () {
    return this._features.repeated_field_encoding === "PACKED";
  },
});
Object.defineProperty(B.prototype, "hasPresence", {
  get: function () {
    return (
      !this.repeated &&
      !this.map &&
      (this.partOf ||
        this.declaringField ||
        this.extensionField ||
        this._features.field_presence !== "IMPLICIT")
    );
  },
});
B.prototype.setOption = function (A, e, t) {
  return n.prototype.setOption.call(this, A, e, t);
};
B.prototype.toJSON = function (A) {
  var e = !!A && Boolean(A.keepComments);
  return s.toObject([
    "edition",
    this._editionToJSON(),
    "rule",
    (this.rule !== "optional" && this.rule) || undefined,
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
B.prototype.resolve = function () {
  if (this.resolved) {
    return this;
  }
  if ((this.typeDefault = o.defaults[this.type]) === undefined) {
    this.resolvedType = (
      this.declaringField ? this.declaringField.parent : this.parent
    ).lookupTypeOrEnum(this.type);
    if (this.resolvedType instanceof i) {
      this.typeDefault = null;
    } else {
      this.typeDefault =
        this.resolvedType.values[Object.keys(this.resolvedType.values)[0]];
    }
  } else if (this.options && this.options.proto3_optional) {
    this.typeDefault = null;
  }
  if (this.options && this.options.default != null) {
    this.typeDefault = this.options.default;
    if (this.resolvedType instanceof r && typeof this.typeDefault == "string") {
      this.typeDefault = this.resolvedType.values[this.typeDefault];
    }
  }
  if (this.options) {
    if (
      this.options.packed !== undefined &&
      !!this.resolvedType &&
      !(this.resolvedType instanceof r)
    ) {
      delete this.options.packed;
    }
    if (!Object.keys(this.options).length) {
      this.options = undefined;
    }
  }
  if (this.long) {
    this.typeDefault = s.Long.fromNumber(
      this.typeDefault,
      this.type === "uint64" || this.type === "fixed64",
    );
    if (Object.freeze) {
      Object.freeze(this.typeDefault);
    }
  } else if (this.bytes && typeof this.typeDefault == "string") {
    var A;
    if (s.base64.test(this.typeDefault)) {
      s.base64.decode(
        this.typeDefault,
        (A = s.newBuffer(s.base64.length(this.typeDefault))),
        0,
      );
    } else {
      s.utf8.write(
        this.typeDefault,
        (A = s.newBuffer(s.utf8.length(this.typeDefault))),
        0,
      );
    }
    this.typeDefault = A;
  }
  if (this.map) {
    this.defaultValue = s.emptyObject;
  } else if (this.repeated) {
    this.defaultValue = s.emptyArray;
  } else {
    this.defaultValue = this.typeDefault;
  }
  if (this.parent instanceof i) {
    this.parent.ctor.prototype[this.name] = this.defaultValue;
  }
  return n.prototype.resolve.call(this);
};
B.prototype._inferLegacyProtoFeatures = function (A) {
  if (A !== "proto2" && A !== "proto3") {
    return {};
  }
  var e = {};
  if (this.rule === "required") {
    e.field_presence = "LEGACY_REQUIRED";
  }
  if (this.parent && o.defaults[this.type] === undefined) {
    var t = this.parent.get(this.type.split(".").pop());
    if (t && t instanceof i && t.group) {
      e.message_encoding = "DELIMITED";
    }
  }
  if (this.getOption("packed") === true) {
    e.repeated_field_encoding = "PACKED";
  } else if (this.getOption("packed") === false) {
    e.repeated_field_encoding = "EXPANDED";
  }
  return e;
};
B.prototype._resolveFeatures = function (A) {
  return n.prototype._resolveFeatures.call(this, this._edition || A);
};
B.d = function (A, e, t, n) {
  if (typeof e == "function") {
    e = s.decorateType(e).name;
  } else if (e && typeof e == "object") {
    e = s.decorateEnum(e).name;
  }
  return function (i, r) {
    s.decorateType(i.constructor).add(
      new B(r, A, e, t, {
        default: n,
      }),
    );
  };
};
B._configure = function (A) {
  i = A;
};
