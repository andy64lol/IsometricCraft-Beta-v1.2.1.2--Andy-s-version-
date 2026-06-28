var n = require("./24.js");
var i = false;
var r = new n();
r.write = function (A, e, t) {
  if (
    typeof window != "undefined" &&
    typeof JSON != "undefined" &&
    JSON.stringify &&
    JSON.parse
  ) {
    try {
      i ||= window.localStorage.minilog
        ? JSON.parse(window.localStorage.minilog)
        : [];
      i.push([new Date().toString(), A, e, t]);
      window.localStorage.minilog = JSON.stringify(i);
    } catch (A) {}
  }
};
module.exports = r;
