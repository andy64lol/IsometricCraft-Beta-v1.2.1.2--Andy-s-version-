const n = require("./4.js");
module.exports = (A) => {
  const e = n.namespace();
  const t = (A, t) => {
    if (A && typeof A == "object");
    else {
      if (typeof A != "string") {
        throw new Error("unsupported data type in translate()");
      }
      A = {
        default: A,
      };
    }
    return e(A, t);
  };
  const i = (A) => `_${A}`;
  const r = () =>
    A
      ? A.getLocale()
      : typeof navigator != "undefined"
        ? navigator.language
        : "en";
  let o = {};
  t.setup = (A) => {
    if (A) {
      o = A;
    }
    e.setup({
      locale: r(),
      missingTranslation: "ignore",
      generateId: i,
      translations: o,
    });
  };
  Object.defineProperty(t, "language", {
    configurable: true,
    enumerable: true,
    get: () => r(),
  });
  t.setup({});
  if (A) {
    A.on("LOCALE_CHANGED", () => {
      t.setup(null);
    });
  }
  return t;
};
