var e = require("./23.js").Buffer;
(function () {
  "use strict";

  module.exports = function (A) {
    return (A instanceof e ? A : e.from(A.toString(), "binary")).toString(
      "base64",
    );
  };
})();
