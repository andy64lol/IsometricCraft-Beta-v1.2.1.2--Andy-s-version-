function t(A, e) {
  return (
    (function (A) {
      if (Array.isArray(A)) {
        return A;
      }
    })(A) ||
    (function (A, e) {
      var t =
        A == null
          ? null
          : (typeof Symbol != "undefined" && A[Symbol.iterator]) ||
            A["@@iterator"];
      if (t != null) {
        var n;
        var i;
        var r;
        var o;
        var s = [];
        var a = true;
        var B = false;
        try {
          r = (t = t.call(A)).next;
          if (e === 0) {
            if (Object(t) !== t) {
              return;
            }
            a = false;
          } else {
            for (
              ;
              !(a = (n = r.call(t)).done) && (s.push(n.value), s.length !== e);
              a = true
            );
          }
        } catch (A) {
          B = true;
          i = A;
        } finally {
          try {
            if (!a && t.return != null && ((o = t.return()), Object(o) !== o)) {
              return;
            }
          } finally {
            if (B) {
              throw i;
            }
          }
        }
        return s;
      }
    })(A, e) ||
    (function (A, e) {
      if (A) {
        if (typeof A == "string") {
          return n(A, e);
        }
        var t = {}.toString.call(A).slice(8, -1);
        if (t === "Object" && A.constructor) {
          t = A.constructor.name;
        }
        if (t === "Map" || t === "Set") {
          return Array.from(A);
        } else if (
          t === "Arguments" ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ) {
          return n(A, e);
        } else {
          return undefined;
        }
      }
    })(A, e) ||
    (function () {
      throw new TypeError(
        "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
      );
    })()
  );
}
function n(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
module.exports = class {
  constructor(A, e) {
    this.callback = A;
    this.maxConcurrent = e;
    this._current = 0;
    this._queue = [];
  }
  do() {
    for (var A = arguments.length, e = new Array(A), t = 0; t < A; t++) {
      e[t] = arguments[t];
    }
    return new Promise((A, t) => {
      this._queue.push([A, t, e]);
      this._startNext();
    });
  }
  _startNext() {
    if (this._current >= this.maxConcurrent || this._queue.length === 0) {
      return;
    }
    this._current++;
    const A = t(this._queue.shift(), 3);
    const e = A[0];
    const n = A[1];
    const i = A[2];
    this.callback
      .apply(null, i)
      .then((A) => {
        e(A);
        this._current--;
        this._startNext();
      })
      .catch((A) => {
        n(A);
        this._current--;
        this._startNext();
      });
  }
};
