function n() {}
require("./160.js").mixin(n);
n.prototype.write = function (A, e, t) {
  this.emit("item", A, e, t);
};
n.prototype.end = function () {
  this.emit("end");
  this.removeAllListeners();
};
n.prototype.pipe = function (A) {
  var e = this;
  function t() {
    A.write.apply(A, Array.prototype.slice.call(arguments));
  }
  function n() {
    if (!A._isStdio) {
      A.end();
    }
  }
  e.emit("unpipe", A);
  A.emit("pipe", e);
  e.on("item", t);
  e.on("end", n);
  e.when("unpipe", function (i) {
    var r = i === A || i === undefined;
    if (r) {
      e.removeListener("item", t);
      e.removeListener("end", n);
      A.emit("unpipe");
    }
    return r;
  });
  return A;
};
n.prototype.unpipe = function (A) {
  this.emit("unpipe", A);
  return this;
};
n.prototype.format = function (A) {
  throw new Error(
    [
      "Warning: .format() is deprecated in Minilog v2! Use .pipe() instead. For example:",
      "var Minilog = require('minilog');",
      "Minilog",
      "  .pipe(Minilog.backends.console.formatClean)",
      "  .pipe(Minilog.backends.console);",
    ].join("\n"),
  );
};
n.mixin = function (A) {
  var e;
  var t = n.prototype;
  for (e in t) {
    if (t.hasOwnProperty(e)) {
      A.prototype[e] = t[e];
    }
  }
};
module.exports = n;
