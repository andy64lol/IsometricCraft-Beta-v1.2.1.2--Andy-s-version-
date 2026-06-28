var n = require("./74.js");
function i(A) {
  n.call(this, A);
  var e = this.heuristic;
  this.heuristic = function (A, t) {
    return e(A, t) * 1000000;
  };
}
i.prototype = new n();
i.prototype.constructor = i;
module.exports = i;
