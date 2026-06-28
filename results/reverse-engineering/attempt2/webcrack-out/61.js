var n = require("./159.js");
var i = n.enable;
var r = n.disable;
var o = typeof navigator != "undefined" && /chrome/i.test(navigator.userAgent);
var s = require("./162.js");
n.defaultBackend = o ? s.minilog : s;
if (typeof window != "undefined") {
  try {
    n.enable(JSON.parse(window.localStorage.minilogSettings));
  } catch (A) {}
  if (window.location && window.location.search) {
    var a = RegExp("[?&]minilog=([^&]*)").exec(window.location.search);
    if (a) {
      n.enable(decodeURIComponent(a[1]));
    }
  }
}
n.enable = function () {
  i.call(n, true);
  try {
    window.localStorage.minilogSettings = JSON.stringify(true);
  } catch (A) {}
  return this;
};
n.disable = function () {
  r.call(n);
  try {
    delete window.localStorage.minilogSettings;
  } catch (A) {}
  return this;
};
(module.exports = n).backends = {
  array: require("./165.js"),
  browser: n.defaultBackend,
  localStorage: require("./166.js"),
  jQuery: require("./167.js"),
};
