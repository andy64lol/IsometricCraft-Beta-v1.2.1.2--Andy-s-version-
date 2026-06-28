module.exports = {
  manhattan: function (A, e) {
    return A + e;
  },
  euclidean: function (A, e) {
    return Math.sqrt(A * A + e * e);
  },
  octile: function (A, e) {
    var t = Math.SQRT2 - 1;
    if (A < e) {
      return t * A + e;
    } else {
      return t * e + A;
    }
  },
  chebyshev: function (A, e) {
    return Math.max(A, e);
  },
};
