const n = require("./123.js");
module.exports = (A, e) => {
  let t = new XMLSerializer().serializeToString(A);
  if (e) {
    t = n(t, e);
  }
  return t;
};
