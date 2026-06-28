var n = require("./24.js");
var i = require("./161.js");
var r = new n();
var o = Array.prototype.slice;
(exports = module.exports =
  function (A) {
    function t() {
      r.write(A, undefined, o.call(arguments));
      return t;
    }
    t.debug = function () {
      r.write(A, "debug", o.call(arguments));
      return t;
    };
    t.info = function () {
      r.write(A, "info", o.call(arguments));
      return t;
    };
    t.warn = function () {
      r.write(A, "warn", o.call(arguments));
      return t;
    };
    t.error = function () {
      r.write(A, "error", o.call(arguments));
      return t;
    };
    t.log = t.debug;
    t.suggest = exports.suggest;
    t.format = r.format;
    return t;
  }).defaultBackend = exports.defaultFormatter = null;
exports.pipe = function (A) {
  return r.pipe(A);
};
exports.end =
  exports.unpipe =
  exports.disable =
    function (A) {
      return r.unpipe(A);
    };
exports.Transform = n;
exports.Filter = i;
exports.suggest = new i();
exports.enable = function () {
  if (exports.defaultFormatter) {
    return r
      .pipe(exports.suggest)
      .pipe(exports.defaultFormatter)
      .pipe(exports.defaultBackend);
  } else {
    return r.pipe(exports.suggest).pipe(exports.defaultBackend);
  }
};
