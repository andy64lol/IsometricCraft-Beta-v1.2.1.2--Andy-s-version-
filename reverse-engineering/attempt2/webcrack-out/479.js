var n = require("./33.js");
module.exports = function (A, e, t) {
  var i = "Failed to unzip and extract project.json, with error: ";
  return n
    .loadAsync(A)
    .then(function (A) {
      const n = e
        ? A.file(/^([^/]*\/)?sprite\.json$/)[0]
        : A.file(/^([^/]*\/)?project\.json$/)[0];
      if (n) {
        return n.async("string").then(function (e) {
          return t(null, [e, A]);
        });
      } else {
        return t(i + "missing project or sprite json");
      }
    })
    .catch(function (A) {
      return t(i + A);
    });
};
