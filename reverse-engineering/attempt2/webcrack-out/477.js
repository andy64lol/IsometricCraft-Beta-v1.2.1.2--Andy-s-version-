const n = (A) =>
  function () {
    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) {
      t[n] = arguments[n];
    }
    return new Promise((e, n) => {
      A(...t, (A, t) => {
        if (A) {
          n(typeof A == "string" ? new Error(A) : A);
        } else {
          e(t);
        }
      });
    });
  };
var i = n(require("./478.js"));
var r = n(require("./480.js"));
var o = n(require("./481.js"));
module.exports = function (A, e, t) {
  i(A, e)
    .then(function (A) {
      return r(A[0])
        .then(o.bind(null, e))
        .then(function (e) {
          return [e, A[1]];
        });
    })
    .then(t.bind(null, null), t);
};
