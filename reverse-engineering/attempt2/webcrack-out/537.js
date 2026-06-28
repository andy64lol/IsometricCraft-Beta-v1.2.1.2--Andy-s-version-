var n = exports;
var i = (n.isAbsolute = function (A) {
  return /^(?:\/|\w+:)/.test(A);
});
var r = (n.normalize = function (A) {
  var e = (A = A.replace(/\\/g, "/").replace(/\/{2,}/g, "/")).split("/");
  var t = i(A);
  var n = "";
  if (t) {
    n = e.shift() + "/";
  }
  for (var r = 0; r < e.length;) {
    if (e[r] === "..") {
      if (r > 0 && e[r - 1] !== "..") {
        e.splice(--r, 2);
      } else if (t) {
        e.splice(r, 1);
      } else {
        ++r;
      }
    } else if (e[r] === ".") {
      e.splice(r, 1);
    } else {
      ++r;
    }
  }
  return n + e.join("/");
});
n.resolve = function (A, e, t) {
  if (!t) {
    e = r(e);
  }
  if (i(e)) {
    return e;
  } else {
    if (!t) {
      A = r(A);
    }
    if ((A = A.replace(/(?:\/|^)[^/]+$/, "")).length) {
      return r(A + "/" + e);
    } else {
      return e;
    }
  }
};
