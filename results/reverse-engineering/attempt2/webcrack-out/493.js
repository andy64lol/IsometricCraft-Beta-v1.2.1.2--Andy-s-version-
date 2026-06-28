function t(A, e) {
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
          return n(A, e);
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
          return n(A, e);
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
function n(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
module.exports = {
  rgbToHsv: (A, e) => {
    let n = t(A, 3);
    let i = n[0];
    let r = n[1];
    let o = n[2];
    let s = 0;
    i /= 255;
    r /= 255;
    o /= 255;
    let a = 0;
    if (r < o) {
      a = r;
      r = o;
      o = a;
      s = -1;
    }
    if (i < r) {
      a = i;
      i = r;
      r = a;
      s = -2 / 6 - s;
    }
    const B = i - Math.min(r, o);
    const c = Math.abs(s + (r - o) / (B * 6 + Number.EPSILON));
    const g = B / (i + Number.EPSILON);
    const E = i;
    e[0] = c;
    e[1] = g;
    e[2] = E;
    return e;
  },
  hsvToRgb: (A, e) => {
    let n = t(A, 3);
    let i = n[0];
    let r = n[1];
    let o = n[2];
    if (r === 0) {
      e[0] = e[1] = e[2] = o * 255 + 0.5;
      return e;
    }
    i %= 1;
    const s = (i * 6) | 0;
    const a = i * 6 - s;
    const B = o * (1 - r);
    const c = o * (1 - r * a);
    const g = o * (1 - r * (1 - a));
    let E = 0;
    let Q = 0;
    let u = 0;
    switch (s) {
      case 0:
        E = o;
        Q = g;
        u = B;
        break;
      case 1:
        E = c;
        Q = o;
        u = B;
        break;
      case 2:
        E = B;
        Q = o;
        u = g;
        break;
      case 3:
        E = B;
        Q = c;
        u = o;
        break;
      case 4:
        E = g;
        Q = B;
        u = o;
        break;
      case 5:
        E = o;
        Q = B;
        u = c;
    }
    e[0] = E * 255 + 0.5;
    e[1] = Q * 255 + 0.5;
    e[2] = u * 255 + 0.5;
    return e;
  },
};
