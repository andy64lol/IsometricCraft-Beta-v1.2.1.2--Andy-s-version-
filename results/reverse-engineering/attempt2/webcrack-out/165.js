var n = require("./24.js");
var i = [];
var r = new n();
r.write = function (A, e, t) {
  i.push([A, e, t]);
};
r.get = function () {
  return i;
};
r.empty = function () {
  i = [];
};
module.exports = r;
