module.exports = function (A, e) {
  let t = "";
  for (const A in e) {
    let n = e[A].value;
    if (A === "CURRENTMENU") {
      n = n.toLowerCase();
    }
    t += `_${n}`;
  }
  return `${A}${t}`;
};
