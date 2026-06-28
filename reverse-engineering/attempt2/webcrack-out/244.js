const n = require("./109.js");
const i = require("./9.js");
const r = function (A, e, t, o) {
  var s;
  var a;
  var B;
  var c;
  if (!A.attributes.id) {
    A.attributes.id = {};
    A.attributes.id.value = i();
  }
  if ((a = (s = A.attributes).x) === null || a === undefined) {
    s.x = {};
  }
  if ((c = (B = A.attributes).y) === null || c === undefined) {
    B.y = {};
  }
  const g = {
    id: A.attributes.id.value,
    opcode: A.attributes.type.value,
    inputs: {},
    fields: {},
    next: null,
    topLevel: t,
    parent: o,
    shadow: A.tagName === "shadow",
    x: A.attributes.x.value,
    y: A.attributes.y.value,
  };
  e[g.id] = g;
  for (let t = 0; t < A.children.length; t++) {
    const o = A.children[t];
    let s = null;
    let a = null;
    for (let A = 0; A < o.children.length; A++) {
      const e = o.children[A];
      if (!e.tagName) {
        continue;
      }
      const t = e.tagName;
      if (t === "block") {
        s = e;
      } else if (t === "shadow") {
        a = e;
      }
    }
    if (!s && a) {
      s = a;
    }
    switch (o.tagName) {
      case "field": {
        var E;
        var Q;
        var u;
        var l;
        const A = o.attributes.name.value;
        if ((Q = (E = o.attributes).id) === null || Q === undefined) {
          E.id = {
            value: i(),
          };
        }
        const e = o.attributes.id.value;
        let t = "";
        t = o.innerHTML ? o.textContent : "";
        g.fields[A] = {
          name: A,
          id: e,
          value: t,
        };
        if ((l = (u = o.attributes).variabletype) === null || l === undefined) {
          u.variabletype = {};
        }
        const n = o.attributes.variabletype.value;
        if (typeof n == "string") {
          g.fields[A].variableType = n;
        }
        break;
      }
      case "comment":
        g.comment = o.attributes.id.value;
        break;
      case "value":
      case "statement": {
        r(s, e, false, g.id);
        if (a && s !== a) {
          r(a, e, false, g.id);
        }
        const A = o.attributes.name.value;
        g.inputs[A] = {
          name: A,
          block: s.attributes.id.value,
          shadow: a ? a.attributes.id.value : null,
        };
        break;
      }
      case "next":
        if (!s || !s.attributes) {
          continue;
        }
        r(s, e, false, g.id);
        g.next = s.attributes.id.value;
        break;
      case "mutation":
        g.mutation = n(o);
    }
  }
};
module.exports = function (A) {
  if (typeof A != "object") {
    return;
  }
  if (typeof A.xml != "object") {
    return;
  }
  return (function (A) {
    const e = {};
    for (let t = 0; t < A.length; t++) {
      const n = A[t];
      if (!n.tagName || !n.attributes) {
        continue;
      }
      const i = n.tagName;
      if (i === "block" || i === "shadow") {
        r(n, e, true, null);
      }
    }
    const t = [];
    for (const A in e) {
      if (e.hasOwnProperty(A)) {
        t.push(e[A]);
      }
    }
    return t;
  })(
    new DOMParser().parseFromString(A.xml.outerHTML, "application/xml")
      .childNodes,
  );
};
