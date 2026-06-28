const n = require("./108.js");
module.exports = function (A, e) {
  var t;
  try {
    t = n.parse(
      A.replace(/(\\+)(b|u0008)/g, (A, e, t) =>
        e.length % 2 ? A.replace("\\" + t, "") : A,
      ),
    );
  } catch (A) {
    return e(A.toString());
  }
  return e(null, t);
};
