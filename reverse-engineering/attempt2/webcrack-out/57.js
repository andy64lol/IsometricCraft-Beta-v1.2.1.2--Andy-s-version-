function n(A, e) {
  return (
    (function (A) {
      if (Array.isArray(A)) {
        return A;
      }
    })(A) ||
    (function (A, e) {
      var t =
        A == null
          ? null
          : (typeof Symbol != "undefined" && A[Symbol.iterator]) ||
            A["@@iterator"];
      if (t != null) {
        var n;
        var i;
        var r;
        var o;
        var s = [];
        var a = true;
        var B = false;
        try {
          r = (t = t.call(A)).next;
          if (e === 0) {
            if (Object(t) !== t) {
              return;
            }
            a = false;
          } else {
            for (
              ;
              !(a = (n = r.call(t)).done) && (s.push(n.value), s.length !== e);
              a = true
            );
          }
        } catch (A) {
          B = true;
          i = A;
        } finally {
          try {
            if (!a && t.return != null && ((o = t.return()), Object(o) !== o)) {
              return;
            }
          } finally {
            if (B) {
              throw i;
            }
          }
        }
        return s;
      }
    })(A, e) ||
    (function (A, e) {
      if (A) {
        if (typeof A == "string") {
          return i(A, e);
        }
        var t = {}.toString.call(A).slice(8, -1);
        if (t === "Object" && A.constructor) {
          t = A.constructor.name;
        }
        if (t === "Map" || t === "Set") {
          return Array.from(A);
        } else if (
          t === "Arguments" ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ) {
          return i(A, e);
        } else {
          return undefined;
        }
      }
    })(A, e) ||
    (function () {
      throw new TypeError(
        "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
      );
    })()
  );
}
function i(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
const r = require("./12.js");
const o = require("./5.js");
const s = require("./75.js");
const a = require("./39.js");
const B = a.loadSvgString;
const c = a.serializeSvgToString;
const g = require("./124.js").parseVectorMetadata;
const E = function (A, e, t, n) {
  return new Promise((i) => {
    let r = A.asset.decodeText();
    if (t === undefined) {
      const e = g(r);
      if (e) {
        t = e;
        A.rotationCenterX = t[0];
        A.rotationCenterY = t[1];
      }
    }
    if (n && n === 2) {
      const t = c(B(r, true));
      if (r !== t) {
        r = t;
        const n = e.storage;
        A.asset.encodeTextData(t, n.DataFormat.SVG, true);
        A.assetId = A.asset.assetId;
        A.md5 = `${A.assetId}.${A.dataFormat}`;
      }
    }
    A.skinId = e.renderer.createSVGSkin(r, t);
    A.size = e.renderer.getSkinSize(A.skinId);
    if (!t) {
      t = e.renderer.getSkinRotationCenter(A.skinId);
      A.rotationCenterX = t[0];
      A.rotationCenterY = t[1];
      A.bitmapResolution = 1;
    }
    if (e.isPackaged) {
      A.asset = null;
    }
    i(A);
  });
};
const Q = new (class {
  constructor() {
    this.pool = [];
    this.clearSoon = null;
  }
  clear() {
    this.clearSoon ||= new Promise((A) => setTimeout(A, 1000)).then(() => {
      this.pool.length = 0;
      this.clearSoon = null;
    });
  }
  create() {
    return this.pool.pop() || document.createElement("canvas");
  }
  release(A) {
    this.clear();
    this.pool.push(A);
  }
})();
const u = (A) =>
  new Promise((e, t) => {
    const n = new Image();
    n.onload = function () {
      e(n);
      n.onload = null;
      n.onerror = null;
    };
    n.onerror = function () {
      t(new Error("Costume load failed. Asset could not be read."));
      n.onload = null;
      n.onerror = null;
    };
    n.src = A;
  });
const l = new s(async (A) => {
  let e;
  for (let t = 0; t < 3; t++) {
    try {
      if (typeof createImageBitmap == "function") {
        const e = await createImageBitmap(
          new Blob([A.data.buffer], {
            type: A.assetType.contentType,
          }),
        );
        if (!e) {
          throw new Error(`createImageBitmap resolved with ${e}`);
        }
        return e;
      }
      return await u(A.encodeDataURI());
    } catch (A) {
      e ||= A;
      o.warn(A);
      await new Promise((A) => setTimeout(A, Math.random() * 2000));
    }
  }
  throw e;
}, 25);
const h = function (A, e, t) {
  return (function (A, e, t) {
    if (A && A.asset) {
      if (e.v2BitmapAdapter) {
        return Promise.all(
          [A.asset, A.textLayerAsset].map((A) => (A ? l.do(A) : null)),
        )
          .then((i) => {
            let r = n(i, 2);
            let o = r[0];
            let s = r[1];
            if (!o) {
              throw new Error("Loading bitmap costume base failed.");
            }
            const a = A.bitmapResolution === 1 ? 2 : 1;
            let B;
            let c;
            if (s) {
              c = Q.create();
              c.width = o.width;
              c.height = o.height;
              const A = c.getContext("2d");
              A.drawImage(o, 0, 0);
              A.drawImage(s, 0, 0);
              B = c;
            } else {
              B = o;
            }
            if (a !== 1) {
              B = e.v2BitmapAdapter.resize(B, B.width * a, B.height * a);
              if (c) {
                Q.release(c);
              }
            }
            B.reusable = false;
            if (t) {
              t[0] = t[0] * a;
              t[1] = t[1] * a;
              A.rotationCenterX = t[0];
              A.rotationCenterY = t[1];
            }
            A.bitmapResolution = 2;
            delete A.textLayerMD5;
            delete A.textLayerAsset;
            return {
              image: B,
              rotationCenter: t,
              assetMatchesBase: a === 1 && !s,
            };
          })
          .finally(() => {
            delete A.textLayerMD5;
            delete A.textLayerAsset;
          });
      } else {
        return Promise.reject("No V2 Bitmap adapter present.");
      }
    } else {
      return Promise.reject("Costume load failed. Assets were missing.");
    }
  })(A, e, t)
    .then((t) => {
      if (!t.assetMatchesBase) {
        (function (t) {
          if (!e.v2BitmapAdapter) {
            return Promise.reject("No V2 Bitmap adapter present.");
          }
          const n = e.storage;
          A.asset = n.createAsset(
            n.AssetType.ImageBitmap,
            n.DataFormat.PNG,
            e.v2BitmapAdapter.convertDataURIToBinary(t),
            null,
            true,
          );
          A.dataFormat = n.DataFormat.PNG;
          A.assetId = A.asset.assetId;
          A.md5 = `${A.assetId}.${A.dataFormat}`;
        })(
          ((A) => {
            if (A instanceof HTMLCanvasElement) {
              return A.toDataURL();
            }
            const e = Q.create();
            e.width = A.width;
            e.height = A.height;
            e.getContext("2d").drawImage(A, 0, 0);
            const t = e.toDataURL();
            Q.release(e);
            return t;
          })(t.image),
        );
      }
      return t;
    })
    .then((t) => {
      let n;
      let i = t.image;
      let r = t.rotationCenter;
      if (r) {
        n = [r[0] / 2, r[1] / 2];
      }
      A.skinId = e.renderer.createBitmapSkin(i, A.bitmapResolution, n);
      const o = e.renderer.getSkinSize(A.skinId);
      A.size = [o[0] * 2, o[1] * 2];
      if (!r) {
        r = e.renderer.getSkinRotationCenter(A.skinId);
        A.rotationCenterX = r[0] * 2;
        A.rotationCenterY = r[1] * 2;
        A.bitmapResolution = 2;
      }
      if (e.isPackaged) {
        A.asset = null;
      }
      return A;
    });
};
const w = function (A, e) {
  const t = A.asset;
  const n = A.assetId;
  const i = A.rotationCenterX;
  const r = A.rotationCenterY;
  const o = A.bitmapResolution;
  const s = A.dataFormat;
  const a = e.storage.AssetType;
  const B = A.dataFormat === a.ImageVector.runtimeFormat;
  A.assetId = B
    ? e.storage.defaultAssetId.ImageVector
    : e.storage.defaultAssetId.ImageBitmap;
  A.asset = e.storage.get(A.assetId);
  A.md5 = `${A.assetId}.${A.asset.dataFormat}`;
  return (B ? E(A, e) : h(A, e)).then((A) => {
    A.broken = {};
    A.broken.assetId = n;
    A.broken.md5 = `${n}.${s}`;
    A.broken.asset = t;
    A.broken.dataFormat = s;
    A.broken.rotationCenterX = i;
    A.broken.rotationCenterY = r;
    A.broken.bitmapResolution = o;
    return A;
  });
};
const C = function (A, e, t) {
  A.assetId = A.asset.assetId;
  if (!e.renderer) {
    o.warn("No rendering module present; cannot load costume: ", A.name);
    return Promise.resolve(A);
  }
  const n = e.storage.AssetType;
  let i;
  if (
    typeof A.rotationCenterX == "number" &&
    !isNaN(A.rotationCenterX) &&
    typeof A.rotationCenterY == "number" &&
    !isNaN(A.rotationCenterY)
  ) {
    i = [A.rotationCenterX, A.rotationCenterY];
  }
  if (A.asset.assetType.runtimeFormat === n.ImageVector.runtimeFormat) {
    return E(A, e, i, t).catch((t) => {
      o.warn(`Error loading vector image: ${t}`);
      return w(A, e);
    });
  } else {
    return h(A, e, i).catch((t) => {
      o.warn(`Error loading bitmap image: ${t}`);
      return w(A, e);
    });
  }
};
module.exports = {
  loadCostume: function (A, e, t, n) {
    const i = r.splitFirst(A, ".");
    const s = i[0];
    const a = i[1].toLowerCase();
    e.dataFormat = a;
    if (e.asset) {
      return C(e, t, n);
    }
    if (!t.storage) {
      o.warn("No storage module present; cannot load costume asset: ", A);
      return Promise.resolve(e);
    }
    if (!t.storage.defaultAssetId) {
      o.warn("No default assets found");
      return Promise.resolve(e);
    }
    const B = t.storage.AssetType;
    const c = a === "svg" ? B.ImageVector : B.ImageBitmap;
    const g = t.storage.load(c, s, a);
    let E;
    E = e.textLayerMD5
      ? t.storage.load(B.ImageBitmap, e.textLayerMD5, "png")
      : Promise.resolve(null);
    return Promise.all([g, E])
      .then((A) =>
        A[0]
          ? ((e.asset = A[0]), A[1] && (e.textLayerAsset = A[1]), C(e, t, n))
          : w(e, t),
      )
      .catch((A) => {
        o.warn("Error loading costume: ", A);
        return w(e, t);
      });
  },
  loadCostumeFromAsset: C,
};
