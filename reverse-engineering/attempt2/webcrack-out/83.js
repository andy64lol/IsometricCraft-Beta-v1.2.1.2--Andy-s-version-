var e = require("./23.js").Buffer;
module.exports = function (A) {
  for (
    var t =
        typeof window != "undefined" && typeof window.atob == "function"
          ? window.atob(A)
          : e.from(A, "base64").toString("binary"),
      n = new Uint8Array(t.length),
      i = 0;
    i < t.length;
    ++i
  ) {
    n[i] = t.charCodeAt(i);
  }
  return n.buffer;
};
