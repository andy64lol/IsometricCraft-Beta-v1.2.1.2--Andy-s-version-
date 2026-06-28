module.exports = function (A, e) {
  e ||= {};
  if (typeof (A = A && A.__esModule ? A.default : A) != "string") {
    return A;
  } else {
    if (/^['"].*['"]$/.test(A)) {
      A = A.slice(1, -1);
    }
    if (e.hash) {
      A += e.hash;
    }
    if (/["'() \t\n]/.test(A) || e.needQuotes) {
      return `"${A.replace(/"/g, '\\"').replace(/\n/g, "\\n")}"`;
    } else {
      return A;
    }
  }
};
