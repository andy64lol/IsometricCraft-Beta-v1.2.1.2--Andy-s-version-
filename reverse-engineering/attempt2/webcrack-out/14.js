var t;
t = (function () {
  return this;
})();
try {
  t = t || new Function("return this")();
} catch (A) {
  if (typeof window == "object") {
    t = window;
  }
}
module.exports = t;
