var n = require("./73.js");
function i(A) {
  n.call(this, A);
  this.heuristic = function (A, e) {
    return 0;
  };
}
i.prototype = new n();
i.prototype.constructor = i;
module.exports = i;
