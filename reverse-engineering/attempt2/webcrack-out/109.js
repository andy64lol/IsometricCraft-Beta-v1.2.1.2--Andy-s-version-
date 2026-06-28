const t = function (A) {
  if (A.tagName === "#text") {
    return A.textContent;
  }
  const e = (A, e) => {
    for (let n = 0; n < e.children.length; n++) {
      A.children.push(t(e.children[n]));
    }
    return A.children[0];
  };
  let n = Object.create(null);
  n.tagName = A.tagName;
  n.children = [];
  if (!A.tagName) {
    console.warn("invalid dom; skiping to reading children");
    n = e(n, A);
    return n;
  }
  for (let e = 0; e < A.attributes.length; e++) {
    const t = A.attributes[e];
    const i = t.name;
    if (i !== "xmlns") {
      n[i] = t.value;
      if (i === "blockinfo") {
        n.blockInfo = JSON.parse(n.blockinfo);
        delete n.blockinfo;
      }
    }
  }
  e(n, A);
  return n;
};
module.exports = function (A) {
  let e;
  if (typeof A == "object") {
    e = A;
  } else {
    e = new DOMParser().parseFromString(A, "application/xml");
    if (e.nodeName === "#document") {
      e = e.children[0];
    }
  }
  return t(e);
};
