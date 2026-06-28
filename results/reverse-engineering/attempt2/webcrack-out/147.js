var n;
function i() {
  if (n === undefined) {
    n = Boolean(window && document && document.all && !window.atob);
  }
  return n;
}
var r = (function () {
  var A = {};
  return function (e) {
    if (A[e] === undefined) {
      var t = document.querySelector(e);
      if (window.HTMLIFrameElement && t instanceof window.HTMLIFrameElement) {
        try {
          t = t.contentDocument.head;
        } catch (A) {
          t = null;
        }
      }
      A[e] = t;
    }
    return A[e];
  };
})();
var o = [];
function s(A) {
  var e = -1;
  for (var t = 0; t < o.length; t++) {
    if (o[t].identifier === A) {
      e = t;
      break;
    }
  }
  return e;
}
function a(A, e) {
  var t = {};
  var n = [];
  for (var i = 0; i < A.length; i++) {
    var r = A[i];
    var a = e.base ? r[0] + e.base : r[0];
    var B = t[a] || 0;
    var c = `${a} ${B}`;
    t[a] = B + 1;
    var g = s(c);
    var E = {
      css: r[1],
      media: r[2],
      sourceMap: r[3],
    };
    if (g !== -1) {
      o[g].references++;
      o[g].updater(E);
    } else {
      o.push({
        identifier: c,
        updater: h(E, e),
        references: 1,
      });
    }
    n.push(c);
  }
  return n;
}
function B(A) {
  var e = document.createElement("style");
  var n = A.attributes || {};
  if (n.nonce === undefined) {
    var i = require.nc;
    if (i) {
      n.nonce = i;
    }
  }
  Object.keys(n).forEach(function (A) {
    e.setAttribute(A, n[A]);
  });
  if (typeof A.insert == "function") {
    A.insert(e);
  } else {
    var o = r(A.insert || "head");
    if (!o) {
      throw new Error(
        "Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.",
      );
    }
    o.appendChild(e);
  }
  return e;
}
var c;
c = [];
function g(A, e) {
  c[A] = e;
  return c.filter(Boolean).join("\n");
}
function E(A, e, t, n) {
  var i = t ? "" : n.media ? `@media ${n.media} {${n.css}}` : n.css;
  if (A.styleSheet) {
    A.styleSheet.cssText = g(e, i);
  } else {
    var r = document.createTextNode(i);
    var o = A.childNodes;
    if (o[e]) {
      A.removeChild(o[e]);
    }
    if (o.length) {
      A.insertBefore(r, o[e]);
    } else {
      A.appendChild(r);
    }
  }
}
function Q(A, e, t) {
  var n = t.css;
  var i = t.media;
  var r = t.sourceMap;
  if (i) {
    A.setAttribute("media", i);
  } else {
    A.removeAttribute("media");
  }
  if (r && typeof btoa != "undefined") {
    n += `
/*# sourceMappingURL=data:application/json;base64,${btoa(unescape(encodeURIComponent(JSON.stringify(r))))} */`;
  }
  if (A.styleSheet) {
    A.styleSheet.cssText = n;
  } else {
    while (A.firstChild) {
      A.removeChild(A.firstChild);
    }
    A.appendChild(document.createTextNode(n));
  }
}
var u = null;
var l = 0;
function h(A, e) {
  var t;
  var n;
  var i;
  if (e.singleton) {
    var r = l++;
    t = u ||= B(e);
    n = E.bind(null, t, r, false);
    i = E.bind(null, t, r, true);
  } else {
    t = B(e);
    n = Q.bind(null, t, e);
    i = function () {
      (function (A) {
        if (A.parentNode === null) {
          return false;
        }
        A.parentNode.removeChild(A);
      })(t);
    };
  }
  n(A);
  return function (e) {
    if (e) {
      if (
        e.css === A.css &&
        e.media === A.media &&
        e.sourceMap === A.sourceMap
      ) {
        return;
      }
      n((A = e));
    } else {
      i();
    }
  };
}
module.exports = function (A, e) {
  if (!(e = e || {}).singleton && typeof e.singleton != "boolean") {
    e.singleton = i();
  }
  var t = a((A = A || []), e);
  return function (A) {
    A = A || [];
    if (Object.prototype.toString.call(A) === "[object Array]") {
      for (var n = 0; n < t.length; n++) {
        var i = s(t[n]);
        o[i].references--;
      }
      var r = a(A, e);
      for (var B = 0; B < t.length; B++) {
        var c = s(t[B]);
        if (o[c].references === 0) {
          o[c].updater();
          o.splice(c, 1);
        }
      }
      t = r;
    }
  };
};
