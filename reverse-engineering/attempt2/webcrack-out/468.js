const t = function (A, e, t) {
  const n = t ? [A.getTargetById(t)] : A.targets;
  const i = [];
  for (let A = 0; A < n.length; A++) {
    const t = n[A].sprite[e];
    for (let A = 0; A < t.length; A++) {
      const e = t[A];
      const n = e.broken ? e.broken.asset : e.asset;
      if (n) {
        i.push({
          fileName: `${n.assetId}.${n.dataFormat}`,
          fileContent: n.data,
        });
      }
    }
  }
  return i;
};
module.exports = {
  serializeSounds: function (A, e) {
    return t(A, "sounds", e);
  },
  serializeCostumes: function (A, e) {
    return t(A, "costumes", e);
  },
};
