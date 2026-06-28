const n = require("./66.js");
const i = require("./68.js");
module.exports = (A) => {
  const e = new n(A).generate();
  const t = {};
  const r = A.target;
  const o = (A) => {
    if (A.cachedCompileResult) {
      return A.cachedCompileResult;
    }
    const t = new i(A, e, r).compile();
    A.cachedCompileResult = t;
    return t;
  };
  const s = o(e.entry);
  for (const A of Object.keys(e.procedures)) {
    const n = o(e.procedures[A]);
    t[A] = n;
  }
  return {
    startingFunction: s,
    procedures: t,
    executableHat: e.entry.executableHat,
  };
};
