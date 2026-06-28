const n = require("./3.js");
const i = require("./1.js");
const r = require("./116.js");
const o = r.argumentIndexToId;
const s = r.generateExtensionId;
const a = (A) => {
  if (A === "" || A === " " || A === "w") {
    return {
      type: i.COMMAND,
      async: A === "w",
    };
  }
  if (A === "r" || A === "R") {
    return {
      type: i.REPORTER,
      async: A === "R",
    };
  }
  if (A === "b") {
    return {
      type: i.BOOLEAN,
      async: false,
    };
  }
  if (A === "h") {
    return {
      type: i.HAT,
      async: false,
    };
  }
  throw new Error(`Unknown ScratchX block type: ${A}`);
};
const B = (A, e) => {
  const t = {};
  const i =
    typeof (r = e) == "string" || typeof r == "number" || typeof r == "boolean";
  var r;
  if (i) {
    t.defaultValue = e;
  }
  if (A === "s") {
    t.type = n.STRING;
    if (!i) {
      t.defaultValue = "";
    }
  } else if (A === "n") {
    t.type = n.NUMBER;
    if (!i) {
      t.defaultValue = 0;
    }
  } else {
    if (A[0] !== "m") {
      throw new Error(`Unknown ScratchX argument type: ${A}`);
    }
    {
      t.type = n.STRING;
      const e = A.split(/\.|:/)[1];
      t.menu = e;
    }
  }
  return t;
};
const c = (A, e, t) => (n) => {
  const i = [];
  for (let A = 0; A < e; A++) {
    i.push(n[o(A)]);
  }
  if (t) {
    return new Promise((e) => {
      A(...i, e);
    });
  } else {
    return A(...i);
  }
};
const g = new Map();
module.exports = (A) => ({
  register: (e, t, n) => {
    const i = ((A, e, t) => {
      const n = {
        id: s(A),
        name: e.displayName || A,
        blocks: [],
        color1: "#4a4a5e",
        color2: "#31323f",
        color3: "#191a21",
      };
      const i = {
        getInfo: () => n,
        _getStatus: t._getStatus,
      };
      if (e.url) {
        n.docsURI = e.url;
      }
      for (const A of e.blocks) {
        if (A.length === 1) {
          n.blocks.push("---");
          continue;
        }
        const e = A[0];
        const r = A[1];
        const s = A[2];
        const g = A.slice(3);
        let E = "";
        const Q = [];
        const u = r.split(/%([\w.:]+)/g);
        for (let A = 0; A < u.length; A++) {
          const e = u[A];
          if (A % 2 == 1) {
            B(e);
            const t = Math.floor(A / 2).toString();
            const n = g[t];
            const i = o(t);
            Q[i] = B(e, n);
            E += `[${i}]`;
          } else {
            E += e;
          }
        }
        const l = a(e);
        const h = {
          opcode: s,
          blockType: l.type,
          text: E,
          arguments: Q,
        };
        n.blocks.push(h);
        const w = t[s];
        const C = Q.length;
        i[s] = c(w, C, l.async);
      }
      const r = e.menus;
      if (r) {
        const A = {};
        for (const e of Object.keys(r) || {}) {
          const t = {
            items: r[e],
          };
          A[e] = t;
        }
        n.menus = A;
      }
      return i;
    })(e, t, n);
    g.set(e, i);
    A.extensions.register(i);
  },
  getStatus: (A) => {
    const e = g.get(A);
    if (e) {
      return e._getStatus();
    } else {
      return {
        status: 0,
        msg: "does not exist",
      };
    }
  },
});
