const t = new Set();
module.exports = function (A = {}) {
  return new Proxy(A, {
    set: function (A, e, n) {
      if (!t.has(e)) {
        console.warn(
          "extensionStorage APIs are deprecated. Please avoid using them in your extensions.",
        );
        t.add(e);
      }
      A[e] = n;
      return e in A && A[e] === n;
    },
  });
};
