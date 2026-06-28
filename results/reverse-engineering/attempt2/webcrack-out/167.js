var n = require("./24.js");
var i = new Date().valueOf().toString(36);
function r(A) {
  this.url = A.url || "";
  this.cache = [];
  this.timer = null;
  this.interval = A.interval || 30000;
  this.enabled = true;
  this.jQuery = window.jQuery;
  this.extras = {};
}
n.mixin(r);
r.prototype.write = function (A, e, t) {
  if (!this.timer) {
    this.init();
  }
  this.cache.push([A, e].concat(t));
};
r.prototype.init = function () {
  if (this.enabled && this.jQuery) {
    var A = this;
    this.timer = setTimeout(function () {
      var e;
      var t;
      var n = [];
      var r = A.url;
      if (A.cache.length == 0) {
        return A.init();
      }
      for (e = 0; e < A.cache.length; e++) {
        try {
          JSON.stringify(A.cache[e]);
          n.push(A.cache[e]);
        } catch (A) {}
      }
      if (A.jQuery.isEmptyObject(A.extras)) {
        t = JSON.stringify({
          logs: n,
        });
        r = A.url + "?client_id=" + i;
      } else {
        t = JSON.stringify(
          A.jQuery.extend(
            {
              logs: n,
            },
            A.extras,
          ),
        );
      }
      A.jQuery
        .ajax(r, {
          type: "POST",
          cache: false,
          processData: false,
          data: t,
          contentType: "application/json",
          timeout: 10000,
        })
        .success(function (e, t, n) {
          if (e.interval) {
            A.interval = Math.max(1000, e.interval);
          }
        })
        .error(function () {
          A.interval = 30000;
        })
        .always(function () {
          A.init();
        });
      A.cache = [];
    }, this.interval);
  }
};
r.prototype.end = function () {};
r.jQueryWait = function (A) {
  if (typeof window != "undefined" && (window.jQuery || window.$)) {
    return A(window.jQuery || window.$);
  }
  if (typeof window != "undefined") {
    setTimeout(function () {
      r.jQueryWait(A);
    }, 200);
  }
};
module.exports = r;
