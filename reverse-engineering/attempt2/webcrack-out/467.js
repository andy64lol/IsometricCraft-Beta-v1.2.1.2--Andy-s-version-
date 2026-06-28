module.exports = (A) => {
  const e = new TextDecoder().decode(A);
  const t = new DOMParser().parseFromString(e, "image/svg+xml");
  const n = t.documentElement;
  let i = false;
  i =
    ((A) =>
      A.getAttribute("width") === "100%" &&
      A.getAttribute("height") === "100%" &&
      (A.removeAttribute("width"), A.removeAttribute("height"), true))(n) || i;
  i =
    ((A) => {
      let e = false;
      const t = (A) => {
        if (A.tagName === "rect") {
          if (A.hasAttribute("rx") && !A.hasAttribute("ry")) {
            e = true;
            A.setAttribute("ry", A.getAttribute("rx"));
          } else if (A.hasAttribute("ry") && !A.hasAttribute("rx")) {
            e = true;
            A.setAttribute("rx", A.getAttribute("ry"));
          }
        }
        const n = A.childNodes;
        if (n) {
          for (let A = 0; A < n.length; A++) {
            t(n[A]);
          }
        }
      };
      t(A);
      return e;
    })(n) || i;
  if (i) {
    const A = new XMLSerializer().serializeToString(t);
    return new TextEncoder().encode(A);
  }
  return A;
};
