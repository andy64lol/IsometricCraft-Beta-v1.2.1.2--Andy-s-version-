/**
 * @file three-geometry-utils.js
 * @tier rendering
 * @origin webpack module 332.js (webcrack-extracted)
 *
 * Three.js BufferGeometryUtils + MikkTSpace tangent computation. Add-on to three-r153 for advanced mesh processing.
 */

import * as n from "./0.js";
import * as i from "./60.js";
function r(A, e) {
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
          return o(A, e);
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
          return o(A, e);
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
function o(A, e) {
  if (e == null || e > A.length) {
    e = A.length;
  }
  for (var t = 0, n = Array(e); t < e; t++) {
    n[t] = A[t];
  }
  return n;
}
export class GLTFLoader extends n.Loader {
  constructor(A) {
    super(A);
    this.dracoLoader = null;
    this.ktx2Loader = null;
    this.meshoptDecoder = null;
    this.pluginCallbacks = [];
    this.register(function (A) {
      return new Q(A);
    });
    this.register(function (A) {
      return new d(A);
    });
    this.register(function (A) {
      return new p(A);
    });
    this.register(function (A) {
      return new m(A);
    });
    this.register(function (A) {
      return new l(A);
    });
    this.register(function (A) {
      return new h(A);
    });
    this.register(function (A) {
      return new w(A);
    });
    this.register(function (A) {
      return new C(A);
    });
    this.register(function (A) {
      return new E(A);
    });
    this.register(function (A) {
      return new I(A);
    });
    this.register(function (A) {
      return new u(A);
    });
    this.register(function (A) {
      return new M(A);
    });
    this.register(function (A) {
      return new c(A);
    });
    this.register(function (A) {
      return new f(A);
    });
    this.register(function (A) {
      return new F(A);
    });
  }
  load(A, e, t, i) {
    const r = this;
    let o;
    o =
      this.resourcePath !== ""
        ? this.resourcePath
        : this.path !== ""
          ? this.path
          : n.LoaderUtils.extractUrlBase(A);
    this.manager.itemStart(A);
    const s = function (e) {
      if (i) {
        i(e);
      } else {
        console.error(e);
      }
      r.manager.itemError(A);
      r.manager.itemEnd(A);
    };
    const a = new n.FileLoader(this.manager);
    a.setPath(this.path);
    a.setResponseType("arraybuffer");
    a.setRequestHeader(this.requestHeader);
    a.setWithCredentials(this.withCredentials);
    a.load(
      A,
      function (t) {
        try {
          r.parse(
            t,
            o,
            function (t) {
              e(t);
              r.manager.itemEnd(A);
            },
            s,
          );
        } catch (A) {
          s(A);
        }
      },
      t,
      s,
    );
  }
  setDRACOLoader(A) {
    this.dracoLoader = A;
    return this;
  }
  setDDSLoader() {
    throw new Error(
      'THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".',
    );
  }
  setKTX2Loader(A) {
    this.ktx2Loader = A;
    return this;
  }
  setMeshoptDecoder(A) {
    this.meshoptDecoder = A;
    return this;
  }
  register(A) {
    if (this.pluginCallbacks.indexOf(A) === -1) {
      this.pluginCallbacks.push(A);
    }
    return this;
  }
  unregister(A) {
    if (this.pluginCallbacks.indexOf(A) !== -1) {
      this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(A), 1);
    }
    return this;
  }
  parse(A, e, t, n) {
    let i;
    const r = {};
    const o = {};
    const s = new TextDecoder();
    if (typeof A == "string") {
      i = JSON.parse(A);
    } else if (A instanceof ArrayBuffer) {
      if (s.decode(new Uint8Array(A, 0, 4)) === D) {
        try {
          r[B.KHR_BINARY_GLTF] = new y(A);
        } catch (A) {
          if (n) {
            n(A);
          }
          return;
        }
        i = JSON.parse(r[B.KHR_BINARY_GLTF].content);
      } else {
        i = JSON.parse(s.decode(A));
      }
    } else {
      i = A;
    }
    if (i.asset === undefined || i.asset.version[0] < 2) {
      if (n) {
        n(
          new Error(
            "THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.",
          ),
        );
      }
      return;
    }
    const a = new AA(i, {
      path: e || this.resourcePath || "",
      crossOrigin: this.crossOrigin,
      requestHeader: this.requestHeader,
      manager: this.manager,
      ktx2Loader: this.ktx2Loader,
      meshoptDecoder: this.meshoptDecoder,
    });
    a.fileLoader.setRequestHeader(this.requestHeader);
    for (let A = 0; A < this.pluginCallbacks.length; A++) {
      const e = this.pluginCallbacks[A](a);
      o[e.name] = e;
      r[e.name] = true;
    }
    if (i.extensionsUsed) {
      for (let A = 0; A < i.extensionsUsed.length; ++A) {
        const e = i.extensionsUsed[A];
        const t = i.extensionsRequired || [];
        switch (e) {
          case B.KHR_MATERIALS_UNLIT:
            r[e] = new g();
            break;
          case B.KHR_DRACO_MESH_COMPRESSION:
            r[e] = new U(i, this.dracoLoader);
            break;
          case B.KHR_TEXTURE_TRANSFORM:
            r[e] = new T();
            break;
          case B.KHR_MESH_QUANTIZATION:
            r[e] = new x();
            break;
          default:
            if (t.indexOf(e) >= 0 && o[e] === undefined) {
              console.warn('THREE.GLTFLoader: Unknown extension "' + e + '".');
            }
        }
      }
    }
    a.setExtensions(r);
    a.setPlugins(o);
    a.parse(t, n);
  }
  parseAsync(A, e) {
    const t = this;
    return new Promise(function (n, i) {
      t.parse(A, e, n, i);
    });
  }
}
function a() {
  let A = {};
  return {
    get: function (e) {
      return A[e];
    },
    add: function (e, t) {
      A[e] = t;
    },
    remove: function (e) {
      delete A[e];
    },
    removeAll: function () {
      A = {};
    },
  };
}
const B = {
  KHR_BINARY_GLTF: "KHR_binary_glTF",
  KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
  KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
  KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
  KHR_MATERIALS_IOR: "KHR_materials_ior",
  KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
  KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
  KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
  KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
  KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
  KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
  KHR_MATERIALS_VOLUME: "KHR_materials_volume",
  KHR_TEXTURE_BASISU: "KHR_texture_basisu",
  KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
  KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
  KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
  EXT_TEXTURE_WEBP: "EXT_texture_webp",
  EXT_TEXTURE_AVIF: "EXT_texture_avif",
  EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
  EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing",
};
class c {
  constructor(A) {
    this.parser = A;
    this.name = B.KHR_LIGHTS_PUNCTUAL;
    this.cache = {
      refs: {},
      uses: {},
    };
  }
  _markDefs() {
    const A = this.parser;
    const e = this.parser.json.nodes || [];
    for (let t = 0, n = e.length; t < n; t++) {
      const n = e[t];
      if (
        n.extensions &&
        n.extensions[this.name] &&
        n.extensions[this.name].light !== undefined
      ) {
        A._addNodeRef(this.cache, n.extensions[this.name].light);
      }
    }
  }
  _loadLight(A) {
    const e = this.parser;
    const t = "light:" + A;
    let i = e.cache.get(t);
    if (i) {
      return i;
    }
    const r = e.json;
    const o = (((r.extensions && r.extensions[this.name]) || {}).lights || [])[
      A
    ];
    let s;
    const a = new n.Color(16777215);
    if (o.color !== undefined) {
      a.fromArray(o.color);
    }
    const B = o.range !== undefined ? o.range : 0;
    switch (o.type) {
      case "directional":
        s = new n.DirectionalLight(a);
        s.target.position.set(0, 0, -1);
        s.add(s.target);
        break;
      case "point":
        s = new n.PointLight(a);
        s.distance = B;
        break;
      case "spot":
        s = new n.SpotLight(a);
        s.distance = B;
        o.spot = o.spot || {};
        o.spot.innerConeAngle =
          o.spot.innerConeAngle !== undefined ? o.spot.innerConeAngle : 0;
        o.spot.outerConeAngle =
          o.spot.outerConeAngle !== undefined
            ? o.spot.outerConeAngle
            : Math.PI / 4;
        s.angle = o.spot.outerConeAngle;
        s.penumbra = 1 - o.spot.innerConeAngle / o.spot.outerConeAngle;
        s.target.position.set(0, 0, -1);
        s.add(s.target);
        break;
      default:
        throw new Error("THREE.GLTFLoader: Unexpected light type: " + o.type);
    }
    s.position.set(0, 0, 0);
    s.decay = 2;
    K(s, o);
    if (o.intensity !== undefined) {
      s.intensity = o.intensity;
    }
    s.name = e.createUniqueName(o.name || "light_" + A);
    i = Promise.resolve(s);
    e.cache.add(t, i);
    return i;
  }
  getDependency(A, e) {
    if (A === "light") {
      return this._loadLight(e);
    }
  }
  createNodeAttachment(A) {
    const e = this;
    const t = this.parser;
    const n = t.json.nodes[A];
    const i = ((n.extensions && n.extensions[this.name]) || {}).light;
    if (i === undefined) {
      return null;
    } else {
      return this._loadLight(i).then(function (A) {
        return t._getNodeRef(e.cache, i, A);
      });
    }
  }
}
class g {
  constructor() {
    this.name = B.KHR_MATERIALS_UNLIT;
  }
  getMaterialType() {
    return n.MeshBasicMaterial;
  }
  extendParams(A, e, t) {
    const i = [];
    A.color = new n.Color(1, 1, 1);
    A.opacity = 1;
    const r = e.pbrMetallicRoughness;
    if (r) {
      if (Array.isArray(r.baseColorFactor)) {
        const e = r.baseColorFactor;
        A.color.fromArray(e);
        A.opacity = e[3];
      }
      if (r.baseColorTexture !== undefined) {
        i.push(t.assignTexture(A, "map", r.baseColorTexture, n.SRGBColorSpace));
      }
    }
    return Promise.all(i);
  }
}
class E {
  constructor(A) {
    this.parser = A;
    this.name = B.KHR_MATERIALS_EMISSIVE_STRENGTH;
  }
  extendMaterialParams(A, e) {
    const t = this.parser.json.materials[A];
    if (!t.extensions || !t.extensions[this.name]) {
      return Promise.resolve();
    }
    const n = t.extensions[this.name].emissiveStrength;
    if (n !== undefined) {
      e.emissiveIntensity = n;
    }
    return Promise.resolve();
  }
}
class Q {
  constructor(A) {
    this.parser = A;
    this.name = B.KHR_MATERIALS_CLEARCOAT;
  }
  getMaterialType(A) {
    const e = this.parser.json.materials[A];
    if (e.extensions && e.extensions[this.name]) {
      return n.MeshPhysicalMaterial;
    } else {
      return null;
    }
  }
  extendMaterialParams(A, e) {
    const t = this.parser;
    const i = t.json.materials[A];
    if (!i.extensions || !i.extensions[this.name]) {
      return Promise.resolve();
    }
    const r = [];
    const o = i.extensions[this.name];
    if (o.clearcoatFactor !== undefined) {
      e.clearcoat = o.clearcoatFactor;
    }
    if (o.clearcoatTexture !== undefined) {
      r.push(t.assignTexture(e, "clearcoatMap", o.clearcoatTexture));
    }
    if (o.clearcoatRoughnessFactor !== undefined) {
      e.clearcoatRoughness = o.clearcoatRoughnessFactor;
    }
    if (o.clearcoatRoughnessTexture !== undefined) {
      r.push(
        t.assignTexture(
          e,
          "clearcoatRoughnessMap",
          o.clearcoatRoughnessTexture,
        ),
      );
    }
    if (
      o.clearcoatNormalTexture !== undefined &&
      (r.push(
        t.assignTexture(e, "clearcoatNormalMap", o.clearcoatNormalTexture),
      ),
      o.clearcoatNormalTexture.scale !== undefined)
    ) {
      const A = o.clearcoatNormalTexture.scale;
      e.clearcoatNormalScale = new n.Vector2(A, A);
    }
    return Promise.all(r);
  }
}
class u {
  constructor(A) {
    this.parser = A;
    this.name = B.KHR_MATERIALS_IRIDESCENCE;
  }
  getMaterialType(A) {
    const e = this.parser.json.materials[A];
    if (e.extensions && e.extensions[this.name]) {
      return n.MeshPhysicalMaterial;
    } else {
      return null;
    }
  }
  extendMaterialParams(A, e) {
    const t = this.parser;
    const n = t.json.materials[A];
    if (!n.extensions || !n.extensions[this.name]) {
      return Promise.resolve();
    }
    const i = [];
    const r = n.extensions[this.name];
    if (r.iridescenceFactor !== undefined) {
      e.iridescence = r.iridescenceFactor;
    }
    if (r.iridescenceTexture !== undefined) {
      i.push(t.assignTexture(e, "iridescenceMap", r.iridescenceTexture));
    }
    if (r.iridescenceIor !== undefined) {
      e.iridescenceIOR = r.iridescenceIor;
    }
    if (e.iridescenceThicknessRange === undefined) {
      e.iridescenceThicknessRange = [100, 400];
    }
    if (r.iridescenceThicknessMinimum !== undefined) {
      e.iridescenceThicknessRange[0] = r.iridescenceThicknessMinimum;
    }
    if (r.iridescenceThicknessMaximum !== undefined) {
      e.iridescenceThicknessRange[1] = r.iridescenceThicknessMaximum;
    }
    if (r.iridescenceThicknessTexture !== undefined) {
      i.push(
        t.assignTexture(
          e,
          "iridescenceThicknessMap",
          r.iridescenceThicknessTexture,
        ),
      );
    }
    return Promise.all(i);
  }
}
class l {
  constructor(A) {
    this.parser = A;
    this.name = B.KHR_MATERIALS_SHEEN;
  }
  getMaterialType(A) {
    const e = this.parser.json.materials[A];
    if (e.extensions && e.extensions[this.name]) {
      return n.MeshPhysicalMaterial;
    } else {
      return null;
    }
  }
  extendMaterialParams(A, e) {
    const t = this.parser;
    const i = t.json.materials[A];
    if (!i.extensions || !i.extensions[this.name]) {
      return Promise.resolve();
    }
    const r = [];
    e.sheenColor = new n.Color(0, 0, 0);
    e.sheenRoughness = 0;
    e.sheen = 1;
    const o = i.extensions[this.name];
    if (o.sheenColorFactor !== undefined) {
      e.sheenColor.fromArray(o.sheenColorFactor);
    }
    if (o.sheenRoughnessFactor !== undefined) {
      e.sheenRoughness = o.sheenRoughnessFactor;
    }
    if (o.sheenColorTexture !== undefined) {
      r.push(
        t.assignTexture(
          e,
          "sheenColorMap",
          o.sheenColorTexture,
          n.SRGBColorSpace,
        ),
      );
    }
    if (o.sheenRoughnessTexture !== undefined) {
      r.push(t.assignTexture(e, "sheenRoughnessMap", o.sheenRoughnessTexture));
    }
    return Promise.all(r);
  }
}
class h {
  constructor(A) {
    this.parser = A;
    this.name = B.KHR_MATERIALS_TRANSMISSION;
  }
  getMaterialType(A) {
    const e = this.parser.json.materials[A];
    if (e.extensions && e.extensions[this.name]) {
      return n.MeshPhysicalMaterial;
    } else {
      return null;
    }
  }
  extendMaterialParams(A, e) {
    const t = this.parser;
    const n = t.json.materials[A];
    if (!n.extensions || !n.extensions[this.name]) {
      return Promise.resolve();
    }
    const i = [];
    const r = n.extensions[this.name];
    if (r.transmissionFactor !== undefined) {
      e.transmission = r.transmissionFactor;
    }
    if (r.transmissionTexture !== undefined) {
      i.push(t.assignTexture(e, "transmissionMap", r.transmissionTexture));
    }
    return Promise.all(i);
  }
}
class w {
  constructor(A) {
    this.parser = A;
    this.name = B.KHR_MATERIALS_VOLUME;
  }
  getMaterialType(A) {
    const e = this.parser.json.materials[A];
    if (e.extensions && e.extensions[this.name]) {
      return n.MeshPhysicalMaterial;
    } else {
      return null;
    }
  }
  extendMaterialParams(A, e) {
    const t = this.parser;
    const i = t.json.materials[A];
    if (!i.extensions || !i.extensions[this.name]) {
      return Promise.resolve();
    }
    const r = [];
    const o = i.extensions[this.name];
    e.thickness = o.thicknessFactor !== undefined ? o.thicknessFactor : 0;
    if (o.thicknessTexture !== undefined) {
      r.push(t.assignTexture(e, "thicknessMap", o.thicknessTexture));
    }
    e.attenuationDistance = o.attenuationDistance || Infinity;
    const s = o.attenuationColor || [1, 1, 1];
    e.attenuationColor = new n.Color(s[0], s[1], s[2]);
    return Promise.all(r);
  }
}
class C {
  constructor(A) {
    this.parser = A;
    this.name = B.KHR_MATERIALS_IOR;
  }
  getMaterialType(A) {
    const e = this.parser.json.materials[A];
    if (e.extensions && e.extensions[this.name]) {
      return n.MeshPhysicalMaterial;
    } else {
      return null;
    }
  }
  extendMaterialParams(A, e) {
    const t = this.parser.json.materials[A];
    if (!t.extensions || !t.extensions[this.name]) {
      return Promise.resolve();
    }
    const n = t.extensions[this.name];
    e.ior = n.ior !== undefined ? n.ior : 1.5;
    return Promise.resolve();
  }
}
class I {
  constructor(A) {
    this.parser = A;
    this.name = B.KHR_MATERIALS_SPECULAR;
  }
  getMaterialType(A) {
    const e = this.parser.json.materials[A];
    if (e.extensions && e.extensions[this.name]) {
      return n.MeshPhysicalMaterial;
    } else {
      return null;
    }
  }
  extendMaterialParams(A, e) {
    const t = this.parser;
    const i = t.json.materials[A];
    if (!i.extensions || !i.extensions[this.name]) {
      return Promise.resolve();
    }
    const r = [];
    const o = i.extensions[this.name];
    e.specularIntensity = o.specularFactor !== undefined ? o.specularFactor : 1;
    if (o.specularTexture !== undefined) {
      r.push(t.assignTexture(e, "specularIntensityMap", o.specularTexture));
    }
    const s = o.specularColorFactor || [1, 1, 1];
    e.specularColor = new n.Color(s[0], s[1], s[2]);
    if (o.specularColorTexture !== undefined) {
      r.push(
        t.assignTexture(
          e,
          "specularColorMap",
          o.specularColorTexture,
          n.SRGBColorSpace,
        ),
      );
    }
    return Promise.all(r);
  }
}
class M {
  constructor(A) {
    this.parser = A;
    this.name = B.KHR_MATERIALS_ANISOTROPY;
  }
  getMaterialType(A) {
    const e = this.parser.json.materials[A];
    if (e.extensions && e.extensions[this.name]) {
      return n.MeshPhysicalMaterial;
    } else {
      return null;
    }
  }
  extendMaterialParams(A, e) {
    const t = this.parser;
    const n = t.json.materials[A];
    if (!n.extensions || !n.extensions[this.name]) {
      return Promise.resolve();
    }
    const i = [];
    const r = n.extensions[this.name];
    if (r.anisotropyStrength !== undefined) {
      e.anisotropy = r.anisotropyStrength;
    }
    if (r.anisotropyRotation !== undefined) {
      e.anisotropyRotation = r.anisotropyRotation;
    }
    if (r.anisotropyTexture !== undefined) {
      i.push(t.assignTexture(e, "anisotropyMap", r.anisotropyTexture));
    }
    return Promise.all(i);
  }
}
class d {
  constructor(A) {
    this.parser = A;
    this.name = B.KHR_TEXTURE_BASISU;
  }
  loadTexture(A) {
    const e = this.parser;
    const t = e.json;
    const n = t.textures[A];
    if (!n.extensions || !n.extensions[this.name]) {
      return null;
    }
    const i = n.extensions[this.name];
    const r = e.options.ktx2Loader;
    if (!r) {
      if (
        t.extensionsRequired &&
        t.extensionsRequired.indexOf(this.name) >= 0
      ) {
        throw new Error(
          "THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures",
        );
      }
      return null;
    }
    return e.loadTextureImage(A, i.source, r);
  }
}
class p {
  constructor(A) {
    this.parser = A;
    this.name = B.EXT_TEXTURE_WEBP;
    this.isSupported = null;
  }
  loadTexture(A) {
    const e = this.name;
    const t = this.parser;
    const n = t.json;
    const i = n.textures[A];
    if (!i.extensions || !i.extensions[e]) {
      return null;
    }
    const r = i.extensions[e];
    const o = n.images[r.source];
    let s = t.textureLoader;
    if (o.uri) {
      const A = t.options.manager.getHandler(o.uri);
      if (A !== null) {
        s = A;
      }
    }
    return this.detectSupport().then(function (i) {
      if (i) {
        return t.loadTextureImage(A, r.source, s);
      }
      if (n.extensionsRequired && n.extensionsRequired.indexOf(e) >= 0) {
        throw new Error(
          "THREE.GLTFLoader: WebP required by asset but unsupported.",
        );
      }
      return t.loadTexture(A);
    });
  }
  detectSupport() {
    this.isSupported ||= new Promise(function (A) {
      const e = new Image();
      e.src =
        "data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA";
      e.onload = e.onerror = function () {
        A(e.height === 1);
      };
    });
    return this.isSupported;
  }
}
class m {
  constructor(A) {
    this.parser = A;
    this.name = B.EXT_TEXTURE_AVIF;
    this.isSupported = null;
  }
  loadTexture(A) {
    const e = this.name;
    const t = this.parser;
    const n = t.json;
    const i = n.textures[A];
    if (!i.extensions || !i.extensions[e]) {
      return null;
    }
    const r = i.extensions[e];
    const o = n.images[r.source];
    let s = t.textureLoader;
    if (o.uri) {
      const A = t.options.manager.getHandler(o.uri);
      if (A !== null) {
        s = A;
      }
    }
    return this.detectSupport().then(function (i) {
      if (i) {
        return t.loadTextureImage(A, r.source, s);
      }
      if (n.extensionsRequired && n.extensionsRequired.indexOf(e) >= 0) {
        throw new Error(
          "THREE.GLTFLoader: AVIF required by asset but unsupported.",
        );
      }
      return t.loadTexture(A);
    });
  }
  detectSupport() {
    this.isSupported ||= new Promise(function (A) {
      const e = new Image();
      e.src =
        "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=";
      e.onload = e.onerror = function () {
        A(e.height === 1);
      };
    });
    return this.isSupported;
  }
}
class f {
  constructor(A) {
    this.name = B.EXT_MESHOPT_COMPRESSION;
    this.parser = A;
  }
  loadBufferView(A) {
    const e = this.parser.json;
    const t = e.bufferViews[A];
    if (t.extensions && t.extensions[this.name]) {
      const A = t.extensions[this.name];
      const n = this.parser.getDependency("buffer", A.buffer);
      const i = this.parser.options.meshoptDecoder;
      if (!i || !i.supported) {
        if (
          e.extensionsRequired &&
          e.extensionsRequired.indexOf(this.name) >= 0
        ) {
          throw new Error(
            "THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files",
          );
        }
        return null;
      }
      return n.then(function (e) {
        const t = A.byteOffset || 0;
        const n = A.byteLength || 0;
        const r = A.count;
        const o = A.byteStride;
        const s = new Uint8Array(e, t, n);
        if (i.decodeGltfBufferAsync) {
          return i
            .decodeGltfBufferAsync(r, o, s, A.mode, A.filter)
            .then(function (A) {
              return A.buffer;
            });
        } else {
          return i.ready.then(function () {
            const e = new ArrayBuffer(r * o);
            i.decodeGltfBuffer(new Uint8Array(e), r, o, s, A.mode, A.filter);
            return e;
          });
        }
      });
    }
    return null;
  }
}
class F {
  constructor(A) {
    this.name = B.EXT_MESH_GPU_INSTANCING;
    this.parser = A;
  }
  createNodeMesh(A) {
    const e = this.parser.json;
    const t = e.nodes[A];
    if (!t.extensions || !t.extensions[this.name] || t.mesh === undefined) {
      return null;
    }
    const i = e.meshes[t.mesh];
    for (const A of i.primitives) {
      if (
        A.mode !== S.TRIANGLES &&
        A.mode !== S.TRIANGLE_STRIP &&
        A.mode !== S.TRIANGLE_FAN &&
        A.mode !== undefined
      ) {
        return null;
      }
    }
    const r = t.extensions[this.name].attributes;
    const o = [];
    const s = {};
    for (const A in r) {
      o.push(
        this.parser.getDependency("accessor", r[A]).then((e) => {
          s[A] = e;
          return s[A];
        }),
      );
    }
    if (o.length < 1) {
      return null;
    } else {
      o.push(this.parser.createNodeMesh(A));
      return Promise.all(o).then((A) => {
        const e = A.pop();
        const t = e.isGroup ? e.children : [e];
        const i = A[0].count;
        const r = [];
        for (const A of t) {
          const e = new n.Matrix4();
          const t = new n.Vector3();
          const o = new n.Quaternion();
          const a = new n.Vector3(1, 1, 1);
          const B = new n.InstancedMesh(A.geometry, A.material, i);
          for (let A = 0; A < i; A++) {
            if (s.TRANSLATION) {
              t.fromBufferAttribute(s.TRANSLATION, A);
            }
            if (s.ROTATION) {
              o.fromBufferAttribute(s.ROTATION, A);
            }
            if (s.SCALE) {
              a.fromBufferAttribute(s.SCALE, A);
            }
            B.setMatrixAt(A, e.compose(t, o, a));
          }
          for (const e in s) {
            if (e !== "TRANSLATION" && e !== "ROTATION" && e !== "SCALE") {
              A.geometry.setAttribute(e, s[e]);
            }
          }
          n.Object3D.prototype.copy.call(B, A);
          this.parser.assignFinalMaterial(B);
          r.push(B);
        }
        if (e.isGroup) {
          e.clear();
          e.add(...r);
          return e;
        } else {
          return r[0];
        }
      });
    }
  }
}
const D = "glTF";
const Y = 1313821514;
const N = 5130562;
class y {
  constructor(A) {
    this.name = B.KHR_BINARY_GLTF;
    this.content = null;
    this.body = null;
    const e = new DataView(A, 0, 12);
    const t = new TextDecoder();
    this.header = {
      magic: t.decode(new Uint8Array(A.slice(0, 4))),
      version: e.getUint32(4, true),
      length: e.getUint32(8, true),
    };
    if (this.header.magic !== D) {
      throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
    }
    if (this.header.version < 2) {
      throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
    }
    const n = this.header.length - 12;
    const i = new DataView(A, 12);
    let r = 0;
    while (r < n) {
      const e = i.getUint32(r, true);
      r += 4;
      const n = i.getUint32(r, true);
      r += 4;
      if (n === Y) {
        const n = new Uint8Array(A, 12 + r, e);
        this.content = t.decode(n);
      } else if (n === N) {
        const t = 12 + r;
        this.body = A.slice(t, t + e);
      }
      r += e;
    }
    if (this.content === null) {
      throw new Error("THREE.GLTFLoader: JSON content not found.");
    }
  }
}
class U {
  constructor(A, e) {
    if (!e) {
      throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
    }
    this.name = B.KHR_DRACO_MESH_COMPRESSION;
    this.json = A;
    this.dracoLoader = e;
    this.dracoLoader.preload();
  }
  decodePrimitive(A, e) {
    const t = this.json;
    const n = this.dracoLoader;
    const i = A.extensions[this.name].bufferView;
    const r = A.extensions[this.name].attributes;
    const o = {};
    const s = {};
    const a = {};
    for (const A in r) {
      const e = J[A] || A.toLowerCase();
      o[e] = r[A];
    }
    for (const e in A.attributes) {
      const n = J[e] || e.toLowerCase();
      if (r[e] !== undefined) {
        const i = t.accessors[A.attributes[e]];
        const r = H[i.componentType];
        a[n] = r.name;
        s[n] = i.normalized === true;
      }
    }
    return e.getDependency("bufferView", i).then(function (A) {
      return new Promise(function (e) {
        n.decodeDracoFile(
          A,
          function (A) {
            for (const e in A.attributes) {
              const t = A.attributes[e];
              const n = s[e];
              if (n !== undefined) {
                t.normalized = n;
              }
            }
            e(A);
          },
          o,
          a,
        );
      });
    });
  }
}
class T {
  constructor() {
    this.name = B.KHR_TEXTURE_TRANSFORM;
  }
  extendTexture(A, e) {
    if (
      (e.texCoord !== undefined && e.texCoord !== A.channel) ||
      e.offset !== undefined ||
      e.rotation !== undefined ||
      e.scale !== undefined
    ) {
      A = A.clone();
      if (e.texCoord !== undefined) {
        A.channel = e.texCoord;
      }
      if (e.offset !== undefined) {
        A.offset.fromArray(e.offset);
      }
      if (e.rotation !== undefined) {
        A.rotation = e.rotation;
      }
      if (e.scale !== undefined) {
        A.repeat.fromArray(e.scale);
      }
      A.needsUpdate = true;
      return A;
    } else {
      return A;
    }
  }
}
class x {
  constructor() {
    this.name = B.KHR_MESH_QUANTIZATION;
  }
}
class R extends n.Interpolant {
  constructor(A, e, t, n) {
    super(A, e, t, n);
  }
  copySampleValue_(A) {
    const e = this.resultBuffer;
    const t = this.sampleValues;
    const n = this.valueSize;
    const i = A * n * 3 + n;
    for (let A = 0; A !== n; A++) {
      e[A] = t[i + A];
    }
    return e;
  }
  interpolate_(A, e, t, n) {
    const i = this.resultBuffer;
    const r = this.sampleValues;
    const o = this.valueSize;
    const s = o * 2;
    const a = o * 3;
    const B = n - e;
    const c = (t - e) / B;
    const g = c * c;
    const E = g * c;
    const Q = A * a;
    const u = Q - a;
    const l = E * -2 + g * 3;
    const h = E - g;
    const w = 1 - l;
    const C = h - g + c;
    for (let A = 0; A !== o; A++) {
      const e = r[u + A + o];
      const t = r[u + A + s] * B;
      const n = r[Q + A + o];
      const a = r[Q + A] * B;
      i[A] = w * e + C * t + l * n + h * a;
    }
    return i;
  }
}
const G = new n.Quaternion();
class b extends R {
  interpolate_(A, e, t, n) {
    const i = super.interpolate_(A, e, t, n);
    G.fromArray(i).normalize().toArray(i);
    return i;
  }
}
const S = {
  FLOAT: 5126,
  FLOAT_MAT3: 35675,
  FLOAT_MAT4: 35676,
  FLOAT_VEC2: 35664,
  FLOAT_VEC3: 35665,
  FLOAT_VEC4: 35666,
  LINEAR: 9729,
  REPEAT: 10497,
  SAMPLER_2D: 35678,
  POINTS: 0,
  LINES: 1,
  LINE_LOOP: 2,
  LINE_STRIP: 3,
  TRIANGLES: 4,
  TRIANGLE_STRIP: 5,
  TRIANGLE_FAN: 6,
  UNSIGNED_BYTE: 5121,
  UNSIGNED_SHORT: 5123,
};
const H = {
  5120: Int8Array,
  5121: Uint8Array,
  5122: Int16Array,
  5123: Uint16Array,
  5125: Uint32Array,
  5126: Float32Array,
};
const v = {
  9728: n.NearestFilter,
  9729: n.LinearFilter,
  9984: n.NearestMipmapNearestFilter,
  9985: n.LinearMipmapNearestFilter,
  9986: n.NearestMipmapLinearFilter,
  9987: n.LinearMipmapLinearFilter,
};
const k = {
  33071: n.ClampToEdgeWrapping,
  33648: n.MirroredRepeatWrapping,
  10497: n.RepeatWrapping,
};
const j = {
  SCALAR: 1,
  VEC2: 2,
  VEC3: 3,
  VEC4: 4,
  MAT2: 4,
  MAT3: 9,
  MAT4: 16,
};
const J = {
  POSITION: "position",
  NORMAL: "normal",
  TANGENT: "tangent",
  TEXCOORD_0: "uv",
  TEXCOORD_1: "uv1",
  TEXCOORD_2: "uv2",
  TEXCOORD_3: "uv3",
  COLOR_0: "color",
  WEIGHTS_0: "skinWeight",
  JOINTS_0: "skinIndex",
};
const z = {
  scale: "scale",
  translation: "position",
  rotation: "quaternion",
  weights: "morphTargetInfluences",
};
const L = {
  CUBICSPLINE: undefined,
  LINEAR: n.InterpolateLinear,
  STEP: n.InterpolateDiscrete,
};
const O = "OPAQUE";
const P = "MASK";
const V = "BLEND";
function W(A, e, t) {
  for (const n in t.extensions) {
    if (A[n] === undefined) {
      e.userData.gltfExtensions = e.userData.gltfExtensions || {};
      e.userData.gltfExtensions[n] = t.extensions[n];
    }
  }
}
function K(A, e) {
  if (e.extras !== undefined) {
    if (typeof e.extras == "object") {
      Object.assign(A.userData, e.extras);
    } else {
      console.warn(
        "THREE.GLTFLoader: Ignoring primitive type .extras, " + e.extras,
      );
    }
  }
}
function X(A, e) {
  A.updateMorphTargets();
  if (e.weights !== undefined) {
    for (let t = 0, n = e.weights.length; t < n; t++) {
      A.morphTargetInfluences[t] = e.weights[t];
    }
  }
  if (e.extras && Array.isArray(e.extras.targetNames)) {
    const t = e.extras.targetNames;
    if (A.morphTargetInfluences.length === t.length) {
      A.morphTargetDictionary = {};
      for (let e = 0, n = t.length; e < n; e++) {
        A.morphTargetDictionary[t[e]] = e;
      }
    } else {
      console.warn(
        "THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.",
      );
    }
  }
}
function _(A) {
  let e;
  const t = A.extensions && A.extensions[B.KHR_DRACO_MESH_COMPRESSION];
  e = t
    ? "draco:" + t.bufferView + ":" + t.indices + ":" + Z(t.attributes)
    : A.indices + ":" + Z(A.attributes) + ":" + A.mode;
  if (A.targets !== undefined) {
    for (let t = 0, n = A.targets.length; t < n; t++) {
      e += ":" + Z(A.targets[t]);
    }
  }
  return e;
}
function Z(A) {
  let e = "";
  const t = Object.keys(A).sort();
  for (let n = 0, i = t.length; n < i; n++) {
    e += t[n] + ":" + A[t[n]] + ";";
  }
  return e;
}
function q(A) {
  switch (A) {
    case Int8Array:
      return 1 / 127;
    case Uint8Array:
      return 1 / 255;
    case Int16Array:
      return 1 / 32767;
    case Uint16Array:
      return 1 / 65535;
    default:
      throw new Error(
        "THREE.GLTFLoader: Unsupported normalized accessor component type.",
      );
  }
}
const $ = new n.Matrix4();
class AA {
  constructor(A = {}, e = {}) {
    this.json = A;
    this.extensions = {};
    this.plugins = {};
    this.options = e;
    this.cache = new a();
    this.associations = new Map();
    this.primitiveCache = {};
    this.nodeCache = {};
    this.meshCache = {
      refs: {},
      uses: {},
    };
    this.cameraCache = {
      refs: {},
      uses: {},
    };
    this.lightCache = {
      refs: {},
      uses: {},
    };
    this.sourceCache = {};
    this.textureCache = {};
    this.nodeNamesUsed = {};
    let t = false;
    let i = false;
    let r = -1;
    if (typeof navigator != "undefined") {
      t = /^((?!chrome|android).)*safari/i.test(navigator.userAgent) === true;
      i = navigator.userAgent.indexOf("Firefox") > -1;
      r = i ? navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1] : -1;
    }
    if (typeof createImageBitmap == "undefined" || t || (i && r < 98)) {
      this.textureLoader = new n.TextureLoader(this.options.manager);
    } else {
      this.textureLoader = new n.ImageBitmapLoader(this.options.manager);
    }
    this.textureLoader.setCrossOrigin(this.options.crossOrigin);
    this.textureLoader.setRequestHeader(this.options.requestHeader);
    this.fileLoader = new n.FileLoader(this.options.manager);
    this.fileLoader.setResponseType("arraybuffer");
    if (this.options.crossOrigin === "use-credentials") {
      this.fileLoader.setWithCredentials(true);
    }
  }
  setExtensions(A) {
    this.extensions = A;
  }
  setPlugins(A) {
    this.plugins = A;
  }
  parse(A, e) {
    const t = this;
    const n = this.json;
    const i = this.extensions;
    this.cache.removeAll();
    this.nodeCache = {};
    this._invokeAll(function (A) {
      return A._markDefs && A._markDefs();
    });
    Promise.all(
      this._invokeAll(function (A) {
        return A.beforeRoot && A.beforeRoot();
      }),
    )
      .then(function () {
        return Promise.all([
          t.getDependencies("scene"),
          t.getDependencies("animation"),
          t.getDependencies("camera"),
        ]);
      })
      .then(function (e) {
        const r = {
          scene: e[0][n.scene || 0],
          scenes: e[0],
          animations: e[1],
          cameras: e[2],
          asset: n.asset,
          parser: t,
          userData: {},
        };
        W(i, r, n);
        K(r, n);
        Promise.all(
          t._invokeAll(function (A) {
            return A.afterRoot && A.afterRoot(r);
          }),
        ).then(function () {
          A(r);
        });
      })
      .catch(e);
  }
  _markDefs() {
    const A = this.json.nodes || [];
    const e = this.json.skins || [];
    const t = this.json.meshes || [];
    for (let t = 0, n = e.length; t < n; t++) {
      const n = e[t].joints;
      for (let e = 0, t = n.length; e < t; e++) {
        A[n[e]].isBone = true;
      }
    }
    for (let e = 0, n = A.length; e < n; e++) {
      const n = A[e];
      if (n.mesh !== undefined) {
        this._addNodeRef(this.meshCache, n.mesh);
        if (n.skin !== undefined) {
          t[n.mesh].isSkinnedMesh = true;
        }
      }
      if (n.camera !== undefined) {
        this._addNodeRef(this.cameraCache, n.camera);
      }
    }
  }
  _addNodeRef(A, e) {
    if (e !== undefined) {
      if (A.refs[e] === undefined) {
        A.refs[e] = A.uses[e] = 0;
      }
      A.refs[e]++;
    }
  }
  _getNodeRef(A, e, t) {
    if (A.refs[e] <= 1) {
      return t;
    }
    const n = t.clone();
    const i = (A, e) => {
      const t = this.associations.get(A);
      if (t != null) {
        this.associations.set(e, t);
      }
      for (const t of A.children.entries()) {
        var n = r(t, 2);
        const A = n[0];
        const o = n[1];
        i(o, e.children[A]);
      }
    };
    i(t, n);
    n.name += "_instance_" + A.uses[e]++;
    return n;
  }
  _invokeOne(A) {
    const e = Object.values(this.plugins);
    e.push(this);
    for (let t = 0; t < e.length; t++) {
      const n = A(e[t]);
      if (n) {
        return n;
      }
    }
    return null;
  }
  _invokeAll(A) {
    const e = Object.values(this.plugins);
    e.unshift(this);
    const t = [];
    for (let n = 0; n < e.length; n++) {
      const i = A(e[n]);
      if (i) {
        t.push(i);
      }
    }
    return t;
  }
  getDependency(A, e) {
    const t = A + ":" + e;
    let n = this.cache.get(t);
    if (!n) {
      switch (A) {
        case "scene":
          n = this.loadScene(e);
          break;
        case "node":
          n = this._invokeOne(function (A) {
            return A.loadNode && A.loadNode(e);
          });
          break;
        case "mesh":
          n = this._invokeOne(function (A) {
            return A.loadMesh && A.loadMesh(e);
          });
          break;
        case "accessor":
          n = this.loadAccessor(e);
          break;
        case "bufferView":
          n = this._invokeOne(function (A) {
            return A.loadBufferView && A.loadBufferView(e);
          });
          break;
        case "buffer":
          n = this.loadBuffer(e);
          break;
        case "material":
          n = this._invokeOne(function (A) {
            return A.loadMaterial && A.loadMaterial(e);
          });
          break;
        case "texture":
          n = this._invokeOne(function (A) {
            return A.loadTexture && A.loadTexture(e);
          });
          break;
        case "skin":
          n = this.loadSkin(e);
          break;
        case "animation":
          n = this._invokeOne(function (A) {
            return A.loadAnimation && A.loadAnimation(e);
          });
          break;
        case "camera":
          n = this.loadCamera(e);
          break;
        default:
          n = this._invokeOne(function (t) {
            return t != this && t.getDependency && t.getDependency(A, e);
          });
          if (!n) {
            throw new Error("Unknown type: " + A);
          }
      }
      this.cache.add(t, n);
    }
    return n;
  }
  getDependencies(A) {
    let e = this.cache.get(A);
    if (!e) {
      const t = this;
      const n = this.json[A + (A === "mesh" ? "es" : "s")] || [];
      e = Promise.all(
        n.map(function (e, n) {
          return t.getDependency(A, n);
        }),
      );
      this.cache.add(A, e);
    }
    return e;
  }
  loadBuffer(A) {
    const e = this.json.buffers[A];
    const t = this.fileLoader;
    if (e.type && e.type !== "arraybuffer") {
      throw new Error(
        "THREE.GLTFLoader: " + e.type + " buffer type is not supported.",
      );
    }
    if (e.uri === undefined && A === 0) {
      return Promise.resolve(this.extensions[B.KHR_BINARY_GLTF].body);
    }
    const i = this.options;
    return new Promise(function (A, r) {
      t.load(
        n.LoaderUtils.resolveURL(e.uri, i.path),
        A,
        undefined,
        function () {
          r(
            new Error(
              'THREE.GLTFLoader: Failed to load buffer "' + e.uri + '".',
            ),
          );
        },
      );
    });
  }
  loadBufferView(A) {
    const e = this.json.bufferViews[A];
    return this.getDependency("buffer", e.buffer).then(function (A) {
      const t = e.byteLength || 0;
      const n = e.byteOffset || 0;
      return A.slice(n, n + t);
    });
  }
  loadAccessor(A) {
    const e = this;
    const t = this.json;
    const i = this.json.accessors[A];
    if (i.bufferView === undefined && i.sparse === undefined) {
      const A = j[i.type];
      const e = H[i.componentType];
      const t = i.normalized === true;
      const r = new e(i.count * A);
      return Promise.resolve(new n.BufferAttribute(r, A, t));
    }
    const r = [];
    if (i.bufferView !== undefined) {
      r.push(this.getDependency("bufferView", i.bufferView));
    } else {
      r.push(null);
    }
    if (i.sparse !== undefined) {
      r.push(this.getDependency("bufferView", i.sparse.indices.bufferView));
      r.push(this.getDependency("bufferView", i.sparse.values.bufferView));
    }
    return Promise.all(r).then(function (A) {
      const r = A[0];
      const o = j[i.type];
      const s = H[i.componentType];
      const a = s.BYTES_PER_ELEMENT;
      const B = a * o;
      const c = i.byteOffset || 0;
      const g =
        i.bufferView !== undefined
          ? t.bufferViews[i.bufferView].byteStride
          : undefined;
      const E = i.normalized === true;
      let Q;
      let u;
      if (g && g !== B) {
        const A = Math.floor(c / g);
        const t =
          "InterleavedBuffer:" +
          i.bufferView +
          ":" +
          i.componentType +
          ":" +
          A +
          ":" +
          i.count;
        let B = e.cache.get(t);
        if (!B) {
          Q = new s(r, A * g, (i.count * g) / a);
          B = new n.InterleavedBuffer(Q, g / a);
          e.cache.add(t, B);
        }
        u = new n.InterleavedBufferAttribute(B, o, (c % g) / a, E);
      } else {
        Q = r === null ? new s(i.count * o) : new s(r, c, i.count * o);
        u = new n.BufferAttribute(Q, o, E);
      }
      if (i.sparse !== undefined) {
        const e = j.SCALAR;
        const t = H[i.sparse.indices.componentType];
        const a = i.sparse.indices.byteOffset || 0;
        const B = i.sparse.values.byteOffset || 0;
        const c = new t(A[1], a, i.sparse.count * e);
        const g = new s(A[2], B, i.sparse.count * o);
        if (r !== null) {
          u = new n.BufferAttribute(u.array.slice(), u.itemSize, u.normalized);
        }
        for (let A = 0, e = c.length; A < e; A++) {
          const e = c[A];
          u.setX(e, g[A * o]);
          if (o >= 2) {
            u.setY(e, g[A * o + 1]);
          }
          if (o >= 3) {
            u.setZ(e, g[A * o + 2]);
          }
          if (o >= 4) {
            u.setW(e, g[A * o + 3]);
          }
          if (o >= 5) {
            throw new Error(
              "THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.",
            );
          }
        }
      }
      return u;
    });
  }
  loadTexture(A) {
    const e = this.json;
    const t = this.options;
    const n = e.textures[A].source;
    const i = e.images[n];
    let r = this.textureLoader;
    if (i.uri) {
      const A = t.manager.getHandler(i.uri);
      if (A !== null) {
        r = A;
      }
    }
    return this.loadTextureImage(A, n, r);
  }
  loadTextureImage(A, e, t) {
    const i = this;
    const r = this.json;
    const o = r.textures[A];
    const s = r.images[e];
    const a = (s.uri || s.bufferView) + ":" + o.sampler;
    if (this.textureCache[a]) {
      return this.textureCache[a];
    }
    const B = this.loadImageSource(e, t)
      .then(function (e) {
        e.flipY = false;
        e.name = o.name || s.name || "";
        if (
          e.name === "" &&
          typeof s.uri == "string" &&
          s.uri.startsWith("data:image/") === false
        ) {
          e.name = s.uri;
        }
        const t = (r.samplers || {})[o.sampler] || {};
        e.magFilter = v[t.magFilter] || n.LinearFilter;
        e.minFilter = v[t.minFilter] || n.LinearMipmapLinearFilter;
        e.wrapS = k[t.wrapS] || n.RepeatWrapping;
        e.wrapT = k[t.wrapT] || n.RepeatWrapping;
        i.associations.set(e, {
          textures: A,
        });
        return e;
      })
      .catch(function () {
        return null;
      });
    this.textureCache[a] = B;
    return B;
  }
  loadImageSource(A, e) {
    const t = this;
    const i = this.json;
    const r = this.options;
    if (this.sourceCache[A] !== undefined) {
      return this.sourceCache[A].then((A) => A.clone());
    }
    const o = i.images[A];
    const s = self.URL || self.webkitURL;
    let a = o.uri || "";
    let B = false;
    if (o.bufferView !== undefined) {
      a = t.getDependency("bufferView", o.bufferView).then(function (A) {
        B = true;
        const e = new Blob([A], {
          type: o.mimeType,
        });
        a = s.createObjectURL(e);
        return a;
      });
    } else if (o.uri === undefined) {
      throw new Error(
        "THREE.GLTFLoader: Image " + A + " is missing URI and bufferView",
      );
    }
    const c = Promise.resolve(a)
      .then(function (A) {
        return new Promise(function (t, i) {
          let o = t;
          if (e.isImageBitmapLoader === true) {
            o = function (A) {
              const e = new n.Texture(A);
              e.needsUpdate = true;
              t(e);
            };
          }
          e.load(n.LoaderUtils.resolveURL(A, r.path), o, undefined, i);
        });
      })
      .then(function (A) {
        var e;
        if (B === true) {
          s.revokeObjectURL(a);
        }
        A.userData.mimeType =
          o.mimeType ||
          ((e = o.uri).search(/\.jpe?g($|\?)/i) > 0 ||
          e.search(/^data\:image\/jpeg/) === 0
            ? "image/jpeg"
            : e.search(/\.webp($|\?)/i) > 0 ||
                e.search(/^data\:image\/webp/) === 0
              ? "image/webp"
              : "image/png");
        return A;
      })
      .catch(function (A) {
        console.error("THREE.GLTFLoader: Couldn't load texture", a);
        throw A;
      });
    this.sourceCache[A] = c;
    return c;
  }
  assignTexture(A, e, t, n) {
    const i = this;
    return this.getDependency("texture", t.index).then(function (r) {
      if (!r) {
        return null;
      }
      if (t.texCoord !== undefined && t.texCoord > 0) {
        (r = r.clone()).channel = t.texCoord;
      }
      if (i.extensions[B.KHR_TEXTURE_TRANSFORM]) {
        const A =
          t.extensions !== undefined
            ? t.extensions[B.KHR_TEXTURE_TRANSFORM]
            : undefined;
        if (A) {
          const e = i.associations.get(r);
          r = i.extensions[B.KHR_TEXTURE_TRANSFORM].extendTexture(r, A);
          i.associations.set(r, e);
        }
      }
      if (n !== undefined) {
        r.colorSpace = n;
      }
      A[e] = r;
      return r;
    });
  }
  assignFinalMaterial(A) {
    const e = A.geometry;
    let t = A.material;
    const i = e.attributes.tangent === undefined;
    const r = e.attributes.color !== undefined;
    const o = e.attributes.normal === undefined;
    if (A.isPoints) {
      const A = "PointsMaterial:" + t.uuid;
      let e = this.cache.get(A);
      if (!e) {
        e = new n.PointsMaterial();
        n.Material.prototype.copy.call(e, t);
        e.color.copy(t.color);
        e.map = t.map;
        e.sizeAttenuation = false;
        this.cache.add(A, e);
      }
      t = e;
    } else if (A.isLine) {
      const A = "LineBasicMaterial:" + t.uuid;
      let e = this.cache.get(A);
      if (!e) {
        e = new n.LineBasicMaterial();
        n.Material.prototype.copy.call(e, t);
        e.color.copy(t.color);
        e.map = t.map;
        this.cache.add(A, e);
      }
      t = e;
    }
    if (i || r || o) {
      let A = "ClonedMaterial:" + t.uuid + ":";
      if (i) {
        A += "derivative-tangents:";
      }
      if (r) {
        A += "vertex-colors:";
      }
      if (o) {
        A += "flat-shading:";
      }
      let e = this.cache.get(A);
      if (!e) {
        e = t.clone();
        if (r) {
          e.vertexColors = true;
        }
        if (o) {
          e.flatShading = true;
        }
        if (i) {
          if (e.normalScale) {
            e.normalScale.y *= -1;
          }
          if (e.clearcoatNormalScale) {
            e.clearcoatNormalScale.y *= -1;
          }
        }
        this.cache.add(A, e);
        this.associations.set(e, this.associations.get(t));
      }
      t = e;
    }
    A.material = t;
  }
  getMaterialType() {
    return n.MeshStandardMaterial;
  }
  loadMaterial(A) {
    const e = this;
    const t = this.json;
    const i = this.extensions;
    const r = t.materials[A];
    let o;
    const s = {};
    const a = [];
    if ((r.extensions || {})[B.KHR_MATERIALS_UNLIT]) {
      const A = i[B.KHR_MATERIALS_UNLIT];
      o = A.getMaterialType();
      a.push(A.extendParams(s, r, e));
    } else {
      const t = r.pbrMetallicRoughness || {};
      s.color = new n.Color(1, 1, 1);
      s.opacity = 1;
      if (Array.isArray(t.baseColorFactor)) {
        const A = t.baseColorFactor;
        s.color.fromArray(A);
        s.opacity = A[3];
      }
      if (t.baseColorTexture !== undefined) {
        a.push(e.assignTexture(s, "map", t.baseColorTexture, n.SRGBColorSpace));
      }
      s.metalness = t.metallicFactor !== undefined ? t.metallicFactor : 1;
      s.roughness = t.roughnessFactor !== undefined ? t.roughnessFactor : 1;
      if (t.metallicRoughnessTexture !== undefined) {
        a.push(e.assignTexture(s, "metalnessMap", t.metallicRoughnessTexture));
        a.push(e.assignTexture(s, "roughnessMap", t.metallicRoughnessTexture));
      }
      o = this._invokeOne(function (e) {
        return e.getMaterialType && e.getMaterialType(A);
      });
      a.push(
        Promise.all(
          this._invokeAll(function (e) {
            return e.extendMaterialParams && e.extendMaterialParams(A, s);
          }),
        ),
      );
    }
    if (r.doubleSided === true) {
      s.side = n.DoubleSide;
    }
    const c = r.alphaMode || O;
    if (c === V) {
      s.transparent = true;
      s.depthWrite = false;
    } else {
      s.transparent = false;
      if (c === P) {
        s.alphaTest = r.alphaCutoff !== undefined ? r.alphaCutoff : 0.5;
      }
    }
    if (
      r.normalTexture !== undefined &&
      o !== n.MeshBasicMaterial &&
      (a.push(e.assignTexture(s, "normalMap", r.normalTexture)),
      (s.normalScale = new n.Vector2(1, 1)),
      r.normalTexture.scale !== undefined)
    ) {
      const A = r.normalTexture.scale;
      s.normalScale.set(A, A);
    }
    if (r.occlusionTexture !== undefined && o !== n.MeshBasicMaterial) {
      a.push(e.assignTexture(s, "aoMap", r.occlusionTexture));
      if (r.occlusionTexture.strength !== undefined) {
        s.aoMapIntensity = r.occlusionTexture.strength;
      }
    }
    if (r.emissiveFactor !== undefined && o !== n.MeshBasicMaterial) {
      s.emissive = new n.Color().fromArray(r.emissiveFactor);
    }
    if (r.emissiveTexture !== undefined && o !== n.MeshBasicMaterial) {
      a.push(
        e.assignTexture(s, "emissiveMap", r.emissiveTexture, n.SRGBColorSpace),
      );
    }
    return Promise.all(a).then(function () {
      const t = new o(s);
      if (r.name) {
        t.name = r.name;
      }
      K(t, r);
      e.associations.set(t, {
        materials: A,
      });
      if (r.extensions) {
        W(i, t, r);
      }
      return t;
    });
  }
  createUniqueName(A) {
    const e = n.PropertyBinding.sanitizeNodeName(A || "");
    if (e in this.nodeNamesUsed) {
      return e + "_" + ++this.nodeNamesUsed[e];
    } else {
      this.nodeNamesUsed[e] = 0;
      return e;
    }
  }
  loadGeometries(A) {
    const e = this;
    const t = this.extensions;
    const i = this.primitiveCache;
    function r(A) {
      return t[B.KHR_DRACO_MESH_COMPRESSION]
        .decodePrimitive(A, e)
        .then(function (t) {
          return eA(t, A, e);
        });
    }
    const o = [];
    for (let t = 0, s = A.length; t < s; t++) {
      const s = A[t];
      const a = _(s);
      const c = i[a];
      if (c) {
        o.push(c.promise);
      } else {
        let A;
        A =
          s.extensions && s.extensions[B.KHR_DRACO_MESH_COMPRESSION]
            ? r(s)
            : eA(new n.BufferGeometry(), s, e);
        i[a] = {
          primitive: s,
          promise: A,
        };
        o.push(A);
      }
    }
    return Promise.all(o);
  }
  loadMesh(A) {
    const e = this;
    const t = this.json;
    const r = this.extensions;
    const o = t.meshes[A];
    const s = o.primitives;
    const a = [];
    for (let A = 0, e = s.length; A < e; A++) {
      const e =
        s[A].material === undefined
          ? ((B = this.cache).DefaultMaterial === undefined &&
              (B.DefaultMaterial = new n.MeshStandardMaterial({
                color: 16777215,
                emissive: 0,
                metalness: 1,
                roughness: 1,
                transparent: false,
                depthTest: true,
                side: n.FrontSide,
              })),
            B.DefaultMaterial)
          : this.getDependency("material", s[A].material);
      a.push(e);
    }
    var B;
    a.push(e.loadGeometries(s));
    return Promise.all(a).then(function (t) {
      const a = t.slice(0, t.length - 1);
      const B = t[t.length - 1];
      const c = [];
      for (let t = 0, g = B.length; t < g; t++) {
        const g = B[t];
        const E = s[t];
        let Q;
        const u = a[t];
        if (
          E.mode === S.TRIANGLES ||
          E.mode === S.TRIANGLE_STRIP ||
          E.mode === S.TRIANGLE_FAN ||
          E.mode === undefined
        ) {
          Q =
            o.isSkinnedMesh === true
              ? new n.SkinnedMesh(g, u)
              : new n.Mesh(g, u);
          if (Q.isSkinnedMesh === true) {
            Q.normalizeSkinWeights();
          }
          if (E.mode === S.TRIANGLE_STRIP) {
            Q.geometry = Object(i.toTrianglesDrawMode)(
              Q.geometry,
              n.TriangleStripDrawMode,
            );
          } else if (E.mode === S.TRIANGLE_FAN) {
            Q.geometry = Object(i.toTrianglesDrawMode)(
              Q.geometry,
              n.TriangleFanDrawMode,
            );
          }
        } else if (E.mode === S.LINES) {
          Q = new n.LineSegments(g, u);
        } else if (E.mode === S.LINE_STRIP) {
          Q = new n.Line(g, u);
        } else if (E.mode === S.LINE_LOOP) {
          Q = new n.LineLoop(g, u);
        } else {
          if (E.mode !== S.POINTS) {
            throw new Error(
              "THREE.GLTFLoader: Primitive mode unsupported: " + E.mode,
            );
          }
          Q = new n.Points(g, u);
        }
        if (Object.keys(Q.geometry.morphAttributes).length > 0) {
          X(Q, o);
        }
        Q.name = e.createUniqueName(o.name || "mesh_" + A);
        K(Q, o);
        if (E.extensions) {
          W(r, Q, E);
        }
        e.assignFinalMaterial(Q);
        c.push(Q);
      }
      for (let t = 0, n = c.length; t < n; t++) {
        e.associations.set(c[t], {
          meshes: A,
          primitives: t,
        });
      }
      if (c.length === 1) {
        if (o.extensions) {
          W(r, c[0], o);
        }
        return c[0];
      }
      const g = new n.Group();
      if (o.extensions) {
        W(r, g, o);
      }
      e.associations.set(g, {
        meshes: A,
      });
      for (let A = 0, e = c.length; A < e; A++) {
        g.add(c[A]);
      }
      return g;
    });
  }
  loadCamera(A) {
    let e;
    const t = this.json.cameras[A];
    const i = t[t.type];
    if (i) {
      if (t.type === "perspective") {
        e = new n.PerspectiveCamera(
          n.MathUtils.radToDeg(i.yfov),
          i.aspectRatio || 1,
          i.znear || 1,
          i.zfar || 2000000,
        );
      } else if (t.type === "orthographic") {
        e = new n.OrthographicCamera(
          -i.xmag,
          i.xmag,
          i.ymag,
          -i.ymag,
          i.znear,
          i.zfar,
        );
      }
      if (t.name) {
        e.name = this.createUniqueName(t.name);
      }
      K(e, t);
      return Promise.resolve(e);
    }
    console.warn("THREE.GLTFLoader: Missing camera parameters.");
  }
  loadSkin(A) {
    const e = this.json.skins[A];
    const t = [];
    for (let A = 0, n = e.joints.length; A < n; A++) {
      t.push(this._loadNodeShallow(e.joints[A]));
    }
    if (e.inverseBindMatrices !== undefined) {
      t.push(this.getDependency("accessor", e.inverseBindMatrices));
    } else {
      t.push(null);
    }
    return Promise.all(t).then(function (A) {
      const t = A.pop();
      const i = A;
      const r = [];
      const o = [];
      for (let A = 0, s = i.length; A < s; A++) {
        const s = i[A];
        if (s) {
          r.push(s);
          const e = new n.Matrix4();
          if (t !== null) {
            e.fromArray(t.array, A * 16);
          }
          o.push(e);
        } else {
          console.warn(
            'THREE.GLTFLoader: Joint "%s" could not be found.',
            e.joints[A],
          );
        }
      }
      return new n.Skeleton(r, o);
    });
  }
  loadAnimation(A) {
    const e = this.json.animations[A];
    const t = e.name ? e.name : "animation_" + A;
    const i = [];
    const r = [];
    const o = [];
    const s = [];
    const a = [];
    for (let A = 0, t = e.channels.length; A < t; A++) {
      const t = e.channels[A];
      const n = e.samplers[t.sampler];
      const B = t.target;
      const c = B.node;
      const g = e.parameters !== undefined ? e.parameters[n.input] : n.input;
      const E = e.parameters !== undefined ? e.parameters[n.output] : n.output;
      if (B.node !== undefined) {
        i.push(this.getDependency("node", c));
        r.push(this.getDependency("accessor", g));
        o.push(this.getDependency("accessor", E));
        s.push(n);
        a.push(B);
      }
    }
    return Promise.all([
      Promise.all(i),
      Promise.all(r),
      Promise.all(o),
      Promise.all(s),
      Promise.all(a),
    ]).then(function (A) {
      const e = A[0];
      const i = A[1];
      const r = A[2];
      const o = A[3];
      const s = A[4];
      const a = [];
      for (let A = 0, t = e.length; A < t; A++) {
        const t = e[A];
        const B = i[A];
        const c = r[A];
        const g = o[A];
        const E = s[A];
        if (t === undefined) {
          continue;
        }
        let Q;
        t.updateMatrix();
        switch (z[E.path]) {
          case z.weights:
            Q = n.NumberKeyframeTrack;
            break;
          case z.rotation:
            Q = n.QuaternionKeyframeTrack;
            break;
          case z.position:
          case z.scale:
          default:
            Q = n.VectorKeyframeTrack;
        }
        const u = t.name ? t.name : t.uuid;
        const l =
          g.interpolation !== undefined
            ? L[g.interpolation]
            : n.InterpolateLinear;
        const h = [];
        if (z[E.path] === z.weights) {
          t.traverse(function (A) {
            if (A.morphTargetInfluences) {
              h.push(A.name ? A.name : A.uuid);
            }
          });
        } else {
          h.push(u);
        }
        let w = c.array;
        if (c.normalized) {
          const A = q(w.constructor);
          const e = new Float32Array(w.length);
          for (let t = 0, n = w.length; t < n; t++) {
            e[t] = w[t] * A;
          }
          w = e;
        }
        for (let A = 0, e = h.length; A < e; A++) {
          const e = new Q(h[A] + "." + z[E.path], B.array, w, l);
          if (g.interpolation === "CUBICSPLINE") {
            e.createInterpolant = function (A) {
              return new (this instanceof n.QuaternionKeyframeTrack ? b : R)(
                this.times,
                this.values,
                this.getValueSize() / 3,
                A,
              );
            };
            e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = true;
          }
          a.push(e);
        }
      }
      return new n.AnimationClip(t, undefined, a);
    });
  }
  createNodeMesh(A) {
    const e = this.json;
    const t = this;
    const n = e.nodes[A];
    if (n.mesh === undefined) {
      return null;
    } else {
      return t.getDependency("mesh", n.mesh).then(function (A) {
        const e = t._getNodeRef(t.meshCache, n.mesh, A);
        if (n.weights !== undefined) {
          e.traverse(function (A) {
            if (A.isMesh) {
              for (let e = 0, t = n.weights.length; e < t; e++) {
                A.morphTargetInfluences[e] = n.weights[e];
              }
            }
          });
        }
        return e;
      });
    }
  }
  loadNode(A) {
    const e = this;
    const t = this.json.nodes[A];
    const n = e._loadNodeShallow(A);
    const i = [];
    const r = t.children || [];
    for (let A = 0, t = r.length; A < t; A++) {
      i.push(e.getDependency("node", r[A]));
    }
    const o =
      t.skin === undefined
        ? Promise.resolve(null)
        : e.getDependency("skin", t.skin);
    return Promise.all([n, Promise.all(i), o]).then(function (A) {
      const e = A[0];
      const t = A[1];
      const n = A[2];
      if (n !== null) {
        e.traverse(function (A) {
          if (A.isSkinnedMesh) {
            A.bind(n, $);
          }
        });
      }
      for (let A = 0, n = t.length; A < n; A++) {
        e.add(t[A]);
      }
      return e;
    });
  }
  _loadNodeShallow(A) {
    const e = this.json;
    const t = this.extensions;
    const i = this;
    if (this.nodeCache[A] !== undefined) {
      return this.nodeCache[A];
    }
    const r = e.nodes[A];
    const o = r.name ? i.createUniqueName(r.name) : "";
    const s = [];
    const a = i._invokeOne(function (e) {
      return e.createNodeMesh && e.createNodeMesh(A);
    });
    if (a) {
      s.push(a);
    }
    if (r.camera !== undefined) {
      s.push(
        i.getDependency("camera", r.camera).then(function (A) {
          return i._getNodeRef(i.cameraCache, r.camera, A);
        }),
      );
    }
    i._invokeAll(function (e) {
      return e.createNodeAttachment && e.createNodeAttachment(A);
    }).forEach(function (A) {
      s.push(A);
    });
    this.nodeCache[A] = Promise.all(s).then(function (e) {
      let s;
      s =
        r.isBone === true
          ? new n.Bone()
          : e.length > 1
            ? new n.Group()
            : e.length === 1
              ? e[0]
              : new n.Object3D();
      if (s !== e[0]) {
        for (let A = 0, t = e.length; A < t; A++) {
          s.add(e[A]);
        }
      }
      if (r.name) {
        s.userData.name = r.name;
        s.name = o;
      }
      K(s, r);
      if (r.extensions) {
        W(t, s, r);
      }
      if (r.matrix !== undefined) {
        const A = new n.Matrix4();
        A.fromArray(r.matrix);
        s.applyMatrix4(A);
      } else {
        if (r.translation !== undefined) {
          s.position.fromArray(r.translation);
        }
        if (r.rotation !== undefined) {
          s.quaternion.fromArray(r.rotation);
        }
        if (r.scale !== undefined) {
          s.scale.fromArray(r.scale);
        }
      }
      if (!i.associations.has(s)) {
        i.associations.set(s, {});
      }
      i.associations.get(s).nodes = A;
      return s;
    });
    return this.nodeCache[A];
  }
  loadScene(A) {
    const e = this.extensions;
    const t = this.json.scenes[A];
    const i = this;
    const o = new n.Group();
    if (t.name) {
      o.name = i.createUniqueName(t.name);
    }
    K(o, t);
    if (t.extensions) {
      W(e, o, t);
    }
    const s = t.nodes || [];
    const a = [];
    for (let A = 0, e = s.length; A < e; A++) {
      a.push(i.getDependency("node", s[A]));
    }
    return Promise.all(a).then(function (A) {
      for (let e = 0, t = A.length; e < t; e++) {
        o.add(A[e]);
      }
      i.associations = ((A) => {
        const e = new Map();
        for (const A of i.associations) {
          var t = r(A, 2);
          const i = t[0];
          const o = t[1];
          if (i instanceof n.Material || i instanceof n.Texture) {
            e.set(i, o);
          }
        }
        A.traverse((A) => {
          const t = i.associations.get(A);
          if (t != null) {
            e.set(A, t);
          }
        });
        return e;
      })(o);
      return o;
    });
  }
}
function eA(A, e, t) {
  const i = e.attributes;
  const r = [];
  function o(e, n) {
    return t.getDependency("accessor", e).then(function (e) {
      A.setAttribute(n, e);
    });
  }
  for (const e in i) {
    const t = J[e] || e.toLowerCase();
    if (!(t in A.attributes)) {
      r.push(o(i[e], t));
    }
  }
  if (e.indices !== undefined && !A.index) {
    const n = t.getDependency("accessor", e.indices).then(function (e) {
      A.setIndex(e);
    });
    r.push(n);
  }
  K(A, e);
  (function (A, e, t) {
    const i = e.attributes;
    const r = new n.Box3();
    if (i.POSITION === undefined) {
      return;
    }
    {
      const A = t.json.accessors[i.POSITION];
      const e = A.min;
      const o = A.max;
      if (e === undefined || o === undefined) {
        console.warn(
          "THREE.GLTFLoader: Missing min/max properties for accessor POSITION.",
        );
        return;
      }
      r.set(new n.Vector3(e[0], e[1], e[2]), new n.Vector3(o[0], o[1], o[2]));
      if (A.normalized) {
        const e = q(H[A.componentType]);
        r.min.multiplyScalar(e);
        r.max.multiplyScalar(e);
      }
    }
    const o = e.targets;
    if (o !== undefined) {
      const A = new n.Vector3();
      const e = new n.Vector3();
      for (let n = 0, i = o.length; n < i; n++) {
        const i = o[n];
        if (i.POSITION !== undefined) {
          const n = t.json.accessors[i.POSITION];
          const r = n.min;
          const o = n.max;
          if (r !== undefined && o !== undefined) {
            e.setX(Math.max(Math.abs(r[0]), Math.abs(o[0])));
            e.setY(Math.max(Math.abs(r[1]), Math.abs(o[1])));
            e.setZ(Math.max(Math.abs(r[2]), Math.abs(o[2])));
            if (n.normalized) {
              const A = q(H[n.componentType]);
              e.multiplyScalar(A);
            }
            A.max(e);
          } else {
            console.warn(
              "THREE.GLTFLoader: Missing min/max properties for accessor POSITION.",
            );
          }
        }
      }
      r.expandByVector(A);
    }
    A.boundingBox = r;
    const s = new n.Sphere();
    r.getCenter(s.center);
    s.radius = r.min.distanceTo(r.max) / 2;
    A.boundingSphere = s;
  })(A, e, t);
  return Promise.all(r).then(function () {
    if (e.targets !== undefined) {
      return (function (A, e, t) {
        let n = false;
        let i = false;
        let r = false;
        for (let A = 0, t = e.length; A < t; A++) {
          const t = e[A];
          if (t.POSITION !== undefined) {
            n = true;
          }
          if (t.NORMAL !== undefined) {
            i = true;
          }
          if (t.COLOR_0 !== undefined) {
            r = true;
          }
          if (n && i && r) {
            break;
          }
        }
        if (!n && !i && !r) {
          return Promise.resolve(A);
        }
        const o = [];
        const s = [];
        const a = [];
        for (let B = 0, c = e.length; B < c; B++) {
          const c = e[B];
          if (n) {
            const e =
              c.POSITION !== undefined
                ? t.getDependency("accessor", c.POSITION)
                : A.attributes.position;
            o.push(e);
          }
          if (i) {
            const e =
              c.NORMAL !== undefined
                ? t.getDependency("accessor", c.NORMAL)
                : A.attributes.normal;
            s.push(e);
          }
          if (r) {
            const e =
              c.COLOR_0 !== undefined
                ? t.getDependency("accessor", c.COLOR_0)
                : A.attributes.color;
            a.push(e);
          }
        }
        return Promise.all([
          Promise.all(o),
          Promise.all(s),
          Promise.all(a),
        ]).then(function (e) {
          const t = e[0];
          const o = e[1];
          const s = e[2];
          if (n) {
            A.morphAttributes.position = t;
          }
          if (i) {
            A.morphAttributes.normal = o;
          }
          if (r) {
            A.morphAttributes.color = s;
          }
          A.morphTargetsRelative = true;
          return A;
        });
      })(A, e.targets, t);
    } else {
      return A;
    }
  });
}
