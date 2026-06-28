var e = require("./23.js").Buffer;
var n = require("./479.js");
module.exports = function (A, t, i) {
  if (typeof A == "string") {
    return i(null, [A, null]);
  }
  if (!e.isBuffer(A)) {
    try {
      A = new e(A);
    } catch (A) {
      return i("Input must be a Buffer or a string.");
    }
  }
  var r = A.slice(0, 3).join(" ");
  var o = false;
  var s = false;
  if (r.indexOf("83 99 114") === 0) {
    o = true;
  }
  if (r.indexOf("80 75") === 0) {
    s = true;
  }
  if (s || o) {
    if (o) {
      return i("Parser only supports Scratch 2.X and above");
    } else {
      n(A, t, i);
      return;
    }
  } else {
    return i(null, [A.toString("utf-8"), null]);
  }
};
