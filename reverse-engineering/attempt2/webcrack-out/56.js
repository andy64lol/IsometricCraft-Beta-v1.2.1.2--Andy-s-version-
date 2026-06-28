const n = require("./12.js");
const i = require("./5.js");
const r = function (A, e, t, n) {
  A.assetId = e.assetId;
  if (t.audioEngine) {
    return t.audioEngine
      .decodeSoundPlayer(
        Object.assign({}, A, {
          data: e.data,
        }),
      )
      .then((e) => {
        A.soundId = e.id;
        const i = e.buffer;
        A.rate = i.sampleRate;
        A.sampleCount = i.length;
        if (n !== null) {
          n.addSoundPlayer(e);
        }
        if (t.isPackaged) {
          A.asset = null;
        }
        return A;
      });
  } else {
    i.warn("No audio engine present; cannot load sound asset: ", A.md5);
    return Promise.resolve(A);
  }
};
const o = function (A, e, t) {
  const n = A.asset;
  const i = A.assetId;
  const o = A.sampleCount;
  const s = A.rate;
  const a = A.format;
  const B = A.dataFormat;
  A.assetId = e.storage.defaultAssetId.Sound;
  A.asset = e.storage.get(A.assetId);
  A.md5 = `${A.assetId}.${A.asset.dataFormat}`;
  return r(A, A.asset, e, t).then((A) => {
    A.broken = {};
    A.broken.assetId = i;
    A.broken.md5 = `${i}.${B}`;
    A.broken.asset = n;
    A.broken.sampleCount = o;
    A.broken.rate = s;
    A.broken.format = a;
    A.broken.dataFormat = B;
    return A;
  });
};
module.exports = {
  loadSound: function (A, e, t) {
    if (!e.storage) {
      i.warn("No storage module present; cannot load sound asset: ", A.md5);
      return Promise.resolve(A);
    }
    const s = n.splitFirst(A.md5, ".");
    const a = s[0];
    const B = s[1].toLowerCase();
    A.dataFormat = B;
    return (
      (A.asset && Promise.resolve(A.asset)) ||
      e.storage.load(e.storage.AssetType.Sound, a, B)
    )
      .then((n) => {
        A.asset = n;
        if (n) {
          return r(A, n, e, t);
        } else {
          i.warn("Failed to find sound data: ", A.md5);
          return o(A, e, t);
        }
      })
      .catch((n) => {
        i.warn(`Failed to load sound: ${A.md5} with error: ${n}`);
        return o(A, e, t);
      });
  },
  loadSoundFromAsset: r,
};
