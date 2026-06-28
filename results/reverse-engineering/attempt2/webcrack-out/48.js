var t;
var n;
var i = (module.exports = {});
function r() {
  throw new Error("setTimeout has not been defined");
}
function o() {
  throw new Error("clearTimeout has not been defined");
}
function s(A) {
  if (t === setTimeout) {
    return setTimeout(A, 0);
  }
  if ((t === r || !t) && setTimeout) {
    t = setTimeout;
    return setTimeout(A, 0);
  }
  try {
    return t(A, 0);
  } catch (e) {
    try {
      return t.call(null, A, 0);
    } catch (e) {
      return t.call(this, A, 0);
    }
  }
}
(function () {
  try {
    t = typeof setTimeout == "function" ? setTimeout : r;
  } catch (A) {
    t = r;
  }
  try {
    n = typeof clearTimeout == "function" ? clearTimeout : o;
  } catch (A) {
    n = o;
  }
})();
var a;
var B = [];
var c = false;
var g = -1;
function E() {
  if (c && a) {
    c = false;
    if (a.length) {
      B = a.concat(B);
    } else {
      g = -1;
    }
    if (B.length) {
      Q();
    }
  }
}
function Q() {
  if (!c) {
    var A = s(E);
    c = true;
    for (var e = B.length; e;) {
      a = B;
      B = [];
      while (++g < e) {
        if (a) {
          a[g].run();
        }
      }
      g = -1;
      e = B.length;
    }
    a = null;
    c = false;
    (function (A) {
      if (n === clearTimeout) {
        return clearTimeout(A);
      }
      if ((n === o || !n) && clearTimeout) {
        n = clearTimeout;
        return clearTimeout(A);
      }
      try {
        n(A);
      } catch (e) {
        try {
          return n.call(null, A);
        } catch (e) {
          return n.call(this, A);
        }
      }
    })(A);
  }
}
function u(A, e) {
  this.fun = A;
  this.array = e;
}
function l() {}
i.nextTick = function (A) {
  var e = new Array(arguments.length - 1);
  if (arguments.length > 1) {
    for (var t = 1; t < arguments.length; t++) {
      e[t - 1] = arguments[t];
    }
  }
  B.push(new u(A, e));
  if (B.length === 1 && !c) {
    s(Q);
  }
};
u.prototype.run = function () {
  this.fun.apply(null, this.array);
};
i.title = "browser";
i.browser = true;
i.env = {};
i.argv = [];
i.version = "";
i.versions = {};
i.on = l;
i.addListener = l;
i.once = l;
i.off = l;
i.removeListener = l;
i.removeAllListeners = l;
i.emit = l;
i.prependListener = l;
i.prependOnceListener = l;
i.listeners = function (A) {
  return [];
};
i.binding = function (A) {
  throw new Error("process.binding is not supported");
};
i.cwd = function () {
  return "/";
};
i.chdir = function (A) {
  throw new Error("process.chdir is not supported");
};
i.umask = function () {
  return 0;
};
