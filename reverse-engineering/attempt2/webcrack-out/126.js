const n = require("./33.js");
const i = require("./5.js");
module.exports = {
  deserializeSound: function (A, e, t, r) {
    const o = r || A.md5;
    const s = e.storage;
    if (!s) {
      i.warn("No storage module present; cannot load sound asset: ", o);
      return Promise.resolve(null);
    }
    if (!t) {
      return Promise.resolve(null);
    }
    let a = t.file(o);
    if (!a) {
      const A = new RegExp(`^([^/]*/)?${o}\$`);
      a = t.file(A)[0];
    }
    if (!a) {
      i.error(`Could not find sound file associated with the ${A.name} sound.`);
      return Promise.resolve(null);
    }
    if (!n.support.uint8array) {
      i.error("JSZip uint8array is not supported in this browser.");
      return Promise.resolve(null);
    }
    let B = s.DataFormat.WAV;
    switch (A.dataFormat.toLowerCase()) {
      case "mp3":
        B = s.DataFormat.MP3;
        break;
      case "ogg":
        B = s.DataFormat.OGG;
        break;
      case "flac":
        B = s.DataFormat.FLAC;
    }
    return a
      .async("uint8array")
      .then((A) => s.createAsset(s.AssetType.Sound, B, A, null, true))
      .then((e) => {
        A.asset = e;
        A.assetId = e.assetId;
        A.md5 = `${e.assetId}.${e.dataFormat}`;
      });
  },
  deserializeCostume: function (A, e, t, r, o) {
    const s = e.storage;
    const a = A.assetId;
    const B = r || `${a}.${A.dataFormat}`;
    if (!s) {
      i.warn("No storage module present; cannot load costume asset: ", B);
      return Promise.resolve(null);
    }
    if (A.asset) {
      return Promise.resolve(
        s.createAsset(
          A.asset.assetType,
          A.asset.dataFormat,
          new Uint8Array(Object.keys(A.asset.data).map((e) => A.asset.data[e])),
          null,
          true,
        ),
      ).then((e) => {
        A.asset = e;
        A.assetId = e.assetId;
        A.md5 = `${e.assetId}.${e.dataFormat}`;
      });
    }
    if (!t) {
      return Promise.resolve(null);
    }
    let c = t.file(B);
    if (!c) {
      const A = new RegExp(`^([^/]*/)?${B}\$`);
      c = t.file(A)[0];
    }
    if (!c) {
      i.error(
        `Could not find costume file associated with the ${A.name} costume.`,
      );
      return Promise.resolve(null);
    }
    let g = null;
    const E = A.dataFormat.toLowerCase();
    if (E === "svg") {
      g = s.AssetType.ImageVector;
    } else if (["png", "bmp", "jpeg", "jpg", "gif"].indexOf(E) >= 0) {
      g = s.AssetType.ImageBitmap;
    } else {
      i.error(`Unexpected file format for costume: ${E}`);
    }
    if (!n.support.uint8array) {
      i.error("JSZip uint8array is not supported in this browser.");
      return Promise.resolve(null);
    }
    let Q;
    if (A.textLayerMD5) {
      const e = t.file(o);
      if (!e) {
        i.error(
          `Could not find text layer file associated with the ${A.name} costume.`,
        );
        return Promise.resolve(null);
      }
      Q = e
        .async("uint8array")
        .then((e) =>
          s.createAsset(s.AssetType.ImageBitmap, "png", e, A.textLayerMD5),
        )
        .then((e) => {
          A.textLayerAsset = e;
        });
    } else {
      Q = Promise.resolve(null);
    }
    return Promise.all([
      Q,
      c
        .async("uint8array")
        .then((A) => s.createAsset(g, E, A, null, true))
        .then((e) => {
          A.asset = e;
          A.assetId = e.assetId;
          A.md5 = `${e.assetId}.${e.dataFormat}`;
        }),
    ]);
  },
};
