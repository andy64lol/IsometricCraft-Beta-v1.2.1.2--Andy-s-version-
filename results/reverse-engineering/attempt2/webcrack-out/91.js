module.exports = g;
var n = require("./47.js");
((g.prototype = Object.create(n.prototype)).constructor = g).className = "Root";
var i;
var r;
var o;
var s = require("./31.js");
var a = require("./21.js");
var B = require("./36.js");
var c = require("./11.js");
function g(A) {
  n.call(this, "", A);
  this.deferred = [];
  this.files = [];
  this._edition = "proto2";
  this._fullyQualifiedObjects = {};
}
function E() {}
g.fromJSON = function (A, e, t) {
  t = c.checkDepth(t);
  e ||= new g();
  if (A.options) {
    e.setOptions(A.options);
  }
  return e.addJSON(A.nested, t).resolveAll();
};
g.prototype.resolvePath = c.path.resolve;
g.prototype.fetch = c.fetch;
g.prototype.load = function A(e, t, n) {
  if (typeof t == "function") {
    n = t;
    t = undefined;
  }
  var i = this;
  if (!n) {
    return c.asPromise(A, i, e, t);
  }
  var s = n === E;
  function a(A, e) {
    if (n) {
      if (s) {
        throw A;
      }
      if (e) {
        e.resolveAll();
      }
      var t = n;
      n = null;
      t(A, e);
    }
  }
  function B(A) {
    var e = A.lastIndexOf("google/protobuf/");
    if (e > -1) {
      var t = A.substring(e);
      if (t in o) {
        return t;
      }
    }
    return null;
  }
  function g(A, e, n = 0) {
    try {
      if (n > c.recursionLimit) {
        throw Error("max depth exceeded");
      }
      if (c.isString(e) && e.charAt(0) === "{") {
        e = JSON.parse(e);
      }
      if (c.isString(e)) {
        r.filename = A;
        var o;
        var g = r(e, i, t);
        var E = 0;
        if (g.imports) {
          for (; E < g.imports.length; ++E) {
            if ((o = B(g.imports[E]) || i.resolvePath(A, g.imports[E]))) {
              Q(o, false, n + 1);
            }
          }
        }
        if (g.weakImports) {
          for (E = 0; E < g.weakImports.length; ++E) {
            if (
              (o = B(g.weakImports[E]) || i.resolvePath(A, g.weakImports[E]))
            ) {
              Q(o, true, n + 1);
            }
          }
        }
      } else {
        i.setOptions(e.options).addJSON(e.nested);
      }
    } catch (A) {
      a(A);
    }
    if (!s && !u) {
      a(null, i);
    }
  }
  function Q(A, e, t = 0) {
    A = B(A) || A;
    if (!(i.files.indexOf(A) > -1)) {
      i.files.push(A);
      if (A in o) {
        if (s) {
          g(A, o[A], t);
        } else {
          ++u;
          setTimeout(function () {
            --u;
            g(A, o[A], t);
          });
        }
      } else if (s) {
        var r;
        try {
          r = c.fs.readFileSync(A).toString("utf8");
        } catch (A) {
          if (!e) {
            a(A);
          }
          return;
        }
        g(A, r, t);
      } else {
        ++u;
        i.fetch(A, function (r, o) {
          --u;
          if (n) {
            if (r) {
              if (e) {
                if (!u) {
                  a(null, i);
                }
              } else {
                a(r);
              }
            } else {
              g(A, o, t);
            }
          }
        });
      }
    }
  }
  var u = 0;
  if (c.isString(e)) {
    e = [e];
  }
  var l;
  for (var h = 0; h < e.length; ++h) {
    if ((l = i.resolvePath("", e[h]))) {
      Q(l);
    }
  }
  if (s) {
    i.resolveAll();
    return i;
  } else {
    if (!u) {
      a(null, i);
    }
    return i;
  }
};
g.prototype.loadSync = function (A, e) {
  if (!c.isNode) {
    throw Error("not supported");
  }
  return this.load(A, e, E);
};
g.prototype.resolveAll = function () {
  if (!this._needsRecursiveResolve) {
    return this;
  }
  if (this.deferred.length) {
    throw Error(
      "unresolvable extensions: " +
        this.deferred
          .map(function (A) {
            return "'extend " + A.extend + "' in " + A.parent.fullName;
          })
          .join(", "),
    );
  }
  return n.prototype.resolveAll.call(this);
};
var Q = /^[A-Z]/;
function u(A, e) {
  var t = e.parent.lookup(e.extend);
  if (t) {
    var n = new s(e.fullName, e.id, e.type, e.rule, undefined, e.options);
    if (!t.get(n.name)) {
      n.declaringField = e;
      e.extensionField = n;
      t.add(n);
    }
    return true;
  }
  return false;
}
g.prototype._handleAdd = function (A) {
  if (A instanceof s) {
    if (A.extend !== undefined && !A.extensionField && !u(0, A)) {
      this.deferred.push(A);
    }
  } else if (A instanceof a) {
    if (Q.test(A.name)) {
      A.parent[A.name] = A.values;
    }
  } else if (!(A instanceof B)) {
    if (A instanceof i) {
      for (var e = 0; e < this.deferred.length;) {
        if (u(0, this.deferred[e])) {
          this.deferred.splice(e, 1);
        } else {
          ++e;
        }
      }
    }
    for (var t = 0; t < A.nestedArray.length; ++t) {
      this._handleAdd(A._nestedArray[t]);
    }
    if (Q.test(A.name)) {
      A.parent[A.name] = A;
    }
  }
  if (A instanceof i || A instanceof a || A instanceof s) {
    this._fullyQualifiedObjects[A.fullName] = A;
  }
};
g.prototype._handleRemove = function (A) {
  if (A instanceof s) {
    if (A.extend !== undefined) {
      if (A.extensionField) {
        A.extensionField.parent.remove(A.extensionField);
        A.extensionField = null;
      } else {
        var e = this.deferred.indexOf(A);
        if (e > -1) {
          this.deferred.splice(e, 1);
        }
      }
    }
  } else if (A instanceof a) {
    if (Q.test(A.name)) {
      delete A.parent[A.name];
    }
  } else if (A instanceof n) {
    for (var t = 0; t < A.nestedArray.length; ++t) {
      this._handleRemove(A._nestedArray[t]);
    }
    if (Q.test(A.name)) {
      delete A.parent[A.name];
    }
  }
  delete this._fullyQualifiedObjects[A.fullName];
};
g._configure = function (A, e, t) {
  i = A;
  r = e;
  o = t;
};
