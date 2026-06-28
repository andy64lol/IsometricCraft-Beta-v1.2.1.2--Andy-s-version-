module.exports = B;
B.className = "ReflectionObject";
const n = require("./36.js");
var i;
var r = require("./11.js");
var o = {
  enum_type: "OPEN",
  field_presence: "EXPLICIT",
  json_format: "ALLOW",
  message_encoding: "LENGTH_PREFIXED",
  repeated_field_encoding: "PACKED",
  utf8_validation: "VERIFY",
};
var s = {
  enum_type: "CLOSED",
  field_presence: "EXPLICIT",
  json_format: "LEGACY_BEST_EFFORT",
  message_encoding: "LENGTH_PREFIXED",
  repeated_field_encoding: "EXPANDED",
  utf8_validation: "NONE",
};
var a = {
  enum_type: "OPEN",
  field_presence: "IMPLICIT",
  json_format: "ALLOW",
  message_encoding: "LENGTH_PREFIXED",
  repeated_field_encoding: "PACKED",
  utf8_validation: "VERIFY",
};
function B(A, e) {
  if (!r.isString(A)) {
    throw TypeError("name must be a string");
  }
  if (e && !r.isObject(e)) {
    throw TypeError("options must be an object");
  }
  this.options = e;
  this.parsedOptions = null;
  this.name = A;
  this._edition = null;
  this._defaultEdition = "proto2";
  this._features = {};
  this._featuresResolved = false;
  this.parent = null;
  this.resolved = false;
  this.comment = null;
  this.filename = null;
}
Object.defineProperties(B.prototype, {
  root: {
    get: function () {
      for (var A = this; A.parent !== null;) {
        A = A.parent;
      }
      return A;
    },
  },
  fullName: {
    get: function () {
      var A = [this.name];
      for (var e = this.parent; e;) {
        A.unshift(e.name);
        e = e.parent;
      }
      return A.join(".");
    },
  },
});
B.prototype.toJSON = function () {
  throw Error();
};
B.prototype.onAdd = function (A) {
  if (this.parent && this.parent !== A) {
    this.parent.remove(this);
  }
  this.parent = A;
  this.resolved = false;
  var e = A.root;
  if (e instanceof i) {
    e._handleAdd(this);
  }
};
B.prototype.onRemove = function (A) {
  var e = A.root;
  if (e instanceof i) {
    e._handleRemove(this);
  }
  this.parent = null;
  this.resolved = false;
};
B.prototype.resolve = function () {
  if (!this.resolved) {
    if (this.root instanceof i) {
      this.resolved = true;
    }
  }
  return this;
};
B.prototype._resolveFeaturesRecursive = function (A) {
  return this._resolveFeatures(this._edition || A);
};
B.prototype._resolveFeatures = function (A) {
  if (!this._featuresResolved) {
    var e = {};
    if (!A) {
      throw new Error("Unknown edition for " + this.fullName);
    }
    var t = r.merge(
      {},
      this.options && this.options.features,
      this._inferLegacyProtoFeatures(A),
    );
    if (this._edition) {
      if (A === "proto2") {
        e = Object.assign({}, s);
      } else if (A === "proto3") {
        e = Object.assign({}, a);
      } else {
        if (A !== "2023") {
          throw new Error("Unknown edition: " + A);
        }
        e = Object.assign({}, o);
      }
      this._features = r.merge(e, t);
      this._featuresResolved = true;
      return;
    }
    if (this.partOf instanceof n) {
      var i = r.merge({}, this.partOf._features);
      this._features = r.merge(i, t);
    } else if (this.declaringField);
    else {
      if (!this.parent) {
        throw new Error("Unable to find a parent for " + this.fullName);
      }
      var B = r.merge({}, this.parent._features);
      this._features = r.merge(B, t);
    }
    if (this.extensionField) {
      this.extensionField._features = this._features;
    }
    this._featuresResolved = true;
  }
};
B.prototype._inferLegacyProtoFeatures = function () {
  return {};
};
B.prototype.getOption = function (A) {
  if (this.options) {
    return this.options[A];
  }
};
B.prototype.setOption = function (A, e, t) {
  if (A !== "__proto__") {
    this.options ||= {};
    if (/^features\./.test(A)) {
      r.setProperty(this.options, A, e, t);
    } else if (!t || this.options[A] === undefined) {
      if (this.getOption(A) !== e) {
        this.resolved = false;
      }
      this.options[A] = e;
    }
  }
  return this;
};
B.prototype.setParsedOption = function (A, e, t) {
  if (A === "__proto__") {
    return this;
  }
  this.parsedOptions ||= [];
  var n = this.parsedOptions;
  if (t) {
    var i = n.find(function (e) {
      return Object.prototype.hasOwnProperty.call(e, A);
    });
    if (i) {
      var o = i[A];
      r.setProperty(o, t, e);
    } else {
      (i = {})[A] = r.setProperty({}, t, e);
      n.push(i);
    }
  } else {
    var s = {
      [A]: e,
    };
    n.push(s);
  }
  return this;
};
B.prototype.setOptions = function (A, e) {
  if (A) {
    for (var t = Object.keys(A), n = 0; n < t.length; ++n) {
      this.setOption(t[n], A[t[n]], e);
    }
  }
  return this;
};
B.prototype.toString = function () {
  var A = this.constructor.className;
  var e = this.fullName;
  if (e.length) {
    return A + " " + e;
  } else {
    return A;
  }
};
B.prototype._editionToJSON = function () {
  if (this._edition && this._edition !== "proto3") {
    return this._edition;
  }
};
B._configure = function (A) {
  i = A;
};
