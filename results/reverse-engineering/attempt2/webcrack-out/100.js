const n = require("./4.js");
module.exports = function (A, e, t) {
  if (A && A.id && A.default) {
    return n(A, e, t);
  } else {
    return A;
  }
};
