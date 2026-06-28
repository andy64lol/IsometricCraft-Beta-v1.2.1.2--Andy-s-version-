var A = require("./23.js").Buffer;
var e = require("./105.js")(module);
(function (t) {
  "use strict";

  var n;
  var i =
    typeof (n = t.atob) == "function"
      ? n
      : typeof A == "function"
        ? function (e) {
            //!! Deliberately using an API that's deprecated in node.js because
            //!! this file is for browsers and we expect them to cope with it.
            //!! Discussion: github.com/node-browser-compat/atob/pull/9
            return new A(e, "base64").toString("binary");
          }
        : typeof t.base64js == "object"
          ? function (A) {
              var e = t.base64js.b64ToByteArray(A);
              return Array.prototype.map
                .call(e, function (A) {
                  return String.fromCharCode(A);
                })
                .join("");
            }
          : function () {
              throw new Error(
                "You're probably in an old browser or an iOS webworker. It might help to include beatgammit's base64-js.",
              );
            };
  t.atob = i;
  if (e && e.exports) {
    e.exports = i;
  }
})(window);
