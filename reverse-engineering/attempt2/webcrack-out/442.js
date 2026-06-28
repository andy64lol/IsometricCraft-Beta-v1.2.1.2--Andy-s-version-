const n = require("./39.js").inlineSvgFonts;
module.exports = (A) => {
  if (A.assetType.name === "ImageVector") {
    const e = A.decodeText();
    if (e.match('font-family(?!="none")')) {
      const A = n(e);
      return `data:image/svg+xml;utf8,${encodeURIComponent(A)}`;
    }
  }
  return A.encodeDataURI();
};
