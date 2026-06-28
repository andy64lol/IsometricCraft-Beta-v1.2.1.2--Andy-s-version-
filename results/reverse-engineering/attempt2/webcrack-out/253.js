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
const r = require("./32.js");
const o = require("./254.js");
const s = require("./12.js");
const a = require("./5.js");
module.exports = class extends r {
  constructor(A) {
    super();
    this.runtime = A;
    this.fonts = [];
  }
  isValidFamily(A) {
    return /^[-\w ]+$/.test(A);
  }
  hasFont(A) {
    return !!this.fonts.find((e) => e.family === A);
  }
  getSafeName(A) {
    A = A.replace(/[^-\w ]/g, "");
    return s.unusedName(
      A,
      this.fonts.map((A) => A.family),
    );
  }
  changed() {
    this.emit("change");
  }
  addSystemFont(A, e) {
    if (!this.isValidFamily(A)) {
      throw new Error("Invalid family");
    }
    this.fonts.push({
      system: true,
      family: A,
      fallback: e,
    });
    this.changed();
  }
  addCustomFont(A, e, t) {
    if (!this.isValidFamily(A)) {
      throw new Error("Invalid family");
    }
    this.fonts.push({
      system: false,
      family: A,
      fallback: e,
      asset: t,
    });
    this.updateRenderer();
    this.changed();
  }
  getFonts() {
    return this.fonts.map((A) => ({
      system: A.system,
      name: A.family,
      family: `"${A.family}", ${A.fallback}`,
      data: A.asset ? A.asset.data : null,
      format: A.asset ? A.asset.dataFormat : null,
    }));
  }
  deleteFont(A) {
    if (!n(this.fonts.splice(A, 1), 1)[0].system) {
      this.updateRenderer();
    }
    this.changed();
  }
  clear() {
    const A = this.fonts.some((A) => !A.system);
    this.fonts = [];
    if (A) {
      this.updateRenderer();
    }
    this.changed();
  }
  updateRenderer() {
    if (!this.runtime.renderer || !this.runtime.renderer.setCustomFonts) {
      return;
    }
    const A = {};
    for (const e of this.fonts) {
      if (!e.system) {
        const t = e.asset.encodeDataURI();
        const n = `@font-face { font-family: "${e.family}"; src: url("${t}"); }`;
        A[`"${e.family}", ${e.fallback}`] = n;
      }
    }
    this.runtime.renderer.setCustomFonts(A);
  }
  serializeJSON() {
    if (this.fonts.length === 0) {
      return null;
    } else {
      return this.fonts.map((A) => {
        const e = {
          system: A.system,
          family: A.family,
          fallback: A.fallback,
        };
        if (!A.system) {
          const t = A.asset;
          e.md5ext = `${t.assetId}.${t.dataFormat}`;
        }
        return e;
      });
    }
  }
  serializeAssets() {
    return this.fonts.filter((A) => !A.system).map((A) => A.asset);
  }
  async deserialize(A, e, t) {
    if (!t) {
      this.clear();
    }
    if (Array.isArray(A)) {
      for (const t of A) {
        if (t && typeof t == "object") {
          try {
            const A = t.system;
            const n = t.family;
            const i = t.fallback;
            if (
              typeof A != "boolean" ||
              typeof n != "string" ||
              typeof i != "string" ||
              this.hasFont(n)
            ) {
              continue;
            }
            if (A) {
              this.addSystemFont(n, i);
            } else {
              const A = t.md5ext;
              if (typeof A != "string") {
                continue;
              }
              const r = await o.getByMd5ext(
                this.runtime,
                e,
                this.runtime.storage.AssetType.Font,
                A,
              );
              this.addCustomFont(n, i, r);
            }
          } catch (A) {
            a.error("could not add font", A);
          }
        }
      }
    }
  }
};
