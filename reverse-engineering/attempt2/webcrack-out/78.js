class t {
  static get svg() {
    return "http://www.w3.org/2000/svg";
  }
  static get xmlns() {
    return "http://www.w3.org/2000/xmlns";
  }
  static get xlink() {
    return "http://www.w3.org/1999/xlink";
  }
  static attributeNamespace() {
    return {
      href: t.xlink,
      xlink: t.xmlns,
      xmlns: `${t.xmlns}/`,
      "xmlns:xlink": `${t.xmlns}/`,
    };
  }
  static create(A, e, n) {
    return t.set(document.createElementNS(t.svg, A), e, n);
  }
  static get(A, e) {
    const n = t.attributeNamespace[e];
    const i = n ? A.getAttributeNS(n, e) : A.getAttribute(e);
    if (i === "null") {
      return null;
    } else {
      return i;
    }
  }
  static set(A, e, n) {
    for (const i in e) {
      let r = e[i];
      const o = t.attributeNamespace[i];
      if (typeof r == "number" && n) {
        r = n.number(r);
      }
      if (o) {
        A.setAttributeNS(o, i, r);
      } else {
        A.setAttribute(i, r);
      }
    }
    return A;
  }
}
module.exports = t;
