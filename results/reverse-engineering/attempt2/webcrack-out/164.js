var n = require("./24.js");
var i = require("./99.js");
var r = {
  debug: ["gray"],
  info: ["purple"],
  warn: ["yellow", true],
  error: ["red", true],
};
var o = new n();
o.write = function (A, e, t) {
  var n = console.log;
  if (e != "debug" && console[e]) {
    n = console[e];
  }
  var o = 0;
  if (e != "info") {
    for (; o < t.length && typeof t[o] == "string"; o++);
    n.apply(
      console,
      ["%c" + A + " " + t.slice(0, o).join(" "), i.apply(i, r[e])].concat(
        t.slice(o),
      ),
    );
  } else {
    n.apply(console, ["%c" + A, i.apply(i, r[e])].concat(t));
  }
};
o.pipe = function () {};
module.exports = o;
