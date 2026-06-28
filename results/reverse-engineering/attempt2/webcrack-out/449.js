let n;
module.exports = function () {
  if (n) {
    return n;
  }
  n = {
    "Sans Serif": require("./450.js"),
    Serif: require("./451.js"),
    Handwriting: require("./452.js"),
    Marker: require("./453.js"),
    Curly: require("./454.js"),
    Pixel: require("./455.js"),
    Scratch: require("./456.js"),
    Technological: require("./457.js"),
    Bubbly: require("./458.js"),
    "Bits and Bytes": require("./459.js"),
    Playful: require("./460.js"),
    Arcade: require("./461.js"),
    Archivo: require("./462.js"),
    "Archivo Black": require("./463.js"),
  };
  for (const A in n) {
    const e = n[A];
    n[A] =
      `@font-face {font-family: "${A}";src: url("data:application/x-font-ttf;charset=utf-8;base64,${e}");}`;
  }
  if (!document.getElementById("scratch-font-styles")) {
    const A = document.createElement("style");
    A.id = "scratch-font-styles";
    for (const e in n) {
      A.textContent += n[e];
    }
    document.body.insertBefore(A, document.body.firstChild);
  }
  return n;
};
