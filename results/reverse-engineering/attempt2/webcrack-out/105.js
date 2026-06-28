module.exports = function (A) {
  if (!A.webpackPolyfill) {
    A.deprecate = function () {};
    A.paths = [];
    A.children ||= [];
    Object.defineProperty(A, "loaded", {
      enumerable: true,
      get: function () {
        return A.l;
      },
    });
    Object.defineProperty(A, "id", {
      enumerable: true,
      get: function () {
        return A.i;
      },
    });
    A.webpackPolyfill = 1;
  }
  return A;
};
