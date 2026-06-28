var n = require("./24.js");
var i = require("./99.js");
var r = {
  debug: ["cyan"],
  info: ["purple"],
  warn: ["yellow", true],
  error: ["red", true],
};
var o = new n();
o.write = function (A, e, t) {
  console.log;
  if (console[e] && console[e].apply) {
    console[e].apply(
      console,
      ["%c" + A + " %c" + e, i("gray"), i.apply(i, r[e])].concat(t),
    );
  }
};
o.pipe = function () {};
module.exports = o;
