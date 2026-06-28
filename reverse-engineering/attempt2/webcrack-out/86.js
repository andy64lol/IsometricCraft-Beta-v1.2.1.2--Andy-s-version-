module.exports = C;
var n = require("./47.js");
((C.prototype = Object.create(n.prototype)).constructor = C).className = "Type";
var i = require("./21.js");
var r = require("./36.js");
var o = require("./31.js");
var s = require("./87.js");
var a = require("./88.js");
var B = require("./90.js");
var c = require("./85.js");
var g = require("./84.js");
var E = require("./11.js");
var Q = require("./139.js");
var u = require("./140.js");
var l = require("./141.js");
var h = require("./142.js");
var w = require("./143.js");
function C(A, e) {
  A = A.replace(/\W/g, "");
  n.call(this, A, e);
  this.fields = {};
  this.oneofs = undefined;
  this.extensions = undefined;
  this.reserved = undefined;
  this.group = undefined;
  this._fieldsById = null;
  this._fieldsArray = null;
  this._oneofsArray = null;
  this._ctor = null;
}
function I(A) {
  A._fieldsById = A._fieldsArray = A._oneofsArray = null;
  delete A.encode;
  delete A.decode;
  delete A.verify;
  return A;
}
Object.defineProperties(C.prototype, {
  fieldsById: {
    get: function () {
      if (this._fieldsById) {
        return this._fieldsById;
      }
      this._fieldsById = {};
      for (var A = Object.keys(this.fields), e = 0; e < A.length; ++e) {
        var t = this.fields[A[e]];
        var n = t.id;
        if (this._fieldsById[n]) {
          throw Error("duplicate id " + n + " in " + this);
        }
        this._fieldsById[n] = t;
      }
      return this._fieldsById;
    },
  },
  fieldsArray: {
    get: function () {
      return (this._fieldsArray ||= E.toArray(this.fields));
    },
  },
  oneofsArray: {
    get: function () {
      return (this._oneofsArray ||= E.toArray(this.oneofs));
    },
  },
  ctor: {
    get: function () {
      return this._ctor || (this.ctor = C.generateConstructor(this)());
    },
    set: function (A) {
      var e = A.prototype;
      if (!(e instanceof B)) {
        (A.prototype = new B()).constructor = A;
        E.merge(A.prototype, e);
      }
      A.$type = A.prototype.$type = this;
      E.merge(A, B, true);
      this._ctor = A;
      for (var t = 0; t < this.fieldsArray.length; ++t) {
        this._fieldsArray[t].resolve();
      }
      var n = {};
      for (t = 0; t < this.oneofsArray.length; ++t) {
        n[this._oneofsArray[t].resolve().name] = {
          get: E.oneOfGetter(this._oneofsArray[t].oneof),
          set: E.oneOfSetter(this._oneofsArray[t].oneof),
        };
      }
      if (t) {
        Object.defineProperties(A.prototype, n);
      }
    },
  },
});
C.generateConstructor = function (A) {
  var e;
  var t = E.codegen(["p"], A.name);
  for (var n = 0; n < A.fieldsArray.length; ++n) {
    if ((e = A._fieldsArray[n]).map) {
      t("this%s={}", E.safeProp(e.name));
    } else if (e.repeated) {
      t("this%s=[]", E.safeProp(e.name));
    }
  }
  return t(
    'if(p)for(var ks=Object.keys(p),i=0;i<ks.length;++i)if(p[ks[i]]!=null&&ks[i]!=="__proto__")',
  )("this[ks[i]]=p[ks[i]]");
};
C.fromJSON = function (A, e, t = 0) {
  if (t > E.nestingLimit) {
    throw Error("max depth exceeded");
  }
  var B = new C(A, e.options);
  B.extensions = e.extensions;
  B.reserved = e.reserved;
  for (var c = Object.keys(e.fields), g = 0; g < c.length; ++g) {
    B.add(
      (e.fields[c[g]].keyType !== undefined ? s.fromJSON : o.fromJSON)(
        c[g],
        e.fields[c[g]],
      ),
    );
  }
  if (e.oneofs) {
    c = Object.keys(e.oneofs);
    g = 0;
    for (; g < c.length; ++g) {
      B.add(r.fromJSON(c[g], e.oneofs[c[g]]));
    }
  }
  if (e.nested) {
    c = Object.keys(e.nested);
    g = 0;
    for (; g < c.length; ++g) {
      var Q = e.nested[c[g]];
      B.add(
        (Q.id !== undefined
          ? o.fromJSON
          : Q.fields !== undefined
            ? C.fromJSON
            : Q.values !== undefined
              ? i.fromJSON
              : Q.methods !== undefined
                ? a.fromJSON
                : n.fromJSON)(c[g], Q, t + 1),
      );
    }
  }
  if (e.extensions && e.extensions.length) {
    B.extensions = e.extensions;
  }
  if (e.reserved && e.reserved.length) {
    B.reserved = e.reserved;
  }
  if (e.group) {
    B.group = true;
  }
  if (e.comment) {
    B.comment = e.comment;
  }
  if (e.edition) {
    B._edition = e.edition;
  }
  B._defaultEdition = "proto3";
  return B;
};
C.prototype.toJSON = function (A) {
  var e = n.prototype.toJSON.call(this, A);
  var t = !!A && Boolean(A.keepComments);
  return E.toObject([
    "edition",
    this._editionToJSON(),
    "options",
    (e && e.options) || undefined,
    "oneofs",
    n.arrayToJSON(this.oneofsArray, A),
    "fields",
    n.arrayToJSON(
      this.fieldsArray.filter(function (A) {
        return !A.declaringField;
      }),
      A,
    ) || {},
    "extensions",
    this.extensions && this.extensions.length ? this.extensions : undefined,
    "reserved",
    this.reserved && this.reserved.length ? this.reserved : undefined,
    "group",
    this.group || undefined,
    "nested",
    (e && e.nested) || undefined,
    "comment",
    t ? this.comment : undefined,
  ]);
};
C.prototype.resolveAll = function () {
  if (!this._needsRecursiveResolve) {
    return this;
  }
  n.prototype.resolveAll.call(this);
  var A = this.oneofsArray;
  for (t = 0; t < A.length;) {
    A[t++].resolve();
  }
  for (var e = this.fieldsArray, t = 0; t < e.length;) {
    e[t++].resolve();
  }
  return this;
};
C.prototype._resolveFeaturesRecursive = function (A) {
  if (this._needsRecursiveFeatureResolution) {
    A = this._edition || A;
    n.prototype._resolveFeaturesRecursive.call(this, A);
    this.oneofsArray.forEach((e) => {
      e._resolveFeatures(A);
    });
    this.fieldsArray.forEach((e) => {
      e._resolveFeatures(A);
    });
    return this;
  } else {
    return this;
  }
};
C.prototype.get = function (A) {
  if (Object.prototype.hasOwnProperty.call(this.fields, A)) {
    return this.fields[A];
  } else if (
    this.oneofs &&
    Object.prototype.hasOwnProperty.call(this.oneofs, A)
  ) {
    return this.oneofs[A];
  } else if (
    this.nested &&
    Object.prototype.hasOwnProperty.call(this.nested, A)
  ) {
    return this.nested[A];
  } else {
    return null;
  }
};
C.prototype.add = function (A) {
  if (this.get(A.name)) {
    throw Error("duplicate name '" + A.name + "' in " + this);
  }
  if (A instanceof o && A.extend === undefined) {
    if (this._fieldsById ? this._fieldsById[A.id] : this.fieldsById[A.id]) {
      throw Error("duplicate id " + A.id + " in " + this);
    }
    if (this.isReservedId(A.id)) {
      throw Error("id " + A.id + " is reserved in " + this);
    }
    if (this.isReservedName(A.name) || A.name.charAt(0) === "$") {
      throw Error("name '" + A.name + "' is reserved in " + this);
    }
    if (A.name === "__proto__") {
      return this;
    } else {
      if (A.parent) {
        A.parent.remove(A);
      }
      this.fields[A.name] = A;
      A.message = this;
      A.onAdd(this);
      return I(this);
    }
  }
  if (A instanceof r) {
    if (A.name.charAt(0) === "$") {
      throw Error("name '" + A.name + "' is reserved in " + this);
    }
    if (A.name === "__proto__") {
      return this;
    } else {
      this.oneofs ||= {};
      this.oneofs[A.name] = A;
      A.onAdd(this);
      return I(this);
    }
  }
  return n.prototype.add.call(this, A);
};
C.prototype.remove = function (A) {
  if (A instanceof o && A.extend === undefined) {
    if (!this.fields || this.fields[A.name] !== A) {
      throw Error(A + " is not a member of " + this);
    }
    delete this.fields[A.name];
    A.parent = null;
    A.onRemove(this);
    return I(this);
  }
  if (A instanceof r) {
    if (!this.oneofs || this.oneofs[A.name] !== A) {
      throw Error(A + " is not a member of " + this);
    }
    delete this.oneofs[A.name];
    A.parent = null;
    A.onRemove(this);
    return I(this);
  }
  return n.prototype.remove.call(this, A);
};
C.prototype.isReservedId = function (A) {
  return n.isReservedId(this.reserved, A);
};
C.prototype.isReservedName = function (A) {
  return n.isReservedName(this.reserved, A);
};
C.prototype.create = function (A) {
  return new this.ctor(A);
};
C.prototype.setup = function () {
  var A = this.fullName;
  var e = [];
  for (var t = 0; t < this.fieldsArray.length; ++t) {
    e.push(this._fieldsArray[t].resolve().resolvedType);
  }
  this.encode = Q(this)({
    Writer: g,
    types: e,
    util: E,
  });
  this.decode = u(this)({
    Reader: c,
    types: e,
    util: E,
  });
  this.verify = l(this)({
    types: e,
    util: E,
  });
  this.fromObject = h.fromObject(this)({
    types: e,
    util: E,
  });
  this.toObject = h.toObject(this)({
    types: e,
    util: E,
  });
  var n = w[A];
  if (n) {
    var i = Object.create(this);
    i.fromObject = this.fromObject;
    this.fromObject = n.fromObject.bind(i);
    i.toObject = this.toObject;
    this.toObject = n.toObject.bind(i);
  }
  return this;
};
C.prototype.encode = function (A, e) {
  return this.setup().encode.apply(this, arguments);
};
C.prototype.encodeDelimited = function (A, e) {
  return this.encode(A, e && e.len ? e.fork() : e).ldelim();
};
C.prototype.decode = function (A, e, t, n) {
  return this.setup().decode(A, e, t, n);
};
C.prototype.decodeDelimited = function (A) {
  if (!(A instanceof c)) {
    A = c.create(A);
  }
  return this.decode(A, A.uint32());
};
C.prototype.verify = function (A, e) {
  return this.setup().verify(A, e);
};
C.prototype.fromObject = function (A, e) {
  return this.setup().fromObject(A, e);
};
C.prototype.toObject = function (A, e) {
  return this.setup().toObject.apply(this, arguments);
};
C.d = function (A) {
  return function (e) {
    E.decorateType(e, A);
  };
};
