function t(A, e) {
  var t = Object.keys(A);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(A);
    if (e) {
      n = n.filter(function (e) {
        return Object.getOwnPropertyDescriptor(A, e).enumerable;
      });
    }
    t.push.apply(t, n);
  }
  return t;
}
function n(A) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] ?? {};
    if (e % 2) {
      t(Object(n), true).forEach(function (e) {
        i(A, e, n[e]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(A, Object.getOwnPropertyDescriptors(n));
    } else {
      t(Object(n)).forEach(function (e) {
        Object.defineProperty(A, e, Object.getOwnPropertyDescriptor(n, e));
      });
    }
  }
  return A;
}
function i(A, e, t) {
  if (
    (e = (function (A) {
      var e = (function (A, e) {
        if (typeof A != "object" || !A) {
          return A;
        }
        var t = A[Symbol.toPrimitive];
        if (t !== undefined) {
          var n = t.call(A, e || "default");
          if (typeof n != "object") {
            return n;
          }
          throw new TypeError("@@toPrimitive must return a primitive value.");
        }
        return (e === "string" ? String : Number)(A);
      })(A, "string");
      if (typeof e == "symbol") {
        return e;
      } else {
        return e + "";
      }
    })(e)) in A
  ) {
    Object.defineProperty(A, e, {
      value: t,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  } else {
    A[e] = t;
  }
  return A;
}
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.modals = {};
    this._updateId = 0;
  }
  updateModalComponents() {
    this._updateId++;
    if (this._updateId > 1000000) {
      this._updateId = 0;
    }
  }
  createModal(A, e) {
    this.modals[A] = n(
      n({}, e),
      {},
      {
        id: A,
      },
    );
    this.updateModalComponents();
  }
  deleteModal(A) {
    if (A in this.modals) {
      delete this.modals[A];
    }
    this.updateModalComponents();
  }
};
