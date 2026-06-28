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
let i = 0;
const r = [];
const o = () => {
  if (i < 100 && r.length > 0) {
    i++;
    ((A) => {
      let e;
      let n = t(A, 3);
      let r = n[0];
      let s = n[1];
      let a = n[2];
      let B = 0;
      const c = () =>
        fetch(s, a)
          .then((A) =>
            A.ok || A.status === 0
              ? A.arrayBuffer()
              : A.status === 404
                ? null
                : Promise.reject(A.status),
          )
          .then((A) => {
            i--;
            o();
            return A;
          })
          .catch((A) => {
            if (A === 403) {
              throw A;
            }
            console.warn(`Attempt to fetch ${s} failed`, A);
            e ||= A;
            if (B < 2) {
              B++;
              return new Promise((A) =>
                setTimeout(A, (B + Math.random() - 1) * 5000),
              ).then(c);
            }
            i--;
            o();
            throw e;
          });
      r(c());
    })(r.shift());
  }
};
module.exports = (A, e) =>
  new Promise((t) => {
    r.push([t, A, e]);
    o();
  });
