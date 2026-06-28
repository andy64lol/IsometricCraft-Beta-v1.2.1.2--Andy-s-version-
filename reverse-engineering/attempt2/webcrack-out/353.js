var A = require("./105.js")(module);
(function () {
  var e;
  var t;
  var n;
  var i;
  var r;
  var o;
  var s;
  var a;
  var B;
  var c;
  var g;
  var E;
  var Q;
  var u;
  var l;
  n = Math.floor;
  c = Math.min;
  t = function (A, e) {
    if (A < e) {
      return -1;
    } else if (A > e) {
      return 1;
    } else {
      return 0;
    }
  };
  B = function (A, e, i, r, o) {
    var s;
    if (i == null) {
      i = 0;
    }
    if (o == null) {
      o = t;
    }
    if (i < 0) {
      throw new Error("lo must be non-negative");
    }
    for (r == null && (r = A.length); i < r;) {
      if (o(e, A[(s = n((i + r) / 2))]) < 0) {
        r = s;
      } else {
        i = s + 1;
      }
    }
    [].splice.apply(A, [i, i - i].concat(e));
    return e;
  };
  o = function (A, e, n) {
    if (n == null) {
      n = t;
    }
    A.push(e);
    return u(A, 0, A.length - 1, n);
  };
  r = function (A, e) {
    var n;
    var i;
    if (e == null) {
      e = t;
    }
    n = A.pop();
    if (A.length) {
      i = A[0];
      A[0] = n;
      l(A, 0, e);
    } else {
      i = n;
    }
    return i;
  };
  a = function (A, e, n) {
    var i;
    if (n == null) {
      n = t;
    }
    i = A[0];
    A[0] = e;
    l(A, 0, n);
    return i;
  };
  s = function (A, e, n) {
    var i;
    if (n == null) {
      n = t;
    }
    if (A.length && n(A[0], e) < 0) {
      e = (i = [A[0], e])[0];
      A[0] = i[1];
      l(A, 0, n);
    }
    return e;
  };
  i = function (A, e) {
    var i;
    var r;
    var o;
    var s;
    var a;
    var B;
    if (e == null) {
      e = t;
    }
    a = [];
    r = 0;
    o = (s = function () {
      B = [];
      for (
        var e = 0, t = n(A.length / 2);
        t >= 0 ? e < t : e > t;
        t >= 0 ? e++ : e--
      ) {
        B.push(e);
      }
      return B;
    }
      .apply(this)
      .reverse()).length;
    for (; r < o; r++) {
      i = s[r];
      a.push(l(A, i, e));
    }
    return a;
  };
  Q = function (A, e, n) {
    var i;
    if (n == null) {
      n = t;
    }
    if ((i = A.indexOf(e)) !== -1) {
      u(A, 0, i, n);
      return l(A, i, n);
    }
  };
  g = function (A, e, n) {
    var r;
    var o;
    var a;
    var B;
    var c;
    if (n == null) {
      n = t;
    }
    if (!(o = A.slice(0, e)).length) {
      return o;
    }
    i(o, n);
    a = 0;
    B = (c = A.slice(e)).length;
    for (; a < B; a++) {
      r = c[a];
      s(o, r, n);
    }
    return o.sort(n).reverse();
  };
  E = function (A, e, n) {
    var o;
    var s;
    var a;
    var g;
    var E;
    var Q;
    var u;
    var l;
    var h;
    if (n == null) {
      n = t;
    }
    if (e * 10 <= A.length) {
      if (!(a = A.slice(0, e).sort(n)).length) {
        return a;
      }
      s = a[a.length - 1];
      g = 0;
      Q = (u = A.slice(e)).length;
      for (; g < Q; g++) {
        if (n((o = u[g]), s) < 0) {
          B(a, o, 0, null, n);
          a.pop();
          s = a[a.length - 1];
        }
      }
      return a;
    }
    i(A, n);
    h = [];
    E = 0;
    l = c(e, A.length);
    for (; l >= 0 ? E < l : E > l; l >= 0 ? ++E : --E) {
      h.push(r(A, n));
    }
    return h;
  };
  u = function (A, e, n, i) {
    var r;
    var o;
    var s;
    if (i == null) {
      i = t;
    }
    r = A[n];
    while (n > e && i(r, (o = A[(s = (n - 1) >> 1)])) < 0) {
      A[n] = o;
      n = s;
    }
    return (A[n] = r);
  };
  l = function (A, e, n) {
    var i;
    var r;
    var o;
    var s;
    var a;
    if (n == null) {
      n = t;
    }
    r = A.length;
    a = e;
    o = A[e];
    i = e * 2 + 1;
    while (i < r) {
      if ((s = i + 1) < r && !(n(A[i], A[s]) < 0)) {
        i = s;
      }
      A[e] = A[i];
      i = (e = i) * 2 + 1;
    }
    A[e] = o;
    return u(A, a, e, n);
  };
  e = (function () {
    function A(A) {
      this.cmp = A ?? t;
      this.nodes = [];
    }
    A.push = o;
    A.pop = r;
    A.replace = a;
    A.pushpop = s;
    A.heapify = i;
    A.updateItem = Q;
    A.nlargest = g;
    A.nsmallest = E;
    A.prototype.push = function (A) {
      return o(this.nodes, A, this.cmp);
    };
    A.prototype.pop = function () {
      return r(this.nodes, this.cmp);
    };
    A.prototype.peek = function () {
      return this.nodes[0];
    };
    A.prototype.contains = function (A) {
      return this.nodes.indexOf(A) !== -1;
    };
    A.prototype.replace = function (A) {
      return a(this.nodes, A, this.cmp);
    };
    A.prototype.pushpop = function (A) {
      return s(this.nodes, A, this.cmp);
    };
    A.prototype.heapify = function () {
      return i(this.nodes, this.cmp);
    };
    A.prototype.updateItem = function (A) {
      return Q(this.nodes, A, this.cmp);
    };
    A.prototype.clear = function () {
      return (this.nodes = []);
    };
    A.prototype.empty = function () {
      return this.nodes.length === 0;
    };
    A.prototype.size = function () {
      return this.nodes.length;
    };
    A.prototype.clone = function () {
      var e;
      (e = new A()).nodes = this.nodes.slice(0);
      return e;
    };
    A.prototype.toArray = function () {
      return this.nodes.slice(0);
    };
    A.prototype.insert = A.prototype.push;
    A.prototype.top = A.prototype.peek;
    A.prototype.front = A.prototype.peek;
    A.prototype.has = A.prototype.contains;
    A.prototype.copy = A.prototype.clone;
    return A;
  })();
  if (A !== null ? A.exports : undefined) {
    A.exports = e;
  } else {
    window.Heap = e;
  }
}).call(this);
