const n = require("./121.js");
const i = require("./77.js");
const r = {
  sanitizeByteStream: function (A) {
    const e = new TextDecoder();
    const t = new TextEncoder();
    const n = r.sanitizeSvgText(e.decode(A));
    return t.encode(n);
  },
};
const o = `<!${"-".repeat(2)}`;
const s = `${"-".repeat(2)}>`;
const a = new RegExp(`${o}rotationCenter:(-?[\\d\\.]+):(-?[\\d\\.]+)${s}\$`);
r.sanitizeSvgText = function (A) {
  let e = i.sanitize(A, {
    USE_PROFILES: {
      svg: true,
    },
  });
  if (e.indexOf("]&gt;") >= 0) {
    e = e.substring(5, e.length);
  }
  e = n(e);
  const t = A.match(a);
  if (t) {
    e += t[0];
  }
  return e;
};
module.exports = r;
