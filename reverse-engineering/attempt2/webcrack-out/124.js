let n;
let i;
if (typeof TextEncoder == "undefined") {
  n = require("./38.js").TextEncoder;
  i = require("./38.js").TextDecoder;
} else {
  n = TextEncoder;
  i = TextDecoder;
}
const r = `<!${"-".repeat(2)}`;
const o = `${"-".repeat(2)}>`;
const s = new RegExp(`${r}rotationCenter:(-?[\\d\\.]+):(-?[\\d\\.]+)${o}\$`);
const a = function (A) {
  let e = "";
  for (let t = 0; t < A.length; t += 32768) {
    const n = A.subarray(t, t + 32768);
    e += String.fromCharCode.apply(null, n);
  }
  return btoa(e);
};
module.exports = {
  parseVectorMetadata: (A) => {
    const e = A.match(s);
    if (!e) {
      return null;
    }
    const t = +e[1];
    const n = +e[2];
    if (Number.isNaN(t) || Number.isNaN(n)) {
      return null;
    } else {
      return [t, n];
    }
  },
  exportCostume: (A, e) => {
    var t;
    const B = A.asset.data;
    if (A.dataFormat !== "svg") {
      return B;
    }
    let c = new i().decode(B);
    c = c.replace(s, "");
    const g = A.rotationCenterX;
    const E = A.rotationCenterY;
    const Q = `${r}rotationCenter:${g}:${E}${o}`;
    c += Q;
    if (
      e &&
      (t = vm) !== null &&
      t !== undefined &&
      (t = t.runtime) !== null &&
      t !== undefined &&
      (t = t.fontManager) !== null &&
      t !== undefined &&
      t.fonts
    ) {
      const A = ((A) => {
        let e = "";
        for (const t of A) {
          const A = a(t.asset.data);
          let n = t.asset.dataFormat.toLowerCase();
          if (n === "otf") {
            n = "opentype";
          }
          if (n === "ttf") {
            n = "truetype";
          }
          e += "@font-face {";
          e += `font-family: "${t.family}";`;
          e += `src: url('data:font/${n};base64,${A}') format('${n}');`;
          e += "}";
        }
        return e;
      })(
        vm.runtime.fontManager.fonts
          .filter((A) => !A.system)
          .filter((A) =>
            c.includes(`font-family="&quot;${A.family}&quot;, ${A.fallback}"`),
          ),
      );
      if (A) {
        const e = `<style type="text/css">${A}</style>`;
        c = c.replace(new RegExp("<svg[^>]*?>"), (A) => `${A}${e}`);
      }
    }
    return new n().encode(c);
  },
};
