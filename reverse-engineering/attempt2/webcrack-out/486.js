module.exports = {
  toXy: function (A, e) {
    if (e === undefined) {
      return A.slice();
    } else {
      return A.map(function (A) {
        return new Function("pt", "return [pt" + e[0] + ",pt" + e[1] + "];")(A);
      });
    }
  },
  fromXy: function (A, e) {
    if (e === undefined) {
      return A.slice();
    } else {
      return A.map(function (A) {
        return new Function(
          "pt",
          "var o = {}; o" + e[0] + "= pt[0]; o" + e[1] + "= pt[1]; return o;",
        )(A);
      });
    }
  },
};
