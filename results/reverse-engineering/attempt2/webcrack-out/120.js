module.exports = function (A) {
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
  for (const A of e) {
    if (
      A.getAttribute("font-family") &&
      A.getAttribute("font-family") !== "Helvetica"
    ) {
      if (A.getAttribute("font-family") === "Mystery") {
        A.setAttribute("font-family", "Curly");
      } else if (A.getAttribute("font-family") === "Gloria") {
        A.setAttribute("font-family", "Handwriting");
      } else if (A.getAttribute("font-family") === "Donegal") {
        A.setAttribute("font-family", "Serif");
      }
    } else {
      A.setAttribute("font-family", "Sans Serif");
    }
  }
};
