var n;
var i = typeof Reflect == "object" ? Reflect : null;
var r =
  i && typeof i.apply == "function"
    ? i.apply
    : function (A, e, t) {
        return Function.prototype.apply.call(A, e, t);
      };
n =
  i && typeof i.ownKeys == "function"
    ? i.ownKeys
    : Object.getOwnPropertySymbols
      ? function (A) {
          return Object.getOwnPropertyNames(A).concat(
            Object.getOwnPropertySymbols(A),
          );
        }
      : function (A) {
          return Object.getOwnPropertyNames(A);
        };
var o =
  Number.isNaN ||
  function (A) {
    return A != A;
  };
function s() {
  s.init.call(this);
}
module.exports = s;
module.exports.once = function (A, e) {
  return new Promise(function (t, n) {
    function i(t) {
      A.removeListener(e, r);
      n(t);
    }
    function r() {
      if (typeof A.removeListener == "function") {
        A.removeListener("error", i);
      }
      t([].slice.call(arguments));
    }
    w(A, e, r, {
      once: true,
    });
    if (e !== "error") {
      (function (A, e, t) {
        if (typeof A.on == "function") {
          w(A, "error", e, t);
        }
      })(A, i, {
        once: true,
      });
    }
  });
};
s.EventEmitter = s;
s.prototype._events = undefined;
s.prototype._eventsCount = 0;
s.prototype._maxListeners = undefined;
var a = 10;
function B(A) {
  if (typeof A != "function") {
    throw new TypeError(
      'The "listener" argument must be of type Function. Received type ' +
        typeof A,
    );
  }
}
function c(A) {
  if (A._maxListeners === undefined) {
    return s.defaultMaxListeners;
  } else {
    return A._maxListeners;
  }
}
function g(A, e, t, n) {
  var i;
  var r;
  var o;
  var s;
  B(t);
  if ((r = A._events) === undefined) {
    r = A._events = Object.create(null);
    A._eventsCount = 0;
  } else {
    if (r.newListener !== undefined) {
      A.emit("newListener", e, t.listener ? t.listener : t);
      r = A._events;
    }
    o = r[e];
  }
  if (o === undefined) {
    o = r[e] = t;
    ++A._eventsCount;
  } else {
    if (typeof o == "function") {
      o = r[e] = n ? [t, o] : [o, t];
    } else if (n) {
      o.unshift(t);
    } else {
      o.push(t);
    }
    if ((i = c(A)) > 0 && o.length > i && !o.warned) {
      o.warned = true;
      var a = new Error(
        "Possible EventEmitter memory leak detected. " +
          o.length +
          " " +
          String(e) +
          " listeners added. Use emitter.setMaxListeners() to increase limit",
      );
      a.name = "MaxListenersExceededWarning";
      a.emitter = A;
      a.type = e;
      a.count = o.length;
      s = a;
      if (console && console.warn) {
        console.warn(s);
      }
    }
  }
  return A;
}
function E() {
  if (!this.fired) {
    this.target.removeListener(this.type, this.wrapFn);
    this.fired = true;
    if (arguments.length === 0) {
      return this.listener.call(this.target);
    } else {
      return this.listener.apply(this.target, arguments);
    }
  }
}
function Q(A, e, t) {
  var n = {
    fired: false,
    wrapFn: undefined,
    target: A,
    type: e,
    listener: t,
  };
  var i = E.bind(n);
  i.listener = t;
  n.wrapFn = i;
  return i;
}
function u(A, e, t) {
  var n = A._events;
  if (n === undefined) {
    return [];
  }
  var i = n[e];
  if (i === undefined) {
    return [];
  } else if (typeof i == "function") {
    if (t) {
      return [i.listener || i];
    } else {
      return [i];
    }
  } else if (t) {
    return (function (A) {
      for (var e = new Array(A.length), t = 0; t < e.length; ++t) {
        e[t] = A[t].listener || A[t];
      }
      return e;
    })(i);
  } else {
    return h(i, i.length);
  }
}
function l(A) {
  var e = this._events;
  if (e !== undefined) {
    var t = e[A];
    if (typeof t == "function") {
      return 1;
    }
    if (t !== undefined) {
      return t.length;
    }
  }
  return 0;
}
function h(A, e) {
  var t = new Array(e);
  for (var n = 0; n < e; ++n) {
    t[n] = A[n];
  }
  return t;
}
function w(A, e, t, n) {
  if (typeof A.on == "function") {
    if (n.once) {
      A.once(e, t);
    } else {
      A.on(e, t);
    }
  } else {
    if (typeof A.addEventListener != "function") {
      throw new TypeError(
        'The "emitter" argument must be of type EventEmitter. Received type ' +
          typeof A,
      );
    }
    A.addEventListener(e, function i(r) {
      if (n.once) {
        A.removeEventListener(e, i);
      }
      t(r);
    });
  }
}
Object.defineProperty(s, "defaultMaxListeners", {
  enumerable: true,
  get: function () {
    return a;
  },
  set: function (A) {
    if (typeof A != "number" || A < 0 || o(A)) {
      throw new RangeError(
        'The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' +
          A +
          ".",
      );
    }
    a = A;
  },
});
s.init = function () {
  if (
    this._events === undefined ||
    this._events === Object.getPrototypeOf(this)._events
  ) {
    this._events = Object.create(null);
    this._eventsCount = 0;
  }
  this._maxListeners = this._maxListeners || undefined;
};
s.prototype.setMaxListeners = function (A) {
  if (typeof A != "number" || A < 0 || o(A)) {
    throw new RangeError(
      'The value of "n" is out of range. It must be a non-negative number. Received ' +
        A +
        ".",
    );
  }
  this._maxListeners = A;
  return this;
};
s.prototype.getMaxListeners = function () {
  return c(this);
};
s.prototype.emit = function (A) {
  var e = [];
  for (var t = 1; t < arguments.length; t++) {
    e.push(arguments[t]);
  }
  var n = A === "error";
  var i = this._events;
  if (i !== undefined) {
    n = n && i.error === undefined;
  } else if (!n) {
    return false;
  }
  if (n) {
    var o;
    if (e.length > 0) {
      o = e[0];
    }
    if (o instanceof Error) {
      throw o;
    }
    var s = new Error("Unhandled error." + (o ? " (" + o.message + ")" : ""));
    s.context = o;
    throw s;
  }
  var a = i[A];
  if (a === undefined) {
    return false;
  }
  if (typeof a == "function") {
    r(a, this, e);
  } else {
    var B = a.length;
    var c = h(a, B);
    for (t = 0; t < B; ++t) {
      r(c[t], this, e);
    }
  }
  return true;
};
s.prototype.addListener = function (A, e) {
  return g(this, A, e, false);
};
s.prototype.on = s.prototype.addListener;
s.prototype.prependListener = function (A, e) {
  return g(this, A, e, true);
};
s.prototype.once = function (A, e) {
  B(e);
  this.on(A, Q(this, A, e));
  return this;
};
s.prototype.prependOnceListener = function (A, e) {
  B(e);
  this.prependListener(A, Q(this, A, e));
  return this;
};
s.prototype.removeListener = function (A, e) {
  var t;
  var n;
  var i;
  var r;
  var o;
  B(e);
  if ((n = this._events) === undefined) {
    return this;
  }
  if ((t = n[A]) === undefined) {
    return this;
  }
  if (t === e || t.listener === e) {
    if (--this._eventsCount == 0) {
      this._events = Object.create(null);
    } else {
      delete n[A];
      if (n.removeListener) {
        this.emit("removeListener", A, t.listener || e);
      }
    }
  } else if (typeof t != "function") {
    i = -1;
    r = t.length - 1;
    for (; r >= 0; r--) {
      if (t[r] === e || t[r].listener === e) {
        o = t[r].listener;
        i = r;
        break;
      }
    }
    if (i < 0) {
      return this;
    }
    if (i === 0) {
      t.shift();
    } else {
      (function (A, e) {
        for (; e + 1 < A.length; e++) {
          A[e] = A[e + 1];
        }
        A.pop();
      })(t, i);
    }
    if (t.length === 1) {
      n[A] = t[0];
    }
    if (n.removeListener !== undefined) {
      this.emit("removeListener", A, o || e);
    }
  }
  return this;
};
s.prototype.off = s.prototype.removeListener;
s.prototype.removeAllListeners = function (A) {
  var e;
  var t;
  var n;
  if ((t = this._events) === undefined) {
    return this;
  }
  if (t.removeListener === undefined) {
    if (arguments.length === 0) {
      this._events = Object.create(null);
      this._eventsCount = 0;
    } else if (t[A] !== undefined) {
      if (--this._eventsCount == 0) {
        this._events = Object.create(null);
      } else {
        delete t[A];
      }
    }
    return this;
  }
  if (arguments.length === 0) {
    var i;
    var r = Object.keys(t);
    for (n = 0; n < r.length; ++n) {
      if ((i = r[n]) !== "removeListener") {
        this.removeAllListeners(i);
      }
    }
    this.removeAllListeners("removeListener");
    this._events = Object.create(null);
    this._eventsCount = 0;
    return this;
  }
  if (typeof (e = t[A]) == "function") {
    this.removeListener(A, e);
  } else if (e !== undefined) {
    for (n = e.length - 1; n >= 0; n--) {
      this.removeListener(A, e[n]);
    }
  }
  return this;
};
s.prototype.listeners = function (A) {
  return u(this, A, true);
};
s.prototype.rawListeners = function (A) {
  return u(this, A, false);
};
s.listenerCount = function (A, e) {
  if (typeof A.listenerCount == "function") {
    return A.listenerCount(e);
  } else {
    return l.call(A, e);
  }
};
s.prototype.listenerCount = l;
s.prototype.eventNames = function () {
  if (this._eventsCount > 0) {
    return n(this._events);
  } else {
    return [];
  }
};
