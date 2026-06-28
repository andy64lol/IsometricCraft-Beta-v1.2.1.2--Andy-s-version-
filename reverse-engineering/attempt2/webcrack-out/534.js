module.exports = r;
var n = require("./136.js");
var i = require("./535.js");
function r(A, e, t) {
  if (typeof e == "function") {
    t = e;
    e = {};
  } else {
    e ||= {};
  }
  if (t) {
    if (!e.xhr && i && i.readFile) {
      return i.readFile(A, function (n, i) {
        if (n && typeof XMLHttpRequest != "undefined") {
          return r.xhr(A, e, t);
        } else if (n) {
          return t(n);
        } else {
          return t(null, e.binary ? i : i.toString("utf8"));
        }
      });
    } else {
      return r.xhr(A, e, t);
    }
  } else {
    return n(r, this, A, e);
  }
}
r.xhr = function (A, e, t) {
  var n = new XMLHttpRequest();
  n.onreadystatechange = function () {
    if (n.readyState === 4) {
      if (n.status !== 0 && n.status !== 200) {
        return t(Error("status " + n.status));
      }
      if (e.binary) {
        var A = n.response;
        if (!A) {
          A = [];
          for (var i = 0; i < n.responseText.length; ++i) {
            A.push(n.responseText.charCodeAt(i) & 255);
          }
        }
        return t(
          null,
          typeof Uint8Array != "undefined" ? new Uint8Array(A) : A,
        );
      }
      return t(null, n.responseText);
    }
  };
  if (e.binary) {
    if ("overrideMimeType" in n) {
      n.overrideMimeType("text/plain; charset=x-user-defined");
    }
    n.responseType = "arraybuffer";
  }
  n.open("GET", A);
  n.send();
};
