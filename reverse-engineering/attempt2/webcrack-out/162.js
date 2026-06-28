var n = require("./24.js");
var i = /\n+$/;
var r = new n();
r.write = function (A, e, t) {
  var n = t.length - 1;
  if (typeof console != "undefined" && console.log) {
    if (console.log.apply) {
      return console.log.apply(console, [A, e].concat(t));
    }
    if (JSON && JSON.stringify) {
      if (t[n] && typeof t[n] == "string") {
        t[n] = t[n].replace(i, "");
      }
      try {
        for (n = 0; n < t.length; n++) {
          t[n] = JSON.stringify(t[n]);
        }
      } catch (A) {}
      console.log(t.join(" "));
    }
  }
};
r.formatters = ["color", "minilog"];
r.color = require("./163.js");
r.minilog = require("./164.js");
module.exports = r;
