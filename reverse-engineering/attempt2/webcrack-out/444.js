const n = require("./445.js");
const i = require("./78.js");
const r = require("./446.js");
const o = function (A) {
  return Math.round(A * 10000) / 10000;
};
const s = function (A) {
  let e = n.identity();
  const t =
    A.attributes && A.attributes.transform && A.attributes.transform.value;
  if (!t) {
    return e;
  }
  const i = t.split(/\)\s*/g);
  for (const A of i) {
    if (!A) {
      break;
    }
    const t = A.split(/\(\s*/);
    const i = t[0].trim();
    const o = t[1].split(/[\s,]+/g);
    for (let A = 0; A < o.length; A++) {
      o[A] = parseFloat(o[A]);
    }
    switch (i) {
      case "matrix":
        e = n.compose(e, {
          a: o[0],
          b: o[1],
          c: o[2],
          d: o[3],
          e: o[4],
          f: o[5],
        });
        break;
      case "rotate":
        e = n.compose(e, n.rotateDEG(o[0], o[1] || 0, o[2] || 0));
        break;
      case "translate":
        e = n.compose(e, n.translate(o[0], o[1] || 0));
        break;
      case "scale":
        e = n.compose(e, n.scale(o[0], o[1] || o[0]));
        break;
      case "skewX":
        e = n.compose(e, n.skewDEG(o[0], 0));
        break;
      case "skewY":
        e = n.compose(e, n.skewDEG(0, o[0]));
        break;
      default:
        r.error(`Couldn't parse: ${i}`);
    }
  }
  return e;
};
const a = function (A) {
  const e = A.a;
  const t = A.b;
  const n = A.c;
  const i = A.d;
  const r = e * i - t * n;
  if (e !== 0 || t !== 0) {
    const A = Math.sqrt(e * e + t * t);
    return {
      x: A,
      y: r / A,
    };
  }
  if (n !== 0 || i !== 0) {
    const A = Math.sqrt(n * n + i * i);
    return {
      x: r / A,
      y: A,
    };
  }
  return {
    x: 0,
    y: 0,
  };
};
const B = function (A, e, t, n) {
  t = (-t * Math.PI) / 180;
  const i = n.a;
  const r = -n.c;
  const o = -n.b;
  const s = n.d;
  const a = i * s - r * o;
  if (a === 0) {
    return null;
  }
  const B = Math.sin(t);
  const c = Math.cos(t);
  const g = Math.sin(t * 2);
  const E = (c * c) / A / A + (B * B) / e / e;
  const Q = g / A / A - g / e / e;
  const u = (B * B) / A / A + (c * c) / e / e;
  const l = E * s * s - Q * s * o + u * o * o;
  const h = E * -2 * r * s + Q * i * s + Q * r * o - u * 2 * i * o;
  const w = E * r * r - Q * i * r + u * i * i;
  const C =
    Math.sqrt(2) *
    Math.sqrt(
      (l + w - Math.sqrt(l * l + h * h - l * 2 * w + w * w)) /
        (-h * h + l * 4 * w),
    );
  const I = 1 / Math.sqrt(l + w - 1 / C / C);
  let M = (l - 1 / C / C) / (1 / I / I - 1 / C / C);
  if (M < 0 && Math.abs(M) < 1e-8) {
    M = 0;
  }
  M = Math.sqrt(M);
  if (Math.abs(1 - M) < 1e-8) {
    M = 1;
  }
  let d = Math.asin(M);
  M = h / (1 / C / C - 1 / I / I);
  const p = -d;
  if (Math.abs(Math.sin(p * 2) - M) < Math.abs(Math.sin(d * 2) - M)) {
    d = p;
  }
  return {
    radiusX: C * a,
    radiusY: I * a,
    rotation: (-d * 180) / Math.PI,
  };
};
const c = [
  "circle",
  "ellipse",
  "image",
  "line",
  "path",
  "polygon",
  "polyline",
  "rect",
  "text",
  "use",
];
const g = [
  "a",
  "defs",
  "g",
  "marker",
  "glyph",
  "missing-glyph",
  "pattern",
  "svg",
  "switch",
  "symbol",
];
const E = function (A, e) {
  return Math.sqrt((A * A + e * e) / 2);
};
const Q = function (A, e, t, r) {
  const s = function (A, e, n, r, o, s) {
    let a;
    let B = i.get(A, e);
    if (B === null) {
      if (s) {
        a = s;
        if (/%\s*$/.test(a)) {
          B = s;
          a = parseFloat(B);
        }
      } else {
        a = r ? null : n ? "" : 0;
      }
    } else {
      a = n ? B : parseFloat(B);
    }
    if (/%\s*$/.test(B)) {
      return (a / 100) * (o ? 1 : t[/x|^width/.test(e) ? "width" : "height"]);
    }
    return a;
  };
  const B = function (A, e, t, n, i, r, o) {
    e = s(A, e || "x", false, n, i, r);
    t = s(A, t || "y", false, n, i, o);
    if (!n || (e !== null && t !== null)) {
      return {
        x: e,
        y: t,
      };
    } else {
      return null;
    }
  };
  let c = e.getElementsByTagName("defs");
  if (c.length === 0) {
    c = i.create("defs");
    e.appendChild(c);
  } else {
    c = c[0];
  }
  const g = e.getElementById(A);
  if (!g) {
    return;
  }
  const Q = g.tagName.toLowerCase() === "radialgradient";
  const u = e.getElementById(A).cloneNode(true);
  let l = n.toString(r);
  l = l.substring(8, l.length - 1);
  const h = `${A}-${l}`;
  u.setAttribute("id", h);
  if (e.getElementById(h)) {
    return `url(#${h})`;
  }
  const w = s(u, "gradientUnits", true) !== "userSpaceOnUse";
  let C;
  let I;
  let M;
  let d;
  if (Q) {
    C = B(u, "cx", "cy", false, w, "50%", "50%");
    M = s(u, "r", false, false, w, "50%");
    d = B(u, "fx", "fy", true, w);
  } else {
    C = B(u, "x1", "y1", false, w);
    I = B(u, "x2", "y2", false, w, "1");
    if (C.x === I.x && C.y === I.y) {
      const A = u.getElementsByTagName("stop");
      if (
        A.length &&
        A[A.length - 1].attributes &&
        A[A.length - 1].attributes["stop-color"]
      ) {
        return A[A.length - 1].attributes["stop-color"].value;
      } else {
        return null;
      }
    }
  }
  if (w) {
    const A = n.compose(n.translate(t.x, t.y), n.scale(t.width, t.height));
    C = n.applyToPoint(A, C);
    I &&= n.applyToPoint(A, I);
    M &&= E(t.width, t.height) * M;
    d &&= n.applyToPoint(A, d);
  }
  if (Q) {
    C = n.applyToPoint(r, C);
    const A = a(r);
    M = E(A.x, A.y) * M;
    d &&= n.applyToPoint(r, d);
  } else {
    const A = (A, e) => A.x * e.x + A.y * e.y;
    const e = (A, e) => ({
      x: A * e.x,
      y: A * e.y,
    });
    const t = (A, e) => ({
      x: A.x + e.x,
      y: A.y + e.y,
    });
    const i = (A, e) => ({
      x: A.x - e.x,
      y: A.y - e.y,
    });
    let o =
      Math.abs(C.x - I.x) < 1e-8
        ? t(C, {
            x: 1,
            y: (C.x - I.x) / (I.y - C.y),
          })
        : t(C, {
            x: (I.y - C.y) / (C.x - I.x),
            y: 1,
          });
    o = n.applyToPoint(r, o);
    C = n.applyToPoint(r, C);
    I = n.applyToPoint(r, I);
    const s = i(o, C);
    const a = i(I, C);
    const B =
      Math.abs(s.x) < 1e-8
        ? {
            x: 1,
            y: -s.x / s.y,
          }
        : {
            x: -s.y / s.x,
            y: 1,
          };
    const c = e(A(a, B) / A(B, B), B);
    I = {
      x: C.x + c.x,
      y: C.y + c.y,
    };
  }
  if (Q) {
    u.setAttribute("cx", o(C.x));
    u.setAttribute("cy", o(C.y));
    u.setAttribute("r", o(M));
    if (d) {
      u.setAttribute("fx", o(d.x));
      u.setAttribute("fy", o(d.y));
    }
  } else {
    u.setAttribute("x1", o(C.x));
    u.setAttribute("y1", o(C.y));
    u.setAttribute("x2", o(I.x));
    u.setAttribute("y2", o(I.y));
  }
  u.setAttribute("gradientUnits", "userSpaceOnUse");
  c.appendChild(u);
  return `url(#${h})`;
};
const u = (A, e) => {
  const t = A && A.match(/\((?:["'#]*)([^"')]+)/);
  const n = t && t[1];
  if (n && e) {
    return n.replace(`${e.location.href.split("#")[0]}#`, "");
  } else {
    return n;
  }
};
const l = Object.create(null);
let h = null;
let w = null;
let C = null;
module.exports = function (A, e, t) {
  const r = n.identity();
  const I = (r, M, d, p, m) => {
    if (
      (function (A) {
        return A.tagName && g.includes(A.tagName.toLowerCase());
      })(r)
    ) {
      if (r.attributes["stroke-width"]) {
        d = r.attributes["stroke-width"].value;
      }
      if (r.attributes) {
        if (r.attributes.fill) {
          p = r.attributes.fill.value;
        }
        if (r.attributes.stroke) {
          m = r.attributes.stroke.value;
        }
      }
      for (let A = 0; A < r.childNodes.length; A++) {
        I(r.childNodes[A], n.compose(M, s(r)), d, p, m);
      }
      r.removeAttribute("transform");
      r.removeAttribute("stroke-width");
      r.removeAttribute("fill");
      r.removeAttribute("stroke");
    } else if (
      (function (A, e) {
        return (
          !!A.attributes &&
          (e = A.attributes["stroke-width"]
            ? Number(A.attributes["stroke-width"].value)
            : Number(e)) &&
          A.tagName &&
          A.tagName.toLowerCase() === "path" &&
          A.attributes.d &&
          A.attributes.d.value
        );
      })(r, d)
    ) {
      if (r.attributes["stroke-width"]) {
        d = r.attributes["stroke-width"].value;
      }
      if (r.attributes.fill) {
        p = r.attributes.fill.value;
      }
      if (r.attributes.stroke) {
        m = r.attributes.stroke.value;
      }
      M = n.compose(M, s(r));
      if (n.toString(M) === n.toString(n.identity())) {
        r.removeAttribute("transform");
        r.setAttribute("stroke-width", d);
        if (p) {
          r.setAttribute("fill", p);
        }
        if (m) {
          r.setAttribute("stroke", m);
        }
        return;
      }
      const c = u(p, e);
      const g = u(m, e);
      if (c || g) {
        const n =
          t ||
          ((A, e) => {
            const t = A.attributes.d.value;
            if (Object.prototype.hasOwnProperty.call(l, t)) {
              return l[t];
            }
            if (!h) {
              const A = e.document;
              h = A.createElement("span");
              w = A.createElementNS(i.svg, "svg");
              C = A.createElementNS(i.svg, "path");
              h.className = "scratch-svg-renderer-bbox";
              h.style.visibility = "hidden";
              h.style.position = "absolute";
              h.style.top = "-10000px";
              h.style.left = "-10000px";
              h.ariaHidden = true;
              w.appendChild(C);
              h.appendChild(w);
              document.body.appendChild(h);
            }
            C.setAttribute("d", t);
            const n = w.getBBox();
            l[t] = n;
            return n;
          })(r, e);
        if (c) {
          const e = Q(c, A, n, M);
          if (e) {
            p = e;
          }
        }
        if (g) {
          const e = Q(g, A, n, M);
          if (e) {
            m = e;
          }
        }
      }
      r.setAttribute(
        "d",
        (function (A, e) {
          if (!e || n.toString(e) === n.toString(n.identity())) {
            return A;
          }
          const t = A && A.match(/[mlhvcsqtaz][^mlhvcsqtaz]*/gi);
          let i;
          let r;
          let s;
          let c = false;
          let g = {
            x: 0,
            y: 0,
          };
          let E = {
            x: 0,
            y: 0,
          };
          let Q = "";
          const u = function (A, e) {
            let t = +i[A];
            if (c) {
              t += g[e];
            }
            return t;
          };
          const l = function (A) {
            return {
              x: u(A, "x"),
              y: u(A + 1, "y"),
            };
          };
          const h = function (A) {
            const t = n.applyToPoint(e, A);
            return `${o(t.x)} ${o(t.y)} `;
          };
          for (let A = 0, n = t && t.length; A < n; A++) {
            const n = t[A];
            const w = n[0];
            const C = w.toLowerCase();
            i = n.match(/[+-]?(?:\d*\.\d+|\d+\.?)(?:[eE][+-]?\d+)?/g);
            const I = i && i.length;
            c = w === C;
            if (r === "z" && !/[mz]/.test(C)) {
              Q += `M ${g.x} ${g.y} `;
            }
            switch (C) {
              case "m":
              case "l": {
                let A = C === "m";
                for (let e = 0; e < I; e += 2) {
                  Q += A ? "M " : "L ";
                  g = l(e);
                  Q += h(g);
                  if (A) {
                    E = g;
                    A = false;
                  }
                }
                s = g;
                break;
              }
              case "h":
              case "v": {
                const A = C === "h" ? "x" : "y";
                g = {
                  x: g.x,
                  y: g.y,
                };
                for (let e = 0; e < I; e++) {
                  g[A] = u(e, A);
                  Q += `L ${h(g)}`;
                }
                s = g;
                break;
              }
              case "c":
                for (let A = 0; A < I; A += 6) {
                  const e = l(A);
                  s = l(A + 2);
                  g = l(A + 4);
                  Q += `C ${h(e)}${h(s)}${h(g)}`;
                }
                break;
              case "s":
                for (let A = 0; A < I; A += 4) {
                  const e = /[cs]/.test(r)
                    ? {
                        x: g.x * 2 - s.x,
                        y: g.y * 2 - s.y,
                      }
                    : g;
                  s = l(A);
                  g = l(A + 2);
                  Q += `C ${h(e)}${h(s)}${h(g)}`;
                  r = C;
                }
                break;
              case "q":
                for (let A = 0; A < I; A += 4) {
                  s = l(A);
                  g = l(A + 2);
                  Q += `Q ${h(s)}${h(g)}`;
                }
                break;
              case "t":
                for (let A = 0; A < I; A += 2) {
                  s = /[qt]/.test(r)
                    ? {
                        x: g.x * 2 - s.x,
                        y: g.y * 2 - s.y,
                      }
                    : g;
                  g = l(A);
                  Q += `Q ${h(s)}${h(g)}`;
                  r = C;
                }
                break;
              case "a":
                for (let A = 0; A < I; A += 7) {
                  g = l(A + 5);
                  const t = +i[A];
                  const n = +i[A + 1];
                  const r = +i[A + 2];
                  const s = +i[A + 3];
                  let c = +i[A + 4];
                  const E = B(t, n, r, e);
                  const u = a(e);
                  if (E) {
                    if ((u.x > 0 && u.y < 0) || (u.x < 0 && u.y > 0)) {
                      c ^= 1;
                    }
                    Q += `A ${o(Math.abs(E.radiusX))} ${o(Math.abs(E.radiusY))} ${o(E.rotation)} ${s} ${c} ${h(g)}`;
                  } else {
                    Q += `L ${h(g)}`;
                  }
                }
                break;
              case "z":
                Q += "Z ";
                g = E;
            }
            r = C;
          }
          return Q;
        })(r.attributes.d.value, M),
      );
      r.removeAttribute("transform");
      const I = a(M);
      r.setAttribute("stroke-width", E(I.x, I.y) * d);
      if (p) {
        r.setAttribute("fill", p);
      }
      if (m) {
        r.setAttribute("stroke", m);
      }
    } else if (
      (function (A) {
        return A.tagName && c.includes(A.tagName.toLowerCase());
      })(r)
    ) {
      if (d && !r.attributes["stroke-width"]) {
        r.setAttribute("stroke-width", d);
      }
      if (p && !r.attributes.fill) {
        r.setAttribute("fill", p);
      }
      if (m && !r.attributes.stroke) {
        r.setAttribute("stroke", m);
      }
      M = n.compose(M, s(r));
      if (n.toString(M) === n.toString(n.identity())) {
        r.removeAttribute("transform");
      } else {
        r.setAttribute("transform", n.toString(M));
      }
    }
  };
  I(A, r, 1);
};
