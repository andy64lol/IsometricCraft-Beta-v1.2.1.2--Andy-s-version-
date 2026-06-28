function t() {
  this._events = {};
}
t.prototype = {
  on: function (A, e) {
    this._events ||= {};
    var t = this._events;
    (t[A] ||= []).push(e);
    return this;
  },
  removeListener: function (A, e) {
    var t;
    var n = this._events[A] || [];
    for (t = n.length - 1; t >= 0 && n[t]; t--) {
      if (n[t] === e || n[t].cb === e) {
        n.splice(t, 1);
      }
    }
  },
  removeAllListeners: function (A) {
    if (A) {
      this._events[A] &&= [];
    } else {
      this._events = {};
    }
  },
  listeners: function (A) {
    return (this._events && this._events[A]) || [];
  },
  emit: function (A) {
    this._events ||= {};
    var e;
    var t = Array.prototype.slice.call(arguments, 1);
    var n = this._events[A] || [];
    for (e = n.length - 1; e >= 0 && n[e]; e--) {
      n[e].apply(this, t);
    }
    return this;
  },
  when: function (A, e) {
    return this.once(A, e, true);
  },
  once: function (A, e, t) {
    if (!e) {
      return this;
    }
    function n() {
      if (!t) {
        this.removeListener(A, n);
      }
      if (e.apply(this, arguments) && t) {
        this.removeListener(A, n);
      }
    }
    n.cb = e;
    this.on(A, n);
    return this;
  },
};
t.mixin = function (A) {
  var e;
  var n = t.prototype;
  for (e in n) {
    if (n.hasOwnProperty(e)) {
      A.prototype[e] = n[e];
    }
  }
};
module.exports = t;
