const n = require("./77.js");
const i = require("./78.js");
const r = require("./120.js");
const o = require("./121.js");
const s = require("./444.js");
const a = require("./448.js");
const B = (A, e) => {
  const t = [];
  const n = (A) => {
    if ((A.localName === e || e === undefined) && !!A.getAttribute) {
      t.push(A);
    }
    for (let e = 0; e < A.childNodes.length; e++) {
      n(A.childNodes[e]);
    }
  };
  n(A);
  return t;
};
const c = (A) => {
  const e = a();
  const t = document.createElement("span");
  const i = A.outerHTML;
  const r = n.sanitize(i, {
    USE_PROFILES: {
      svg: true,
    },
    FORBID_TAGS: ["a", "audio", "canvas", "video"],
    ADD_DATA_URI_TAGS: ["image"],
  });
  let o;
  let s;
  try {
    t.innerHTML = r;
    e.appendChild(t);
    o = t.children[0].getBBox();
  } finally {
    e.removeChild(t);
  }
  s =
    o.width === 0 || o.height === 0
      ? 0
      : ((A) => {
          let e = 0;
          const t = (A) => {
            if (A.getAttribute) {
              if (A.getAttribute("stroke")) {
                e = Math.max(e, 1);
              }
              if (A.getAttribute("stroke-width")) {
                e = Math.max(e, Number(A.getAttribute("stroke-width")) || 0);
              }
            }
            for (let e = 0; e < A.childNodes.length; e++) {
              t(A.childNodes[e]);
            }
          };
          t(A);
          return e;
        })(A) / 2;
  const B = o.width + s * 2;
  const c = o.height + s * 2;
  const g = o.x - s;
  const E = o.y - s;
  A.setAttribute("width", B);
  A.setAttribute("height", c);
  A.setAttribute("viewBox", `${g} ${E} ${B} ${c}`);
};
const g = (A, e) => {
  if (e) {
    ((A) => {
      const e = B(A, "linearGradient");
      for (const A of e) {
        if (!A.getAttribute("x2")) {
          A.setAttribute("x2", "0");
        }
      }
    })(A);
  }
  s(A, window);
  ((A) => {
    const e = B(A, "image");
    const t = "image-rendering: optimizespeed; image-rendering: pixelated;";
    for (const A of e) {
      if (A.getAttribute("style")) {
        A.setAttribute("style", `${t} ${A.getAttribute("style")}`);
      } else {
        A.setAttribute("style", t);
      }
    }
  })(A);
  if (e) {
    ((A) => {
      const e = [];
      const t = (A) => {
        if (A.localName === "text") {
          e.push(A);
        }
        for (let e = 0; e < A.childNodes.length; e++) {
          t(A.childNodes[e]);
        }
      };
      t(A);
      r(A);
      for (const t of e) {
        t.removeAttribute("x");
        t.removeAttribute("y");
        t.setAttribute("alignment-baseline", "text-before-edge");
        t.setAttribute("xml:space", "preserve");
        if (!t.getAttribute("font-size")) {
          t.setAttribute("font-size", "18");
        }
        let e = t.textContent;
        const n = parseFloat(t.getAttribute("font-size"));
        const r = 2;
        let o = 0;
        let s = 1.2;
        if (t.getAttribute("font-family") === "Handwriting") {
          s = 2;
          o = (n * -11) / 22;
        } else if (t.getAttribute("font-family") === "Scratch") {
          s = 0.89;
          o = (n * -3) / 22;
        } else if (t.getAttribute("font-family") === "Curly") {
          s = 1.38;
          o = (n * -6) / 22;
        } else if (t.getAttribute("font-family") === "Marker") {
          s = 1.45;
          o = (n * -6) / 22;
        } else if (t.getAttribute("font-family") === "Sans Serif") {
          s = 1.13;
          o = (n * -3) / 22;
        } else if (t.getAttribute("font-family") === "Serif") {
          s = 1.25;
          o = (n * -4) / 22;
        }
        if (t.transform.baseVal.numberOfItems === 0) {
          const e = A.createSVGTransform();
          t.transform.baseVal.appendItem(e);
        }
        const a = t.transform.baseVal.getItem(0).matrix;
        a.e += a.a * r + a.c * o;
        a.f += a.b * r + a.d * o;
        if (e && t.childElementCount === 0) {
          t.textContent = "";
          const A = e.split("\n");
          e = "";
          for (const e of A) {
            const A = i.create("tspan");
            A.setAttribute("x", "0");
            A.setAttribute("style", "white-space: pre");
            A.setAttribute("dy", `${s}em`);
            A.textContent = e || " ";
            t.appendChild(A);
          }
        }
      }
    })(A);
    c(A);
    ((A) => {
      const e = B(A);
      for (const A of e) {
        if (!A.style) {
          continue;
        }
        const e = A.style.stroke || A.getAttribute("stroke");
        if (e && e.match(/^url\(#.*\)$/)) {
          A.style["stroke-linejoin"] = "round";
          A.style["stroke-linecap"] = "round";
        }
      }
    })(A);
  } else if (A.getAttribute("viewBox")) {
    if (!A.getAttribute("width") || !A.getAttribute("height")) {
      A.setAttribute("width", A.viewBox.baseVal.width);
      A.setAttribute("height", A.viewBox.baseVal.height);
    }
  } else {
    c(A);
  }
};
module.exports = (A, e) => {
  const t = new DOMParser();
  A = o(A);
  const n = t.parseFromString(A, "text/xml");
  if (n.childNodes.length < 1 || n.documentElement.localName !== "svg") {
    throw new Error("Document does not appear to be SVG.");
  }
  const i = n.documentElement;
  g(i, e);
  return i;
};
