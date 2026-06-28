module.exports = {
  generateExtensionId: (A) => {
    const e = A.replace(/[^a-z0-9]/gi, "").toLowerCase();
    return `sbx${e}`;
  },
  argumentIndexToId: (A) => A.toString(),
};
