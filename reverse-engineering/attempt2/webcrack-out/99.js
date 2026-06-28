var t = {
  black: "#000",
  red: "#c23621",
  green: "#25bc26",
  yellow: "#bbbb00",
  blue: "#492ee1",
  magenta: "#d338d3",
  cyan: "#33bbc8",
  gray: "#808080",
  purple: "#708",
};
module.exports = function (A, e) {
  if (e) {
    return "color: #fff; background: " + t[A] + ";";
  } else {
    return "color: " + t[A] + ";";
  }
};
