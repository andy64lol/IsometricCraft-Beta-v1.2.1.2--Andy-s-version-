const n = require("./5.js");
const i = function (A) {
  if (typeof A != "string") {
    if (!Array.isArray(A)) {
      n.warn(
        `Unexptected type ${typeof A} in xmlEscape at: ${new Error().stack}`,
      );
      return A;
    }
    A = String(A);
  }
  return A.replace(/[<>&'"]/g, (A) => {
    switch (A) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      case '"':
        return "&quot;";
    }
  });
};
module.exports = i;
module.exports.escapeAttribute = (A) => {
  const e = i(A);
  return JSON.stringify(e).slice(1, -1);
};
