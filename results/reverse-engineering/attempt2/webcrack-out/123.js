function n(A, e) {
  return (
    (function (A) {
      if (Array.isArray(A)) {
        return A;
      }
    })(A) ||
    (function (A, e) {
      var t =
        A == null
          ? null
          : (typeof Symbol != "undefined" && A[Symbol.iterator]) ||
            A["@@iterator"];
      if (t != null) {
        var n;
        var i;
        var r;
        var o;
        var s = [];
        var a = true;
        var B = false;
        try {
          r = (t = t.call(A)).next;
          if (e === 0) {
            if (Object(t) !== t) {
              return;
            }
            a = false;
          } else {
            for (
              ;
              !(a = (n = r.call(t)).done) && (s.push(n.value), s.length !== e);
              a = true
            );
          }
        } catch (A) {
          B = true;
          i = A;
        } finally {
          try {
            if (!a && t.return != null && ((o = t.return()), Object(o) !== o)) {
              return;
            }
          } finally {
            if (B) {
              throw i;
            }
          }
        }
        return s;
      }
    })(A, e) ||
    (function (A, e) {
      if (A) {
        if (typeof A == "string") {
          return i(A, e);
        }
        var t = {}.toString.call(A).slice(8, -1);
        if (t === "Object" && A.constructor) {
          t = A.constructor.name;
        }
        if (t === "Map" || t === "Set") {
          return Array.from(A);
        } else if (
          t === "Arguments" ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ) {
          return i(A, e);
        } else {
          return undefined;
        }
      }
    })(A, e) ||
    (function () {
      throw new TypeError(
        "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
      );
    })()
  );
}
function i(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
const r = require("./449.js");
const o = (A) =>
  A.replace(/[<>&'"]/g, (A) => {
    switch (A) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      case '"':
        return "&quot;";
    }
  });
module.exports = function (A, e = {}) {
  if (typeof A != "string") {
    throw new Error("SVG to be inlined is not a string");
  }
  const t = {};
  if (e && typeof e == "object") {
    for (const A of Object.entries(e)) {
      var i = n(A, 2);
      const e = i[0];
      const r = i[1];
      t[o(e)] = r;
    }
  }
  try {
    Object.assign(t, r());
  } catch (A) {}
  const s = new Set();
  const a = /font-family="([^"]*)"/g;
  let B = a.exec(A);
  while (B) {
    s.add(B[1]);
    B = a.exec(A);
  }
  if (s.size > 0) {
    let e = "<defs><style>";
    for (const A of s) {
      if (Object.prototype.hasOwnProperty.call(t, A)) {
        e += `${t[A]}`;
      }
    }
    e += "</style></defs>";
    return (A = A.replace(/<svg[^>]*>/, `\$&${e}`));
  }
  return A;
};
