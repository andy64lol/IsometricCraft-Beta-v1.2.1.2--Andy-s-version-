/**
 * @file three-r153.js
 * @tier rendering
 * @origin webpack module 0.js (webcrack-extracted)
 *
 * Three.js r153 (full build). Used by the IsometricCraft extension to render the 3D isometric world scene.
 */

function n(A, e) {
  return (
    (function (A) {
      if (Array.isArray(A)) {
        return A;
      }
    })(
      /**
       * @license
       * Copyright 2010-2023 Three.js Authors
       * SPDX-License-Identifier: MIT
       */ A,
    ) ||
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
export const REVISION = "153";
export const MOUSE = {
  LEFT: 0,
  MIDDLE: 1,
  RIGHT: 2,
  ROTATE: 0,
  DOLLY: 1,
  PAN: 2,
};
export const TOUCH = {
  ROTATE: 0,
  PAN: 1,
  DOLLY_PAN: 2,
  DOLLY_ROTATE: 3,
};
export const CullFaceNone = 0;
export const CullFaceBack = 1;
export const CullFaceFront = 2;
export const CullFaceFrontBack = 3;
export const BasicShadowMap = 0;
export const PCFShadowMap = 1;
export const PCFSoftShadowMap = 2;
export const VSMShadowMap = 3;
export const FrontSide = 0;
export const BackSide = 1;
export const DoubleSide = 2;
export const TwoPassDoubleSide = 2;
export const NoBlending = 0;
export const NormalBlending = 1;
export const AdditiveBlending = 2;
export const SubtractiveBlending = 3;
export const MultiplyBlending = 4;
export const CustomBlending = 5;
export const AddEquation = 100;
export const SubtractEquation = 101;
export const ReverseSubtractEquation = 102;
export const MinEquation = 103;
export const MaxEquation = 104;
export const ZeroFactor = 200;
export const OneFactor = 201;
export const SrcColorFactor = 202;
export const OneMinusSrcColorFactor = 203;
export const SrcAlphaFactor = 204;
export const OneMinusSrcAlphaFactor = 205;
export const DstAlphaFactor = 206;
export const OneMinusDstAlphaFactor = 207;
export const DstColorFactor = 208;
export const OneMinusDstColorFactor = 209;
export const SrcAlphaSaturateFactor = 210;
export const NeverDepth = 0;
export const AlwaysDepth = 1;
export const LessDepth = 2;
export const LessEqualDepth = 3;
export const EqualDepth = 4;
export const GreaterEqualDepth = 5;
export const GreaterDepth = 6;
export const NotEqualDepth = 7;
export const MultiplyOperation = 0;
export const MixOperation = 1;
export const AddOperation = 2;
export const NoToneMapping = 0;
export const LinearToneMapping = 1;
export const ReinhardToneMapping = 2;
export const CineonToneMapping = 3;
export const ACESFilmicToneMapping = 4;
export const CustomToneMapping = 5;
export const UVMapping = 300;
export const CubeReflectionMapping = 301;
export const CubeRefractionMapping = 302;
export const EquirectangularReflectionMapping = 303;
export const EquirectangularRefractionMapping = 304;
export const CubeUVReflectionMapping = 306;
export const RepeatWrapping = 1000;
export const ClampToEdgeWrapping = 1001;
export const MirroredRepeatWrapping = 1002;
export const NearestFilter = 1003;
export const NearestMipmapNearestFilter = 1004;
export const NearestMipMapNearestFilter = 1004;
export const NearestMipmapLinearFilter = 1005;
export const NearestMipMapLinearFilter = 1005;
export const LinearFilter = 1006;
export const LinearMipmapNearestFilter = 1007;
export const LinearMipMapNearestFilter = 1007;
export const LinearMipmapLinearFilter = 1008;
export const LinearMipMapLinearFilter = 1008;
export const UnsignedByteType = 1009;
export const ByteType = 1010;
export const ShortType = 1011;
export const UnsignedShortType = 1012;
export const IntType = 1013;
export const UnsignedIntType = 1014;
export const FloatType = 1015;
export const HalfFloatType = 1016;
export const UnsignedShort4444Type = 1017;
export const UnsignedShort5551Type = 1018;
export const UnsignedInt248Type = 1020;
export const AlphaFormat = 1021;
export const RGBAFormat = 1023;
export const LuminanceFormat = 1024;
export const LuminanceAlphaFormat = 1025;
export const DepthFormat = 1026;
export const DepthStencilFormat = 1027;
export const RedFormat = 1028;
export const RedIntegerFormat = 1029;
export const RGFormat = 1030;
export const RGIntegerFormat = 1031;
export const RGBAIntegerFormat = 1033;
export const RGB_S3TC_DXT1_Format = 33776;
export const RGBA_S3TC_DXT1_Format = 33777;
export const RGBA_S3TC_DXT3_Format = 33778;
export const RGBA_S3TC_DXT5_Format = 33779;
export const RGB_PVRTC_4BPPV1_Format = 35840;
export const RGB_PVRTC_2BPPV1_Format = 35841;
export const RGBA_PVRTC_4BPPV1_Format = 35842;
export const RGBA_PVRTC_2BPPV1_Format = 35843;
export const RGB_ETC1_Format = 36196;
export const RGB_ETC2_Format = 37492;
export const RGBA_ETC2_EAC_Format = 37496;
export const RGBA_ASTC_4x4_Format = 37808;
export const RGBA_ASTC_5x4_Format = 37809;
export const RGBA_ASTC_5x5_Format = 37810;
export const RGBA_ASTC_6x5_Format = 37811;
export const RGBA_ASTC_6x6_Format = 37812;
export const RGBA_ASTC_8x5_Format = 37813;
export const RGBA_ASTC_8x6_Format = 37814;
export const RGBA_ASTC_8x8_Format = 37815;
export const RGBA_ASTC_10x5_Format = 37816;
export const RGBA_ASTC_10x6_Format = 37817;
export const RGBA_ASTC_10x8_Format = 37818;
export const RGBA_ASTC_10x10_Format = 37819;
export const RGBA_ASTC_12x10_Format = 37820;
export const RGBA_ASTC_12x12_Format = 37821;
export const RGBA_BPTC_Format = 36492;
export const RED_RGTC1_Format = 36283;
export const SIGNED_RED_RGTC1_Format = 36284;
export const RED_GREEN_RGTC2_Format = 36285;
export const SIGNED_RED_GREEN_RGTC2_Format = 36286;
export const LoopOnce = 2200;
export const LoopRepeat = 2201;
export const LoopPingPong = 2202;
export const InterpolateDiscrete = 2300;
export const InterpolateLinear = 2301;
export const InterpolateSmooth = 2302;
export const ZeroCurvatureEnding = 2400;
export const ZeroSlopeEnding = 2401;
export const WrapAroundEnding = 2402;
export const NormalAnimationBlendMode = 2500;
export const AdditiveAnimationBlendMode = 2501;
export const TrianglesDrawMode = 0;
export const TriangleStripDrawMode = 1;
export const TriangleFanDrawMode = 2;
export const LinearEncoding = 3000;
export const sRGBEncoding = 3001;
export const BasicDepthPacking = 3200;
export const RGBADepthPacking = 3201;
export const TangentSpaceNormalMap = 0;
export const ObjectSpaceNormalMap = 1;
export const NoColorSpace = "";
export const SRGBColorSpace = "srgb";
export const LinearSRGBColorSpace = "srgb-linear";
export const DisplayP3ColorSpace = "display-p3";
export const ZeroStencilOp = 0;
export const KeepStencilOp = 7680;
export const ReplaceStencilOp = 7681;
export const IncrementStencilOp = 7682;
export const DecrementStencilOp = 7683;
export const IncrementWrapStencilOp = 34055;
export const DecrementWrapStencilOp = 34056;
export const InvertStencilOp = 5386;
export const NeverStencilFunc = 512;
export const LessStencilFunc = 513;
export const EqualStencilFunc = 514;
export const LessEqualStencilFunc = 515;
export const GreaterStencilFunc = 516;
export const NotEqualStencilFunc = 517;
export const GreaterEqualStencilFunc = 518;
export const AlwaysStencilFunc = 519;
export const NeverCompare = 512;
export const LessCompare = 513;
export const EqualCompare = 514;
export const LessEqualCompare = 515;
export const GreaterCompare = 516;
export const NotEqualCompare = 517;
export const GreaterEqualCompare = 518;
export const AlwaysCompare = 519;
export const StaticDrawUsage = 35044;
export const DynamicDrawUsage = 35048;
export const StreamDrawUsage = 35040;
export const StaticReadUsage = 35045;
export const DynamicReadUsage = 35049;
export const StreamReadUsage = 35041;
export const StaticCopyUsage = 35046;
export const DynamicCopyUsage = 35050;
export const StreamCopyUsage = 35042;
export const GLSL1 = "100";
export const GLSL3 = "300 es";
export const _SRGBAFormat = 1035;
export const WebGLCoordinateSystem = 2000;
export const WebGPUCoordinateSystem = 2001;
export class EventDispatcher {
  addEventListener(A, e) {
    if (this._listeners === undefined) {
      this._listeners = {};
    }
    const t = this._listeners;
    if (t[A] === undefined) {
      t[A] = [];
    }
    if (t[A].indexOf(e) === -1) {
      t[A].push(e);
    }
  }
  hasEventListener(A, e) {
    if (this._listeners === undefined) {
      return false;
    }
    const t = this._listeners;
    return t[A] !== undefined && t[A].indexOf(e) !== -1;
  }
  removeEventListener(A, e) {
    if (this._listeners === undefined) {
      return;
    }
    const t = this._listeners[A];
    if (t !== undefined) {
      const A = t.indexOf(e);
      if (A !== -1) {
        t.splice(A, 1);
      }
    }
  }
  dispatchEvent(A) {
    if (this._listeners === undefined) {
      return;
    }
    const e = this._listeners[A.type];
    if (e !== undefined) {
      A.target = this;
      const t = e.slice(0);
      for (let e = 0, n = t.length; e < n; e++) {
        t[e].call(this, A);
      }
      A.target = null;
    }
  }
}
const Tt = [
  "00",
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "0a",
  "0b",
  "0c",
  "0d",
  "0e",
  "0f",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "1a",
  "1b",
  "1c",
  "1d",
  "1e",
  "1f",
  "20",
  "21",
  "22",
  "23",
  "24",
  "25",
  "26",
  "27",
  "28",
  "29",
  "2a",
  "2b",
  "2c",
  "2d",
  "2e",
  "2f",
  "30",
  "31",
  "32",
  "33",
  "34",
  "35",
  "36",
  "37",
  "38",
  "39",
  "3a",
  "3b",
  "3c",
  "3d",
  "3e",
  "3f",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
  "46",
  "47",
  "48",
  "49",
  "4a",
  "4b",
  "4c",
  "4d",
  "4e",
  "4f",
  "50",
  "51",
  "52",
  "53",
  "54",
  "55",
  "56",
  "57",
  "58",
  "59",
  "5a",
  "5b",
  "5c",
  "5d",
  "5e",
  "5f",
  "60",
  "61",
  "62",
  "63",
  "64",
  "65",
  "66",
  "67",
  "68",
  "69",
  "6a",
  "6b",
  "6c",
  "6d",
  "6e",
  "6f",
  "70",
  "71",
  "72",
  "73",
  "74",
  "75",
  "76",
  "77",
  "78",
  "79",
  "7a",
  "7b",
  "7c",
  "7d",
  "7e",
  "7f",
  "80",
  "81",
  "82",
  "83",
  "84",
  "85",
  "86",
  "87",
  "88",
  "89",
  "8a",
  "8b",
  "8c",
  "8d",
  "8e",
  "8f",
  "90",
  "91",
  "92",
  "93",
  "94",
  "95",
  "96",
  "97",
  "98",
  "99",
  "9a",
  "9b",
  "9c",
  "9d",
  "9e",
  "9f",
  "a0",
  "a1",
  "a2",
  "a3",
  "a4",
  "a5",
  "a6",
  "a7",
  "a8",
  "a9",
  "aa",
  "ab",
  "ac",
  "ad",
  "ae",
  "af",
  "b0",
  "b1",
  "b2",
  "b3",
  "b4",
  "b5",
  "b6",
  "b7",
  "b8",
  "b9",
  "ba",
  "bb",
  "bc",
  "bd",
  "be",
  "bf",
  "c0",
  "c1",
  "c2",
  "c3",
  "c4",
  "c5",
  "c6",
  "c7",
  "c8",
  "c9",
  "ca",
  "cb",
  "cc",
  "cd",
  "ce",
  "cf",
  "d0",
  "d1",
  "d2",
  "d3",
  "d4",
  "d5",
  "d6",
  "d7",
  "d8",
  "d9",
  "da",
  "db",
  "dc",
  "dd",
  "de",
  "df",
  "e0",
  "e1",
  "e2",
  "e3",
  "e4",
  "e5",
  "e6",
  "e7",
  "e8",
  "e9",
  "ea",
  "eb",
  "ec",
  "ed",
  "ee",
  "ef",
  "f0",
  "f1",
  "f2",
  "f3",
  "f4",
  "f5",
  "f6",
  "f7",
  "f8",
  "f9",
  "fa",
  "fb",
  "fc",
  "fd",
  "fe",
  "ff",
];
let xt = 1234567;
const Rt = Math.PI / 180;
const Gt = 180 / Math.PI;
function bt() {
  const A = (Math.random() * 4294967295) | 0;
  const e = (Math.random() * 4294967295) | 0;
  const t = (Math.random() * 4294967295) | 0;
  const n = (Math.random() * 4294967295) | 0;
  return (
    Tt[A & 255] +
    Tt[(A >> 8) & 255] +
    Tt[(A >> 16) & 255] +
    Tt[(A >> 24) & 255] +
    "-" +
    Tt[e & 255] +
    Tt[(e >> 8) & 255] +
    "-" +
    Tt[((e >> 16) & 15) | 64] +
    Tt[(e >> 24) & 255] +
    "-" +
    Tt[(t & 63) | 128] +
    Tt[(t >> 8) & 255] +
    "-" +
    Tt[(t >> 16) & 255] +
    Tt[(t >> 24) & 255] +
    Tt[n & 255] +
    Tt[(n >> 8) & 255] +
    Tt[(n >> 16) & 255] +
    Tt[(n >> 24) & 255]
  ).toLowerCase();
}
function St(A, e, t) {
  return Math.max(e, Math.min(t, A));
}
function Ht(A, e) {
  return ((A % e) + e) % e;
}
function vt(A, e, t) {
  return (1 - t) * A + t * e;
}
function kt(A) {
  return (A & (A - 1)) == 0 && A !== 0;
}
function jt(A) {
  return Math.pow(2, Math.ceil(Math.log(A) / Math.LN2));
}
function Jt(A) {
  return Math.pow(2, Math.floor(Math.log(A) / Math.LN2));
}
function zt(A, e) {
  switch (e.constructor) {
    case Float32Array:
      return A;
    case Uint32Array:
      return A / 4294967295;
    case Uint16Array:
      return A / 65535;
    case Uint8Array:
      return A / 255;
    case Int32Array:
      return Math.max(A / 2147483647, -1);
    case Int16Array:
      return Math.max(A / 32767, -1);
    case Int8Array:
      return Math.max(A / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function Lt(A, e) {
  switch (e.constructor) {
    case Float32Array:
      return A;
    case Uint32Array:
      return Math.round(A * 4294967295);
    case Uint16Array:
      return Math.round(A * 65535);
    case Uint8Array:
      return Math.round(A * 255);
    case Int32Array:
      return Math.round(A * 2147483647);
    case Int16Array:
      return Math.round(A * 32767);
    case Int8Array:
      return Math.round(A * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
export const MathUtils = {
  DEG2RAD: Rt,
  RAD2DEG: Gt,
  generateUUID: bt,
  clamp: St,
  euclideanModulo: Ht,
  mapLinear: function (A, e, t, n, i) {
    return n + ((A - e) * (i - n)) / (t - e);
  },
  inverseLerp: function (A, e, t) {
    if (A !== e) {
      return (t - A) / (e - A);
    } else {
      return 0;
    }
  },
  lerp: vt,
  damp: function (A, e, t, n) {
    return vt(A, e, 1 - Math.exp(-t * n));
  },
  pingpong: function (A, e = 1) {
    return e - Math.abs(Ht(A, e * 2) - e);
  },
  smoothstep: function (A, e, t) {
    if (A <= e) {
      return 0;
    } else if (A >= t) {
      return 1;
    } else {
      return (A = (A - e) / (t - e)) * A * (3 - A * 2);
    }
  },
  smootherstep: function (A, e, t) {
    if (A <= e) {
      return 0;
    } else if (A >= t) {
      return 1;
    } else {
      return (A = (A - e) / (t - e)) * A * A * (A * (A * 6 - 15) + 10);
    }
  },
  randInt: function (A, e) {
    return A + Math.floor(Math.random() * (e - A + 1));
  },
  randFloat: function (A, e) {
    return A + Math.random() * (e - A);
  },
  randFloatSpread: function (A) {
    return A * (0.5 - Math.random());
  },
  seededRandom: function (A) {
    if (A !== undefined) {
      xt = A;
    }
    let e = (xt += 1831565813);
    e = Math.imul(e ^ (e >>> 15), e | 1);
    e ^= e + Math.imul(e ^ (e >>> 7), e | 61);
    return ((e ^ (e >>> 14)) >>> 0) / 4294967296;
  },
  degToRad: function (A) {
    return A * Rt;
  },
  radToDeg: function (A) {
    return A * Gt;
  },
  isPowerOfTwo: kt,
  ceilPowerOfTwo: jt,
  floorPowerOfTwo: Jt,
  setQuaternionFromProperEuler: function (A, e, t, n, i) {
    const r = Math.cos;
    const o = Math.sin;
    const s = r(t / 2);
    const a = o(t / 2);
    const B = r((e + n) / 2);
    const c = o((e + n) / 2);
    const g = r((e - n) / 2);
    const E = o((e - n) / 2);
    const Q = r((n - e) / 2);
    const u = o((n - e) / 2);
    switch (i) {
      case "XYX":
        A.set(s * c, a * g, a * E, s * B);
        break;
      case "YZY":
        A.set(a * E, s * c, a * g, s * B);
        break;
      case "ZXZ":
        A.set(a * g, a * E, s * c, s * B);
        break;
      case "XZX":
        A.set(s * c, a * u, a * Q, s * B);
        break;
      case "YXY":
        A.set(a * Q, s * c, a * u, s * B);
        break;
      case "ZYZ":
        A.set(a * u, a * Q, s * c, s * B);
        break;
      default:
        console.warn(
          "THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " +
            i,
        );
    }
  },
  normalize: Lt,
  denormalize: zt,
};
export class Vector2 {
  constructor(A = 0, e = 0) {
    Vector2.prototype.isVector2 = true;
    this.x = A;
    this.y = e;
  }
  get width() {
    return this.x;
  }
  set width(A) {
    this.x = A;
  }
  get height() {
    return this.y;
  }
  set height(A) {
    this.y = A;
  }
  set(A, e) {
    this.x = A;
    this.y = e;
    return this;
  }
  setScalar(A) {
    this.x = A;
    this.y = A;
    return this;
  }
  setX(A) {
    this.x = A;
    return this;
  }
  setY(A) {
    this.y = A;
    return this;
  }
  setComponent(A, e) {
    switch (A) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("index is out of range: " + A);
    }
    return this;
  }
  getComponent(A) {
    switch (A) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + A);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(A) {
    this.x = A.x;
    this.y = A.y;
    return this;
  }
  add(A) {
    this.x += A.x;
    this.y += A.y;
    return this;
  }
  addScalar(A) {
    this.x += A;
    this.y += A;
    return this;
  }
  addVectors(A, e) {
    this.x = A.x + e.x;
    this.y = A.y + e.y;
    return this;
  }
  addScaledVector(A, e) {
    this.x += A.x * e;
    this.y += A.y * e;
    return this;
  }
  sub(A) {
    this.x -= A.x;
    this.y -= A.y;
    return this;
  }
  subScalar(A) {
    this.x -= A;
    this.y -= A;
    return this;
  }
  subVectors(A, e) {
    this.x = A.x - e.x;
    this.y = A.y - e.y;
    return this;
  }
  multiply(A) {
    this.x *= A.x;
    this.y *= A.y;
    return this;
  }
  multiplyScalar(A) {
    this.x *= A;
    this.y *= A;
    return this;
  }
  divide(A) {
    this.x /= A.x;
    this.y /= A.y;
    return this;
  }
  divideScalar(A) {
    return this.multiplyScalar(1 / A);
  }
  applyMatrix3(A) {
    const e = this.x;
    const t = this.y;
    const n = A.elements;
    this.x = n[0] * e + n[3] * t + n[6];
    this.y = n[1] * e + n[4] * t + n[7];
    return this;
  }
  min(A) {
    this.x = Math.min(this.x, A.x);
    this.y = Math.min(this.y, A.y);
    return this;
  }
  max(A) {
    this.x = Math.max(this.x, A.x);
    this.y = Math.max(this.y, A.y);
    return this;
  }
  clamp(A, e) {
    this.x = Math.max(A.x, Math.min(e.x, this.x));
    this.y = Math.max(A.y, Math.min(e.y, this.y));
    return this;
  }
  clampScalar(A, e) {
    this.x = Math.max(A, Math.min(e, this.x));
    this.y = Math.max(A, Math.min(e, this.y));
    return this;
  }
  clampLength(A, e) {
    const t = this.length();
    return this.divideScalar(t || 1).multiplyScalar(
      Math.max(A, Math.min(e, t)),
    );
  }
  floor() {
    this.x = Math.floor(this.x);
    this.y = Math.floor(this.y);
    return this;
  }
  ceil() {
    this.x = Math.ceil(this.x);
    this.y = Math.ceil(this.y);
    return this;
  }
  round() {
    this.x = Math.round(this.x);
    this.y = Math.round(this.y);
    return this;
  }
  roundToZero() {
    this.x = this.x < 0 ? Math.ceil(this.x) : Math.floor(this.x);
    this.y = this.y < 0 ? Math.ceil(this.y) : Math.floor(this.y);
    return this;
  }
  negate() {
    this.x = -this.x;
    this.y = -this.y;
    return this;
  }
  dot(A) {
    return this.x * A.x + this.y * A.y;
  }
  cross(A) {
    return this.x * A.y - this.y * A.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(A) {
    const e = Math.sqrt(this.lengthSq() * A.lengthSq());
    if (e === 0) {
      return Math.PI / 2;
    }
    const t = this.dot(A) / e;
    return Math.acos(St(t, -1, 1));
  }
  distanceTo(A) {
    return Math.sqrt(this.distanceToSquared(A));
  }
  distanceToSquared(A) {
    const e = this.x - A.x;
    const t = this.y - A.y;
    return e * e + t * t;
  }
  manhattanDistanceTo(A) {
    return Math.abs(this.x - A.x) + Math.abs(this.y - A.y);
  }
  setLength(A) {
    return this.normalize().multiplyScalar(A);
  }
  lerp(A, e) {
    this.x += (A.x - this.x) * e;
    this.y += (A.y - this.y) * e;
    return this;
  }
  lerpVectors(A, e, t) {
    this.x = A.x + (e.x - A.x) * t;
    this.y = A.y + (e.y - A.y) * t;
    return this;
  }
  equals(A) {
    return A.x === this.x && A.y === this.y;
  }
  fromArray(A, e = 0) {
    this.x = A[e];
    this.y = A[e + 1];
    return this;
  }
  toArray(A = [], e = 0) {
    A[e] = this.x;
    A[e + 1] = this.y;
    return A;
  }
  fromBufferAttribute(A, e) {
    this.x = A.getX(e);
    this.y = A.getY(e);
    return this;
  }
  rotateAround(A, e) {
    const t = Math.cos(e);
    const n = Math.sin(e);
    const i = this.x - A.x;
    const r = this.y - A.y;
    this.x = i * t - r * n + A.x;
    this.y = i * n + r * t + A.y;
    return this;
  }
  random() {
    this.x = Math.random();
    this.y = Math.random();
    return this;
  }
  *[Symbol.iterator]() {
    yield this.x;
    yield this.y;
  }
}
export class Matrix3 {
  constructor(A, e, t, n, i, r, o, s, a) {
    Matrix3.prototype.isMatrix3 = true;
    this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1];
    if (A !== undefined) {
      this.set(A, e, t, n, i, r, o, s, a);
    }
  }
  set(A, e, t, n, i, r, o, s, a) {
    const B = this.elements;
    B[0] = A;
    B[1] = n;
    B[2] = o;
    B[3] = e;
    B[4] = i;
    B[5] = s;
    B[6] = t;
    B[7] = r;
    B[8] = a;
    return this;
  }
  identity() {
    this.set(1, 0, 0, 0, 1, 0, 0, 0, 1);
    return this;
  }
  copy(A) {
    const e = this.elements;
    const t = A.elements;
    e[0] = t[0];
    e[1] = t[1];
    e[2] = t[2];
    e[3] = t[3];
    e[4] = t[4];
    e[5] = t[5];
    e[6] = t[6];
    e[7] = t[7];
    e[8] = t[8];
    return this;
  }
  extractBasis(A, e, t) {
    A.setFromMatrix3Column(this, 0);
    e.setFromMatrix3Column(this, 1);
    t.setFromMatrix3Column(this, 2);
    return this;
  }
  setFromMatrix4(A) {
    const e = A.elements;
    this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]);
    return this;
  }
  multiply(A) {
    return this.multiplyMatrices(this, A);
  }
  premultiply(A) {
    return this.multiplyMatrices(A, this);
  }
  multiplyMatrices(A, e) {
    const t = A.elements;
    const n = e.elements;
    const i = this.elements;
    const r = t[0];
    const o = t[3];
    const s = t[6];
    const a = t[1];
    const B = t[4];
    const c = t[7];
    const g = t[2];
    const E = t[5];
    const Q = t[8];
    const u = n[0];
    const l = n[3];
    const h = n[6];
    const w = n[1];
    const C = n[4];
    const I = n[7];
    const M = n[2];
    const d = n[5];
    const p = n[8];
    i[0] = r * u + o * w + s * M;
    i[3] = r * l + o * C + s * d;
    i[6] = r * h + o * I + s * p;
    i[1] = a * u + B * w + c * M;
    i[4] = a * l + B * C + c * d;
    i[7] = a * h + B * I + c * p;
    i[2] = g * u + E * w + Q * M;
    i[5] = g * l + E * C + Q * d;
    i[8] = g * h + E * I + Q * p;
    return this;
  }
  multiplyScalar(A) {
    const e = this.elements;
    e[0] *= A;
    e[3] *= A;
    e[6] *= A;
    e[1] *= A;
    e[4] *= A;
    e[7] *= A;
    e[2] *= A;
    e[5] *= A;
    e[8] *= A;
    return this;
  }
  determinant() {
    const A = this.elements;
    const e = A[0];
    const t = A[1];
    const n = A[2];
    const i = A[3];
    const r = A[4];
    const o = A[5];
    const s = A[6];
    const a = A[7];
    const B = A[8];
    return (
      e * r * B - e * o * a - t * i * B + t * o * s + n * i * a - n * r * s
    );
  }
  invert() {
    const A = this.elements;
    const e = A[0];
    const t = A[1];
    const n = A[2];
    const i = A[3];
    const r = A[4];
    const o = A[5];
    const s = A[6];
    const a = A[7];
    const B = A[8];
    const c = B * r - o * a;
    const g = o * s - B * i;
    const E = a * i - r * s;
    const Q = e * c + t * g + n * E;
    if (Q === 0) {
      return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    }
    const u = 1 / Q;
    A[0] = c * u;
    A[1] = (n * a - B * t) * u;
    A[2] = (o * t - n * r) * u;
    A[3] = g * u;
    A[4] = (B * e - n * s) * u;
    A[5] = (n * i - o * e) * u;
    A[6] = E * u;
    A[7] = (t * s - a * e) * u;
    A[8] = (r * e - t * i) * u;
    return this;
  }
  transpose() {
    let A;
    const e = this.elements;
    A = e[1];
    e[1] = e[3];
    e[3] = A;
    A = e[2];
    e[2] = e[6];
    e[6] = A;
    A = e[5];
    e[5] = e[7];
    e[7] = A;
    return this;
  }
  getNormalMatrix(A) {
    return this.setFromMatrix4(A).invert().transpose();
  }
  transposeIntoArray(A) {
    const e = this.elements;
    A[0] = e[0];
    A[1] = e[3];
    A[2] = e[6];
    A[3] = e[1];
    A[4] = e[4];
    A[5] = e[7];
    A[6] = e[2];
    A[7] = e[5];
    A[8] = e[8];
    return this;
  }
  setUvTransform(A, e, t, n, i, r, o) {
    const s = Math.cos(i);
    const a = Math.sin(i);
    this.set(
      t * s,
      t * a,
      -t * (s * r + a * o) + r + A,
      -n * a,
      n * s,
      -n * (-a * r + s * o) + o + e,
      0,
      0,
      1,
    );
    return this;
  }
  scale(A, e) {
    this.premultiply(Wt.makeScale(A, e));
    return this;
  }
  rotate(A) {
    this.premultiply(Wt.makeRotation(-A));
    return this;
  }
  translate(A, e) {
    this.premultiply(Wt.makeTranslation(A, e));
    return this;
  }
  makeTranslation(A, e) {
    if (A.isVector2) {
      this.set(1, 0, A.x, 0, 1, A.y, 0, 0, 1);
    } else {
      this.set(1, 0, A, 0, 1, e, 0, 0, 1);
    }
    return this;
  }
  makeRotation(A) {
    const e = Math.cos(A);
    const t = Math.sin(A);
    this.set(e, -t, 0, t, e, 0, 0, 0, 1);
    return this;
  }
  makeScale(A, e) {
    this.set(A, 0, 0, 0, e, 0, 0, 0, 1);
    return this;
  }
  equals(A) {
    const e = this.elements;
    const t = A.elements;
    for (let A = 0; A < 9; A++) {
      if (e[A] !== t[A]) {
        return false;
      }
    }
    return true;
  }
  fromArray(A, e = 0) {
    for (let t = 0; t < 9; t++) {
      this.elements[t] = A[t + e];
    }
    return this;
  }
  toArray(A = [], e = 0) {
    const t = this.elements;
    A[e] = t[0];
    A[e + 1] = t[1];
    A[e + 2] = t[2];
    A[e + 3] = t[3];
    A[e + 4] = t[4];
    A[e + 5] = t[5];
    A[e + 6] = t[6];
    A[e + 7] = t[7];
    A[e + 8] = t[8];
    return A;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const Wt = new Matrix3();
function Kt(A) {
  for (let e = A.length - 1; e >= 0; --e) {
    if (A[e] >= 65535) {
      return true;
    }
  }
  return false;
}
const Xt = {
  Int8Array: Int8Array,
  Uint8Array: Uint8Array,
  Uint8ClampedArray: Uint8ClampedArray,
  Int16Array: Int16Array,
  Uint16Array: Uint16Array,
  Int32Array: Int32Array,
  Uint32Array: Uint32Array,
  Float32Array: Float32Array,
  Float64Array: Float64Array,
};
function _t(A, e) {
  return new Xt[A](e);
}
function Zt(A) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", A);
}
const qt = {};
function $t(A) {
  if (!(A in qt)) {
    qt[A] = true;
    console.warn(A);
  }
}
function An(A) {
  if (A < 0.04045) {
    return A * 0.0773993808;
  } else {
    return Math.pow(A * 0.9478672986 + 0.0521327014, 2.4);
  }
}
function en(A) {
  if (A < 0.0031308) {
    return A * 12.92;
  } else {
    return Math.pow(A, 0.41666) * 1.055 - 0.055;
  }
}
const tn = new Matrix3().fromArray([
  0.8224621, 0.0331941, 0.0170827, 0.177538, 0.9668058, 0.0723974, -1e-7, 1e-7,
  0.9105199,
]);
const nn = new Matrix3().fromArray([
  1.2249401, -0.0420569, -0.0196376, -0.2249404, 1.0420571, -0.0786361, 1e-7, 0,
  1.0982735,
]);
const rn = {
  [LinearSRGBColorSpace]: (A) => A,
  [SRGBColorSpace]: (A) => A.convertSRGBToLinear(),
  [DisplayP3ColorSpace]: function (A) {
    return A.convertSRGBToLinear().applyMatrix3(nn);
  },
};
const on = {
  [LinearSRGBColorSpace]: (A) => A,
  [SRGBColorSpace]: (A) => A.convertLinearToSRGB(),
  [DisplayP3ColorSpace]: function (A) {
    return A.applyMatrix3(tn).convertLinearToSRGB();
  },
};
export const ColorManagement = {
  enabled: true,
  get legacyMode() {
    console.warn(
      "THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150.",
    );
    return !this.enabled;
  },
  set legacyMode(A) {
    console.warn(
      "THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150.",
    );
    this.enabled = !A;
  },
  get workingColorSpace() {
    return LinearSRGBColorSpace;
  },
  set workingColorSpace(A) {
    console.warn("THREE.ColorManagement: .workingColorSpace is readonly.");
  },
  convert: function (A, e, t) {
    if (this.enabled === false || e === t || !e || !t) {
      return A;
    }
    const n = rn[e];
    const i = on[t];
    if (n === undefined || i === undefined) {
      throw new Error(`Unsupported color space conversion, "${e}" to "${t}".`);
    }
    return i(n(A));
  },
  fromWorkingColorSpace: function (A, e) {
    return this.convert(A, this.workingColorSpace, e);
  },
  toWorkingColorSpace: function (A, e) {
    return this.convert(A, e, this.workingColorSpace);
  },
};
let an;
export class ImageUtils {
  static getDataURL(A) {
    if (/^data:/i.test(A.src)) {
      return A.src;
    }
    if (typeof HTMLCanvasElement == "undefined") {
      return A.src;
    }
    let e;
    if (A instanceof HTMLCanvasElement) {
      e = A;
    } else {
      if (an === undefined) {
        an = Zt("canvas");
      }
      an.width = A.width;
      an.height = A.height;
      const t = an.getContext("2d");
      if (A instanceof ImageData) {
        t.putImageData(A, 0, 0);
      } else {
        t.drawImage(A, 0, 0, A.width, A.height);
      }
      e = an;
    }
    if (e.width > 2048 || e.height > 2048) {
      console.warn(
        "THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",
        A,
      );
      return e.toDataURL("image/jpeg", 0.6);
    } else {
      return e.toDataURL("image/png");
    }
  }
  static sRGBToLinear(A) {
    if (
      (typeof HTMLImageElement != "undefined" &&
        A instanceof HTMLImageElement) ||
      (typeof HTMLCanvasElement != "undefined" &&
        A instanceof HTMLCanvasElement) ||
      (typeof ImageBitmap != "undefined" && A instanceof ImageBitmap)
    ) {
      const e = Zt("canvas");
      e.width = A.width;
      e.height = A.height;
      const t = e.getContext("2d");
      t.drawImage(A, 0, 0, A.width, A.height);
      const n = t.getImageData(0, 0, A.width, A.height);
      const i = n.data;
      for (let A = 0; A < i.length; A++) {
        i[A] = An(i[A] / 255) * 255;
      }
      t.putImageData(n, 0, 0);
      return e;
    }
    if (A.data) {
      const e = A.data.slice(0);
      for (let A = 0; A < e.length; A++) {
        if (e instanceof Uint8Array || e instanceof Uint8ClampedArray) {
          e[A] = Math.floor(An(e[A] / 255) * 255);
        } else {
          e[A] = An(e[A]);
        }
      }
      return {
        data: e,
        width: A.width,
        height: A.height,
      };
    }
    console.warn(
      "THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.",
    );
    return A;
  }
}
let cn = 0;
export class Source {
  constructor(A = null) {
    this.isSource = true;
    Object.defineProperty(this, "id", {
      value: cn++,
    });
    this.uuid = bt();
    this.data = A;
    this.version = 0;
  }
  set needsUpdate(A) {
    if (A === true) {
      this.version++;
    }
  }
  toJSON(A) {
    const e = A === undefined || typeof A == "string";
    if (!e && A.images[this.uuid] !== undefined) {
      return A.images[this.uuid];
    }
    const t = {
      uuid: this.uuid,
      url: "",
    };
    const n = this.data;
    if (n !== null) {
      let A;
      if (Array.isArray(n)) {
        A = [];
        for (let e = 0, t = n.length; e < t; e++) {
          if (n[e].isDataTexture) {
            A.push(En(n[e].image));
          } else {
            A.push(En(n[e]));
          }
        }
      } else {
        A = En(n);
      }
      t.url = A;
    }
    if (!e) {
      A.images[this.uuid] = t;
    }
    return t;
  }
}
function En(A) {
  if (
    (typeof HTMLImageElement != "undefined" && A instanceof HTMLImageElement) ||
    (typeof HTMLCanvasElement != "undefined" &&
      A instanceof HTMLCanvasElement) ||
    (typeof ImageBitmap != "undefined" && A instanceof ImageBitmap)
  ) {
    return ImageUtils.getDataURL(A);
  } else if (A.data) {
    return {
      data: Array.from(A.data),
      width: A.width,
      height: A.height,
      type: A.data.constructor.name,
    };
  } else {
    console.warn("THREE.Texture: Unable to serialize Texture.");
    return {};
  }
}
let Qn = 0;
export class Texture extends EventDispatcher {
  constructor(
    A = Texture.DEFAULT_IMAGE,
    e = Texture.DEFAULT_MAPPING,
    t = ClampToEdgeWrapping,
    n = ClampToEdgeWrapping,
    i = LinearFilter,
    r = LinearMipmapLinearFilter,
    o = RGBAFormat,
    s = UnsignedByteType,
    a = Texture.DEFAULT_ANISOTROPY,
    B = NoColorSpace,
  ) {
    super();
    this.isTexture = true;
    Object.defineProperty(this, "id", {
      value: Qn++,
    });
    this.uuid = bt();
    this.name = "";
    this.source = new Source(A);
    this.mipmaps = [];
    this.mapping = e;
    this.channel = 0;
    this.wrapS = t;
    this.wrapT = n;
    this.magFilter = i;
    this.minFilter = r;
    this.anisotropy = a;
    this.format = o;
    this.internalFormat = null;
    this.type = s;
    this.offset = new Vector2(0, 0);
    this.repeat = new Vector2(1, 1);
    this.center = new Vector2(0, 0);
    this.rotation = 0;
    this.matrixAutoUpdate = true;
    this.matrix = new Matrix3();
    this.generateMipmaps = true;
    this.premultiplyAlpha = false;
    this.flipY = true;
    this.unpackAlignment = 4;
    if (typeof B == "string") {
      this.colorSpace = B;
    } else {
      $t("THREE.Texture: Property .encoding has been replaced by .colorSpace.");
      this.colorSpace = B === sRGBEncoding ? SRGBColorSpace : NoColorSpace;
    }
    this.userData = {};
    this.version = 0;
    this.onUpdate = null;
    this.isRenderTargetTexture = false;
    this.needsPMREMUpdate = false;
  }
  get image() {
    return this.source.data;
  }
  set image(A = null) {
    this.source.data = A;
  }
  updateMatrix() {
    this.matrix.setUvTransform(
      this.offset.x,
      this.offset.y,
      this.repeat.x,
      this.repeat.y,
      this.rotation,
      this.center.x,
      this.center.y,
    );
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(A) {
    this.name = A.name;
    this.source = A.source;
    this.mipmaps = A.mipmaps.slice(0);
    this.mapping = A.mapping;
    this.channel = A.channel;
    this.wrapS = A.wrapS;
    this.wrapT = A.wrapT;
    this.magFilter = A.magFilter;
    this.minFilter = A.minFilter;
    this.anisotropy = A.anisotropy;
    this.format = A.format;
    this.internalFormat = A.internalFormat;
    this.type = A.type;
    this.offset.copy(A.offset);
    this.repeat.copy(A.repeat);
    this.center.copy(A.center);
    this.rotation = A.rotation;
    this.matrixAutoUpdate = A.matrixAutoUpdate;
    this.matrix.copy(A.matrix);
    this.generateMipmaps = A.generateMipmaps;
    this.premultiplyAlpha = A.premultiplyAlpha;
    this.flipY = A.flipY;
    this.unpackAlignment = A.unpackAlignment;
    this.colorSpace = A.colorSpace;
    this.userData = JSON.parse(JSON.stringify(A.userData));
    this.needsUpdate = true;
    return this;
  }
  toJSON(A) {
    const e = A === undefined || typeof A == "string";
    if (!e && A.textures[this.uuid] !== undefined) {
      return A.textures[this.uuid];
    }
    const t = {
      metadata: {
        version: 4.6,
        type: "Texture",
        generator: "Texture.toJSON",
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(A).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment,
    };
    if (Object.keys(this.userData).length > 0) {
      t.userData = this.userData;
    }
    if (!e) {
      A.textures[this.uuid] = t;
    }
    return t;
  }
  dispose() {
    this.dispatchEvent({
      type: "dispose",
    });
  }
  transformUv(A) {
    if (this.mapping !== UVMapping) {
      return A;
    }
    A.applyMatrix3(this.matrix);
    if (A.x < 0 || A.x > 1) {
      switch (this.wrapS) {
        case RepeatWrapping:
          A.x = A.x - Math.floor(A.x);
          break;
        case ClampToEdgeWrapping:
          A.x = A.x < 0 ? 0 : 1;
          break;
        case MirroredRepeatWrapping:
          if (Math.abs(Math.floor(A.x) % 2) === 1) {
            A.x = Math.ceil(A.x) - A.x;
          } else {
            A.x = A.x - Math.floor(A.x);
          }
      }
    }
    if (A.y < 0 || A.y > 1) {
      switch (this.wrapT) {
        case RepeatWrapping:
          A.y = A.y - Math.floor(A.y);
          break;
        case ClampToEdgeWrapping:
          A.y = A.y < 0 ? 0 : 1;
          break;
        case MirroredRepeatWrapping:
          if (Math.abs(Math.floor(A.y) % 2) === 1) {
            A.y = Math.ceil(A.y) - A.y;
          } else {
            A.y = A.y - Math.floor(A.y);
          }
      }
    }
    if (this.flipY) {
      A.y = 1 - A.y;
    }
    return A;
  }
  set needsUpdate(A) {
    if (A === true) {
      this.version++;
      this.source.needsUpdate = true;
    }
  }
  get encoding() {
    $t("THREE.Texture: Property .encoding has been replaced by .colorSpace.");
    if (this.colorSpace === SRGBColorSpace) {
      return sRGBEncoding;
    } else {
      return LinearEncoding;
    }
  }
  set encoding(A) {
    $t("THREE.Texture: Property .encoding has been replaced by .colorSpace.");
    this.colorSpace = A === sRGBEncoding ? SRGBColorSpace : NoColorSpace;
  }
}
Texture.DEFAULT_IMAGE = null;
Texture.DEFAULT_MAPPING = UVMapping;
Texture.DEFAULT_ANISOTROPY = 1;
export class Vector4 {
  constructor(A = 0, e = 0, t = 0, n = 1) {
    Vector4.prototype.isVector4 = true;
    this.x = A;
    this.y = e;
    this.z = t;
    this.w = n;
  }
  get width() {
    return this.z;
  }
  set width(A) {
    this.z = A;
  }
  get height() {
    return this.w;
  }
  set height(A) {
    this.w = A;
  }
  set(A, e, t, n) {
    this.x = A;
    this.y = e;
    this.z = t;
    this.w = n;
    return this;
  }
  setScalar(A) {
    this.x = A;
    this.y = A;
    this.z = A;
    this.w = A;
    return this;
  }
  setX(A) {
    this.x = A;
    return this;
  }
  setY(A) {
    this.y = A;
    return this;
  }
  setZ(A) {
    this.z = A;
    return this;
  }
  setW(A) {
    this.w = A;
    return this;
  }
  setComponent(A, e) {
    switch (A) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("index is out of range: " + A);
    }
    return this;
  }
  getComponent(A) {
    switch (A) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + A);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(A) {
    this.x = A.x;
    this.y = A.y;
    this.z = A.z;
    this.w = A.w !== undefined ? A.w : 1;
    return this;
  }
  add(A) {
    this.x += A.x;
    this.y += A.y;
    this.z += A.z;
    this.w += A.w;
    return this;
  }
  addScalar(A) {
    this.x += A;
    this.y += A;
    this.z += A;
    this.w += A;
    return this;
  }
  addVectors(A, e) {
    this.x = A.x + e.x;
    this.y = A.y + e.y;
    this.z = A.z + e.z;
    this.w = A.w + e.w;
    return this;
  }
  addScaledVector(A, e) {
    this.x += A.x * e;
    this.y += A.y * e;
    this.z += A.z * e;
    this.w += A.w * e;
    return this;
  }
  sub(A) {
    this.x -= A.x;
    this.y -= A.y;
    this.z -= A.z;
    this.w -= A.w;
    return this;
  }
  subScalar(A) {
    this.x -= A;
    this.y -= A;
    this.z -= A;
    this.w -= A;
    return this;
  }
  subVectors(A, e) {
    this.x = A.x - e.x;
    this.y = A.y - e.y;
    this.z = A.z - e.z;
    this.w = A.w - e.w;
    return this;
  }
  multiply(A) {
    this.x *= A.x;
    this.y *= A.y;
    this.z *= A.z;
    this.w *= A.w;
    return this;
  }
  multiplyScalar(A) {
    this.x *= A;
    this.y *= A;
    this.z *= A;
    this.w *= A;
    return this;
  }
  applyMatrix4(A) {
    const e = this.x;
    const t = this.y;
    const n = this.z;
    const i = this.w;
    const r = A.elements;
    this.x = r[0] * e + r[4] * t + r[8] * n + r[12] * i;
    this.y = r[1] * e + r[5] * t + r[9] * n + r[13] * i;
    this.z = r[2] * e + r[6] * t + r[10] * n + r[14] * i;
    this.w = r[3] * e + r[7] * t + r[11] * n + r[15] * i;
    return this;
  }
  divideScalar(A) {
    return this.multiplyScalar(1 / A);
  }
  setAxisAngleFromQuaternion(A) {
    this.w = Math.acos(A.w) * 2;
    const e = Math.sqrt(1 - A.w * A.w);
    if (e < 0.0001) {
      this.x = 1;
      this.y = 0;
      this.z = 0;
    } else {
      this.x = A.x / e;
      this.y = A.y / e;
      this.z = A.z / e;
    }
    return this;
  }
  setAxisAngleFromRotationMatrix(A) {
    let e;
    let t;
    let n;
    let i;
    const r = A.elements;
    const o = r[0];
    const s = r[4];
    const a = r[8];
    const B = r[1];
    const c = r[5];
    const g = r[9];
    const E = r[2];
    const Q = r[6];
    const u = r[10];
    if (
      Math.abs(s - B) < 0.01 &&
      Math.abs(a - E) < 0.01 &&
      Math.abs(g - Q) < 0.01
    ) {
      if (
        Math.abs(s + B) < 0.1 &&
        Math.abs(a + E) < 0.1 &&
        Math.abs(g + Q) < 0.1 &&
        Math.abs(o + c + u - 3) < 0.1
      ) {
        this.set(1, 0, 0, 0);
        return this;
      }
      e = Math.PI;
      const A = (o + 1) / 2;
      const r = (c + 1) / 2;
      const l = (u + 1) / 2;
      const h = (s + B) / 4;
      const w = (a + E) / 4;
      const C = (g + Q) / 4;
      if (A > r && A > l) {
        if (A < 0.01) {
          t = 0;
          n = 0.707106781;
          i = 0.707106781;
        } else {
          t = Math.sqrt(A);
          n = h / t;
          i = w / t;
        }
      } else if (r > l) {
        if (r < 0.01) {
          t = 0.707106781;
          n = 0;
          i = 0.707106781;
        } else {
          n = Math.sqrt(r);
          t = h / n;
          i = C / n;
        }
      } else if (l < 0.01) {
        t = 0.707106781;
        n = 0.707106781;
        i = 0;
      } else {
        i = Math.sqrt(l);
        t = w / i;
        n = C / i;
      }
      this.set(t, n, i, e);
      return this;
    }
    let l = Math.sqrt(
      (Q - g) * (Q - g) + (a - E) * (a - E) + (B - s) * (B - s),
    );
    if (Math.abs(l) < 0.001) {
      l = 1;
    }
    this.x = (Q - g) / l;
    this.y = (a - E) / l;
    this.z = (B - s) / l;
    this.w = Math.acos((o + c + u - 1) / 2);
    return this;
  }
  min(A) {
    this.x = Math.min(this.x, A.x);
    this.y = Math.min(this.y, A.y);
    this.z = Math.min(this.z, A.z);
    this.w = Math.min(this.w, A.w);
    return this;
  }
  max(A) {
    this.x = Math.max(this.x, A.x);
    this.y = Math.max(this.y, A.y);
    this.z = Math.max(this.z, A.z);
    this.w = Math.max(this.w, A.w);
    return this;
  }
  clamp(A, e) {
    this.x = Math.max(A.x, Math.min(e.x, this.x));
    this.y = Math.max(A.y, Math.min(e.y, this.y));
    this.z = Math.max(A.z, Math.min(e.z, this.z));
    this.w = Math.max(A.w, Math.min(e.w, this.w));
    return this;
  }
  clampScalar(A, e) {
    this.x = Math.max(A, Math.min(e, this.x));
    this.y = Math.max(A, Math.min(e, this.y));
    this.z = Math.max(A, Math.min(e, this.z));
    this.w = Math.max(A, Math.min(e, this.w));
    return this;
  }
  clampLength(A, e) {
    const t = this.length();
    return this.divideScalar(t || 1).multiplyScalar(
      Math.max(A, Math.min(e, t)),
    );
  }
  floor() {
    this.x = Math.floor(this.x);
    this.y = Math.floor(this.y);
    this.z = Math.floor(this.z);
    this.w = Math.floor(this.w);
    return this;
  }
  ceil() {
    this.x = Math.ceil(this.x);
    this.y = Math.ceil(this.y);
    this.z = Math.ceil(this.z);
    this.w = Math.ceil(this.w);
    return this;
  }
  round() {
    this.x = Math.round(this.x);
    this.y = Math.round(this.y);
    this.z = Math.round(this.z);
    this.w = Math.round(this.w);
    return this;
  }
  roundToZero() {
    this.x = this.x < 0 ? Math.ceil(this.x) : Math.floor(this.x);
    this.y = this.y < 0 ? Math.ceil(this.y) : Math.floor(this.y);
    this.z = this.z < 0 ? Math.ceil(this.z) : Math.floor(this.z);
    this.w = this.w < 0 ? Math.ceil(this.w) : Math.floor(this.w);
    return this;
  }
  negate() {
    this.x = -this.x;
    this.y = -this.y;
    this.z = -this.z;
    this.w = -this.w;
    return this;
  }
  dot(A) {
    return this.x * A.x + this.y * A.y + this.z * A.z + this.w * A.w;
  }
  lengthSq() {
    return (
      this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w
    );
  }
  length() {
    return Math.sqrt(
      this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w,
    );
  }
  manhattanLength() {
    return (
      Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w)
    );
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(A) {
    return this.normalize().multiplyScalar(A);
  }
  lerp(A, e) {
    this.x += (A.x - this.x) * e;
    this.y += (A.y - this.y) * e;
    this.z += (A.z - this.z) * e;
    this.w += (A.w - this.w) * e;
    return this;
  }
  lerpVectors(A, e, t) {
    this.x = A.x + (e.x - A.x) * t;
    this.y = A.y + (e.y - A.y) * t;
    this.z = A.z + (e.z - A.z) * t;
    this.w = A.w + (e.w - A.w) * t;
    return this;
  }
  equals(A) {
    return A.x === this.x && A.y === this.y && A.z === this.z && A.w === this.w;
  }
  fromArray(A, e = 0) {
    this.x = A[e];
    this.y = A[e + 1];
    this.z = A[e + 2];
    this.w = A[e + 3];
    return this;
  }
  toArray(A = [], e = 0) {
    A[e] = this.x;
    A[e + 1] = this.y;
    A[e + 2] = this.z;
    A[e + 3] = this.w;
    return A;
  }
  fromBufferAttribute(A, e) {
    this.x = A.getX(e);
    this.y = A.getY(e);
    this.z = A.getZ(e);
    this.w = A.getW(e);
    return this;
  }
  random() {
    this.x = Math.random();
    this.y = Math.random();
    this.z = Math.random();
    this.w = Math.random();
    return this;
  }
  *[Symbol.iterator]() {
    yield this.x;
    yield this.y;
    yield this.z;
    yield this.w;
  }
}
export class WebGLRenderTarget extends EventDispatcher {
  constructor(A = 1, e = 1, t = {}) {
    super();
    this.isWebGLRenderTarget = true;
    this.width = A;
    this.height = e;
    this.depth = 1;
    this.scissor = new Vector4(0, 0, A, e);
    this.scissorTest = false;
    this.viewport = new Vector4(0, 0, A, e);
    const n = {
      width: A,
      height: e,
      depth: 1,
    };
    if (t.encoding !== undefined) {
      $t(
        "THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace.",
      );
      t.colorSpace =
        t.encoding === sRGBEncoding ? SRGBColorSpace : NoColorSpace;
    }
    this.texture = new Texture(
      n,
      t.mapping,
      t.wrapS,
      t.wrapT,
      t.magFilter,
      t.minFilter,
      t.format,
      t.type,
      t.anisotropy,
      t.colorSpace,
    );
    this.texture.isRenderTargetTexture = true;
    this.texture.flipY = false;
    this.texture.generateMipmaps =
      t.generateMipmaps !== undefined && t.generateMipmaps;
    this.texture.internalFormat =
      t.internalFormat !== undefined ? t.internalFormat : null;
    this.texture.minFilter =
      t.minFilter !== undefined ? t.minFilter : LinearFilter;
    this.depthBuffer = t.depthBuffer === undefined || t.depthBuffer;
    this.stencilBuffer = t.stencilBuffer !== undefined && t.stencilBuffer;
    this.depthTexture = t.depthTexture !== undefined ? t.depthTexture : null;
    this.samples = t.samples !== undefined ? t.samples : 0;
  }
  setSize(A, e, t = 1) {
    if (this.width !== A || this.height !== e || this.depth !== t) {
      this.width = A;
      this.height = e;
      this.depth = t;
      this.texture.image.width = A;
      this.texture.image.height = e;
      this.texture.image.depth = t;
      this.dispose();
    }
    this.viewport.set(0, 0, A, e);
    this.scissor.set(0, 0, A, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(A) {
    this.width = A.width;
    this.height = A.height;
    this.depth = A.depth;
    this.scissor.copy(A.scissor);
    this.scissorTest = A.scissorTest;
    this.viewport.copy(A.viewport);
    this.texture = A.texture.clone();
    this.texture.isRenderTargetTexture = true;
    const e = Object.assign({}, A.texture.image);
    this.texture.source = new Source(e);
    this.depthBuffer = A.depthBuffer;
    this.stencilBuffer = A.stencilBuffer;
    if (A.depthTexture !== null) {
      this.depthTexture = A.depthTexture.clone();
    }
    this.samples = A.samples;
    return this;
  }
  dispose() {
    this.dispatchEvent({
      type: "dispose",
    });
  }
}
export class DataArrayTexture extends Texture {
  constructor(A = null, e = 1, t = 1, n = 1) {
    super(null);
    this.isDataArrayTexture = true;
    this.image = {
      data: A,
      width: e,
      height: t,
      depth: n,
    };
    this.magFilter = NearestFilter;
    this.minFilter = NearestFilter;
    this.wrapR = ClampToEdgeWrapping;
    this.generateMipmaps = false;
    this.flipY = false;
    this.unpackAlignment = 1;
  }
}
export class WebGLArrayRenderTarget extends WebGLRenderTarget {
  constructor(A = 1, e = 1, t = 1) {
    super(A, e);
    this.isWebGLArrayRenderTarget = true;
    this.depth = t;
    this.texture = new DataArrayTexture(null, A, e, t);
    this.texture.isRenderTargetTexture = true;
  }
}
export class Data3DTexture extends Texture {
  constructor(A = null, e = 1, t = 1, n = 1) {
    super(null);
    this.isData3DTexture = true;
    this.image = {
      data: A,
      width: e,
      height: t,
      depth: n,
    };
    this.magFilter = NearestFilter;
    this.minFilter = NearestFilter;
    this.wrapR = ClampToEdgeWrapping;
    this.generateMipmaps = false;
    this.flipY = false;
    this.unpackAlignment = 1;
  }
}
export class WebGL3DRenderTarget extends WebGLRenderTarget {
  constructor(A = 1, e = 1, t = 1) {
    super(A, e);
    this.isWebGL3DRenderTarget = true;
    this.depth = t;
    this.texture = new Data3DTexture(null, A, e, t);
    this.texture.isRenderTargetTexture = true;
  }
}
export class WebGLMultipleRenderTargets extends WebGLRenderTarget {
  constructor(_param, _param2, A = 1) {
    super(
      arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1,
      arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1,
      arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {},
    );
    this.isWebGLMultipleRenderTargets = true;
    const e = this.texture;
    this.texture = [];
    for (let t = 0; t < A; t++) {
      this.texture[t] = e.clone();
      this.texture[t].isRenderTargetTexture = true;
    }
  }
  setSize(A, e, t = 1) {
    if (this.width !== A || this.height !== e || this.depth !== t) {
      this.width = A;
      this.height = e;
      this.depth = t;
      for (let n = 0, i = this.texture.length; n < i; n++) {
        this.texture[n].image.width = A;
        this.texture[n].image.height = e;
        this.texture[n].image.depth = t;
      }
      this.dispose();
    }
    this.viewport.set(0, 0, A, e);
    this.scissor.set(0, 0, A, e);
    return this;
  }
  copy(A) {
    this.dispose();
    this.width = A.width;
    this.height = A.height;
    this.depth = A.depth;
    this.scissor.copy(A.scissor);
    this.scissorTest = A.scissorTest;
    this.viewport.copy(A.viewport);
    this.depthBuffer = A.depthBuffer;
    this.stencilBuffer = A.stencilBuffer;
    if (A.depthTexture !== null) {
      this.depthTexture = A.depthTexture.clone();
    }
    this.texture.length = 0;
    for (let e = 0, t = A.texture.length; e < t; e++) {
      this.texture[e] = A.texture[e].clone();
      this.texture[e].isRenderTargetTexture = true;
    }
    return this;
  }
}
export class Quaternion {
  constructor(A = 0, e = 0, t = 0, n = 1) {
    this.isQuaternion = true;
    this._x = A;
    this._y = e;
    this._z = t;
    this._w = n;
  }
  static slerpFlat(A, e, t, n, i, r, o) {
    let s = t[n + 0];
    let a = t[n + 1];
    let B = t[n + 2];
    let c = t[n + 3];
    const g = i[r + 0];
    const E = i[r + 1];
    const Q = i[r + 2];
    const u = i[r + 3];
    if (o === 0) {
      A[e + 0] = s;
      A[e + 1] = a;
      A[e + 2] = B;
      A[e + 3] = c;
      return;
    }
    if (o === 1) {
      A[e + 0] = g;
      A[e + 1] = E;
      A[e + 2] = Q;
      A[e + 3] = u;
      return;
    }
    if (c !== u || s !== g || a !== E || B !== Q) {
      let A = 1 - o;
      const e = s * g + a * E + B * Q + c * u;
      const t = e >= 0 ? 1 : -1;
      const n = 1 - e * e;
      if (n > Number.EPSILON) {
        const i = Math.sqrt(n);
        const r = Math.atan2(i, e * t);
        A = Math.sin(A * r) / i;
        o = Math.sin(o * r) / i;
      }
      const i = o * t;
      s = s * A + g * i;
      a = a * A + E * i;
      B = B * A + Q * i;
      c = c * A + u * i;
      if (A === 1 - o) {
        const A = 1 / Math.sqrt(s * s + a * a + B * B + c * c);
        s *= A;
        a *= A;
        B *= A;
        c *= A;
      }
    }
    A[e] = s;
    A[e + 1] = a;
    A[e + 2] = B;
    A[e + 3] = c;
  }
  static multiplyQuaternionsFlat(A, e, t, n, i, r) {
    const o = t[n];
    const s = t[n + 1];
    const a = t[n + 2];
    const B = t[n + 3];
    const c = i[r];
    const g = i[r + 1];
    const E = i[r + 2];
    const Q = i[r + 3];
    A[e] = o * Q + B * c + s * E - a * g;
    A[e + 1] = s * Q + B * g + a * c - o * E;
    A[e + 2] = a * Q + B * E + o * g - s * c;
    A[e + 3] = B * Q - o * c - s * g - a * E;
    return A;
  }
  get x() {
    return this._x;
  }
  set x(A) {
    this._x = A;
    this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(A) {
    this._y = A;
    this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(A) {
    this._z = A;
    this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(A) {
    this._w = A;
    this._onChangeCallback();
  }
  set(A, e, t, n) {
    this._x = A;
    this._y = e;
    this._z = t;
    this._w = n;
    this._onChangeCallback();
    return this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(A) {
    this._x = A.x;
    this._y = A.y;
    this._z = A.z;
    this._w = A.w;
    this._onChangeCallback();
    return this;
  }
  setFromEuler(A, e) {
    const t = A._x;
    const n = A._y;
    const i = A._z;
    const r = A._order;
    const o = Math.cos;
    const s = Math.sin;
    const a = o(t / 2);
    const B = o(n / 2);
    const c = o(i / 2);
    const g = s(t / 2);
    const E = s(n / 2);
    const Q = s(i / 2);
    switch (r) {
      case "XYZ":
        this._x = g * B * c + a * E * Q;
        this._y = a * E * c - g * B * Q;
        this._z = a * B * Q + g * E * c;
        this._w = a * B * c - g * E * Q;
        break;
      case "YXZ":
        this._x = g * B * c + a * E * Q;
        this._y = a * E * c - g * B * Q;
        this._z = a * B * Q - g * E * c;
        this._w = a * B * c + g * E * Q;
        break;
      case "ZXY":
        this._x = g * B * c - a * E * Q;
        this._y = a * E * c + g * B * Q;
        this._z = a * B * Q + g * E * c;
        this._w = a * B * c - g * E * Q;
        break;
      case "ZYX":
        this._x = g * B * c - a * E * Q;
        this._y = a * E * c + g * B * Q;
        this._z = a * B * Q - g * E * c;
        this._w = a * B * c + g * E * Q;
        break;
      case "YZX":
        this._x = g * B * c + a * E * Q;
        this._y = a * E * c + g * B * Q;
        this._z = a * B * Q - g * E * c;
        this._w = a * B * c - g * E * Q;
        break;
      case "XZY":
        this._x = g * B * c - a * E * Q;
        this._y = a * E * c - g * B * Q;
        this._z = a * B * Q + g * E * c;
        this._w = a * B * c + g * E * Q;
        break;
      default:
        console.warn(
          "THREE.Quaternion: .setFromEuler() encountered an unknown order: " +
            r,
        );
    }
    if (e !== false) {
      this._onChangeCallback();
    }
    return this;
  }
  setFromAxisAngle(A, e) {
    const t = e / 2;
    const n = Math.sin(t);
    this._x = A.x * n;
    this._y = A.y * n;
    this._z = A.z * n;
    this._w = Math.cos(t);
    this._onChangeCallback();
    return this;
  }
  setFromRotationMatrix(A) {
    const e = A.elements;
    const t = e[0];
    const n = e[4];
    const i = e[8];
    const r = e[1];
    const o = e[5];
    const s = e[9];
    const a = e[2];
    const B = e[6];
    const c = e[10];
    const g = t + o + c;
    if (g > 0) {
      const A = 0.5 / Math.sqrt(g + 1);
      this._w = 0.25 / A;
      this._x = (B - s) * A;
      this._y = (i - a) * A;
      this._z = (r - n) * A;
    } else if (t > o && t > c) {
      const A = Math.sqrt(1 + t - o - c) * 2;
      this._w = (B - s) / A;
      this._x = A * 0.25;
      this._y = (n + r) / A;
      this._z = (i + a) / A;
    } else if (o > c) {
      const A = Math.sqrt(1 + o - t - c) * 2;
      this._w = (i - a) / A;
      this._x = (n + r) / A;
      this._y = A * 0.25;
      this._z = (s + B) / A;
    } else {
      const A = Math.sqrt(1 + c - t - o) * 2;
      this._w = (r - n) / A;
      this._x = (i + a) / A;
      this._y = (s + B) / A;
      this._z = A * 0.25;
    }
    this._onChangeCallback();
    return this;
  }
  setFromUnitVectors(A, e) {
    let t = A.dot(e) + 1;
    if (t < Number.EPSILON) {
      t = 0;
      if (Math.abs(A.x) > Math.abs(A.z)) {
        this._x = -A.y;
        this._y = A.x;
        this._z = 0;
        this._w = t;
      } else {
        this._x = 0;
        this._y = -A.z;
        this._z = A.y;
        this._w = t;
      }
    } else {
      this._x = A.y * e.z - A.z * e.y;
      this._y = A.z * e.x - A.x * e.z;
      this._z = A.x * e.y - A.y * e.x;
      this._w = t;
    }
    return this.normalize();
  }
  angleTo(A) {
    return Math.acos(Math.abs(St(this.dot(A), -1, 1))) * 2;
  }
  rotateTowards(A, e) {
    const t = this.angleTo(A);
    if (t === 0) {
      return this;
    }
    const n = Math.min(1, e / t);
    this.slerp(A, n);
    return this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    this._x *= -1;
    this._y *= -1;
    this._z *= -1;
    this._onChangeCallback();
    return this;
  }
  dot(A) {
    return this._x * A._x + this._y * A._y + this._z * A._z + this._w * A._w;
  }
  lengthSq() {
    return (
      this._x * this._x +
      this._y * this._y +
      this._z * this._z +
      this._w * this._w
    );
  }
  length() {
    return Math.sqrt(
      this._x * this._x +
        this._y * this._y +
        this._z * this._z +
        this._w * this._w,
    );
  }
  normalize() {
    let A = this.length();
    if (A === 0) {
      this._x = 0;
      this._y = 0;
      this._z = 0;
      this._w = 1;
    } else {
      A = 1 / A;
      this._x = this._x * A;
      this._y = this._y * A;
      this._z = this._z * A;
      this._w = this._w * A;
    }
    this._onChangeCallback();
    return this;
  }
  multiply(A) {
    return this.multiplyQuaternions(this, A);
  }
  premultiply(A) {
    return this.multiplyQuaternions(A, this);
  }
  multiplyQuaternions(A, e) {
    const t = A._x;
    const n = A._y;
    const i = A._z;
    const r = A._w;
    const o = e._x;
    const s = e._y;
    const a = e._z;
    const B = e._w;
    this._x = t * B + r * o + n * a - i * s;
    this._y = n * B + r * s + i * o - t * a;
    this._z = i * B + r * a + t * s - n * o;
    this._w = r * B - t * o - n * s - i * a;
    this._onChangeCallback();
    return this;
  }
  slerp(A, e) {
    if (e === 0) {
      return this;
    }
    if (e === 1) {
      return this.copy(A);
    }
    const t = this._x;
    const n = this._y;
    const i = this._z;
    const r = this._w;
    let o = r * A._w + t * A._x + n * A._y + i * A._z;
    if (o < 0) {
      this._w = -A._w;
      this._x = -A._x;
      this._y = -A._y;
      this._z = -A._z;
      o = -o;
    } else {
      this.copy(A);
    }
    if (o >= 1) {
      this._w = r;
      this._x = t;
      this._y = n;
      this._z = i;
      return this;
    }
    const s = 1 - o * o;
    if (s <= Number.EPSILON) {
      const A = 1 - e;
      this._w = A * r + e * this._w;
      this._x = A * t + e * this._x;
      this._y = A * n + e * this._y;
      this._z = A * i + e * this._z;
      this.normalize();
      this._onChangeCallback();
      return this;
    }
    const a = Math.sqrt(s);
    const B = Math.atan2(a, o);
    const c = Math.sin((1 - e) * B) / a;
    const g = Math.sin(e * B) / a;
    this._w = r * c + this._w * g;
    this._x = t * c + this._x * g;
    this._y = n * c + this._y * g;
    this._z = i * c + this._z * g;
    this._onChangeCallback();
    return this;
  }
  slerpQuaternions(A, e, t) {
    return this.copy(A).slerp(e, t);
  }
  random() {
    const A = Math.random();
    const e = Math.sqrt(1 - A);
    const t = Math.sqrt(A);
    const n = Math.PI * 2 * Math.random();
    const i = Math.PI * 2 * Math.random();
    return this.set(
      e * Math.cos(n),
      t * Math.sin(i),
      t * Math.cos(i),
      e * Math.sin(n),
    );
  }
  equals(A) {
    return (
      A._x === this._x &&
      A._y === this._y &&
      A._z === this._z &&
      A._w === this._w
    );
  }
  fromArray(A, e = 0) {
    this._x = A[e];
    this._y = A[e + 1];
    this._z = A[e + 2];
    this._w = A[e + 3];
    this._onChangeCallback();
    return this;
  }
  toArray(A = [], e = 0) {
    A[e] = this._x;
    A[e + 1] = this._y;
    A[e + 2] = this._z;
    A[e + 3] = this._w;
    return A;
  }
  fromBufferAttribute(A, e) {
    this._x = A.getX(e);
    this._y = A.getY(e);
    this._z = A.getZ(e);
    this._w = A.getW(e);
    return this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(A) {
    this._onChangeCallback = A;
    return this;
  }
  _onChangeCallback() {}
  *[Symbol.iterator]() {
    yield this._x;
    yield this._y;
    yield this._z;
    yield this._w;
  }
}
export class Vector3 {
  constructor(A = 0, e = 0, t = 0) {
    Vector3.prototype.isVector3 = true;
    this.x = A;
    this.y = e;
    this.z = t;
  }
  set(A, e, t = this.z) {
    this.x = A;
    this.y = e;
    this.z = t;
    return this;
  }
  setScalar(A) {
    this.x = A;
    this.y = A;
    this.z = A;
    return this;
  }
  setX(A) {
    this.x = A;
    return this;
  }
  setY(A) {
    this.y = A;
    return this;
  }
  setZ(A) {
    this.z = A;
    return this;
  }
  setComponent(A, e) {
    switch (A) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("index is out of range: " + A);
    }
    return this;
  }
  getComponent(A) {
    switch (A) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + A);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(A) {
    this.x = A.x;
    this.y = A.y;
    this.z = A.z;
    return this;
  }
  add(A) {
    this.x += A.x;
    this.y += A.y;
    this.z += A.z;
    return this;
  }
  addScalar(A) {
    this.x += A;
    this.y += A;
    this.z += A;
    return this;
  }
  addVectors(A, e) {
    this.x = A.x + e.x;
    this.y = A.y + e.y;
    this.z = A.z + e.z;
    return this;
  }
  addScaledVector(A, e) {
    this.x += A.x * e;
    this.y += A.y * e;
    this.z += A.z * e;
    return this;
  }
  sub(A) {
    this.x -= A.x;
    this.y -= A.y;
    this.z -= A.z;
    return this;
  }
  subScalar(A) {
    this.x -= A;
    this.y -= A;
    this.z -= A;
    return this;
  }
  subVectors(A, e) {
    this.x = A.x - e.x;
    this.y = A.y - e.y;
    this.z = A.z - e.z;
    return this;
  }
  multiply(A) {
    this.x *= A.x;
    this.y *= A.y;
    this.z *= A.z;
    return this;
  }
  multiplyScalar(A) {
    this.x *= A;
    this.y *= A;
    this.z *= A;
    return this;
  }
  multiplyVectors(A, e) {
    this.x = A.x * e.x;
    this.y = A.y * e.y;
    this.z = A.z * e.z;
    return this;
  }
  applyEuler(A) {
    return this.applyQuaternion(Fn.setFromEuler(A));
  }
  applyAxisAngle(A, e) {
    return this.applyQuaternion(Fn.setFromAxisAngle(A, e));
  }
  applyMatrix3(A) {
    const e = this.x;
    const t = this.y;
    const n = this.z;
    const i = A.elements;
    this.x = i[0] * e + i[3] * t + i[6] * n;
    this.y = i[1] * e + i[4] * t + i[7] * n;
    this.z = i[2] * e + i[5] * t + i[8] * n;
    return this;
  }
  applyNormalMatrix(A) {
    return this.applyMatrix3(A).normalize();
  }
  applyMatrix4(A) {
    const e = this.x;
    const t = this.y;
    const n = this.z;
    const i = A.elements;
    const r = 1 / (i[3] * e + i[7] * t + i[11] * n + i[15]);
    this.x = (i[0] * e + i[4] * t + i[8] * n + i[12]) * r;
    this.y = (i[1] * e + i[5] * t + i[9] * n + i[13]) * r;
    this.z = (i[2] * e + i[6] * t + i[10] * n + i[14]) * r;
    return this;
  }
  applyQuaternion(A) {
    const e = this.x;
    const t = this.y;
    const n = this.z;
    const i = A.x;
    const r = A.y;
    const o = A.z;
    const s = A.w;
    const a = s * e + r * n - o * t;
    const B = s * t + o * e - i * n;
    const c = s * n + i * t - r * e;
    const g = -i * e - r * t - o * n;
    this.x = a * s + g * -i + B * -o - c * -r;
    this.y = B * s + g * -r + c * -i - a * -o;
    this.z = c * s + g * -o + a * -r - B * -i;
    return this;
  }
  project(A) {
    return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(
      A.projectionMatrix,
    );
  }
  unproject(A) {
    return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(
      A.matrixWorld,
    );
  }
  transformDirection(A) {
    const e = this.x;
    const t = this.y;
    const n = this.z;
    const i = A.elements;
    this.x = i[0] * e + i[4] * t + i[8] * n;
    this.y = i[1] * e + i[5] * t + i[9] * n;
    this.z = i[2] * e + i[6] * t + i[10] * n;
    return this.normalize();
  }
  divide(A) {
    this.x /= A.x;
    this.y /= A.y;
    this.z /= A.z;
    return this;
  }
  divideScalar(A) {
    return this.multiplyScalar(1 / A);
  }
  min(A) {
    this.x = Math.min(this.x, A.x);
    this.y = Math.min(this.y, A.y);
    this.z = Math.min(this.z, A.z);
    return this;
  }
  max(A) {
    this.x = Math.max(this.x, A.x);
    this.y = Math.max(this.y, A.y);
    this.z = Math.max(this.z, A.z);
    return this;
  }
  clamp(A, e) {
    this.x = Math.max(A.x, Math.min(e.x, this.x));
    this.y = Math.max(A.y, Math.min(e.y, this.y));
    this.z = Math.max(A.z, Math.min(e.z, this.z));
    return this;
  }
  clampScalar(A, e) {
    this.x = Math.max(A, Math.min(e, this.x));
    this.y = Math.max(A, Math.min(e, this.y));
    this.z = Math.max(A, Math.min(e, this.z));
    return this;
  }
  clampLength(A, e) {
    const t = this.length();
    return this.divideScalar(t || 1).multiplyScalar(
      Math.max(A, Math.min(e, t)),
    );
  }
  floor() {
    this.x = Math.floor(this.x);
    this.y = Math.floor(this.y);
    this.z = Math.floor(this.z);
    return this;
  }
  ceil() {
    this.x = Math.ceil(this.x);
    this.y = Math.ceil(this.y);
    this.z = Math.ceil(this.z);
    return this;
  }
  round() {
    this.x = Math.round(this.x);
    this.y = Math.round(this.y);
    this.z = Math.round(this.z);
    return this;
  }
  roundToZero() {
    this.x = this.x < 0 ? Math.ceil(this.x) : Math.floor(this.x);
    this.y = this.y < 0 ? Math.ceil(this.y) : Math.floor(this.y);
    this.z = this.z < 0 ? Math.ceil(this.z) : Math.floor(this.z);
    return this;
  }
  negate() {
    this.x = -this.x;
    this.y = -this.y;
    this.z = -this.z;
    return this;
  }
  dot(A) {
    return this.x * A.x + this.y * A.y + this.z * A.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(A) {
    return this.normalize().multiplyScalar(A);
  }
  lerp(A, e) {
    this.x += (A.x - this.x) * e;
    this.y += (A.y - this.y) * e;
    this.z += (A.z - this.z) * e;
    return this;
  }
  lerpVectors(A, e, t) {
    this.x = A.x + (e.x - A.x) * t;
    this.y = A.y + (e.y - A.y) * t;
    this.z = A.z + (e.z - A.z) * t;
    return this;
  }
  cross(A) {
    return this.crossVectors(this, A);
  }
  crossVectors(A, e) {
    const t = A.x;
    const n = A.y;
    const i = A.z;
    const r = e.x;
    const o = e.y;
    const s = e.z;
    this.x = n * s - i * o;
    this.y = i * r - t * s;
    this.z = t * o - n * r;
    return this;
  }
  projectOnVector(A) {
    const e = A.lengthSq();
    if (e === 0) {
      return this.set(0, 0, 0);
    }
    const t = A.dot(this) / e;
    return this.copy(A).multiplyScalar(t);
  }
  projectOnPlane(A) {
    fn.copy(this).projectOnVector(A);
    return this.sub(fn);
  }
  reflect(A) {
    return this.sub(fn.copy(A).multiplyScalar(this.dot(A) * 2));
  }
  angleTo(A) {
    const e = Math.sqrt(this.lengthSq() * A.lengthSq());
    if (e === 0) {
      return Math.PI / 2;
    }
    const t = this.dot(A) / e;
    return Math.acos(St(t, -1, 1));
  }
  distanceTo(A) {
    return Math.sqrt(this.distanceToSquared(A));
  }
  distanceToSquared(A) {
    const e = this.x - A.x;
    const t = this.y - A.y;
    const n = this.z - A.z;
    return e * e + t * t + n * n;
  }
  manhattanDistanceTo(A) {
    return (
      Math.abs(this.x - A.x) + Math.abs(this.y - A.y) + Math.abs(this.z - A.z)
    );
  }
  setFromSpherical(A) {
    return this.setFromSphericalCoords(A.radius, A.phi, A.theta);
  }
  setFromSphericalCoords(A, e, t) {
    const n = Math.sin(e) * A;
    this.x = n * Math.sin(t);
    this.y = Math.cos(e) * A;
    this.z = n * Math.cos(t);
    return this;
  }
  setFromCylindrical(A) {
    return this.setFromCylindricalCoords(A.radius, A.theta, A.y);
  }
  setFromCylindricalCoords(A, e, t) {
    this.x = A * Math.sin(e);
    this.y = t;
    this.z = A * Math.cos(e);
    return this;
  }
  setFromMatrixPosition(A) {
    const e = A.elements;
    this.x = e[12];
    this.y = e[13];
    this.z = e[14];
    return this;
  }
  setFromMatrixScale(A) {
    const e = this.setFromMatrixColumn(A, 0).length();
    const t = this.setFromMatrixColumn(A, 1).length();
    const n = this.setFromMatrixColumn(A, 2).length();
    this.x = e;
    this.y = t;
    this.z = n;
    return this;
  }
  setFromMatrixColumn(A, e) {
    return this.fromArray(A.elements, e * 4);
  }
  setFromMatrix3Column(A, e) {
    return this.fromArray(A.elements, e * 3);
  }
  setFromEuler(A) {
    this.x = A._x;
    this.y = A._y;
    this.z = A._z;
    return this;
  }
  setFromColor(A) {
    this.x = A.r;
    this.y = A.g;
    this.z = A.b;
    return this;
  }
  equals(A) {
    return A.x === this.x && A.y === this.y && A.z === this.z;
  }
  fromArray(A, e = 0) {
    this.x = A[e];
    this.y = A[e + 1];
    this.z = A[e + 2];
    return this;
  }
  toArray(A = [], e = 0) {
    A[e] = this.x;
    A[e + 1] = this.y;
    A[e + 2] = this.z;
    return A;
  }
  fromBufferAttribute(A, e) {
    this.x = A.getX(e);
    this.y = A.getY(e);
    this.z = A.getZ(e);
    return this;
  }
  random() {
    this.x = Math.random();
    this.y = Math.random();
    this.z = Math.random();
    return this;
  }
  randomDirection() {
    const A = (Math.random() - 0.5) * 2;
    const e = Math.random() * Math.PI * 2;
    const t = Math.sqrt(1 - A ** 2);
    this.x = t * Math.cos(e);
    this.y = t * Math.sin(e);
    this.z = A;
    return this;
  }
  *[Symbol.iterator]() {
    yield this.x;
    yield this.y;
    yield this.z;
  }
}
const fn = new Vector3();
const Fn = new Quaternion();
export class Box3 {
  constructor(
    A = new Vector3(Infinity, Infinity, Infinity),
    e = new Vector3(-Infinity, -Infinity, -Infinity),
  ) {
    this.isBox3 = true;
    this.min = A;
    this.max = e;
  }
  set(A, e) {
    this.min.copy(A);
    this.max.copy(e);
    return this;
  }
  setFromArray(A) {
    this.makeEmpty();
    for (let e = 0, t = A.length; e < t; e += 3) {
      this.expandByPoint(Nn.fromArray(A, e));
    }
    return this;
  }
  setFromBufferAttribute(A) {
    this.makeEmpty();
    for (let e = 0, t = A.count; e < t; e++) {
      this.expandByPoint(Nn.fromBufferAttribute(A, e));
    }
    return this;
  }
  setFromPoints(A) {
    this.makeEmpty();
    for (let e = 0, t = A.length; e < t; e++) {
      this.expandByPoint(A[e]);
    }
    return this;
  }
  setFromCenterAndSize(A, e) {
    const t = Nn.copy(e).multiplyScalar(0.5);
    this.min.copy(A).sub(t);
    this.max.copy(A).add(t);
    return this;
  }
  setFromObject(A, e = false) {
    this.makeEmpty();
    return this.expandByObject(A, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(A) {
    this.min.copy(A.min);
    this.max.copy(A.max);
    return this;
  }
  makeEmpty() {
    this.min.x = this.min.y = this.min.z = Infinity;
    this.max.x = this.max.y = this.max.z = -Infinity;
    return this;
  }
  isEmpty() {
    return (
      this.max.x < this.min.x ||
      this.max.y < this.min.y ||
      this.max.z < this.min.z
    );
  }
  getCenter(A) {
    if (this.isEmpty()) {
      return A.set(0, 0, 0);
    } else {
      return A.addVectors(this.min, this.max).multiplyScalar(0.5);
    }
  }
  getSize(A) {
    if (this.isEmpty()) {
      return A.set(0, 0, 0);
    } else {
      return A.subVectors(this.max, this.min);
    }
  }
  expandByPoint(A) {
    this.min.min(A);
    this.max.max(A);
    return this;
  }
  expandByVector(A) {
    this.min.sub(A);
    this.max.add(A);
    return this;
  }
  expandByScalar(A) {
    this.min.addScalar(-A);
    this.max.addScalar(A);
    return this;
  }
  expandByObject(A, e = false) {
    A.updateWorldMatrix(false, false);
    if (A.boundingBox !== undefined) {
      if (A.boundingBox === null) {
        A.computeBoundingBox();
      }
      yn.copy(A.boundingBox);
      yn.applyMatrix4(A.matrixWorld);
      this.union(yn);
    } else {
      const t = A.geometry;
      if (t !== undefined) {
        if (
          e &&
          t.attributes !== undefined &&
          t.attributes.position !== undefined
        ) {
          const e = t.attributes.position;
          for (let t = 0, n = e.count; t < n; t++) {
            Nn.fromBufferAttribute(e, t).applyMatrix4(A.matrixWorld);
            this.expandByPoint(Nn);
          }
        } else {
          if (t.boundingBox === null) {
            t.computeBoundingBox();
          }
          yn.copy(t.boundingBox);
          yn.applyMatrix4(A.matrixWorld);
          this.union(yn);
        }
      }
    }
    const t = A.children;
    for (let A = 0, n = t.length; A < n; A++) {
      this.expandByObject(t[A], e);
    }
    return this;
  }
  containsPoint(A) {
    return (
      !(A.x < this.min.x) &&
      !(A.x > this.max.x) &&
      !(A.y < this.min.y) &&
      !(A.y > this.max.y) &&
      !(A.z < this.min.z) &&
      !(A.z > this.max.z)
    );
  }
  containsBox(A) {
    return (
      this.min.x <= A.min.x &&
      A.max.x <= this.max.x &&
      this.min.y <= A.min.y &&
      A.max.y <= this.max.y &&
      this.min.z <= A.min.z &&
      A.max.z <= this.max.z
    );
  }
  getParameter(A, e) {
    return e.set(
      (A.x - this.min.x) / (this.max.x - this.min.x),
      (A.y - this.min.y) / (this.max.y - this.min.y),
      (A.z - this.min.z) / (this.max.z - this.min.z),
    );
  }
  intersectsBox(A) {
    return (
      !(A.max.x < this.min.x) &&
      !(A.min.x > this.max.x) &&
      !(A.max.y < this.min.y) &&
      !(A.min.y > this.max.y) &&
      !(A.max.z < this.min.z) &&
      !(A.min.z > this.max.z)
    );
  }
  intersectsSphere(A) {
    this.clampPoint(A.center, Nn);
    return Nn.distanceToSquared(A.center) <= A.radius * A.radius;
  }
  intersectsPlane(A) {
    let e;
    let t;
    if (A.normal.x > 0) {
      e = A.normal.x * this.min.x;
      t = A.normal.x * this.max.x;
    } else {
      e = A.normal.x * this.max.x;
      t = A.normal.x * this.min.x;
    }
    if (A.normal.y > 0) {
      e += A.normal.y * this.min.y;
      t += A.normal.y * this.max.y;
    } else {
      e += A.normal.y * this.max.y;
      t += A.normal.y * this.min.y;
    }
    if (A.normal.z > 0) {
      e += A.normal.z * this.min.z;
      t += A.normal.z * this.max.z;
    } else {
      e += A.normal.z * this.max.z;
      t += A.normal.z * this.min.z;
    }
    return e <= -A.constant && t >= -A.constant;
  }
  intersectsTriangle(A) {
    if (this.isEmpty()) {
      return false;
    }
    this.getCenter(Sn);
    Hn.subVectors(this.max, Sn);
    Un.subVectors(A.a, Sn);
    Tn.subVectors(A.b, Sn);
    xn.subVectors(A.c, Sn);
    Rn.subVectors(Tn, Un);
    Gn.subVectors(xn, Tn);
    bn.subVectors(Un, xn);
    let e = [
      0,
      -Rn.z,
      Rn.y,
      0,
      -Gn.z,
      Gn.y,
      0,
      -bn.z,
      bn.y,
      Rn.z,
      0,
      -Rn.x,
      Gn.z,
      0,
      -Gn.x,
      bn.z,
      0,
      -bn.x,
      -Rn.y,
      Rn.x,
      0,
      -Gn.y,
      Gn.x,
      0,
      -bn.y,
      bn.x,
      0,
    ];
    return (
      !!jn(e, Un, Tn, xn, Hn) &&
      ((e = [1, 0, 0, 0, 1, 0, 0, 0, 1]),
      !!jn(e, Un, Tn, xn, Hn) &&
        (vn.crossVectors(Rn, Gn),
        (e = [vn.x, vn.y, vn.z]),
        jn(e, Un, Tn, xn, Hn)))
    );
  }
  clampPoint(A, e) {
    return e.copy(A).clamp(this.min, this.max);
  }
  distanceToPoint(A) {
    return this.clampPoint(A, Nn).distanceTo(A);
  }
  getBoundingSphere(A) {
    if (this.isEmpty()) {
      A.makeEmpty();
    } else {
      this.getCenter(A.center);
      A.radius = this.getSize(Nn).length() * 0.5;
    }
    return A;
  }
  intersect(A) {
    this.min.max(A.min);
    this.max.min(A.max);
    if (this.isEmpty()) {
      this.makeEmpty();
    }
    return this;
  }
  union(A) {
    this.min.min(A.min);
    this.max.max(A.max);
    return this;
  }
  applyMatrix4(A) {
    if (!this.isEmpty()) {
      Yn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(A);
      Yn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(A);
      Yn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(A);
      Yn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(A);
      Yn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(A);
      Yn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(A);
      Yn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(A);
      Yn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(A);
      this.setFromPoints(Yn);
    }
    return this;
  }
  translate(A) {
    this.min.add(A);
    this.max.add(A);
    return this;
  }
  equals(A) {
    return A.min.equals(this.min) && A.max.equals(this.max);
  }
}
const Yn = [
  new Vector3(),
  new Vector3(),
  new Vector3(),
  new Vector3(),
  new Vector3(),
  new Vector3(),
  new Vector3(),
  new Vector3(),
];
const Nn = new Vector3();
const yn = new Box3();
const Un = new Vector3();
const Tn = new Vector3();
const xn = new Vector3();
const Rn = new Vector3();
const Gn = new Vector3();
const bn = new Vector3();
const Sn = new Vector3();
const Hn = new Vector3();
const vn = new Vector3();
const kn = new Vector3();
function jn(A, e, t, n, i) {
  for (let r = 0, o = A.length - 3; r <= o; r += 3) {
    kn.fromArray(A, r);
    const o =
      i.x * Math.abs(kn.x) + i.y * Math.abs(kn.y) + i.z * Math.abs(kn.z);
    const s = e.dot(kn);
    const a = t.dot(kn);
    const B = n.dot(kn);
    if (Math.max(-Math.max(s, a, B), Math.min(s, a, B)) > o) {
      return false;
    }
  }
  return true;
}
const Jn = new Box3();
const zn = new Vector3();
const Ln = new Vector3();
export class Sphere {
  constructor(A = new Vector3(), e = -1) {
    this.center = A;
    this.radius = e;
  }
  set(A, e) {
    this.center.copy(A);
    this.radius = e;
    return this;
  }
  setFromPoints(A, e) {
    const t = this.center;
    if (e !== undefined) {
      t.copy(e);
    } else {
      Jn.setFromPoints(A).getCenter(t);
    }
    let n = 0;
    for (let e = 0, i = A.length; e < i; e++) {
      n = Math.max(n, t.distanceToSquared(A[e]));
    }
    this.radius = Math.sqrt(n);
    return this;
  }
  copy(A) {
    this.center.copy(A.center);
    this.radius = A.radius;
    return this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    this.center.set(0, 0, 0);
    this.radius = -1;
    return this;
  }
  containsPoint(A) {
    return A.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(A) {
    return A.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(A) {
    const e = this.radius + A.radius;
    return A.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(A) {
    return A.intersectsSphere(this);
  }
  intersectsPlane(A) {
    return Math.abs(A.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(A, e) {
    const t = this.center.distanceToSquared(A);
    e.copy(A);
    if (t > this.radius * this.radius) {
      e.sub(this.center).normalize();
      e.multiplyScalar(this.radius).add(this.center);
    }
    return e;
  }
  getBoundingBox(A) {
    if (this.isEmpty()) {
      A.makeEmpty();
      return A;
    } else {
      A.set(this.center, this.center);
      A.expandByScalar(this.radius);
      return A;
    }
  }
  applyMatrix4(A) {
    this.center.applyMatrix4(A);
    this.radius = this.radius * A.getMaxScaleOnAxis();
    return this;
  }
  translate(A) {
    this.center.add(A);
    return this;
  }
  expandByPoint(A) {
    if (this.isEmpty()) {
      this.center.copy(A);
      this.radius = 0;
      return this;
    }
    zn.subVectors(A, this.center);
    const e = zn.lengthSq();
    if (e > this.radius * this.radius) {
      const A = Math.sqrt(e);
      const t = (A - this.radius) * 0.5;
      this.center.addScaledVector(zn, t / A);
      this.radius += t;
    }
    return this;
  }
  union(A) {
    if (A.isEmpty()) {
      return this;
    } else if (this.isEmpty()) {
      this.copy(A);
      return this;
    } else {
      if (this.center.equals(A.center) === true) {
        this.radius = Math.max(this.radius, A.radius);
      } else {
        Ln.subVectors(A.center, this.center).setLength(A.radius);
        this.expandByPoint(zn.copy(A.center).add(Ln));
        this.expandByPoint(zn.copy(A.center).sub(Ln));
      }
      return this;
    }
  }
  equals(A) {
    return A.center.equals(this.center) && A.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Pn = new Vector3();
const Vn = new Vector3();
const Wn = new Vector3();
const Kn = new Vector3();
const Xn = new Vector3();
const _n = new Vector3();
const Zn = new Vector3();
export class Ray {
  constructor(A = new Vector3(), e = new Vector3(0, 0, -1)) {
    this.origin = A;
    this.direction = e;
  }
  set(A, e) {
    this.origin.copy(A);
    this.direction.copy(e);
    return this;
  }
  copy(A) {
    this.origin.copy(A.origin);
    this.direction.copy(A.direction);
    return this;
  }
  at(A, e) {
    return e.copy(this.origin).addScaledVector(this.direction, A);
  }
  lookAt(A) {
    this.direction.copy(A).sub(this.origin).normalize();
    return this;
  }
  recast(A) {
    this.origin.copy(this.at(A, Pn));
    return this;
  }
  closestPointToPoint(A, e) {
    e.subVectors(A, this.origin);
    const t = e.dot(this.direction);
    if (t < 0) {
      return e.copy(this.origin);
    } else {
      return e.copy(this.origin).addScaledVector(this.direction, t);
    }
  }
  distanceToPoint(A) {
    return Math.sqrt(this.distanceSqToPoint(A));
  }
  distanceSqToPoint(A) {
    const e = Pn.subVectors(A, this.origin).dot(this.direction);
    if (e < 0) {
      return this.origin.distanceToSquared(A);
    } else {
      Pn.copy(this.origin).addScaledVector(this.direction, e);
      return Pn.distanceToSquared(A);
    }
  }
  distanceSqToSegment(A, e, t, n) {
    Vn.copy(A).add(e).multiplyScalar(0.5);
    Wn.copy(e).sub(A).normalize();
    Kn.copy(this.origin).sub(Vn);
    const i = A.distanceTo(e) * 0.5;
    const r = -this.direction.dot(Wn);
    const o = Kn.dot(this.direction);
    const s = -Kn.dot(Wn);
    const a = Kn.lengthSq();
    const B = Math.abs(1 - r * r);
    let c;
    let g;
    let E;
    let Q;
    if (B > 0) {
      c = r * s - o;
      g = r * o - s;
      Q = i * B;
      if (c >= 0) {
        if (g >= -Q) {
          if (g <= Q) {
            const A = 1 / B;
            c *= A;
            g *= A;
            E = c * (c + r * g + o * 2) + g * (r * c + g + s * 2) + a;
          } else {
            g = i;
            c = Math.max(0, -(r * g + o));
            E = -c * c + g * (g + s * 2) + a;
          }
        } else {
          g = -i;
          c = Math.max(0, -(r * g + o));
          E = -c * c + g * (g + s * 2) + a;
        }
      } else if (g <= -Q) {
        c = Math.max(0, -(-r * i + o));
        g = c > 0 ? -i : Math.min(Math.max(-i, -s), i);
        E = -c * c + g * (g + s * 2) + a;
      } else if (g <= Q) {
        c = 0;
        g = Math.min(Math.max(-i, -s), i);
        E = g * (g + s * 2) + a;
      } else {
        c = Math.max(0, -(r * i + o));
        g = c > 0 ? i : Math.min(Math.max(-i, -s), i);
        E = -c * c + g * (g + s * 2) + a;
      }
    } else {
      g = r > 0 ? -i : i;
      c = Math.max(0, -(r * g + o));
      E = -c * c + g * (g + s * 2) + a;
    }
    if (t) {
      t.copy(this.origin).addScaledVector(this.direction, c);
    }
    if (n) {
      n.copy(Vn).addScaledVector(Wn, g);
    }
    return E;
  }
  intersectSphere(A, e) {
    Pn.subVectors(A.center, this.origin);
    const t = Pn.dot(this.direction);
    const n = Pn.dot(Pn) - t * t;
    const i = A.radius * A.radius;
    if (n > i) {
      return null;
    }
    const r = Math.sqrt(i - n);
    const o = t - r;
    const s = t + r;
    if (s < 0) {
      return null;
    } else if (o < 0) {
      return this.at(s, e);
    } else {
      return this.at(o, e);
    }
  }
  intersectsSphere(A) {
    return this.distanceSqToPoint(A.center) <= A.radius * A.radius;
  }
  distanceToPlane(A) {
    const e = A.normal.dot(this.direction);
    if (e === 0) {
      if (A.distanceToPoint(this.origin) === 0) {
        return 0;
      } else {
        return null;
      }
    }
    const t = -(this.origin.dot(A.normal) + A.constant) / e;
    if (t >= 0) {
      return t;
    } else {
      return null;
    }
  }
  intersectPlane(A, e) {
    const t = this.distanceToPlane(A);
    if (t === null) {
      return null;
    } else {
      return this.at(t, e);
    }
  }
  intersectsPlane(A) {
    const e = A.distanceToPoint(this.origin);
    if (e === 0) {
      return true;
    }
    return A.normal.dot(this.direction) * e < 0;
  }
  intersectBox(A, e) {
    let t;
    let n;
    let i;
    let r;
    let o;
    let s;
    const a = 1 / this.direction.x;
    const B = 1 / this.direction.y;
    const c = 1 / this.direction.z;
    const g = this.origin;
    if (a >= 0) {
      t = (A.min.x - g.x) * a;
      n = (A.max.x - g.x) * a;
    } else {
      t = (A.max.x - g.x) * a;
      n = (A.min.x - g.x) * a;
    }
    if (B >= 0) {
      i = (A.min.y - g.y) * B;
      r = (A.max.y - g.y) * B;
    } else {
      i = (A.max.y - g.y) * B;
      r = (A.min.y - g.y) * B;
    }
    if (t > r || i > n) {
      return null;
    } else {
      if (i > t || isNaN(t)) {
        t = i;
      }
      if (r < n || isNaN(n)) {
        n = r;
      }
      if (c >= 0) {
        o = (A.min.z - g.z) * c;
        s = (A.max.z - g.z) * c;
      } else {
        o = (A.max.z - g.z) * c;
        s = (A.min.z - g.z) * c;
      }
      if (t > s || o > n) {
        return null;
      } else {
        if (o > t || t != t) {
          t = o;
        }
        if (s < n || n != n) {
          n = s;
        }
        if (n < 0) {
          return null;
        } else {
          return this.at(t >= 0 ? t : n, e);
        }
      }
    }
  }
  intersectsBox(A) {
    return this.intersectBox(A, Pn) !== null;
  }
  intersectTriangle(A, e, t, n, i) {
    Xn.subVectors(e, A);
    _n.subVectors(t, A);
    Zn.crossVectors(Xn, _n);
    let r;
    let o = this.direction.dot(Zn);
    if (o > 0) {
      if (n) {
        return null;
      }
      r = 1;
    } else {
      if (!(o < 0)) {
        return null;
      }
      r = -1;
      o = -o;
    }
    Kn.subVectors(this.origin, A);
    const s = r * this.direction.dot(_n.crossVectors(Kn, _n));
    if (s < 0) {
      return null;
    }
    const a = r * this.direction.dot(Xn.cross(Kn));
    if (a < 0) {
      return null;
    }
    if (s + a > o) {
      return null;
    }
    const B = -r * Kn.dot(Zn);
    if (B < 0) {
      return null;
    } else {
      return this.at(B / o, i);
    }
  }
  applyMatrix4(A) {
    this.origin.applyMatrix4(A);
    this.direction.transformDirection(A);
    return this;
  }
  equals(A) {
    return A.origin.equals(this.origin) && A.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
export class Matrix4 {
  constructor(A, e, t, n, i, r, o, s, a, B, c, g, E, Q, u, l) {
    Matrix4.prototype.isMatrix4 = true;
    this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
    if (A !== undefined) {
      this.set(A, e, t, n, i, r, o, s, a, B, c, g, E, Q, u, l);
    }
  }
  set(A, e, t, n, i, r, o, s, a, B, c, g, E, Q, u, l) {
    const h = this.elements;
    h[0] = A;
    h[4] = e;
    h[8] = t;
    h[12] = n;
    h[1] = i;
    h[5] = r;
    h[9] = o;
    h[13] = s;
    h[2] = a;
    h[6] = B;
    h[10] = c;
    h[14] = g;
    h[3] = E;
    h[7] = Q;
    h[11] = u;
    h[15] = l;
    return this;
  }
  identity() {
    this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
    return this;
  }
  clone() {
    return new Matrix4().fromArray(this.elements);
  }
  copy(A) {
    const e = this.elements;
    const t = A.elements;
    e[0] = t[0];
    e[1] = t[1];
    e[2] = t[2];
    e[3] = t[3];
    e[4] = t[4];
    e[5] = t[5];
    e[6] = t[6];
    e[7] = t[7];
    e[8] = t[8];
    e[9] = t[9];
    e[10] = t[10];
    e[11] = t[11];
    e[12] = t[12];
    e[13] = t[13];
    e[14] = t[14];
    e[15] = t[15];
    return this;
  }
  copyPosition(A) {
    const e = this.elements;
    const t = A.elements;
    e[12] = t[12];
    e[13] = t[13];
    e[14] = t[14];
    return this;
  }
  setFromMatrix3(A) {
    const e = A.elements;
    this.set(
      e[0],
      e[3],
      e[6],
      0,
      e[1],
      e[4],
      e[7],
      0,
      e[2],
      e[5],
      e[8],
      0,
      0,
      0,
      0,
      1,
    );
    return this;
  }
  extractBasis(A, e, t) {
    A.setFromMatrixColumn(this, 0);
    e.setFromMatrixColumn(this, 1);
    t.setFromMatrixColumn(this, 2);
    return this;
  }
  makeBasis(A, e, t) {
    this.set(A.x, e.x, t.x, 0, A.y, e.y, t.y, 0, A.z, e.z, t.z, 0, 0, 0, 0, 1);
    return this;
  }
  extractRotation(A) {
    const e = this.elements;
    const t = A.elements;
    const n = 1 / Ai.setFromMatrixColumn(A, 0).length();
    const i = 1 / Ai.setFromMatrixColumn(A, 1).length();
    const r = 1 / Ai.setFromMatrixColumn(A, 2).length();
    e[0] = t[0] * n;
    e[1] = t[1] * n;
    e[2] = t[2] * n;
    e[3] = 0;
    e[4] = t[4] * i;
    e[5] = t[5] * i;
    e[6] = t[6] * i;
    e[7] = 0;
    e[8] = t[8] * r;
    e[9] = t[9] * r;
    e[10] = t[10] * r;
    e[11] = 0;
    e[12] = 0;
    e[13] = 0;
    e[14] = 0;
    e[15] = 1;
    return this;
  }
  makeRotationFromEuler(A) {
    const e = this.elements;
    const t = A.x;
    const n = A.y;
    const i = A.z;
    const r = Math.cos(t);
    const o = Math.sin(t);
    const s = Math.cos(n);
    const a = Math.sin(n);
    const B = Math.cos(i);
    const c = Math.sin(i);
    if (A.order === "XYZ") {
      const A = r * B;
      const t = r * c;
      const n = o * B;
      const i = o * c;
      e[0] = s * B;
      e[4] = -s * c;
      e[8] = a;
      e[1] = t + n * a;
      e[5] = A - i * a;
      e[9] = -o * s;
      e[2] = i - A * a;
      e[6] = n + t * a;
      e[10] = r * s;
    } else if (A.order === "YXZ") {
      const A = s * B;
      const t = s * c;
      const n = a * B;
      const i = a * c;
      e[0] = A + i * o;
      e[4] = n * o - t;
      e[8] = r * a;
      e[1] = r * c;
      e[5] = r * B;
      e[9] = -o;
      e[2] = t * o - n;
      e[6] = i + A * o;
      e[10] = r * s;
    } else if (A.order === "ZXY") {
      const A = s * B;
      const t = s * c;
      const n = a * B;
      const i = a * c;
      e[0] = A - i * o;
      e[4] = -r * c;
      e[8] = n + t * o;
      e[1] = t + n * o;
      e[5] = r * B;
      e[9] = i - A * o;
      e[2] = -r * a;
      e[6] = o;
      e[10] = r * s;
    } else if (A.order === "ZYX") {
      const A = r * B;
      const t = r * c;
      const n = o * B;
      const i = o * c;
      e[0] = s * B;
      e[4] = n * a - t;
      e[8] = A * a + i;
      e[1] = s * c;
      e[5] = i * a + A;
      e[9] = t * a - n;
      e[2] = -a;
      e[6] = o * s;
      e[10] = r * s;
    } else if (A.order === "YZX") {
      const A = r * s;
      const t = r * a;
      const n = o * s;
      const i = o * a;
      e[0] = s * B;
      e[4] = i - A * c;
      e[8] = n * c + t;
      e[1] = c;
      e[5] = r * B;
      e[9] = -o * B;
      e[2] = -a * B;
      e[6] = t * c + n;
      e[10] = A - i * c;
    } else if (A.order === "XZY") {
      const A = r * s;
      const t = r * a;
      const n = o * s;
      const i = o * a;
      e[0] = s * B;
      e[4] = -c;
      e[8] = a * B;
      e[1] = A * c + i;
      e[5] = r * B;
      e[9] = t * c - n;
      e[2] = n * c - t;
      e[6] = o * B;
      e[10] = i * c + A;
    }
    e[3] = 0;
    e[7] = 0;
    e[11] = 0;
    e[12] = 0;
    e[13] = 0;
    e[14] = 0;
    e[15] = 1;
    return this;
  }
  makeRotationFromQuaternion(A) {
    return this.compose(ti, A, ni);
  }
  lookAt(A, e, t) {
    const n = this.elements;
    oi.subVectors(A, e);
    if (oi.lengthSq() === 0) {
      oi.z = 1;
    }
    oi.normalize();
    ii.crossVectors(t, oi);
    if (ii.lengthSq() === 0) {
      if (Math.abs(t.z) === 1) {
        oi.x += 0.0001;
      } else {
        oi.z += 0.0001;
      }
      oi.normalize();
      ii.crossVectors(t, oi);
    }
    ii.normalize();
    ri.crossVectors(oi, ii);
    n[0] = ii.x;
    n[4] = ri.x;
    n[8] = oi.x;
    n[1] = ii.y;
    n[5] = ri.y;
    n[9] = oi.y;
    n[2] = ii.z;
    n[6] = ri.z;
    n[10] = oi.z;
    return this;
  }
  multiply(A) {
    return this.multiplyMatrices(this, A);
  }
  premultiply(A) {
    return this.multiplyMatrices(A, this);
  }
  multiplyMatrices(A, e) {
    const t = A.elements;
    const n = e.elements;
    const i = this.elements;
    const r = t[0];
    const o = t[4];
    const s = t[8];
    const a = t[12];
    const B = t[1];
    const c = t[5];
    const g = t[9];
    const E = t[13];
    const Q = t[2];
    const u = t[6];
    const l = t[10];
    const h = t[14];
    const w = t[3];
    const C = t[7];
    const I = t[11];
    const M = t[15];
    const d = n[0];
    const p = n[4];
    const m = n[8];
    const f = n[12];
    const F = n[1];
    const D = n[5];
    const Y = n[9];
    const N = n[13];
    const y = n[2];
    const U = n[6];
    const T = n[10];
    const x = n[14];
    const R = n[3];
    const G = n[7];
    const b = n[11];
    const S = n[15];
    i[0] = r * d + o * F + s * y + a * R;
    i[4] = r * p + o * D + s * U + a * G;
    i[8] = r * m + o * Y + s * T + a * b;
    i[12] = r * f + o * N + s * x + a * S;
    i[1] = B * d + c * F + g * y + E * R;
    i[5] = B * p + c * D + g * U + E * G;
    i[9] = B * m + c * Y + g * T + E * b;
    i[13] = B * f + c * N + g * x + E * S;
    i[2] = Q * d + u * F + l * y + h * R;
    i[6] = Q * p + u * D + l * U + h * G;
    i[10] = Q * m + u * Y + l * T + h * b;
    i[14] = Q * f + u * N + l * x + h * S;
    i[3] = w * d + C * F + I * y + M * R;
    i[7] = w * p + C * D + I * U + M * G;
    i[11] = w * m + C * Y + I * T + M * b;
    i[15] = w * f + C * N + I * x + M * S;
    return this;
  }
  multiplyScalar(A) {
    const e = this.elements;
    e[0] *= A;
    e[4] *= A;
    e[8] *= A;
    e[12] *= A;
    e[1] *= A;
    e[5] *= A;
    e[9] *= A;
    e[13] *= A;
    e[2] *= A;
    e[6] *= A;
    e[10] *= A;
    e[14] *= A;
    e[3] *= A;
    e[7] *= A;
    e[11] *= A;
    e[15] *= A;
    return this;
  }
  determinant() {
    const A = this.elements;
    const e = A[0];
    const t = A[4];
    const n = A[8];
    const i = A[12];
    const r = A[1];
    const o = A[5];
    const s = A[9];
    const a = A[13];
    const B = A[2];
    const c = A[6];
    const g = A[10];
    const E = A[14];
    return (
      A[3] *
        (+i * s * c -
          n * a * c -
          i * o * g +
          t * a * g +
          n * o * E -
          t * s * E) +
      A[7] *
        (+e * s * E -
          e * a * g +
          i * r * g -
          n * r * E +
          n * a * B -
          i * s * B) +
      A[11] *
        (+e * a * c -
          e * o * E -
          i * r * c +
          t * r * E +
          i * o * B -
          t * a * B) +
      A[15] *
        (-n * o * B - e * s * c + e * o * g + n * r * c - t * r * g + t * s * B)
    );
  }
  transpose() {
    const A = this.elements;
    let e;
    e = A[1];
    A[1] = A[4];
    A[4] = e;
    e = A[2];
    A[2] = A[8];
    A[8] = e;
    e = A[6];
    A[6] = A[9];
    A[9] = e;
    e = A[3];
    A[3] = A[12];
    A[12] = e;
    e = A[7];
    A[7] = A[13];
    A[13] = e;
    e = A[11];
    A[11] = A[14];
    A[14] = e;
    return this;
  }
  setPosition(A, e, t) {
    const n = this.elements;
    if (A.isVector3) {
      n[12] = A.x;
      n[13] = A.y;
      n[14] = A.z;
    } else {
      n[12] = A;
      n[13] = e;
      n[14] = t;
    }
    return this;
  }
  invert() {
    const A = this.elements;
    const e = A[0];
    const t = A[1];
    const n = A[2];
    const i = A[3];
    const r = A[4];
    const o = A[5];
    const s = A[6];
    const a = A[7];
    const B = A[8];
    const c = A[9];
    const g = A[10];
    const E = A[11];
    const Q = A[12];
    const u = A[13];
    const l = A[14];
    const h = A[15];
    const w =
      c * l * a - u * g * a + u * s * E - o * l * E - c * s * h + o * g * h;
    const C =
      Q * g * a - B * l * a - Q * s * E + r * l * E + B * s * h - r * g * h;
    const I =
      B * u * a - Q * c * a + Q * o * E - r * u * E - B * o * h + r * c * h;
    const M =
      Q * c * s - B * u * s - Q * o * g + r * u * g + B * o * l - r * c * l;
    const d = e * w + t * C + n * I + i * M;
    if (d === 0) {
      return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    }
    const p = 1 / d;
    A[0] = w * p;
    A[1] =
      (u * g * i - c * l * i - u * n * E + t * l * E + c * n * h - t * g * h) *
      p;
    A[2] =
      (o * l * i - u * s * i + u * n * a - t * l * a - o * n * h + t * s * h) *
      p;
    A[3] =
      (c * s * i - o * g * i - c * n * a + t * g * a + o * n * E - t * s * E) *
      p;
    A[4] = C * p;
    A[5] =
      (B * l * i - Q * g * i + Q * n * E - e * l * E - B * n * h + e * g * h) *
      p;
    A[6] =
      (Q * s * i - r * l * i - Q * n * a + e * l * a + r * n * h - e * s * h) *
      p;
    A[7] =
      (r * g * i - B * s * i + B * n * a - e * g * a - r * n * E + e * s * E) *
      p;
    A[8] = I * p;
    A[9] =
      (Q * c * i - B * u * i - Q * t * E + e * u * E + B * t * h - e * c * h) *
      p;
    A[10] =
      (r * u * i - Q * o * i + Q * t * a - e * u * a - r * t * h + e * o * h) *
      p;
    A[11] =
      (B * o * i - r * c * i - B * t * a + e * c * a + r * t * E - e * o * E) *
      p;
    A[12] = M * p;
    A[13] =
      (B * u * n - Q * c * n + Q * t * g - e * u * g - B * t * l + e * c * l) *
      p;
    A[14] =
      (Q * o * n - r * u * n - Q * t * s + e * u * s + r * t * l - e * o * l) *
      p;
    A[15] =
      (r * c * n - B * o * n + B * t * s - e * c * s - r * t * g + e * o * g) *
      p;
    return this;
  }
  scale(A) {
    const e = this.elements;
    const t = A.x;
    const n = A.y;
    const i = A.z;
    e[0] *= t;
    e[4] *= n;
    e[8] *= i;
    e[1] *= t;
    e[5] *= n;
    e[9] *= i;
    e[2] *= t;
    e[6] *= n;
    e[10] *= i;
    e[3] *= t;
    e[7] *= n;
    e[11] *= i;
    return this;
  }
  getMaxScaleOnAxis() {
    const A = this.elements;
    const e = A[0] * A[0] + A[1] * A[1] + A[2] * A[2];
    const t = A[4] * A[4] + A[5] * A[5] + A[6] * A[6];
    const n = A[8] * A[8] + A[9] * A[9] + A[10] * A[10];
    return Math.sqrt(Math.max(e, t, n));
  }
  makeTranslation(A, e, t) {
    if (A.isVector3) {
      this.set(1, 0, 0, A.x, 0, 1, 0, A.y, 0, 0, 1, A.z, 0, 0, 0, 1);
    } else {
      this.set(1, 0, 0, A, 0, 1, 0, e, 0, 0, 1, t, 0, 0, 0, 1);
    }
    return this;
  }
  makeRotationX(A) {
    const e = Math.cos(A);
    const t = Math.sin(A);
    this.set(1, 0, 0, 0, 0, e, -t, 0, 0, t, e, 0, 0, 0, 0, 1);
    return this;
  }
  makeRotationY(A) {
    const e = Math.cos(A);
    const t = Math.sin(A);
    this.set(e, 0, t, 0, 0, 1, 0, 0, -t, 0, e, 0, 0, 0, 0, 1);
    return this;
  }
  makeRotationZ(A) {
    const e = Math.cos(A);
    const t = Math.sin(A);
    this.set(e, -t, 0, 0, t, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
    return this;
  }
  makeRotationAxis(A, e) {
    const t = Math.cos(e);
    const n = Math.sin(e);
    const i = 1 - t;
    const r = A.x;
    const o = A.y;
    const s = A.z;
    const a = i * r;
    const B = i * o;
    this.set(
      a * r + t,
      a * o - n * s,
      a * s + n * o,
      0,
      a * o + n * s,
      B * o + t,
      B * s - n * r,
      0,
      a * s - n * o,
      B * s + n * r,
      i * s * s + t,
      0,
      0,
      0,
      0,
      1,
    );
    return this;
  }
  makeScale(A, e, t) {
    this.set(A, 0, 0, 0, 0, e, 0, 0, 0, 0, t, 0, 0, 0, 0, 1);
    return this;
  }
  makeShear(A, e, t, n, i, r) {
    this.set(1, t, i, 0, A, 1, r, 0, e, n, 1, 0, 0, 0, 0, 1);
    return this;
  }
  compose(A, e, t) {
    const n = this.elements;
    const i = e._x;
    const r = e._y;
    const o = e._z;
    const s = e._w;
    const a = i + i;
    const B = r + r;
    const c = o + o;
    const g = i * a;
    const E = i * B;
    const Q = i * c;
    const u = r * B;
    const l = r * c;
    const h = o * c;
    const w = s * a;
    const C = s * B;
    const I = s * c;
    const M = t.x;
    const d = t.y;
    const p = t.z;
    n[0] = (1 - (u + h)) * M;
    n[1] = (E + I) * M;
    n[2] = (Q - C) * M;
    n[3] = 0;
    n[4] = (E - I) * d;
    n[5] = (1 - (g + h)) * d;
    n[6] = (l + w) * d;
    n[7] = 0;
    n[8] = (Q + C) * p;
    n[9] = (l - w) * p;
    n[10] = (1 - (g + u)) * p;
    n[11] = 0;
    n[12] = A.x;
    n[13] = A.y;
    n[14] = A.z;
    n[15] = 1;
    return this;
  }
  decompose(A, e, t) {
    const n = this.elements;
    let i = Ai.set(n[0], n[1], n[2]).length();
    const r = Ai.set(n[4], n[5], n[6]).length();
    const o = Ai.set(n[8], n[9], n[10]).length();
    if (this.determinant() < 0) {
      i = -i;
    }
    A.x = n[12];
    A.y = n[13];
    A.z = n[14];
    ei.copy(this);
    const s = 1 / i;
    const a = 1 / r;
    const B = 1 / o;
    ei.elements[0] *= s;
    ei.elements[1] *= s;
    ei.elements[2] *= s;
    ei.elements[4] *= a;
    ei.elements[5] *= a;
    ei.elements[6] *= a;
    ei.elements[8] *= B;
    ei.elements[9] *= B;
    ei.elements[10] *= B;
    e.setFromRotationMatrix(ei);
    t.x = i;
    t.y = r;
    t.z = o;
    return this;
  }
  makePerspective(A, e, t, n, i, r, o = WebGLCoordinateSystem) {
    const s = this.elements;
    const a = (i * 2) / (e - A);
    const B = (i * 2) / (t - n);
    const c = (e + A) / (e - A);
    const g = (t + n) / (t - n);
    let E;
    let Q;
    if (o === WebGLCoordinateSystem) {
      E = -(r + i) / (r - i);
      Q = (r * -2 * i) / (r - i);
    } else {
      if (o !== WebGPUCoordinateSystem) {
        throw new Error(
          "THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o,
        );
      }
      E = -r / (r - i);
      Q = (-r * i) / (r - i);
    }
    s[0] = a;
    s[4] = 0;
    s[8] = c;
    s[12] = 0;
    s[1] = 0;
    s[5] = B;
    s[9] = g;
    s[13] = 0;
    s[2] = 0;
    s[6] = 0;
    s[10] = E;
    s[14] = Q;
    s[3] = 0;
    s[7] = 0;
    s[11] = -1;
    s[15] = 0;
    return this;
  }
  makeOrthographic(A, e, t, n, i, r, o = WebGLCoordinateSystem) {
    const s = this.elements;
    const a = 1 / (e - A);
    const B = 1 / (t - n);
    const c = 1 / (r - i);
    const g = (e + A) * a;
    const E = (t + n) * B;
    let Q;
    let u;
    if (o === WebGLCoordinateSystem) {
      Q = (r + i) * c;
      u = c * -2;
    } else {
      if (o !== WebGPUCoordinateSystem) {
        throw new Error(
          "THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o,
        );
      }
      Q = i * c;
      u = c * -1;
    }
    s[0] = a * 2;
    s[4] = 0;
    s[8] = 0;
    s[12] = -g;
    s[1] = 0;
    s[5] = B * 2;
    s[9] = 0;
    s[13] = -E;
    s[2] = 0;
    s[6] = 0;
    s[10] = u;
    s[14] = -Q;
    s[3] = 0;
    s[7] = 0;
    s[11] = 0;
    s[15] = 1;
    return this;
  }
  equals(A) {
    const e = this.elements;
    const t = A.elements;
    for (let A = 0; A < 16; A++) {
      if (e[A] !== t[A]) {
        return false;
      }
    }
    return true;
  }
  fromArray(A, e = 0) {
    for (let t = 0; t < 16; t++) {
      this.elements[t] = A[t + e];
    }
    return this;
  }
  toArray(A = [], e = 0) {
    const t = this.elements;
    A[e] = t[0];
    A[e + 1] = t[1];
    A[e + 2] = t[2];
    A[e + 3] = t[3];
    A[e + 4] = t[4];
    A[e + 5] = t[5];
    A[e + 6] = t[6];
    A[e + 7] = t[7];
    A[e + 8] = t[8];
    A[e + 9] = t[9];
    A[e + 10] = t[10];
    A[e + 11] = t[11];
    A[e + 12] = t[12];
    A[e + 13] = t[13];
    A[e + 14] = t[14];
    A[e + 15] = t[15];
    return A;
  }
}
const Ai = new Vector3();
const ei = new Matrix4();
const ti = new Vector3(0, 0, 0);
const ni = new Vector3(1, 1, 1);
const ii = new Vector3();
const ri = new Vector3();
const oi = new Vector3();
const si = new Matrix4();
const ai = new Quaternion();
export class Euler {
  constructor(A = 0, e = 0, t = 0, n = Euler.DEFAULT_ORDER) {
    this.isEuler = true;
    this._x = A;
    this._y = e;
    this._z = t;
    this._order = n;
  }
  get x() {
    return this._x;
  }
  set x(A) {
    this._x = A;
    this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(A) {
    this._y = A;
    this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(A) {
    this._z = A;
    this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(A) {
    this._order = A;
    this._onChangeCallback();
  }
  set(A, e, t, n = this._order) {
    this._x = A;
    this._y = e;
    this._z = t;
    this._order = n;
    this._onChangeCallback();
    return this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(A) {
    this._x = A._x;
    this._y = A._y;
    this._z = A._z;
    this._order = A._order;
    this._onChangeCallback();
    return this;
  }
  setFromRotationMatrix(A, e = this._order) {
    let t =
      !(arguments.length > 2) || arguments[2] === undefined || arguments[2];
    const n = A.elements;
    const i = n[0];
    const r = n[4];
    const o = n[8];
    const s = n[1];
    const a = n[5];
    const B = n[9];
    const c = n[2];
    const g = n[6];
    const E = n[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(St(o, -1, 1));
        if (Math.abs(o) < 0.9999999) {
          this._x = Math.atan2(-B, E);
          this._z = Math.atan2(-r, i);
        } else {
          this._x = Math.atan2(g, a);
          this._z = 0;
        }
        break;
      case "YXZ":
        this._x = Math.asin(-St(B, -1, 1));
        if (Math.abs(B) < 0.9999999) {
          this._y = Math.atan2(o, E);
          this._z = Math.atan2(s, a);
        } else {
          this._y = Math.atan2(-c, i);
          this._z = 0;
        }
        break;
      case "ZXY":
        this._x = Math.asin(St(g, -1, 1));
        if (Math.abs(g) < 0.9999999) {
          this._y = Math.atan2(-c, E);
          this._z = Math.atan2(-r, a);
        } else {
          this._y = 0;
          this._z = Math.atan2(s, i);
        }
        break;
      case "ZYX":
        this._y = Math.asin(-St(c, -1, 1));
        if (Math.abs(c) < 0.9999999) {
          this._x = Math.atan2(g, E);
          this._z = Math.atan2(s, i);
        } else {
          this._x = 0;
          this._z = Math.atan2(-r, a);
        }
        break;
      case "YZX":
        this._z = Math.asin(St(s, -1, 1));
        if (Math.abs(s) < 0.9999999) {
          this._x = Math.atan2(-B, a);
          this._y = Math.atan2(-c, i);
        } else {
          this._x = 0;
          this._y = Math.atan2(o, E);
        }
        break;
      case "XZY":
        this._z = Math.asin(-St(r, -1, 1));
        if (Math.abs(r) < 0.9999999) {
          this._x = Math.atan2(g, a);
          this._y = Math.atan2(o, i);
        } else {
          this._x = Math.atan2(-B, E);
          this._y = 0;
        }
        break;
      default:
        console.warn(
          "THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " +
            e,
        );
    }
    this._order = e;
    if (t === true) {
      this._onChangeCallback();
    }
    return this;
  }
  setFromQuaternion(A, e, t) {
    si.makeRotationFromQuaternion(A);
    return this.setFromRotationMatrix(si, e, t);
  }
  setFromVector3(A, e = this._order) {
    return this.set(A.x, A.y, A.z, e);
  }
  reorder(A) {
    ai.setFromEuler(this);
    return this.setFromQuaternion(ai, A);
  }
  equals(A) {
    return (
      A._x === this._x &&
      A._y === this._y &&
      A._z === this._z &&
      A._order === this._order
    );
  }
  fromArray(A) {
    this._x = A[0];
    this._y = A[1];
    this._z = A[2];
    if (A[3] !== undefined) {
      this._order = A[3];
    }
    this._onChangeCallback();
    return this;
  }
  toArray(A = [], e = 0) {
    A[e] = this._x;
    A[e + 1] = this._y;
    A[e + 2] = this._z;
    A[e + 3] = this._order;
    return A;
  }
  _onChange(A) {
    this._onChangeCallback = A;
    return this;
  }
  _onChangeCallback() {}
  *[Symbol.iterator]() {
    yield this._x;
    yield this._y;
    yield this._z;
    yield this._order;
  }
}
Euler.DEFAULT_ORDER = "XYZ";
export class Layers {
  constructor() {
    this.mask = 1;
  }
  set(A) {
    this.mask = ((1 << A) | 0) >>> 0;
  }
  enable(A) {
    this.mask |= (1 << A) | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(A) {
    this.mask ^= (1 << A) | 0;
  }
  disable(A) {
    this.mask &= ~((1 << A) | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(A) {
    return (this.mask & A.mask) != 0;
  }
  isEnabled(A) {
    return (this.mask & ((1 << A) | 0)) != 0;
  }
}
let gi = 0;
const Ei = new Vector3();
const Qi = new Quaternion();
const ui = new Matrix4();
const li = new Vector3();
const hi = new Vector3();
const wi = new Vector3();
const Ci = new Quaternion();
const Ii = new Vector3(1, 0, 0);
const Mi = new Vector3(0, 1, 0);
const di = new Vector3(0, 0, 1);
const pi = {
  type: "added",
};
const mi = {
  type: "removed",
};
export class Object3D extends EventDispatcher {
  constructor() {
    super();
    this.isObject3D = true;
    Object.defineProperty(this, "id", {
      value: gi++,
    });
    this.uuid = bt();
    this.name = "";
    this.type = "Object3D";
    this.parent = null;
    this.children = [];
    this.up = Object3D.DEFAULT_UP.clone();
    const A = new Vector3();
    const e = new Euler();
    const t = new Quaternion();
    const n = new Vector3(1, 1, 1);
    e._onChange(function () {
      t.setFromEuler(e, false);
    });
    t._onChange(function () {
      e.setFromQuaternion(t, undefined, false);
    });
    Object.defineProperties(this, {
      position: {
        configurable: true,
        enumerable: true,
        value: A,
      },
      rotation: {
        configurable: true,
        enumerable: true,
        value: e,
      },
      quaternion: {
        configurable: true,
        enumerable: true,
        value: t,
      },
      scale: {
        configurable: true,
        enumerable: true,
        value: n,
      },
      modelViewMatrix: {
        value: new Matrix4(),
      },
      normalMatrix: {
        value: new Matrix3(),
      },
    });
    this.matrix = new Matrix4();
    this.matrixWorld = new Matrix4();
    this.matrixAutoUpdate = Object3D.DEFAULT_MATRIX_AUTO_UPDATE;
    this.matrixWorldNeedsUpdate = false;
    this.matrixWorldAutoUpdate = Object3D.DEFAULT_MATRIX_WORLD_AUTO_UPDATE;
    this.layers = new Layers();
    this.visible = true;
    this.castShadow = false;
    this.receiveShadow = false;
    this.frustumCulled = true;
    this.renderOrder = 0;
    this.animations = [];
    this.userData = {};
  }
  onBeforeRender() {}
  onAfterRender() {}
  applyMatrix4(A) {
    if (this.matrixAutoUpdate) {
      this.updateMatrix();
    }
    this.matrix.premultiply(A);
    this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(A) {
    this.quaternion.premultiply(A);
    return this;
  }
  setRotationFromAxisAngle(A, e) {
    this.quaternion.setFromAxisAngle(A, e);
  }
  setRotationFromEuler(A) {
    this.quaternion.setFromEuler(A, true);
  }
  setRotationFromMatrix(A) {
    this.quaternion.setFromRotationMatrix(A);
  }
  setRotationFromQuaternion(A) {
    this.quaternion.copy(A);
  }
  rotateOnAxis(A, e) {
    Qi.setFromAxisAngle(A, e);
    this.quaternion.multiply(Qi);
    return this;
  }
  rotateOnWorldAxis(A, e) {
    Qi.setFromAxisAngle(A, e);
    this.quaternion.premultiply(Qi);
    return this;
  }
  rotateX(A) {
    return this.rotateOnAxis(Ii, A);
  }
  rotateY(A) {
    return this.rotateOnAxis(Mi, A);
  }
  rotateZ(A) {
    return this.rotateOnAxis(di, A);
  }
  translateOnAxis(A, e) {
    Ei.copy(A).applyQuaternion(this.quaternion);
    this.position.add(Ei.multiplyScalar(e));
    return this;
  }
  translateX(A) {
    return this.translateOnAxis(Ii, A);
  }
  translateY(A) {
    return this.translateOnAxis(Mi, A);
  }
  translateZ(A) {
    return this.translateOnAxis(di, A);
  }
  localToWorld(A) {
    this.updateWorldMatrix(true, false);
    return A.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(A) {
    this.updateWorldMatrix(true, false);
    return A.applyMatrix4(ui.copy(this.matrixWorld).invert());
  }
  lookAt(A, e, t) {
    if (A.isVector3) {
      li.copy(A);
    } else {
      li.set(A, e, t);
    }
    const n = this.parent;
    this.updateWorldMatrix(true, false);
    hi.setFromMatrixPosition(this.matrixWorld);
    if (this.isCamera || this.isLight) {
      ui.lookAt(hi, li, this.up);
    } else {
      ui.lookAt(li, hi, this.up);
    }
    this.quaternion.setFromRotationMatrix(ui);
    if (n) {
      ui.extractRotation(n.matrixWorld);
      Qi.setFromRotationMatrix(ui);
      this.quaternion.premultiply(Qi.invert());
    }
  }
  add(A) {
    if (arguments.length > 1) {
      for (let A = 0; A < arguments.length; A++) {
        this.add(arguments[A]);
      }
      return this;
    }
    if (A === this) {
      console.error(
        "THREE.Object3D.add: object can't be added as a child of itself.",
        A,
      );
      return this;
    } else {
      if (A && A.isObject3D) {
        if (A.parent !== null) {
          A.parent.remove(A);
        }
        A.parent = this;
        this.children.push(A);
        A.dispatchEvent(pi);
      } else {
        console.error(
          "THREE.Object3D.add: object not an instance of THREE.Object3D.",
          A,
        );
      }
      return this;
    }
  }
  remove(A) {
    if (arguments.length > 1) {
      for (let A = 0; A < arguments.length; A++) {
        this.remove(arguments[A]);
      }
      return this;
    }
    const e = this.children.indexOf(A);
    if (e !== -1) {
      A.parent = null;
      this.children.splice(e, 1);
      A.dispatchEvent(mi);
    }
    return this;
  }
  removeFromParent() {
    const A = this.parent;
    if (A !== null) {
      A.remove(this);
    }
    return this;
  }
  clear() {
    for (let A = 0; A < this.children.length; A++) {
      const e = this.children[A];
      e.parent = null;
      e.dispatchEvent(mi);
    }
    this.children.length = 0;
    return this;
  }
  attach(A) {
    this.updateWorldMatrix(true, false);
    ui.copy(this.matrixWorld).invert();
    if (A.parent !== null) {
      A.parent.updateWorldMatrix(true, false);
      ui.multiply(A.parent.matrixWorld);
    }
    A.applyMatrix4(ui);
    this.add(A);
    A.updateWorldMatrix(false, true);
    return this;
  }
  getObjectById(A) {
    return this.getObjectByProperty("id", A);
  }
  getObjectByName(A) {
    return this.getObjectByProperty("name", A);
  }
  getObjectByProperty(A, e) {
    if (this[A] === e) {
      return this;
    }
    for (let t = 0, n = this.children.length; t < n; t++) {
      const n = this.children[t].getObjectByProperty(A, e);
      if (n !== undefined) {
        return n;
      }
    }
  }
  getObjectsByProperty(A, e) {
    let t = [];
    if (this[A] === e) {
      t.push(this);
    }
    for (let n = 0, i = this.children.length; n < i; n++) {
      const i = this.children[n].getObjectsByProperty(A, e);
      if (i.length > 0) {
        t = t.concat(i);
      }
    }
    return t;
  }
  getWorldPosition(A) {
    this.updateWorldMatrix(true, false);
    return A.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(A) {
    this.updateWorldMatrix(true, false);
    this.matrixWorld.decompose(hi, A, wi);
    return A;
  }
  getWorldScale(A) {
    this.updateWorldMatrix(true, false);
    this.matrixWorld.decompose(hi, Ci, A);
    return A;
  }
  getWorldDirection(A) {
    this.updateWorldMatrix(true, false);
    const e = this.matrixWorld.elements;
    return A.set(e[8], e[9], e[10]).normalize();
  }
  raycast() {}
  traverse(A) {
    A(this);
    const e = this.children;
    for (let t = 0, n = e.length; t < n; t++) {
      e[t].traverse(A);
    }
  }
  traverseVisible(A) {
    if (this.visible === false) {
      return;
    }
    A(this);
    const e = this.children;
    for (let t = 0, n = e.length; t < n; t++) {
      e[t].traverseVisible(A);
    }
  }
  traverseAncestors(A) {
    const e = this.parent;
    if (e !== null) {
      A(e);
      e.traverseAncestors(A);
    }
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    this.matrixWorldNeedsUpdate = true;
  }
  updateMatrixWorld(A) {
    if (this.matrixAutoUpdate) {
      this.updateMatrix();
    }
    if (this.matrixWorldNeedsUpdate || A) {
      if (this.parent === null) {
        this.matrixWorld.copy(this.matrix);
      } else {
        this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
      }
      this.matrixWorldNeedsUpdate = false;
      A = true;
    }
    const e = this.children;
    for (let t = 0, n = e.length; t < n; t++) {
      const n = e[t];
      if (n.matrixWorldAutoUpdate === true || A === true) {
        n.updateMatrixWorld(A);
      }
    }
  }
  updateWorldMatrix(A, e) {
    const t = this.parent;
    if (A === true && t !== null && t.matrixWorldAutoUpdate === true) {
      t.updateWorldMatrix(true, false);
    }
    if (this.matrixAutoUpdate) {
      this.updateMatrix();
    }
    if (this.parent === null) {
      this.matrixWorld.copy(this.matrix);
    } else {
      this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
    }
    if (e === true) {
      const A = this.children;
      for (let e = 0, t = A.length; e < t; e++) {
        const t = A[e];
        if (t.matrixWorldAutoUpdate === true) {
          t.updateWorldMatrix(false, true);
        }
      }
    }
  }
  toJSON(A) {
    const e = A === undefined || typeof A == "string";
    const t = {};
    if (e) {
      A = {
        geometries: {},
        materials: {},
        textures: {},
        images: {},
        shapes: {},
        skeletons: {},
        animations: {},
        nodes: {},
      };
      t.metadata = {
        version: 4.6,
        type: "Object",
        generator: "Object3D.toJSON",
      };
    }
    const n = {};
    function i(e, t) {
      if (e[t.uuid] === undefined) {
        e[t.uuid] = t.toJSON(A);
      }
      return t.uuid;
    }
    n.uuid = this.uuid;
    n.type = this.type;
    if (this.name !== "") {
      n.name = this.name;
    }
    if (this.castShadow === true) {
      n.castShadow = true;
    }
    if (this.receiveShadow === true) {
      n.receiveShadow = true;
    }
    if (this.visible === false) {
      n.visible = false;
    }
    if (this.frustumCulled === false) {
      n.frustumCulled = false;
    }
    if (this.renderOrder !== 0) {
      n.renderOrder = this.renderOrder;
    }
    if (Object.keys(this.userData).length > 0) {
      n.userData = this.userData;
    }
    n.layers = this.layers.mask;
    n.matrix = this.matrix.toArray();
    n.up = this.up.toArray();
    if (this.matrixAutoUpdate === false) {
      n.matrixAutoUpdate = false;
    }
    if (this.isInstancedMesh) {
      n.type = "InstancedMesh";
      n.count = this.count;
      n.instanceMatrix = this.instanceMatrix.toJSON();
      if (this.instanceColor !== null) {
        n.instanceColor = this.instanceColor.toJSON();
      }
    }
    if (this.isScene) {
      if (this.background) {
        if (this.background.isColor) {
          n.background = this.background.toJSON();
        } else if (this.background.isTexture) {
          n.background = this.background.toJSON(A).uuid;
        }
      }
      if (
        this.environment &&
        this.environment.isTexture &&
        this.environment.isRenderTargetTexture !== true
      ) {
        n.environment = this.environment.toJSON(A).uuid;
      }
    } else if (this.isMesh || this.isLine || this.isPoints) {
      n.geometry = i(A.geometries, this.geometry);
      const e = this.geometry.parameters;
      if (e !== undefined && e.shapes !== undefined) {
        const t = e.shapes;
        if (Array.isArray(t)) {
          for (let e = 0, n = t.length; e < n; e++) {
            const n = t[e];
            i(A.shapes, n);
          }
        } else {
          i(A.shapes, t);
        }
      }
    }
    if (this.isSkinnedMesh) {
      n.bindMode = this.bindMode;
      n.bindMatrix = this.bindMatrix.toArray();
      if (this.skeleton !== undefined) {
        i(A.skeletons, this.skeleton);
        n.skeleton = this.skeleton.uuid;
      }
    }
    if (this.material !== undefined) {
      if (Array.isArray(this.material)) {
        const e = [];
        for (let t = 0, n = this.material.length; t < n; t++) {
          e.push(i(A.materials, this.material[t]));
        }
        n.material = e;
      } else {
        n.material = i(A.materials, this.material);
      }
    }
    if (this.children.length > 0) {
      n.children = [];
      for (let e = 0; e < this.children.length; e++) {
        n.children.push(this.children[e].toJSON(A).object);
      }
    }
    if (this.animations.length > 0) {
      n.animations = [];
      for (let e = 0; e < this.animations.length; e++) {
        const t = this.animations[e];
        n.animations.push(i(A.animations, t));
      }
    }
    if (e) {
      const e = r(A.geometries);
      const n = r(A.materials);
      const i = r(A.textures);
      const o = r(A.images);
      const s = r(A.shapes);
      const a = r(A.skeletons);
      const B = r(A.animations);
      const c = r(A.nodes);
      if (e.length > 0) {
        t.geometries = e;
      }
      if (n.length > 0) {
        t.materials = n;
      }
      if (i.length > 0) {
        t.textures = i;
      }
      if (o.length > 0) {
        t.images = o;
      }
      if (s.length > 0) {
        t.shapes = s;
      }
      if (a.length > 0) {
        t.skeletons = a;
      }
      if (B.length > 0) {
        t.animations = B;
      }
      if (c.length > 0) {
        t.nodes = c;
      }
    }
    t.object = n;
    return t;
    function r(A) {
      const e = [];
      for (const t in A) {
        const n = A[t];
        delete n.metadata;
        e.push(n);
      }
      return e;
    }
  }
  clone(A) {
    return new this.constructor().copy(this, A);
  }
  copy(A) {
    let e =
      !(arguments.length > 1) || arguments[1] === undefined || arguments[1];
    this.name = A.name;
    this.up.copy(A.up);
    this.position.copy(A.position);
    this.rotation.order = A.rotation.order;
    this.quaternion.copy(A.quaternion);
    this.scale.copy(A.scale);
    this.matrix.copy(A.matrix);
    this.matrixWorld.copy(A.matrixWorld);
    this.matrixAutoUpdate = A.matrixAutoUpdate;
    this.matrixWorldNeedsUpdate = A.matrixWorldNeedsUpdate;
    this.matrixWorldAutoUpdate = A.matrixWorldAutoUpdate;
    this.layers.mask = A.layers.mask;
    this.visible = A.visible;
    this.castShadow = A.castShadow;
    this.receiveShadow = A.receiveShadow;
    this.frustumCulled = A.frustumCulled;
    this.renderOrder = A.renderOrder;
    this.animations = A.animations;
    this.userData = JSON.parse(JSON.stringify(A.userData));
    if (e === true) {
      for (let e = 0; e < A.children.length; e++) {
        const t = A.children[e];
        this.add(t.clone());
      }
    }
    return this;
  }
}
Object3D.DEFAULT_UP = new Vector3(0, 1, 0);
Object3D.DEFAULT_MATRIX_AUTO_UPDATE = true;
Object3D.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
const Fi = new Vector3();
const Di = new Vector3();
const Yi = new Vector3();
const Ni = new Vector3();
const yi = new Vector3();
const Ui = new Vector3();
const Ti = new Vector3();
const xi = new Vector3();
const Ri = new Vector3();
const Gi = new Vector3();
let bi = false;
export class Triangle {
  constructor(A = new Vector3(), e = new Vector3(), t = new Vector3()) {
    this.a = A;
    this.b = e;
    this.c = t;
  }
  static getNormal(A, e, t, n) {
    n.subVectors(t, e);
    Fi.subVectors(A, e);
    n.cross(Fi);
    const i = n.lengthSq();
    if (i > 0) {
      return n.multiplyScalar(1 / Math.sqrt(i));
    } else {
      return n.set(0, 0, 0);
    }
  }
  static getBarycoord(A, e, t, n, i) {
    Fi.subVectors(n, e);
    Di.subVectors(t, e);
    Yi.subVectors(A, e);
    const r = Fi.dot(Fi);
    const o = Fi.dot(Di);
    const s = Fi.dot(Yi);
    const a = Di.dot(Di);
    const B = Di.dot(Yi);
    const c = r * a - o * o;
    if (c === 0) {
      return i.set(-2, -1, -1);
    }
    const g = 1 / c;
    const E = (a * s - o * B) * g;
    const Q = (r * B - o * s) * g;
    return i.set(1 - E - Q, Q, E);
  }
  static containsPoint(A, e, t, n) {
    this.getBarycoord(A, e, t, n, Ni);
    return Ni.x >= 0 && Ni.y >= 0 && Ni.x + Ni.y <= 1;
  }
  static getUV(A, e, t, n, i, r, o, s) {
    if (bi === false) {
      console.warn(
        "THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation().",
      );
      bi = true;
    }
    return this.getInterpolation(A, e, t, n, i, r, o, s);
  }
  static getInterpolation(A, e, t, n, i, r, o, s) {
    this.getBarycoord(A, e, t, n, Ni);
    s.setScalar(0);
    s.addScaledVector(i, Ni.x);
    s.addScaledVector(r, Ni.y);
    s.addScaledVector(o, Ni.z);
    return s;
  }
  static isFrontFacing(A, e, t, n) {
    Fi.subVectors(t, e);
    Di.subVectors(A, e);
    return Fi.cross(Di).dot(n) < 0;
  }
  set(A, e, t) {
    this.a.copy(A);
    this.b.copy(e);
    this.c.copy(t);
    return this;
  }
  setFromPointsAndIndices(A, e, t, n) {
    this.a.copy(A[e]);
    this.b.copy(A[t]);
    this.c.copy(A[n]);
    return this;
  }
  setFromAttributeAndIndices(A, e, t, n) {
    this.a.fromBufferAttribute(A, e);
    this.b.fromBufferAttribute(A, t);
    this.c.fromBufferAttribute(A, n);
    return this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(A) {
    this.a.copy(A.a);
    this.b.copy(A.b);
    this.c.copy(A.c);
    return this;
  }
  getArea() {
    Fi.subVectors(this.c, this.b);
    Di.subVectors(this.a, this.b);
    return Fi.cross(Di).length() * 0.5;
  }
  getMidpoint(A) {
    return A.addVectors(this.a, this.b)
      .add(this.c)
      .multiplyScalar(1 / 3);
  }
  getNormal(A) {
    return Triangle.getNormal(this.a, this.b, this.c, A);
  }
  getPlane(A) {
    return A.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(A, e) {
    return Triangle.getBarycoord(A, this.a, this.b, this.c, e);
  }
  getUV(A, e, t, n, i) {
    if (bi === false) {
      console.warn(
        "THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation().",
      );
      bi = true;
    }
    return Triangle.getInterpolation(A, this.a, this.b, this.c, e, t, n, i);
  }
  getInterpolation(A, e, t, n, i) {
    return Triangle.getInterpolation(A, this.a, this.b, this.c, e, t, n, i);
  }
  containsPoint(A) {
    return Triangle.containsPoint(A, this.a, this.b, this.c);
  }
  isFrontFacing(A) {
    return Triangle.isFrontFacing(this.a, this.b, this.c, A);
  }
  intersectsBox(A) {
    return A.intersectsTriangle(this);
  }
  closestPointToPoint(A, e) {
    const t = this.a;
    const n = this.b;
    const i = this.c;
    let r;
    let o;
    yi.subVectors(n, t);
    Ui.subVectors(i, t);
    xi.subVectors(A, t);
    const s = yi.dot(xi);
    const a = Ui.dot(xi);
    if (s <= 0 && a <= 0) {
      return e.copy(t);
    }
    Ri.subVectors(A, n);
    const B = yi.dot(Ri);
    const c = Ui.dot(Ri);
    if (B >= 0 && c <= B) {
      return e.copy(n);
    }
    const g = s * c - B * a;
    if (g <= 0 && s >= 0 && B <= 0) {
      r = s / (s - B);
      return e.copy(t).addScaledVector(yi, r);
    }
    Gi.subVectors(A, i);
    const E = yi.dot(Gi);
    const Q = Ui.dot(Gi);
    if (Q >= 0 && E <= Q) {
      return e.copy(i);
    }
    const u = E * a - s * Q;
    if (u <= 0 && a >= 0 && Q <= 0) {
      o = a / (a - Q);
      return e.copy(t).addScaledVector(Ui, o);
    }
    const l = B * Q - E * c;
    if (l <= 0 && c - B >= 0 && E - Q >= 0) {
      Ti.subVectors(i, n);
      o = (c - B) / (c - B + (E - Q));
      return e.copy(n).addScaledVector(Ti, o);
    }
    const h = 1 / (l + u + g);
    r = u * h;
    o = g * h;
    return e.copy(t).addScaledVector(yi, r).addScaledVector(Ui, o);
  }
  equals(A) {
    return A.a.equals(this.a) && A.b.equals(this.b) && A.c.equals(this.c);
  }
}
let Hi = 0;
export class Material extends EventDispatcher {
  constructor() {
    super();
    this.isMaterial = true;
    Object.defineProperty(this, "id", {
      value: Hi++,
    });
    this.uuid = bt();
    this.name = "";
    this.type = "Material";
    this.blending = NormalBlending;
    this.side = FrontSide;
    this.vertexColors = false;
    this.opacity = 1;
    this.transparent = false;
    this.blendSrc = SrcAlphaFactor;
    this.blendDst = OneMinusSrcAlphaFactor;
    this.blendEquation = AddEquation;
    this.blendSrcAlpha = null;
    this.blendDstAlpha = null;
    this.blendEquationAlpha = null;
    this.depthFunc = LessEqualDepth;
    this.depthTest = true;
    this.depthWrite = true;
    this.stencilWriteMask = 255;
    this.stencilFunc = AlwaysStencilFunc;
    this.stencilRef = 0;
    this.stencilFuncMask = 255;
    this.stencilFail = KeepStencilOp;
    this.stencilZFail = KeepStencilOp;
    this.stencilZPass = KeepStencilOp;
    this.stencilWrite = false;
    this.clippingPlanes = null;
    this.clipIntersection = false;
    this.clipShadows = false;
    this.shadowSide = null;
    this.colorWrite = true;
    this.precision = null;
    this.polygonOffset = false;
    this.polygonOffsetFactor = 0;
    this.polygonOffsetUnits = 0;
    this.dithering = false;
    this.alphaToCoverage = false;
    this.premultipliedAlpha = false;
    this.forceSinglePass = false;
    this.visible = true;
    this.toneMapped = true;
    this.userData = {};
    this.version = 0;
    this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(A) {
    if (this._alphaTest > 0 != A > 0) {
      this.version++;
    }
    this._alphaTest = A;
  }
  onBuild() {}
  onBeforeRender() {}
  onBeforeCompile() {}
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(A) {
    if (A !== undefined) {
      for (const e in A) {
        const t = A[e];
        if (t === undefined) {
          console.warn(
            `THREE.Material: parameter '${e}' has value of undefined.`,
          );
          continue;
        }
        const n = this[e];
        if (n !== undefined) {
          if (n && n.isColor) {
            n.set(t);
          } else if (n && n.isVector3 && t && t.isVector3) {
            n.copy(t);
          } else {
            this[e] = t;
          }
        } else {
          console.warn(
            `THREE.Material: '${e}' is not a property of THREE.${this.type}.`,
          );
        }
      }
    }
  }
  toJSON(A) {
    const e = A === undefined || typeof A == "string";
    if (e) {
      A = {
        textures: {},
        images: {},
      };
    }
    const t = {
      metadata: {
        version: 4.6,
        type: "Material",
        generator: "Material.toJSON",
      },
    };
    function n(A) {
      const e = [];
      for (const t in A) {
        const n = A[t];
        delete n.metadata;
        e.push(n);
      }
      return e;
    }
    t.uuid = this.uuid;
    t.type = this.type;
    if (this.name !== "") {
      t.name = this.name;
    }
    if (this.color && this.color.isColor) {
      t.color = this.color.getHex();
    }
    if (this.roughness !== undefined) {
      t.roughness = this.roughness;
    }
    if (this.metalness !== undefined) {
      t.metalness = this.metalness;
    }
    if (this.sheen !== undefined) {
      t.sheen = this.sheen;
    }
    if (this.sheenColor && this.sheenColor.isColor) {
      t.sheenColor = this.sheenColor.getHex();
    }
    if (this.sheenRoughness !== undefined) {
      t.sheenRoughness = this.sheenRoughness;
    }
    if (this.emissive && this.emissive.isColor) {
      t.emissive = this.emissive.getHex();
    }
    if (this.emissiveIntensity && this.emissiveIntensity !== 1) {
      t.emissiveIntensity = this.emissiveIntensity;
    }
    if (this.specular && this.specular.isColor) {
      t.specular = this.specular.getHex();
    }
    if (this.specularIntensity !== undefined) {
      t.specularIntensity = this.specularIntensity;
    }
    if (this.specularColor && this.specularColor.isColor) {
      t.specularColor = this.specularColor.getHex();
    }
    if (this.shininess !== undefined) {
      t.shininess = this.shininess;
    }
    if (this.clearcoat !== undefined) {
      t.clearcoat = this.clearcoat;
    }
    if (this.clearcoatRoughness !== undefined) {
      t.clearcoatRoughness = this.clearcoatRoughness;
    }
    if (this.clearcoatMap && this.clearcoatMap.isTexture) {
      t.clearcoatMap = this.clearcoatMap.toJSON(A).uuid;
    }
    if (this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture) {
      t.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(A).uuid;
    }
    if (this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture) {
      t.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(A).uuid;
      t.clearcoatNormalScale = this.clearcoatNormalScale.toArray();
    }
    if (this.iridescence !== undefined) {
      t.iridescence = this.iridescence;
    }
    if (this.iridescenceIOR !== undefined) {
      t.iridescenceIOR = this.iridescenceIOR;
    }
    if (this.iridescenceThicknessRange !== undefined) {
      t.iridescenceThicknessRange = this.iridescenceThicknessRange;
    }
    if (this.iridescenceMap && this.iridescenceMap.isTexture) {
      t.iridescenceMap = this.iridescenceMap.toJSON(A).uuid;
    }
    if (
      this.iridescenceThicknessMap &&
      this.iridescenceThicknessMap.isTexture
    ) {
      t.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(A).uuid;
    }
    if (this.anisotropy !== undefined) {
      t.anisotropy = this.anisotropy;
    }
    if (this.anisotropyRotation !== undefined) {
      t.anisotropyRotation = this.anisotropyRotation;
    }
    if (this.anisotropyMap && this.anisotropyMap.isTexture) {
      t.anisotropyMap = this.anisotropyMap.toJSON(A).uuid;
    }
    if (this.map && this.map.isTexture) {
      t.map = this.map.toJSON(A).uuid;
    }
    if (this.matcap && this.matcap.isTexture) {
      t.matcap = this.matcap.toJSON(A).uuid;
    }
    if (this.alphaMap && this.alphaMap.isTexture) {
      t.alphaMap = this.alphaMap.toJSON(A).uuid;
    }
    if (this.lightMap && this.lightMap.isTexture) {
      t.lightMap = this.lightMap.toJSON(A).uuid;
      t.lightMapIntensity = this.lightMapIntensity;
    }
    if (this.aoMap && this.aoMap.isTexture) {
      t.aoMap = this.aoMap.toJSON(A).uuid;
      t.aoMapIntensity = this.aoMapIntensity;
    }
    if (this.bumpMap && this.bumpMap.isTexture) {
      t.bumpMap = this.bumpMap.toJSON(A).uuid;
      t.bumpScale = this.bumpScale;
    }
    if (this.normalMap && this.normalMap.isTexture) {
      t.normalMap = this.normalMap.toJSON(A).uuid;
      t.normalMapType = this.normalMapType;
      t.normalScale = this.normalScale.toArray();
    }
    if (this.displacementMap && this.displacementMap.isTexture) {
      t.displacementMap = this.displacementMap.toJSON(A).uuid;
      t.displacementScale = this.displacementScale;
      t.displacementBias = this.displacementBias;
    }
    if (this.roughnessMap && this.roughnessMap.isTexture) {
      t.roughnessMap = this.roughnessMap.toJSON(A).uuid;
    }
    if (this.metalnessMap && this.metalnessMap.isTexture) {
      t.metalnessMap = this.metalnessMap.toJSON(A).uuid;
    }
    if (this.emissiveMap && this.emissiveMap.isTexture) {
      t.emissiveMap = this.emissiveMap.toJSON(A).uuid;
    }
    if (this.specularMap && this.specularMap.isTexture) {
      t.specularMap = this.specularMap.toJSON(A).uuid;
    }
    if (this.specularIntensityMap && this.specularIntensityMap.isTexture) {
      t.specularIntensityMap = this.specularIntensityMap.toJSON(A).uuid;
    }
    if (this.specularColorMap && this.specularColorMap.isTexture) {
      t.specularColorMap = this.specularColorMap.toJSON(A).uuid;
    }
    if (this.envMap && this.envMap.isTexture) {
      t.envMap = this.envMap.toJSON(A).uuid;
      if (this.combine !== undefined) {
        t.combine = this.combine;
      }
    }
    if (this.envMapIntensity !== undefined) {
      t.envMapIntensity = this.envMapIntensity;
    }
    if (this.reflectivity !== undefined) {
      t.reflectivity = this.reflectivity;
    }
    if (this.refractionRatio !== undefined) {
      t.refractionRatio = this.refractionRatio;
    }
    if (this.gradientMap && this.gradientMap.isTexture) {
      t.gradientMap = this.gradientMap.toJSON(A).uuid;
    }
    if (this.transmission !== undefined) {
      t.transmission = this.transmission;
    }
    if (this.transmissionMap && this.transmissionMap.isTexture) {
      t.transmissionMap = this.transmissionMap.toJSON(A).uuid;
    }
    if (this.thickness !== undefined) {
      t.thickness = this.thickness;
    }
    if (this.thicknessMap && this.thicknessMap.isTexture) {
      t.thicknessMap = this.thicknessMap.toJSON(A).uuid;
    }
    if (
      this.attenuationDistance !== undefined &&
      this.attenuationDistance !== Infinity
    ) {
      t.attenuationDistance = this.attenuationDistance;
    }
    if (this.attenuationColor !== undefined) {
      t.attenuationColor = this.attenuationColor.getHex();
    }
    if (this.size !== undefined) {
      t.size = this.size;
    }
    if (this.shadowSide !== null) {
      t.shadowSide = this.shadowSide;
    }
    if (this.sizeAttenuation !== undefined) {
      t.sizeAttenuation = this.sizeAttenuation;
    }
    if (this.blending !== NormalBlending) {
      t.blending = this.blending;
    }
    if (this.side !== FrontSide) {
      t.side = this.side;
    }
    if (this.vertexColors) {
      t.vertexColors = true;
    }
    if (this.opacity < 1) {
      t.opacity = this.opacity;
    }
    if (this.transparent === true) {
      t.transparent = this.transparent;
    }
    t.depthFunc = this.depthFunc;
    t.depthTest = this.depthTest;
    t.depthWrite = this.depthWrite;
    t.colorWrite = this.colorWrite;
    t.stencilWrite = this.stencilWrite;
    t.stencilWriteMask = this.stencilWriteMask;
    t.stencilFunc = this.stencilFunc;
    t.stencilRef = this.stencilRef;
    t.stencilFuncMask = this.stencilFuncMask;
    t.stencilFail = this.stencilFail;
    t.stencilZFail = this.stencilZFail;
    t.stencilZPass = this.stencilZPass;
    if (this.rotation !== undefined && this.rotation !== 0) {
      t.rotation = this.rotation;
    }
    if (this.polygonOffset === true) {
      t.polygonOffset = true;
    }
    if (this.polygonOffsetFactor !== 0) {
      t.polygonOffsetFactor = this.polygonOffsetFactor;
    }
    if (this.polygonOffsetUnits !== 0) {
      t.polygonOffsetUnits = this.polygonOffsetUnits;
    }
    if (this.linewidth !== undefined && this.linewidth !== 1) {
      t.linewidth = this.linewidth;
    }
    if (this.dashSize !== undefined) {
      t.dashSize = this.dashSize;
    }
    if (this.gapSize !== undefined) {
      t.gapSize = this.gapSize;
    }
    if (this.scale !== undefined) {
      t.scale = this.scale;
    }
    if (this.dithering === true) {
      t.dithering = true;
    }
    if (this.alphaTest > 0) {
      t.alphaTest = this.alphaTest;
    }
    if (this.alphaToCoverage === true) {
      t.alphaToCoverage = this.alphaToCoverage;
    }
    if (this.premultipliedAlpha === true) {
      t.premultipliedAlpha = this.premultipliedAlpha;
    }
    if (this.forceSinglePass === true) {
      t.forceSinglePass = this.forceSinglePass;
    }
    if (this.wireframe === true) {
      t.wireframe = this.wireframe;
    }
    if (this.wireframeLinewidth > 1) {
      t.wireframeLinewidth = this.wireframeLinewidth;
    }
    if (this.wireframeLinecap !== "round") {
      t.wireframeLinecap = this.wireframeLinecap;
    }
    if (this.wireframeLinejoin !== "round") {
      t.wireframeLinejoin = this.wireframeLinejoin;
    }
    if (this.flatShading === true) {
      t.flatShading = this.flatShading;
    }
    if (this.visible === false) {
      t.visible = false;
    }
    if (this.toneMapped === false) {
      t.toneMapped = false;
    }
    if (this.fog === false) {
      t.fog = false;
    }
    if (Object.keys(this.userData).length > 0) {
      t.userData = this.userData;
    }
    if (e) {
      const e = n(A.textures);
      const i = n(A.images);
      if (e.length > 0) {
        t.textures = e;
      }
      if (i.length > 0) {
        t.images = i;
      }
    }
    return t;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(A) {
    this.name = A.name;
    this.blending = A.blending;
    this.side = A.side;
    this.vertexColors = A.vertexColors;
    this.opacity = A.opacity;
    this.transparent = A.transparent;
    this.blendSrc = A.blendSrc;
    this.blendDst = A.blendDst;
    this.blendEquation = A.blendEquation;
    this.blendSrcAlpha = A.blendSrcAlpha;
    this.blendDstAlpha = A.blendDstAlpha;
    this.blendEquationAlpha = A.blendEquationAlpha;
    this.depthFunc = A.depthFunc;
    this.depthTest = A.depthTest;
    this.depthWrite = A.depthWrite;
    this.stencilWriteMask = A.stencilWriteMask;
    this.stencilFunc = A.stencilFunc;
    this.stencilRef = A.stencilRef;
    this.stencilFuncMask = A.stencilFuncMask;
    this.stencilFail = A.stencilFail;
    this.stencilZFail = A.stencilZFail;
    this.stencilZPass = A.stencilZPass;
    this.stencilWrite = A.stencilWrite;
    const e = A.clippingPlanes;
    let t = null;
    if (e !== null) {
      const A = e.length;
      t = new Array(A);
      for (let n = 0; n !== A; ++n) {
        t[n] = e[n].clone();
      }
    }
    this.clippingPlanes = t;
    this.clipIntersection = A.clipIntersection;
    this.clipShadows = A.clipShadows;
    this.shadowSide = A.shadowSide;
    this.colorWrite = A.colorWrite;
    this.precision = A.precision;
    this.polygonOffset = A.polygonOffset;
    this.polygonOffsetFactor = A.polygonOffsetFactor;
    this.polygonOffsetUnits = A.polygonOffsetUnits;
    this.dithering = A.dithering;
    this.alphaTest = A.alphaTest;
    this.alphaToCoverage = A.alphaToCoverage;
    this.premultipliedAlpha = A.premultipliedAlpha;
    this.forceSinglePass = A.forceSinglePass;
    this.visible = A.visible;
    this.toneMapped = A.toneMapped;
    this.userData = JSON.parse(JSON.stringify(A.userData));
    return this;
  }
  dispose() {
    this.dispatchEvent({
      type: "dispose",
    });
  }
  set needsUpdate(A) {
    if (A === true) {
      this.version++;
    }
  }
}
const ki = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074,
};
const ji = {
  h: 0,
  s: 0,
  l: 0,
};
const Ji = {
  h: 0,
  s: 0,
  l: 0,
};
function zi(A, e, t) {
  if (t < 0) {
    t += 1;
  }
  if (t > 1) {
    t -= 1;
  }
  if (t < 1 / 6) {
    return A + (e - A) * 6 * t;
  } else if (t < 0.5) {
    return e;
  } else if (t < 2 / 3) {
    return A + (e - A) * 6 * (2 / 3 - t);
  } else {
    return A;
  }
}
export class Color {
  constructor(A, e, t) {
    this.isColor = true;
    this.r = 1;
    this.g = 1;
    this.b = 1;
    return this.set(A, e, t);
  }
  set(A, e, t) {
    if (e === undefined && t === undefined) {
      const e = A;
      if (e && e.isColor) {
        this.copy(e);
      } else if (typeof e == "number") {
        this.setHex(e);
      } else if (typeof e == "string") {
        this.setStyle(e);
      }
    } else {
      this.setRGB(A, e, t);
    }
    return this;
  }
  setScalar(A) {
    this.r = A;
    this.g = A;
    this.b = A;
    return this;
  }
  setHex(A, e = SRGBColorSpace) {
    A = Math.floor(A);
    this.r = ((A >> 16) & 255) / 255;
    this.g = ((A >> 8) & 255) / 255;
    this.b = (A & 255) / 255;
    ColorManagement.toWorkingColorSpace(this, e);
    return this;
  }
  setRGB(A, e, t, n = ColorManagement.workingColorSpace) {
    this.r = A;
    this.g = e;
    this.b = t;
    ColorManagement.toWorkingColorSpace(this, n);
    return this;
  }
  setHSL(A, e, t, n = ColorManagement.workingColorSpace) {
    A = Ht(A, 1);
    e = St(e, 0, 1);
    t = St(t, 0, 1);
    if (e === 0) {
      this.r = this.g = this.b = t;
    } else {
      const n = t <= 0.5 ? t * (1 + e) : t + e - t * e;
      const i = t * 2 - n;
      this.r = zi(i, n, A + 1 / 3);
      this.g = zi(i, n, A);
      this.b = zi(i, n, A - 1 / 3);
    }
    ColorManagement.toWorkingColorSpace(this, n);
    return this;
  }
  setStyle(A) {
    let e;
    let t =
      arguments.length > 1 && arguments[1] !== undefined
        ? arguments[1]
        : SRGBColorSpace;
    function n(e) {
      if (e !== undefined && parseFloat(e) < 1) {
        console.warn(
          "THREE.Color: Alpha component of " + A + " will be ignored.",
        );
      }
    }
    if ((e = /^(\w+)\(([^\)]*)\)/.exec(A))) {
      let i;
      const r = e[1];
      const o = e[2];
      switch (r) {
        case "rgb":
        case "rgba":
          if (
            (i =
              /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                o,
              ))
          ) {
            n(i[4]);
            return this.setRGB(
              Math.min(255, parseInt(i[1], 10)) / 255,
              Math.min(255, parseInt(i[2], 10)) / 255,
              Math.min(255, parseInt(i[3], 10)) / 255,
              t,
            );
          }
          if (
            (i =
              /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                o,
              ))
          ) {
            n(i[4]);
            return this.setRGB(
              Math.min(100, parseInt(i[1], 10)) / 100,
              Math.min(100, parseInt(i[2], 10)) / 100,
              Math.min(100, parseInt(i[3], 10)) / 100,
              t,
            );
          }
          break;
        case "hsl":
        case "hsla":
          if (
            (i =
              /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                o,
              ))
          ) {
            n(i[4]);
            return this.setHSL(
              parseFloat(i[1]) / 360,
              parseFloat(i[2]) / 100,
              parseFloat(i[3]) / 100,
              t,
            );
          }
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + A);
      }
    } else if ((e = /^\#([A-Fa-f\d]+)$/.exec(A))) {
      const n = e[1];
      const i = n.length;
      if (i === 3) {
        return this.setRGB(
          parseInt(n.charAt(0), 16) / 15,
          parseInt(n.charAt(1), 16) / 15,
          parseInt(n.charAt(2), 16) / 15,
          t,
        );
      }
      if (i === 6) {
        return this.setHex(parseInt(n, 16), t);
      }
      console.warn("THREE.Color: Invalid hex color " + A);
    } else if (A && A.length > 0) {
      return this.setColorName(A, t);
    }
    return this;
  }
  setColorName(A, e = SRGBColorSpace) {
    const t = ki[A.toLowerCase()];
    if (t !== undefined) {
      this.setHex(t, e);
    } else {
      console.warn("THREE.Color: Unknown color " + A);
    }
    return this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(A) {
    this.r = A.r;
    this.g = A.g;
    this.b = A.b;
    return this;
  }
  copySRGBToLinear(A) {
    this.r = An(A.r);
    this.g = An(A.g);
    this.b = An(A.b);
    return this;
  }
  copyLinearToSRGB(A) {
    this.r = en(A.r);
    this.g = en(A.g);
    this.b = en(A.b);
    return this;
  }
  convertSRGBToLinear() {
    this.copySRGBToLinear(this);
    return this;
  }
  convertLinearToSRGB() {
    this.copyLinearToSRGB(this);
    return this;
  }
  getHex(A = SRGBColorSpace) {
    ColorManagement.fromWorkingColorSpace(Oi.copy(this), A);
    return (
      Math.round(St(Oi.r * 255, 0, 255)) * 65536 +
      Math.round(St(Oi.g * 255, 0, 255)) * 256 +
      Math.round(St(Oi.b * 255, 0, 255))
    );
  }
  getHexString(A = SRGBColorSpace) {
    return ("000000" + this.getHex(A).toString(16)).slice(-6);
  }
  getHSL(A, e = ColorManagement.workingColorSpace) {
    ColorManagement.fromWorkingColorSpace(Oi.copy(this), e);
    const t = Oi.r;
    const n = Oi.g;
    const i = Oi.b;
    const r = Math.max(t, n, i);
    const o = Math.min(t, n, i);
    let s;
    let a;
    const B = (o + r) / 2;
    if (o === r) {
      s = 0;
      a = 0;
    } else {
      const A = r - o;
      a = B <= 0.5 ? A / (r + o) : A / (2 - r - o);
      switch (r) {
        case t:
          s = (n - i) / A + (n < i ? 6 : 0);
          break;
        case n:
          s = (i - t) / A + 2;
          break;
        case i:
          s = (t - n) / A + 4;
      }
      s /= 6;
    }
    A.h = s;
    A.s = a;
    A.l = B;
    return A;
  }
  getRGB(A, e = ColorManagement.workingColorSpace) {
    ColorManagement.fromWorkingColorSpace(Oi.copy(this), e);
    A.r = Oi.r;
    A.g = Oi.g;
    A.b = Oi.b;
    return A;
  }
  getStyle(A = SRGBColorSpace) {
    ColorManagement.fromWorkingColorSpace(Oi.copy(this), A);
    const e = Oi.r;
    const t = Oi.g;
    const n = Oi.b;
    if (A !== SRGBColorSpace) {
      return `color(${A} ${e.toFixed(3)} ${t.toFixed(3)} ${n.toFixed(3)})`;
    } else {
      return `rgb(${Math.round(e * 255)},${Math.round(t * 255)},${Math.round(n * 255)})`;
    }
  }
  offsetHSL(A, e, t) {
    this.getHSL(ji);
    ji.h += A;
    ji.s += e;
    ji.l += t;
    this.setHSL(ji.h, ji.s, ji.l);
    return this;
  }
  add(A) {
    this.r += A.r;
    this.g += A.g;
    this.b += A.b;
    return this;
  }
  addColors(A, e) {
    this.r = A.r + e.r;
    this.g = A.g + e.g;
    this.b = A.b + e.b;
    return this;
  }
  addScalar(A) {
    this.r += A;
    this.g += A;
    this.b += A;
    return this;
  }
  sub(A) {
    this.r = Math.max(0, this.r - A.r);
    this.g = Math.max(0, this.g - A.g);
    this.b = Math.max(0, this.b - A.b);
    return this;
  }
  multiply(A) {
    this.r *= A.r;
    this.g *= A.g;
    this.b *= A.b;
    return this;
  }
  multiplyScalar(A) {
    this.r *= A;
    this.g *= A;
    this.b *= A;
    return this;
  }
  lerp(A, e) {
    this.r += (A.r - this.r) * e;
    this.g += (A.g - this.g) * e;
    this.b += (A.b - this.b) * e;
    return this;
  }
  lerpColors(A, e, t) {
    this.r = A.r + (e.r - A.r) * t;
    this.g = A.g + (e.g - A.g) * t;
    this.b = A.b + (e.b - A.b) * t;
    return this;
  }
  lerpHSL(A, e) {
    this.getHSL(ji);
    A.getHSL(Ji);
    const t = vt(ji.h, Ji.h, e);
    const n = vt(ji.s, Ji.s, e);
    const i = vt(ji.l, Ji.l, e);
    this.setHSL(t, n, i);
    return this;
  }
  setFromVector3(A) {
    this.r = A.x;
    this.g = A.y;
    this.b = A.z;
    return this;
  }
  applyMatrix3(A) {
    const e = this.r;
    const t = this.g;
    const n = this.b;
    const i = A.elements;
    this.r = i[0] * e + i[3] * t + i[6] * n;
    this.g = i[1] * e + i[4] * t + i[7] * n;
    this.b = i[2] * e + i[5] * t + i[8] * n;
    return this;
  }
  equals(A) {
    return A.r === this.r && A.g === this.g && A.b === this.b;
  }
  fromArray(A, e = 0) {
    this.r = A[e];
    this.g = A[e + 1];
    this.b = A[e + 2];
    return this;
  }
  toArray(A = [], e = 0) {
    A[e] = this.r;
    A[e + 1] = this.g;
    A[e + 2] = this.b;
    return A;
  }
  fromBufferAttribute(A, e) {
    this.r = A.getX(e);
    this.g = A.getY(e);
    this.b = A.getZ(e);
    return this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r;
    yield this.g;
    yield this.b;
  }
}
const Oi = new Color();
Color.NAMES = ki;
export class MeshBasicMaterial extends Material {
  constructor(A) {
    super();
    this.isMeshBasicMaterial = true;
    this.type = "MeshBasicMaterial";
    this.color = new Color(16777215);
    this.map = null;
    this.lightMap = null;
    this.lightMapIntensity = 1;
    this.aoMap = null;
    this.aoMapIntensity = 1;
    this.specularMap = null;
    this.alphaMap = null;
    this.envMap = null;
    this.combine = MultiplyOperation;
    this.reflectivity = 1;
    this.refractionRatio = 0.98;
    this.wireframe = false;
    this.wireframeLinewidth = 1;
    this.wireframeLinecap = "round";
    this.wireframeLinejoin = "round";
    this.fog = true;
    this.setValues(A);
  }
  copy(A) {
    super.copy(A);
    this.color.copy(A.color);
    this.map = A.map;
    this.lightMap = A.lightMap;
    this.lightMapIntensity = A.lightMapIntensity;
    this.aoMap = A.aoMap;
    this.aoMapIntensity = A.aoMapIntensity;
    this.specularMap = A.specularMap;
    this.alphaMap = A.alphaMap;
    this.envMap = A.envMap;
    this.combine = A.combine;
    this.reflectivity = A.reflectivity;
    this.refractionRatio = A.refractionRatio;
    this.wireframe = A.wireframe;
    this.wireframeLinewidth = A.wireframeLinewidth;
    this.wireframeLinecap = A.wireframeLinecap;
    this.wireframeLinejoin = A.wireframeLinejoin;
    this.fog = A.fog;
    return this;
  }
}
const Vi = Wi();
function Wi() {
  const A = new ArrayBuffer(4);
  const e = new Float32Array(A);
  const t = new Uint32Array(A);
  const n = new Uint32Array(512);
  const i = new Uint32Array(512);
  for (let A = 0; A < 256; ++A) {
    const e = A - 127;
    if (e < -27) {
      n[A] = 0;
      n[A | 256] = 32768;
      i[A] = 24;
      i[A | 256] = 24;
    } else if (e < -14) {
      n[A] = 1024 >> (-e - 14);
      n[A | 256] = (1024 >> (-e - 14)) | 32768;
      i[A] = -e - 1;
      i[A | 256] = -e - 1;
    } else if (e <= 15) {
      n[A] = (e + 15) << 10;
      n[A | 256] = ((e + 15) << 10) | 32768;
      i[A] = 13;
      i[A | 256] = 13;
    } else if (e < 128) {
      n[A] = 31744;
      n[A | 256] = 64512;
      i[A] = 24;
      i[A | 256] = 24;
    } else {
      n[A] = 31744;
      n[A | 256] = 64512;
      i[A] = 13;
      i[A | 256] = 13;
    }
  }
  const r = new Uint32Array(2048);
  const o = new Uint32Array(64);
  const s = new Uint32Array(64);
  for (let A = 1; A < 1024; ++A) {
    let e = A << 13;
    let t = 0;
    while ((e & 8388608) == 0) {
      e <<= 1;
      t -= 8388608;
    }
    e &= -8388609;
    t += 947912704;
    r[A] = e | t;
  }
  for (let A = 1024; A < 2048; ++A) {
    r[A] = 939524096 + ((A - 1024) << 13);
  }
  for (let A = 1; A < 31; ++A) {
    o[A] = A << 23;
  }
  o[31] = 1199570944;
  o[32] = 2147483648;
  for (let A = 33; A < 63; ++A) {
    o[A] = 2147483648 + ((A - 32) << 23);
  }
  o[63] = 3347054592;
  for (let A = 1; A < 64; ++A) {
    if (A !== 32) {
      s[A] = 1024;
    }
  }
  return {
    floatView: e,
    uint32View: t,
    baseTable: n,
    shiftTable: i,
    mantissaTable: r,
    exponentTable: o,
    offsetTable: s,
  };
}
function Ki(A) {
  if (Math.abs(A) > 65504) {
    console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");
  }
  A = St(A, -65504, 65504);
  Vi.floatView[0] = A;
  const e = Vi.uint32View[0];
  const t = (e >> 23) & 511;
  return Vi.baseTable[t] + ((e & 8388607) >> Vi.shiftTable[t]);
}
function Xi(A) {
  const e = A >> 10;
  Vi.uint32View[0] =
    Vi.mantissaTable[Vi.offsetTable[e] + (A & 1023)] + Vi.exponentTable[e];
  return Vi.floatView[0];
}
export const DataUtils = {
  toHalfFloat: Ki,
  fromHalfFloat: Xi,
};
const Zi = new Vector3();
const qi = new Vector2();
export class BufferAttribute {
  constructor(A, e, t = false) {
    if (Array.isArray(A)) {
      throw new TypeError(
        "THREE.BufferAttribute: array should be a Typed Array.",
      );
    }
    this.isBufferAttribute = true;
    this.name = "";
    this.array = A;
    this.itemSize = e;
    this.count = A !== undefined ? A.length / e : 0;
    this.normalized = t;
    this.usage = StaticDrawUsage;
    this.updateRange = {
      offset: 0,
      count: -1,
    };
    this.gpuType = FloatType;
    this.version = 0;
  }
  onUploadCallback() {}
  set needsUpdate(A) {
    if (A === true) {
      this.version++;
    }
  }
  setUsage(A) {
    this.usage = A;
    return this;
  }
  copy(A) {
    this.name = A.name;
    this.array = new A.array.constructor(A.array);
    this.itemSize = A.itemSize;
    this.count = A.count;
    this.normalized = A.normalized;
    this.usage = A.usage;
    this.gpuType = A.gpuType;
    return this;
  }
  copyAt(A, e, t) {
    A *= this.itemSize;
    t *= e.itemSize;
    for (let n = 0, i = this.itemSize; n < i; n++) {
      this.array[A + n] = e.array[t + n];
    }
    return this;
  }
  copyArray(A) {
    this.array.set(A);
    return this;
  }
  applyMatrix3(A) {
    if (this.itemSize === 2) {
      for (let e = 0, t = this.count; e < t; e++) {
        qi.fromBufferAttribute(this, e);
        qi.applyMatrix3(A);
        this.setXY(e, qi.x, qi.y);
      }
    } else if (this.itemSize === 3) {
      for (let e = 0, t = this.count; e < t; e++) {
        Zi.fromBufferAttribute(this, e);
        Zi.applyMatrix3(A);
        this.setXYZ(e, Zi.x, Zi.y, Zi.z);
      }
    }
    return this;
  }
  applyMatrix4(A) {
    for (let e = 0, t = this.count; e < t; e++) {
      Zi.fromBufferAttribute(this, e);
      Zi.applyMatrix4(A);
      this.setXYZ(e, Zi.x, Zi.y, Zi.z);
    }
    return this;
  }
  applyNormalMatrix(A) {
    for (let e = 0, t = this.count; e < t; e++) {
      Zi.fromBufferAttribute(this, e);
      Zi.applyNormalMatrix(A);
      this.setXYZ(e, Zi.x, Zi.y, Zi.z);
    }
    return this;
  }
  transformDirection(A) {
    for (let e = 0, t = this.count; e < t; e++) {
      Zi.fromBufferAttribute(this, e);
      Zi.transformDirection(A);
      this.setXYZ(e, Zi.x, Zi.y, Zi.z);
    }
    return this;
  }
  set(A, e = 0) {
    this.array.set(A, e);
    return this;
  }
  getX(A) {
    let e = this.array[A * this.itemSize];
    if (this.normalized) {
      e = zt(e, this.array);
    }
    return e;
  }
  setX(A, e) {
    if (this.normalized) {
      e = Lt(e, this.array);
    }
    this.array[A * this.itemSize] = e;
    return this;
  }
  getY(A) {
    let e = this.array[A * this.itemSize + 1];
    if (this.normalized) {
      e = zt(e, this.array);
    }
    return e;
  }
  setY(A, e) {
    if (this.normalized) {
      e = Lt(e, this.array);
    }
    this.array[A * this.itemSize + 1] = e;
    return this;
  }
  getZ(A) {
    let e = this.array[A * this.itemSize + 2];
    if (this.normalized) {
      e = zt(e, this.array);
    }
    return e;
  }
  setZ(A, e) {
    if (this.normalized) {
      e = Lt(e, this.array);
    }
    this.array[A * this.itemSize + 2] = e;
    return this;
  }
  getW(A) {
    let e = this.array[A * this.itemSize + 3];
    if (this.normalized) {
      e = zt(e, this.array);
    }
    return e;
  }
  setW(A, e) {
    if (this.normalized) {
      e = Lt(e, this.array);
    }
    this.array[A * this.itemSize + 3] = e;
    return this;
  }
  setXY(A, e, t) {
    A *= this.itemSize;
    if (this.normalized) {
      e = Lt(e, this.array);
      t = Lt(t, this.array);
    }
    this.array[A + 0] = e;
    this.array[A + 1] = t;
    return this;
  }
  setXYZ(A, e, t, n) {
    A *= this.itemSize;
    if (this.normalized) {
      e = Lt(e, this.array);
      t = Lt(t, this.array);
      n = Lt(n, this.array);
    }
    this.array[A + 0] = e;
    this.array[A + 1] = t;
    this.array[A + 2] = n;
    return this;
  }
  setXYZW(A, e, t, n, i) {
    A *= this.itemSize;
    if (this.normalized) {
      e = Lt(e, this.array);
      t = Lt(t, this.array);
      n = Lt(n, this.array);
      i = Lt(i, this.array);
    }
    this.array[A + 0] = e;
    this.array[A + 1] = t;
    this.array[A + 2] = n;
    this.array[A + 3] = i;
    return this;
  }
  onUpload(A) {
    this.onUploadCallback = A;
    return this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const A = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized,
    };
    if (this.name !== "") {
      A.name = this.name;
    }
    if (this.usage !== StaticDrawUsage) {
      A.usage = this.usage;
    }
    if (this.updateRange.offset !== 0 || this.updateRange.count !== -1) {
      A.updateRange = this.updateRange;
    }
    return A;
  }
  copyColorsArray() {
    console.error(
      "THREE.BufferAttribute: copyColorsArray() was removed in r144.",
    );
  }
  copyVector2sArray() {
    console.error(
      "THREE.BufferAttribute: copyVector2sArray() was removed in r144.",
    );
  }
  copyVector3sArray() {
    console.error(
      "THREE.BufferAttribute: copyVector3sArray() was removed in r144.",
    );
  }
  copyVector4sArray() {
    console.error(
      "THREE.BufferAttribute: copyVector4sArray() was removed in r144.",
    );
  }
}
export class Int8BufferAttribute extends BufferAttribute {
  constructor(A, e, t) {
    super(new Int8Array(A), e, t);
  }
}
export class Uint8BufferAttribute extends BufferAttribute {
  constructor(A, e, t) {
    super(new Uint8Array(A), e, t);
  }
}
export class Uint8ClampedBufferAttribute extends BufferAttribute {
  constructor(A, e, t) {
    super(new Uint8ClampedArray(A), e, t);
  }
}
export class Int16BufferAttribute extends BufferAttribute {
  constructor(A, e, t) {
    super(new Int16Array(A), e, t);
  }
}
export class Uint16BufferAttribute extends BufferAttribute {
  constructor(A, e, t) {
    super(new Uint16Array(A), e, t);
  }
}
export class Int32BufferAttribute extends BufferAttribute {
  constructor(A, e, t) {
    super(new Int32Array(A), e, t);
  }
}
export class Uint32BufferAttribute extends BufferAttribute {
  constructor(A, e, t) {
    super(new Uint32Array(A), e, t);
  }
}
export class Float16BufferAttribute extends BufferAttribute {
  constructor(A, e, t) {
    super(new Uint16Array(A), e, t);
    this.isFloat16BufferAttribute = true;
  }
  getX(A) {
    let e = Xi(this.array[A * this.itemSize]);
    if (this.normalized) {
      e = zt(e, this.array);
    }
    return e;
  }
  setX(A, e) {
    if (this.normalized) {
      e = Lt(e, this.array);
    }
    this.array[A * this.itemSize] = Ki(e);
    return this;
  }
  getY(A) {
    let e = Xi(this.array[A * this.itemSize + 1]);
    if (this.normalized) {
      e = zt(e, this.array);
    }
    return e;
  }
  setY(A, e) {
    if (this.normalized) {
      e = Lt(e, this.array);
    }
    this.array[A * this.itemSize + 1] = Ki(e);
    return this;
  }
  getZ(A) {
    let e = Xi(this.array[A * this.itemSize + 2]);
    if (this.normalized) {
      e = zt(e, this.array);
    }
    return e;
  }
  setZ(A, e) {
    if (this.normalized) {
      e = Lt(e, this.array);
    }
    this.array[A * this.itemSize + 2] = Ki(e);
    return this;
  }
  getW(A) {
    let e = Xi(this.array[A * this.itemSize + 3]);
    if (this.normalized) {
      e = zt(e, this.array);
    }
    return e;
  }
  setW(A, e) {
    if (this.normalized) {
      e = Lt(e, this.array);
    }
    this.array[A * this.itemSize + 3] = Ki(e);
    return this;
  }
  setXY(A, e, t) {
    A *= this.itemSize;
    if (this.normalized) {
      e = Lt(e, this.array);
      t = Lt(t, this.array);
    }
    this.array[A + 0] = Ki(e);
    this.array[A + 1] = Ki(t);
    return this;
  }
  setXYZ(A, e, t, n) {
    A *= this.itemSize;
    if (this.normalized) {
      e = Lt(e, this.array);
      t = Lt(t, this.array);
      n = Lt(n, this.array);
    }
    this.array[A + 0] = Ki(e);
    this.array[A + 1] = Ki(t);
    this.array[A + 2] = Ki(n);
    return this;
  }
  setXYZW(A, e, t, n, i) {
    A *= this.itemSize;
    if (this.normalized) {
      e = Lt(e, this.array);
      t = Lt(t, this.array);
      n = Lt(n, this.array);
      i = Lt(i, this.array);
    }
    this.array[A + 0] = Ki(e);
    this.array[A + 1] = Ki(t);
    this.array[A + 2] = Ki(n);
    this.array[A + 3] = Ki(i);
    return this;
  }
}
export class Float32BufferAttribute extends BufferAttribute {
  constructor(A, e, t) {
    super(new Float32Array(A), e, t);
  }
}
export class Float64BufferAttribute extends BufferAttribute {
  constructor(A, e, t) {
    super(new Float64Array(A), e, t);
  }
}
let cr = 0;
const gr = new Matrix4();
const Er = new Object3D();
const Qr = new Vector3();
const ur = new Box3();
const lr = new Box3();
const hr = new Vector3();
export class BufferGeometry extends EventDispatcher {
  constructor() {
    super();
    this.isBufferGeometry = true;
    Object.defineProperty(this, "id", {
      value: cr++,
    });
    this.uuid = bt();
    this.name = "";
    this.type = "BufferGeometry";
    this.index = null;
    this.attributes = {};
    this.morphAttributes = {};
    this.morphTargetsRelative = false;
    this.groups = [];
    this.boundingBox = null;
    this.boundingSphere = null;
    this.drawRange = {
      start: 0,
      count: Infinity,
    };
    this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(A) {
    if (Array.isArray(A)) {
      this.index = new (Kt(A) ? Uint32BufferAttribute : Uint16BufferAttribute)(
        A,
        1,
      );
    } else {
      this.index = A;
    }
    return this;
  }
  getAttribute(A) {
    return this.attributes[A];
  }
  setAttribute(A, e) {
    this.attributes[A] = e;
    return this;
  }
  deleteAttribute(A) {
    delete this.attributes[A];
    return this;
  }
  hasAttribute(A) {
    return this.attributes[A] !== undefined;
  }
  addGroup(A, e, t = 0) {
    this.groups.push({
      start: A,
      count: e,
      materialIndex: t,
    });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(A, e) {
    this.drawRange.start = A;
    this.drawRange.count = e;
  }
  applyMatrix4(A) {
    const e = this.attributes.position;
    if (e !== undefined) {
      e.applyMatrix4(A);
      e.needsUpdate = true;
    }
    const t = this.attributes.normal;
    if (t !== undefined) {
      const e = new Matrix3().getNormalMatrix(A);
      t.applyNormalMatrix(e);
      t.needsUpdate = true;
    }
    const n = this.attributes.tangent;
    if (n !== undefined) {
      n.transformDirection(A);
      n.needsUpdate = true;
    }
    if (this.boundingBox !== null) {
      this.computeBoundingBox();
    }
    if (this.boundingSphere !== null) {
      this.computeBoundingSphere();
    }
    return this;
  }
  applyQuaternion(A) {
    gr.makeRotationFromQuaternion(A);
    this.applyMatrix4(gr);
    return this;
  }
  rotateX(A) {
    gr.makeRotationX(A);
    this.applyMatrix4(gr);
    return this;
  }
  rotateY(A) {
    gr.makeRotationY(A);
    this.applyMatrix4(gr);
    return this;
  }
  rotateZ(A) {
    gr.makeRotationZ(A);
    this.applyMatrix4(gr);
    return this;
  }
  translate(A, e, t) {
    gr.makeTranslation(A, e, t);
    this.applyMatrix4(gr);
    return this;
  }
  scale(A, e, t) {
    gr.makeScale(A, e, t);
    this.applyMatrix4(gr);
    return this;
  }
  lookAt(A) {
    Er.lookAt(A);
    Er.updateMatrix();
    this.applyMatrix4(Er.matrix);
    return this;
  }
  center() {
    this.computeBoundingBox();
    this.boundingBox.getCenter(Qr).negate();
    this.translate(Qr.x, Qr.y, Qr.z);
    return this;
  }
  setFromPoints(A) {
    const e = [];
    for (let t = 0, n = A.length; t < n; t++) {
      const n = A[t];
      e.push(n.x, n.y, n.z || 0);
    }
    this.setAttribute("position", new Float32BufferAttribute(e, 3));
    return this;
  }
  computeBoundingBox() {
    if (this.boundingBox === null) {
      this.boundingBox = new Box3();
    }
    const A = this.attributes.position;
    const e = this.morphAttributes.position;
    if (A && A.isGLBufferAttribute) {
      console.error(
        'THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',
        this,
      );
      this.boundingBox.set(
        new Vector3(-Infinity, -Infinity, -Infinity),
        new Vector3(Infinity, Infinity, Infinity),
      );
      return;
    }
    if (A !== undefined) {
      this.boundingBox.setFromBufferAttribute(A);
      if (e) {
        for (let A = 0, t = e.length; A < t; A++) {
          const t = e[A];
          ur.setFromBufferAttribute(t);
          if (this.morphTargetsRelative) {
            hr.addVectors(this.boundingBox.min, ur.min);
            this.boundingBox.expandByPoint(hr);
            hr.addVectors(this.boundingBox.max, ur.max);
            this.boundingBox.expandByPoint(hr);
          } else {
            this.boundingBox.expandByPoint(ur.min);
            this.boundingBox.expandByPoint(ur.max);
          }
        }
      }
    } else {
      this.boundingBox.makeEmpty();
    }
    if (
      isNaN(this.boundingBox.min.x) ||
      isNaN(this.boundingBox.min.y) ||
      isNaN(this.boundingBox.min.z)
    ) {
      console.error(
        'THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
        this,
      );
    }
  }
  computeBoundingSphere() {
    if (this.boundingSphere === null) {
      this.boundingSphere = new Sphere();
    }
    const A = this.attributes.position;
    const e = this.morphAttributes.position;
    if (A && A.isGLBufferAttribute) {
      console.error(
        'THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',
        this,
      );
      this.boundingSphere.set(new Vector3(), Infinity);
      return;
    }
    if (A) {
      const t = this.boundingSphere.center;
      ur.setFromBufferAttribute(A);
      if (e) {
        for (let A = 0, t = e.length; A < t; A++) {
          const t = e[A];
          lr.setFromBufferAttribute(t);
          if (this.morphTargetsRelative) {
            hr.addVectors(ur.min, lr.min);
            ur.expandByPoint(hr);
            hr.addVectors(ur.max, lr.max);
            ur.expandByPoint(hr);
          } else {
            ur.expandByPoint(lr.min);
            ur.expandByPoint(lr.max);
          }
        }
      }
      ur.getCenter(t);
      let n = 0;
      for (let e = 0, i = A.count; e < i; e++) {
        hr.fromBufferAttribute(A, e);
        n = Math.max(n, t.distanceToSquared(hr));
      }
      if (e) {
        for (let i = 0, r = e.length; i < r; i++) {
          const r = e[i];
          const o = this.morphTargetsRelative;
          for (let e = 0, i = r.count; e < i; e++) {
            hr.fromBufferAttribute(r, e);
            if (o) {
              Qr.fromBufferAttribute(A, e);
              hr.add(Qr);
            }
            n = Math.max(n, t.distanceToSquared(hr));
          }
        }
      }
      this.boundingSphere.radius = Math.sqrt(n);
      if (isNaN(this.boundingSphere.radius)) {
        console.error(
          'THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
          this,
        );
      }
    }
  }
  computeTangents() {
    const A = this.index;
    const e = this.attributes;
    if (
      A === null ||
      e.position === undefined ||
      e.normal === undefined ||
      e.uv === undefined
    ) {
      console.error(
        "THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)",
      );
      return;
    }
    const t = A.array;
    const n = e.position.array;
    const i = e.normal.array;
    const r = e.uv.array;
    const o = n.length / 3;
    if (this.hasAttribute("tangent") === false) {
      this.setAttribute(
        "tangent",
        new BufferAttribute(new Float32Array(o * 4), 4),
      );
    }
    const s = this.getAttribute("tangent").array;
    const a = [];
    const B = [];
    for (let A = 0; A < o; A++) {
      a[A] = new Vector3();
      B[A] = new Vector3();
    }
    const c = new Vector3();
    const g = new Vector3();
    const E = new Vector3();
    const Q = new Vector2();
    const u = new Vector2();
    const l = new Vector2();
    const h = new Vector3();
    const w = new Vector3();
    function C(A, e, t) {
      c.fromArray(n, A * 3);
      g.fromArray(n, e * 3);
      E.fromArray(n, t * 3);
      Q.fromArray(r, A * 2);
      u.fromArray(r, e * 2);
      l.fromArray(r, t * 2);
      g.sub(c);
      E.sub(c);
      u.sub(Q);
      l.sub(Q);
      const i = 1 / (u.x * l.y - l.x * u.y);
      if (isFinite(i)) {
        h.copy(g)
          .multiplyScalar(l.y)
          .addScaledVector(E, -u.y)
          .multiplyScalar(i);
        w.copy(E)
          .multiplyScalar(u.x)
          .addScaledVector(g, -l.x)
          .multiplyScalar(i);
        a[A].add(h);
        a[e].add(h);
        a[t].add(h);
        B[A].add(w);
        B[e].add(w);
        B[t].add(w);
      }
    }
    let I = this.groups;
    if (I.length === 0) {
      I = [
        {
          start: 0,
          count: t.length,
        },
      ];
    }
    for (let A = 0, e = I.length; A < e; ++A) {
      const e = I[A];
      const n = e.start;
      for (let A = n, i = n + e.count; A < i; A += 3) {
        C(t[A + 0], t[A + 1], t[A + 2]);
      }
    }
    const M = new Vector3();
    const d = new Vector3();
    const p = new Vector3();
    const m = new Vector3();
    function f(A) {
      p.fromArray(i, A * 3);
      m.copy(p);
      const e = a[A];
      M.copy(e);
      M.sub(p.multiplyScalar(p.dot(e))).normalize();
      d.crossVectors(m, e);
      const t = d.dot(B[A]) < 0 ? -1 : 1;
      s[A * 4] = M.x;
      s[A * 4 + 1] = M.y;
      s[A * 4 + 2] = M.z;
      s[A * 4 + 3] = t;
    }
    for (let A = 0, e = I.length; A < e; ++A) {
      const e = I[A];
      const n = e.start;
      for (let A = n, i = n + e.count; A < i; A += 3) {
        f(t[A + 0]);
        f(t[A + 1]);
        f(t[A + 2]);
      }
    }
  }
  computeVertexNormals() {
    const A = this.index;
    const e = this.getAttribute("position");
    if (e !== undefined) {
      let t = this.getAttribute("normal");
      if (t === undefined) {
        t = new BufferAttribute(new Float32Array(e.count * 3), 3);
        this.setAttribute("normal", t);
      } else {
        for (let A = 0, e = t.count; A < e; A++) {
          t.setXYZ(A, 0, 0, 0);
        }
      }
      const n = new Vector3();
      const i = new Vector3();
      const r = new Vector3();
      const o = new Vector3();
      const s = new Vector3();
      const a = new Vector3();
      const B = new Vector3();
      const c = new Vector3();
      if (A) {
        for (let g = 0, E = A.count; g < E; g += 3) {
          const E = A.getX(g + 0);
          const Q = A.getX(g + 1);
          const u = A.getX(g + 2);
          n.fromBufferAttribute(e, E);
          i.fromBufferAttribute(e, Q);
          r.fromBufferAttribute(e, u);
          B.subVectors(r, i);
          c.subVectors(n, i);
          B.cross(c);
          o.fromBufferAttribute(t, E);
          s.fromBufferAttribute(t, Q);
          a.fromBufferAttribute(t, u);
          o.add(B);
          s.add(B);
          a.add(B);
          t.setXYZ(E, o.x, o.y, o.z);
          t.setXYZ(Q, s.x, s.y, s.z);
          t.setXYZ(u, a.x, a.y, a.z);
        }
      } else {
        for (let A = 0, o = e.count; A < o; A += 3) {
          n.fromBufferAttribute(e, A + 0);
          i.fromBufferAttribute(e, A + 1);
          r.fromBufferAttribute(e, A + 2);
          B.subVectors(r, i);
          c.subVectors(n, i);
          B.cross(c);
          t.setXYZ(A + 0, B.x, B.y, B.z);
          t.setXYZ(A + 1, B.x, B.y, B.z);
          t.setXYZ(A + 2, B.x, B.y, B.z);
        }
      }
      this.normalizeNormals();
      t.needsUpdate = true;
    }
  }
  merge() {
    console.error(
      "THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeGeometries() instead.",
    );
    return this;
  }
  normalizeNormals() {
    const A = this.attributes.normal;
    for (let e = 0, t = A.count; e < t; e++) {
      hr.fromBufferAttribute(A, e);
      hr.normalize();
      A.setXYZ(e, hr.x, hr.y, hr.z);
    }
  }
  toNonIndexed() {
    function A(A, e) {
      const t = A.array;
      const n = A.itemSize;
      const i = A.normalized;
      const r = new t.constructor(e.length * n);
      let o = 0;
      let s = 0;
      for (let i = 0, a = e.length; i < a; i++) {
        o = A.isInterleavedBufferAttribute
          ? e[i] * A.data.stride + A.offset
          : e[i] * n;
        for (let A = 0; A < n; A++) {
          r[s++] = t[o++];
        }
      }
      return new BufferAttribute(r, n, i);
    }
    if (this.index === null) {
      console.warn(
        "THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.",
      );
      return this;
    }
    const e = new BufferGeometry();
    const t = this.index.array;
    const n = this.attributes;
    for (const i in n) {
      const r = A(n[i], t);
      e.setAttribute(i, r);
    }
    const i = this.morphAttributes;
    for (const n in i) {
      const r = [];
      const o = i[n];
      for (let e = 0, n = o.length; e < n; e++) {
        const n = A(o[e], t);
        r.push(n);
      }
      e.morphAttributes[n] = r;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    const r = this.groups;
    for (let A = 0, t = r.length; A < t; A++) {
      const t = r[A];
      e.addGroup(t.start, t.count, t.materialIndex);
    }
    return e;
  }
  toJSON() {
    const A = {
      metadata: {
        version: 4.6,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON",
      },
    };
    A.uuid = this.uuid;
    A.type = this.type;
    if (this.name !== "") {
      A.name = this.name;
    }
    if (Object.keys(this.userData).length > 0) {
      A.userData = this.userData;
    }
    if (this.parameters !== undefined) {
      const e = this.parameters;
      for (const t in e) {
        if (e[t] !== undefined) {
          A[t] = e[t];
        }
      }
      return A;
    }
    A.data = {
      attributes: {},
    };
    const e = this.index;
    if (e !== null) {
      A.data.index = {
        type: e.array.constructor.name,
        array: Array.prototype.slice.call(e.array),
      };
    }
    const t = this.attributes;
    for (const e in t) {
      const n = t[e];
      A.data.attributes[e] = n.toJSON(A.data);
    }
    const n = {};
    let i = false;
    for (const e in this.morphAttributes) {
      const t = this.morphAttributes[e];
      const r = [];
      for (let e = 0, n = t.length; e < n; e++) {
        const n = t[e];
        r.push(n.toJSON(A.data));
      }
      if (r.length > 0) {
        n[e] = r;
        i = true;
      }
    }
    if (i) {
      A.data.morphAttributes = n;
      A.data.morphTargetsRelative = this.morphTargetsRelative;
    }
    const r = this.groups;
    if (r.length > 0) {
      A.data.groups = JSON.parse(JSON.stringify(r));
    }
    const o = this.boundingSphere;
    if (o !== null) {
      A.data.boundingSphere = {
        center: o.center.toArray(),
        radius: o.radius,
      };
    }
    return A;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(A) {
    this.index = null;
    this.attributes = {};
    this.morphAttributes = {};
    this.groups = [];
    this.boundingBox = null;
    this.boundingSphere = null;
    const e = {};
    this.name = A.name;
    const t = A.index;
    if (t !== null) {
      this.setIndex(t.clone(e));
    }
    const n = A.attributes;
    for (const A in n) {
      const t = n[A];
      this.setAttribute(A, t.clone(e));
    }
    const i = A.morphAttributes;
    for (const A in i) {
      const t = [];
      const n = i[A];
      for (let A = 0, i = n.length; A < i; A++) {
        t.push(n[A].clone(e));
      }
      this.morphAttributes[A] = t;
    }
    this.morphTargetsRelative = A.morphTargetsRelative;
    const r = A.groups;
    for (let A = 0, e = r.length; A < e; A++) {
      const e = r[A];
      this.addGroup(e.start, e.count, e.materialIndex);
    }
    const o = A.boundingBox;
    if (o !== null) {
      this.boundingBox = o.clone();
    }
    const s = A.boundingSphere;
    if (s !== null) {
      this.boundingSphere = s.clone();
    }
    this.drawRange.start = A.drawRange.start;
    this.drawRange.count = A.drawRange.count;
    this.userData = A.userData;
    return this;
  }
  dispose() {
    this.dispatchEvent({
      type: "dispose",
    });
  }
}
const Cr = new Matrix4();
const Ir = new Ray();
const Mr = new Sphere();
const dr = new Vector3();
const pr = new Vector3();
const mr = new Vector3();
const fr = new Vector3();
const Fr = new Vector3();
const Dr = new Vector3();
const Yr = new Vector2();
const Nr = new Vector2();
const yr = new Vector2();
const Ur = new Vector3();
const Tr = new Vector3();
const xr = new Vector3();
const Rr = new Vector3();
const Gr = new Vector3();
export class Mesh extends Object3D {
  constructor(A = new BufferGeometry(), e = new MeshBasicMaterial()) {
    super();
    this.isMesh = true;
    this.type = "Mesh";
    this.geometry = A;
    this.material = e;
    this.updateMorphTargets();
  }
  copy(A, e) {
    super.copy(A, e);
    if (A.morphTargetInfluences !== undefined) {
      this.morphTargetInfluences = A.morphTargetInfluences.slice();
    }
    if (A.morphTargetDictionary !== undefined) {
      this.morphTargetDictionary = Object.assign({}, A.morphTargetDictionary);
    }
    this.material = A.material;
    this.geometry = A.geometry;
    return this;
  }
  updateMorphTargets() {
    const A = this.geometry.morphAttributes;
    const e = Object.keys(A);
    if (e.length > 0) {
      const t = A[e[0]];
      if (t !== undefined) {
        this.morphTargetInfluences = [];
        this.morphTargetDictionary = {};
        for (let A = 0, e = t.length; A < e; A++) {
          const e = t[A].name || String(A);
          this.morphTargetInfluences.push(0);
          this.morphTargetDictionary[e] = A;
        }
      }
    }
  }
  getVertexPosition(A, e) {
    const t = this.geometry;
    const n = t.attributes.position;
    const i = t.morphAttributes.position;
    const r = t.morphTargetsRelative;
    e.fromBufferAttribute(n, A);
    const o = this.morphTargetInfluences;
    if (i && o) {
      Dr.set(0, 0, 0);
      for (let t = 0, n = i.length; t < n; t++) {
        const n = o[t];
        const s = i[t];
        if (n !== 0) {
          Fr.fromBufferAttribute(s, A);
          if (r) {
            Dr.addScaledVector(Fr, n);
          } else {
            Dr.addScaledVector(Fr.sub(e), n);
          }
        }
      }
      e.add(Dr);
    }
    return e;
  }
  raycast(A, e) {
    const t = this.geometry;
    const n = this.material;
    const i = this.matrixWorld;
    if (n !== undefined) {
      if (t.boundingSphere === null) {
        t.computeBoundingSphere();
      }
      Mr.copy(t.boundingSphere);
      Mr.applyMatrix4(i);
      Ir.copy(A.ray).recast(A.near);
      if (Mr.containsPoint(Ir.origin) === false) {
        if (Ir.intersectSphere(Mr, dr) === null) {
          return;
        }
        if (Ir.origin.distanceToSquared(dr) > (A.far - A.near) ** 2) {
          return;
        }
      }
      Cr.copy(i).invert();
      Ir.copy(A.ray).applyMatrix4(Cr);
      if (t.boundingBox === null || Ir.intersectsBox(t.boundingBox) !== false) {
        this._computeIntersections(A, e, Ir);
      }
    }
  }
  _computeIntersections(A, e, t) {
    let n;
    const i = this.geometry;
    const r = this.material;
    const o = i.index;
    const s = i.attributes.position;
    const a = i.attributes.uv;
    const B = i.attributes.uv1;
    const c = i.attributes.normal;
    const g = i.groups;
    const E = i.drawRange;
    if (o !== null) {
      if (Array.isArray(r)) {
        for (let i = 0, s = g.length; i < s; i++) {
          const s = g[i];
          const Q = r[s.materialIndex];
          for (
            let i = Math.max(s.start, E.start),
              r = Math.min(
                o.count,
                Math.min(s.start + s.count, E.start + E.count),
              );
            i < r;
            i += 3
          ) {
            n = Sr(
              this,
              Q,
              A,
              t,
              a,
              B,
              c,
              o.getX(i),
              o.getX(i + 1),
              o.getX(i + 2),
            );
            if (n) {
              n.faceIndex = Math.floor(i / 3);
              n.face.materialIndex = s.materialIndex;
              e.push(n);
            }
          }
        }
      } else {
        for (
          let i = Math.max(0, E.start),
            s = Math.min(o.count, E.start + E.count);
          i < s;
          i += 3
        ) {
          n = Sr(
            this,
            r,
            A,
            t,
            a,
            B,
            c,
            o.getX(i),
            o.getX(i + 1),
            o.getX(i + 2),
          );
          if (n) {
            n.faceIndex = Math.floor(i / 3);
            e.push(n);
          }
        }
      }
    } else if (s !== undefined) {
      if (Array.isArray(r)) {
        for (let i = 0, o = g.length; i < o; i++) {
          const o = g[i];
          const Q = r[o.materialIndex];
          for (
            let i = Math.max(o.start, E.start),
              r = Math.min(
                s.count,
                Math.min(o.start + o.count, E.start + E.count),
              );
            i < r;
            i += 3
          ) {
            n = Sr(this, Q, A, t, a, B, c, i, i + 1, i + 2);
            if (n) {
              n.faceIndex = Math.floor(i / 3);
              n.face.materialIndex = o.materialIndex;
              e.push(n);
            }
          }
        }
      } else {
        for (
          let i = Math.max(0, E.start),
            o = Math.min(s.count, E.start + E.count);
          i < o;
          i += 3
        ) {
          n = Sr(this, r, A, t, a, B, c, i, i + 1, i + 2);
          if (n) {
            n.faceIndex = Math.floor(i / 3);
            e.push(n);
          }
        }
      }
    }
  }
}
function Sr(A, e, t, n, i, r, o, s, a, B) {
  A.getVertexPosition(s, pr);
  A.getVertexPosition(a, mr);
  A.getVertexPosition(B, fr);
  const c = (function (A, e, t, n, i, r, o, s) {
    let a;
    a =
      e.side === BackSide
        ? n.intersectTriangle(o, r, i, true, s)
        : n.intersectTriangle(i, r, o, e.side === FrontSide, s);
    if (a === null) {
      return null;
    }
    Gr.copy(s);
    Gr.applyMatrix4(A.matrixWorld);
    const B = t.ray.origin.distanceTo(Gr);
    if (B < t.near || B > t.far) {
      return null;
    } else {
      return {
        distance: B,
        point: Gr.clone(),
        object: A,
      };
    }
  })(A, e, t, n, pr, mr, fr, Rr);
  if (c) {
    if (i) {
      Yr.fromBufferAttribute(i, s);
      Nr.fromBufferAttribute(i, a);
      yr.fromBufferAttribute(i, B);
      c.uv = Triangle.getInterpolation(
        Rr,
        pr,
        mr,
        fr,
        Yr,
        Nr,
        yr,
        new Vector2(),
      );
    }
    if (r) {
      Yr.fromBufferAttribute(r, s);
      Nr.fromBufferAttribute(r, a);
      yr.fromBufferAttribute(r, B);
      c.uv1 = Triangle.getInterpolation(
        Rr,
        pr,
        mr,
        fr,
        Yr,
        Nr,
        yr,
        new Vector2(),
      );
      c.uv2 = c.uv1;
    }
    if (o) {
      Ur.fromBufferAttribute(o, s);
      Tr.fromBufferAttribute(o, a);
      xr.fromBufferAttribute(o, B);
      c.normal = Triangle.getInterpolation(
        Rr,
        pr,
        mr,
        fr,
        Ur,
        Tr,
        xr,
        new Vector3(),
      );
      if (c.normal.dot(n.direction) > 0) {
        c.normal.multiplyScalar(-1);
      }
    }
    const A = {
      a: s,
      b: a,
      c: B,
      normal: new Vector3(),
      materialIndex: 0,
    };
    Triangle.getNormal(pr, mr, fr, A.normal);
    c.face = A;
  }
  return c;
}
export class BoxGeometry extends BufferGeometry {
  constructor(A = 1, e = 1, t = 1, n = 1, i = 1, r = 1) {
    super();
    this.type = "BoxGeometry";
    this.parameters = {
      width: A,
      height: e,
      depth: t,
      widthSegments: n,
      heightSegments: i,
      depthSegments: r,
    };
    const o = this;
    n = Math.floor(n);
    i = Math.floor(i);
    r = Math.floor(r);
    const s = [];
    const a = [];
    const B = [];
    const c = [];
    let g = 0;
    let E = 0;
    function Q(A, e, t, n, i, r, Q, u, l, h, w) {
      const C = r / l;
      const I = Q / h;
      const M = r / 2;
      const d = Q / 2;
      const p = u / 2;
      const m = l + 1;
      const f = h + 1;
      let F = 0;
      let D = 0;
      const Y = new Vector3();
      for (let r = 0; r < f; r++) {
        const o = r * I - d;
        for (let s = 0; s < m; s++) {
          const g = s * C - M;
          Y[A] = g * n;
          Y[e] = o * i;
          Y[t] = p;
          a.push(Y.x, Y.y, Y.z);
          Y[A] = 0;
          Y[e] = 0;
          Y[t] = u > 0 ? 1 : -1;
          B.push(Y.x, Y.y, Y.z);
          c.push(s / l);
          c.push(1 - r / h);
          F += 1;
        }
      }
      for (let A = 0; A < h; A++) {
        for (let e = 0; e < l; e++) {
          const t = g + e + m * A;
          const n = g + e + m * (A + 1);
          const i = g + (e + 1) + m * (A + 1);
          const r = g + (e + 1) + m * A;
          s.push(t, n, r);
          s.push(n, i, r);
          D += 6;
        }
      }
      o.addGroup(E, D, w);
      E += D;
      g += F;
    }
    Q("z", "y", "x", -1, -1, t, e, A, r, i, 0);
    Q("z", "y", "x", 1, -1, t, e, -A, r, i, 1);
    Q("x", "z", "y", 1, 1, A, t, e, n, r, 2);
    Q("x", "z", "y", 1, -1, A, t, -e, n, r, 3);
    Q("x", "y", "z", 1, -1, A, e, t, n, i, 4);
    Q("x", "y", "z", -1, -1, A, e, -t, n, i, 5);
    this.setIndex(s);
    this.setAttribute("position", new Float32BufferAttribute(a, 3));
    this.setAttribute("normal", new Float32BufferAttribute(B, 3));
    this.setAttribute("uv", new Float32BufferAttribute(c, 2));
  }
  copy(A) {
    super.copy(A);
    this.parameters = Object.assign({}, A.parameters);
    return this;
  }
  static fromJSON(A) {
    return new BoxGeometry(
      A.width,
      A.height,
      A.depth,
      A.widthSegments,
      A.heightSegments,
      A.depthSegments,
    );
  }
}
function vr(A) {
  const e = {};
  for (const t in A) {
    e[t] = {};
    for (const n in A[t]) {
      const i = A[t][n];
      if (
        i &&
        (i.isColor ||
          i.isMatrix3 ||
          i.isMatrix4 ||
          i.isVector2 ||
          i.isVector3 ||
          i.isVector4 ||
          i.isTexture ||
          i.isQuaternion)
      ) {
        if (i.isRenderTargetTexture) {
          console.warn(
            "UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().",
          );
          e[t][n] = null;
        } else {
          e[t][n] = i.clone();
        }
      } else if (Array.isArray(i)) {
        e[t][n] = i.slice();
      } else {
        e[t][n] = i;
      }
    }
  }
  return e;
}
function kr(A) {
  const e = {};
  for (let t = 0; t < A.length; t++) {
    const n = vr(A[t]);
    for (const A in n) {
      e[A] = n[A];
    }
  }
  return e;
}
function jr(A) {
  if (A.getRenderTarget() === null) {
    return A.outputColorSpace;
  } else {
    return LinearSRGBColorSpace;
  }
}
export const UniformsUtils = {
  clone: vr,
  merge: kr,
};
export class ShaderMaterial extends Material {
  constructor(A) {
    super();
    this.isShaderMaterial = true;
    this.type = "ShaderMaterial";
    this.defines = {};
    this.uniforms = {};
    this.uniformsGroups = [];
    this.vertexShader =
      "void main() {\n\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}";
    this.fragmentShader =
      "void main() {\n\tgl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}";
    this.linewidth = 1;
    this.wireframe = false;
    this.wireframeLinewidth = 1;
    this.fog = false;
    this.lights = false;
    this.clipping = false;
    this.forceSinglePass = true;
    this.extensions = {
      derivatives: false,
      fragDepth: false,
      drawBuffers: false,
      shaderTextureLOD: false,
    };
    this.defaultAttributeValues = {
      color: [1, 1, 1],
      uv: [0, 0],
      uv1: [0, 0],
    };
    this.index0AttributeName = undefined;
    this.uniformsNeedUpdate = false;
    this.glslVersion = null;
    if (A !== undefined) {
      this.setValues(A);
    }
  }
  copy(A) {
    super.copy(A);
    this.fragmentShader = A.fragmentShader;
    this.vertexShader = A.vertexShader;
    this.uniforms = vr(A.uniforms);
    this.uniformsGroups = (function (A) {
      const e = [];
      for (let t = 0; t < A.length; t++) {
        e.push(A[t].clone());
      }
      return e;
    })(A.uniformsGroups);
    this.defines = Object.assign({}, A.defines);
    this.wireframe = A.wireframe;
    this.wireframeLinewidth = A.wireframeLinewidth;
    this.fog = A.fog;
    this.lights = A.lights;
    this.clipping = A.clipping;
    this.extensions = Object.assign({}, A.extensions);
    this.glslVersion = A.glslVersion;
    return this;
  }
  toJSON(A) {
    const e = super.toJSON(A);
    e.glslVersion = this.glslVersion;
    e.uniforms = {};
    for (const t in this.uniforms) {
      const n = this.uniforms[t].value;
      if (n && n.isTexture) {
        e.uniforms[t] = {
          type: "t",
          value: n.toJSON(A).uuid,
        };
      } else if (n && n.isColor) {
        e.uniforms[t] = {
          type: "c",
          value: n.getHex(),
        };
      } else if (n && n.isVector2) {
        e.uniforms[t] = {
          type: "v2",
          value: n.toArray(),
        };
      } else if (n && n.isVector3) {
        e.uniforms[t] = {
          type: "v3",
          value: n.toArray(),
        };
      } else if (n && n.isVector4) {
        e.uniforms[t] = {
          type: "v4",
          value: n.toArray(),
        };
      } else if (n && n.isMatrix3) {
        e.uniforms[t] = {
          type: "m3",
          value: n.toArray(),
        };
      } else if (n && n.isMatrix4) {
        e.uniforms[t] = {
          type: "m4",
          value: n.toArray(),
        };
      } else {
        e.uniforms[t] = {
          value: n,
        };
      }
    }
    if (Object.keys(this.defines).length > 0) {
      e.defines = this.defines;
    }
    e.vertexShader = this.vertexShader;
    e.fragmentShader = this.fragmentShader;
    e.lights = this.lights;
    e.clipping = this.clipping;
    const t = {};
    for (const A in this.extensions) {
      if (this.extensions[A] === true) {
        t[A] = true;
      }
    }
    if (Object.keys(t).length > 0) {
      e.extensions = t;
    }
    return e;
  }
}
export class Camera extends Object3D {
  constructor() {
    super();
    this.isCamera = true;
    this.type = "Camera";
    this.matrixWorldInverse = new Matrix4();
    this.projectionMatrix = new Matrix4();
    this.projectionMatrixInverse = new Matrix4();
    this.coordinateSystem = WebGLCoordinateSystem;
  }
  copy(A, e) {
    super.copy(A, e);
    this.matrixWorldInverse.copy(A.matrixWorldInverse);
    this.projectionMatrix.copy(A.projectionMatrix);
    this.projectionMatrixInverse.copy(A.projectionMatrixInverse);
    this.coordinateSystem = A.coordinateSystem;
    return this;
  }
  getWorldDirection(A) {
    this.updateWorldMatrix(true, false);
    const e = this.matrixWorld.elements;
    return A.set(-e[8], -e[9], -e[10]).normalize();
  }
  updateMatrixWorld(A) {
    super.updateMatrixWorld(A);
    this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(A, e) {
    super.updateWorldMatrix(A, e);
    this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
export class PerspectiveCamera extends Camera {
  constructor(A = 50, e = 1, t = 0.1, n = 2000) {
    super();
    this.isPerspectiveCamera = true;
    this.type = "PerspectiveCamera";
    this.fov = A;
    this.zoom = 1;
    this.near = t;
    this.far = n;
    this.focus = 10;
    this.aspect = e;
    this.view = null;
    this.filmGauge = 35;
    this.filmOffset = 0;
    this.updateProjectionMatrix();
  }
  copy(A, e) {
    super.copy(A, e);
    this.fov = A.fov;
    this.zoom = A.zoom;
    this.near = A.near;
    this.far = A.far;
    this.focus = A.focus;
    this.aspect = A.aspect;
    this.view = A.view === null ? null : Object.assign({}, A.view);
    this.filmGauge = A.filmGauge;
    this.filmOffset = A.filmOffset;
    return this;
  }
  setFocalLength(A) {
    const e = (this.getFilmHeight() * 0.5) / A;
    this.fov = Gt * 2 * Math.atan(e);
    this.updateProjectionMatrix();
  }
  getFocalLength() {
    const A = Math.tan(Rt * 0.5 * this.fov);
    return (this.getFilmHeight() * 0.5) / A;
  }
  getEffectiveFOV() {
    return Gt * 2 * Math.atan(Math.tan(Rt * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  setViewOffset(A, e, t, n, i, r) {
    this.aspect = A / e;
    if (this.view === null) {
      this.view = {
        enabled: true,
        fullWidth: 1,
        fullHeight: 1,
        offsetX: 0,
        offsetY: 0,
        width: 1,
        height: 1,
      };
    }
    this.view.enabled = true;
    this.view.fullWidth = A;
    this.view.fullHeight = e;
    this.view.offsetX = t;
    this.view.offsetY = n;
    this.view.width = i;
    this.view.height = r;
    this.updateProjectionMatrix();
  }
  clearViewOffset() {
    if (this.view !== null) {
      this.view.enabled = false;
    }
    this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const A = this.near;
    let e = (A * Math.tan(Rt * 0.5 * this.fov)) / this.zoom;
    let t = e * 2;
    let n = this.aspect * t;
    let i = n * -0.5;
    const r = this.view;
    if (this.view !== null && this.view.enabled) {
      const A = r.fullWidth;
      const o = r.fullHeight;
      i += (r.offsetX * n) / A;
      e -= (r.offsetY * t) / o;
      n *= r.width / A;
      t *= r.height / o;
    }
    const o = this.filmOffset;
    if (o !== 0) {
      i += (A * o) / this.getFilmWidth();
    }
    this.projectionMatrix.makePerspective(
      i,
      i + n,
      e,
      e - t,
      A,
      this.far,
      this.coordinateSystem,
    );
    this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(A) {
    const e = super.toJSON(A);
    e.object.fov = this.fov;
    e.object.zoom = this.zoom;
    e.object.near = this.near;
    e.object.far = this.far;
    e.object.focus = this.focus;
    e.object.aspect = this.aspect;
    if (this.view !== null) {
      e.object.view = Object.assign({}, this.view);
    }
    e.object.filmGauge = this.filmGauge;
    e.object.filmOffset = this.filmOffset;
    return e;
  }
}
export class CubeCamera extends Object3D {
  constructor(A, e, t) {
    super();
    this.type = "CubeCamera";
    this.renderTarget = t;
    this.coordinateSystem = null;
    const n = new PerspectiveCamera(-90, 1, A, e);
    n.layers = this.layers;
    this.add(n);
    const i = new PerspectiveCamera(-90, 1, A, e);
    i.layers = this.layers;
    this.add(i);
    const r = new PerspectiveCamera(-90, 1, A, e);
    r.layers = this.layers;
    this.add(r);
    const o = new PerspectiveCamera(-90, 1, A, e);
    o.layers = this.layers;
    this.add(o);
    const s = new PerspectiveCamera(-90, 1, A, e);
    s.layers = this.layers;
    this.add(s);
    const a = new PerspectiveCamera(-90, 1, A, e);
    a.layers = this.layers;
    this.add(a);
  }
  updateCoordinateSystem() {
    const A = this.coordinateSystem;
    const e = this.children.concat();
    const t = n(e, 6);
    const i = t[0];
    const r = t[1];
    const o = t[2];
    const s = t[3];
    const a = t[4];
    const B = t[5];
    for (const A of e) {
      this.remove(A);
    }
    if (A === WebGLCoordinateSystem) {
      i.up.set(0, 1, 0);
      i.lookAt(1, 0, 0);
      r.up.set(0, 1, 0);
      r.lookAt(-1, 0, 0);
      o.up.set(0, 0, -1);
      o.lookAt(0, 1, 0);
      s.up.set(0, 0, 1);
      s.lookAt(0, -1, 0);
      a.up.set(0, 1, 0);
      a.lookAt(0, 0, 1);
      B.up.set(0, 1, 0);
      B.lookAt(0, 0, -1);
    } else {
      if (A !== WebGPUCoordinateSystem) {
        throw new Error(
          "THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " +
            A,
        );
      }
      i.up.set(0, -1, 0);
      i.lookAt(-1, 0, 0);
      r.up.set(0, -1, 0);
      r.lookAt(1, 0, 0);
      o.up.set(0, 0, 1);
      o.lookAt(0, 1, 0);
      s.up.set(0, 0, -1);
      s.lookAt(0, -1, 0);
      a.up.set(0, -1, 0);
      a.lookAt(0, 0, 1);
      B.up.set(0, -1, 0);
      B.lookAt(0, 0, -1);
    }
    for (const A of e) {
      this.add(A);
      A.updateMatrixWorld();
    }
  }
  update(A, e) {
    if (this.parent === null) {
      this.updateMatrixWorld();
    }
    const t = this.renderTarget;
    if (this.coordinateSystem !== A.coordinateSystem) {
      this.coordinateSystem = A.coordinateSystem;
      this.updateCoordinateSystem();
    }
    const i = n(this.children, 6);
    const r = i[0];
    const o = i[1];
    const s = i[2];
    const a = i[3];
    const B = i[4];
    const c = i[5];
    const g = A.getRenderTarget();
    const E = A.toneMapping;
    const Q = A.xr.enabled;
    A.toneMapping = NoToneMapping;
    A.xr.enabled = false;
    const u = t.texture.generateMipmaps;
    t.texture.generateMipmaps = false;
    A.setRenderTarget(t, 0);
    A.render(e, r);
    A.setRenderTarget(t, 1);
    A.render(e, o);
    A.setRenderTarget(t, 2);
    A.render(e, s);
    A.setRenderTarget(t, 3);
    A.render(e, a);
    A.setRenderTarget(t, 4);
    A.render(e, B);
    t.texture.generateMipmaps = u;
    A.setRenderTarget(t, 5);
    A.render(e, c);
    A.setRenderTarget(g);
    A.toneMapping = E;
    A.xr.enabled = Q;
    t.texture.needsPMREMUpdate = true;
  }
}
export class CubeTexture extends Texture {
  constructor(A, e, t, n, i, r, o, s, a, B) {
    super(
      (A = A !== undefined ? A : []),
      (e = e !== undefined ? e : CubeReflectionMapping),
      t,
      n,
      i,
      r,
      o,
      s,
      a,
      B,
    );
    this.isCubeTexture = true;
    this.flipY = false;
  }
  get images() {
    return this.image;
  }
  set images(A) {
    this.image = A;
  }
}
export class WebGLCubeRenderTarget extends WebGLRenderTarget {
  constructor(A = 1, e = {}) {
    super(A, A, e);
    this.isWebGLCubeRenderTarget = true;
    const t = {
      width: A,
      height: A,
      depth: 1,
    };
    const n = [t, t, t, t, t, t];
    if (e.encoding !== undefined) {
      $t(
        "THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace.",
      );
      e.colorSpace =
        e.encoding === sRGBEncoding ? SRGBColorSpace : NoColorSpace;
    }
    this.texture = new CubeTexture(
      n,
      e.mapping,
      e.wrapS,
      e.wrapT,
      e.magFilter,
      e.minFilter,
      e.format,
      e.type,
      e.anisotropy,
      e.colorSpace,
    );
    this.texture.isRenderTargetTexture = true;
    this.texture.generateMipmaps =
      e.generateMipmaps !== undefined && e.generateMipmaps;
    this.texture.minFilter =
      e.minFilter !== undefined ? e.minFilter : LinearFilter;
  }
  fromEquirectangularTexture(A, e) {
    this.texture.type = e.type;
    this.texture.colorSpace = e.colorSpace;
    this.texture.generateMipmaps = e.generateMipmaps;
    this.texture.minFilter = e.minFilter;
    this.texture.magFilter = e.magFilter;
    const t = {
      tEquirect: {
        value: null,
      },
    };
    const n =
      "\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\tvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n\t\t\t\t\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n\t\t\t\t}\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvWorldDirection = transformDirection( position, modelMatrix );\n\n\t\t\t\t\t#include <begin_vertex>\n\t\t\t\t\t#include <project_vertex>\n\n\t\t\t\t}\n\t\t\t";
    const i =
      "\n\n\t\t\t\tuniform sampler2D tEquirect;\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\t#include <common>\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvec3 direction = normalize( vWorldDirection );\n\n\t\t\t\t\tvec2 sampleUV = equirectUv( direction );\n\n\t\t\t\t\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\n\t\t\t\t}\n\t\t\t";
    const r = new BoxGeometry(5, 5, 5);
    const o = new ShaderMaterial({
      name: "CubemapFromEquirect",
      uniforms: vr(t),
      vertexShader: n,
      fragmentShader: i,
      side: BackSide,
      blending: NoBlending,
    });
    o.uniforms.tEquirect.value = e;
    const s = new Mesh(r, o);
    const a = e.minFilter;
    if (e.minFilter === LinearMipmapLinearFilter) {
      e.minFilter = LinearFilter;
    }
    new CubeCamera(1, 10, this).update(A, s);
    e.minFilter = a;
    s.geometry.dispose();
    s.material.dispose();
    return this;
  }
  clear(A, e, t, n) {
    const i = A.getRenderTarget();
    for (let i = 0; i < 6; i++) {
      A.setRenderTarget(this, i);
      A.clear(e, t, n);
    }
    A.setRenderTarget(i);
  }
}
const Kr = new Vector3();
const Xr = new Vector3();
const _r = new Matrix3();
export class Plane {
  constructor(A = new Vector3(1, 0, 0), e = 0) {
    this.isPlane = true;
    this.normal = A;
    this.constant = e;
  }
  set(A, e) {
    this.normal.copy(A);
    this.constant = e;
    return this;
  }
  setComponents(A, e, t, n) {
    this.normal.set(A, e, t);
    this.constant = n;
    return this;
  }
  setFromNormalAndCoplanarPoint(A, e) {
    this.normal.copy(A);
    this.constant = -e.dot(this.normal);
    return this;
  }
  setFromCoplanarPoints(A, e, t) {
    const n = Kr.subVectors(t, e).cross(Xr.subVectors(A, e)).normalize();
    this.setFromNormalAndCoplanarPoint(n, A);
    return this;
  }
  copy(A) {
    this.normal.copy(A.normal);
    this.constant = A.constant;
    return this;
  }
  normalize() {
    const A = 1 / this.normal.length();
    this.normal.multiplyScalar(A);
    this.constant *= A;
    return this;
  }
  negate() {
    this.constant *= -1;
    this.normal.negate();
    return this;
  }
  distanceToPoint(A) {
    return this.normal.dot(A) + this.constant;
  }
  distanceToSphere(A) {
    return this.distanceToPoint(A.center) - A.radius;
  }
  projectPoint(A, e) {
    return e.copy(A).addScaledVector(this.normal, -this.distanceToPoint(A));
  }
  intersectLine(A, e) {
    const t = A.delta(Kr);
    const n = this.normal.dot(t);
    if (n === 0) {
      if (this.distanceToPoint(A.start) === 0) {
        return e.copy(A.start);
      } else {
        return null;
      }
    }
    const i = -(A.start.dot(this.normal) + this.constant) / n;
    if (i < 0 || i > 1) {
      return null;
    } else {
      return e.copy(A.start).addScaledVector(t, i);
    }
  }
  intersectsLine(A) {
    const e = this.distanceToPoint(A.start);
    const t = this.distanceToPoint(A.end);
    return (e < 0 && t > 0) || (t < 0 && e > 0);
  }
  intersectsBox(A) {
    return A.intersectsPlane(this);
  }
  intersectsSphere(A) {
    return A.intersectsPlane(this);
  }
  coplanarPoint(A) {
    return A.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(A, e) {
    const t = e || _r.getNormalMatrix(A);
    const n = this.coplanarPoint(Kr).applyMatrix4(A);
    const i = this.normal.applyMatrix3(t).normalize();
    this.constant = -n.dot(i);
    return this;
  }
  translate(A) {
    this.constant -= A.dot(this.normal);
    return this;
  }
  equals(A) {
    return A.normal.equals(this.normal) && A.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const qr = new Sphere();
const $r = new Vector3();
export class Frustum {
  constructor(
    A = new Plane(),
    e = new Plane(),
    t = new Plane(),
    n = new Plane(),
    i = new Plane(),
    r = new Plane(),
  ) {
    this.planes = [A, e, t, n, i, r];
  }
  set(A, e, t, n, i, r) {
    const o = this.planes;
    o[0].copy(A);
    o[1].copy(e);
    o[2].copy(t);
    o[3].copy(n);
    o[4].copy(i);
    o[5].copy(r);
    return this;
  }
  copy(A) {
    const e = this.planes;
    for (let t = 0; t < 6; t++) {
      e[t].copy(A.planes[t]);
    }
    return this;
  }
  setFromProjectionMatrix(A, e = WebGLCoordinateSystem) {
    const t = this.planes;
    const n = A.elements;
    const i = n[0];
    const r = n[1];
    const o = n[2];
    const s = n[3];
    const a = n[4];
    const B = n[5];
    const c = n[6];
    const g = n[7];
    const E = n[8];
    const Q = n[9];
    const u = n[10];
    const l = n[11];
    const h = n[12];
    const w = n[13];
    const C = n[14];
    const I = n[15];
    t[0].setComponents(s - i, g - a, l - E, I - h).normalize();
    t[1].setComponents(s + i, g + a, l + E, I + h).normalize();
    t[2].setComponents(s + r, g + B, l + Q, I + w).normalize();
    t[3].setComponents(s - r, g - B, l - Q, I - w).normalize();
    t[4].setComponents(s - o, g - c, l - u, I - C).normalize();
    if (e === WebGLCoordinateSystem) {
      t[5].setComponents(s + o, g + c, l + u, I + C).normalize();
    } else {
      if (e !== WebGPUCoordinateSystem) {
        throw new Error(
          "THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " +
            e,
        );
      }
      t[5].setComponents(o, c, u, C).normalize();
    }
    return this;
  }
  intersectsObject(A) {
    if (A.boundingSphere !== undefined) {
      if (A.boundingSphere === null) {
        A.computeBoundingSphere();
      }
      qr.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);
    } else {
      const e = A.geometry;
      if (e.boundingSphere === null) {
        e.computeBoundingSphere();
      }
      qr.copy(e.boundingSphere).applyMatrix4(A.matrixWorld);
    }
    return this.intersectsSphere(qr);
  }
  intersectsSprite(A) {
    qr.center.set(0, 0, 0);
    qr.radius = 0.7071067811865476;
    qr.applyMatrix4(A.matrixWorld);
    return this.intersectsSphere(qr);
  }
  intersectsSphere(A) {
    const e = this.planes;
    const t = A.center;
    const n = -A.radius;
    for (let A = 0; A < 6; A++) {
      if (e[A].distanceToPoint(t) < n) {
        return false;
      }
    }
    return true;
  }
  intersectsBox(A) {
    const e = this.planes;
    for (let t = 0; t < 6; t++) {
      const n = e[t];
      $r.x = n.normal.x > 0 ? A.max.x : A.min.x;
      $r.y = n.normal.y > 0 ? A.max.y : A.min.y;
      $r.z = n.normal.z > 0 ? A.max.z : A.min.z;
      if (n.distanceToPoint($r) < 0) {
        return false;
      }
    }
    return true;
  }
  containsPoint(A) {
    const e = this.planes;
    for (let t = 0; t < 6; t++) {
      if (e[t].distanceToPoint(A) < 0) {
        return false;
      }
    }
    return true;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
function eo() {
  let A = null;
  let e = false;
  let t = null;
  let n = null;
  function i(e, r) {
    t(e, r);
    n = A.requestAnimationFrame(i);
  }
  return {
    start: function () {
      if (e !== true && t !== null) {
        n = A.requestAnimationFrame(i);
        e = true;
      }
    },
    stop: function () {
      A.cancelAnimationFrame(n);
      e = false;
    },
    setAnimationLoop: function (A) {
      t = A;
    },
    setContext: function (e) {
      A = e;
    },
  };
}
function to(A, e) {
  const t = e.isWebGL2;
  const n = new WeakMap();
  return {
    get: function (A) {
      if (A.isInterleavedBufferAttribute) {
        A = A.data;
      }
      return n.get(A);
    },
    remove: function (e) {
      if (e.isInterleavedBufferAttribute) {
        e = e.data;
      }
      const t = n.get(e);
      if (t) {
        A.deleteBuffer(t.buffer);
        n.delete(e);
      }
    },
    update: function (e, i) {
      if (e.isGLBufferAttribute) {
        const A = n.get(e);
        if (!A || A.version < e.version) {
          n.set(e, {
            buffer: e.buffer,
            type: e.type,
            bytesPerElement: e.elementSize,
            version: e.version,
          });
        }
        return;
      }
      if (e.isInterleavedBufferAttribute) {
        e = e.data;
      }
      const r = n.get(e);
      if (r === undefined) {
        n.set(
          e,
          (function (e, n) {
            const i = e.array;
            const r = e.usage;
            const o = A.createBuffer();
            let s;
            A.bindBuffer(n, o);
            A.bufferData(n, i, r);
            e.onUploadCallback();
            if (i instanceof Float32Array) {
              s = A.FLOAT;
            } else if (i instanceof Uint16Array) {
              if (e.isFloat16BufferAttribute) {
                if (!t) {
                  throw new Error(
                    "THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.",
                  );
                }
                s = A.HALF_FLOAT;
              } else {
                s = A.UNSIGNED_SHORT;
              }
            } else if (i instanceof Int16Array) {
              s = A.SHORT;
            } else if (i instanceof Uint32Array) {
              s = A.UNSIGNED_INT;
            } else if (i instanceof Int32Array) {
              s = A.INT;
            } else if (i instanceof Int8Array) {
              s = A.BYTE;
            } else if (i instanceof Uint8Array) {
              s = A.UNSIGNED_BYTE;
            } else {
              if (!(i instanceof Uint8ClampedArray)) {
                throw new Error(
                  "THREE.WebGLAttributes: Unsupported buffer data format: " + i,
                );
              }
              s = A.UNSIGNED_BYTE;
            }
            return {
              buffer: o,
              type: s,
              bytesPerElement: i.BYTES_PER_ELEMENT,
              version: e.version,
            };
          })(e, i),
        );
      } else if (r.version < e.version) {
        (function (e, n, i) {
          const r = n.array;
          const o = n.updateRange;
          A.bindBuffer(i, e);
          if (o.count === -1) {
            A.bufferSubData(i, 0, r);
          } else {
            if (t) {
              A.bufferSubData(
                i,
                o.offset * r.BYTES_PER_ELEMENT,
                r,
                o.offset,
                o.count,
              );
            } else {
              A.bufferSubData(
                i,
                o.offset * r.BYTES_PER_ELEMENT,
                r.subarray(o.offset, o.offset + o.count),
              );
            }
            o.count = -1;
          }
          n.onUploadCallback();
        })(r.buffer, e, i);
        r.version = e.version;
      }
    },
  };
}
export class PlaneGeometry extends BufferGeometry {
  constructor(A = 1, e = 1, t = 1, n = 1) {
    super();
    this.type = "PlaneGeometry";
    this.parameters = {
      width: A,
      height: e,
      widthSegments: t,
      heightSegments: n,
    };
    const i = A / 2;
    const r = e / 2;
    const o = Math.floor(t);
    const s = Math.floor(n);
    const a = o + 1;
    const B = s + 1;
    const c = A / o;
    const g = e / s;
    const E = [];
    const Q = [];
    const u = [];
    const l = [];
    for (let A = 0; A < B; A++) {
      const e = A * g - r;
      for (let t = 0; t < a; t++) {
        const n = t * c - i;
        Q.push(n, -e, 0);
        u.push(0, 0, 1);
        l.push(t / o);
        l.push(1 - A / s);
      }
    }
    for (let A = 0; A < s; A++) {
      for (let e = 0; e < o; e++) {
        const t = e + a * A;
        const n = e + a * (A + 1);
        const i = e + 1 + a * (A + 1);
        const r = e + 1 + a * A;
        E.push(t, n, r);
        E.push(n, i, r);
      }
    }
    this.setIndex(E);
    this.setAttribute("position", new Float32BufferAttribute(Q, 3));
    this.setAttribute("normal", new Float32BufferAttribute(u, 3));
    this.setAttribute("uv", new Float32BufferAttribute(l, 2));
  }
  copy(A) {
    super.copy(A);
    this.parameters = Object.assign({}, A.parameters);
    return this;
  }
  static fromJSON(A) {
    return new PlaneGeometry(
      A.width,
      A.height,
      A.widthSegments,
      A.heightSegments,
    );
  }
}
export const ShaderChunk = {
  alphamap_fragment:
    "#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif",
  alphamap_pars_fragment:
    "#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif",
  alphatest_fragment:
    "#ifdef USE_ALPHATEST\n\tif ( diffuseColor.a < alphaTest ) discard;\n#endif",
  alphatest_pars_fragment:
    "#ifdef USE_ALPHATEST\n\tuniform float alphaTest;\n#endif",
  aomap_fragment:
    "#ifdef USE_AOMAP\n\tfloat ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n\treflectedLight.indirectDiffuse *= ambientOcclusion;\n\t#if defined( USE_ENVMAP ) && defined( STANDARD )\n\t\tfloat dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );\n\t\treflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n\t#endif\n#endif",
  aomap_pars_fragment:
    "#ifdef USE_AOMAP\n\tuniform sampler2D aoMap;\n\tuniform float aoMapIntensity;\n#endif",
  begin_vertex: "vec3 transformed = vec3( position );",
  beginnormal_vertex:
    "vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n\tvec3 objectTangent = vec3( tangent.xyz );\n#endif",
  bsdfs:
    "float G_BlinnPhong_Implicit( ) {\n\treturn 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n\treturn RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\tvec3 F = F_Schlick( specularColor, 1.0, dotVH );\n\tfloat G = G_BlinnPhong_Implicit( );\n\tfloat D = D_BlinnPhong( shininess, dotNH );\n\treturn F * ( G * D );\n} // validated",
  iridescence_fragment:
    "#ifdef USE_IRIDESCENCE\n\tconst mat3 XYZ_TO_REC709 = mat3(\n\t\t 3.2404542, -0.9692660,  0.0556434,\n\t\t-1.5371385,  1.8760108, -0.2040259,\n\t\t-0.4985314,  0.0415560,  1.0572252\n\t);\n\tvec3 Fresnel0ToIor( vec3 fresnel0 ) {\n\t\tvec3 sqrtF0 = sqrt( fresnel0 );\n\t\treturn ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n\t}\n\tvec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n\t\treturn pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n\t}\n\tfloat IorToFresnel0( float transmittedIor, float incidentIor ) {\n\t\treturn pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n\t}\n\tvec3 evalSensitivity( float OPD, vec3 shift ) {\n\t\tfloat phase = 2.0 * PI * OPD * 1.0e-9;\n\t\tvec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n\t\tvec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n\t\tvec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n\t\tvec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n\t\txyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n\t\txyz /= 1.0685e-7;\n\t\tvec3 rgb = XYZ_TO_REC709 * xyz;\n\t\treturn rgb;\n\t}\n\tvec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n\t\tvec3 I;\n\t\tfloat iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n\t\tfloat sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n\t\tfloat cosTheta2Sq = 1.0 - sinTheta2Sq;\n\t\tif ( cosTheta2Sq < 0.0 ) {\n\t\t\t return vec3( 1.0 );\n\t\t}\n\t\tfloat cosTheta2 = sqrt( cosTheta2Sq );\n\t\tfloat R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n\t\tfloat R12 = F_Schlick( R0, 1.0, cosTheta1 );\n\t\tfloat R21 = R12;\n\t\tfloat T121 = 1.0 - R12;\n\t\tfloat phi12 = 0.0;\n\t\tif ( iridescenceIOR < outsideIOR ) phi12 = PI;\n\t\tfloat phi21 = PI - phi12;\n\t\tvec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );\t\tvec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n\t\tvec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n\t\tvec3 phi23 = vec3( 0.0 );\n\t\tif ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n\t\tif ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n\t\tif ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n\t\tfloat OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n\t\tvec3 phi = vec3( phi21 ) + phi23;\n\t\tvec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n\t\tvec3 r123 = sqrt( R123 );\n\t\tvec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n\t\tvec3 C0 = R12 + Rs;\n\t\tI = C0;\n\t\tvec3 Cm = Rs - T121;\n\t\tfor ( int m = 1; m <= 2; ++ m ) {\n\t\t\tCm *= r123;\n\t\t\tvec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n\t\t\tI += Cm * Sm;\n\t\t}\n\t\treturn max( I, vec3( 0.0 ) );\n\t}\n#endif",
  bumpmap_pars_fragment:
    "#ifdef USE_BUMPMAP\n\tuniform sampler2D bumpMap;\n\tuniform float bumpScale;\n\tvec2 dHdxy_fwd() {\n\t\tvec2 dSTdx = dFdx( vBumpMapUv );\n\t\tvec2 dSTdy = dFdy( vBumpMapUv );\n\t\tfloat Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n\t\tfloat dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n\t\tfloat dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n\t\treturn vec2( dBx, dBy );\n\t}\n\tvec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n\t\tvec3 vSigmaX = dFdx( surf_pos.xyz );\n\t\tvec3 vSigmaY = dFdy( surf_pos.xyz );\n\t\tvec3 vN = surf_norm;\n\t\tvec3 R1 = cross( vSigmaY, vN );\n\t\tvec3 R2 = cross( vN, vSigmaX );\n\t\tfloat fDet = dot( vSigmaX, R1 ) * faceDirection;\n\t\tvec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n\t\treturn normalize( abs( fDet ) * surf_norm - vGrad );\n\t}\n#endif",
  clipping_planes_fragment:
    "#if NUM_CLIPPING_PLANES > 0\n\tvec4 plane;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n\t\tplane = clippingPlanes[ i ];\n\t\tif ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n\t}\n\t#pragma unroll_loop_end\n\t#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n\t\tbool clipped = true;\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n\t\t\tplane = clippingPlanes[ i ];\n\t\t\tclipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t\tif ( clipped ) discard;\n\t#endif\n#endif",
  clipping_planes_pars_fragment:
    "#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n\tuniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif",
  clipping_planes_pars_vertex:
    "#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n#endif",
  clipping_planes_vertex:
    "#if NUM_CLIPPING_PLANES > 0\n\tvClipPosition = - mvPosition.xyz;\n#endif",
  color_fragment:
    "#if defined( USE_COLOR_ALPHA )\n\tdiffuseColor *= vColor;\n#elif defined( USE_COLOR )\n\tdiffuseColor.rgb *= vColor;\n#endif",
  color_pars_fragment:
    "#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR )\n\tvarying vec3 vColor;\n#endif",
  color_pars_vertex:
    "#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n\tvarying vec3 vColor;\n#endif",
  color_vertex:
    "#if defined( USE_COLOR_ALPHA )\n\tvColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n\tvColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n\tvColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n\tvColor.xyz *= instanceColor.xyz;\n#endif",
  common:
    "#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n\tconst highp float a = 12.9898, b = 78.233, c = 43758.5453;\n\thighp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n\treturn fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n\tfloat precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n\tfloat precisionSafeLength( vec3 v ) {\n\t\tfloat maxComponent = max3( abs( v ) );\n\t\treturn length( v / maxComponent ) * maxComponent;\n\t}\n#endif\nstruct IncidentLight {\n\tvec3 color;\n\tvec3 direction;\n\tbool visible;\n};\nstruct ReflectedLight {\n\tvec3 directDiffuse;\n\tvec3 directSpecular;\n\tvec3 indirectDiffuse;\n\tvec3 indirectSpecular;\n};\nstruct GeometricContext {\n\tvec3 position;\n\tvec3 normal;\n\tvec3 viewDir;\n#ifdef USE_CLEARCOAT\n\tvec3 clearcoatNormal;\n#endif\n};\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nmat3 transposeMat3( const in mat3 m ) {\n\tmat3 tmp;\n\ttmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n\ttmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n\ttmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n\treturn tmp;\n}\nfloat luminance( const in vec3 rgb ) {\n\tconst vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );\n\treturn dot( weights, rgb );\n}\nbool isPerspectiveMatrix( mat4 m ) {\n\treturn m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n\tfloat u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n\tfloat v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n\treturn vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n\treturn RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n\tfloat fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n\treturn f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n\tfloat fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n\treturn f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated",
  cube_uv_reflection_fragment:
    "#ifdef ENVMAP_TYPE_CUBE_UV\n\t#define cubeUV_minMipLevel 4.0\n\t#define cubeUV_minTileSize 16.0\n\tfloat getFace( vec3 direction ) {\n\t\tvec3 absDirection = abs( direction );\n\t\tfloat face = - 1.0;\n\t\tif ( absDirection.x > absDirection.z ) {\n\t\t\tif ( absDirection.x > absDirection.y )\n\t\t\t\tface = direction.x > 0.0 ? 0.0 : 3.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t} else {\n\t\t\tif ( absDirection.z > absDirection.y )\n\t\t\t\tface = direction.z > 0.0 ? 2.0 : 5.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t}\n\t\treturn face;\n\t}\n\tvec2 getUV( vec3 direction, float face ) {\n\t\tvec2 uv;\n\t\tif ( face == 0.0 ) {\n\t\t\tuv = vec2( direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 1.0 ) {\n\t\t\tuv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n\t\t} else if ( face == 2.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.y ) / abs( direction.z );\n\t\t} else if ( face == 3.0 ) {\n\t\t\tuv = vec2( - direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 4.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.z ) / abs( direction.y );\n\t\t} else {\n\t\t\tuv = vec2( direction.x, direction.y ) / abs( direction.z );\n\t\t}\n\t\treturn 0.5 * ( uv + 1.0 );\n\t}\n\tvec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n\t\tfloat face = getFace( direction );\n\t\tfloat filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n\t\tmipInt = max( mipInt, cubeUV_minMipLevel );\n\t\tfloat faceSize = exp2( mipInt );\n\t\thighp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;\n\t\tif ( face > 2.0 ) {\n\t\t\tuv.y += faceSize;\n\t\t\tface -= 3.0;\n\t\t}\n\t\tuv.x += face * faceSize;\n\t\tuv.x += filterInt * 3.0 * cubeUV_minTileSize;\n\t\tuv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );\n\t\tuv.x *= CUBEUV_TEXEL_WIDTH;\n\t\tuv.y *= CUBEUV_TEXEL_HEIGHT;\n\t\t#ifdef texture2DGradEXT\n\t\t\treturn texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;\n\t\t#else\n\t\t\treturn texture2D( envMap, uv ).rgb;\n\t\t#endif\n\t}\n\t#define cubeUV_r0 1.0\n\t#define cubeUV_v0 0.339\n\t#define cubeUV_m0 - 2.0\n\t#define cubeUV_r1 0.8\n\t#define cubeUV_v1 0.276\n\t#define cubeUV_m1 - 1.0\n\t#define cubeUV_r4 0.4\n\t#define cubeUV_v4 0.046\n\t#define cubeUV_m4 2.0\n\t#define cubeUV_r5 0.305\n\t#define cubeUV_v5 0.016\n\t#define cubeUV_m5 3.0\n\t#define cubeUV_r6 0.21\n\t#define cubeUV_v6 0.0038\n\t#define cubeUV_m6 4.0\n\tfloat roughnessToMip( float roughness ) {\n\t\tfloat mip = 0.0;\n\t\tif ( roughness >= cubeUV_r1 ) {\n\t\t\tmip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;\n\t\t} else if ( roughness >= cubeUV_r4 ) {\n\t\t\tmip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;\n\t\t} else if ( roughness >= cubeUV_r5 ) {\n\t\t\tmip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;\n\t\t} else if ( roughness >= cubeUV_r6 ) {\n\t\t\tmip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;\n\t\t} else {\n\t\t\tmip = - 2.0 * log2( 1.16 * roughness );\t\t}\n\t\treturn mip;\n\t}\n\tvec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n\t\tfloat mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );\n\t\tfloat mipF = fract( mip );\n\t\tfloat mipInt = floor( mip );\n\t\tvec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n\t\tif ( mipF == 0.0 ) {\n\t\t\treturn vec4( color0, 1.0 );\n\t\t} else {\n\t\t\tvec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n\t\t\treturn vec4( mix( color0, color1, mipF ), 1.0 );\n\t\t}\n\t}\n#endif",
  defaultnormal_vertex:
    "vec3 transformedNormal = objectNormal;\n#ifdef USE_INSTANCING\n\tmat3 m = mat3( instanceMatrix );\n\ttransformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );\n\ttransformedNormal = m * transformedNormal;\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n\ttransformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n\tvec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n\t#ifdef FLIP_SIDED\n\t\ttransformedTangent = - transformedTangent;\n\t#endif\n#endif",
  displacementmap_pars_vertex:
    "#ifdef USE_DISPLACEMENTMAP\n\tuniform sampler2D displacementMap;\n\tuniform float displacementScale;\n\tuniform float displacementBias;\n#endif",
  displacementmap_vertex:
    "#ifdef USE_DISPLACEMENTMAP\n\ttransformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif",
  emissivemap_fragment:
    "#ifdef USE_EMISSIVEMAP\n\tvec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n\ttotalEmissiveRadiance *= emissiveColor.rgb;\n#endif",
  emissivemap_pars_fragment:
    "#ifdef USE_EMISSIVEMAP\n\tuniform sampler2D emissiveMap;\n#endif",
  encodings_fragment: "gl_FragColor = linearToOutputTexel( gl_FragColor );",
  encodings_pars_fragment:
    "vec4 LinearToLinear( in vec4 value ) {\n\treturn value;\n}\nvec4 LinearTosRGB( in vec4 value ) {\n\treturn vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}",
  envmap_fragment:
    "#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvec3 cameraToFrag;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToFrag = normalize( vWorldPosition - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvec3 reflectVec = reflect( cameraToFrag, worldNormal );\n\t\t#else\n\t\t\tvec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n\t\t#endif\n\t#else\n\t\tvec3 reflectVec = vReflect;\n\t#endif\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n\t#else\n\t\tvec4 envColor = vec4( 0.0 );\n\t#endif\n\t#ifdef ENVMAP_BLENDING_MULTIPLY\n\t\toutgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_MIX )\n\t\toutgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_ADD )\n\t\toutgoingLight += envColor.xyz * specularStrength * reflectivity;\n\t#endif\n#endif",
  envmap_common_pars_fragment:
    "#ifdef USE_ENVMAP\n\tuniform float envMapIntensity;\n\tuniform float flipEnvMap;\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tuniform samplerCube envMap;\n\t#else\n\t\tuniform sampler2D envMap;\n\t#endif\n\t\n#endif",
  envmap_pars_fragment:
    "#ifdef USE_ENVMAP\n\tuniform float reflectivity;\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\tvarying vec3 vWorldPosition;\n\t\tuniform float refractionRatio;\n\t#else\n\t\tvarying vec3 vReflect;\n\t#endif\n#endif",
  envmap_pars_vertex:
    "#ifdef USE_ENVMAP\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\t\n\t\tvarying vec3 vWorldPosition;\n\t#else\n\t\tvarying vec3 vReflect;\n\t\tuniform float refractionRatio;\n\t#endif\n#endif",
  envmap_physical_pars_fragment:
    "#ifdef USE_ENVMAP\n\tvec3 getIBLIrradiance( const in vec3 normal ) {\n\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );\n\t\t\treturn PI * envMapColor.rgb * envMapIntensity;\n\t\t#else\n\t\t\treturn vec3( 0.0 );\n\t\t#endif\n\t}\n\tvec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\tvec3 reflectVec = reflect( - viewDir, normal );\n\t\t\treflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n\t\t\treflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );\n\t\t\treturn envMapColor.rgb * envMapIntensity;\n\t\t#else\n\t\t\treturn vec3( 0.0 );\n\t\t#endif\n\t}\n\t#ifdef USE_ANISOTROPY\n\t\tvec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n\t\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\t\tvec3 bentNormal = cross( bitangent, viewDir );\n\t\t\t\tbentNormal = normalize( cross( bentNormal, bitangent ) );\n\t\t\t\tbentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n\t\t\t\treturn getIBLRadiance( viewDir, bentNormal, roughness );\n\t\t\t#else\n\t\t\t\treturn vec3( 0.0 );\n\t\t\t#endif\n\t\t}\n\t#endif\n#endif",
  envmap_vertex:
    "#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvWorldPosition = worldPosition.xyz;\n\t#else\n\t\tvec3 cameraToVertex;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvReflect = reflect( cameraToVertex, worldNormal );\n\t\t#else\n\t\t\tvReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n\t\t#endif\n\t#endif\n#endif",
  fog_vertex: "#ifdef USE_FOG\n\tvFogDepth = - mvPosition.z;\n#endif",
  fog_pars_vertex: "#ifdef USE_FOG\n\tvarying float vFogDepth;\n#endif",
  fog_fragment:
    "#ifdef USE_FOG\n\t#ifdef FOG_EXP2\n\t\tfloat fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n\t#else\n\t\tfloat fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n\t#endif\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif",
  fog_pars_fragment:
    "#ifdef USE_FOG\n\tuniform vec3 fogColor;\n\tvarying float vFogDepth;\n\t#ifdef FOG_EXP2\n\t\tuniform float fogDensity;\n\t#else\n\t\tuniform float fogNear;\n\t\tuniform float fogFar;\n\t#endif\n#endif",
  gradientmap_pars_fragment:
    "#ifdef USE_GRADIENTMAP\n\tuniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n\tfloat dotNL = dot( normal, lightDirection );\n\tvec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n\t#ifdef USE_GRADIENTMAP\n\t\treturn vec3( texture2D( gradientMap, coord ).r );\n\t#else\n\t\tvec2 fw = fwidth( coord ) * 0.5;\n\t\treturn mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n\t#endif\n}",
  lightmap_fragment:
    "#ifdef USE_LIGHTMAP\n\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\tvec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n\treflectedLight.indirectDiffuse += lightMapIrradiance;\n#endif",
  lightmap_pars_fragment:
    "#ifdef USE_LIGHTMAP\n\tuniform sampler2D lightMap;\n\tuniform float lightMapIntensity;\n#endif",
  lights_lambert_fragment:
    "LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;",
  lights_lambert_pars_fragment:
    "varying vec3 vViewPosition;\nstruct LambertMaterial {\n\tvec3 diffuseColor;\n\tfloat specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometry.normal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Lambert\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Lambert",
  lights_pars_begin:
    "uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\nuniform vec3 lightProbe[ 9 ];\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n\tfloat x = normal.x, y = normal.y, z = normal.z;\n\tvec3 result = shCoefficients[ 0 ] * 0.886227;\n\tresult += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n\tresult += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n\tresult += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n\tresult += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n\tresult += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n\tresult += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n\tresult += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n\tresult += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n\treturn result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {\n\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\tvec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n\treturn irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n\tvec3 irradiance = ambientLightColor;\n\treturn irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n\t#if defined ( LEGACY_LIGHTS )\n\t\tif ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {\n\t\t\treturn pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );\n\t\t}\n\t\treturn 1.0;\n\t#else\n\t\tfloat distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n\t\tif ( cutoffDistance > 0.0 ) {\n\t\t\tdistanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n\t\t}\n\t\treturn distanceFalloff;\n\t#endif\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n\treturn smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_DIR_LIGHTS > 0\n\tstruct DirectionalLight {\n\t\tvec3 direction;\n\t\tvec3 color;\n\t};\n\tuniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n\tvoid getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {\n\t\tlight.color = directionalLight.color;\n\t\tlight.direction = directionalLight.direction;\n\t\tlight.visible = true;\n\t}\n#endif\n#if NUM_POINT_LIGHTS > 0\n\tstruct PointLight {\n\t\tvec3 position;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t};\n\tuniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n\tvoid getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {\n\t\tvec3 lVector = pointLight.position - geometry.position;\n\t\tlight.direction = normalize( lVector );\n\t\tfloat lightDistance = length( lVector );\n\t\tlight.color = pointLight.color;\n\t\tlight.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n\t\tlight.visible = ( light.color != vec3( 0.0 ) );\n\t}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n\tstruct SpotLight {\n\t\tvec3 position;\n\t\tvec3 direction;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t\tfloat coneCos;\n\t\tfloat penumbraCos;\n\t};\n\tuniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n\tvoid getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {\n\t\tvec3 lVector = spotLight.position - geometry.position;\n\t\tlight.direction = normalize( lVector );\n\t\tfloat angleCos = dot( light.direction, spotLight.direction );\n\t\tfloat spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n\t\tif ( spotAttenuation > 0.0 ) {\n\t\t\tfloat lightDistance = length( lVector );\n\t\t\tlight.color = spotLight.color * spotAttenuation;\n\t\t\tlight.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n\t\t\tlight.visible = ( light.color != vec3( 0.0 ) );\n\t\t} else {\n\t\t\tlight.color = vec3( 0.0 );\n\t\t\tlight.visible = false;\n\t\t}\n\t}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n\tstruct RectAreaLight {\n\t\tvec3 color;\n\t\tvec3 position;\n\t\tvec3 halfWidth;\n\t\tvec3 halfHeight;\n\t};\n\tuniform sampler2D ltc_1;\tuniform sampler2D ltc_2;\n\tuniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n\tstruct HemisphereLight {\n\t\tvec3 direction;\n\t\tvec3 skyColor;\n\t\tvec3 groundColor;\n\t};\n\tuniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n\tvec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n\t\tfloat dotNL = dot( normal, hemiLight.direction );\n\t\tfloat hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n\t\tvec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n\t\treturn irradiance;\n\t}\n#endif",
  lights_toon_fragment:
    "ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;",
  lights_toon_pars_fragment:
    "varying vec3 vViewPosition;\nstruct ToonMaterial {\n\tvec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\tvec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Toon\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Toon",
  lights_phong_fragment:
    "BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;",
  lights_phong_pars_fragment:
    "varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n\tvec3 diffuseColor;\n\tvec3 specularColor;\n\tfloat specularShininess;\n\tfloat specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometry.normal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n\treflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_BlinnPhong\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_BlinnPhong",
  lights_physical_fragment:
    "PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef IOR\n\tmaterial.ior = ior;\n\t#ifdef USE_SPECULAR\n\t\tfloat specularIntensityFactor = specularIntensity;\n\t\tvec3 specularColorFactor = specularColor;\n\t\t#ifdef USE_SPECULAR_COLORMAP\n\t\t\tspecularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n\t\t#endif\n\t\t#ifdef USE_SPECULAR_INTENSITYMAP\n\t\t\tspecularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n\t\t#endif\n\t\tmaterial.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n\t#else\n\t\tfloat specularIntensityFactor = 1.0;\n\t\tvec3 specularColorFactor = vec3( 1.0 );\n\t\tmaterial.specularF90 = 1.0;\n\t#endif\n\tmaterial.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );\n#else\n\tmaterial.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );\n\tmaterial.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n\tmaterial.clearcoat = clearcoat;\n\tmaterial.clearcoatRoughness = clearcoatRoughness;\n\tmaterial.clearcoatF0 = vec3( 0.04 );\n\tmaterial.clearcoatF90 = 1.0;\n\t#ifdef USE_CLEARCOATMAP\n\t\tmaterial.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n\t#endif\n\t#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\t\tmaterial.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n\t#endif\n\tmaterial.clearcoat = saturate( material.clearcoat );\tmaterial.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n\tmaterial.clearcoatRoughness += geometryRoughness;\n\tmaterial.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_IRIDESCENCE\n\tmaterial.iridescence = iridescence;\n\tmaterial.iridescenceIOR = iridescenceIOR;\n\t#ifdef USE_IRIDESCENCEMAP\n\t\tmaterial.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n\t#endif\n\t#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\t\tmaterial.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n\t#else\n\t\tmaterial.iridescenceThickness = iridescenceThicknessMaximum;\n\t#endif\n#endif\n#ifdef USE_SHEEN\n\tmaterial.sheenColor = sheenColor;\n\t#ifdef USE_SHEEN_COLORMAP\n\t\tmaterial.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n\t#endif\n\tmaterial.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );\n\t#ifdef USE_SHEEN_ROUGHNESSMAP\n\t\tmaterial.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n\t#endif\n#endif\n#ifdef USE_ANISOTROPY\n\t#ifdef USE_ANISOTROPYMAP\n\t\tmat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n\t\tvec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n\t\tvec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n\t#else\n\t\tvec2 anisotropyV = anisotropyVector;\n\t#endif\n\tmaterial.anisotropy = length( anisotropyV );\n\tanisotropyV /= material.anisotropy;\n\tmaterial.anisotropy = saturate( material.anisotropy );\n\tmaterial.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n\tmaterial.anisotropyT = tbn[ 0 ] * anisotropyV.x - tbn[ 1 ] * anisotropyV.y;\n\tmaterial.anisotropyB = tbn[ 1 ] * anisotropyV.x + tbn[ 0 ] * anisotropyV.y;\n#endif",
  lights_physical_pars_fragment:
    "struct PhysicalMaterial {\n\tvec3 diffuseColor;\n\tfloat roughness;\n\tvec3 specularColor;\n\tfloat specularF90;\n\t#ifdef USE_CLEARCOAT\n\t\tfloat clearcoat;\n\t\tfloat clearcoatRoughness;\n\t\tvec3 clearcoatF0;\n\t\tfloat clearcoatF90;\n\t#endif\n\t#ifdef USE_IRIDESCENCE\n\t\tfloat iridescence;\n\t\tfloat iridescenceIOR;\n\t\tfloat iridescenceThickness;\n\t\tvec3 iridescenceFresnel;\n\t\tvec3 iridescenceF0;\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tvec3 sheenColor;\n\t\tfloat sheenRoughness;\n\t#endif\n\t#ifdef IOR\n\t\tfloat ior;\n\t#endif\n\t#ifdef USE_TRANSMISSION\n\t\tfloat transmission;\n\t\tfloat transmissionAlpha;\n\t\tfloat thickness;\n\t\tfloat attenuationDistance;\n\t\tvec3 attenuationColor;\n\t#endif\n\t#ifdef USE_ANISOTROPY\n\t\tfloat anisotropy;\n\t\tfloat alphaT;\n\t\tvec3 anisotropyT;\n\t\tvec3 anisotropyB;\n\t#endif\n};\nvec3 clearcoatSpecular = vec3( 0.0 );\nvec3 sheenSpecular = vec3( 0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n\tfloat a2 = pow2( alpha );\n\tfloat gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n\tfloat gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n\treturn 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n\tfloat a2 = pow2( alpha );\n\tfloat denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n\treturn RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n\tfloat V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n\t\tfloat gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n\t\tfloat gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n\t\tfloat v = 0.5 / ( gv + gl );\n\t\treturn saturate(v);\n\t}\n\tfloat D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n\t\tfloat a2 = alphaT * alphaB;\n\t\thighp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n\t\thighp float v2 = dot( v, v );\n\t\tfloat w2 = a2 / v2;\n\t\treturn RECIPROCAL_PI * a2 * pow2 ( w2 );\n\t}\n#endif\n#ifdef USE_CLEARCOAT\n\tvec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n\t\tvec3 f0 = material.clearcoatF0;\n\t\tfloat f90 = material.clearcoatF90;\n\t\tfloat roughness = material.clearcoatRoughness;\n\t\tfloat alpha = pow2( roughness );\n\t\tvec3 halfDir = normalize( lightDir + viewDir );\n\t\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\t\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\t\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\t\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\t\tvec3 F = F_Schlick( f0, f90, dotVH );\n\t\tfloat V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\t\tfloat D = D_GGX( alpha, dotNH );\n\t\treturn F * ( V * D );\n\t}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n\tvec3 f0 = material.specularColor;\n\tfloat f90 = material.specularF90;\n\tfloat roughness = material.roughness;\n\tfloat alpha = pow2( roughness );\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\tvec3 F = F_Schlick( f0, f90, dotVH );\n\t#ifdef USE_IRIDESCENCE\n\t\tF = mix( F, material.iridescenceFresnel, material.iridescence );\n\t#endif\n\t#ifdef USE_ANISOTROPY\n\t\tfloat dotTL = dot( material.anisotropyT, lightDir );\n\t\tfloat dotTV = dot( material.anisotropyT, viewDir );\n\t\tfloat dotTH = dot( material.anisotropyT, halfDir );\n\t\tfloat dotBL = dot( material.anisotropyB, lightDir );\n\t\tfloat dotBV = dot( material.anisotropyB, viewDir );\n\t\tfloat dotBH = dot( material.anisotropyB, halfDir );\n\t\tfloat V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n\t\tfloat D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );\n\t#else\n\t\tfloat V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\t\tfloat D = D_GGX( alpha, dotNH );\n\t#endif\n\treturn F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n\tconst float LUT_SIZE = 64.0;\n\tconst float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n\tconst float LUT_BIAS = 0.5 / LUT_SIZE;\n\tfloat dotNV = saturate( dot( N, V ) );\n\tvec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n\tuv = uv * LUT_SCALE + LUT_BIAS;\n\treturn uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n\tfloat l = length( f );\n\treturn max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n\tfloat x = dot( v1, v2 );\n\tfloat y = abs( x );\n\tfloat a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n\tfloat b = 3.4175940 + ( 4.1616724 + y ) * y;\n\tfloat v = a / b;\n\tfloat theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n\treturn cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n\tvec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n\tvec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n\tvec3 lightNormal = cross( v1, v2 );\n\tif( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n\tvec3 T1, T2;\n\tT1 = normalize( V - N * dot( V, N ) );\n\tT2 = - cross( N, T1 );\n\tmat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n\tvec3 coords[ 4 ];\n\tcoords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n\tcoords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n\tcoords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n\tcoords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n\tcoords[ 0 ] = normalize( coords[ 0 ] );\n\tcoords[ 1 ] = normalize( coords[ 1 ] );\n\tcoords[ 2 ] = normalize( coords[ 2 ] );\n\tcoords[ 3 ] = normalize( coords[ 3 ] );\n\tvec3 vectorFormFactor = vec3( 0.0 );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n\tfloat result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n\treturn vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n\tfloat alpha = pow2( roughness );\n\tfloat invAlpha = 1.0 / alpha;\n\tfloat cos2h = dotNH * dotNH;\n\tfloat sin2h = max( 1.0 - cos2h, 0.0078125 );\n\treturn ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n\treturn saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat D = D_Charlie( sheenRoughness, dotNH );\n\tfloat V = V_Neubelt( dotNV, dotNL );\n\treturn sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat r2 = roughness * roughness;\n\tfloat a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;\n\tfloat b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;\n\tfloat DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );\n\treturn saturate( DG * RECIPROCAL_PI );\n}\nvec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tconst vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n\tconst vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n\tvec4 r = roughness * c0 + c1;\n\tfloat a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n\tvec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;\n\treturn fab;\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n\tvec2 fab = DFGApprox( normal, viewDir, roughness );\n\treturn specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n\tvec2 fab = DFGApprox( normal, viewDir, roughness );\n\t#ifdef USE_IRIDESCENCE\n\t\tvec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n\t#else\n\t\tvec3 Fr = specularColor;\n\t#endif\n\tvec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n\tfloat Ess = fab.x + fab.y;\n\tfloat Ems = 1.0 - Ess;\n\tvec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;\tvec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n\tsingleScatter += FssEss;\n\tmultiScatter += Fms * Ems;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n\tvoid RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\t\tvec3 normal = geometry.normal;\n\t\tvec3 viewDir = geometry.viewDir;\n\t\tvec3 position = geometry.position;\n\t\tvec3 lightPos = rectAreaLight.position;\n\t\tvec3 halfWidth = rectAreaLight.halfWidth;\n\t\tvec3 halfHeight = rectAreaLight.halfHeight;\n\t\tvec3 lightColor = rectAreaLight.color;\n\t\tfloat roughness = material.roughness;\n\t\tvec3 rectCoords[ 4 ];\n\t\trectCoords[ 0 ] = lightPos + halfWidth - halfHeight;\t\trectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n\t\trectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n\t\trectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n\t\tvec2 uv = LTC_Uv( normal, viewDir, roughness );\n\t\tvec4 t1 = texture2D( ltc_1, uv );\n\t\tvec4 t2 = texture2D( ltc_2, uv );\n\t\tmat3 mInv = mat3(\n\t\t\tvec3( t1.x, 0, t1.y ),\n\t\t\tvec3(    0, 1,    0 ),\n\t\t\tvec3( t1.z, 0, t1.w )\n\t\t);\n\t\tvec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n\t\treflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n\t\treflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n\t}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometry.normal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\t#ifdef USE_CLEARCOAT\n\t\tfloat dotNLcc = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );\n\t\tvec3 ccIrradiance = dotNLcc * directLight.color;\n\t\tclearcoatSpecular += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometry.viewDir, geometry.clearcoatNormal, material );\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tsheenSpecular += irradiance * BRDF_Sheen( directLight.direction, geometry.viewDir, geometry.normal, material.sheenColor, material.sheenRoughness );\n\t#endif\n\treflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.normal, material );\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n\t#ifdef USE_CLEARCOAT\n\t\tclearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometry.clearcoatNormal, geometry.viewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tsheenSpecular += irradiance * material.sheenColor * IBLSheenBRDF( geometry.normal, geometry.viewDir, material.sheenRoughness );\n\t#endif\n\tvec3 singleScattering = vec3( 0.0 );\n\tvec3 multiScattering = vec3( 0.0 );\n\tvec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n\t#ifdef USE_IRIDESCENCE\n\t\tcomputeMultiscatteringIridescence( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );\n\t#else\n\t\tcomputeMultiscattering( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );\n\t#endif\n\tvec3 totalScattering = singleScattering + multiScattering;\n\tvec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );\n\treflectedLight.indirectSpecular += radiance * singleScattering;\n\treflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n\treflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct\t\t\t\tRE_Direct_Physical\n#define RE_Direct_RectArea\t\tRE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular\t\tRE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n\treturn saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}",
  lights_fragment_begin:
    "\nGeometricContext geometry;\ngeometry.position = - vViewPosition;\ngeometry.normal = normal;\ngeometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\n#ifdef USE_CLEARCOAT\n\tgeometry.clearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n\tfloat dotNVi = saturate( dot( normal, geometry.viewDir ) );\n\tif ( material.iridescenceThickness == 0.0 ) {\n\t\tmaterial.iridescence = 0.0;\n\t} else {\n\t\tmaterial.iridescence = saturate( material.iridescence );\n\t}\n\tif ( material.iridescence > 0.0 ) {\n\t\tmaterial.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n\t\tmaterial.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );\n\t}\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n\tPointLight pointLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n\t\tpointLight = pointLights[ i ];\n\t\tgetPointLightInfo( pointLight, geometry, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n\t\tpointLightShadow = pointLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometry, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n\tSpotLight spotLight;\n\tvec4 spotColor;\n\tvec3 spotLightCoord;\n\tbool inSpotLightMap;\n\t#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n\t\tspotLight = spotLights[ i ];\n\t\tgetSpotLightInfo( spotLight, geometry, directLight );\n\t\t#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n\t\t#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n\t\t#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\t#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n\t\t#else\n\t\t#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n\t\t#endif\n\t\t#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n\t\t\tspotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n\t\t\tinSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n\t\t\tspotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n\t\t\tdirectLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n\t\t#endif\n\t\t#undef SPOT_LIGHT_MAP_INDEX\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\tspotLightShadow = spotLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometry, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n\tDirectionalLight directionalLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n\t\tdirectionalLight = directionalLights[ i ];\n\t\tgetDirectionalLightInfo( directionalLight, geometry, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n\t\tdirectionalLightShadow = directionalLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometry, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n\tRectAreaLight rectAreaLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n\t\trectAreaLight = rectAreaLights[ i ];\n\t\tRE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n\tvec3 iblIrradiance = vec3( 0.0 );\n\tvec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n\tirradiance += getLightProbeIrradiance( lightProbe, geometry.normal );\n\t#if ( NUM_HEMI_LIGHTS > 0 )\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n\t\t\tirradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if defined( RE_IndirectSpecular )\n\tvec3 radiance = vec3( 0.0 );\n\tvec3 clearcoatRadiance = vec3( 0.0 );\n#endif",
  lights_fragment_maps:
    "#if defined( RE_IndirectDiffuse )\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\t\tvec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n\t\tirradiance += lightMapIrradiance;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n\t\tiblIrradiance += getIBLIrradiance( geometry.normal );\n\t#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n\t#ifdef USE_ANISOTROPY\n\t\tradiance += getIBLAnisotropyRadiance( geometry.viewDir, geometry.normal, material.roughness, material.anisotropyB, material.anisotropy );\n\t#else\n\t\tradiance += getIBLRadiance( geometry.viewDir, geometry.normal, material.roughness );\n\t#endif\n\t#ifdef USE_CLEARCOAT\n\t\tclearcoatRadiance += getIBLRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness );\n\t#endif\n#endif",
  lights_fragment_end:
    "#if defined( RE_IndirectDiffuse )\n\tRE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n\tRE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );\n#endif",
  logdepthbuf_fragment:
    "#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tgl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif",
  logdepthbuf_pars_fragment:
    "#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tuniform float logDepthBufFC;\n\tvarying float vFragDepth;\n\tvarying float vIsPerspective;\n#endif",
  logdepthbuf_pars_vertex:
    "#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvarying float vFragDepth;\n\t\tvarying float vIsPerspective;\n\t#else\n\t\tuniform float logDepthBufFC;\n\t#endif\n#endif",
  logdepthbuf_vertex:
    "#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvFragDepth = 1.0 + gl_Position.w;\n\t\tvIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n\t#else\n\t\tif ( isPerspectiveMatrix( projectionMatrix ) ) {\n\t\t\tgl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;\n\t\t\tgl_Position.z *= gl_Position.w;\n\t\t}\n\t#endif\n#endif",
  map_fragment:
    "#ifdef USE_MAP\n\tdiffuseColor *= texture2D( map, vMapUv );\n#endif",
  map_pars_fragment: "#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif",
  map_particle_fragment:
    "#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\t#if defined( USE_POINTS_UV )\n\t\tvec2 uv = vUv;\n\t#else\n\t\tvec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n\t#endif\n#endif\n#ifdef USE_MAP\n\tdiffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif",
  map_particle_pars_fragment:
    "#if defined( USE_POINTS_UV )\n\tvarying vec2 vUv;\n#else\n\t#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\t\tuniform mat3 uvTransform;\n\t#endif\n#endif\n#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif",
  metalnessmap_fragment:
    "float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n\tvec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n\tmetalnessFactor *= texelMetalness.b;\n#endif",
  metalnessmap_pars_fragment:
    "#ifdef USE_METALNESSMAP\n\tuniform sampler2D metalnessMap;\n#endif",
  morphcolor_vertex:
    "#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )\n\tvColor *= morphTargetBaseInfluence;\n\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t#if defined( USE_COLOR_ALPHA )\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n\t\t#elif defined( USE_COLOR )\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n\t\t#endif\n\t}\n#endif",
  morphnormal_vertex:
    "#ifdef USE_MORPHNORMALS\n\tobjectNormal *= morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n\t\t}\n\t#else\n\t\tobjectNormal += morphNormal0 * morphTargetInfluences[ 0 ];\n\t\tobjectNormal += morphNormal1 * morphTargetInfluences[ 1 ];\n\t\tobjectNormal += morphNormal2 * morphTargetInfluences[ 2 ];\n\t\tobjectNormal += morphNormal3 * morphTargetInfluences[ 3 ];\n\t#endif\n#endif",
  morphtarget_pars_vertex:
    "#ifdef USE_MORPHTARGETS\n\tuniform float morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tuniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n\t\tuniform sampler2DArray morphTargetsTexture;\n\t\tuniform ivec2 morphTargetsTextureSize;\n\t\tvec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n\t\t\tint texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n\t\t\tint y = texelIndex / morphTargetsTextureSize.x;\n\t\t\tint x = texelIndex - y * morphTargetsTextureSize.x;\n\t\t\tivec3 morphUV = ivec3( x, y, morphTargetIndex );\n\t\t\treturn texelFetch( morphTargetsTexture, morphUV, 0 );\n\t\t}\n\t#else\n\t\t#ifndef USE_MORPHNORMALS\n\t\t\tuniform float morphTargetInfluences[ 8 ];\n\t\t#else\n\t\t\tuniform float morphTargetInfluences[ 4 ];\n\t\t#endif\n\t#endif\n#endif",
  morphtarget_vertex:
    "#ifdef USE_MORPHTARGETS\n\ttransformed *= morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n\t\t}\n\t#else\n\t\ttransformed += morphTarget0 * morphTargetInfluences[ 0 ];\n\t\ttransformed += morphTarget1 * morphTargetInfluences[ 1 ];\n\t\ttransformed += morphTarget2 * morphTargetInfluences[ 2 ];\n\t\ttransformed += morphTarget3 * morphTargetInfluences[ 3 ];\n\t\t#ifndef USE_MORPHNORMALS\n\t\t\ttransformed += morphTarget4 * morphTargetInfluences[ 4 ];\n\t\t\ttransformed += morphTarget5 * morphTargetInfluences[ 5 ];\n\t\t\ttransformed += morphTarget6 * morphTargetInfluences[ 6 ];\n\t\t\ttransformed += morphTarget7 * morphTargetInfluences[ 7 ];\n\t\t#endif\n\t#endif\n#endif",
  normal_fragment_begin:
    "float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n\tvec3 fdx = dFdx( vViewPosition );\n\tvec3 fdy = dFdy( vViewPosition );\n\tvec3 normal = normalize( cross( fdx, fdy ) );\n#else\n\tvec3 normal = normalize( vNormal );\n\t#ifdef DOUBLE_SIDED\n\t\tnormal *= faceDirection;\n\t#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n\t#ifdef USE_TANGENT\n\t\tmat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\t#else\n\t\tmat3 tbn = getTangentFrame( - vViewPosition, normal, vNormalMapUv );\n\t#endif\n\t#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\t\ttbn[0] *= faceDirection;\n\t\ttbn[1] *= faceDirection;\n\t#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\t#ifdef USE_TANGENT\n\t\tmat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\t#else\n\t\tmat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n\t#endif\n\t#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\t\ttbn2[0] *= faceDirection;\n\t\ttbn2[1] *= faceDirection;\n\t#endif\n#endif\nvec3 geometryNormal = normal;",
  normal_fragment_maps:
    "#ifdef USE_NORMALMAP_OBJECTSPACE\n\tnormal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n\t#ifdef FLIP_SIDED\n\t\tnormal = - normal;\n\t#endif\n\t#ifdef DOUBLE_SIDED\n\t\tnormal = normal * faceDirection;\n\t#endif\n\tnormal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n\tvec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n\tmapN.xy *= normalScale;\n\tnormal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n\tnormal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif",
  normal_pars_fragment:
    "#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif",
  normal_pars_vertex:
    "#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif",
  normal_vertex:
    "#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n\t#ifdef USE_TANGENT\n\t\tvTangent = normalize( transformedTangent );\n\t\tvBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n\t#endif\n#endif",
  normalmap_pars_fragment:
    "#ifdef USE_NORMALMAP\n\tuniform sampler2D normalMap;\n\tuniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n\tuniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n\tmat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n\t\tvec3 q0 = dFdx( eye_pos.xyz );\n\t\tvec3 q1 = dFdy( eye_pos.xyz );\n\t\tvec2 st0 = dFdx( uv.st );\n\t\tvec2 st1 = dFdy( uv.st );\n\t\tvec3 N = surf_norm;\n\t\tvec3 q1perp = cross( q1, N );\n\t\tvec3 q0perp = cross( N, q0 );\n\t\tvec3 T = q1perp * st0.x + q0perp * st1.x;\n\t\tvec3 B = q1perp * st0.y + q0perp * st1.y;\n\t\tfloat det = max( dot( T, T ), dot( B, B ) );\n\t\tfloat scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n\t\treturn mat3( T * scale, B * scale, N );\n\t}\n#endif",
  clearcoat_normal_fragment_begin:
    "#ifdef USE_CLEARCOAT\n\tvec3 clearcoatNormal = geometryNormal;\n#endif",
  clearcoat_normal_fragment_maps:
    "#ifdef USE_CLEARCOAT_NORMALMAP\n\tvec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n\tclearcoatMapN.xy *= clearcoatNormalScale;\n\tclearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif",
  clearcoat_pars_fragment:
    "#ifdef USE_CLEARCOATMAP\n\tuniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform sampler2D clearcoatNormalMap;\n\tuniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform sampler2D clearcoatRoughnessMap;\n#endif",
  iridescence_pars_fragment:
    "#ifdef USE_IRIDESCENCEMAP\n\tuniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tuniform sampler2D iridescenceThicknessMap;\n#endif",
  output_fragment:
    "#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );",
  packing:
    "vec3 packNormalToRGB( const in vec3 normal ) {\n\treturn normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n\treturn 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;\nconst vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );\nconst vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );\nconst float ShiftRight8 = 1. / 256.;\nvec4 packDepthToRGBA( const in float v ) {\n\tvec4 r = vec4( fract( v * PackFactors ), v );\n\tr.yzw -= r.xyz * ShiftRight8;\treturn r * PackUpscale;\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n\treturn dot( v, UnpackFactors );\n}\nvec2 packDepthToRG( in highp float v ) {\n\treturn packDepthToRGBA( v ).yx;\n}\nfloat unpackRGToDepth( const in highp vec2 v ) {\n\treturn unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );\n}\nvec4 pack2HalfToRGBA( vec2 v ) {\n\tvec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n\treturn vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( vec4 v ) {\n\treturn vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n\treturn depth * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n\treturn ( near * far ) / ( ( far - near ) * depth - far );\n}",
  premultiplied_alpha_fragment:
    "#ifdef PREMULTIPLIED_ALPHA\n\tgl_FragColor.rgb *= gl_FragColor.a;\n#endif",
  project_vertex:
    "vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_INSTANCING\n\tmvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;",
  dithering_fragment:
    "#ifdef DITHERING\n\tgl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif",
  dithering_pars_fragment:
    "#ifdef DITHERING\n\tvec3 dithering( vec3 color ) {\n\t\tfloat grid_position = rand( gl_FragCoord.xy );\n\t\tvec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n\t\tdither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n\t\treturn color + dither_shift_RGB;\n\t}\n#endif",
  roughnessmap_fragment:
    "float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n\tvec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n\troughnessFactor *= texelRoughness.g;\n#endif",
  roughnessmap_pars_fragment:
    "#ifdef USE_ROUGHNESSMAP\n\tuniform sampler2D roughnessMap;\n#endif",
  shadowmap_pars_fragment:
    "#if NUM_SPOT_LIGHT_COORDS > 0\n\tvarying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n\tuniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n\tfloat texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n\t\treturn step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );\n\t}\n\tvec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n\t\treturn unpackRGBATo2Half( texture2D( shadow, uv ) );\n\t}\n\tfloat VSMShadow (sampler2D shadow, vec2 uv, float compare ){\n\t\tfloat occlusion = 1.0;\n\t\tvec2 distribution = texture2DDistribution( shadow, uv );\n\t\tfloat hard_shadow = step( compare , distribution.x );\n\t\tif (hard_shadow != 1.0 ) {\n\t\t\tfloat distance = compare - distribution.x ;\n\t\t\tfloat variance = max( 0.00000, distribution.y * distribution.y );\n\t\t\tfloat softness_probability = variance / (variance + distance * distance );\t\t\tsoftness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );\t\t\tocclusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n\t\t}\n\t\treturn occlusion;\n\t}\n\tfloat getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n\t\tfloat shadow = 1.0;\n\t\tshadowCoord.xyz /= shadowCoord.w;\n\t\tshadowCoord.z += shadowBias;\n\t\tbool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n\t\tbool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n\t\tif ( frustumTest ) {\n\t\t#if defined( SHADOWMAP_TYPE_PCF )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx0 = - texelSize.x * shadowRadius;\n\t\t\tfloat dy0 = - texelSize.y * shadowRadius;\n\t\t\tfloat dx1 = + texelSize.x * shadowRadius;\n\t\t\tfloat dy1 = + texelSize.y * shadowRadius;\n\t\t\tfloat dx2 = dx0 / 2.0;\n\t\t\tfloat dy2 = dy0 / 2.0;\n\t\t\tfloat dx3 = dx1 / 2.0;\n\t\t\tfloat dy3 = dy1 / 2.0;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n\t\t\t) * ( 1.0 / 17.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx = texelSize.x;\n\t\t\tfloat dy = texelSize.y;\n\t\t\tvec2 uv = shadowCoord.xy;\n\t\t\tvec2 f = fract( uv * shadowMapSize + 0.5 );\n\t\t\tuv -= f * texelSize;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, uv, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t  f.x ),\n\t\t\t\t\t mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t  f.x ),\n\t\t\t\t\t f.y )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_VSM )\n\t\t\tshadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#else\n\t\t\tshadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#endif\n\t\t}\n\t\treturn shadow;\n\t}\n\tvec2 cubeToUV( vec3 v, float texelSizeY ) {\n\t\tvec3 absV = abs( v );\n\t\tfloat scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n\t\tabsV *= scaleToCube;\n\t\tv *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n\t\tvec2 planar = v.xy;\n\t\tfloat almostATexel = 1.5 * texelSizeY;\n\t\tfloat almostOne = 1.0 - almostATexel;\n\t\tif ( absV.z >= almostOne ) {\n\t\t\tif ( v.z > 0.0 )\n\t\t\t\tplanar.x = 4.0 - v.x;\n\t\t} else if ( absV.x >= almostOne ) {\n\t\t\tfloat signX = sign( v.x );\n\t\t\tplanar.x = v.z * signX + 2.0 * signX;\n\t\t} else if ( absV.y >= almostOne ) {\n\t\t\tfloat signY = sign( v.y );\n\t\t\tplanar.x = v.x + 2.0 * signY + 2.0;\n\t\t\tplanar.y = v.z * signY - 2.0;\n\t\t}\n\t\treturn vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n\t}\n\tfloat getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n\t\tvec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n\t\tvec3 lightToPosition = shadowCoord.xyz;\n\t\tfloat dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );\t\tdp += shadowBias;\n\t\tvec3 bd3D = normalize( lightToPosition );\n\t\t#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n\t\t\tvec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n\t\t\treturn (\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#else\n\t\t\treturn texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n\t\t#endif\n\t}\n#endif",
  shadowmap_pars_vertex:
    "#if NUM_SPOT_LIGHT_COORDS > 0\n\tuniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n\tvarying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n#endif",
  shadowmap_vertex:
    "#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n\tvec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\tvec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n\t\t\tvDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n\t\t\tvPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n\t\tshadowWorldPosition = worldPosition;\n\t\t#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\t\tshadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n\t\t#endif\n\t\tvSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n\t}\n\t#pragma unroll_loop_end\n#endif",
  shadowmask_pars_fragment:
    "float getShadowMask() {\n\tfloat shadow = 1.0;\n\t#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\tdirectionalLight = directionalLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n\t\tspotLight = spotLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\tpointLight = pointLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#endif\n\treturn shadow;\n}",
  skinbase_vertex:
    "#ifdef USE_SKINNING\n\tmat4 boneMatX = getBoneMatrix( skinIndex.x );\n\tmat4 boneMatY = getBoneMatrix( skinIndex.y );\n\tmat4 boneMatZ = getBoneMatrix( skinIndex.z );\n\tmat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif",
  skinning_pars_vertex:
    "#ifdef USE_SKINNING\n\tuniform mat4 bindMatrix;\n\tuniform mat4 bindMatrixInverse;\n\tuniform highp sampler2D boneTexture;\n\tuniform int boneTextureSize;\n\tmat4 getBoneMatrix( const in float i ) {\n\t\tfloat j = i * 4.0;\n\t\tfloat x = mod( j, float( boneTextureSize ) );\n\t\tfloat y = floor( j / float( boneTextureSize ) );\n\t\tfloat dx = 1.0 / float( boneTextureSize );\n\t\tfloat dy = 1.0 / float( boneTextureSize );\n\t\ty = dy * ( y + 0.5 );\n\t\tvec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );\n\t\tvec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );\n\t\tvec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );\n\t\tvec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );\n\t\tmat4 bone = mat4( v1, v2, v3, v4 );\n\t\treturn bone;\n\t}\n#endif",
  skinning_vertex:
    "#ifdef USE_SKINNING\n\tvec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n\tvec4 skinned = vec4( 0.0 );\n\tskinned += boneMatX * skinVertex * skinWeight.x;\n\tskinned += boneMatY * skinVertex * skinWeight.y;\n\tskinned += boneMatZ * skinVertex * skinWeight.z;\n\tskinned += boneMatW * skinVertex * skinWeight.w;\n\ttransformed = ( bindMatrixInverse * skinned ).xyz;\n#endif",
  skinnormal_vertex:
    "#ifdef USE_SKINNING\n\tmat4 skinMatrix = mat4( 0.0 );\n\tskinMatrix += skinWeight.x * boneMatX;\n\tskinMatrix += skinWeight.y * boneMatY;\n\tskinMatrix += skinWeight.z * boneMatZ;\n\tskinMatrix += skinWeight.w * boneMatW;\n\tskinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n\tobjectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n\t#ifdef USE_TANGENT\n\t\tobjectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n\t#endif\n#endif",
  specularmap_fragment:
    "float specularStrength;\n#ifdef USE_SPECULARMAP\n\tvec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n\tspecularStrength = texelSpecular.r;\n#else\n\tspecularStrength = 1.0;\n#endif",
  specularmap_pars_fragment:
    "#ifdef USE_SPECULARMAP\n\tuniform sampler2D specularMap;\n#endif",
  tonemapping_fragment:
    "#if defined( TONE_MAPPING )\n\tgl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif",
  tonemapping_pars_fragment:
    "#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n\treturn saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\treturn saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 OptimizedCineonToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\tcolor = max( vec3( 0.0 ), color - 0.004 );\n\treturn pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n\tvec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n\tvec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n\treturn a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n\tconst mat3 ACESInputMat = mat3(\n\t\tvec3( 0.59719, 0.07600, 0.02840 ),\t\tvec3( 0.35458, 0.90834, 0.13383 ),\n\t\tvec3( 0.04823, 0.01566, 0.83777 )\n\t);\n\tconst mat3 ACESOutputMat = mat3(\n\t\tvec3(  1.60475, -0.10208, -0.00327 ),\t\tvec3( -0.53108,  1.10813, -0.07276 ),\n\t\tvec3( -0.07367, -0.00605,  1.07602 )\n\t);\n\tcolor *= toneMappingExposure / 0.6;\n\tcolor = ACESInputMat * color;\n\tcolor = RRTAndODTFit( color );\n\tcolor = ACESOutputMat * color;\n\treturn saturate( color );\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }",
  transmission_fragment:
    "#ifdef USE_TRANSMISSION\n\tmaterial.transmission = transmission;\n\tmaterial.transmissionAlpha = 1.0;\n\tmaterial.thickness = thickness;\n\tmaterial.attenuationDistance = attenuationDistance;\n\tmaterial.attenuationColor = attenuationColor;\n\t#ifdef USE_TRANSMISSIONMAP\n\t\tmaterial.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n\t#endif\n\t#ifdef USE_THICKNESSMAP\n\t\tmaterial.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n\t#endif\n\tvec3 pos = vWorldPosition;\n\tvec3 v = normalize( cameraPosition - pos );\n\tvec3 n = inverseTransformDirection( normal, viewMatrix );\n\tvec4 transmitted = getIBLVolumeRefraction(\n\t\tn, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,\n\t\tpos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,\n\t\tmaterial.attenuationColor, material.attenuationDistance );\n\tmaterial.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n\ttotalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif",
  transmission_pars_fragment:
    "#ifdef USE_TRANSMISSION\n\tuniform float transmission;\n\tuniform float thickness;\n\tuniform float attenuationDistance;\n\tuniform vec3 attenuationColor;\n\t#ifdef USE_TRANSMISSIONMAP\n\t\tuniform sampler2D transmissionMap;\n\t#endif\n\t#ifdef USE_THICKNESSMAP\n\t\tuniform sampler2D thicknessMap;\n\t#endif\n\tuniform vec2 transmissionSamplerSize;\n\tuniform sampler2D transmissionSamplerMap;\n\tuniform mat4 modelMatrix;\n\tuniform mat4 projectionMatrix;\n\tvarying vec3 vWorldPosition;\n\tfloat w0( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n\t}\n\tfloat w1( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n\t}\n\tfloat w2( float a ){\n\t\treturn ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n\t}\n\tfloat w3( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a * a * a );\n\t}\n\tfloat g0( float a ) {\n\t\treturn w0( a ) + w1( a );\n\t}\n\tfloat g1( float a ) {\n\t\treturn w2( a ) + w3( a );\n\t}\n\tfloat h0( float a ) {\n\t\treturn - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n\t}\n\tfloat h1( float a ) {\n\t\treturn 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n\t}\n\tvec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n\t\tuv = uv * texelSize.zw + 0.5;\n\t\tvec2 iuv = floor( uv );\n\t\tvec2 fuv = fract( uv );\n\t\tfloat g0x = g0( fuv.x );\n\t\tfloat g1x = g1( fuv.x );\n\t\tfloat h0x = h0( fuv.x );\n\t\tfloat h1x = h1( fuv.x );\n\t\tfloat h0y = h0( fuv.y );\n\t\tfloat h1y = h1( fuv.y );\n\t\tvec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n\t\treturn g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n\t\t\tg1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n\t}\n\tvec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n\t\tvec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n\t\tvec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n\t\tvec2 fLodSizeInv = 1.0 / fLodSize;\n\t\tvec2 cLodSizeInv = 1.0 / cLodSize;\n\t\tvec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n\t\tvec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n\t\treturn mix( fSample, cSample, fract( lod ) );\n\t}\n\tvec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n\t\tvec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n\t\tvec3 modelScale;\n\t\tmodelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n\t\tmodelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n\t\tmodelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n\t\treturn normalize( refractionVector ) * thickness * modelScale;\n\t}\n\tfloat applyIorToRoughness( const in float roughness, const in float ior ) {\n\t\treturn roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n\t}\n\tvec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n\t\tfloat lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n\t\treturn textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n\t}\n\tvec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n\t\tif ( isinf( attenuationDistance ) ) {\n\t\t\treturn vec3( 1.0 );\n\t\t} else {\n\t\t\tvec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n\t\t\tvec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );\t\t\treturn transmittance;\n\t\t}\n\t}\n\tvec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n\t\tconst in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n\t\tconst in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,\n\t\tconst in vec3 attenuationColor, const in float attenuationDistance ) {\n\t\tvec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n\t\tvec3 refractedRayExit = position + transmissionRay;\n\t\tvec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n\t\tvec2 refractionCoords = ndcPos.xy / ndcPos.w;\n\t\trefractionCoords += 1.0;\n\t\trefractionCoords /= 2.0;\n\t\tvec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n\t\tvec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n\t\tvec3 attenuatedColor = transmittance * transmittedLight.rgb;\n\t\tvec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n\t\tfloat transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n\t\treturn vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n\t}\n#endif",
  uv_pars_fragment:
    "#ifdef USE_UV\n\tvarying vec2 vUv;\n#endif\n#ifdef USE_MAP\n\tvarying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n\tvarying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n\tvarying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n\tvarying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n\tvarying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n\tvarying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tvarying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n\tvarying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tvarying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tvarying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tvarying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tvarying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tvarying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tvarying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tvarying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tvarying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tvarying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n\tvarying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tvarying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tvarying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tuniform mat3 transmissionMapTransform;\n\tvarying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n\tuniform mat3 thicknessMapTransform;\n\tvarying vec2 vThicknessMapUv;\n#endif",
  uv_pars_vertex:
    "#ifdef USE_UV\n\tvarying vec2 vUv;\n#endif\n#ifdef USE_MAP\n\tuniform mat3 mapTransform;\n\tvarying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform mat3 alphaMapTransform;\n\tvarying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n\tuniform mat3 lightMapTransform;\n\tvarying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n\tuniform mat3 aoMapTransform;\n\tvarying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n\tuniform mat3 bumpMapTransform;\n\tvarying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n\tuniform mat3 normalMapTransform;\n\tvarying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n\tuniform mat3 displacementMapTransform;\n\tvarying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tuniform mat3 emissiveMapTransform;\n\tvarying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n\tuniform mat3 metalnessMapTransform;\n\tvarying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tuniform mat3 roughnessMapTransform;\n\tvarying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tuniform mat3 anisotropyMapTransform;\n\tvarying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tuniform mat3 clearcoatMapTransform;\n\tvarying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform mat3 clearcoatNormalMapTransform;\n\tvarying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform mat3 clearcoatRoughnessMapTransform;\n\tvarying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tuniform mat3 sheenColorMapTransform;\n\tvarying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tuniform mat3 sheenRoughnessMapTransform;\n\tvarying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tuniform mat3 iridescenceMapTransform;\n\tvarying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tuniform mat3 iridescenceThicknessMapTransform;\n\tvarying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n\tuniform mat3 specularMapTransform;\n\tvarying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tuniform mat3 specularColorMapTransform;\n\tvarying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tuniform mat3 specularIntensityMapTransform;\n\tvarying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tuniform mat3 transmissionMapTransform;\n\tvarying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n\tuniform mat3 thicknessMapTransform;\n\tvarying vec2 vThicknessMapUv;\n#endif",
  uv_vertex:
    "#ifdef USE_UV\n\tvUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n\tvMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n\tvAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n\tvLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n\tvAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n\tvBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n\tvNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n\tvDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tvEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n\tvMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tvRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tvAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tvClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tvClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tvClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tvIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tvIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tvSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tvSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n\tvSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tvSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tvSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tvTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n\tvThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif",
  worldpos_vertex:
    "#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n\tvec4 worldPosition = vec4( transformed, 1.0 );\n\t#ifdef USE_INSTANCING\n\t\tworldPosition = instanceMatrix * worldPosition;\n\t#endif\n\tworldPosition = modelMatrix * worldPosition;\n#endif",
  background_vert:
    "varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\tgl_Position = vec4( position.xy, 1.0, 1.0 );\n}",
  background_frag:
    "uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n\tvec4 texColor = texture2D( t2D, vUv );\n\ttexColor.rgb *= backgroundIntensity;\n\tgl_FragColor = texColor;\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n}",
  backgroundCube_vert:
    "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}",
  backgroundCube_frag:
    "#ifdef ENVMAP_TYPE_CUBE\n\tuniform samplerCube envMap;\n#elif defined( ENVMAP_TYPE_CUBE_UV )\n\tuniform sampler2D envMap;\n#endif\nuniform float flipEnvMap;\nuniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );\n\t#elif defined( ENVMAP_TYPE_CUBE_UV )\n\t\tvec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );\n\t#else\n\t\tvec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t#endif\n\ttexColor.rgb *= backgroundIntensity;\n\tgl_FragColor = texColor;\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n}",
  cube_vert:
    "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}",
  cube_frag:
    "uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n\tvec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n\tgl_FragColor = texColor;\n\tgl_FragColor.a *= opacity;\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n}",
  depth_vert:
    "#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <uv_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvHighPrecisionZW = gl_Position.zw;\n}",
  depth_frag:
    "#if DEPTH_PACKING == 3200\n\tuniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#if DEPTH_PACKING == 3200\n\t\tdiffuseColor.a = opacity;\n\t#endif\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <logdepthbuf_fragment>\n\tfloat fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;\n\t#if DEPTH_PACKING == 3200\n\t\tgl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n\t#elif DEPTH_PACKING == 3201\n\t\tgl_FragColor = packDepthToRGBA( fragCoordZ );\n\t#endif\n}",
  distanceRGBA_vert:
    "#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <worldpos_vertex>\n\t#include <clipping_planes_vertex>\n\tvWorldPosition = worldPosition.xyz;\n}",
  distanceRGBA_frag:
    "#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\tfloat dist = length( vWorldPosition - referencePosition );\n\tdist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n\tdist = saturate( dist );\n\tgl_FragColor = packDepthToRGBA( dist );\n}",
  equirect_vert:
    "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n}",
  equirect_frag:
    "uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvec3 direction = normalize( vWorldDirection );\n\tvec2 sampleUV = equirectUv( direction );\n\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n}",
  linedashed_vert:
    "uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\tvLineDistance = scale * lineDistance;\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}",
  linedashed_frag:
    "uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tif ( mod( vLineDistance, totalSize ) > dashSize ) {\n\t\tdiscard;\n\t}\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <output_fragment>\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}",
  meshbasic_vert:
    "#include <common>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinbase_vertex>\n\t\t#include <skinnormal_vertex>\n\t\t#include <defaultnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <fog_vertex>\n}",
  meshbasic_frag:
    "uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <specularmap_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\t\treflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n\t#else\n\t\treflectedLight.indirectDiffuse += vec3( 1.0 );\n\t#endif\n\t#include <aomap_fragment>\n\treflectedLight.indirectDiffuse *= diffuseColor.rgb;\n\tvec3 outgoingLight = reflectedLight.indirectDiffuse;\n\t#include <envmap_fragment>\n\t#include <output_fragment>\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",
  meshlambert_vert:
    "#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",
  meshlambert_frag:
    "#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_lambert_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\t#include <output_fragment>\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",
  meshmatcap_vert:
    "#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n\tvViewPosition = - mvPosition.xyz;\n}",
  meshmatcap_frag:
    "#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tvec3 viewDir = normalize( vViewPosition );\n\tvec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n\tvec3 y = cross( viewDir, x );\n\tvec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n\t#ifdef USE_MATCAP\n\t\tvec4 matcapColor = texture2D( matcap, uv );\n\t#else\n\t\tvec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n\t#endif\n\tvec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n\t#include <output_fragment>\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",
  meshnormal_vert:
    "#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvarying vec3 vViewPosition;\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvViewPosition = - mvPosition.xyz;\n#endif\n}",
  meshnormal_frag:
    "#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvarying vec3 vViewPosition;\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\t#include <logdepthbuf_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tgl_FragColor = vec4( packNormalToRGB( normal ), opacity );\n\t#ifdef OPAQUE\n\t\tgl_FragColor.a = 1.0;\n\t#endif\n}",
  meshphong_vert:
    "#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",
  meshphong_frag:
    "#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_phong_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\t#include <output_fragment>\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",
  meshphysical_vert:
    "#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n\tvarying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n\tvWorldPosition = worldPosition.xyz;\n#endif\n}",
  meshphysical_frag:
    "#define STANDARD\n#ifdef PHYSICAL\n\t#define IOR\n\t#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n\tuniform float ior;\n#endif\n#ifdef USE_SPECULAR\n\tuniform float specularIntensity;\n\tuniform vec3 specularColor;\n\t#ifdef USE_SPECULAR_COLORMAP\n\t\tuniform sampler2D specularColorMap;\n\t#endif\n\t#ifdef USE_SPECULAR_INTENSITYMAP\n\t\tuniform sampler2D specularIntensityMap;\n\t#endif\n#endif\n#ifdef USE_CLEARCOAT\n\tuniform float clearcoat;\n\tuniform float clearcoatRoughness;\n#endif\n#ifdef USE_IRIDESCENCE\n\tuniform float iridescence;\n\tuniform float iridescenceIOR;\n\tuniform float iridescenceThicknessMinimum;\n\tuniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n\tuniform vec3 sheenColor;\n\tuniform float sheenRoughness;\n\t#ifdef USE_SHEEN_COLORMAP\n\t\tuniform sampler2D sheenColorMap;\n\t#endif\n\t#ifdef USE_SHEEN_ROUGHNESSMAP\n\t\tuniform sampler2D sheenRoughnessMap;\n\t#endif\n#endif\n#ifdef USE_ANISOTROPY\n\tuniform vec2 anisotropyVector;\n\t#ifdef USE_ANISOTROPYMAP\n\t\tuniform sampler2D anisotropyMap;\n\t#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <roughnessmap_fragment>\n\t#include <metalnessmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <clearcoat_normal_fragment_begin>\n\t#include <clearcoat_normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_physical_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n\tvec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n\t#include <transmission_fragment>\n\tvec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n\t#ifdef USE_SHEEN\n\t\tfloat sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );\n\t\toutgoingLight = outgoingLight * sheenEnergyComp + sheenSpecular;\n\t#endif\n\t#ifdef USE_CLEARCOAT\n\t\tfloat dotNVcc = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );\n\t\tvec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n\t\toutgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + clearcoatSpecular * material.clearcoat;\n\t#endif\n\t#include <output_fragment>\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",
  meshtoon_vert:
    "#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",
  meshtoon_frag:
    "#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_toon_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <output_fragment>\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",
  points_vert:
    "uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n\tvarying vec2 vUv;\n\tuniform mat3 uvTransform;\n#endif\nvoid main() {\n\t#ifdef USE_POINTS_UV\n\t\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\t#endif\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\tgl_PointSize = size;\n\t#ifdef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n\t#endif\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <fog_vertex>\n}",
  points_frag:
    "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_particle_fragment>\n\t#include <color_fragment>\n\t#include <alphatest_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <output_fragment>\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}",
  shadow_vert:
    "#include <common>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",
  shadow_frag:
    "uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n\t#include <logdepthbuf_fragment>\n\tgl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n}",
  sprite_vert:
    "uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\tvec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );\n\tvec2 scale;\n\tscale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );\n\tscale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );\n\t#ifndef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) scale *= - mvPosition.z;\n\t#endif\n\tvec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n\tvec2 rotatedPosition;\n\trotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n\trotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n\tmvPosition.xy += rotatedPosition;\n\tgl_Position = projectionMatrix * mvPosition;\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}",
  sprite_frag:
    "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <output_fragment>\n\t#include <tonemapping_fragment>\n\t#include <encodings_fragment>\n\t#include <fog_fragment>\n}",
};
export const UniformsLib = {
  common: {
    diffuse: {
      value: new Color(16777215),
    },
    opacity: {
      value: 1,
    },
    map: {
      value: null,
    },
    mapTransform: {
      value: new Matrix3(),
    },
    alphaMap: {
      value: null,
    },
    alphaMapTransform: {
      value: new Matrix3(),
    },
    alphaTest: {
      value: 0,
    },
  },
  specularmap: {
    specularMap: {
      value: null,
    },
    specularMapTransform: {
      value: new Matrix3(),
    },
  },
  envmap: {
    envMap: {
      value: null,
    },
    flipEnvMap: {
      value: -1,
    },
    reflectivity: {
      value: 1,
    },
    ior: {
      value: 1.5,
    },
    refractionRatio: {
      value: 0.98,
    },
  },
  aomap: {
    aoMap: {
      value: null,
    },
    aoMapIntensity: {
      value: 1,
    },
    aoMapTransform: {
      value: new Matrix3(),
    },
  },
  lightmap: {
    lightMap: {
      value: null,
    },
    lightMapIntensity: {
      value: 1,
    },
    lightMapTransform: {
      value: new Matrix3(),
    },
  },
  bumpmap: {
    bumpMap: {
      value: null,
    },
    bumpMapTransform: {
      value: new Matrix3(),
    },
    bumpScale: {
      value: 1,
    },
  },
  normalmap: {
    normalMap: {
      value: null,
    },
    normalMapTransform: {
      value: new Matrix3(),
    },
    normalScale: {
      value: new Vector2(1, 1),
    },
  },
  displacementmap: {
    displacementMap: {
      value: null,
    },
    displacementMapTransform: {
      value: new Matrix3(),
    },
    displacementScale: {
      value: 1,
    },
    displacementBias: {
      value: 0,
    },
  },
  emissivemap: {
    emissiveMap: {
      value: null,
    },
    emissiveMapTransform: {
      value: new Matrix3(),
    },
  },
  metalnessmap: {
    metalnessMap: {
      value: null,
    },
    metalnessMapTransform: {
      value: new Matrix3(),
    },
  },
  roughnessmap: {
    roughnessMap: {
      value: null,
    },
    roughnessMapTransform: {
      value: new Matrix3(),
    },
  },
  gradientmap: {
    gradientMap: {
      value: null,
    },
  },
  fog: {
    fogDensity: {
      value: 0.00025,
    },
    fogNear: {
      value: 1,
    },
    fogFar: {
      value: 2000,
    },
    fogColor: {
      value: new Color(16777215),
    },
  },
  lights: {
    ambientLightColor: {
      value: [],
    },
    lightProbe: {
      value: [],
    },
    directionalLights: {
      value: [],
      properties: {
        direction: {},
        color: {},
      },
    },
    directionalLightShadows: {
      value: [],
      properties: {
        shadowBias: {},
        shadowNormalBias: {},
        shadowRadius: {},
        shadowMapSize: {},
      },
    },
    directionalShadowMap: {
      value: [],
    },
    directionalShadowMatrix: {
      value: [],
    },
    spotLights: {
      value: [],
      properties: {
        color: {},
        position: {},
        direction: {},
        distance: {},
        coneCos: {},
        penumbraCos: {},
        decay: {},
      },
    },
    spotLightShadows: {
      value: [],
      properties: {
        shadowBias: {},
        shadowNormalBias: {},
        shadowRadius: {},
        shadowMapSize: {},
      },
    },
    spotLightMap: {
      value: [],
    },
    spotShadowMap: {
      value: [],
    },
    spotLightMatrix: {
      value: [],
    },
    pointLights: {
      value: [],
      properties: {
        color: {},
        position: {},
        decay: {},
        distance: {},
      },
    },
    pointLightShadows: {
      value: [],
      properties: {
        shadowBias: {},
        shadowNormalBias: {},
        shadowRadius: {},
        shadowMapSize: {},
        shadowCameraNear: {},
        shadowCameraFar: {},
      },
    },
    pointShadowMap: {
      value: [],
    },
    pointShadowMatrix: {
      value: [],
    },
    hemisphereLights: {
      value: [],
      properties: {
        direction: {},
        skyColor: {},
        groundColor: {},
      },
    },
    rectAreaLights: {
      value: [],
      properties: {
        color: {},
        position: {},
        width: {},
        height: {},
      },
    },
    ltc_1: {
      value: null,
    },
    ltc_2: {
      value: null,
    },
  },
  points: {
    diffuse: {
      value: new Color(16777215),
    },
    opacity: {
      value: 1,
    },
    size: {
      value: 1,
    },
    scale: {
      value: 1,
    },
    map: {
      value: null,
    },
    alphaMap: {
      value: null,
    },
    alphaMapTransform: {
      value: new Matrix3(),
    },
    alphaTest: {
      value: 0,
    },
    uvTransform: {
      value: new Matrix3(),
    },
  },
  sprite: {
    diffuse: {
      value: new Color(16777215),
    },
    opacity: {
      value: 1,
    },
    center: {
      value: new Vector2(0.5, 0.5),
    },
    rotation: {
      value: 0,
    },
    map: {
      value: null,
    },
    mapTransform: {
      value: new Matrix3(),
    },
    alphaMap: {
      value: null,
    },
    alphaMapTransform: {
      value: new Matrix3(),
    },
    alphaTest: {
      value: 0,
    },
  },
};
export const ShaderLib = {
  basic: {
    uniforms: kr([
      UniformsLib.common,
      UniformsLib.specularmap,
      UniformsLib.envmap,
      UniformsLib.aomap,
      UniformsLib.lightmap,
      UniformsLib.fog,
    ]),
    vertexShader: ShaderChunk.meshbasic_vert,
    fragmentShader: ShaderChunk.meshbasic_frag,
  },
  lambert: {
    uniforms: kr([
      UniformsLib.common,
      UniformsLib.specularmap,
      UniformsLib.envmap,
      UniformsLib.aomap,
      UniformsLib.lightmap,
      UniformsLib.emissivemap,
      UniformsLib.bumpmap,
      UniformsLib.normalmap,
      UniformsLib.displacementmap,
      UniformsLib.fog,
      UniformsLib.lights,
      {
        emissive: {
          value: new Color(0),
        },
      },
    ]),
    vertexShader: ShaderChunk.meshlambert_vert,
    fragmentShader: ShaderChunk.meshlambert_frag,
  },
  phong: {
    uniforms: kr([
      UniformsLib.common,
      UniformsLib.specularmap,
      UniformsLib.envmap,
      UniformsLib.aomap,
      UniformsLib.lightmap,
      UniformsLib.emissivemap,
      UniformsLib.bumpmap,
      UniformsLib.normalmap,
      UniformsLib.displacementmap,
      UniformsLib.fog,
      UniformsLib.lights,
      {
        emissive: {
          value: new Color(0),
        },
        specular: {
          value: new Color(1118481),
        },
        shininess: {
          value: 30,
        },
      },
    ]),
    vertexShader: ShaderChunk.meshphong_vert,
    fragmentShader: ShaderChunk.meshphong_frag,
  },
  standard: {
    uniforms: kr([
      UniformsLib.common,
      UniformsLib.envmap,
      UniformsLib.aomap,
      UniformsLib.lightmap,
      UniformsLib.emissivemap,
      UniformsLib.bumpmap,
      UniformsLib.normalmap,
      UniformsLib.displacementmap,
      UniformsLib.roughnessmap,
      UniformsLib.metalnessmap,
      UniformsLib.fog,
      UniformsLib.lights,
      {
        emissive: {
          value: new Color(0),
        },
        roughness: {
          value: 1,
        },
        metalness: {
          value: 0,
        },
        envMapIntensity: {
          value: 1,
        },
      },
    ]),
    vertexShader: ShaderChunk.meshphysical_vert,
    fragmentShader: ShaderChunk.meshphysical_frag,
  },
  toon: {
    uniforms: kr([
      UniformsLib.common,
      UniformsLib.aomap,
      UniformsLib.lightmap,
      UniformsLib.emissivemap,
      UniformsLib.bumpmap,
      UniformsLib.normalmap,
      UniformsLib.displacementmap,
      UniformsLib.gradientmap,
      UniformsLib.fog,
      UniformsLib.lights,
      {
        emissive: {
          value: new Color(0),
        },
      },
    ]),
    vertexShader: ShaderChunk.meshtoon_vert,
    fragmentShader: ShaderChunk.meshtoon_frag,
  },
  matcap: {
    uniforms: kr([
      UniformsLib.common,
      UniformsLib.bumpmap,
      UniformsLib.normalmap,
      UniformsLib.displacementmap,
      UniformsLib.fog,
      {
        matcap: {
          value: null,
        },
      },
    ]),
    vertexShader: ShaderChunk.meshmatcap_vert,
    fragmentShader: ShaderChunk.meshmatcap_frag,
  },
  points: {
    uniforms: kr([UniformsLib.points, UniformsLib.fog]),
    vertexShader: ShaderChunk.points_vert,
    fragmentShader: ShaderChunk.points_frag,
  },
  dashed: {
    uniforms: kr([
      UniformsLib.common,
      UniformsLib.fog,
      {
        scale: {
          value: 1,
        },
        dashSize: {
          value: 1,
        },
        totalSize: {
          value: 2,
        },
      },
    ]),
    vertexShader: ShaderChunk.linedashed_vert,
    fragmentShader: ShaderChunk.linedashed_frag,
  },
  depth: {
    uniforms: kr([UniformsLib.common, UniformsLib.displacementmap]),
    vertexShader: ShaderChunk.depth_vert,
    fragmentShader: ShaderChunk.depth_frag,
  },
  normal: {
    uniforms: kr([
      UniformsLib.common,
      UniformsLib.bumpmap,
      UniformsLib.normalmap,
      UniformsLib.displacementmap,
      {
        opacity: {
          value: 1,
        },
      },
    ]),
    vertexShader: ShaderChunk.meshnormal_vert,
    fragmentShader: ShaderChunk.meshnormal_frag,
  },
  sprite: {
    uniforms: kr([UniformsLib.sprite, UniformsLib.fog]),
    vertexShader: ShaderChunk.sprite_vert,
    fragmentShader: ShaderChunk.sprite_frag,
  },
  background: {
    uniforms: {
      uvTransform: {
        value: new Matrix3(),
      },
      t2D: {
        value: null,
      },
      backgroundIntensity: {
        value: 1,
      },
    },
    vertexShader: ShaderChunk.background_vert,
    fragmentShader: ShaderChunk.background_frag,
  },
  backgroundCube: {
    uniforms: {
      envMap: {
        value: null,
      },
      flipEnvMap: {
        value: -1,
      },
      backgroundBlurriness: {
        value: 0,
      },
      backgroundIntensity: {
        value: 1,
      },
    },
    vertexShader: ShaderChunk.backgroundCube_vert,
    fragmentShader: ShaderChunk.backgroundCube_frag,
  },
  cube: {
    uniforms: {
      tCube: {
        value: null,
      },
      tFlip: {
        value: -1,
      },
      opacity: {
        value: 1,
      },
    },
    vertexShader: ShaderChunk.cube_vert,
    fragmentShader: ShaderChunk.cube_frag,
  },
  equirect: {
    uniforms: {
      tEquirect: {
        value: null,
      },
    },
    vertexShader: ShaderChunk.equirect_vert,
    fragmentShader: ShaderChunk.equirect_frag,
  },
  distanceRGBA: {
    uniforms: kr([
      UniformsLib.common,
      UniformsLib.displacementmap,
      {
        referencePosition: {
          value: new Vector3(),
        },
        nearDistance: {
          value: 1,
        },
        farDistance: {
          value: 1000,
        },
      },
    ]),
    vertexShader: ShaderChunk.distanceRGBA_vert,
    fragmentShader: ShaderChunk.distanceRGBA_frag,
  },
  shadow: {
    uniforms: kr([
      UniformsLib.lights,
      UniformsLib.fog,
      {
        color: {
          value: new Color(0),
        },
        opacity: {
          value: 1,
        },
      },
    ]),
    vertexShader: ShaderChunk.shadow_vert,
    fragmentShader: ShaderChunk.shadow_frag,
  },
};
ShaderLib.physical = {
  uniforms: kr([
    ShaderLib.standard.uniforms,
    {
      clearcoat: {
        value: 0,
      },
      clearcoatMap: {
        value: null,
      },
      clearcoatMapTransform: {
        value: new Matrix3(),
      },
      clearcoatNormalMap: {
        value: null,
      },
      clearcoatNormalMapTransform: {
        value: new Matrix3(),
      },
      clearcoatNormalScale: {
        value: new Vector2(1, 1),
      },
      clearcoatRoughness: {
        value: 0,
      },
      clearcoatRoughnessMap: {
        value: null,
      },
      clearcoatRoughnessMapTransform: {
        value: new Matrix3(),
      },
      iridescence: {
        value: 0,
      },
      iridescenceMap: {
        value: null,
      },
      iridescenceMapTransform: {
        value: new Matrix3(),
      },
      iridescenceIOR: {
        value: 1.3,
      },
      iridescenceThicknessMinimum: {
        value: 100,
      },
      iridescenceThicknessMaximum: {
        value: 400,
      },
      iridescenceThicknessMap: {
        value: null,
      },
      iridescenceThicknessMapTransform: {
        value: new Matrix3(),
      },
      sheen: {
        value: 0,
      },
      sheenColor: {
        value: new Color(0),
      },
      sheenColorMap: {
        value: null,
      },
      sheenColorMapTransform: {
        value: new Matrix3(),
      },
      sheenRoughness: {
        value: 1,
      },
      sheenRoughnessMap: {
        value: null,
      },
      sheenRoughnessMapTransform: {
        value: new Matrix3(),
      },
      transmission: {
        value: 0,
      },
      transmissionMap: {
        value: null,
      },
      transmissionMapTransform: {
        value: new Matrix3(),
      },
      transmissionSamplerSize: {
        value: new Vector2(),
      },
      transmissionSamplerMap: {
        value: null,
      },
      thickness: {
        value: 0,
      },
      thicknessMap: {
        value: null,
      },
      thicknessMapTransform: {
        value: new Matrix3(),
      },
      attenuationDistance: {
        value: 0,
      },
      attenuationColor: {
        value: new Color(0),
      },
      specularColor: {
        value: new Color(1, 1, 1),
      },
      specularColorMap: {
        value: null,
      },
      specularColorMapTransform: {
        value: new Matrix3(),
      },
      specularIntensity: {
        value: 1,
      },
      specularIntensityMap: {
        value: null,
      },
      specularIntensityMapTransform: {
        value: new Matrix3(),
      },
      anisotropyVector: {
        value: new Vector2(),
      },
      anisotropyMap: {
        value: null,
      },
      anisotropyMapTransform: {
        value: new Matrix3(),
      },
    },
  ]),
  vertexShader: ShaderChunk.meshphysical_vert,
  fragmentShader: ShaderChunk.meshphysical_frag,
};
const so = {
  r: 0,
  b: 0,
  g: 0,
};
function ao(A, e, t, n, i, r, o) {
  const s = new Color(0);
  let a;
  let B;
  let c = r === true ? 0 : 1;
  let g = null;
  let E = 0;
  let Q = null;
  function u(e, t) {
    e.getRGB(so, jr(A));
    n.buffers.color.setClear(so.r, so.g, so.b, t, o);
  }
  return {
    getClearColor: function () {
      return s;
    },
    setClearColor: function (A, e = 1) {
      s.set(A);
      c = e;
      u(s, c);
    },
    getClearAlpha: function () {
      return c;
    },
    setClearAlpha: function (A) {
      c = A;
      u(s, c);
    },
    render: function (r, l) {
      let C = false;
      let I = l.isScene === true ? l.background : null;
      if (I && I.isTexture) {
        I = (l.backgroundBlurriness > 0 ? t : e).get(I);
      }
      if (I === null) {
        u(s, c);
      } else if (I && I.isColor) {
        u(I, 1);
        C = true;
      }
      switch (A.xr.getEnvironmentBlendMode()) {
        case "opaque":
          C = true;
          break;
        case "additive":
          n.buffers.color.setClear(0, 0, 0, 1, o);
          C = true;
          break;
        case "alpha-blend":
          n.buffers.color.setClear(0, 0, 0, 0, o);
          C = true;
      }
      if (A.autoClear || C) {
        A.clear(A.autoClearColor, A.autoClearDepth, A.autoClearStencil);
      }
      if (I && (I.isCubeTexture || I.mapping === CubeUVReflectionMapping)) {
        if (B === undefined) {
          B = new Mesh(
            new BoxGeometry(1, 1, 1),
            new ShaderMaterial({
              name: "BackgroundCubeMaterial",
              uniforms: vr(ShaderLib.backgroundCube.uniforms),
              vertexShader: ShaderLib.backgroundCube.vertexShader,
              fragmentShader: ShaderLib.backgroundCube.fragmentShader,
              side: BackSide,
              depthTest: false,
              depthWrite: false,
              fog: false,
            }),
          );
          B.geometry.deleteAttribute("normal");
          B.geometry.deleteAttribute("uv");
          B.onBeforeRender = function (A, e, t) {
            this.matrixWorld.copyPosition(t.matrixWorld);
          };
          Object.defineProperty(B.material, "envMap", {
            get: function () {
              return this.uniforms.envMap.value;
            },
          });
          i.update(B);
        }
        B.material.uniforms.envMap.value = I;
        B.material.uniforms.flipEnvMap.value =
          I.isCubeTexture && I.isRenderTargetTexture === false ? -1 : 1;
        B.material.uniforms.backgroundBlurriness.value = l.backgroundBlurriness;
        B.material.uniforms.backgroundIntensity.value = l.backgroundIntensity;
        B.material.toneMapped = I.colorSpace !== SRGBColorSpace;
        if (g !== I || E !== I.version || Q !== A.toneMapping) {
          B.material.needsUpdate = true;
          g = I;
          E = I.version;
          Q = A.toneMapping;
        }
        B.layers.enableAll();
        r.unshift(B, B.geometry, B.material, 0, 0, null);
      } else if (I && I.isTexture) {
        if (a === undefined) {
          a = new Mesh(
            new PlaneGeometry(2, 2),
            new ShaderMaterial({
              name: "BackgroundMaterial",
              uniforms: vr(ShaderLib.background.uniforms),
              vertexShader: ShaderLib.background.vertexShader,
              fragmentShader: ShaderLib.background.fragmentShader,
              side: FrontSide,
              depthTest: false,
              depthWrite: false,
              fog: false,
            }),
          );
          a.geometry.deleteAttribute("normal");
          Object.defineProperty(a.material, "map", {
            get: function () {
              return this.uniforms.t2D.value;
            },
          });
          i.update(a);
        }
        a.material.uniforms.t2D.value = I;
        a.material.uniforms.backgroundIntensity.value = l.backgroundIntensity;
        a.material.toneMapped = I.colorSpace !== SRGBColorSpace;
        if (I.matrixAutoUpdate === true) {
          I.updateMatrix();
        }
        a.material.uniforms.uvTransform.value.copy(I.matrix);
        if (g !== I || E !== I.version || Q !== A.toneMapping) {
          a.material.needsUpdate = true;
          g = I;
          E = I.version;
          Q = A.toneMapping;
        }
        a.layers.enableAll();
        r.unshift(a, a.geometry, a.material, 0, 0, null);
      }
    },
  };
}
function Bo(A, e, t, n) {
  const i = A.getParameter(A.MAX_VERTEX_ATTRIBS);
  const r = n.isWebGL2 ? null : e.get("OES_vertex_array_object");
  const o = n.isWebGL2 || r !== null;
  const s = {};
  const a = Q(null);
  let B = a;
  let c = false;
  function g(e) {
    if (n.isWebGL2) {
      return A.bindVertexArray(e);
    } else {
      return r.bindVertexArrayOES(e);
    }
  }
  function E(e) {
    if (n.isWebGL2) {
      return A.deleteVertexArray(e);
    } else {
      return r.deleteVertexArrayOES(e);
    }
  }
  function Q(A) {
    const e = [];
    const t = [];
    const n = [];
    for (let A = 0; A < i; A++) {
      e[A] = 0;
      t[A] = 0;
      n[A] = 0;
    }
    return {
      geometry: null,
      program: null,
      wireframe: false,
      newAttributes: e,
      enabledAttributes: t,
      attributeDivisors: n,
      object: A,
      attributes: {},
      index: null,
    };
  }
  function u() {
    const A = B.newAttributes;
    for (let e = 0, t = A.length; e < t; e++) {
      A[e] = 0;
    }
  }
  function l(A) {
    h(A, 0);
  }
  function h(t, i) {
    const r = B.newAttributes;
    const o = B.enabledAttributes;
    const s = B.attributeDivisors;
    r[t] = 1;
    if (o[t] === 0) {
      A.enableVertexAttribArray(t);
      o[t] = 1;
    }
    if (s[t] !== i) {
      (n.isWebGL2 ? A : e.get("ANGLE_instanced_arrays"))[
        n.isWebGL2 ? "vertexAttribDivisor" : "vertexAttribDivisorANGLE"
      ](t, i);
      s[t] = i;
    }
  }
  function w() {
    const e = B.newAttributes;
    const t = B.enabledAttributes;
    for (let n = 0, i = t.length; n < i; n++) {
      if (t[n] !== e[n]) {
        A.disableVertexAttribArray(n);
        t[n] = 0;
      }
    }
  }
  function C(e, t, n, i, r, o, s) {
    if (s === true) {
      A.vertexAttribIPointer(e, t, n, r, o);
    } else {
      A.vertexAttribPointer(e, t, n, i, r, o);
    }
  }
  function I() {
    M();
    c = true;
    if (B !== a) {
      B = a;
      g(B.object);
    }
  }
  function M() {
    a.geometry = null;
    a.program = null;
    a.wireframe = false;
  }
  return {
    setup: function (i, a, E, I, M) {
      let d = false;
      if (o) {
        const e = (function (e, t, i) {
          const o = i.wireframe === true;
          let a = s[e.id];
          if (a === undefined) {
            a = {};
            s[e.id] = a;
          }
          let B = a[t.id];
          if (B === undefined) {
            B = {};
            a[t.id] = B;
          }
          let c = B[o];
          if (c === undefined) {
            c = Q(
              n.isWebGL2 ? A.createVertexArray() : r.createVertexArrayOES(),
            );
            B[o] = c;
          }
          return c;
        })(I, E, a);
        if (B !== e) {
          B = e;
          g(B.object);
        }
        d = (function (A, e, t, n) {
          const i = B.attributes;
          const r = e.attributes;
          let o = 0;
          const s = t.getAttributes();
          for (const e in s) {
            if (s[e].location >= 0) {
              const t = i[e];
              let n = r[e];
              if (n === undefined) {
                if (e === "instanceMatrix" && A.instanceMatrix) {
                  n = A.instanceMatrix;
                }
                if (e === "instanceColor" && A.instanceColor) {
                  n = A.instanceColor;
                }
              }
              if (t === undefined) {
                return true;
              }
              if (t.attribute !== n) {
                return true;
              }
              if (n && t.data !== n.data) {
                return true;
              }
              o++;
            }
          }
          return B.attributesNum !== o || B.index !== n;
        })(i, I, E, M);
        if (d) {
          (function (A, e, t, n) {
            const i = {};
            const r = e.attributes;
            let o = 0;
            const s = t.getAttributes();
            for (const e in s) {
              if (s[e].location >= 0) {
                let t = r[e];
                if (t === undefined) {
                  if (e === "instanceMatrix" && A.instanceMatrix) {
                    t = A.instanceMatrix;
                  }
                  if (e === "instanceColor" && A.instanceColor) {
                    t = A.instanceColor;
                  }
                }
                const n = {
                  attribute: t,
                };
                if (t && t.data) {
                  n.data = t.data;
                }
                i[e] = n;
                o++;
              }
            }
            B.attributes = i;
            B.attributesNum = o;
            B.index = n;
          })(i, I, E, M);
        }
      } else {
        const A = a.wireframe === true;
        if (B.geometry !== I.id || B.program !== E.id || B.wireframe !== A) {
          B.geometry = I.id;
          B.program = E.id;
          B.wireframe = A;
          d = true;
        }
      }
      if (M !== null) {
        t.update(M, A.ELEMENT_ARRAY_BUFFER);
      }
      if (d || c) {
        c = false;
        (function (i, r, o, s) {
          if (
            n.isWebGL2 === false &&
            (i.isInstancedMesh || s.isInstancedBufferGeometry) &&
            e.get("ANGLE_instanced_arrays") === null
          ) {
            return;
          }
          u();
          const a = s.attributes;
          const B = o.getAttributes();
          const c = r.defaultAttributeValues;
          for (const e in B) {
            const r = B[e];
            if (r.location >= 0) {
              let o = a[e];
              if (o === undefined) {
                if (e === "instanceMatrix" && i.instanceMatrix) {
                  o = i.instanceMatrix;
                }
                if (e === "instanceColor" && i.instanceColor) {
                  o = i.instanceColor;
                }
              }
              if (o !== undefined) {
                const e = o.normalized;
                const a = o.itemSize;
                const B = t.get(o);
                if (B === undefined) {
                  continue;
                }
                const c = B.buffer;
                const g = B.type;
                const E = B.bytesPerElement;
                const Q =
                  n.isWebGL2 === true &&
                  (g === A.INT ||
                    g === A.UNSIGNED_INT ||
                    o.gpuType === IntType);
                if (o.isInterleavedBufferAttribute) {
                  const t = o.data;
                  const n = t.stride;
                  const B = o.offset;
                  if (t.isInstancedInterleavedBuffer) {
                    for (let A = 0; A < r.locationSize; A++) {
                      h(r.location + A, t.meshPerAttribute);
                    }
                    if (
                      i.isInstancedMesh !== true &&
                      s._maxInstanceCount === undefined
                    ) {
                      s._maxInstanceCount = t.meshPerAttribute * t.count;
                    }
                  } else {
                    for (let A = 0; A < r.locationSize; A++) {
                      l(r.location + A);
                    }
                  }
                  A.bindBuffer(A.ARRAY_BUFFER, c);
                  for (let A = 0; A < r.locationSize; A++) {
                    C(
                      r.location + A,
                      a / r.locationSize,
                      g,
                      e,
                      n * E,
                      (B + (a / r.locationSize) * A) * E,
                      Q,
                    );
                  }
                } else {
                  if (o.isInstancedBufferAttribute) {
                    for (let A = 0; A < r.locationSize; A++) {
                      h(r.location + A, o.meshPerAttribute);
                    }
                    if (
                      i.isInstancedMesh !== true &&
                      s._maxInstanceCount === undefined
                    ) {
                      s._maxInstanceCount = o.meshPerAttribute * o.count;
                    }
                  } else {
                    for (let A = 0; A < r.locationSize; A++) {
                      l(r.location + A);
                    }
                  }
                  A.bindBuffer(A.ARRAY_BUFFER, c);
                  for (let A = 0; A < r.locationSize; A++) {
                    C(
                      r.location + A,
                      a / r.locationSize,
                      g,
                      e,
                      a * E,
                      (a / r.locationSize) * A * E,
                      Q,
                    );
                  }
                }
              } else if (c !== undefined) {
                const t = c[e];
                if (t !== undefined) {
                  switch (t.length) {
                    case 2:
                      A.vertexAttrib2fv(r.location, t);
                      break;
                    case 3:
                      A.vertexAttrib3fv(r.location, t);
                      break;
                    case 4:
                      A.vertexAttrib4fv(r.location, t);
                      break;
                    default:
                      A.vertexAttrib1fv(r.location, t);
                  }
                }
              }
            }
          }
          w();
        })(i, a, E, I);
        if (M !== null) {
          A.bindBuffer(A.ELEMENT_ARRAY_BUFFER, t.get(M).buffer);
        }
      }
    },
    reset: I,
    resetDefaultState: M,
    dispose: function () {
      I();
      for (const A in s) {
        const e = s[A];
        for (const A in e) {
          const t = e[A];
          for (const A in t) {
            E(t[A].object);
            delete t[A];
          }
          delete e[A];
        }
        delete s[A];
      }
    },
    releaseStatesOfGeometry: function (A) {
      if (s[A.id] === undefined) {
        return;
      }
      const e = s[A.id];
      for (const A in e) {
        const t = e[A];
        for (const A in t) {
          E(t[A].object);
          delete t[A];
        }
        delete e[A];
      }
      delete s[A.id];
    },
    releaseStatesOfProgram: function (A) {
      for (const e in s) {
        const t = s[e];
        if (t[A.id] === undefined) {
          continue;
        }
        const n = t[A.id];
        for (const A in n) {
          E(n[A].object);
          delete n[A];
        }
        delete t[A.id];
      }
    },
    initAttributes: u,
    enableAttribute: l,
    disableUnusedAttributes: w,
  };
}
function co(A, e, t, n) {
  const i = n.isWebGL2;
  let r;
  this.setMode = function (A) {
    r = A;
  };
  this.render = function (e, n) {
    A.drawArrays(r, e, n);
    t.update(n, r, 1);
  };
  this.renderInstances = function (n, o, s) {
    if (s === 0) {
      return;
    }
    let a;
    let B;
    if (i) {
      a = A;
      B = "drawArraysInstanced";
    } else {
      a = e.get("ANGLE_instanced_arrays");
      B = "drawArraysInstancedANGLE";
      if (a === null) {
        console.error(
          "THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.",
        );
        return;
      }
    }
    a[B](r, n, o, s);
    t.update(o, r, s);
  };
}
function go(A, e, t) {
  let n;
  function i(e) {
    if (e === "highp") {
      if (
        A.getShaderPrecisionFormat(A.VERTEX_SHADER, A.HIGH_FLOAT).precision >
          0 &&
        A.getShaderPrecisionFormat(A.FRAGMENT_SHADER, A.HIGH_FLOAT).precision >
          0
      ) {
        return "highp";
      }
      e = "mediump";
    }
    if (
      e === "mediump" &&
      A.getShaderPrecisionFormat(A.VERTEX_SHADER, A.MEDIUM_FLOAT).precision >
        0 &&
      A.getShaderPrecisionFormat(A.FRAGMENT_SHADER, A.MEDIUM_FLOAT).precision >
        0
    ) {
      return "mediump";
    } else {
      return "lowp";
    }
  }
  const r =
    typeof WebGL2RenderingContext != "undefined" &&
    A.constructor.name === "WebGL2RenderingContext";
  let o = t.precision !== undefined ? t.precision : "highp";
  const s = i(o);
  if (s !== o) {
    console.warn(
      "THREE.WebGLRenderer:",
      o,
      "not supported, using",
      s,
      "instead.",
    );
    o = s;
  }
  const a = r || e.has("WEBGL_draw_buffers");
  const B = t.logarithmicDepthBuffer === true;
  const c = A.getParameter(A.MAX_TEXTURE_IMAGE_UNITS);
  const g = A.getParameter(A.MAX_VERTEX_TEXTURE_IMAGE_UNITS);
  const E = A.getParameter(A.MAX_TEXTURE_SIZE);
  const Q = A.getParameter(A.MAX_CUBE_MAP_TEXTURE_SIZE);
  const u = A.getParameter(A.MAX_VERTEX_ATTRIBS);
  const l = A.getParameter(A.MAX_VERTEX_UNIFORM_VECTORS);
  const h = A.getParameter(A.MAX_VARYING_VECTORS);
  const w = A.getParameter(A.MAX_FRAGMENT_UNIFORM_VECTORS);
  const C = g > 0;
  const I = r || e.has("OES_texture_float");
  return {
    isWebGL2: r,
    drawBuffers: a,
    getMaxAnisotropy: function () {
      if (n !== undefined) {
        return n;
      }
      if (e.has("EXT_texture_filter_anisotropic") === true) {
        const t = e.get("EXT_texture_filter_anisotropic");
        n = A.getParameter(t.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      } else {
        n = 0;
      }
      return n;
    },
    getMaxPrecision: i,
    precision: o,
    logarithmicDepthBuffer: B,
    maxTextures: c,
    maxVertexTextures: g,
    maxTextureSize: E,
    maxCubemapSize: Q,
    maxAttributes: u,
    maxVertexUniforms: l,
    maxVaryings: h,
    maxFragmentUniforms: w,
    vertexTextures: C,
    floatFragmentTextures: I,
    floatVertexTextures: C && I,
    maxSamples: r ? A.getParameter(A.MAX_SAMPLES) : 0,
  };
}
function Eo(A) {
  const e = this;
  let t = null;
  let n = 0;
  let i = false;
  let r = false;
  const o = new Plane();
  const s = new Matrix3();
  const a = {
    value: null,
    needsUpdate: false,
  };
  function B(A, t, n, i) {
    const r = A !== null ? A.length : 0;
    let B = null;
    if (r !== 0) {
      B = a.value;
      if (i !== true || B === null) {
        const e = n + r * 4;
        const i = t.matrixWorldInverse;
        s.getNormalMatrix(i);
        if (B === null || B.length < e) {
          B = new Float32Array(e);
        }
        for (let e = 0, t = n; e !== r; ++e, t += 4) {
          o.copy(A[e]).applyMatrix4(i, s);
          o.normal.toArray(B, t);
          B[t + 3] = o.constant;
        }
      }
      a.value = B;
      a.needsUpdate = true;
    }
    e.numPlanes = r;
    e.numIntersection = 0;
    return B;
  }
  this.uniform = a;
  this.numPlanes = 0;
  this.numIntersection = 0;
  this.init = function (A, e) {
    const t = A.length !== 0 || e || n !== 0 || i;
    i = e;
    n = A.length;
    return t;
  };
  this.beginShadows = function () {
    r = true;
    B(null);
  };
  this.endShadows = function () {
    r = false;
  };
  this.setGlobalState = function (A, e) {
    t = B(A, e, 0);
  };
  this.setState = function (o, s, c) {
    const g = o.clippingPlanes;
    const E = o.clipIntersection;
    const Q = o.clipShadows;
    const u = A.get(o);
    if (!i || g === null || g.length === 0 || (r && !Q)) {
      if (r) {
        B(null);
      } else {
        (function () {
          if (a.value !== t) {
            a.value = t;
            a.needsUpdate = n > 0;
          }
          e.numPlanes = n;
          e.numIntersection = 0;
        })();
      }
    } else {
      const A = r ? 0 : n;
      const e = A * 4;
      let i = u.clippingState || null;
      a.value = i;
      i = B(g, s, e, c);
      for (let A = 0; A !== e; ++A) {
        i[A] = t[A];
      }
      u.clippingState = i;
      this.numIntersection = E ? this.numPlanes : 0;
      this.numPlanes += A;
    }
  };
}
function Qo(A) {
  let e = new WeakMap();
  function t(A, e) {
    if (e === EquirectangularReflectionMapping) {
      A.mapping = CubeReflectionMapping;
    } else if (e === EquirectangularRefractionMapping) {
      A.mapping = CubeRefractionMapping;
    }
    return A;
  }
  function n(A) {
    const t = A.target;
    t.removeEventListener("dispose", n);
    const i = e.get(t);
    if (i !== undefined) {
      e.delete(t);
      i.dispose();
    }
  }
  return {
    get: function (i) {
      if (i && i.isTexture && i.isRenderTargetTexture === false) {
        const r = i.mapping;
        if (
          r === EquirectangularReflectionMapping ||
          r === EquirectangularRefractionMapping
        ) {
          if (e.has(i)) {
            return t(e.get(i).texture, i.mapping);
          }
          {
            const r = i.image;
            if (r && r.height > 0) {
              const o = new WebGLCubeRenderTarget(r.height / 2);
              o.fromEquirectangularTexture(A, i);
              e.set(i, o);
              i.addEventListener("dispose", n);
              return t(o.texture, i.mapping);
            }
            return null;
          }
        }
      }
      return i;
    },
    dispose: function () {
      e = new WeakMap();
    },
  };
}
export class OrthographicCamera extends Camera {
  constructor(A = -1, e = 1, t = 1, n = -1, i = 0.1, r = 2000) {
    super();
    this.isOrthographicCamera = true;
    this.type = "OrthographicCamera";
    this.zoom = 1;
    this.view = null;
    this.left = A;
    this.right = e;
    this.top = t;
    this.bottom = n;
    this.near = i;
    this.far = r;
    this.updateProjectionMatrix();
  }
  copy(A, e) {
    super.copy(A, e);
    this.left = A.left;
    this.right = A.right;
    this.top = A.top;
    this.bottom = A.bottom;
    this.near = A.near;
    this.far = A.far;
    this.zoom = A.zoom;
    this.view = A.view === null ? null : Object.assign({}, A.view);
    return this;
  }
  setViewOffset(A, e, t, n, i, r) {
    if (this.view === null) {
      this.view = {
        enabled: true,
        fullWidth: 1,
        fullHeight: 1,
        offsetX: 0,
        offsetY: 0,
        width: 1,
        height: 1,
      };
    }
    this.view.enabled = true;
    this.view.fullWidth = A;
    this.view.fullHeight = e;
    this.view.offsetX = t;
    this.view.offsetY = n;
    this.view.width = i;
    this.view.height = r;
    this.updateProjectionMatrix();
  }
  clearViewOffset() {
    if (this.view !== null) {
      this.view.enabled = false;
    }
    this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const A = (this.right - this.left) / (this.zoom * 2);
    const e = (this.top - this.bottom) / (this.zoom * 2);
    const t = (this.right + this.left) / 2;
    const n = (this.top + this.bottom) / 2;
    let i = t - A;
    let r = t + A;
    let o = n + e;
    let s = n - e;
    if (this.view !== null && this.view.enabled) {
      const A = (this.right - this.left) / this.view.fullWidth / this.zoom;
      const e = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      i += A * this.view.offsetX;
      r = i + A * this.view.width;
      o -= e * this.view.offsetY;
      s = o - e * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(
      i,
      r,
      o,
      s,
      this.near,
      this.far,
      this.coordinateSystem,
    );
    this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(A) {
    const e = super.toJSON(A);
    e.object.zoom = this.zoom;
    e.object.left = this.left;
    e.object.right = this.right;
    e.object.top = this.top;
    e.object.bottom = this.bottom;
    e.object.near = this.near;
    e.object.far = this.far;
    if (this.view !== null) {
      e.object.view = Object.assign({}, this.view);
    }
    return e;
  }
}
const lo = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582];
const ho = new OrthographicCamera();
const wo = new Color();
let Co = null;
const Io = (1 + Math.sqrt(5)) / 2;
const Mo = 1 / Io;
const po = [
  new Vector3(1, 1, 1),
  new Vector3(-1, 1, 1),
  new Vector3(1, 1, -1),
  new Vector3(-1, 1, -1),
  new Vector3(0, Io, Mo),
  new Vector3(0, Io, -Mo),
  new Vector3(Mo, 0, Io),
  new Vector3(-Mo, 0, Io),
  new Vector3(Io, Mo, 0),
  new Vector3(-Io, Mo, 0),
];
export class PMREMGenerator {
  constructor(A) {
    this._renderer = A;
    this._pingPongRenderTarget = null;
    this._lodMax = 0;
    this._cubeSize = 0;
    this._lodPlanes = [];
    this._sizeLods = [];
    this._sigmas = [];
    this._blurMaterial = null;
    this._cubemapMaterial = null;
    this._equirectMaterial = null;
    this._compileMaterial(this._blurMaterial);
  }
  fromScene(A, e = 0, t = 0.1, n = 100) {
    Co = this._renderer.getRenderTarget();
    this._setSize(256);
    const i = this._allocateTargets();
    i.depthBuffer = true;
    this._sceneToCubeUV(A, t, n, i);
    if (e > 0) {
      this._blur(i, 0, 0, e);
    }
    this._applyPMREM(i);
    this._cleanup(i);
    return i;
  }
  fromEquirectangular(A, e = null) {
    return this._fromTexture(A, e);
  }
  fromCubemap(A, e = null) {
    return this._fromTexture(A, e);
  }
  compileCubemapShader() {
    if (this._cubemapMaterial === null) {
      this._cubemapMaterial = Yo();
      this._compileMaterial(this._cubemapMaterial);
    }
  }
  compileEquirectangularShader() {
    if (this._equirectMaterial === null) {
      this._equirectMaterial = Do();
      this._compileMaterial(this._equirectMaterial);
    }
  }
  dispose() {
    this._dispose();
    if (this._cubemapMaterial !== null) {
      this._cubemapMaterial.dispose();
    }
    if (this._equirectMaterial !== null) {
      this._equirectMaterial.dispose();
    }
  }
  _setSize(A) {
    this._lodMax = Math.floor(Math.log2(A));
    this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    if (this._blurMaterial !== null) {
      this._blurMaterial.dispose();
    }
    if (this._pingPongRenderTarget !== null) {
      this._pingPongRenderTarget.dispose();
    }
    for (let A = 0; A < this._lodPlanes.length; A++) {
      this._lodPlanes[A].dispose();
    }
  }
  _cleanup(A) {
    this._renderer.setRenderTarget(Co);
    A.scissorTest = false;
    Fo(A, 0, 0, A.width, A.height);
  }
  _fromTexture(A, e) {
    if (
      A.mapping === CubeReflectionMapping ||
      A.mapping === CubeRefractionMapping
    ) {
      this._setSize(
        A.image.length === 0 ? 16 : A.image[0].width || A.image[0].image.width,
      );
    } else {
      this._setSize(A.image.width / 4);
    }
    Co = this._renderer.getRenderTarget();
    const t = e || this._allocateTargets();
    this._textureToCubeUV(A, t);
    this._applyPMREM(t);
    this._cleanup(t);
    return t;
  }
  _allocateTargets() {
    const A = Math.max(this._cubeSize, 112) * 3;
    const e = this._cubeSize * 4;
    const t = {
      magFilter: LinearFilter,
      minFilter: LinearFilter,
      generateMipmaps: false,
      type: HalfFloatType,
      format: RGBAFormat,
      colorSpace: LinearSRGBColorSpace,
      depthBuffer: false,
    };
    const n = fo(A, e, t);
    if (
      this._pingPongRenderTarget === null ||
      this._pingPongRenderTarget.width !== A ||
      this._pingPongRenderTarget.height !== e
    ) {
      if (this._pingPongRenderTarget !== null) {
        this._dispose();
      }
      this._pingPongRenderTarget = fo(A, e, t);
      const n = this._lodMax;
      var i = (function (A) {
        const e = [];
        const t = [];
        const n = [];
        let i = A;
        const r = A - 4 + 1 + lo.length;
        for (let o = 0; o < r; o++) {
          const r = Math.pow(2, i);
          t.push(r);
          let s = 1 / r;
          if (o > A - 4) {
            s = lo[o - A + 4 - 1];
          } else if (o === 0) {
            s = 0;
          }
          n.push(s);
          const a = 1 / (r - 2);
          const B = -a;
          const c = 1 + a;
          const g = [B, B, c, B, c, c, B, B, c, c, B, c];
          const E = 6;
          const Q = 6;
          const u = 3;
          const l = 2;
          const h = 1;
          const w = new Float32Array(u * Q * E);
          const C = new Float32Array(l * Q * E);
          const I = new Float32Array(h * Q * E);
          for (let A = 0; A < E; A++) {
            const e = ((A % 3) * 2) / 3 - 1;
            const t = A > 2 ? 0 : -1;
            const n = [
              e,
              t,
              0,
              e + 2 / 3,
              t,
              0,
              e + 2 / 3,
              t + 1,
              0,
              e,
              t,
              0,
              e + 2 / 3,
              t + 1,
              0,
              e,
              t + 1,
              0,
            ];
            w.set(n, u * Q * A);
            C.set(g, l * Q * A);
            const i = [A, A, A, A, A, A];
            I.set(i, h * Q * A);
          }
          const M = new BufferGeometry();
          M.setAttribute("position", new BufferAttribute(w, u));
          M.setAttribute("uv", new BufferAttribute(C, l));
          M.setAttribute("faceIndex", new BufferAttribute(I, h));
          e.push(M);
          if (i > 4) {
            i--;
          }
        }
        return {
          lodPlanes: e,
          sizeLods: t,
          sigmas: n,
        };
      })(n);
      this._sizeLods = i.sizeLods;
      this._lodPlanes = i.lodPlanes;
      this._sigmas = i.sigmas;
      this._blurMaterial = (function (A, e, t) {
        const n = new Float32Array(20);
        const i = new Vector3(0, 1, 0);
        return new ShaderMaterial({
          name: "SphericalGaussianBlur",
          defines: {
            n: 20,
            CUBEUV_TEXEL_WIDTH: 1 / e,
            CUBEUV_TEXEL_HEIGHT: 1 / t,
            CUBEUV_MAX_MIP: `${A}.0`,
          },
          uniforms: {
            envMap: {
              value: null,
            },
            samples: {
              value: 1,
            },
            weights: {
              value: n,
            },
            latitudinal: {
              value: false,
            },
            dTheta: {
              value: 0,
            },
            mipInt: {
              value: 0,
            },
            poleAxis: {
              value: i,
            },
          },
          vertexShader:
            "\n\n\t\tprecision mediump float;\n\t\tprecision mediump int;\n\n\t\tattribute float faceIndex;\n\n\t\tvarying vec3 vOutputDirection;\n\n\t\t// RH coordinate system; PMREM face-indexing convention\n\t\tvec3 getDirection( vec2 uv, float face ) {\n\n\t\t\tuv = 2.0 * uv - 1.0;\n\n\t\t\tvec3 direction = vec3( uv, 1.0 );\n\n\t\t\tif ( face == 0.0 ) {\n\n\t\t\t\tdirection = direction.zyx; // ( 1, v, u ) pos x\n\n\t\t\t} else if ( face == 1.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xz *= -1.0; // ( -u, 1, -v ) pos y\n\n\t\t\t} else if ( face == 2.0 ) {\n\n\t\t\t\tdirection.x *= -1.0; // ( -u, v, 1 ) pos z\n\n\t\t\t} else if ( face == 3.0 ) {\n\n\t\t\t\tdirection = direction.zyx;\n\t\t\t\tdirection.xz *= -1.0; // ( -1, v, -u ) neg x\n\n\t\t\t} else if ( face == 4.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xy *= -1.0; // ( -u, -1, v ) neg y\n\n\t\t\t} else if ( face == 5.0 ) {\n\n\t\t\t\tdirection.z *= -1.0; // ( u, v, -1 ) neg z\n\n\t\t\t}\n\n\t\t\treturn direction;\n\n\t\t}\n\n\t\tvoid main() {\n\n\t\t\tvOutputDirection = getDirection( uv, faceIndex );\n\t\t\tgl_Position = vec4( position, 1.0 );\n\n\t\t}\n\t",
          fragmentShader:
            "\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\t\t\tuniform int samples;\n\t\t\tuniform float weights[ n ];\n\t\t\tuniform bool latitudinal;\n\t\t\tuniform float dTheta;\n\t\t\tuniform float mipInt;\n\t\t\tuniform vec3 poleAxis;\n\n\t\t\t#define ENVMAP_TYPE_CUBE_UV\n\t\t\t#include <cube_uv_reflection_fragment>\n\n\t\t\tvec3 getSample( float theta, vec3 axis ) {\n\n\t\t\t\tfloat cosTheta = cos( theta );\n\t\t\t\t// Rodrigues' axis-angle rotation\n\t\t\t\tvec3 sampleDirection = vOutputDirection * cosTheta\n\t\t\t\t\t+ cross( axis, vOutputDirection ) * sin( theta )\n\t\t\t\t\t+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );\n\n\t\t\t\treturn bilinearCubeUV( envMap, sampleDirection, mipInt );\n\n\t\t\t}\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );\n\n\t\t\t\tif ( all( equal( axis, vec3( 0.0 ) ) ) ) {\n\n\t\t\t\t\taxis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );\n\n\t\t\t\t}\n\n\t\t\t\taxis = normalize( axis );\n\n\t\t\t\tgl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t\t\t\tgl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );\n\n\t\t\t\tfor ( int i = 1; i < n; i++ ) {\n\n\t\t\t\t\tif ( i >= samples ) {\n\n\t\t\t\t\t\tbreak;\n\n\t\t\t\t\t}\n\n\t\t\t\t\tfloat theta = dTheta * float( i );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( theta, axis );\n\n\t\t\t\t}\n\n\t\t\t}\n\t\t",
          blending: NoBlending,
          depthTest: false,
          depthWrite: false,
        });
      })(n, A, e);
    }
    return n;
  }
  _compileMaterial(A) {
    const e = new Mesh(this._lodPlanes[0], A);
    this._renderer.compile(e, ho);
  }
  _sceneToCubeUV(A, e, t, n) {
    const i = new PerspectiveCamera(90, 1, e, t);
    const r = [1, -1, 1, 1, 1, 1];
    const o = [1, 1, 1, -1, -1, -1];
    const s = this._renderer;
    const a = s.autoClear;
    const B = s.toneMapping;
    s.getClearColor(wo);
    s.toneMapping = NoToneMapping;
    s.autoClear = false;
    const c = new MeshBasicMaterial({
      name: "PMREM.Background",
      side: BackSide,
      depthWrite: false,
      depthTest: false,
    });
    const g = new Mesh(new BoxGeometry(), c);
    let E = false;
    const Q = A.background;
    if (Q) {
      if (Q.isColor) {
        c.color.copy(Q);
        A.background = null;
        E = true;
      }
    } else {
      c.color.copy(wo);
      E = true;
    }
    for (let e = 0; e < 6; e++) {
      const t = e % 3;
      if (t === 0) {
        i.up.set(0, r[e], 0);
        i.lookAt(o[e], 0, 0);
      } else if (t === 1) {
        i.up.set(0, 0, r[e]);
        i.lookAt(0, o[e], 0);
      } else {
        i.up.set(0, r[e], 0);
        i.lookAt(0, 0, o[e]);
      }
      const a = this._cubeSize;
      Fo(n, t * a, e > 2 ? a : 0, a, a);
      s.setRenderTarget(n);
      if (E) {
        s.render(g, i);
      }
      s.render(A, i);
    }
    g.geometry.dispose();
    g.material.dispose();
    s.toneMapping = B;
    s.autoClear = a;
    A.background = Q;
  }
  _textureToCubeUV(A, e) {
    const t = this._renderer;
    const n =
      A.mapping === CubeReflectionMapping ||
      A.mapping === CubeRefractionMapping;
    if (n) {
      if (this._cubemapMaterial === null) {
        this._cubemapMaterial = Yo();
      }
      this._cubemapMaterial.uniforms.flipEnvMap.value =
        A.isRenderTargetTexture === false ? -1 : 1;
    } else if (this._equirectMaterial === null) {
      this._equirectMaterial = Do();
    }
    const i = n ? this._cubemapMaterial : this._equirectMaterial;
    const r = new Mesh(this._lodPlanes[0], i);
    i.uniforms.envMap.value = A;
    const o = this._cubeSize;
    Fo(e, 0, 0, o * 3, o * 2);
    t.setRenderTarget(e);
    t.render(r, ho);
  }
  _applyPMREM(A) {
    const e = this._renderer;
    const t = e.autoClear;
    e.autoClear = false;
    for (let e = 1; e < this._lodPlanes.length; e++) {
      const t = Math.sqrt(
        this._sigmas[e] * this._sigmas[e] -
          this._sigmas[e - 1] * this._sigmas[e - 1],
      );
      const n = po[(e - 1) % po.length];
      this._blur(A, e - 1, e, t, n);
    }
    e.autoClear = t;
  }
  _blur(A, e, t, n, i) {
    const r = this._pingPongRenderTarget;
    this._halfBlur(A, r, e, t, n, "latitudinal", i);
    this._halfBlur(r, A, t, t, n, "longitudinal", i);
  }
  _halfBlur(A, e, t, n, i, r, o) {
    const s = this._renderer;
    const a = this._blurMaterial;
    if (r !== "latitudinal" && r !== "longitudinal") {
      console.error(
        "blur direction must be either latitudinal or longitudinal!",
      );
    }
    const B = new Mesh(this._lodPlanes[n], a);
    const c = a.uniforms;
    const g = this._sizeLods[t] - 1;
    const E = isFinite(i) ? Math.PI / (g * 2) : (Math.PI * 2) / 39;
    const Q = i / E;
    const u = isFinite(i) ? 1 + Math.floor(Q * 3) : 20;
    if (u > 20) {
      console.warn(
        `sigmaRadians, ${i}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${20}`,
      );
    }
    const l = [];
    let h = 0;
    for (let A = 0; A < 20; ++A) {
      const e = A / Q;
      const t = Math.exp((-e * e) / 2);
      l.push(t);
      if (A === 0) {
        h += t;
      } else if (A < u) {
        h += t * 2;
      }
    }
    for (let A = 0; A < l.length; A++) {
      l[A] = l[A] / h;
    }
    c.envMap.value = A.texture;
    c.samples.value = u;
    c.weights.value = l;
    c.latitudinal.value = r === "latitudinal";
    if (o) {
      c.poleAxis.value = o;
    }
    const w = this._lodMax;
    c.dTheta.value = E;
    c.mipInt.value = w - t;
    const C = this._sizeLods[n];
    Fo(
      e,
      C * 3 * (n > w - 4 ? n - w + 4 : 0),
      (this._cubeSize - C) * 4,
      C * 3,
      C * 2,
    );
    s.setRenderTarget(e);
    s.render(B, ho);
  }
}
function fo(A, e, t) {
  const n = new WebGLRenderTarget(A, e, t);
  n.texture.mapping = CubeUVReflectionMapping;
  n.texture.name = "PMREM.cubeUv";
  n.scissorTest = true;
  return n;
}
function Fo(A, e, t, n, i) {
  A.viewport.set(e, t, n, i);
  A.scissor.set(e, t, n, i);
}
function Do() {
  return new ShaderMaterial({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: {
        value: null,
      },
    },
    vertexShader:
      "\n\n\t\tprecision mediump float;\n\t\tprecision mediump int;\n\n\t\tattribute float faceIndex;\n\n\t\tvarying vec3 vOutputDirection;\n\n\t\t// RH coordinate system; PMREM face-indexing convention\n\t\tvec3 getDirection( vec2 uv, float face ) {\n\n\t\t\tuv = 2.0 * uv - 1.0;\n\n\t\t\tvec3 direction = vec3( uv, 1.0 );\n\n\t\t\tif ( face == 0.0 ) {\n\n\t\t\t\tdirection = direction.zyx; // ( 1, v, u ) pos x\n\n\t\t\t} else if ( face == 1.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xz *= -1.0; // ( -u, 1, -v ) pos y\n\n\t\t\t} else if ( face == 2.0 ) {\n\n\t\t\t\tdirection.x *= -1.0; // ( -u, v, 1 ) pos z\n\n\t\t\t} else if ( face == 3.0 ) {\n\n\t\t\t\tdirection = direction.zyx;\n\t\t\t\tdirection.xz *= -1.0; // ( -1, v, -u ) neg x\n\n\t\t\t} else if ( face == 4.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xy *= -1.0; // ( -u, -1, v ) neg y\n\n\t\t\t} else if ( face == 5.0 ) {\n\n\t\t\t\tdirection.z *= -1.0; // ( u, v, -1 ) neg z\n\n\t\t\t}\n\n\t\t\treturn direction;\n\n\t\t}\n\n\t\tvoid main() {\n\n\t\t\tvOutputDirection = getDirection( uv, faceIndex );\n\t\t\tgl_Position = vec4( position, 1.0 );\n\n\t\t}\n\t",
    fragmentShader:
      "\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\n\t\t\t#include <common>\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 outputDirection = normalize( vOutputDirection );\n\t\t\t\tvec2 uv = equirectUv( outputDirection );\n\n\t\t\t\tgl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );\n\n\t\t\t}\n\t\t",
    blending: NoBlending,
    depthTest: false,
    depthWrite: false,
  });
}
function Yo() {
  return new ShaderMaterial({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: {
        value: null,
      },
      flipEnvMap: {
        value: -1,
      },
    },
    vertexShader:
      "\n\n\t\tprecision mediump float;\n\t\tprecision mediump int;\n\n\t\tattribute float faceIndex;\n\n\t\tvarying vec3 vOutputDirection;\n\n\t\t// RH coordinate system; PMREM face-indexing convention\n\t\tvec3 getDirection( vec2 uv, float face ) {\n\n\t\t\tuv = 2.0 * uv - 1.0;\n\n\t\t\tvec3 direction = vec3( uv, 1.0 );\n\n\t\t\tif ( face == 0.0 ) {\n\n\t\t\t\tdirection = direction.zyx; // ( 1, v, u ) pos x\n\n\t\t\t} else if ( face == 1.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xz *= -1.0; // ( -u, 1, -v ) pos y\n\n\t\t\t} else if ( face == 2.0 ) {\n\n\t\t\t\tdirection.x *= -1.0; // ( -u, v, 1 ) pos z\n\n\t\t\t} else if ( face == 3.0 ) {\n\n\t\t\t\tdirection = direction.zyx;\n\t\t\t\tdirection.xz *= -1.0; // ( -1, v, -u ) neg x\n\n\t\t\t} else if ( face == 4.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xy *= -1.0; // ( -u, -1, v ) neg y\n\n\t\t\t} else if ( face == 5.0 ) {\n\n\t\t\t\tdirection.z *= -1.0; // ( u, v, -1 ) neg z\n\n\t\t\t}\n\n\t\t\treturn direction;\n\n\t\t}\n\n\t\tvoid main() {\n\n\t\t\tvOutputDirection = getDirection( uv, faceIndex );\n\t\t\tgl_Position = vec4( position, 1.0 );\n\n\t\t}\n\t",
    fragmentShader:
      "\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tuniform float flipEnvMap;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform samplerCube envMap;\n\n\t\t\tvoid main() {\n\n\t\t\t\tgl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );\n\n\t\t\t}\n\t\t",
    blending: NoBlending,
    depthTest: false,
    depthWrite: false,
  });
}
function No(A) {
  let e = new WeakMap();
  let t = null;
  function n(A) {
    const t = A.target;
    t.removeEventListener("dispose", n);
    const i = e.get(t);
    if (i !== undefined) {
      e.delete(t);
      i.dispose();
    }
  }
  return {
    get: function (i) {
      if (i && i.isTexture) {
        const r = i.mapping;
        const o =
          r === EquirectangularReflectionMapping ||
          r === EquirectangularRefractionMapping;
        const s = r === CubeReflectionMapping || r === CubeRefractionMapping;
        if (o || s) {
          if (i.isRenderTargetTexture && i.needsPMREMUpdate === true) {
            i.needsPMREMUpdate = false;
            let n = e.get(i);
            if (t === null) {
              t = new PMREMGenerator(A);
            }
            n = o ? t.fromEquirectangular(i, n) : t.fromCubemap(i, n);
            e.set(i, n);
            return n.texture;
          }
          if (e.has(i)) {
            return e.get(i).texture;
          }
          {
            const r = i.image;
            if (
              (o && r && r.height > 0) ||
              (s &&
                r &&
                (function (A) {
                  let e = 0;
                  for (let t = 0; t < 6; t++) {
                    if (A[t] !== undefined) {
                      e++;
                    }
                  }
                  return e === 6;
                })(r))
            ) {
              if (t === null) {
                t = new PMREMGenerator(A);
              }
              const r = o ? t.fromEquirectangular(i) : t.fromCubemap(i);
              e.set(i, r);
              i.addEventListener("dispose", n);
              return r.texture;
            }
            return null;
          }
        }
      }
      return i;
    },
    dispose: function () {
      e = new WeakMap();
      if (t !== null) {
        t.dispose();
        t = null;
      }
    },
  };
}
function yo(A) {
  const e = {};
  function t(t) {
    if (e[t] !== undefined) {
      return e[t];
    }
    let n;
    switch (t) {
      case "WEBGL_depth_texture":
        n =
          A.getExtension("WEBGL_depth_texture") ||
          A.getExtension("MOZ_WEBGL_depth_texture") ||
          A.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        n =
          A.getExtension("EXT_texture_filter_anisotropic") ||
          A.getExtension("MOZ_EXT_texture_filter_anisotropic") ||
          A.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        n =
          A.getExtension("WEBGL_compressed_texture_s3tc") ||
          A.getExtension("MOZ_WEBGL_compressed_texture_s3tc") ||
          A.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        n =
          A.getExtension("WEBGL_compressed_texture_pvrtc") ||
          A.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        n = A.getExtension(t);
    }
    e[t] = n;
    return n;
  }
  return {
    has: function (A) {
      return t(A) !== null;
    },
    init: function (A) {
      if (A.isWebGL2) {
        t("EXT_color_buffer_float");
      } else {
        t("WEBGL_depth_texture");
        t("OES_texture_float");
        t("OES_texture_half_float");
        t("OES_texture_half_float_linear");
        t("OES_standard_derivatives");
        t("OES_element_index_uint");
        t("OES_vertex_array_object");
        t("ANGLE_instanced_arrays");
      }
      t("OES_texture_float_linear");
      t("EXT_color_buffer_half_float");
      t("WEBGL_multisampled_render_to_texture");
    },
    get: function (A) {
      const e = t(A);
      if (e === null) {
        console.warn("THREE.WebGLRenderer: " + A + " extension not supported.");
      }
      return e;
    },
  };
}
function Uo(A, e, t, n) {
  const i = {};
  const r = new WeakMap();
  function o(A) {
    const s = A.target;
    if (s.index !== null) {
      e.remove(s.index);
    }
    for (const A in s.attributes) {
      e.remove(s.attributes[A]);
    }
    for (const A in s.morphAttributes) {
      const t = s.morphAttributes[A];
      for (let A = 0, n = t.length; A < n; A++) {
        e.remove(t[A]);
      }
    }
    s.removeEventListener("dispose", o);
    delete i[s.id];
    const a = r.get(s);
    if (a) {
      e.remove(a);
      r.delete(s);
    }
    n.releaseStatesOfGeometry(s);
    if (s.isInstancedBufferGeometry === true) {
      delete s._maxInstanceCount;
    }
    t.memory.geometries--;
  }
  function s(A) {
    const t = [];
    const n = A.index;
    const i = A.attributes.position;
    let o = 0;
    if (n !== null) {
      const A = n.array;
      o = n.version;
      for (let e = 0, n = A.length; e < n; e += 3) {
        const n = A[e + 0];
        const i = A[e + 1];
        const r = A[e + 2];
        t.push(n, i, i, r, r, n);
      }
    } else {
      const A = i.array;
      o = i.version;
      for (let e = 0, n = A.length / 3 - 1; e < n; e += 3) {
        const A = e + 0;
        const n = e + 1;
        const i = e + 2;
        t.push(A, n, n, i, i, A);
      }
    }
    const s = new (Kt(t) ? Uint32BufferAttribute : Uint16BufferAttribute)(t, 1);
    s.version = o;
    const a = r.get(A);
    if (a) {
      e.remove(a);
    }
    r.set(A, s);
  }
  return {
    get: function (A, e) {
      if (i[e.id] !== true) {
        e.addEventListener("dispose", o);
        i[e.id] = true;
        t.memory.geometries++;
      }
      return e;
    },
    update: function (t) {
      const n = t.attributes;
      for (const t in n) {
        e.update(n[t], A.ARRAY_BUFFER);
      }
      const i = t.morphAttributes;
      for (const t in i) {
        const n = i[t];
        for (let t = 0, i = n.length; t < i; t++) {
          e.update(n[t], A.ARRAY_BUFFER);
        }
      }
    },
    getWireframeAttribute: function (A) {
      const e = r.get(A);
      if (e) {
        const t = A.index;
        if (t !== null && e.version < t.version) {
          s(A);
        }
      } else {
        s(A);
      }
      return r.get(A);
    },
  };
}
function To(A, e, t, n) {
  const i = n.isWebGL2;
  let r;
  let o;
  let s;
  this.setMode = function (A) {
    r = A;
  };
  this.setIndex = function (A) {
    o = A.type;
    s = A.bytesPerElement;
  };
  this.render = function (e, n) {
    A.drawElements(r, n, o, e * s);
    t.update(n, r, 1);
  };
  this.renderInstances = function (n, a, B) {
    if (B === 0) {
      return;
    }
    let c;
    let g;
    if (i) {
      c = A;
      g = "drawElementsInstanced";
    } else {
      c = e.get("ANGLE_instanced_arrays");
      g = "drawElementsInstancedANGLE";
      if (c === null) {
        console.error(
          "THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.",
        );
        return;
      }
    }
    c[g](r, a, o, n * s, B);
    t.update(a, r, B);
  };
}
function xo(A) {
  const e = {
    frame: 0,
    calls: 0,
    triangles: 0,
    points: 0,
    lines: 0,
  };
  return {
    memory: {
      geometries: 0,
      textures: 0,
    },
    render: e,
    programs: null,
    autoReset: true,
    reset: function () {
      e.calls = 0;
      e.triangles = 0;
      e.points = 0;
      e.lines = 0;
    },
    update: function (t, n, i) {
      e.calls++;
      switch (n) {
        case A.TRIANGLES:
          e.triangles += i * (t / 3);
          break;
        case A.LINES:
          e.lines += i * (t / 2);
          break;
        case A.LINE_STRIP:
          e.lines += i * (t - 1);
          break;
        case A.LINE_LOOP:
          e.lines += i * t;
          break;
        case A.POINTS:
          e.points += i * t;
          break;
        default:
          console.error("THREE.WebGLInfo: Unknown draw mode:", n);
      }
    },
  };
}
function Ro(A, e) {
  return A[0] - e[0];
}
function Go(A, e) {
  return Math.abs(e[1]) - Math.abs(A[1]);
}
function bo(A, e, t) {
  const n = {};
  const i = new Float32Array(8);
  const r = new WeakMap();
  const o = new Vector4();
  const s = [];
  for (let A = 0; A < 8; A++) {
    s[A] = [A, 0];
  }
  return {
    update: function (a, B, c) {
      const g = a.morphTargetInfluences;
      if (e.isWebGL2 === true) {
        const n =
          B.morphAttributes.position ||
          B.morphAttributes.normal ||
          B.morphAttributes.color;
        const i = n !== undefined ? n.length : 0;
        let s = r.get(B);
        if (s === undefined || s.count !== i) {
          if (s !== undefined) {
            s.texture.dispose();
          }
          const A = B.morphAttributes.position !== undefined;
          const t = B.morphAttributes.normal !== undefined;
          const n = B.morphAttributes.color !== undefined;
          const a = B.morphAttributes.position || [];
          const c = B.morphAttributes.normal || [];
          const g = B.morphAttributes.color || [];
          let E = 0;
          if (A === true) {
            E = 1;
          }
          if (t === true) {
            E = 2;
          }
          if (n === true) {
            E = 3;
          }
          let Q = B.attributes.position.count * E;
          let u = 1;
          if (Q > e.maxTextureSize) {
            u = Math.ceil(Q / e.maxTextureSize);
            Q = e.maxTextureSize;
          }
          const l = new Float32Array(Q * u * 4 * i);
          const h = new DataArrayTexture(l, Q, u, i);
          h.type = FloatType;
          h.needsUpdate = true;
          const w = E * 4;
          for (let e = 0; e < i; e++) {
            const i = a[e];
            const r = c[e];
            const s = g[e];
            const B = Q * u * 4 * e;
            for (let e = 0; e < i.count; e++) {
              const a = e * w;
              if (A === true) {
                o.fromBufferAttribute(i, e);
                l[B + a + 0] = o.x;
                l[B + a + 1] = o.y;
                l[B + a + 2] = o.z;
                l[B + a + 3] = 0;
              }
              if (t === true) {
                o.fromBufferAttribute(r, e);
                l[B + a + 4] = o.x;
                l[B + a + 5] = o.y;
                l[B + a + 6] = o.z;
                l[B + a + 7] = 0;
              }
              if (n === true) {
                o.fromBufferAttribute(s, e);
                l[B + a + 8] = o.x;
                l[B + a + 9] = o.y;
                l[B + a + 10] = o.z;
                l[B + a + 11] = s.itemSize === 4 ? o.w : 1;
              }
            }
          }
          s = {
            count: i,
            texture: h,
            size: new Vector2(Q, u),
          };
          r.set(B, s);
          B.addEventListener("dispose", function A() {
            h.dispose();
            r.delete(B);
            B.removeEventListener("dispose", A);
          });
        }
        let a = 0;
        for (let A = 0; A < g.length; A++) {
          a += g[A];
        }
        const E = B.morphTargetsRelative ? 1 : 1 - a;
        c.getUniforms().setValue(A, "morphTargetBaseInfluence", E);
        c.getUniforms().setValue(A, "morphTargetInfluences", g);
        c.getUniforms().setValue(A, "morphTargetsTexture", s.texture, t);
        c.getUniforms().setValue(A, "morphTargetsTextureSize", s.size);
      } else {
        const e = g === undefined ? 0 : g.length;
        let t = n[B.id];
        if (t === undefined || t.length !== e) {
          t = [];
          for (let A = 0; A < e; A++) {
            t[A] = [A, 0];
          }
          n[B.id] = t;
        }
        for (let A = 0; A < e; A++) {
          const e = t[A];
          e[0] = A;
          e[1] = g[A];
        }
        t.sort(Go);
        for (let A = 0; A < 8; A++) {
          if (A < e && t[A][1]) {
            s[A][0] = t[A][0];
            s[A][1] = t[A][1];
          } else {
            s[A][0] = Number.MAX_SAFE_INTEGER;
            s[A][1] = 0;
          }
        }
        s.sort(Ro);
        const r = B.morphAttributes.position;
        const o = B.morphAttributes.normal;
        let a = 0;
        for (let A = 0; A < 8; A++) {
          const e = s[A];
          const t = e[0];
          const n = e[1];
          if (t !== Number.MAX_SAFE_INTEGER && n) {
            if (r && B.getAttribute("morphTarget" + A) !== r[t]) {
              B.setAttribute("morphTarget" + A, r[t]);
            }
            if (o && B.getAttribute("morphNormal" + A) !== o[t]) {
              B.setAttribute("morphNormal" + A, o[t]);
            }
            i[A] = n;
            a += n;
          } else {
            if (r && B.hasAttribute("morphTarget" + A) === true) {
              B.deleteAttribute("morphTarget" + A);
            }
            if (o && B.hasAttribute("morphNormal" + A) === true) {
              B.deleteAttribute("morphNormal" + A);
            }
            i[A] = 0;
          }
        }
        const E = B.morphTargetsRelative ? 1 : 1 - a;
        c.getUniforms().setValue(A, "morphTargetBaseInfluence", E);
        c.getUniforms().setValue(A, "morphTargetInfluences", i);
      }
    },
  };
}
function So(A, e, t, n) {
  let i = new WeakMap();
  function r(A) {
    const e = A.target;
    e.removeEventListener("dispose", r);
    t.remove(e.instanceMatrix);
    if (e.instanceColor !== null) {
      t.remove(e.instanceColor);
    }
  }
  return {
    update: function (o) {
      const s = n.render.frame;
      const a = o.geometry;
      const B = e.get(o, a);
      if (i.get(B) !== s) {
        e.update(B);
        i.set(B, s);
      }
      if (o.isInstancedMesh) {
        if (o.hasEventListener("dispose", r) === false) {
          o.addEventListener("dispose", r);
        }
        t.update(o.instanceMatrix, A.ARRAY_BUFFER);
        if (o.instanceColor !== null) {
          t.update(o.instanceColor, A.ARRAY_BUFFER);
        }
      }
      return B;
    },
    dispose: function () {
      i = new WeakMap();
    },
  };
}
const Ho = new Texture();
const vo = new DataArrayTexture();
const ko = new Data3DTexture();
const jo = new CubeTexture();
const Jo = [];
const zo = [];
const Lo = new Float32Array(16);
const Oo = new Float32Array(9);
const Po = new Float32Array(4);
function Vo(A, e, t) {
  const n = A[0];
  if (n <= 0 || n > 0) {
    return A;
  }
  const i = e * t;
  let r = Jo[i];
  if (r === undefined) {
    r = new Float32Array(i);
    Jo[i] = r;
  }
  if (e !== 0) {
    n.toArray(r, 0);
    for (let n = 1, i = 0; n !== e; ++n) {
      i += t;
      A[n].toArray(r, i);
    }
  }
  return r;
}
function Wo(A, e) {
  if (A.length !== e.length) {
    return false;
  }
  for (let t = 0, n = A.length; t < n; t++) {
    if (A[t] !== e[t]) {
      return false;
    }
  }
  return true;
}
function Ko(A, e) {
  for (let t = 0, n = e.length; t < n; t++) {
    A[t] = e[t];
  }
}
function Xo(A, e) {
  let t = zo[e];
  if (t === undefined) {
    t = new Int32Array(e);
    zo[e] = t;
  }
  for (let n = 0; n !== e; ++n) {
    t[n] = A.allocateTextureUnit();
  }
  return t;
}
function _o(A, e) {
  const t = this.cache;
  if (t[0] !== e) {
    A.uniform1f(this.addr, e);
    t[0] = e;
  }
}
function Zo(A, e) {
  const t = this.cache;
  if (e.x !== undefined) {
    if (t[0] !== e.x || t[1] !== e.y) {
      A.uniform2f(this.addr, e.x, e.y);
      t[0] = e.x;
      t[1] = e.y;
    }
  } else {
    if (Wo(t, e)) {
      return;
    }
    A.uniform2fv(this.addr, e);
    Ko(t, e);
  }
}
function qo(A, e) {
  const t = this.cache;
  if (e.x !== undefined) {
    if (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) {
      A.uniform3f(this.addr, e.x, e.y, e.z);
      t[0] = e.x;
      t[1] = e.y;
      t[2] = e.z;
    }
  } else if (e.r !== undefined) {
    if (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) {
      A.uniform3f(this.addr, e.r, e.g, e.b);
      t[0] = e.r;
      t[1] = e.g;
      t[2] = e.b;
    }
  } else {
    if (Wo(t, e)) {
      return;
    }
    A.uniform3fv(this.addr, e);
    Ko(t, e);
  }
}
function $o(A, e) {
  const t = this.cache;
  if (e.x !== undefined) {
    if (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) {
      A.uniform4f(this.addr, e.x, e.y, e.z, e.w);
      t[0] = e.x;
      t[1] = e.y;
      t[2] = e.z;
      t[3] = e.w;
    }
  } else {
    if (Wo(t, e)) {
      return;
    }
    A.uniform4fv(this.addr, e);
    Ko(t, e);
  }
}
function As(A, e) {
  const t = this.cache;
  const n = e.elements;
  if (n === undefined) {
    if (Wo(t, e)) {
      return;
    }
    A.uniformMatrix2fv(this.addr, false, e);
    Ko(t, e);
  } else {
    if (Wo(t, n)) {
      return;
    }
    Po.set(n);
    A.uniformMatrix2fv(this.addr, false, Po);
    Ko(t, n);
  }
}
function es(A, e) {
  const t = this.cache;
  const n = e.elements;
  if (n === undefined) {
    if (Wo(t, e)) {
      return;
    }
    A.uniformMatrix3fv(this.addr, false, e);
    Ko(t, e);
  } else {
    if (Wo(t, n)) {
      return;
    }
    Oo.set(n);
    A.uniformMatrix3fv(this.addr, false, Oo);
    Ko(t, n);
  }
}
function ts(A, e) {
  const t = this.cache;
  const n = e.elements;
  if (n === undefined) {
    if (Wo(t, e)) {
      return;
    }
    A.uniformMatrix4fv(this.addr, false, e);
    Ko(t, e);
  } else {
    if (Wo(t, n)) {
      return;
    }
    Lo.set(n);
    A.uniformMatrix4fv(this.addr, false, Lo);
    Ko(t, n);
  }
}
function ns(A, e) {
  const t = this.cache;
  if (t[0] !== e) {
    A.uniform1i(this.addr, e);
    t[0] = e;
  }
}
function is(A, e) {
  const t = this.cache;
  if (e.x !== undefined) {
    if (t[0] !== e.x || t[1] !== e.y) {
      A.uniform2i(this.addr, e.x, e.y);
      t[0] = e.x;
      t[1] = e.y;
    }
  } else {
    if (Wo(t, e)) {
      return;
    }
    A.uniform2iv(this.addr, e);
    Ko(t, e);
  }
}
function rs(A, e) {
  const t = this.cache;
  if (e.x !== undefined) {
    if (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) {
      A.uniform3i(this.addr, e.x, e.y, e.z);
      t[0] = e.x;
      t[1] = e.y;
      t[2] = e.z;
    }
  } else {
    if (Wo(t, e)) {
      return;
    }
    A.uniform3iv(this.addr, e);
    Ko(t, e);
  }
}
function os(A, e) {
  const t = this.cache;
  if (e.x !== undefined) {
    if (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) {
      A.uniform4i(this.addr, e.x, e.y, e.z, e.w);
      t[0] = e.x;
      t[1] = e.y;
      t[2] = e.z;
      t[3] = e.w;
    }
  } else {
    if (Wo(t, e)) {
      return;
    }
    A.uniform4iv(this.addr, e);
    Ko(t, e);
  }
}
function ss(A, e) {
  const t = this.cache;
  if (t[0] !== e) {
    A.uniform1ui(this.addr, e);
    t[0] = e;
  }
}
function as(A, e) {
  const t = this.cache;
  if (e.x !== undefined) {
    if (t[0] !== e.x || t[1] !== e.y) {
      A.uniform2ui(this.addr, e.x, e.y);
      t[0] = e.x;
      t[1] = e.y;
    }
  } else {
    if (Wo(t, e)) {
      return;
    }
    A.uniform2uiv(this.addr, e);
    Ko(t, e);
  }
}
function Bs(A, e) {
  const t = this.cache;
  if (e.x !== undefined) {
    if (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) {
      A.uniform3ui(this.addr, e.x, e.y, e.z);
      t[0] = e.x;
      t[1] = e.y;
      t[2] = e.z;
    }
  } else {
    if (Wo(t, e)) {
      return;
    }
    A.uniform3uiv(this.addr, e);
    Ko(t, e);
  }
}
function cs(A, e) {
  const t = this.cache;
  if (e.x !== undefined) {
    if (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) {
      A.uniform4ui(this.addr, e.x, e.y, e.z, e.w);
      t[0] = e.x;
      t[1] = e.y;
      t[2] = e.z;
      t[3] = e.w;
    }
  } else {
    if (Wo(t, e)) {
      return;
    }
    A.uniform4uiv(this.addr, e);
    Ko(t, e);
  }
}
function gs(A, e, t) {
  const n = this.cache;
  const i = t.allocateTextureUnit();
  if (n[0] !== i) {
    A.uniform1i(this.addr, i);
    n[0] = i;
  }
  t.setTexture2D(e || Ho, i);
}
function Es(A, e, t) {
  const n = this.cache;
  const i = t.allocateTextureUnit();
  if (n[0] !== i) {
    A.uniform1i(this.addr, i);
    n[0] = i;
  }
  t.setTexture3D(e || ko, i);
}
function Qs(A, e, t) {
  const n = this.cache;
  const i = t.allocateTextureUnit();
  if (n[0] !== i) {
    A.uniform1i(this.addr, i);
    n[0] = i;
  }
  t.setTextureCube(e || jo, i);
}
function us(A, e, t) {
  const n = this.cache;
  const i = t.allocateTextureUnit();
  if (n[0] !== i) {
    A.uniform1i(this.addr, i);
    n[0] = i;
  }
  t.setTexture2DArray(e || vo, i);
}
function ls(A, e) {
  A.uniform1fv(this.addr, e);
}
function hs(A, e) {
  const t = Vo(e, this.size, 2);
  A.uniform2fv(this.addr, t);
}
function ws(A, e) {
  const t = Vo(e, this.size, 3);
  A.uniform3fv(this.addr, t);
}
function Cs(A, e) {
  const t = Vo(e, this.size, 4);
  A.uniform4fv(this.addr, t);
}
function Is(A, e) {
  const t = Vo(e, this.size, 4);
  A.uniformMatrix2fv(this.addr, false, t);
}
function Ms(A, e) {
  const t = Vo(e, this.size, 9);
  A.uniformMatrix3fv(this.addr, false, t);
}
function ds(A, e) {
  const t = Vo(e, this.size, 16);
  A.uniformMatrix4fv(this.addr, false, t);
}
function ps(A, e) {
  A.uniform1iv(this.addr, e);
}
function ms(A, e) {
  A.uniform2iv(this.addr, e);
}
function fs(A, e) {
  A.uniform3iv(this.addr, e);
}
function Fs(A, e) {
  A.uniform4iv(this.addr, e);
}
function Ds(A, e) {
  A.uniform1uiv(this.addr, e);
}
function Ys(A, e) {
  A.uniform2uiv(this.addr, e);
}
function Ns(A, e) {
  A.uniform3uiv(this.addr, e);
}
function ys(A, e) {
  A.uniform4uiv(this.addr, e);
}
function Us(A, e, t) {
  const n = this.cache;
  const i = e.length;
  const r = Xo(t, i);
  if (!Wo(n, r)) {
    A.uniform1iv(this.addr, r);
    Ko(n, r);
  }
  for (let A = 0; A !== i; ++A) {
    t.setTexture2D(e[A] || Ho, r[A]);
  }
}
function Ts(A, e, t) {
  const n = this.cache;
  const i = e.length;
  const r = Xo(t, i);
  if (!Wo(n, r)) {
    A.uniform1iv(this.addr, r);
    Ko(n, r);
  }
  for (let A = 0; A !== i; ++A) {
    t.setTexture3D(e[A] || ko, r[A]);
  }
}
function xs(A, e, t) {
  const n = this.cache;
  const i = e.length;
  const r = Xo(t, i);
  if (!Wo(n, r)) {
    A.uniform1iv(this.addr, r);
    Ko(n, r);
  }
  for (let A = 0; A !== i; ++A) {
    t.setTextureCube(e[A] || jo, r[A]);
  }
}
function Rs(A, e, t) {
  const n = this.cache;
  const i = e.length;
  const r = Xo(t, i);
  if (!Wo(n, r)) {
    A.uniform1iv(this.addr, r);
    Ko(n, r);
  }
  for (let A = 0; A !== i; ++A) {
    t.setTexture2DArray(e[A] || vo, r[A]);
  }
}
class Gs {
  constructor(A, e, t) {
    this.id = A;
    this.addr = t;
    this.cache = [];
    this.setValue = (function (A) {
      switch (A) {
        case 5126:
          return _o;
        case 35664:
          return Zo;
        case 35665:
          return qo;
        case 35666:
          return $o;
        case 35674:
          return As;
        case 35675:
          return es;
        case 35676:
          return ts;
        case 5124:
        case 35670:
          return ns;
        case 35667:
        case 35671:
          return is;
        case 35668:
        case 35672:
          return rs;
        case 35669:
        case 35673:
          return os;
        case 5125:
          return ss;
        case 36294:
          return as;
        case 36295:
          return Bs;
        case 36296:
          return cs;
        case 35678:
        case 36198:
        case 36298:
        case 36306:
        case 35682:
          return gs;
        case 35679:
        case 36299:
        case 36307:
          return Es;
        case 35680:
        case 36300:
        case 36308:
        case 36293:
          return Qs;
        case 36289:
        case 36303:
        case 36311:
        case 36292:
          return us;
      }
    })(e.type);
  }
}
class bs {
  constructor(A, e, t) {
    this.id = A;
    this.addr = t;
    this.cache = [];
    this.size = e.size;
    this.setValue = (function (A) {
      switch (A) {
        case 5126:
          return ls;
        case 35664:
          return hs;
        case 35665:
          return ws;
        case 35666:
          return Cs;
        case 35674:
          return Is;
        case 35675:
          return Ms;
        case 35676:
          return ds;
        case 5124:
        case 35670:
          return ps;
        case 35667:
        case 35671:
          return ms;
        case 35668:
        case 35672:
          return fs;
        case 35669:
        case 35673:
          return Fs;
        case 5125:
          return Ds;
        case 36294:
          return Ys;
        case 36295:
          return Ns;
        case 36296:
          return ys;
        case 35678:
        case 36198:
        case 36298:
        case 36306:
        case 35682:
          return Us;
        case 35679:
        case 36299:
        case 36307:
          return Ts;
        case 35680:
        case 36300:
        case 36308:
        case 36293:
          return xs;
        case 36289:
        case 36303:
        case 36311:
        case 36292:
          return Rs;
      }
    })(e.type);
  }
}
class Ss {
  constructor(A) {
    this.id = A;
    this.seq = [];
    this.map = {};
  }
  setValue(A, e, t) {
    const n = this.seq;
    for (let i = 0, r = n.length; i !== r; ++i) {
      const r = n[i];
      r.setValue(A, e[r.id], t);
    }
  }
}
const Hs = /(\w+)(\])?(\[|\.)?/g;
function vs(A, e) {
  A.seq.push(e);
  A.map[e.id] = e;
}
function ks(A, e, t) {
  const n = A.name;
  const i = n.length;
  for (Hs.lastIndex = 0; ;) {
    const r = Hs.exec(n);
    const o = Hs.lastIndex;
    let s = r[1];
    const a = r[2] === "]";
    const B = r[3];
    if (a) {
      s |= 0;
    }
    if (B === undefined || (B === "[" && o + 2 === i)) {
      vs(t, B === undefined ? new Gs(s, A, e) : new bs(s, A, e));
      break;
    }
    {
      let A = t.map[s];
      if (A === undefined) {
        A = new Ss(s);
        vs(t, A);
      }
      t = A;
    }
  }
}
class js {
  constructor(A, e) {
    this.seq = [];
    this.map = {};
    const t = A.getProgramParameter(e, A.ACTIVE_UNIFORMS);
    for (let n = 0; n < t; ++n) {
      const t = A.getActiveUniform(e, n);
      ks(t, A.getUniformLocation(e, t.name), this);
    }
  }
  setValue(A, e, t, n) {
    const i = this.map[e];
    if (i !== undefined) {
      i.setValue(A, t, n);
    }
  }
  setOptional(A, e, t) {
    const n = e[t];
    if (n !== undefined) {
      this.setValue(A, t, n);
    }
  }
  static upload(A, e, t, n) {
    for (let i = 0, r = e.length; i !== r; ++i) {
      const r = e[i];
      const o = t[r.id];
      if (o.needsUpdate !== false) {
        r.setValue(A, o.value, n);
      }
    }
  }
  static seqWithValue(A, e) {
    const t = [];
    for (let n = 0, i = A.length; n !== i; ++n) {
      const i = A[n];
      if (i.id in e) {
        t.push(i);
      }
    }
    return t;
  }
}
function Js(A, e, t) {
  const n = A.createShader(e);
  A.shaderSource(n, t);
  A.compileShader(n);
  return n;
}
let zs = 0;
function Ls(A, e, t) {
  const n = A.getShaderParameter(e, A.COMPILE_STATUS);
  const i = A.getShaderInfoLog(e).trim();
  if (n && i === "") {
    return "";
  }
  const r = /ERROR: 0:(\d+)/.exec(i);
  if (r) {
    const n = parseInt(r[1]);
    return (
      t.toUpperCase() +
      "\n\n" +
      i +
      "\n\n" +
      (function (A, e) {
        const t = A.split("\n");
        const n = [];
        const i = Math.max(e - 6, 0);
        const r = Math.min(e + 6, t.length);
        for (let A = i; A < r; A++) {
          const i = A + 1;
          n.push(`${i === e ? ">" : " "} ${i}: ${t[A]}`);
        }
        return n.join("\n");
      })(A.getShaderSource(e), n)
    );
  }
  return i;
}
function Os(A, e) {
  const t = (function (A) {
    switch (A) {
      case LinearSRGBColorSpace:
        return ["Linear", "( value )"];
      case SRGBColorSpace:
        return ["sRGB", "( value )"];
      default:
        console.warn("THREE.WebGLProgram: Unsupported color space:", A);
        return ["Linear", "( value )"];
    }
  })(e);
  return "vec4 " + A + "( vec4 value ) { return LinearTo" + t[0] + t[1] + "; }";
}
function Ps(A, e) {
  let t;
  switch (e) {
    case LinearToneMapping:
      t = "Linear";
      break;
    case ReinhardToneMapping:
      t = "Reinhard";
      break;
    case CineonToneMapping:
      t = "OptimizedCineon";
      break;
    case ACESFilmicToneMapping:
      t = "ACESFilmic";
      break;
    case CustomToneMapping:
      t = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e);
      t = "Linear";
  }
  return (
    "vec3 " + A + "( vec3 color ) { return " + t + "ToneMapping( color ); }"
  );
}
function Vs(A) {
  return A !== "";
}
function Ws(A, e) {
  const t =
    e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return A.replace(/NUM_DIR_LIGHTS/g, e.numDirLights)
    .replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights)
    .replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps)
    .replace(/NUM_SPOT_LIGHT_COORDS/g, t)
    .replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights)
    .replace(/NUM_POINT_LIGHTS/g, e.numPointLights)
    .replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights)
    .replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows)
    .replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps)
    .replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows)
    .replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
}
function Ks(A, e) {
  return A.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(
    /UNION_CLIPPING_PLANES/g,
    e.numClippingPlanes - e.numClipIntersection,
  );
}
const Xs = /^[ \t]*#include +<([\w\d./]+)>/gm;
function _s(A) {
  return A.replace(Xs, Zs);
}
function Zs(A, e) {
  const t = ShaderChunk[e];
  if (t === undefined) {
    throw new Error("Can not resolve #include <" + e + ">");
  }
  return _s(t);
}
const qs =
  /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function $s(A) {
  return A.replace(qs, Aa);
}
function Aa(A, e, t, n) {
  let i = "";
  for (let A = parseInt(e); A < parseInt(t); A++) {
    i += n
      .replace(/\[\s*i\s*\]/g, "[ " + A + " ]")
      .replace(/UNROLLED_LOOP_INDEX/g, A);
  }
  return i;
}
function ea(A) {
  let e =
    "precision " + A.precision + " float;\nprecision " + A.precision + " int;";
  if (A.precision === "highp") {
    e += "\n#define HIGH_PRECISION";
  } else if (A.precision === "mediump") {
    e += "\n#define MEDIUM_PRECISION";
  } else if (A.precision === "lowp") {
    e += "\n#define LOW_PRECISION";
  }
  return e;
}
function ta(A, e, t, n) {
  const i = A.getContext();
  const r = t.defines;
  let o = t.vertexShader;
  let s = t.fragmentShader;
  const a = (function (A) {
    let e = "SHADOWMAP_TYPE_BASIC";
    if (A.shadowMapType === PCFShadowMap) {
      e = "SHADOWMAP_TYPE_PCF";
    } else if (A.shadowMapType === PCFSoftShadowMap) {
      e = "SHADOWMAP_TYPE_PCF_SOFT";
    } else if (A.shadowMapType === VSMShadowMap) {
      e = "SHADOWMAP_TYPE_VSM";
    }
    return e;
  })(t);
  const B = (function (A) {
    let e = "ENVMAP_TYPE_CUBE";
    if (A.envMap) {
      switch (A.envMapMode) {
        case CubeReflectionMapping:
        case CubeRefractionMapping:
          e = "ENVMAP_TYPE_CUBE";
          break;
        case CubeUVReflectionMapping:
          e = "ENVMAP_TYPE_CUBE_UV";
      }
    }
    return e;
  })(t);
  const c = (function (A) {
    let e = "ENVMAP_MODE_REFLECTION";
    if (A.envMap) {
      switch (A.envMapMode) {
        case CubeRefractionMapping:
          e = "ENVMAP_MODE_REFRACTION";
      }
    }
    return e;
  })(t);
  const g = (function (A) {
    let e = "ENVMAP_BLENDING_NONE";
    if (A.envMap) {
      switch (A.combine) {
        case MultiplyOperation:
          e = "ENVMAP_BLENDING_MULTIPLY";
          break;
        case MixOperation:
          e = "ENVMAP_BLENDING_MIX";
          break;
        case AddOperation:
          e = "ENVMAP_BLENDING_ADD";
      }
    }
    return e;
  })(t);
  const E = (function (A) {
    const e = A.envMapCubeUVHeight;
    if (e === null) {
      return null;
    }
    const t = Math.log2(e) - 2;
    const n = 1 / e;
    return {
      texelWidth: 1 / (Math.max(Math.pow(2, t), 112) * 3),
      texelHeight: n,
      maxMip: t,
    };
  })(t);
  const h = t.isWebGL2
    ? ""
    : (function (A) {
        return [
          A.extensionDerivatives ||
          A.envMapCubeUVHeight ||
          A.bumpMap ||
          A.normalMapTangentSpace ||
          A.clearcoatNormalMap ||
          A.flatShading ||
          A.shaderID === "physical"
            ? "#extension GL_OES_standard_derivatives : enable"
            : "",
          (A.extensionFragDepth || A.logarithmicDepthBuffer) &&
          A.rendererExtensionFragDepth
            ? "#extension GL_EXT_frag_depth : enable"
            : "",
          A.extensionDrawBuffers && A.rendererExtensionDrawBuffers
            ? "#extension GL_EXT_draw_buffers : require"
            : "",
          (A.extensionShaderTextureLOD || A.envMap || A.transmission) &&
          A.rendererExtensionShaderTextureLod
            ? "#extension GL_EXT_shader_texture_lod : enable"
            : "",
        ]
          .filter(Vs)
          .join("\n");
      })(t);
  const w = (function (A) {
    const e = [];
    for (const t in A) {
      const n = A[t];
      if (n !== false) {
        e.push("#define " + t + " " + n);
      }
    }
    return e.join("\n");
  })(r);
  const C = i.createProgram();
  let I;
  let M;
  let d = t.glslVersion ? "#version " + t.glslVersion + "\n" : "";
  if (t.isRawShaderMaterial) {
    I = [
      "#define SHADER_TYPE " + t.shaderType,
      "#define SHADER_NAME " + t.shaderName,
      w,
    ]
      .filter(Vs)
      .join("\n");
    if (I.length > 0) {
      I += "\n";
    }
    M = [
      h,
      "#define SHADER_TYPE " + t.shaderType,
      "#define SHADER_NAME " + t.shaderName,
      w,
    ]
      .filter(Vs)
      .join("\n");
    if (M.length > 0) {
      M += "\n";
    }
  } else {
    I = [
      ea(t),
      "#define SHADER_TYPE " + t.shaderType,
      "#define SHADER_NAME " + t.shaderName,
      w,
      t.instancing ? "#define USE_INSTANCING" : "",
      t.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
      t.useFog && t.fog ? "#define USE_FOG" : "",
      t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
      t.map ? "#define USE_MAP" : "",
      t.envMap ? "#define USE_ENVMAP" : "",
      t.envMap ? "#define " + c : "",
      t.lightMap ? "#define USE_LIGHTMAP" : "",
      t.aoMap ? "#define USE_AOMAP" : "",
      t.bumpMap ? "#define USE_BUMPMAP" : "",
      t.normalMap ? "#define USE_NORMALMAP" : "",
      t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
      t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
      t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
      t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
      t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
      t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
      t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
      t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
      t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
      t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
      t.specularMap ? "#define USE_SPECULARMAP" : "",
      t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
      t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
      t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
      t.metalnessMap ? "#define USE_METALNESSMAP" : "",
      t.alphaMap ? "#define USE_ALPHAMAP" : "",
      t.transmission ? "#define USE_TRANSMISSION" : "",
      t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
      t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
      t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
      t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
      t.mapUv ? "#define MAP_UV " + t.mapUv : "",
      t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "",
      t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "",
      t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "",
      t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "",
      t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "",
      t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "",
      t.displacementMapUv
        ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv
        : "",
      t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "",
      t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "",
      t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "",
      t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "",
      t.clearcoatNormalMapUv
        ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv
        : "",
      t.clearcoatRoughnessMapUv
        ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv
        : "",
      t.iridescenceMapUv
        ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv
        : "",
      t.iridescenceThicknessMapUv
        ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv
        : "",
      t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "",
      t.sheenRoughnessMapUv
        ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv
        : "",
      t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "",
      t.specularColorMapUv
        ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv
        : "",
      t.specularIntensityMapUv
        ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv
        : "",
      t.transmissionMapUv
        ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv
        : "",
      t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "",
      t.vertexTangents ? "#define USE_TANGENT" : "",
      t.vertexColors ? "#define USE_COLOR" : "",
      t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
      t.vertexUv1s ? "#define USE_UV1" : "",
      t.vertexUv2s ? "#define USE_UV2" : "",
      t.vertexUv3s ? "#define USE_UV3" : "",
      t.pointsUvs ? "#define USE_POINTS_UV" : "",
      t.flatShading ? "#define FLAT_SHADED" : "",
      t.skinning ? "#define USE_SKINNING" : "",
      t.morphTargets ? "#define USE_MORPHTARGETS" : "",
      t.morphNormals && t.flatShading === false
        ? "#define USE_MORPHNORMALS"
        : "",
      t.morphColors && t.isWebGL2 ? "#define USE_MORPHCOLORS" : "",
      t.morphTargetsCount > 0 && t.isWebGL2
        ? "#define MORPHTARGETS_TEXTURE"
        : "",
      t.morphTargetsCount > 0 && t.isWebGL2
        ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride
        : "",
      t.morphTargetsCount > 0 && t.isWebGL2
        ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount
        : "",
      t.doubleSided ? "#define DOUBLE_SIDED" : "",
      t.flipSided ? "#define FLIP_SIDED" : "",
      t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
      t.shadowMapEnabled ? "#define " + a : "",
      t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
      t.useLegacyLights ? "#define LEGACY_LIGHTS" : "",
      t.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
      t.logarithmicDepthBuffer && t.rendererExtensionFragDepth
        ? "#define USE_LOGDEPTHBUF_EXT"
        : "",
      "uniform mat4 modelMatrix;",
      "uniform mat4 modelViewMatrix;",
      "uniform mat4 projectionMatrix;",
      "uniform mat4 viewMatrix;",
      "uniform mat3 normalMatrix;",
      "uniform vec3 cameraPosition;",
      "uniform bool isOrthographic;",
      "#ifdef USE_INSTANCING",
      "\tattribute mat4 instanceMatrix;",
      "#endif",
      "#ifdef USE_INSTANCING_COLOR",
      "\tattribute vec3 instanceColor;",
      "#endif",
      "attribute vec3 position;",
      "attribute vec3 normal;",
      "attribute vec2 uv;",
      "#ifdef USE_UV1",
      "\tattribute vec2 uv1;",
      "#endif",
      "#ifdef USE_UV2",
      "\tattribute vec2 uv2;",
      "#endif",
      "#ifdef USE_UV3",
      "\tattribute vec2 uv3;",
      "#endif",
      "#ifdef USE_TANGENT",
      "\tattribute vec4 tangent;",
      "#endif",
      "#if defined( USE_COLOR_ALPHA )",
      "\tattribute vec4 color;",
      "#elif defined( USE_COLOR )",
      "\tattribute vec3 color;",
      "#endif",
      "#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )",
      "\tattribute vec3 morphTarget0;",
      "\tattribute vec3 morphTarget1;",
      "\tattribute vec3 morphTarget2;",
      "\tattribute vec3 morphTarget3;",
      "\t#ifdef USE_MORPHNORMALS",
      "\t\tattribute vec3 morphNormal0;",
      "\t\tattribute vec3 morphNormal1;",
      "\t\tattribute vec3 morphNormal2;",
      "\t\tattribute vec3 morphNormal3;",
      "\t#else",
      "\t\tattribute vec3 morphTarget4;",
      "\t\tattribute vec3 morphTarget5;",
      "\t\tattribute vec3 morphTarget6;",
      "\t\tattribute vec3 morphTarget7;",
      "\t#endif",
      "#endif",
      "#ifdef USE_SKINNING",
      "\tattribute vec4 skinIndex;",
      "\tattribute vec4 skinWeight;",
      "#endif",
      "\n",
    ]
      .filter(Vs)
      .join("\n");
    M = [
      h,
      ea(t),
      "#define SHADER_TYPE " + t.shaderType,
      "#define SHADER_NAME " + t.shaderName,
      w,
      t.useFog && t.fog ? "#define USE_FOG" : "",
      t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
      t.map ? "#define USE_MAP" : "",
      t.matcap ? "#define USE_MATCAP" : "",
      t.envMap ? "#define USE_ENVMAP" : "",
      t.envMap ? "#define " + B : "",
      t.envMap ? "#define " + c : "",
      t.envMap ? "#define " + g : "",
      E ? "#define CUBEUV_TEXEL_WIDTH " + E.texelWidth : "",
      E ? "#define CUBEUV_TEXEL_HEIGHT " + E.texelHeight : "",
      E ? "#define CUBEUV_MAX_MIP " + E.maxMip + ".0" : "",
      t.lightMap ? "#define USE_LIGHTMAP" : "",
      t.aoMap ? "#define USE_AOMAP" : "",
      t.bumpMap ? "#define USE_BUMPMAP" : "",
      t.normalMap ? "#define USE_NORMALMAP" : "",
      t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
      t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
      t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
      t.anisotropy ? "#define USE_ANISOTROPY" : "",
      t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
      t.clearcoat ? "#define USE_CLEARCOAT" : "",
      t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
      t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
      t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
      t.iridescence ? "#define USE_IRIDESCENCE" : "",
      t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
      t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
      t.specularMap ? "#define USE_SPECULARMAP" : "",
      t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
      t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
      t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
      t.metalnessMap ? "#define USE_METALNESSMAP" : "",
      t.alphaMap ? "#define USE_ALPHAMAP" : "",
      t.alphaTest ? "#define USE_ALPHATEST" : "",
      t.sheen ? "#define USE_SHEEN" : "",
      t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
      t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
      t.transmission ? "#define USE_TRANSMISSION" : "",
      t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
      t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
      t.vertexTangents ? "#define USE_TANGENT" : "",
      t.vertexColors || t.instancingColor ? "#define USE_COLOR" : "",
      t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
      t.vertexUv1s ? "#define USE_UV1" : "",
      t.vertexUv2s ? "#define USE_UV2" : "",
      t.vertexUv3s ? "#define USE_UV3" : "",
      t.pointsUvs ? "#define USE_POINTS_UV" : "",
      t.gradientMap ? "#define USE_GRADIENTMAP" : "",
      t.flatShading ? "#define FLAT_SHADED" : "",
      t.doubleSided ? "#define DOUBLE_SIDED" : "",
      t.flipSided ? "#define FLIP_SIDED" : "",
      t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
      t.shadowMapEnabled ? "#define " + a : "",
      t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
      t.useLegacyLights ? "#define LEGACY_LIGHTS" : "",
      t.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
      t.logarithmicDepthBuffer && t.rendererExtensionFragDepth
        ? "#define USE_LOGDEPTHBUF_EXT"
        : "",
      "uniform mat4 viewMatrix;",
      "uniform vec3 cameraPosition;",
      "uniform bool isOrthographic;",
      t.toneMapping !== NoToneMapping ? "#define TONE_MAPPING" : "",
      t.toneMapping !== NoToneMapping
        ? ShaderChunk.tonemapping_pars_fragment
        : "",
      t.toneMapping !== NoToneMapping ? Ps("toneMapping", t.toneMapping) : "",
      t.dithering ? "#define DITHERING" : "",
      t.opaque ? "#define OPAQUE" : "",
      ShaderChunk.encodings_pars_fragment,
      Os("linearToOutputTexel", t.outputColorSpace),
      t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "",
      "\n",
    ]
      .filter(Vs)
      .join("\n");
  }
  o = _s(o);
  o = Ws(o, t);
  o = Ks(o, t);
  s = _s(s);
  s = Ws(s, t);
  s = Ks(s, t);
  o = $s(o);
  s = $s(s);
  if (t.isWebGL2 && t.isRawShaderMaterial !== true) {
    d = "#version 300 es\n";
    I =
      [
        "precision mediump sampler2DArray;",
        "#define attribute in",
        "#define varying out",
        "#define texture2D texture",
      ].join("\n") +
      "\n" +
      I;
    M =
      [
        "#define varying in",
        t.glslVersion === GLSL3
          ? ""
          : "layout(location = 0) out highp vec4 pc_fragColor;",
        t.glslVersion === GLSL3 ? "" : "#define gl_FragColor pc_fragColor",
        "#define gl_FragDepthEXT gl_FragDepth",
        "#define texture2D texture",
        "#define textureCube texture",
        "#define texture2DProj textureProj",
        "#define texture2DLodEXT textureLod",
        "#define texture2DProjLodEXT textureProjLod",
        "#define textureCubeLodEXT textureLod",
        "#define texture2DGradEXT textureGrad",
        "#define texture2DProjGradEXT textureProjGrad",
        "#define textureCubeGradEXT textureGrad",
      ].join("\n") +
      "\n" +
      M;
  }
  const p = d + I + o;
  const m = d + M + s;
  const f = Js(i, i.VERTEX_SHADER, p);
  const F = Js(i, i.FRAGMENT_SHADER, m);
  i.attachShader(C, f);
  i.attachShader(C, F);
  if (t.index0AttributeName !== undefined) {
    i.bindAttribLocation(C, 0, t.index0AttributeName);
  } else if (t.morphTargets === true) {
    i.bindAttribLocation(C, 0, "position");
  }
  i.linkProgram(C);
  if (A.debug.checkShaderErrors) {
    const e = i.getProgramInfoLog(C).trim();
    const t = i.getShaderInfoLog(f).trim();
    const n = i.getShaderInfoLog(F).trim();
    let r = true;
    let o = true;
    if (i.getProgramParameter(C, i.LINK_STATUS) === false) {
      r = false;
      if (typeof A.debug.onShaderError == "function") {
        A.debug.onShaderError(i, C, f, F);
      } else {
        const A = Ls(i, f, "vertex");
        const t = Ls(i, F, "fragment");
        console.error(
          "THREE.WebGLProgram: Shader Error " +
            i.getError() +
            " - VALIDATE_STATUS " +
            i.getProgramParameter(C, i.VALIDATE_STATUS) +
            "\n\nProgram Info Log: " +
            e +
            "\n" +
            A +
            "\n" +
            t,
        );
      }
    } else if (e !== "") {
      console.warn("THREE.WebGLProgram: Program Info Log:", e);
    } else if (t === "" || n === "") {
      o = false;
    }
    if (o) {
      this.diagnostics = {
        runnable: r,
        programLog: e,
        vertexShader: {
          log: t,
          prefix: I,
        },
        fragmentShader: {
          log: n,
          prefix: M,
        },
      };
    }
  }
  let D;
  let Y;
  i.deleteShader(f);
  i.deleteShader(F);
  this.getUniforms = function () {
    if (D === undefined) {
      D = new js(i, C);
    }
    return D;
  };
  this.getAttributes = function () {
    if (Y === undefined) {
      Y = (function (A, e) {
        const t = {};
        const n = A.getProgramParameter(e, A.ACTIVE_ATTRIBUTES);
        for (let i = 0; i < n; i++) {
          const n = A.getActiveAttrib(e, i);
          const r = n.name;
          let o = 1;
          if (n.type === A.FLOAT_MAT2) {
            o = 2;
          }
          if (n.type === A.FLOAT_MAT3) {
            o = 3;
          }
          if (n.type === A.FLOAT_MAT4) {
            o = 4;
          }
          t[r] = {
            type: n.type,
            location: A.getAttribLocation(e, r),
            locationSize: o,
          };
        }
        return t;
      })(i, C);
    }
    return Y;
  };
  this.destroy = function () {
    n.releaseStatesOfProgram(this);
    i.deleteProgram(C);
    this.program = undefined;
  };
  this.type = t.shaderType;
  this.name = t.shaderName;
  this.id = zs++;
  this.cacheKey = e;
  this.usedTimes = 1;
  this.program = C;
  this.vertexShader = f;
  this.fragmentShader = F;
  return this;
}
let na = 0;
class ia {
  constructor() {
    this.shaderCache = new Map();
    this.materialCache = new Map();
  }
  update(A) {
    const e = A.vertexShader;
    const t = A.fragmentShader;
    const n = this._getShaderStage(e);
    const i = this._getShaderStage(t);
    const r = this._getShaderCacheForMaterial(A);
    if (r.has(n) === false) {
      r.add(n);
      n.usedTimes++;
    }
    if (r.has(i) === false) {
      r.add(i);
      i.usedTimes++;
    }
    return this;
  }
  remove(A) {
    const e = this.materialCache.get(A);
    for (const A of e) {
      A.usedTimes--;
      if (A.usedTimes === 0) {
        this.shaderCache.delete(A.code);
      }
    }
    this.materialCache.delete(A);
    return this;
  }
  getVertexShaderID(A) {
    return this._getShaderStage(A.vertexShader).id;
  }
  getFragmentShaderID(A) {
    return this._getShaderStage(A.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear();
    this.materialCache.clear();
  }
  _getShaderCacheForMaterial(A) {
    const e = this.materialCache;
    let t = e.get(A);
    if (t === undefined) {
      t = new Set();
      e.set(A, t);
    }
    return t;
  }
  _getShaderStage(A) {
    const e = this.shaderCache;
    let t = e.get(A);
    if (t === undefined) {
      t = new ra(A);
      e.set(A, t);
    }
    return t;
  }
}
class ra {
  constructor(A) {
    this.id = na++;
    this.code = A;
    this.usedTimes = 0;
  }
}
function oa(A, e, t, n, i, r, o) {
  const s = new Layers();
  const a = new ia();
  const B = [];
  const c = i.isWebGL2;
  const g = i.logarithmicDepthBuffer;
  const E = i.vertexTextures;
  let Q = i.precision;
  const u = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite",
  };
  function l(A) {
    if (A === 0) {
      return "uv";
    } else {
      return `uv${A}`;
    }
  }
  return {
    getParameters: function (r, s, B, h, I) {
      const M = h.fog;
      const p = I.geometry;
      const m = r.isMeshStandardMaterial ? h.environment : null;
      const f = (r.isMeshStandardMaterial ? t : e).get(r.envMap || m);
      const F =
        f && f.mapping === CubeUVReflectionMapping ? f.image.height : null;
      const D = u[r.type];
      if (r.precision !== null) {
        Q = i.getMaxPrecision(r.precision);
        if (Q !== r.precision) {
          console.warn(
            "THREE.WebGLProgram.getParameters:",
            r.precision,
            "not supported, using",
            Q,
            "instead.",
          );
        }
      }
      const Y =
        p.morphAttributes.position ||
        p.morphAttributes.normal ||
        p.morphAttributes.color;
      const N = Y !== undefined ? Y.length : 0;
      let y;
      let U;
      let T;
      let x;
      let R = 0;
      if (p.morphAttributes.position !== undefined) {
        R = 1;
      }
      if (p.morphAttributes.normal !== undefined) {
        R = 2;
      }
      if (p.morphAttributes.color !== undefined) {
        R = 3;
      }
      if (D) {
        const A = ShaderLib[D];
        y = A.vertexShader;
        U = A.fragmentShader;
      } else {
        y = r.vertexShader;
        U = r.fragmentShader;
        a.update(r);
        T = a.getVertexShaderID(r);
        x = a.getFragmentShaderID(r);
      }
      const G = A.getRenderTarget();
      const b = I.isInstancedMesh === true;
      const S = !!r.map;
      const H = !!r.matcap;
      const v = !!f;
      const k = !!r.aoMap;
      const j = !!r.lightMap;
      const J = !!r.bumpMap;
      const z = !!r.normalMap;
      const L = !!r.displacementMap;
      const O = !!r.emissiveMap;
      const P = !!r.metalnessMap;
      const V = !!r.roughnessMap;
      const W = r.anisotropy > 0;
      const K = r.clearcoat > 0;
      const X = r.iridescence > 0;
      const _ = r.sheen > 0;
      const Z = r.transmission > 0;
      const q = W && !!r.anisotropyMap;
      const AA = K && !!r.clearcoatMap;
      const eA = K && !!r.clearcoatNormalMap;
      const tA = K && !!r.clearcoatRoughnessMap;
      const nA = X && !!r.iridescenceMap;
      const iA = X && !!r.iridescenceThicknessMap;
      const rA = _ && !!r.sheenColorMap;
      const oA = _ && !!r.sheenRoughnessMap;
      const sA = !!r.specularMap;
      const aA = !!r.specularColorMap;
      const BA = !!r.specularIntensityMap;
      const gA = Z && !!r.transmissionMap;
      const EA = Z && !!r.thicknessMap;
      const QA = !!r.gradientMap;
      const uA = !!r.alphaMap;
      const lA = r.alphaTest > 0;
      const hA = !!r.extensions;
      const wA = !!p.attributes.uv1;
      const CA = !!p.attributes.uv2;
      const IA = !!p.attributes.uv3;
      return {
        isWebGL2: c,
        shaderID: D,
        shaderType: r.type,
        shaderName: r.name,
        vertexShader: y,
        fragmentShader: U,
        defines: r.defines,
        customVertexShaderID: T,
        customFragmentShaderID: x,
        isRawShaderMaterial: r.isRawShaderMaterial === true,
        glslVersion: r.glslVersion,
        precision: Q,
        instancing: b,
        instancingColor: b && I.instanceColor !== null,
        supportsVertexTextures: E,
        outputColorSpace:
          G === null
            ? A.outputColorSpace
            : G.isXRRenderTarget === true
              ? G.texture.colorSpace
              : LinearSRGBColorSpace,
        map: S,
        matcap: H,
        envMap: v,
        envMapMode: v && f.mapping,
        envMapCubeUVHeight: F,
        aoMap: k,
        lightMap: j,
        bumpMap: J,
        normalMap: z,
        displacementMap: E && L,
        emissiveMap: O,
        normalMapObjectSpace: z && r.normalMapType === ObjectSpaceNormalMap,
        normalMapTangentSpace: z && r.normalMapType === TangentSpaceNormalMap,
        metalnessMap: P,
        roughnessMap: V,
        anisotropy: W,
        anisotropyMap: q,
        clearcoat: K,
        clearcoatMap: AA,
        clearcoatNormalMap: eA,
        clearcoatRoughnessMap: tA,
        iridescence: X,
        iridescenceMap: nA,
        iridescenceThicknessMap: iA,
        sheen: _,
        sheenColorMap: rA,
        sheenRoughnessMap: oA,
        specularMap: sA,
        specularColorMap: aA,
        specularIntensityMap: BA,
        transmission: Z,
        transmissionMap: gA,
        thicknessMap: EA,
        gradientMap: QA,
        opaque: r.transparent === false && r.blending === NormalBlending,
        alphaMap: uA,
        alphaTest: lA,
        combine: r.combine,
        mapUv: S && l(r.map.channel),
        aoMapUv: k && l(r.aoMap.channel),
        lightMapUv: j && l(r.lightMap.channel),
        bumpMapUv: J && l(r.bumpMap.channel),
        normalMapUv: z && l(r.normalMap.channel),
        displacementMapUv: L && l(r.displacementMap.channel),
        emissiveMapUv: O && l(r.emissiveMap.channel),
        metalnessMapUv: P && l(r.metalnessMap.channel),
        roughnessMapUv: V && l(r.roughnessMap.channel),
        anisotropyMapUv: q && l(r.anisotropyMap.channel),
        clearcoatMapUv: AA && l(r.clearcoatMap.channel),
        clearcoatNormalMapUv: eA && l(r.clearcoatNormalMap.channel),
        clearcoatRoughnessMapUv: tA && l(r.clearcoatRoughnessMap.channel),
        iridescenceMapUv: nA && l(r.iridescenceMap.channel),
        iridescenceThicknessMapUv: iA && l(r.iridescenceThicknessMap.channel),
        sheenColorMapUv: rA && l(r.sheenColorMap.channel),
        sheenRoughnessMapUv: oA && l(r.sheenRoughnessMap.channel),
        specularMapUv: sA && l(r.specularMap.channel),
        specularColorMapUv: aA && l(r.specularColorMap.channel),
        specularIntensityMapUv: BA && l(r.specularIntensityMap.channel),
        transmissionMapUv: gA && l(r.transmissionMap.channel),
        thicknessMapUv: EA && l(r.thicknessMap.channel),
        alphaMapUv: uA && l(r.alphaMap.channel),
        vertexTangents: !!p.attributes.tangent && (z || W),
        vertexColors: r.vertexColors,
        vertexAlphas:
          r.vertexColors === true &&
          !!p.attributes.color &&
          p.attributes.color.itemSize === 4,
        vertexUv1s: wA,
        vertexUv2s: CA,
        vertexUv3s: IA,
        pointsUvs: I.isPoints === true && !!p.attributes.uv && (S || uA),
        fog: !!M,
        useFog: r.fog === true,
        fogExp2: M && M.isFogExp2,
        flatShading: r.flatShading === true,
        sizeAttenuation: r.sizeAttenuation === true,
        logarithmicDepthBuffer: g,
        skinning: I.isSkinnedMesh === true,
        morphTargets: p.morphAttributes.position !== undefined,
        morphNormals: p.morphAttributes.normal !== undefined,
        morphColors: p.morphAttributes.color !== undefined,
        morphTargetsCount: N,
        morphTextureStride: R,
        numDirLights: s.directional.length,
        numPointLights: s.point.length,
        numSpotLights: s.spot.length,
        numSpotLightMaps: s.spotLightMap.length,
        numRectAreaLights: s.rectArea.length,
        numHemiLights: s.hemi.length,
        numDirLightShadows: s.directionalShadowMap.length,
        numPointLightShadows: s.pointShadowMap.length,
        numSpotLightShadows: s.spotShadowMap.length,
        numSpotLightShadowsWithMaps: s.numSpotLightShadowsWithMaps,
        numClippingPlanes: o.numPlanes,
        numClipIntersection: o.numIntersection,
        dithering: r.dithering,
        shadowMapEnabled: A.shadowMap.enabled && B.length > 0,
        shadowMapType: A.shadowMap.type,
        toneMapping: r.toneMapped ? A.toneMapping : NoToneMapping,
        useLegacyLights: A.useLegacyLights,
        premultipliedAlpha: r.premultipliedAlpha,
        doubleSided: r.side === DoubleSide,
        flipSided: r.side === BackSide,
        useDepthPacking: r.depthPacking >= 0,
        depthPacking: r.depthPacking || 0,
        index0AttributeName: r.index0AttributeName,
        extensionDerivatives: hA && r.extensions.derivatives === true,
        extensionFragDepth: hA && r.extensions.fragDepth === true,
        extensionDrawBuffers: hA && r.extensions.drawBuffers === true,
        extensionShaderTextureLOD: hA && r.extensions.shaderTextureLOD === true,
        rendererExtensionFragDepth: c || n.has("EXT_frag_depth"),
        rendererExtensionDrawBuffers: c || n.has("WEBGL_draw_buffers"),
        rendererExtensionShaderTextureLod: c || n.has("EXT_shader_texture_lod"),
        customProgramCacheKey: r.customProgramCacheKey(),
      };
    },
    getProgramCacheKey: function (e) {
      const t = [];
      if (e.shaderID) {
        t.push(e.shaderID);
      } else {
        t.push(e.customVertexShaderID);
        t.push(e.customFragmentShaderID);
      }
      if (e.defines !== undefined) {
        for (const A in e.defines) {
          t.push(A);
          t.push(e.defines[A]);
        }
      }
      if (e.isRawShaderMaterial === false) {
        (function (A, e) {
          A.push(e.precision);
          A.push(e.outputColorSpace);
          A.push(e.envMapMode);
          A.push(e.envMapCubeUVHeight);
          A.push(e.mapUv);
          A.push(e.alphaMapUv);
          A.push(e.lightMapUv);
          A.push(e.aoMapUv);
          A.push(e.bumpMapUv);
          A.push(e.normalMapUv);
          A.push(e.displacementMapUv);
          A.push(e.emissiveMapUv);
          A.push(e.metalnessMapUv);
          A.push(e.roughnessMapUv);
          A.push(e.anisotropyMapUv);
          A.push(e.clearcoatMapUv);
          A.push(e.clearcoatNormalMapUv);
          A.push(e.clearcoatRoughnessMapUv);
          A.push(e.iridescenceMapUv);
          A.push(e.iridescenceThicknessMapUv);
          A.push(e.sheenColorMapUv);
          A.push(e.sheenRoughnessMapUv);
          A.push(e.specularMapUv);
          A.push(e.specularColorMapUv);
          A.push(e.specularIntensityMapUv);
          A.push(e.transmissionMapUv);
          A.push(e.thicknessMapUv);
          A.push(e.combine);
          A.push(e.fogExp2);
          A.push(e.sizeAttenuation);
          A.push(e.morphTargetsCount);
          A.push(e.morphAttributeCount);
          A.push(e.numDirLights);
          A.push(e.numPointLights);
          A.push(e.numSpotLights);
          A.push(e.numSpotLightMaps);
          A.push(e.numHemiLights);
          A.push(e.numRectAreaLights);
          A.push(e.numDirLightShadows);
          A.push(e.numPointLightShadows);
          A.push(e.numSpotLightShadows);
          A.push(e.numSpotLightShadowsWithMaps);
          A.push(e.shadowMapType);
          A.push(e.toneMapping);
          A.push(e.numClippingPlanes);
          A.push(e.numClipIntersection);
          A.push(e.depthPacking);
        })(t, e);
        (function (A, e) {
          s.disableAll();
          if (e.isWebGL2) {
            s.enable(0);
          }
          if (e.supportsVertexTextures) {
            s.enable(1);
          }
          if (e.instancing) {
            s.enable(2);
          }
          if (e.instancingColor) {
            s.enable(3);
          }
          if (e.matcap) {
            s.enable(4);
          }
          if (e.envMap) {
            s.enable(5);
          }
          if (e.normalMapObjectSpace) {
            s.enable(6);
          }
          if (e.normalMapTangentSpace) {
            s.enable(7);
          }
          if (e.clearcoat) {
            s.enable(8);
          }
          if (e.iridescence) {
            s.enable(9);
          }
          if (e.alphaTest) {
            s.enable(10);
          }
          if (e.vertexColors) {
            s.enable(11);
          }
          if (e.vertexAlphas) {
            s.enable(12);
          }
          if (e.vertexUv1s) {
            s.enable(13);
          }
          if (e.vertexUv2s) {
            s.enable(14);
          }
          if (e.vertexUv3s) {
            s.enable(15);
          }
          if (e.vertexTangents) {
            s.enable(16);
          }
          if (e.anisotropy) {
            s.enable(17);
          }
          A.push(s.mask);
          s.disableAll();
          if (e.fog) {
            s.enable(0);
          }
          if (e.useFog) {
            s.enable(1);
          }
          if (e.flatShading) {
            s.enable(2);
          }
          if (e.logarithmicDepthBuffer) {
            s.enable(3);
          }
          if (e.skinning) {
            s.enable(4);
          }
          if (e.morphTargets) {
            s.enable(5);
          }
          if (e.morphNormals) {
            s.enable(6);
          }
          if (e.morphColors) {
            s.enable(7);
          }
          if (e.premultipliedAlpha) {
            s.enable(8);
          }
          if (e.shadowMapEnabled) {
            s.enable(9);
          }
          if (e.useLegacyLights) {
            s.enable(10);
          }
          if (e.doubleSided) {
            s.enable(11);
          }
          if (e.flipSided) {
            s.enable(12);
          }
          if (e.useDepthPacking) {
            s.enable(13);
          }
          if (e.dithering) {
            s.enable(14);
          }
          if (e.transmission) {
            s.enable(15);
          }
          if (e.sheen) {
            s.enable(16);
          }
          if (e.opaque) {
            s.enable(17);
          }
          if (e.pointsUvs) {
            s.enable(18);
          }
          A.push(s.mask);
        })(t, e);
        t.push(A.outputColorSpace);
      }
      t.push(e.customProgramCacheKey);
      return t.join();
    },
    getUniforms: function (A) {
      const e = u[A.type];
      let t;
      if (e) {
        const A = ShaderLib[e];
        t = UniformsUtils.clone(A.uniforms);
      } else {
        t = A.uniforms;
      }
      return t;
    },
    acquireProgram: function (e, t) {
      let n;
      for (let A = 0, e = B.length; A < e; A++) {
        const e = B[A];
        if (e.cacheKey === t) {
          n = e;
          ++n.usedTimes;
          break;
        }
      }
      if (n === undefined) {
        n = new ta(A, t, e, r);
        B.push(n);
      }
      return n;
    },
    releaseProgram: function (A) {
      if (--A.usedTimes == 0) {
        const e = B.indexOf(A);
        B[e] = B[B.length - 1];
        B.pop();
        A.destroy();
      }
    },
    releaseShaderCache: function (A) {
      a.remove(A);
    },
    programs: B,
    dispose: function () {
      a.dispose();
    },
  };
}
function sa() {
  let A = new WeakMap();
  return {
    get: function (e) {
      let t = A.get(e);
      if (t === undefined) {
        t = {};
        A.set(e, t);
      }
      return t;
    },
    remove: function (e) {
      A.delete(e);
    },
    update: function (e, t, n) {
      A.get(e)[t] = n;
    },
    dispose: function () {
      A = new WeakMap();
    },
  };
}
function aa(A, e) {
  if (A.groupOrder !== e.groupOrder) {
    return A.groupOrder - e.groupOrder;
  } else if (A.renderOrder !== e.renderOrder) {
    return A.renderOrder - e.renderOrder;
  } else if (A.material.id !== e.material.id) {
    return A.material.id - e.material.id;
  } else if (A.z !== e.z) {
    return A.z - e.z;
  } else {
    return A.id - e.id;
  }
}
function Ba(A, e) {
  if (A.groupOrder !== e.groupOrder) {
    return A.groupOrder - e.groupOrder;
  } else if (A.renderOrder !== e.renderOrder) {
    return A.renderOrder - e.renderOrder;
  } else if (A.z !== e.z) {
    return e.z - A.z;
  } else {
    return A.id - e.id;
  }
}
function ca() {
  const A = [];
  let e = 0;
  const t = [];
  const n = [];
  const i = [];
  function r(t, n, i, r, o, s) {
    let a = A[e];
    if (a === undefined) {
      a = {
        id: t.id,
        object: t,
        geometry: n,
        material: i,
        groupOrder: r,
        renderOrder: t.renderOrder,
        z: o,
        group: s,
      };
      A[e] = a;
    } else {
      a.id = t.id;
      a.object = t;
      a.geometry = n;
      a.material = i;
      a.groupOrder = r;
      a.renderOrder = t.renderOrder;
      a.z = o;
      a.group = s;
    }
    e++;
    return a;
  }
  return {
    opaque: t,
    transmissive: n,
    transparent: i,
    init: function () {
      e = 0;
      t.length = 0;
      n.length = 0;
      i.length = 0;
    },
    push: function (A, e, o, s, a, B) {
      const c = r(A, e, o, s, a, B);
      if (o.transmission > 0) {
        n.push(c);
      } else if (o.transparent === true) {
        i.push(c);
      } else {
        t.push(c);
      }
    },
    unshift: function (A, e, o, s, a, B) {
      const c = r(A, e, o, s, a, B);
      if (o.transmission > 0) {
        n.unshift(c);
      } else if (o.transparent === true) {
        i.unshift(c);
      } else {
        t.unshift(c);
      }
    },
    finish: function () {
      for (let t = e, n = A.length; t < n; t++) {
        const e = A[t];
        if (e.id === null) {
          break;
        }
        e.id = null;
        e.object = null;
        e.geometry = null;
        e.material = null;
        e.group = null;
      }
    },
    sort: function (A, e) {
      if (t.length > 1) {
        t.sort(A || aa);
      }
      if (n.length > 1) {
        n.sort(e || Ba);
      }
      if (i.length > 1) {
        i.sort(e || Ba);
      }
    },
  };
}
function ga() {
  let A = new WeakMap();
  return {
    get: function (e, t) {
      const n = A.get(e);
      let i;
      if (n === undefined) {
        i = new ca();
        A.set(e, [i]);
      } else if (t >= n.length) {
        i = new ca();
        n.push(i);
      } else {
        i = n[t];
      }
      return i;
    },
    dispose: function () {
      A = new WeakMap();
    },
  };
}
function Ea() {
  const A = {};
  return {
    get: function (e) {
      if (A[e.id] !== undefined) {
        return A[e.id];
      }
      let t;
      switch (e.type) {
        case "DirectionalLight":
          t = {
            direction: new Vector3(),
            color: new Color(),
          };
          break;
        case "SpotLight":
          t = {
            position: new Vector3(),
            direction: new Vector3(),
            color: new Color(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0,
          };
          break;
        case "PointLight":
          t = {
            position: new Vector3(),
            color: new Color(),
            distance: 0,
            decay: 0,
          };
          break;
        case "HemisphereLight":
          t = {
            direction: new Vector3(),
            skyColor: new Color(),
            groundColor: new Color(),
          };
          break;
        case "RectAreaLight":
          t = {
            color: new Color(),
            position: new Vector3(),
            halfWidth: new Vector3(),
            halfHeight: new Vector3(),
          };
      }
      A[e.id] = t;
      return t;
    },
  };
}
let Qa = 0;
function ua(A, e) {
  return (
    (e.castShadow ? 2 : 0) -
    (A.castShadow ? 2 : 0) +
    (e.map ? 1 : 0) -
    (A.map ? 1 : 0)
  );
}
function la(A, e) {
  const t = new Ea();
  const n = (function () {
    const A = {};
    return {
      get: function (e) {
        if (A[e.id] !== undefined) {
          return A[e.id];
        }
        let t;
        switch (e.type) {
          case "DirectionalLight":
          case "SpotLight":
            t = {
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new Vector2(),
            };
            break;
          case "PointLight":
            t = {
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new Vector2(),
              shadowCameraNear: 1,
              shadowCameraFar: 1000,
            };
        }
        A[e.id] = t;
        return t;
      },
    };
  })();
  const i = {
    version: 0,
    hash: {
      directionalLength: -1,
      pointLength: -1,
      spotLength: -1,
      rectAreaLength: -1,
      hemiLength: -1,
      numDirectionalShadows: -1,
      numPointShadows: -1,
      numSpotShadows: -1,
      numSpotMaps: -1,
    },
    ambient: [0, 0, 0],
    probe: [],
    directional: [],
    directionalShadow: [],
    directionalShadowMap: [],
    directionalShadowMatrix: [],
    spot: [],
    spotLightMap: [],
    spotShadow: [],
    spotShadowMap: [],
    spotLightMatrix: [],
    rectArea: [],
    rectAreaLTC1: null,
    rectAreaLTC2: null,
    point: [],
    pointShadow: [],
    pointShadowMap: [],
    pointShadowMatrix: [],
    hemi: [],
    numSpotLightShadowsWithMaps: 0,
  };
  for (let A = 0; A < 9; A++) {
    i.probe.push(new Vector3());
  }
  const r = new Vector3();
  const o = new Matrix4();
  const s = new Matrix4();
  return {
    setup: function (r, o) {
      let s = 0;
      let a = 0;
      let B = 0;
      for (let A = 0; A < 9; A++) {
        i.probe[A].set(0, 0, 0);
      }
      let c = 0;
      let g = 0;
      let E = 0;
      let Q = 0;
      let u = 0;
      let l = 0;
      let h = 0;
      let w = 0;
      let C = 0;
      let I = 0;
      r.sort(ua);
      const M = o === true ? Math.PI : 1;
      for (let A = 0, e = r.length; A < e; A++) {
        const e = r[A];
        const o = e.color;
        const d = e.intensity;
        const p = e.distance;
        const m = e.shadow && e.shadow.map ? e.shadow.map.texture : null;
        if (e.isAmbientLight) {
          s += o.r * d * M;
          a += o.g * d * M;
          B += o.b * d * M;
        } else if (e.isLightProbe) {
          for (let A = 0; A < 9; A++) {
            i.probe[A].addScaledVector(e.sh.coefficients[A], d);
          }
        } else if (e.isDirectionalLight) {
          const A = t.get(e);
          A.color.copy(e.color).multiplyScalar(e.intensity * M);
          if (e.castShadow) {
            const A = e.shadow;
            const t = n.get(e);
            t.shadowBias = A.bias;
            t.shadowNormalBias = A.normalBias;
            t.shadowRadius = A.radius;
            t.shadowMapSize = A.mapSize;
            i.directionalShadow[c] = t;
            i.directionalShadowMap[c] = m;
            i.directionalShadowMatrix[c] = e.shadow.matrix;
            l++;
          }
          i.directional[c] = A;
          c++;
        } else if (e.isSpotLight) {
          const A = t.get(e);
          A.position.setFromMatrixPosition(e.matrixWorld);
          A.color.copy(o).multiplyScalar(d * M);
          A.distance = p;
          A.coneCos = Math.cos(e.angle);
          A.penumbraCos = Math.cos(e.angle * (1 - e.penumbra));
          A.decay = e.decay;
          i.spot[E] = A;
          const r = e.shadow;
          if (e.map) {
            i.spotLightMap[C] = e.map;
            C++;
            r.updateMatrices(e);
            if (e.castShadow) {
              I++;
            }
          }
          i.spotLightMatrix[E] = r.matrix;
          if (e.castShadow) {
            const A = n.get(e);
            A.shadowBias = r.bias;
            A.shadowNormalBias = r.normalBias;
            A.shadowRadius = r.radius;
            A.shadowMapSize = r.mapSize;
            i.spotShadow[E] = A;
            i.spotShadowMap[E] = m;
            w++;
          }
          E++;
        } else if (e.isRectAreaLight) {
          const A = t.get(e);
          A.color.copy(o).multiplyScalar(d);
          A.halfWidth.set(e.width * 0.5, 0, 0);
          A.halfHeight.set(0, e.height * 0.5, 0);
          i.rectArea[Q] = A;
          Q++;
        } else if (e.isPointLight) {
          const A = t.get(e);
          A.color.copy(e.color).multiplyScalar(e.intensity * M);
          A.distance = e.distance;
          A.decay = e.decay;
          if (e.castShadow) {
            const A = e.shadow;
            const t = n.get(e);
            t.shadowBias = A.bias;
            t.shadowNormalBias = A.normalBias;
            t.shadowRadius = A.radius;
            t.shadowMapSize = A.mapSize;
            t.shadowCameraNear = A.camera.near;
            t.shadowCameraFar = A.camera.far;
            i.pointShadow[g] = t;
            i.pointShadowMap[g] = m;
            i.pointShadowMatrix[g] = e.shadow.matrix;
            h++;
          }
          i.point[g] = A;
          g++;
        } else if (e.isHemisphereLight) {
          const A = t.get(e);
          A.skyColor.copy(e.color).multiplyScalar(d * M);
          A.groundColor.copy(e.groundColor).multiplyScalar(d * M);
          i.hemi[u] = A;
          u++;
        }
      }
      if (Q > 0) {
        if (e.isWebGL2 || A.has("OES_texture_float_linear") === true) {
          i.rectAreaLTC1 = UniformsLib.LTC_FLOAT_1;
          i.rectAreaLTC2 = UniformsLib.LTC_FLOAT_2;
        } else if (A.has("OES_texture_half_float_linear") === true) {
          i.rectAreaLTC1 = UniformsLib.LTC_HALF_1;
          i.rectAreaLTC2 = UniformsLib.LTC_HALF_2;
        } else {
          console.error(
            "THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.",
          );
        }
      }
      i.ambient[0] = s;
      i.ambient[1] = a;
      i.ambient[2] = B;
      const d = i.hash;
      if (
        d.directionalLength !== c ||
        d.pointLength !== g ||
        d.spotLength !== E ||
        d.rectAreaLength !== Q ||
        d.hemiLength !== u ||
        d.numDirectionalShadows !== l ||
        d.numPointShadows !== h ||
        d.numSpotShadows !== w ||
        d.numSpotMaps !== C
      ) {
        i.directional.length = c;
        i.spot.length = E;
        i.rectArea.length = Q;
        i.point.length = g;
        i.hemi.length = u;
        i.directionalShadow.length = l;
        i.directionalShadowMap.length = l;
        i.pointShadow.length = h;
        i.pointShadowMap.length = h;
        i.spotShadow.length = w;
        i.spotShadowMap.length = w;
        i.directionalShadowMatrix.length = l;
        i.pointShadowMatrix.length = h;
        i.spotLightMatrix.length = w + C - I;
        i.spotLightMap.length = C;
        i.numSpotLightShadowsWithMaps = I;
        d.directionalLength = c;
        d.pointLength = g;
        d.spotLength = E;
        d.rectAreaLength = Q;
        d.hemiLength = u;
        d.numDirectionalShadows = l;
        d.numPointShadows = h;
        d.numSpotShadows = w;
        d.numSpotMaps = C;
        i.version = Qa++;
      }
    },
    setupView: function (A, e) {
      let t = 0;
      let n = 0;
      let a = 0;
      let B = 0;
      let c = 0;
      const g = e.matrixWorldInverse;
      for (let e = 0, E = A.length; e < E; e++) {
        const E = A[e];
        if (E.isDirectionalLight) {
          const A = i.directional[t];
          A.direction.setFromMatrixPosition(E.matrixWorld);
          r.setFromMatrixPosition(E.target.matrixWorld);
          A.direction.sub(r);
          A.direction.transformDirection(g);
          t++;
        } else if (E.isSpotLight) {
          const A = i.spot[a];
          A.position.setFromMatrixPosition(E.matrixWorld);
          A.position.applyMatrix4(g);
          A.direction.setFromMatrixPosition(E.matrixWorld);
          r.setFromMatrixPosition(E.target.matrixWorld);
          A.direction.sub(r);
          A.direction.transformDirection(g);
          a++;
        } else if (E.isRectAreaLight) {
          const A = i.rectArea[B];
          A.position.setFromMatrixPosition(E.matrixWorld);
          A.position.applyMatrix4(g);
          s.identity();
          o.copy(E.matrixWorld);
          o.premultiply(g);
          s.extractRotation(o);
          A.halfWidth.set(E.width * 0.5, 0, 0);
          A.halfHeight.set(0, E.height * 0.5, 0);
          A.halfWidth.applyMatrix4(s);
          A.halfHeight.applyMatrix4(s);
          B++;
        } else if (E.isPointLight) {
          const A = i.point[n];
          A.position.setFromMatrixPosition(E.matrixWorld);
          A.position.applyMatrix4(g);
          n++;
        } else if (E.isHemisphereLight) {
          const A = i.hemi[c];
          A.direction.setFromMatrixPosition(E.matrixWorld);
          A.direction.transformDirection(g);
          c++;
        }
      }
    },
    state: i,
  };
}
function ha(A, e) {
  const t = new la(A, e);
  const n = [];
  const i = [];
  return {
    init: function () {
      n.length = 0;
      i.length = 0;
    },
    state: {
      lightsArray: n,
      shadowsArray: i,
      lights: t,
    },
    setupLights: function (A) {
      t.setup(n, A);
    },
    setupLightsView: function (A) {
      t.setupView(n, A);
    },
    pushLight: function (A) {
      n.push(A);
    },
    pushShadow: function (A) {
      i.push(A);
    },
  };
}
function wa(A, e) {
  let t = new WeakMap();
  return {
    get: function (n, i = 0) {
      const r = t.get(n);
      let o;
      if (r === undefined) {
        o = new ha(A, e);
        t.set(n, [o]);
      } else if (i >= r.length) {
        o = new ha(A, e);
        r.push(o);
      } else {
        o = r[i];
      }
      return o;
    },
    dispose: function () {
      t = new WeakMap();
    },
  };
}
export class MeshDepthMaterial extends Material {
  constructor(A) {
    super();
    this.isMeshDepthMaterial = true;
    this.type = "MeshDepthMaterial";
    this.depthPacking = BasicDepthPacking;
    this.map = null;
    this.alphaMap = null;
    this.displacementMap = null;
    this.displacementScale = 1;
    this.displacementBias = 0;
    this.wireframe = false;
    this.wireframeLinewidth = 1;
    this.setValues(A);
  }
  copy(A) {
    super.copy(A);
    this.depthPacking = A.depthPacking;
    this.map = A.map;
    this.alphaMap = A.alphaMap;
    this.displacementMap = A.displacementMap;
    this.displacementScale = A.displacementScale;
    this.displacementBias = A.displacementBias;
    this.wireframe = A.wireframe;
    this.wireframeLinewidth = A.wireframeLinewidth;
    return this;
  }
}
export class MeshDistanceMaterial extends Material {
  constructor(A) {
    super();
    this.isMeshDistanceMaterial = true;
    this.type = "MeshDistanceMaterial";
    this.map = null;
    this.alphaMap = null;
    this.displacementMap = null;
    this.displacementScale = 1;
    this.displacementBias = 0;
    this.setValues(A);
  }
  copy(A) {
    super.copy(A);
    this.map = A.map;
    this.alphaMap = A.alphaMap;
    this.displacementMap = A.displacementMap;
    this.displacementScale = A.displacementScale;
    this.displacementBias = A.displacementBias;
    return this;
  }
}
function Ma(A, e, t) {
  let n = new Frustum();
  const i = new Vector2();
  const r = new Vector2();
  const o = new Vector4();
  const s = new MeshDepthMaterial({
    depthPacking: RGBADepthPacking,
  });
  const a = new MeshDistanceMaterial();
  const B = {};
  const c = t.maxTextureSize;
  const g = {
    [FrontSide]: BackSide,
    [BackSide]: FrontSide,
    [DoubleSide]: DoubleSide,
  };
  const E = new ShaderMaterial({
    defines: {
      VSM_SAMPLES: 8,
    },
    uniforms: {
      shadow_pass: {
        value: null,
      },
      resolution: {
        value: new Vector2(),
      },
      radius: {
        value: 4,
      },
    },
    vertexShader: "void main() {\n\tgl_Position = vec4( position, 1.0 );\n}",
    fragmentShader:
      "uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\n#include <packing>\nvoid main() {\n\tconst float samples = float( VSM_SAMPLES );\n\tfloat mean = 0.0;\n\tfloat squared_mean = 0.0;\n\tfloat uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );\n\tfloat uvStart = samples <= 1.0 ? 0.0 : - 1.0;\n\tfor ( float i = 0.0; i < samples; i ++ ) {\n\t\tfloat uvOffset = uvStart + i * uvStride;\n\t\t#ifdef HORIZONTAL_PASS\n\t\t\tvec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );\n\t\t\tmean += distribution.x;\n\t\t\tsquared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n\t\t#else\n\t\t\tfloat depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );\n\t\t\tmean += depth;\n\t\t\tsquared_mean += depth * depth;\n\t\t#endif\n\t}\n\tmean = mean / samples;\n\tsquared_mean = squared_mean / samples;\n\tfloat std_dev = sqrt( squared_mean - mean * mean );\n\tgl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );\n}",
  });
  const u = E.clone();
  u.defines.HORIZONTAL_PASS = 1;
  const I = new BufferGeometry();
  I.setAttribute(
    "position",
    new BufferAttribute(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3,
    ),
  );
  const d = new Mesh(I, E);
  const p = this;
  this.enabled = false;
  this.autoUpdate = true;
  this.needsUpdate = false;
  this.type = PCFShadowMap;
  let m = this.type;
  function f(t, n) {
    const r = e.update(d);
    if (E.defines.VSM_SAMPLES !== t.blurSamples) {
      E.defines.VSM_SAMPLES = t.blurSamples;
      u.defines.VSM_SAMPLES = t.blurSamples;
      E.needsUpdate = true;
      u.needsUpdate = true;
    }
    if (t.mapPass === null) {
      t.mapPass = new WebGLRenderTarget(i.x, i.y);
    }
    E.uniforms.shadow_pass.value = t.map.texture;
    E.uniforms.resolution.value = t.mapSize;
    E.uniforms.radius.value = t.radius;
    A.setRenderTarget(t.mapPass);
    A.clear();
    A.renderBufferDirect(n, null, r, E, d, null);
    u.uniforms.shadow_pass.value = t.mapPass.texture;
    u.uniforms.resolution.value = t.mapSize;
    u.uniforms.radius.value = t.radius;
    A.setRenderTarget(t.map);
    A.clear();
    A.renderBufferDirect(n, null, r, u, d, null);
  }
  function F(e, t, n, i) {
    let r = null;
    const o =
      n.isPointLight === true
        ? e.customDistanceMaterial
        : e.customDepthMaterial;
    if (o !== undefined) {
      r = o;
    } else {
      r = n.isPointLight === true ? a : s;
      if (
        (A.localClippingEnabled &&
          t.clipShadows === true &&
          Array.isArray(t.clippingPlanes) &&
          t.clippingPlanes.length !== 0) ||
        (t.displacementMap && t.displacementScale !== 0) ||
        (t.alphaMap && t.alphaTest > 0) ||
        (t.map && t.alphaTest > 0)
      ) {
        const A = r.uuid;
        const e = t.uuid;
        let n = B[A];
        if (n === undefined) {
          n = {};
          B[A] = n;
        }
        let i = n[e];
        if (i === undefined) {
          i = r.clone();
          n[e] = i;
        }
        r = i;
      }
    }
    r.visible = t.visible;
    r.wireframe = t.wireframe;
    r.side =
      i === VSMShadowMap
        ? t.shadowSide !== null
          ? t.shadowSide
          : t.side
        : t.shadowSide !== null
          ? t.shadowSide
          : g[t.side];
    r.alphaMap = t.alphaMap;
    r.alphaTest = t.alphaTest;
    r.map = t.map;
    r.clipShadows = t.clipShadows;
    r.clippingPlanes = t.clippingPlanes;
    r.clipIntersection = t.clipIntersection;
    r.displacementMap = t.displacementMap;
    r.displacementScale = t.displacementScale;
    r.displacementBias = t.displacementBias;
    r.wireframeLinewidth = t.wireframeLinewidth;
    r.linewidth = t.linewidth;
    if (n.isPointLight === true && r.isMeshDistanceMaterial === true) {
      A.properties.get(r).light = n;
    }
    return r;
  }
  function D(t, i, r, o, s) {
    if (t.visible === false) {
      return;
    }
    if (
      t.layers.test(i.layers) &&
      (t.isMesh || t.isLine || t.isPoints) &&
      (t.castShadow || (t.receiveShadow && s === VSMShadowMap)) &&
      (!t.frustumCulled || n.intersectsObject(t))
    ) {
      t.modelViewMatrix.multiplyMatrices(r.matrixWorldInverse, t.matrixWorld);
      const n = e.update(t);
      const i = t.material;
      if (Array.isArray(i)) {
        const e = n.groups;
        for (let a = 0, B = e.length; a < B; a++) {
          const B = e[a];
          const c = i[B.materialIndex];
          if (c && c.visible) {
            const e = F(t, c, o, s);
            A.renderBufferDirect(r, null, n, e, t, B);
          }
        }
      } else if (i.visible) {
        const e = F(t, i, o, s);
        A.renderBufferDirect(r, null, n, e, t, null);
      }
    }
    const a = t.children;
    for (let A = 0, e = a.length; A < e; A++) {
      D(a[A], i, r, o, s);
    }
  }
  this.render = function (e, t, s) {
    if (p.enabled === false) {
      return;
    }
    if (p.autoUpdate === false && p.needsUpdate === false) {
      return;
    }
    if (e.length === 0) {
      return;
    }
    const a = A.getRenderTarget();
    const B = A.getActiveCubeFace();
    const g = A.getActiveMipmapLevel();
    const E = A.state;
    E.setBlending(NoBlending);
    E.buffers.color.setClear(1, 1, 1, 1);
    E.buffers.depth.setTest(true);
    E.setScissorTest(false);
    const Q = m !== VSMShadowMap && this.type === VSMShadowMap;
    const u = m === VSMShadowMap && this.type !== VSMShadowMap;
    for (let a = 0, B = e.length; a < B; a++) {
      const B = e[a];
      const g = B.shadow;
      if (g === undefined) {
        console.warn("THREE.WebGLShadowMap:", B, "has no shadow.");
        continue;
      }
      if (g.autoUpdate === false && g.needsUpdate === false) {
        continue;
      }
      i.copy(g.mapSize);
      const h = g.getFrameExtents();
      i.multiply(h);
      r.copy(g.mapSize);
      if (i.x > c || i.y > c) {
        if (i.x > c) {
          r.x = Math.floor(c / h.x);
          i.x = r.x * h.x;
          g.mapSize.x = r.x;
        }
        if (i.y > c) {
          r.y = Math.floor(c / h.y);
          i.y = r.y * h.y;
          g.mapSize.y = r.y;
        }
      }
      if (g.map === null || Q === true || u === true) {
        const A =
          this.type !== VSMShadowMap
            ? {
                minFilter: NearestFilter,
                magFilter: NearestFilter,
              }
            : {};
        if (g.map !== null) {
          g.map.dispose();
        }
        g.map = new WebGLRenderTarget(i.x, i.y, A);
        g.map.texture.name = B.name + ".shadowMap";
        g.camera.updateProjectionMatrix();
      }
      A.setRenderTarget(g.map);
      A.clear();
      const w = g.getViewportCount();
      for (let A = 0; A < w; A++) {
        const e = g.getViewport(A);
        o.set(r.x * e.x, r.y * e.y, r.x * e.z, r.y * e.w);
        E.viewport(o);
        g.updateMatrices(B, A);
        n = g.getFrustum();
        D(t, s, g.camera, B, this.type);
      }
      if (g.isPointLightShadow !== true && this.type === VSMShadowMap) {
        f(g, s);
      }
      g.needsUpdate = false;
    }
    m = this.type;
    p.needsUpdate = false;
    A.setRenderTarget(a, B, g);
  };
}
function da(A, e, t) {
  const n = t.isWebGL2;
  const i = new (function () {
    let e = false;
    const t = new Vector4();
    let n = null;
    const i = new Vector4(0, 0, 0, 0);
    return {
      setMask: function (t) {
        if (n !== t && !e) {
          A.colorMask(t, t, t, t);
          n = t;
        }
      },
      setLocked: function (A) {
        e = A;
      },
      setClear: function (e, n, r, o, s) {
        if (s === true) {
          e *= o;
          n *= o;
          r *= o;
        }
        t.set(e, n, r, o);
        if (i.equals(t) === false) {
          A.clearColor(e, n, r, o);
          i.copy(t);
        }
      },
      reset: function () {
        e = false;
        n = null;
        i.set(-1, 0, 0, 0);
      },
    };
  })();
  const r = new (function () {
    let e = false;
    let t = null;
    let n = null;
    let i = null;
    return {
      setTest: function (e) {
        if (e) {
          dA(A.DEPTH_TEST);
        } else {
          pA(A.DEPTH_TEST);
        }
      },
      setMask: function (n) {
        if (t !== n && !e) {
          A.depthMask(n);
          t = n;
        }
      },
      setFunc: function (e) {
        if (n !== e) {
          switch (e) {
            case NeverDepth:
              A.depthFunc(A.NEVER);
              break;
            case AlwaysDepth:
              A.depthFunc(A.ALWAYS);
              break;
            case LessDepth:
              A.depthFunc(A.LESS);
              break;
            case LessEqualDepth:
              A.depthFunc(A.LEQUAL);
              break;
            case EqualDepth:
              A.depthFunc(A.EQUAL);
              break;
            case GreaterEqualDepth:
              A.depthFunc(A.GEQUAL);
              break;
            case GreaterDepth:
              A.depthFunc(A.GREATER);
              break;
            case NotEqualDepth:
              A.depthFunc(A.NOTEQUAL);
              break;
            default:
              A.depthFunc(A.LEQUAL);
          }
          n = e;
        }
      },
      setLocked: function (A) {
        e = A;
      },
      setClear: function (e) {
        if (i !== e) {
          A.clearDepth(e);
          i = e;
        }
      },
      reset: function () {
        e = false;
        t = null;
        n = null;
        i = null;
      },
    };
  })();
  const o = new (function () {
    let e = false;
    let t = null;
    let n = null;
    let i = null;
    let r = null;
    let o = null;
    let s = null;
    let a = null;
    let B = null;
    return {
      setTest: function (t) {
        if (!e) {
          if (t) {
            dA(A.STENCIL_TEST);
          } else {
            pA(A.STENCIL_TEST);
          }
        }
      },
      setMask: function (n) {
        if (t !== n && !e) {
          A.stencilMask(n);
          t = n;
        }
      },
      setFunc: function (e, t, o) {
        if (n !== e || i !== t || r !== o) {
          A.stencilFunc(e, t, o);
          n = e;
          i = t;
          r = o;
        }
      },
      setOp: function (e, t, n) {
        if (o !== e || s !== t || a !== n) {
          A.stencilOp(e, t, n);
          o = e;
          s = t;
          a = n;
        }
      },
      setLocked: function (A) {
        e = A;
      },
      setClear: function (e) {
        if (B !== e) {
          A.clearStencil(e);
          B = e;
        }
      },
      reset: function () {
        e = false;
        t = null;
        n = null;
        i = null;
        r = null;
        o = null;
        s = null;
        a = null;
        B = null;
      },
    };
  })();
  const s = new WeakMap();
  const g = new WeakMap();
  let E = {};
  let Q = {};
  let u = new WeakMap();
  let l = [];
  let h = null;
  let I = false;
  let _ = null;
  let Z = null;
  let q = null;
  let $ = null;
  let AA = null;
  let eA = null;
  let tA = null;
  let nA = false;
  let iA = null;
  let rA = null;
  let oA = null;
  let sA = null;
  let aA = null;
  const BA = A.getParameter(A.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let cA = false;
  let gA = 0;
  const EA = A.getParameter(A.VERSION);
  if (EA.indexOf("WebGL") !== -1) {
    gA = parseFloat(/^WebGL (\d)/.exec(EA)[1]);
    cA = gA >= 1;
  } else if (EA.indexOf("OpenGL ES") !== -1) {
    gA = parseFloat(/^OpenGL ES (\d)/.exec(EA)[1]);
    cA = gA >= 2;
  }
  let QA = null;
  let uA = {};
  const lA = A.getParameter(A.SCISSOR_BOX);
  const hA = A.getParameter(A.VIEWPORT);
  const wA = new Vector4().fromArray(lA);
  const CA = new Vector4().fromArray(hA);
  function IA(e, t, i, r) {
    const o = new Uint8Array(4);
    const s = A.createTexture();
    A.bindTexture(e, s);
    A.texParameteri(e, A.TEXTURE_MIN_FILTER, A.NEAREST);
    A.texParameteri(e, A.TEXTURE_MAG_FILTER, A.NEAREST);
    for (let s = 0; s < i; s++) {
      if (!n || (e !== A.TEXTURE_3D && e !== A.TEXTURE_2D_ARRAY)) {
        A.texImage2D(t + s, 0, A.RGBA, 1, 1, 0, A.RGBA, A.UNSIGNED_BYTE, o);
      } else {
        A.texImage3D(t, 0, A.RGBA, 1, 1, r, 0, A.RGBA, A.UNSIGNED_BYTE, o);
      }
    }
    return s;
  }
  const MA = {};
  function dA(e) {
    if (E[e] !== true) {
      A.enable(e);
      E[e] = true;
    }
  }
  function pA(e) {
    if (E[e] !== false) {
      A.disable(e);
      E[e] = false;
    }
  }
  MA[A.TEXTURE_2D] = IA(A.TEXTURE_2D, A.TEXTURE_2D, 1);
  MA[A.TEXTURE_CUBE_MAP] = IA(
    A.TEXTURE_CUBE_MAP,
    A.TEXTURE_CUBE_MAP_POSITIVE_X,
    6,
  );
  if (n) {
    MA[A.TEXTURE_2D_ARRAY] = IA(A.TEXTURE_2D_ARRAY, A.TEXTURE_2D_ARRAY, 1, 1);
    MA[A.TEXTURE_3D] = IA(A.TEXTURE_3D, A.TEXTURE_3D, 1, 1);
  }
  i.setClear(0, 0, 0, 1);
  r.setClear(1);
  o.setClear(0);
  dA(A.DEPTH_TEST);
  r.setFunc(LessEqualDepth);
  DA(false);
  YA(CullFaceBack);
  dA(A.CULL_FACE);
  FA(NoBlending);
  const mA = {
    [AddEquation]: A.FUNC_ADD,
    [SubtractEquation]: A.FUNC_SUBTRACT,
    [ReverseSubtractEquation]: A.FUNC_REVERSE_SUBTRACT,
  };
  if (n) {
    mA[MinEquation] = A.MIN;
    mA[MaxEquation] = A.MAX;
  } else {
    const A = e.get("EXT_blend_minmax");
    if (A !== null) {
      mA[MinEquation] = A.MIN_EXT;
      mA[MaxEquation] = A.MAX_EXT;
    }
  }
  const fA = {
    [ZeroFactor]: A.ZERO,
    [OneFactor]: A.ONE,
    [SrcColorFactor]: A.SRC_COLOR,
    [SrcAlphaFactor]: A.SRC_ALPHA,
    [SrcAlphaSaturateFactor]: A.SRC_ALPHA_SATURATE,
    [DstColorFactor]: A.DST_COLOR,
    [DstAlphaFactor]: A.DST_ALPHA,
    [OneMinusSrcColorFactor]: A.ONE_MINUS_SRC_COLOR,
    [OneMinusSrcAlphaFactor]: A.ONE_MINUS_SRC_ALPHA,
    [OneMinusDstColorFactor]: A.ONE_MINUS_DST_COLOR,
    [OneMinusDstAlphaFactor]: A.ONE_MINUS_DST_ALPHA,
  };
  function FA(e, t, n, i, r, o, s, a) {
    if (e !== NoBlending) {
      if (I === false) {
        dA(A.BLEND);
        I = true;
      }
      if (e === CustomBlending) {
        r = r || t;
        o = o || n;
        s = s || i;
        if (t !== Z || r !== AA) {
          A.blendEquationSeparate(mA[t], mA[r]);
          Z = t;
          AA = r;
        }
        if (n !== q || i !== $ || o !== eA || s !== tA) {
          A.blendFuncSeparate(fA[n], fA[i], fA[o], fA[s]);
          q = n;
          $ = i;
          eA = o;
          tA = s;
        }
        _ = e;
        nA = false;
      } else if (e !== _ || a !== nA) {
        if (Z !== AddEquation || AA !== AddEquation) {
          A.blendEquation(A.FUNC_ADD);
          Z = AddEquation;
          AA = AddEquation;
        }
        if (a) {
          switch (e) {
            case NormalBlending:
              A.blendFuncSeparate(
                A.ONE,
                A.ONE_MINUS_SRC_ALPHA,
                A.ONE,
                A.ONE_MINUS_SRC_ALPHA,
              );
              break;
            case AdditiveBlending:
              A.blendFunc(A.ONE, A.ONE);
              break;
            case SubtractiveBlending:
              A.blendFuncSeparate(A.ZERO, A.ONE_MINUS_SRC_COLOR, A.ZERO, A.ONE);
              break;
            case MultiplyBlending:
              A.blendFuncSeparate(A.ZERO, A.SRC_COLOR, A.ZERO, A.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", e);
          }
        } else {
          switch (e) {
            case NormalBlending:
              A.blendFuncSeparate(
                A.SRC_ALPHA,
                A.ONE_MINUS_SRC_ALPHA,
                A.ONE,
                A.ONE_MINUS_SRC_ALPHA,
              );
              break;
            case AdditiveBlending:
              A.blendFunc(A.SRC_ALPHA, A.ONE);
              break;
            case SubtractiveBlending:
              A.blendFuncSeparate(A.ZERO, A.ONE_MINUS_SRC_COLOR, A.ZERO, A.ONE);
              break;
            case MultiplyBlending:
              A.blendFunc(A.ZERO, A.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", e);
          }
        }
        q = null;
        $ = null;
        eA = null;
        tA = null;
        _ = e;
        nA = a;
      }
    } else if (I === true) {
      pA(A.BLEND);
      I = false;
    }
  }
  function DA(e) {
    if (iA !== e) {
      if (e) {
        A.frontFace(A.CW);
      } else {
        A.frontFace(A.CCW);
      }
      iA = e;
    }
  }
  function YA(e) {
    if (e !== CullFaceNone) {
      dA(A.CULL_FACE);
      if (e !== rA) {
        if (e === CullFaceBack) {
          A.cullFace(A.BACK);
        } else if (e === CullFaceFront) {
          A.cullFace(A.FRONT);
        } else {
          A.cullFace(A.FRONT_AND_BACK);
        }
      }
    } else {
      pA(A.CULL_FACE);
    }
    rA = e;
  }
  function NA(e, t, n) {
    if (e) {
      dA(A.POLYGON_OFFSET_FILL);
      if (sA !== t || aA !== n) {
        A.polygonOffset(t, n);
        sA = t;
        aA = n;
      }
    } else {
      pA(A.POLYGON_OFFSET_FILL);
    }
  }
  return {
    buffers: {
      color: i,
      depth: r,
      stencil: o,
    },
    enable: dA,
    disable: pA,
    bindFramebuffer: function (e, t) {
      return (
        Q[e] !== t &&
        (A.bindFramebuffer(e, t),
        (Q[e] = t),
        n &&
          (e === A.DRAW_FRAMEBUFFER && (Q[A.FRAMEBUFFER] = t),
          e === A.FRAMEBUFFER && (Q[A.DRAW_FRAMEBUFFER] = t)),
        true)
      );
    },
    drawBuffers: function (n, i) {
      let r = l;
      let o = false;
      if (n) {
        r = u.get(i);
        if (r === undefined) {
          r = [];
          u.set(i, r);
        }
        if (n.isWebGLMultipleRenderTargets) {
          const e = n.texture;
          if (r.length !== e.length || r[0] !== A.COLOR_ATTACHMENT0) {
            for (let t = 0, n = e.length; t < n; t++) {
              r[t] = A.COLOR_ATTACHMENT0 + t;
            }
            r.length = e.length;
            o = true;
          }
        } else if (r[0] !== A.COLOR_ATTACHMENT0) {
          r[0] = A.COLOR_ATTACHMENT0;
          o = true;
        }
      } else if (r[0] !== A.BACK) {
        r[0] = A.BACK;
        o = true;
      }
      if (o) {
        if (t.isWebGL2) {
          A.drawBuffers(r);
        } else {
          e.get("WEBGL_draw_buffers").drawBuffersWEBGL(r);
        }
      }
    },
    useProgram: function (e) {
      return h !== e && (A.useProgram(e), (h = e), true);
    },
    setBlending: FA,
    setMaterial: function (e, t) {
      if (e.side === DoubleSide) {
        pA(A.CULL_FACE);
      } else {
        dA(A.CULL_FACE);
      }
      let n = e.side === BackSide;
      if (t) {
        n = !n;
      }
      DA(n);
      if (e.blending === NormalBlending && e.transparent === false) {
        FA(NoBlending);
      } else {
        FA(
          e.blending,
          e.blendEquation,
          e.blendSrc,
          e.blendDst,
          e.blendEquationAlpha,
          e.blendSrcAlpha,
          e.blendDstAlpha,
          e.premultipliedAlpha,
        );
      }
      r.setFunc(e.depthFunc);
      r.setTest(e.depthTest);
      r.setMask(e.depthWrite);
      i.setMask(e.colorWrite);
      const s = e.stencilWrite;
      o.setTest(s);
      if (s) {
        o.setMask(e.stencilWriteMask);
        o.setFunc(e.stencilFunc, e.stencilRef, e.stencilFuncMask);
        o.setOp(e.stencilFail, e.stencilZFail, e.stencilZPass);
      }
      NA(e.polygonOffset, e.polygonOffsetFactor, e.polygonOffsetUnits);
      if (e.alphaToCoverage === true) {
        dA(A.SAMPLE_ALPHA_TO_COVERAGE);
      } else {
        pA(A.SAMPLE_ALPHA_TO_COVERAGE);
      }
    },
    setFlipSided: DA,
    setCullFace: YA,
    setLineWidth: function (e) {
      if (e !== oA) {
        if (cA) {
          A.lineWidth(e);
        }
        oA = e;
      }
    },
    setPolygonOffset: NA,
    setScissorTest: function (e) {
      if (e) {
        dA(A.SCISSOR_TEST);
      } else {
        pA(A.SCISSOR_TEST);
      }
    },
    activeTexture: function (e = A.TEXTURE0 + BA - 1) {
      if (QA !== e) {
        A.activeTexture(e);
        QA = e;
      }
    },
    bindTexture: function (e, t, n = QA === null ? A.TEXTURE0 + BA - 1 : QA) {
      let i = uA[n];
      if (i === undefined) {
        i = {
          type: undefined,
          texture: undefined,
        };
        uA[n] = i;
      }
      if (i.type !== e || i.texture !== t) {
        if (QA !== n) {
          A.activeTexture(n);
          QA = n;
        }
        A.bindTexture(e, t || MA[e]);
        i.type = e;
        i.texture = t;
      }
    },
    unbindTexture: function () {
      const e = uA[QA];
      if (e !== undefined && e.type !== undefined) {
        A.bindTexture(e.type, null);
        e.type = undefined;
        e.texture = undefined;
      }
    },
    compressedTexImage2D: function () {
      try {
        A.compressedTexImage2D.apply(A, arguments);
      } catch (A) {
        console.error("THREE.WebGLState:", A);
      }
    },
    compressedTexImage3D: function () {
      try {
        A.compressedTexImage3D.apply(A, arguments);
      } catch (A) {
        console.error("THREE.WebGLState:", A);
      }
    },
    texImage2D: function () {
      try {
        A.texImage2D.apply(A, arguments);
      } catch (A) {
        console.error("THREE.WebGLState:", A);
      }
    },
    texImage3D: function () {
      try {
        A.texImage3D.apply(A, arguments);
      } catch (A) {
        console.error("THREE.WebGLState:", A);
      }
    },
    updateUBOMapping: function (e, t) {
      let n = g.get(t);
      if (n === undefined) {
        n = new WeakMap();
        g.set(t, n);
      }
      let i = n.get(e);
      if (i === undefined) {
        i = A.getUniformBlockIndex(t, e.name);
        n.set(e, i);
      }
    },
    uniformBlockBinding: function (e, t) {
      const n = g.get(t).get(e);
      if (s.get(t) !== n) {
        A.uniformBlockBinding(t, n, e.__bindingPointIndex);
        s.set(t, n);
      }
    },
    texStorage2D: function () {
      try {
        A.texStorage2D.apply(A, arguments);
      } catch (A) {
        console.error("THREE.WebGLState:", A);
      }
    },
    texStorage3D: function () {
      try {
        A.texStorage3D.apply(A, arguments);
      } catch (A) {
        console.error("THREE.WebGLState:", A);
      }
    },
    texSubImage2D: function () {
      try {
        A.texSubImage2D.apply(A, arguments);
      } catch (A) {
        console.error("THREE.WebGLState:", A);
      }
    },
    texSubImage3D: function () {
      try {
        A.texSubImage3D.apply(A, arguments);
      } catch (A) {
        console.error("THREE.WebGLState:", A);
      }
    },
    compressedTexSubImage2D: function () {
      try {
        A.compressedTexSubImage2D.apply(A, arguments);
      } catch (A) {
        console.error("THREE.WebGLState:", A);
      }
    },
    compressedTexSubImage3D: function () {
      try {
        A.compressedTexSubImage3D.apply(A, arguments);
      } catch (A) {
        console.error("THREE.WebGLState:", A);
      }
    },
    scissor: function (e) {
      if (wA.equals(e) === false) {
        A.scissor(e.x, e.y, e.z, e.w);
        wA.copy(e);
      }
    },
    viewport: function (e) {
      if (CA.equals(e) === false) {
        A.viewport(e.x, e.y, e.z, e.w);
        CA.copy(e);
      }
    },
    reset: function () {
      A.disable(A.BLEND);
      A.disable(A.CULL_FACE);
      A.disable(A.DEPTH_TEST);
      A.disable(A.POLYGON_OFFSET_FILL);
      A.disable(A.SCISSOR_TEST);
      A.disable(A.STENCIL_TEST);
      A.disable(A.SAMPLE_ALPHA_TO_COVERAGE);
      A.blendEquation(A.FUNC_ADD);
      A.blendFunc(A.ONE, A.ZERO);
      A.blendFuncSeparate(A.ONE, A.ZERO, A.ONE, A.ZERO);
      A.colorMask(true, true, true, true);
      A.clearColor(0, 0, 0, 0);
      A.depthMask(true);
      A.depthFunc(A.LESS);
      A.clearDepth(1);
      A.stencilMask(4294967295);
      A.stencilFunc(A.ALWAYS, 0, 4294967295);
      A.stencilOp(A.KEEP, A.KEEP, A.KEEP);
      A.clearStencil(0);
      A.cullFace(A.BACK);
      A.frontFace(A.CCW);
      A.polygonOffset(0, 0);
      A.activeTexture(A.TEXTURE0);
      A.bindFramebuffer(A.FRAMEBUFFER, null);
      if (n === true) {
        A.bindFramebuffer(A.DRAW_FRAMEBUFFER, null);
        A.bindFramebuffer(A.READ_FRAMEBUFFER, null);
      }
      A.useProgram(null);
      A.lineWidth(1);
      A.scissor(0, 0, A.canvas.width, A.canvas.height);
      A.viewport(0, 0, A.canvas.width, A.canvas.height);
      E = {};
      QA = null;
      uA = {};
      Q = {};
      u = new WeakMap();
      l = [];
      h = null;
      I = false;
      _ = null;
      Z = null;
      q = null;
      $ = null;
      AA = null;
      eA = null;
      tA = null;
      nA = false;
      iA = null;
      rA = null;
      oA = null;
      sA = null;
      aA = null;
      wA.set(0, 0, A.canvas.width, A.canvas.height);
      CA.set(0, 0, A.canvas.width, A.canvas.height);
      i.reset();
      r.reset();
      o.reset();
    },
  };
}
function pa(A, e, t, n, i, r, o) {
  const s = i.isWebGL2;
  const a = i.maxTextures;
  const B = i.maxCubemapSize;
  const c = i.maxTextureSize;
  const g = i.maxSamples;
  const E = e.has("WEBGL_multisampled_render_to_texture")
    ? e.get("WEBGL_multisampled_render_to_texture")
    : null;
  const Q =
    typeof navigator != "undefined" &&
    /OculusBrowser/g.test(navigator.userAgent);
  const u = new WeakMap();
  let l;
  const h = new WeakMap();
  let w = false;
  try {
    w =
      typeof OffscreenCanvas != "undefined" &&
      new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch (A) {}
  function C(A, e) {
    if (w) {
      return new OffscreenCanvas(A, e);
    } else {
      return Zt("canvas");
    }
  }
  function I(A, e, t, n) {
    let i = 1;
    if (A.width > n || A.height > n) {
      i = n / Math.max(A.width, A.height);
    }
    if (i < 1 || e === true) {
      if (
        (typeof HTMLImageElement != "undefined" &&
          A instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement != "undefined" &&
          A instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap != "undefined" && A instanceof ImageBitmap)
      ) {
        const n = e ? Jt : Math.floor;
        const r = n(i * A.width);
        const o = n(i * A.height);
        if (l === undefined) {
          l = C(r, o);
        }
        const s = t ? C(r, o) : l;
        s.width = r;
        s.height = o;
        s.getContext("2d").drawImage(A, 0, 0, r, o);
        console.warn(
          "THREE.WebGLRenderer: Texture has been resized from (" +
            A.width +
            "x" +
            A.height +
            ") to (" +
            r +
            "x" +
            o +
            ").",
        );
        return s;
      }
      if ("data" in A) {
        console.warn(
          "THREE.WebGLRenderer: Image in DataTexture is too big (" +
            A.width +
            "x" +
            A.height +
            ").",
        );
      }
      return A;
    }
    return A;
  }
  function M(A) {
    return kt(A.width) && kt(A.height);
  }
  function d(A, e) {
    return (
      A.generateMipmaps &&
      e &&
      A.minFilter !== NearestFilter &&
      A.minFilter !== LinearFilter
    );
  }
  function p(e) {
    A.generateMipmap(e);
  }
  function m(t, n, i, r, o = false) {
    if (s === false) {
      return n;
    }
    if (t !== null) {
      if (A[t] !== undefined) {
        return A[t];
      }
      console.warn(
        "THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" +
          t +
          "'",
      );
    }
    let a = n;
    if (n === A.RED) {
      if (i === A.FLOAT) {
        a = A.R32F;
      }
      if (i === A.HALF_FLOAT) {
        a = A.R16F;
      }
      if (i === A.UNSIGNED_BYTE) {
        a = A.R8;
      }
    }
    if (n === A.RG) {
      if (i === A.FLOAT) {
        a = A.RG32F;
      }
      if (i === A.HALF_FLOAT) {
        a = A.RG16F;
      }
      if (i === A.UNSIGNED_BYTE) {
        a = A.RG8;
      }
    }
    if (n === A.RGBA) {
      if (i === A.FLOAT) {
        a = A.RGBA32F;
      }
      if (i === A.HALF_FLOAT) {
        a = A.RGBA16F;
      }
      if (i === A.UNSIGNED_BYTE) {
        a = r === SRGBColorSpace && o === false ? A.SRGB8_ALPHA8 : A.RGBA8;
      }
      if (i === A.UNSIGNED_SHORT_4_4_4_4) {
        a = A.RGBA4;
      }
      if (i === A.UNSIGNED_SHORT_5_5_5_1) {
        a = A.RGB5_A1;
      }
    }
    if (
      a === A.R16F ||
      a === A.R32F ||
      a === A.RG16F ||
      a === A.RG32F ||
      a === A.RGBA16F ||
      a === A.RGBA32F
    ) {
      e.get("EXT_color_buffer_float");
    }
    return a;
  }
  function f(A, e, t) {
    if (
      d(A, t) === true ||
      (A.isFramebufferTexture &&
        A.minFilter !== NearestFilter &&
        A.minFilter !== LinearFilter)
    ) {
      return Math.log2(Math.max(e.width, e.height)) + 1;
    } else if (A.mipmaps !== undefined && A.mipmaps.length > 0) {
      return A.mipmaps.length;
    } else if (A.isCompressedTexture && Array.isArray(A.image)) {
      return e.mipmaps.length;
    } else {
      return 1;
    }
  }
  function F(e) {
    if (
      e === NearestFilter ||
      e === NearestMipmapNearestFilter ||
      e === NearestMipmapLinearFilter
    ) {
      return A.NEAREST;
    } else {
      return A.LINEAR;
    }
  }
  function D(A) {
    const e = A.target;
    e.removeEventListener("dispose", D);
    (function (A) {
      const e = n.get(A);
      if (e.__webglInit === undefined) {
        return;
      }
      const t = A.source;
      const i = h.get(t);
      if (i) {
        const n = i[e.__cacheKey];
        n.usedTimes--;
        if (n.usedTimes === 0) {
          N(A);
        }
        if (Object.keys(i).length === 0) {
          h.delete(t);
        }
      }
      n.remove(A);
    })(e);
    if (e.isVideoTexture) {
      u.delete(e);
    }
  }
  function Y(e) {
    const t = e.target;
    t.removeEventListener("dispose", Y);
    (function (e) {
      const t = e.texture;
      const i = n.get(e);
      const r = n.get(t);
      if (r.__webglTexture !== undefined) {
        A.deleteTexture(r.__webglTexture);
        o.memory.textures--;
      }
      if (e.depthTexture) {
        e.depthTexture.dispose();
      }
      if (e.isWebGLCubeRenderTarget) {
        for (let e = 0; e < 6; e++) {
          A.deleteFramebuffer(i.__webglFramebuffer[e]);
          if (i.__webglDepthbuffer) {
            A.deleteRenderbuffer(i.__webglDepthbuffer[e]);
          }
        }
      } else {
        A.deleteFramebuffer(i.__webglFramebuffer);
        if (i.__webglDepthbuffer) {
          A.deleteRenderbuffer(i.__webglDepthbuffer);
        }
        if (i.__webglMultisampledFramebuffer) {
          A.deleteFramebuffer(i.__webglMultisampledFramebuffer);
        }
        if (i.__webglColorRenderbuffer) {
          for (let e = 0; e < i.__webglColorRenderbuffer.length; e++) {
            if (i.__webglColorRenderbuffer[e]) {
              A.deleteRenderbuffer(i.__webglColorRenderbuffer[e]);
            }
          }
        }
        if (i.__webglDepthRenderbuffer) {
          A.deleteRenderbuffer(i.__webglDepthRenderbuffer);
        }
      }
      if (e.isWebGLMultipleRenderTargets) {
        for (let e = 0, i = t.length; e < i; e++) {
          const i = n.get(t[e]);
          if (i.__webglTexture) {
            A.deleteTexture(i.__webglTexture);
            o.memory.textures--;
          }
          n.remove(t[e]);
        }
      }
      n.remove(t);
      n.remove(e);
    })(t);
  }
  function N(e) {
    const t = n.get(e);
    A.deleteTexture(t.__webglTexture);
    const i = e.source;
    delete h.get(i)[t.__cacheKey];
    o.memory.textures--;
  }
  let y = 0;
  function U(e, i) {
    const r = n.get(e);
    if (e.isVideoTexture) {
      (function (A) {
        const e = o.render.frame;
        if (u.get(A) !== e) {
          u.set(A, e);
          A.update();
        }
      })(e);
    }
    if (
      e.isRenderTargetTexture === false &&
      e.version > 0 &&
      r.__version !== e.version
    ) {
      const A = e.image;
      if (A === null) {
        console.warn(
          "THREE.WebGLRenderer: Texture marked for update but no image data found.",
        );
      } else {
        if (A.complete !== false) {
          S(r, e, i);
          return;
        }
        console.warn(
          "THREE.WebGLRenderer: Texture marked for update but image is incomplete",
        );
      }
    }
    t.bindTexture(A.TEXTURE_2D, r.__webglTexture, A.TEXTURE0 + i);
  }
  const T = {
    [RepeatWrapping]: A.REPEAT,
    [ClampToEdgeWrapping]: A.CLAMP_TO_EDGE,
    [MirroredRepeatWrapping]: A.MIRRORED_REPEAT,
  };
  const x = {
    [NearestFilter]: A.NEAREST,
    [NearestMipmapNearestFilter]: A.NEAREST_MIPMAP_NEAREST,
    [NearestMipmapLinearFilter]: A.NEAREST_MIPMAP_LINEAR,
    [LinearFilter]: A.LINEAR,
    [LinearMipmapNearestFilter]: A.LINEAR_MIPMAP_NEAREST,
    [LinearMipmapLinearFilter]: A.LINEAR_MIPMAP_LINEAR,
  };
  const R = {
    [NeverCompare]: A.NEVER,
    [AlwaysCompare]: A.ALWAYS,
    [LessCompare]: A.LESS,
    [LessEqualCompare]: A.LEQUAL,
    [EqualCompare]: A.EQUAL,
    [GreaterEqualCompare]: A.GEQUAL,
    [GreaterCompare]: A.GREATER,
    [NotEqualCompare]: A.NOTEQUAL,
  };
  function G(t, r, o) {
    if (o) {
      A.texParameteri(t, A.TEXTURE_WRAP_S, T[r.wrapS]);
      A.texParameteri(t, A.TEXTURE_WRAP_T, T[r.wrapT]);
      if (t === A.TEXTURE_3D || t === A.TEXTURE_2D_ARRAY) {
        A.texParameteri(t, A.TEXTURE_WRAP_R, T[r.wrapR]);
      }
      A.texParameteri(t, A.TEXTURE_MAG_FILTER, x[r.magFilter]);
      A.texParameteri(t, A.TEXTURE_MIN_FILTER, x[r.minFilter]);
    } else {
      A.texParameteri(t, A.TEXTURE_WRAP_S, A.CLAMP_TO_EDGE);
      A.texParameteri(t, A.TEXTURE_WRAP_T, A.CLAMP_TO_EDGE);
      if (t === A.TEXTURE_3D || t === A.TEXTURE_2D_ARRAY) {
        A.texParameteri(t, A.TEXTURE_WRAP_R, A.CLAMP_TO_EDGE);
      }
      if (r.wrapS !== ClampToEdgeWrapping || r.wrapT !== ClampToEdgeWrapping) {
        console.warn(
          "THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping.",
        );
      }
      A.texParameteri(t, A.TEXTURE_MAG_FILTER, F(r.magFilter));
      A.texParameteri(t, A.TEXTURE_MIN_FILTER, F(r.minFilter));
      if (r.minFilter !== NearestFilter && r.minFilter !== LinearFilter) {
        console.warn(
          "THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.",
        );
      }
    }
    if (r.compareFunction) {
      A.texParameteri(t, A.TEXTURE_COMPARE_MODE, A.COMPARE_REF_TO_TEXTURE);
      A.texParameteri(t, A.TEXTURE_COMPARE_FUNC, R[r.compareFunction]);
    }
    if (e.has("EXT_texture_filter_anisotropic") === true) {
      const o = e.get("EXT_texture_filter_anisotropic");
      if (r.magFilter === NearestFilter) {
        return;
      }
      if (
        r.minFilter !== NearestMipmapLinearFilter &&
        r.minFilter !== LinearMipmapLinearFilter
      ) {
        return;
      }
      if (r.type === FloatType && e.has("OES_texture_float_linear") === false) {
        return;
      }
      if (
        s === false &&
        r.type === HalfFloatType &&
        e.has("OES_texture_half_float_linear") === false
      ) {
        return;
      }
      if (r.anisotropy > 1 || n.get(r).__currentAnisotropy) {
        A.texParameterf(
          t,
          o.TEXTURE_MAX_ANISOTROPY_EXT,
          Math.min(r.anisotropy, i.getMaxAnisotropy()),
        );
        n.get(r).__currentAnisotropy = r.anisotropy;
      }
    }
  }
  function b(e, t) {
    let n = false;
    if (e.__webglInit === undefined) {
      e.__webglInit = true;
      t.addEventListener("dispose", D);
    }
    const i = t.source;
    let r = h.get(i);
    if (r === undefined) {
      r = {};
      h.set(i, r);
    }
    const s = (function (A) {
      const e = [];
      e.push(A.wrapS);
      e.push(A.wrapT);
      e.push(A.wrapR || 0);
      e.push(A.magFilter);
      e.push(A.minFilter);
      e.push(A.anisotropy);
      e.push(A.internalFormat);
      e.push(A.format);
      e.push(A.type);
      e.push(A.generateMipmaps);
      e.push(A.premultiplyAlpha);
      e.push(A.flipY);
      e.push(A.unpackAlignment);
      e.push(A.colorSpace);
      return e.join();
    })(t);
    if (s !== e.__cacheKey) {
      if (r[s] === undefined) {
        r[s] = {
          texture: A.createTexture(),
          usedTimes: 0,
        };
        o.memory.textures++;
        n = true;
      }
      r[s].usedTimes++;
      const i = r[e.__cacheKey];
      if (i !== undefined) {
        r[e.__cacheKey].usedTimes--;
        if (i.usedTimes === 0) {
          N(t);
        }
      }
      e.__cacheKey = s;
      e.__webglTexture = r[s].texture;
    }
    return n;
  }
  function S(e, i, o) {
    let a = A.TEXTURE_2D;
    if (i.isDataArrayTexture || i.isCompressedArrayTexture) {
      a = A.TEXTURE_2D_ARRAY;
    }
    if (i.isData3DTexture) {
      a = A.TEXTURE_3D;
    }
    const B = b(e, i);
    const g = i.source;
    t.bindTexture(a, e.__webglTexture, A.TEXTURE0 + o);
    const E = n.get(g);
    if (g.version !== E.__version || B === true) {
      t.activeTexture(A.TEXTURE0 + o);
      A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL, i.flipY);
      A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL, i.premultiplyAlpha);
      A.pixelStorei(A.UNPACK_ALIGNMENT, i.unpackAlignment);
      A.pixelStorei(A.UNPACK_COLORSPACE_CONVERSION_WEBGL, A.NONE);
      const e =
        (function (A) {
          return (
            !s &&
            (A.wrapS !== ClampToEdgeWrapping ||
              A.wrapT !== ClampToEdgeWrapping ||
              (A.minFilter !== NearestFilter && A.minFilter !== LinearFilter))
          );
        })(i) && M(i.image) === false;
      let n = I(i.image, e, false, c);
      n = z(i, n);
      const Q = M(n) || s;
      const u = r.convert(i.format, i.colorSpace);
      let l;
      let h = r.convert(i.type);
      let w = m(i.internalFormat, u, h, i.colorSpace);
      G(a, i, Q);
      const C = i.mipmaps;
      const F = s && i.isVideoTexture !== true;
      const D = E.__version === undefined || B === true;
      const Y = f(i, n, Q);
      if (i.isDepthTexture) {
        w = A.DEPTH_COMPONENT;
        if (s) {
          w =
            i.type === FloatType
              ? A.DEPTH_COMPONENT32F
              : i.type === UnsignedIntType
                ? A.DEPTH_COMPONENT24
                : i.type === UnsignedInt248Type
                  ? A.DEPTH24_STENCIL8
                  : A.DEPTH_COMPONENT16;
        } else if (i.type === FloatType) {
          console.error(
            "WebGLRenderer: Floating point depth texture requires WebGL2.",
          );
        }
        if (
          i.format === DepthFormat &&
          w === A.DEPTH_COMPONENT &&
          i.type !== UnsignedShortType &&
          i.type !== UnsignedIntType
        ) {
          console.warn(
            "THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture.",
          );
          i.type = UnsignedIntType;
          h = r.convert(i.type);
        }
        if (i.format === DepthStencilFormat && w === A.DEPTH_COMPONENT) {
          w = A.DEPTH_STENCIL;
          if (i.type !== UnsignedInt248Type) {
            console.warn(
              "THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture.",
            );
            i.type = UnsignedInt248Type;
            h = r.convert(i.type);
          }
        }
        if (D) {
          if (F) {
            t.texStorage2D(A.TEXTURE_2D, 1, w, n.width, n.height);
          } else {
            t.texImage2D(A.TEXTURE_2D, 0, w, n.width, n.height, 0, u, h, null);
          }
        }
      } else if (i.isDataTexture) {
        if (C.length > 0 && Q) {
          if (F && D) {
            t.texStorage2D(A.TEXTURE_2D, Y, w, C[0].width, C[0].height);
          }
          for (let e = 0, n = C.length; e < n; e++) {
            l = C[e];
            if (F) {
              t.texSubImage2D(
                A.TEXTURE_2D,
                e,
                0,
                0,
                l.width,
                l.height,
                u,
                h,
                l.data,
              );
            } else {
              t.texImage2D(
                A.TEXTURE_2D,
                e,
                w,
                l.width,
                l.height,
                0,
                u,
                h,
                l.data,
              );
            }
          }
          i.generateMipmaps = false;
        } else if (F) {
          if (D) {
            t.texStorage2D(A.TEXTURE_2D, Y, w, n.width, n.height);
          }
          t.texSubImage2D(
            A.TEXTURE_2D,
            0,
            0,
            0,
            n.width,
            n.height,
            u,
            h,
            n.data,
          );
        } else {
          t.texImage2D(A.TEXTURE_2D, 0, w, n.width, n.height, 0, u, h, n.data);
        }
      } else if (i.isCompressedTexture) {
        if (i.isCompressedArrayTexture) {
          if (F && D) {
            t.texStorage3D(
              A.TEXTURE_2D_ARRAY,
              Y,
              w,
              C[0].width,
              C[0].height,
              n.depth,
            );
          }
          for (let e = 0, r = C.length; e < r; e++) {
            l = C[e];
            if (i.format !== RGBAFormat) {
              if (u !== null) {
                if (F) {
                  t.compressedTexSubImage3D(
                    A.TEXTURE_2D_ARRAY,
                    e,
                    0,
                    0,
                    0,
                    l.width,
                    l.height,
                    n.depth,
                    u,
                    l.data,
                    0,
                    0,
                  );
                } else {
                  t.compressedTexImage3D(
                    A.TEXTURE_2D_ARRAY,
                    e,
                    w,
                    l.width,
                    l.height,
                    n.depth,
                    0,
                    l.data,
                    0,
                    0,
                  );
                }
              } else {
                console.warn(
                  "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                );
              }
            } else if (F) {
              t.texSubImage3D(
                A.TEXTURE_2D_ARRAY,
                e,
                0,
                0,
                0,
                l.width,
                l.height,
                n.depth,
                u,
                h,
                l.data,
              );
            } else {
              t.texImage3D(
                A.TEXTURE_2D_ARRAY,
                e,
                w,
                l.width,
                l.height,
                n.depth,
                0,
                u,
                h,
                l.data,
              );
            }
          }
        } else {
          if (F && D) {
            t.texStorage2D(A.TEXTURE_2D, Y, w, C[0].width, C[0].height);
          }
          for (let e = 0, n = C.length; e < n; e++) {
            l = C[e];
            if (i.format !== RGBAFormat) {
              if (u !== null) {
                if (F) {
                  t.compressedTexSubImage2D(
                    A.TEXTURE_2D,
                    e,
                    0,
                    0,
                    l.width,
                    l.height,
                    u,
                    l.data,
                  );
                } else {
                  t.compressedTexImage2D(
                    A.TEXTURE_2D,
                    e,
                    w,
                    l.width,
                    l.height,
                    0,
                    l.data,
                  );
                }
              } else {
                console.warn(
                  "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                );
              }
            } else if (F) {
              t.texSubImage2D(
                A.TEXTURE_2D,
                e,
                0,
                0,
                l.width,
                l.height,
                u,
                h,
                l.data,
              );
            } else {
              t.texImage2D(
                A.TEXTURE_2D,
                e,
                w,
                l.width,
                l.height,
                0,
                u,
                h,
                l.data,
              );
            }
          }
        }
      } else if (i.isDataArrayTexture) {
        if (F) {
          if (D) {
            t.texStorage3D(
              A.TEXTURE_2D_ARRAY,
              Y,
              w,
              n.width,
              n.height,
              n.depth,
            );
          }
          t.texSubImage3D(
            A.TEXTURE_2D_ARRAY,
            0,
            0,
            0,
            0,
            n.width,
            n.height,
            n.depth,
            u,
            h,
            n.data,
          );
        } else {
          t.texImage3D(
            A.TEXTURE_2D_ARRAY,
            0,
            w,
            n.width,
            n.height,
            n.depth,
            0,
            u,
            h,
            n.data,
          );
        }
      } else if (i.isData3DTexture) {
        if (F) {
          if (D) {
            t.texStorage3D(A.TEXTURE_3D, Y, w, n.width, n.height, n.depth);
          }
          t.texSubImage3D(
            A.TEXTURE_3D,
            0,
            0,
            0,
            0,
            n.width,
            n.height,
            n.depth,
            u,
            h,
            n.data,
          );
        } else {
          t.texImage3D(
            A.TEXTURE_3D,
            0,
            w,
            n.width,
            n.height,
            n.depth,
            0,
            u,
            h,
            n.data,
          );
        }
      } else if (i.isFramebufferTexture) {
        if (D) {
          if (F) {
            t.texStorage2D(A.TEXTURE_2D, Y, w, n.width, n.height);
          } else {
            let e = n.width;
            let i = n.height;
            for (let n = 0; n < Y; n++) {
              t.texImage2D(A.TEXTURE_2D, n, w, e, i, 0, u, h, null);
              e >>= 1;
              i >>= 1;
            }
          }
        }
      } else if (C.length > 0 && Q) {
        if (F && D) {
          t.texStorage2D(A.TEXTURE_2D, Y, w, C[0].width, C[0].height);
        }
        for (let e = 0, n = C.length; e < n; e++) {
          l = C[e];
          if (F) {
            t.texSubImage2D(A.TEXTURE_2D, e, 0, 0, u, h, l);
          } else {
            t.texImage2D(A.TEXTURE_2D, e, w, u, h, l);
          }
        }
        i.generateMipmaps = false;
      } else if (F) {
        if (D) {
          t.texStorage2D(A.TEXTURE_2D, Y, w, n.width, n.height);
        }
        t.texSubImage2D(A.TEXTURE_2D, 0, 0, 0, u, h, n);
      } else {
        t.texImage2D(A.TEXTURE_2D, 0, w, u, h, n);
      }
      if (d(i, Q)) {
        p(a);
      }
      E.__version = g.version;
      if (i.onUpdate) {
        i.onUpdate(i);
      }
    }
    e.__version = i.version;
  }
  function H(e, i, o, s, a) {
    const B = r.convert(o.format, o.colorSpace);
    const c = r.convert(o.type);
    const g = m(o.internalFormat, B, c, o.colorSpace);
    if (!n.get(i).__hasExternalTextures) {
      if (a === A.TEXTURE_3D || a === A.TEXTURE_2D_ARRAY) {
        t.texImage3D(a, 0, g, i.width, i.height, i.depth, 0, B, c, null);
      } else {
        t.texImage2D(a, 0, g, i.width, i.height, 0, B, c, null);
      }
    }
    t.bindFramebuffer(A.FRAMEBUFFER, e);
    if (J(i)) {
      E.framebufferTexture2DMultisampleEXT(
        A.FRAMEBUFFER,
        s,
        a,
        n.get(o).__webglTexture,
        0,
        j(i),
      );
    } else if (
      a === A.TEXTURE_2D ||
      (a >= A.TEXTURE_CUBE_MAP_POSITIVE_X && a <= A.TEXTURE_CUBE_MAP_NEGATIVE_Z)
    ) {
      A.framebufferTexture2D(A.FRAMEBUFFER, s, a, n.get(o).__webglTexture, 0);
    }
    t.bindFramebuffer(A.FRAMEBUFFER, null);
  }
  function v(e, t, n) {
    A.bindRenderbuffer(A.RENDERBUFFER, e);
    if (t.depthBuffer && !t.stencilBuffer) {
      let i = A.DEPTH_COMPONENT16;
      if (n || J(t)) {
        const e = t.depthTexture;
        if (e && e.isDepthTexture) {
          if (e.type === FloatType) {
            i = A.DEPTH_COMPONENT32F;
          } else if (e.type === UnsignedIntType) {
            i = A.DEPTH_COMPONENT24;
          }
        }
        const n = j(t);
        if (J(t)) {
          E.renderbufferStorageMultisampleEXT(
            A.RENDERBUFFER,
            n,
            i,
            t.width,
            t.height,
          );
        } else {
          A.renderbufferStorageMultisample(
            A.RENDERBUFFER,
            n,
            i,
            t.width,
            t.height,
          );
        }
      } else {
        A.renderbufferStorage(A.RENDERBUFFER, i, t.width, t.height);
      }
      A.framebufferRenderbuffer(
        A.FRAMEBUFFER,
        A.DEPTH_ATTACHMENT,
        A.RENDERBUFFER,
        e,
      );
    } else if (t.depthBuffer && t.stencilBuffer) {
      const i = j(t);
      if (n && J(t) === false) {
        A.renderbufferStorageMultisample(
          A.RENDERBUFFER,
          i,
          A.DEPTH24_STENCIL8,
          t.width,
          t.height,
        );
      } else if (J(t)) {
        E.renderbufferStorageMultisampleEXT(
          A.RENDERBUFFER,
          i,
          A.DEPTH24_STENCIL8,
          t.width,
          t.height,
        );
      } else {
        A.renderbufferStorage(
          A.RENDERBUFFER,
          A.DEPTH_STENCIL,
          t.width,
          t.height,
        );
      }
      A.framebufferRenderbuffer(
        A.FRAMEBUFFER,
        A.DEPTH_STENCIL_ATTACHMENT,
        A.RENDERBUFFER,
        e,
      );
    } else {
      const e =
        t.isWebGLMultipleRenderTargets === true ? t.texture : [t.texture];
      for (let i = 0; i < e.length; i++) {
        const o = e[i];
        const s = r.convert(o.format, o.colorSpace);
        const a = r.convert(o.type);
        const B = m(o.internalFormat, s, a, o.colorSpace);
        const c = j(t);
        if (n && J(t) === false) {
          A.renderbufferStorageMultisample(
            A.RENDERBUFFER,
            c,
            B,
            t.width,
            t.height,
          );
        } else if (J(t)) {
          E.renderbufferStorageMultisampleEXT(
            A.RENDERBUFFER,
            c,
            B,
            t.width,
            t.height,
          );
        } else {
          A.renderbufferStorage(A.RENDERBUFFER, B, t.width, t.height);
        }
      }
    }
    A.bindRenderbuffer(A.RENDERBUFFER, null);
  }
  function k(e) {
    const i = n.get(e);
    const r = e.isWebGLCubeRenderTarget === true;
    if (e.depthTexture && !i.__autoAllocateDepthBuffer) {
      if (r) {
        throw new Error(
          "target.depthTexture not supported in Cube render targets",
        );
      }
      (function (e, i) {
        if (i && i.isWebGLCubeRenderTarget) {
          throw new Error(
            "Depth Texture with cube render targets is not supported",
          );
        }
        t.bindFramebuffer(A.FRAMEBUFFER, e);
        if (!i.depthTexture || !i.depthTexture.isDepthTexture) {
          throw new Error(
            "renderTarget.depthTexture must be an instance of THREE.DepthTexture",
          );
        }
        if (
          !n.get(i.depthTexture).__webglTexture ||
          i.depthTexture.image.width !== i.width ||
          i.depthTexture.image.height !== i.height
        ) {
          i.depthTexture.image.width = i.width;
          i.depthTexture.image.height = i.height;
          i.depthTexture.needsUpdate = true;
        }
        U(i.depthTexture, 0);
        const r = n.get(i.depthTexture).__webglTexture;
        const o = j(i);
        if (i.depthTexture.format === DepthFormat) {
          if (J(i)) {
            E.framebufferTexture2DMultisampleEXT(
              A.FRAMEBUFFER,
              A.DEPTH_ATTACHMENT,
              A.TEXTURE_2D,
              r,
              0,
              o,
            );
          } else {
            A.framebufferTexture2D(
              A.FRAMEBUFFER,
              A.DEPTH_ATTACHMENT,
              A.TEXTURE_2D,
              r,
              0,
            );
          }
        } else {
          if (i.depthTexture.format !== DepthStencilFormat) {
            throw new Error("Unknown depthTexture format");
          }
          if (J(i)) {
            E.framebufferTexture2DMultisampleEXT(
              A.FRAMEBUFFER,
              A.DEPTH_STENCIL_ATTACHMENT,
              A.TEXTURE_2D,
              r,
              0,
              o,
            );
          } else {
            A.framebufferTexture2D(
              A.FRAMEBUFFER,
              A.DEPTH_STENCIL_ATTACHMENT,
              A.TEXTURE_2D,
              r,
              0,
            );
          }
        }
      })(i.__webglFramebuffer, e);
    } else if (r) {
      i.__webglDepthbuffer = [];
      for (let n = 0; n < 6; n++) {
        t.bindFramebuffer(A.FRAMEBUFFER, i.__webglFramebuffer[n]);
        i.__webglDepthbuffer[n] = A.createRenderbuffer();
        v(i.__webglDepthbuffer[n], e, false);
      }
    } else {
      t.bindFramebuffer(A.FRAMEBUFFER, i.__webglFramebuffer);
      i.__webglDepthbuffer = A.createRenderbuffer();
      v(i.__webglDepthbuffer, e, false);
    }
    t.bindFramebuffer(A.FRAMEBUFFER, null);
  }
  function j(A) {
    return Math.min(g, A.samples);
  }
  function J(A) {
    const t = n.get(A);
    return (
      s &&
      A.samples > 0 &&
      e.has("WEBGL_multisampled_render_to_texture") === true &&
      t.__useRenderToTexture !== false
    );
  }
  function z(A, t) {
    const n = A.colorSpace;
    const i = A.format;
    const r = A.type;
    if (A.isCompressedTexture !== true && A.format !== _SRGBAFormat) {
      if (n !== LinearSRGBColorSpace && n !== NoColorSpace) {
        if (n === SRGBColorSpace) {
          if (s === false) {
            if (e.has("EXT_sRGB") === true && i === RGBAFormat) {
              A.format = _SRGBAFormat;
              A.minFilter = LinearFilter;
              A.generateMipmaps = false;
            } else {
              t = ImageUtils.sRGBToLinear(t);
            }
          } else if (i !== RGBAFormat || r !== UnsignedByteType) {
            console.warn(
              "THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.",
            );
          }
        } else {
          console.error(
            "THREE.WebGLTextures: Unsupported texture color space:",
            n,
          );
        }
      }
    }
    return t;
  }
  this.allocateTextureUnit = function () {
    const A = y;
    if (A >= a) {
      console.warn(
        "THREE.WebGLTextures: Trying to use " +
          A +
          " texture units while this GPU supports only " +
          a,
      );
    }
    y += 1;
    return A;
  };
  this.resetTextureUnits = function () {
    y = 0;
  };
  this.setTexture2D = U;
  this.setTexture2DArray = function (e, i) {
    const r = n.get(e);
    if (e.version > 0 && r.__version !== e.version) {
      S(r, e, i);
    } else {
      t.bindTexture(A.TEXTURE_2D_ARRAY, r.__webglTexture, A.TEXTURE0 + i);
    }
  };
  this.setTexture3D = function (e, i) {
    const r = n.get(e);
    if (e.version > 0 && r.__version !== e.version) {
      S(r, e, i);
    } else {
      t.bindTexture(A.TEXTURE_3D, r.__webglTexture, A.TEXTURE0 + i);
    }
  };
  this.setTextureCube = function (e, i) {
    const o = n.get(e);
    if (e.version > 0 && o.__version !== e.version) {
      (function (e, i, o) {
        if (i.image.length !== 6) {
          return;
        }
        const a = b(e, i);
        const c = i.source;
        t.bindTexture(A.TEXTURE_CUBE_MAP, e.__webglTexture, A.TEXTURE0 + o);
        const g = n.get(c);
        if (c.version !== g.__version || a === true) {
          t.activeTexture(A.TEXTURE0 + o);
          A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL, i.flipY);
          A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL, i.premultiplyAlpha);
          A.pixelStorei(A.UNPACK_ALIGNMENT, i.unpackAlignment);
          A.pixelStorei(A.UNPACK_COLORSPACE_CONVERSION_WEBGL, A.NONE);
          const e = i.isCompressedTexture || i.image[0].isCompressedTexture;
          const n = i.image[0] && i.image[0].isDataTexture;
          const E = [];
          for (let A = 0; A < 6; A++) {
            E[A] =
              e || n
                ? n
                  ? i.image[A].image
                  : i.image[A]
                : I(i.image[A], false, true, B);
            E[A] = z(i, E[A]);
          }
          const Q = E[0];
          const u = M(Q) || s;
          const l = r.convert(i.format, i.colorSpace);
          const h = r.convert(i.type);
          const w = m(i.internalFormat, l, h, i.colorSpace);
          const C = s && i.isVideoTexture !== true;
          const F = g.__version === undefined || a === true;
          let D;
          let Y = f(i, Q, u);
          G(A.TEXTURE_CUBE_MAP, i, u);
          if (e) {
            if (C && F) {
              t.texStorage2D(A.TEXTURE_CUBE_MAP, Y, w, Q.width, Q.height);
            }
            for (let e = 0; e < 6; e++) {
              D = E[e].mipmaps;
              for (let n = 0; n < D.length; n++) {
                const r = D[n];
                if (i.format !== RGBAFormat) {
                  if (l !== null) {
                    if (C) {
                      t.compressedTexSubImage2D(
                        A.TEXTURE_CUBE_MAP_POSITIVE_X + e,
                        n,
                        0,
                        0,
                        r.width,
                        r.height,
                        l,
                        r.data,
                      );
                    } else {
                      t.compressedTexImage2D(
                        A.TEXTURE_CUBE_MAP_POSITIVE_X + e,
                        n,
                        w,
                        r.width,
                        r.height,
                        0,
                        r.data,
                      );
                    }
                  } else {
                    console.warn(
                      "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()",
                    );
                  }
                } else if (C) {
                  t.texSubImage2D(
                    A.TEXTURE_CUBE_MAP_POSITIVE_X + e,
                    n,
                    0,
                    0,
                    r.width,
                    r.height,
                    l,
                    h,
                    r.data,
                  );
                } else {
                  t.texImage2D(
                    A.TEXTURE_CUBE_MAP_POSITIVE_X + e,
                    n,
                    w,
                    r.width,
                    r.height,
                    0,
                    l,
                    h,
                    r.data,
                  );
                }
              }
            }
          } else {
            D = i.mipmaps;
            if (C && F) {
              if (D.length > 0) {
                Y++;
              }
              t.texStorage2D(A.TEXTURE_CUBE_MAP, Y, w, E[0].width, E[0].height);
            }
            for (let e = 0; e < 6; e++) {
              if (n) {
                if (C) {
                  t.texSubImage2D(
                    A.TEXTURE_CUBE_MAP_POSITIVE_X + e,
                    0,
                    0,
                    0,
                    E[e].width,
                    E[e].height,
                    l,
                    h,
                    E[e].data,
                  );
                } else {
                  t.texImage2D(
                    A.TEXTURE_CUBE_MAP_POSITIVE_X + e,
                    0,
                    w,
                    E[e].width,
                    E[e].height,
                    0,
                    l,
                    h,
                    E[e].data,
                  );
                }
                for (let n = 0; n < D.length; n++) {
                  const i = D[n].image[e].image;
                  if (C) {
                    t.texSubImage2D(
                      A.TEXTURE_CUBE_MAP_POSITIVE_X + e,
                      n + 1,
                      0,
                      0,
                      i.width,
                      i.height,
                      l,
                      h,
                      i.data,
                    );
                  } else {
                    t.texImage2D(
                      A.TEXTURE_CUBE_MAP_POSITIVE_X + e,
                      n + 1,
                      w,
                      i.width,
                      i.height,
                      0,
                      l,
                      h,
                      i.data,
                    );
                  }
                }
              } else {
                if (C) {
                  t.texSubImage2D(
                    A.TEXTURE_CUBE_MAP_POSITIVE_X + e,
                    0,
                    0,
                    0,
                    l,
                    h,
                    E[e],
                  );
                } else {
                  t.texImage2D(
                    A.TEXTURE_CUBE_MAP_POSITIVE_X + e,
                    0,
                    w,
                    l,
                    h,
                    E[e],
                  );
                }
                for (let n = 0; n < D.length; n++) {
                  const i = D[n];
                  if (C) {
                    t.texSubImage2D(
                      A.TEXTURE_CUBE_MAP_POSITIVE_X + e,
                      n + 1,
                      0,
                      0,
                      l,
                      h,
                      i.image[e],
                    );
                  } else {
                    t.texImage2D(
                      A.TEXTURE_CUBE_MAP_POSITIVE_X + e,
                      n + 1,
                      w,
                      l,
                      h,
                      i.image[e],
                    );
                  }
                }
              }
            }
          }
          if (d(i, u)) {
            p(A.TEXTURE_CUBE_MAP);
          }
          g.__version = c.version;
          if (i.onUpdate) {
            i.onUpdate(i);
          }
        }
        e.__version = i.version;
      })(o, e, i);
    } else {
      t.bindTexture(A.TEXTURE_CUBE_MAP, o.__webglTexture, A.TEXTURE0 + i);
    }
  };
  this.rebindTextures = function (e, t, i) {
    const r = n.get(e);
    if (t !== undefined) {
      H(r.__webglFramebuffer, e, e.texture, A.COLOR_ATTACHMENT0, A.TEXTURE_2D);
    }
    if (i !== undefined) {
      k(e);
    }
  };
  this.setupRenderTarget = function (e) {
    const a = e.texture;
    const B = n.get(e);
    const c = n.get(a);
    e.addEventListener("dispose", Y);
    if (e.isWebGLMultipleRenderTargets !== true) {
      if (c.__webglTexture === undefined) {
        c.__webglTexture = A.createTexture();
      }
      c.__version = a.version;
      o.memory.textures++;
    }
    const g = e.isWebGLCubeRenderTarget === true;
    const E = e.isWebGLMultipleRenderTargets === true;
    const Q = M(e) || s;
    if (g) {
      B.__webglFramebuffer = [];
      for (let e = 0; e < 6; e++) {
        B.__webglFramebuffer[e] = A.createFramebuffer();
      }
    } else {
      B.__webglFramebuffer = A.createFramebuffer();
      if (E) {
        if (i.drawBuffers) {
          const t = e.texture;
          for (let e = 0, i = t.length; e < i; e++) {
            const i = n.get(t[e]);
            if (i.__webglTexture === undefined) {
              i.__webglTexture = A.createTexture();
              o.memory.textures++;
            }
          }
        } else {
          console.warn(
            "THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.",
          );
        }
      }
      if (s && e.samples > 0 && J(e) === false) {
        const n = E ? a : [a];
        B.__webglMultisampledFramebuffer = A.createFramebuffer();
        B.__webglColorRenderbuffer = [];
        t.bindFramebuffer(A.FRAMEBUFFER, B.__webglMultisampledFramebuffer);
        for (let t = 0; t < n.length; t++) {
          const i = n[t];
          B.__webglColorRenderbuffer[t] = A.createRenderbuffer();
          A.bindRenderbuffer(A.RENDERBUFFER, B.__webglColorRenderbuffer[t]);
          const o = r.convert(i.format, i.colorSpace);
          const s = r.convert(i.type);
          const a = m(
            i.internalFormat,
            o,
            s,
            i.colorSpace,
            e.isXRRenderTarget === true,
          );
          const c = j(e);
          A.renderbufferStorageMultisample(
            A.RENDERBUFFER,
            c,
            a,
            e.width,
            e.height,
          );
          A.framebufferRenderbuffer(
            A.FRAMEBUFFER,
            A.COLOR_ATTACHMENT0 + t,
            A.RENDERBUFFER,
            B.__webglColorRenderbuffer[t],
          );
        }
        A.bindRenderbuffer(A.RENDERBUFFER, null);
        if (e.depthBuffer) {
          B.__webglDepthRenderbuffer = A.createRenderbuffer();
          v(B.__webglDepthRenderbuffer, e, true);
        }
        t.bindFramebuffer(A.FRAMEBUFFER, null);
      }
    }
    if (g) {
      t.bindTexture(A.TEXTURE_CUBE_MAP, c.__webglTexture);
      G(A.TEXTURE_CUBE_MAP, a, Q);
      for (let t = 0; t < 6; t++) {
        H(
          B.__webglFramebuffer[t],
          e,
          a,
          A.COLOR_ATTACHMENT0,
          A.TEXTURE_CUBE_MAP_POSITIVE_X + t,
        );
      }
      if (d(a, Q)) {
        p(A.TEXTURE_CUBE_MAP);
      }
      t.unbindTexture();
    } else if (E) {
      const i = e.texture;
      for (let r = 0, o = i.length; r < o; r++) {
        const o = i[r];
        const s = n.get(o);
        t.bindTexture(A.TEXTURE_2D, s.__webglTexture);
        G(A.TEXTURE_2D, o, Q);
        H(B.__webglFramebuffer, e, o, A.COLOR_ATTACHMENT0 + r, A.TEXTURE_2D);
        if (d(o, Q)) {
          p(A.TEXTURE_2D);
        }
      }
      t.unbindTexture();
    } else {
      let n = A.TEXTURE_2D;
      if (e.isWebGL3DRenderTarget || e.isWebGLArrayRenderTarget) {
        if (s) {
          n = e.isWebGL3DRenderTarget ? A.TEXTURE_3D : A.TEXTURE_2D_ARRAY;
        } else {
          console.error(
            "THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.",
          );
        }
      }
      t.bindTexture(n, c.__webglTexture);
      G(n, a, Q);
      H(B.__webglFramebuffer, e, a, A.COLOR_ATTACHMENT0, n);
      if (d(a, Q)) {
        p(n);
      }
      t.unbindTexture();
    }
    if (e.depthBuffer) {
      k(e);
    }
  };
  this.updateRenderTargetMipmap = function (e) {
    const i = M(e) || s;
    const r = e.isWebGLMultipleRenderTargets === true ? e.texture : [e.texture];
    for (let o = 0, s = r.length; o < s; o++) {
      const s = r[o];
      if (d(s, i)) {
        const i = e.isWebGLCubeRenderTarget ? A.TEXTURE_CUBE_MAP : A.TEXTURE_2D;
        const r = n.get(s).__webglTexture;
        t.bindTexture(i, r);
        p(i);
        t.unbindTexture();
      }
    }
  };
  this.updateMultisampleRenderTarget = function (e) {
    if (s && e.samples > 0 && J(e) === false) {
      const i = e.isWebGLMultipleRenderTargets ? e.texture : [e.texture];
      const r = e.width;
      const o = e.height;
      let s = A.COLOR_BUFFER_BIT;
      const a = [];
      const B = e.stencilBuffer
        ? A.DEPTH_STENCIL_ATTACHMENT
        : A.DEPTH_ATTACHMENT;
      const c = n.get(e);
      const g = e.isWebGLMultipleRenderTargets === true;
      if (g) {
        for (let e = 0; e < i.length; e++) {
          t.bindFramebuffer(A.FRAMEBUFFER, c.__webglMultisampledFramebuffer);
          A.framebufferRenderbuffer(
            A.FRAMEBUFFER,
            A.COLOR_ATTACHMENT0 + e,
            A.RENDERBUFFER,
            null,
          );
          t.bindFramebuffer(A.FRAMEBUFFER, c.__webglFramebuffer);
          A.framebufferTexture2D(
            A.DRAW_FRAMEBUFFER,
            A.COLOR_ATTACHMENT0 + e,
            A.TEXTURE_2D,
            null,
            0,
          );
        }
      }
      t.bindFramebuffer(A.READ_FRAMEBUFFER, c.__webglMultisampledFramebuffer);
      t.bindFramebuffer(A.DRAW_FRAMEBUFFER, c.__webglFramebuffer);
      for (let t = 0; t < i.length; t++) {
        a.push(A.COLOR_ATTACHMENT0 + t);
        if (e.depthBuffer) {
          a.push(B);
        }
        const E = c.__ignoreDepthValues !== undefined && c.__ignoreDepthValues;
        if (E === false) {
          if (e.depthBuffer) {
            s |= A.DEPTH_BUFFER_BIT;
          }
          if (e.stencilBuffer) {
            s |= A.STENCIL_BUFFER_BIT;
          }
        }
        if (g) {
          A.framebufferRenderbuffer(
            A.READ_FRAMEBUFFER,
            A.COLOR_ATTACHMENT0,
            A.RENDERBUFFER,
            c.__webglColorRenderbuffer[t],
          );
        }
        if (E === true) {
          A.invalidateFramebuffer(A.READ_FRAMEBUFFER, [B]);
          A.invalidateFramebuffer(A.DRAW_FRAMEBUFFER, [B]);
        }
        if (g) {
          const e = n.get(i[t]).__webglTexture;
          A.framebufferTexture2D(
            A.DRAW_FRAMEBUFFER,
            A.COLOR_ATTACHMENT0,
            A.TEXTURE_2D,
            e,
            0,
          );
        }
        A.blitFramebuffer(0, 0, r, o, 0, 0, r, o, s, A.NEAREST);
        if (Q) {
          A.invalidateFramebuffer(A.READ_FRAMEBUFFER, a);
        }
      }
      t.bindFramebuffer(A.READ_FRAMEBUFFER, null);
      t.bindFramebuffer(A.DRAW_FRAMEBUFFER, null);
      if (g) {
        for (let e = 0; e < i.length; e++) {
          t.bindFramebuffer(A.FRAMEBUFFER, c.__webglMultisampledFramebuffer);
          A.framebufferRenderbuffer(
            A.FRAMEBUFFER,
            A.COLOR_ATTACHMENT0 + e,
            A.RENDERBUFFER,
            c.__webglColorRenderbuffer[e],
          );
          const r = n.get(i[e]).__webglTexture;
          t.bindFramebuffer(A.FRAMEBUFFER, c.__webglFramebuffer);
          A.framebufferTexture2D(
            A.DRAW_FRAMEBUFFER,
            A.COLOR_ATTACHMENT0 + e,
            A.TEXTURE_2D,
            r,
            0,
          );
        }
      }
      t.bindFramebuffer(A.DRAW_FRAMEBUFFER, c.__webglMultisampledFramebuffer);
    }
  };
  this.setupDepthRenderbuffer = k;
  this.setupFrameBufferTexture = H;
  this.useMultisampledRTT = J;
}
export function WebGLUtils(A, e, t) {
  const n = t.isWebGL2;
  return {
    convert: function (t) {
      let i;
      let r =
        arguments.length > 1 && arguments[1] !== undefined
          ? arguments[1]
          : NoColorSpace;
      if (t === UnsignedByteType) {
        return A.UNSIGNED_BYTE;
      }
      if (t === UnsignedShort4444Type) {
        return A.UNSIGNED_SHORT_4_4_4_4;
      }
      if (t === UnsignedShort5551Type) {
        return A.UNSIGNED_SHORT_5_5_5_1;
      }
      if (t === ByteType) {
        return A.BYTE;
      }
      if (t === ShortType) {
        return A.SHORT;
      }
      if (t === UnsignedShortType) {
        return A.UNSIGNED_SHORT;
      }
      if (t === IntType) {
        return A.INT;
      }
      if (t === UnsignedIntType) {
        return A.UNSIGNED_INT;
      }
      if (t === FloatType) {
        return A.FLOAT;
      }
      if (t === HalfFloatType) {
        if (n) {
          return A.HALF_FLOAT;
        } else {
          i = e.get("OES_texture_half_float");
          if (i !== null) {
            return i.HALF_FLOAT_OES;
          } else {
            return null;
          }
        }
      }
      if (t === AlphaFormat) {
        return A.ALPHA;
      }
      if (t === RGBAFormat) {
        return A.RGBA;
      }
      if (t === LuminanceFormat) {
        return A.LUMINANCE;
      }
      if (t === LuminanceAlphaFormat) {
        return A.LUMINANCE_ALPHA;
      }
      if (t === DepthFormat) {
        return A.DEPTH_COMPONENT;
      }
      if (t === DepthStencilFormat) {
        return A.DEPTH_STENCIL;
      }
      if (t === _SRGBAFormat) {
        i = e.get("EXT_sRGB");
        if (i !== null) {
          return i.SRGB_ALPHA_EXT;
        } else {
          return null;
        }
      }
      if (t === RedFormat) {
        return A.RED;
      }
      if (t === RedIntegerFormat) {
        return A.RED_INTEGER;
      }
      if (t === RGFormat) {
        return A.RG;
      }
      if (t === RGIntegerFormat) {
        return A.RG_INTEGER;
      }
      if (t === RGBAIntegerFormat) {
        return A.RGBA_INTEGER;
      }
      if (
        t === RGB_S3TC_DXT1_Format ||
        t === RGBA_S3TC_DXT1_Format ||
        t === RGBA_S3TC_DXT3_Format ||
        t === RGBA_S3TC_DXT5_Format
      ) {
        if (r === SRGBColorSpace) {
          i = e.get("WEBGL_compressed_texture_s3tc_srgb");
          if (i === null) {
            return null;
          }
          if (t === RGB_S3TC_DXT1_Format) {
            return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          }
          if (t === RGBA_S3TC_DXT1_Format) {
            return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          }
          if (t === RGBA_S3TC_DXT3_Format) {
            return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          }
          if (t === RGBA_S3TC_DXT5_Format) {
            return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
          }
        } else {
          i = e.get("WEBGL_compressed_texture_s3tc");
          if (i === null) {
            return null;
          }
          if (t === RGB_S3TC_DXT1_Format) {
            return i.COMPRESSED_RGB_S3TC_DXT1_EXT;
          }
          if (t === RGBA_S3TC_DXT1_Format) {
            return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;
          }
          if (t === RGBA_S3TC_DXT3_Format) {
            return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;
          }
          if (t === RGBA_S3TC_DXT5_Format) {
            return i.COMPRESSED_RGBA_S3TC_DXT5_EXT;
          }
        }
      }
      if (
        t === RGB_PVRTC_4BPPV1_Format ||
        t === RGB_PVRTC_2BPPV1_Format ||
        t === RGBA_PVRTC_4BPPV1_Format ||
        t === RGBA_PVRTC_2BPPV1_Format
      ) {
        i = e.get("WEBGL_compressed_texture_pvrtc");
        if (i === null) {
          return null;
        }
        if (t === RGB_PVRTC_4BPPV1_Format) {
          return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        }
        if (t === RGB_PVRTC_2BPPV1_Format) {
          return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        }
        if (t === RGBA_PVRTC_4BPPV1_Format) {
          return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        }
        if (t === RGBA_PVRTC_2BPPV1_Format) {
          return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
        }
      }
      if (t === RGB_ETC1_Format) {
        i = e.get("WEBGL_compressed_texture_etc1");
        if (i !== null) {
          return i.COMPRESSED_RGB_ETC1_WEBGL;
        } else {
          return null;
        }
      }
      if (t === RGB_ETC2_Format || t === RGBA_ETC2_EAC_Format) {
        i = e.get("WEBGL_compressed_texture_etc");
        if (i === null) {
          return null;
        }
        if (t === RGB_ETC2_Format) {
          if (r === SRGBColorSpace) {
            return i.COMPRESSED_SRGB8_ETC2;
          } else {
            return i.COMPRESSED_RGB8_ETC2;
          }
        }
        if (t === RGBA_ETC2_EAC_Format) {
          if (r === SRGBColorSpace) {
            return i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC;
          } else {
            return i.COMPRESSED_RGBA8_ETC2_EAC;
          }
        }
      }
      if (
        t === RGBA_ASTC_4x4_Format ||
        t === RGBA_ASTC_5x4_Format ||
        t === RGBA_ASTC_5x5_Format ||
        t === RGBA_ASTC_6x5_Format ||
        t === RGBA_ASTC_6x6_Format ||
        t === RGBA_ASTC_8x5_Format ||
        t === RGBA_ASTC_8x6_Format ||
        t === RGBA_ASTC_8x8_Format ||
        t === RGBA_ASTC_10x5_Format ||
        t === RGBA_ASTC_10x6_Format ||
        t === RGBA_ASTC_10x8_Format ||
        t === RGBA_ASTC_10x10_Format ||
        t === RGBA_ASTC_12x10_Format ||
        t === RGBA_ASTC_12x12_Format
      ) {
        i = e.get("WEBGL_compressed_texture_astc");
        if (i === null) {
          return null;
        }
        if (t === RGBA_ASTC_4x4_Format) {
          if (r === SRGBColorSpace) {
            return i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
          } else {
            return i.COMPRESSED_RGBA_ASTC_4x4_KHR;
          }
        }
        if (t === RGBA_ASTC_5x4_Format) {
          if (r === SRGBColorSpace) {
            return i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
          } else {
            return i.COMPRESSED_RGBA_ASTC_5x4_KHR;
          }
        }
        if (t === RGBA_ASTC_5x5_Format) {
          if (r === SRGBColorSpace) {
            return i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
          } else {
            return i.COMPRESSED_RGBA_ASTC_5x5_KHR;
          }
        }
        if (t === RGBA_ASTC_6x5_Format) {
          if (r === SRGBColorSpace) {
            return i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
          } else {
            return i.COMPRESSED_RGBA_ASTC_6x5_KHR;
          }
        }
        if (t === RGBA_ASTC_6x6_Format) {
          if (r === SRGBColorSpace) {
            return i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
          } else {
            return i.COMPRESSED_RGBA_ASTC_6x6_KHR;
          }
        }
        if (t === RGBA_ASTC_8x5_Format) {
          if (r === SRGBColorSpace) {
            return i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
          } else {
            return i.COMPRESSED_RGBA_ASTC_8x5_KHR;
          }
        }
        if (t === RGBA_ASTC_8x6_Format) {
          if (r === SRGBColorSpace) {
            return i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
          } else {
            return i.COMPRESSED_RGBA_ASTC_8x6_KHR;
          }
        }
        if (t === RGBA_ASTC_8x8_Format) {
          if (r === SRGBColorSpace) {
            return i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
          } else {
            return i.COMPRESSED_RGBA_ASTC_8x8_KHR;
          }
        }
        if (t === RGBA_ASTC_10x5_Format) {
          if (r === SRGBColorSpace) {
            return i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
          } else {
            return i.COMPRESSED_RGBA_ASTC_10x5_KHR;
          }
        }
        if (t === RGBA_ASTC_10x6_Format) {
          if (r === SRGBColorSpace) {
            return i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
          } else {
            return i.COMPRESSED_RGBA_ASTC_10x6_KHR;
          }
        }
        if (t === RGBA_ASTC_10x8_Format) {
          if (r === SRGBColorSpace) {
            return i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
          } else {
            return i.COMPRESSED_RGBA_ASTC_10x8_KHR;
          }
        }
        if (t === RGBA_ASTC_10x10_Format) {
          if (r === SRGBColorSpace) {
            return i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
          } else {
            return i.COMPRESSED_RGBA_ASTC_10x10_KHR;
          }
        }
        if (t === RGBA_ASTC_12x10_Format) {
          if (r === SRGBColorSpace) {
            return i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
          } else {
            return i.COMPRESSED_RGBA_ASTC_12x10_KHR;
          }
        }
        if (t === RGBA_ASTC_12x12_Format) {
          if (r === SRGBColorSpace) {
            return i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
          } else {
            return i.COMPRESSED_RGBA_ASTC_12x12_KHR;
          }
        }
      }
      if (t === RGBA_BPTC_Format) {
        i = e.get("EXT_texture_compression_bptc");
        if (i === null) {
          return null;
        }
        if (t === RGBA_BPTC_Format) {
          if (r === SRGBColorSpace) {
            return i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT;
          } else {
            return i.COMPRESSED_RGBA_BPTC_UNORM_EXT;
          }
        }
      }
      if (
        t === RED_RGTC1_Format ||
        t === SIGNED_RED_RGTC1_Format ||
        t === RED_GREEN_RGTC2_Format ||
        t === SIGNED_RED_GREEN_RGTC2_Format
      ) {
        i = e.get("EXT_texture_compression_rgtc");
        if (i === null) {
          return null;
        }
        if (t === RGBA_BPTC_Format) {
          return i.COMPRESSED_RED_RGTC1_EXT;
        }
        if (t === SIGNED_RED_RGTC1_Format) {
          return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        }
        if (t === RED_GREEN_RGTC2_Format) {
          return i.COMPRESSED_RED_GREEN_RGTC2_EXT;
        }
        if (t === SIGNED_RED_GREEN_RGTC2_Format) {
          return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
        }
      }
      if (t === UnsignedInt248Type) {
        if (n) {
          return A.UNSIGNED_INT_24_8;
        } else {
          i = e.get("WEBGL_depth_texture");
          if (i !== null) {
            return i.UNSIGNED_INT_24_8_WEBGL;
          } else {
            return null;
          }
        }
      } else if (A[t] !== undefined) {
        return A[t];
      } else {
        return null;
      }
    },
  };
}
export class ArrayCamera extends PerspectiveCamera {
  constructor(A = []) {
    super();
    this.isArrayCamera = true;
    this.cameras = A;
  }
}
export class Group extends Object3D {
  constructor() {
    super();
    this.isGroup = true;
    this.type = "Group";
  }
}
const Da = {
  type: "move",
};
class Ya {
  constructor() {
    this._targetRay = null;
    this._grip = null;
    this._hand = null;
  }
  getHandSpace() {
    if (this._hand === null) {
      this._hand = new Group();
      this._hand.matrixAutoUpdate = false;
      this._hand.visible = false;
      this._hand.joints = {};
      this._hand.inputState = {
        pinching: false,
      };
    }
    return this._hand;
  }
  getTargetRaySpace() {
    if (this._targetRay === null) {
      this._targetRay = new Group();
      this._targetRay.matrixAutoUpdate = false;
      this._targetRay.visible = false;
      this._targetRay.hasLinearVelocity = false;
      this._targetRay.linearVelocity = new Vector3();
      this._targetRay.hasAngularVelocity = false;
      this._targetRay.angularVelocity = new Vector3();
    }
    return this._targetRay;
  }
  getGripSpace() {
    if (this._grip === null) {
      this._grip = new Group();
      this._grip.matrixAutoUpdate = false;
      this._grip.visible = false;
      this._grip.hasLinearVelocity = false;
      this._grip.linearVelocity = new Vector3();
      this._grip.hasAngularVelocity = false;
      this._grip.angularVelocity = new Vector3();
    }
    return this._grip;
  }
  dispatchEvent(A) {
    if (this._targetRay !== null) {
      this._targetRay.dispatchEvent(A);
    }
    if (this._grip !== null) {
      this._grip.dispatchEvent(A);
    }
    if (this._hand !== null) {
      this._hand.dispatchEvent(A);
    }
    return this;
  }
  connect(A) {
    if (A && A.hand) {
      const e = this._hand;
      if (e) {
        for (const t of A.hand.values()) {
          this._getHandJoint(e, t);
        }
      }
    }
    this.dispatchEvent({
      type: "connected",
      data: A,
    });
    return this;
  }
  disconnect(A) {
    this.dispatchEvent({
      type: "disconnected",
      data: A,
    });
    if (this._targetRay !== null) {
      this._targetRay.visible = false;
    }
    if (this._grip !== null) {
      this._grip.visible = false;
    }
    if (this._hand !== null) {
      this._hand.visible = false;
    }
    return this;
  }
  update(A, e, t) {
    let n = null;
    let i = null;
    let r = null;
    const o = this._targetRay;
    const s = this._grip;
    const a = this._hand;
    if (A && e.session.visibilityState !== "visible-blurred") {
      if (a && A.hand) {
        r = true;
        for (const n of A.hand.values()) {
          const A = e.getJointPose(n, t);
          const i = this._getHandJoint(a, n);
          if (A !== null) {
            i.matrix.fromArray(A.transform.matrix);
            i.matrix.decompose(i.position, i.rotation, i.scale);
            i.matrixWorldNeedsUpdate = true;
            i.jointRadius = A.radius;
          }
          i.visible = A !== null;
        }
        const n = a.joints["index-finger-tip"];
        const i = a.joints["thumb-tip"];
        const o = n.position.distanceTo(i.position);
        const s = 0.02;
        const B = 0.005;
        if (a.inputState.pinching && o > s + B) {
          a.inputState.pinching = false;
          this.dispatchEvent({
            type: "pinchend",
            handedness: A.handedness,
            target: this,
          });
        } else if (!a.inputState.pinching && o <= s - B) {
          a.inputState.pinching = true;
          this.dispatchEvent({
            type: "pinchstart",
            handedness: A.handedness,
            target: this,
          });
        }
      } else if (s !== null && A.gripSpace) {
        i = e.getPose(A.gripSpace, t);
        if (i !== null) {
          s.matrix.fromArray(i.transform.matrix);
          s.matrix.decompose(s.position, s.rotation, s.scale);
          s.matrixWorldNeedsUpdate = true;
          if (i.linearVelocity) {
            s.hasLinearVelocity = true;
            s.linearVelocity.copy(i.linearVelocity);
          } else {
            s.hasLinearVelocity = false;
          }
          if (i.angularVelocity) {
            s.hasAngularVelocity = true;
            s.angularVelocity.copy(i.angularVelocity);
          } else {
            s.hasAngularVelocity = false;
          }
        }
      }
      if (o !== null) {
        n = e.getPose(A.targetRaySpace, t);
        if (n === null && i !== null) {
          n = i;
        }
        if (n !== null) {
          o.matrix.fromArray(n.transform.matrix);
          o.matrix.decompose(o.position, o.rotation, o.scale);
          o.matrixWorldNeedsUpdate = true;
          if (n.linearVelocity) {
            o.hasLinearVelocity = true;
            o.linearVelocity.copy(n.linearVelocity);
          } else {
            o.hasLinearVelocity = false;
          }
          if (n.angularVelocity) {
            o.hasAngularVelocity = true;
            o.angularVelocity.copy(n.angularVelocity);
          } else {
            o.hasAngularVelocity = false;
          }
          this.dispatchEvent(Da);
        }
      }
    }
    if (o !== null) {
      o.visible = n !== null;
    }
    if (s !== null) {
      s.visible = i !== null;
    }
    if (a !== null) {
      a.visible = r !== null;
    }
    return this;
  }
  _getHandJoint(A, e) {
    if (A.joints[e.jointName] === undefined) {
      const t = new Group();
      t.matrixAutoUpdate = false;
      t.visible = false;
      A.joints[e.jointName] = t;
      A.add(t);
    }
    return A.joints[e.jointName];
  }
}
export class DepthTexture extends Texture {
  constructor(A, e, t, n, i, r, o, s, a, B) {
    if (
      (B = B !== undefined ? B : DepthFormat) !== DepthFormat &&
      B !== DepthStencilFormat
    ) {
      throw new Error(
        "DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat",
      );
    }
    if (t === undefined && B === DepthFormat) {
      t = UnsignedIntType;
    }
    if (t === undefined && B === DepthStencilFormat) {
      t = UnsignedInt248Type;
    }
    super(null, n, i, r, o, s, B, t, a);
    this.isDepthTexture = true;
    this.image = {
      width: A,
      height: e,
    };
    this.magFilter = o !== undefined ? o : NearestFilter;
    this.minFilter = s !== undefined ? s : NearestFilter;
    this.flipY = false;
    this.generateMipmaps = false;
    this.compareFunction = null;
  }
  copy(A) {
    super.copy(A);
    this.compareFunction = A.compareFunction;
    return this;
  }
  toJSON(A) {
    const e = super.toJSON(A);
    if (this.compareFunction !== null) {
      e.compareFunction = this.compareFunction;
    }
    return e;
  }
}
class ya extends EventDispatcher {
  constructor(A, e) {
    super();
    const t = this;
    let n = null;
    let i = 1;
    let r = null;
    let o = "local-floor";
    let s = 1;
    let a = null;
    let B = null;
    let c = null;
    let g = null;
    let E = null;
    let Q = null;
    const u = e.getContextAttributes();
    let l = null;
    let h = null;
    const w = [];
    const C = [];
    let I = null;
    const M = new PerspectiveCamera();
    M.layers.enable(1);
    M.viewport = new Vector4();
    const d = new PerspectiveCamera();
    d.layers.enable(2);
    d.viewport = new Vector4();
    const p = [M, d];
    const m = new ArrayCamera();
    m.layers.enable(1);
    m.layers.enable(2);
    let f = null;
    let F = null;
    function D(A) {
      const e = C.indexOf(A.inputSource);
      if (e === -1) {
        return;
      }
      const t = w[e];
      if (t !== undefined) {
        t.update(A.inputSource, A.frame, a || r);
        t.dispatchEvent({
          type: A.type,
          data: A.inputSource,
        });
      }
    }
    function Y() {
      n.removeEventListener("select", D);
      n.removeEventListener("selectstart", D);
      n.removeEventListener("selectend", D);
      n.removeEventListener("squeeze", D);
      n.removeEventListener("squeezestart", D);
      n.removeEventListener("squeezeend", D);
      n.removeEventListener("end", Y);
      n.removeEventListener("inputsourceschange", N);
      for (let A = 0; A < w.length; A++) {
        const e = C[A];
        if (e !== null) {
          C[A] = null;
          w[A].disconnect(e);
        }
      }
      f = null;
      F = null;
      A.setRenderTarget(l);
      E = null;
      g = null;
      c = null;
      n = null;
      h = null;
      R.stop();
      t.isPresenting = false;
      t.dispatchEvent({
        type: "sessionend",
      });
    }
    function N(A) {
      for (let e = 0; e < A.removed.length; e++) {
        const t = A.removed[e];
        const n = C.indexOf(t);
        if (n >= 0) {
          C[n] = null;
          w[n].disconnect(t);
        }
      }
      for (let e = 0; e < A.added.length; e++) {
        const t = A.added[e];
        let n = C.indexOf(t);
        if (n === -1) {
          for (let A = 0; A < w.length; A++) {
            if (A >= C.length) {
              C.push(t);
              n = A;
              break;
            }
            if (C[A] === null) {
              C[A] = t;
              n = A;
              break;
            }
          }
          if (n === -1) {
            break;
          }
        }
        const i = w[n];
        if (i) {
          i.connect(t);
        }
      }
    }
    this.cameraAutoUpdate = true;
    this.enabled = false;
    this.isPresenting = false;
    this.getCamera = function () {};
    this.setUserCamera = function (A) {
      I = A;
    };
    this.getController = function (A) {
      let e = w[A];
      if (e === undefined) {
        e = new Ya();
        w[A] = e;
      }
      return e.getTargetRaySpace();
    };
    this.getControllerGrip = function (A) {
      let e = w[A];
      if (e === undefined) {
        e = new Ya();
        w[A] = e;
      }
      return e.getGripSpace();
    };
    this.getHand = function (A) {
      let e = w[A];
      if (e === undefined) {
        e = new Ya();
        w[A] = e;
      }
      return e.getHandSpace();
    };
    this.setFramebufferScaleFactor = function (A) {
      i = A;
      if (t.isPresenting === true) {
        console.warn(
          "THREE.WebXRManager: Cannot change framebuffer scale while presenting.",
        );
      }
    };
    this.setReferenceSpaceType = function (A) {
      o = A;
      if (t.isPresenting === true) {
        console.warn(
          "THREE.WebXRManager: Cannot change reference space type while presenting.",
        );
      }
    };
    this.getReferenceSpace = function () {
      return a || r;
    };
    this.setReferenceSpace = function (A) {
      a = A;
    };
    this.getBaseLayer = function () {
      if (g !== null) {
        return g;
      } else {
        return E;
      }
    };
    this.getBinding = function () {
      return c;
    };
    this.getFrame = function () {
      return Q;
    };
    this.getSession = function () {
      return n;
    };
    this.setSession = async function (B) {
      n = B;
      if (n !== null) {
        l = A.getRenderTarget();
        n.addEventListener("select", D);
        n.addEventListener("selectstart", D);
        n.addEventListener("selectend", D);
        n.addEventListener("squeeze", D);
        n.addEventListener("squeezestart", D);
        n.addEventListener("squeezeend", D);
        n.addEventListener("end", Y);
        n.addEventListener("inputsourceschange", N);
        if (u.xrCompatible !== true) {
          await e.makeXRCompatible();
        }
        if (
          n.renderState.layers === undefined ||
          A.capabilities.isWebGL2 === false
        ) {
          const t = {
            antialias: n.renderState.layers !== undefined || u.antialias,
            alpha: true,
            depth: u.depth,
            stencil: u.stencil,
            framebufferScaleFactor: i,
          };
          E = new XRWebGLLayer(n, e, t);
          n.updateRenderState({
            baseLayer: E,
          });
          h = new WebGLRenderTarget(E.framebufferWidth, E.framebufferHeight, {
            format: RGBAFormat,
            type: UnsignedByteType,
            colorSpace: A.outputColorSpace,
            stencilBuffer: u.stencil,
          });
        } else {
          let t = null;
          let r = null;
          let o = null;
          if (u.depth) {
            o = u.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24;
            t = u.stencil ? DepthStencilFormat : DepthFormat;
            r = u.stencil ? UnsignedInt248Type : UnsignedIntType;
          }
          const s = {
            colorFormat: e.RGBA8,
            depthFormat: o,
            scaleFactor: i,
          };
          c = new XRWebGLBinding(n, e);
          g = c.createProjectionLayer(s);
          n.updateRenderState({
            layers: [g],
          });
          h = new WebGLRenderTarget(g.textureWidth, g.textureHeight, {
            format: RGBAFormat,
            type: UnsignedByteType,
            depthTexture: new DepthTexture(
              g.textureWidth,
              g.textureHeight,
              r,
              undefined,
              undefined,
              undefined,
              undefined,
              undefined,
              undefined,
              t,
            ),
            stencilBuffer: u.stencil,
            colorSpace: A.outputColorSpace,
            samples: u.antialias ? 4 : 0,
          });
          A.properties.get(h).__ignoreDepthValues = g.ignoreDepthValues;
        }
        h.isXRRenderTarget = true;
        this.setFoveation(s);
        a = null;
        r = await n.requestReferenceSpace(o);
        R.setContext(n);
        R.start();
        t.isPresenting = true;
        t.dispatchEvent({
          type: "sessionstart",
        });
      }
    };
    this.getEnvironmentBlendMode = function () {
      if (n !== null) {
        return n.environmentBlendMode;
      }
    };
    const y = new Vector3();
    const U = new Vector3();
    function T(A, e) {
      if (e === null) {
        A.matrixWorld.copy(A.matrix);
      } else {
        A.matrixWorld.multiplyMatrices(e.matrixWorld, A.matrix);
      }
      A.matrixWorldInverse.copy(A.matrixWorld).invert();
    }
    this.updateCameraXR = function (A) {
      if (n === null) {
        return A;
      }
      if (I) {
        A = I;
      }
      m.near = d.near = M.near = A.near;
      m.far = d.far = M.far = A.far;
      if (f !== m.near || F !== m.far) {
        n.updateRenderState({
          depthNear: m.near,
          depthFar: m.far,
        });
        f = m.near;
        F = m.far;
      }
      const e = A.parent;
      const t = m.cameras;
      T(m, e);
      for (let A = 0; A < t.length; A++) {
        T(t[A], e);
      }
      if (t.length === 2) {
        (function (A, e, t) {
          y.setFromMatrixPosition(e.matrixWorld);
          U.setFromMatrixPosition(t.matrixWorld);
          const n = y.distanceTo(U);
          const i = e.projectionMatrix.elements;
          const r = t.projectionMatrix.elements;
          const o = i[14] / (i[10] - 1);
          const s = i[14] / (i[10] + 1);
          const a = (i[9] + 1) / i[5];
          const B = (i[9] - 1) / i[5];
          const c = (i[8] - 1) / i[0];
          const g = (r[8] + 1) / r[0];
          const E = o * c;
          const Q = o * g;
          const u = n / (-c + g);
          const l = u * -c;
          e.matrixWorld.decompose(A.position, A.quaternion, A.scale);
          A.translateX(l);
          A.translateZ(u);
          A.matrixWorld.compose(A.position, A.quaternion, A.scale);
          A.matrixWorldInverse.copy(A.matrixWorld).invert();
          const h = o + u;
          const w = s + u;
          const C = E - l;
          const I = Q + (n - l);
          const M = ((a * s) / w) * h;
          const d = ((B * s) / w) * h;
          A.projectionMatrix.makePerspective(C, I, M, d, h, w);
          A.projectionMatrixInverse.copy(A.projectionMatrix).invert();
        })(m, M, d);
      } else {
        m.projectionMatrix.copy(M.projectionMatrix);
      }
      if (I) {
        (function (A, e) {
          const t = I;
          if (e === null) {
            t.matrix.copy(A.matrixWorld);
          } else {
            t.matrix.copy(e.matrixWorld);
            t.matrix.invert();
            t.matrix.multiply(A.matrixWorld);
          }
          t.matrix.decompose(t.position, t.quaternion, t.scale);
          t.updateMatrixWorld(true);
          const n = t.children;
          for (let A = 0, e = n.length; A < e; A++) {
            n[A].updateMatrixWorld(true);
          }
          t.projectionMatrix.copy(A.projectionMatrix);
          t.projectionMatrixInverse.copy(A.projectionMatrixInverse);
          if (t.isPerspectiveCamera) {
            t.fov = Gt * 2 * Math.atan(1 / t.projectionMatrix.elements[5]);
            t.zoom = 1;
          }
        })(m, e);
      }
      return m;
    };
    this.getFoveation = function () {
      if (g !== null || E !== null) {
        return s;
      }
    };
    this.setFoveation = function (A) {
      s = A;
      if (g !== null) {
        g.fixedFoveation = A;
      }
      if (E !== null && E.fixedFoveation !== undefined) {
        E.fixedFoveation = A;
      }
    };
    let x = null;
    const R = new eo();
    R.setAnimationLoop(function (e, n) {
      B = n.getViewerPose(a || r);
      Q = n;
      if (B !== null) {
        const e = B.views;
        if (E !== null) {
          A.setRenderTargetFramebuffer(h, E.framebuffer);
          A.setRenderTarget(h);
        }
        let t = false;
        if (e.length !== m.cameras.length) {
          m.cameras.length = 0;
          t = true;
        }
        for (let n = 0; n < e.length; n++) {
          const i = e[n];
          let r = null;
          if (E !== null) {
            r = E.getViewport(i);
          } else {
            const e = c.getViewSubImage(g, i);
            r = e.viewport;
            if (n === 0) {
              A.setRenderTargetTextures(
                h,
                e.colorTexture,
                g.ignoreDepthValues ? undefined : e.depthStencilTexture,
              );
              A.setRenderTarget(h);
            }
          }
          let o = p[n];
          if (o === undefined) {
            o = new PerspectiveCamera();
            o.layers.enable(n);
            o.viewport = new Vector4();
            p[n] = o;
          }
          o.matrix.fromArray(i.transform.matrix);
          o.matrix.decompose(o.position, o.quaternion, o.scale);
          o.projectionMatrix.fromArray(i.projectionMatrix);
          o.projectionMatrixInverse.copy(o.projectionMatrix).invert();
          o.viewport.set(r.x, r.y, r.width, r.height);
          if (n === 0) {
            m.matrix.copy(o.matrix);
            m.matrix.decompose(m.position, m.quaternion, m.scale);
          }
          if (t === true) {
            m.cameras.push(o);
          }
        }
      }
      for (let A = 0; A < w.length; A++) {
        const e = C[A];
        const t = w[A];
        if (e !== null && t !== undefined) {
          t.update(e, n, a || r);
        }
      }
      if (x) {
        x(e, n);
      }
      if (n.detectedPlanes) {
        t.dispatchEvent({
          type: "planesdetected",
          data: n,
        });
      }
      Q = null;
    });
    this.setAnimationLoop = function (A) {
      x = A;
    };
    this.dispose = function () {};
  }
}
function Ua(A, e) {
  function t(A, e) {
    if (A.matrixAutoUpdate === true) {
      A.updateMatrix();
    }
    e.value.copy(A.matrix);
  }
  function n(n, i) {
    n.opacity.value = i.opacity;
    if (i.color) {
      n.diffuse.value.copy(i.color);
    }
    if (i.emissive) {
      n.emissive.value.copy(i.emissive).multiplyScalar(i.emissiveIntensity);
    }
    if (i.map) {
      n.map.value = i.map;
      t(i.map, n.mapTransform);
    }
    if (i.alphaMap) {
      n.alphaMap.value = i.alphaMap;
      t(i.alphaMap, n.alphaMapTransform);
    }
    if (i.bumpMap) {
      n.bumpMap.value = i.bumpMap;
      t(i.bumpMap, n.bumpMapTransform);
      n.bumpScale.value = i.bumpScale;
      if (i.side === BackSide) {
        n.bumpScale.value *= -1;
      }
    }
    if (i.normalMap) {
      n.normalMap.value = i.normalMap;
      t(i.normalMap, n.normalMapTransform);
      n.normalScale.value.copy(i.normalScale);
      if (i.side === BackSide) {
        n.normalScale.value.negate();
      }
    }
    if (i.displacementMap) {
      n.displacementMap.value = i.displacementMap;
      t(i.displacementMap, n.displacementMapTransform);
      n.displacementScale.value = i.displacementScale;
      n.displacementBias.value = i.displacementBias;
    }
    if (i.emissiveMap) {
      n.emissiveMap.value = i.emissiveMap;
      t(i.emissiveMap, n.emissiveMapTransform);
    }
    if (i.specularMap) {
      n.specularMap.value = i.specularMap;
      t(i.specularMap, n.specularMapTransform);
    }
    if (i.alphaTest > 0) {
      n.alphaTest.value = i.alphaTest;
    }
    const r = e.get(i).envMap;
    if (r) {
      n.envMap.value = r;
      n.flipEnvMap.value =
        r.isCubeTexture && r.isRenderTargetTexture === false ? -1 : 1;
      n.reflectivity.value = i.reflectivity;
      n.ior.value = i.ior;
      n.refractionRatio.value = i.refractionRatio;
    }
    if (i.lightMap) {
      n.lightMap.value = i.lightMap;
      const e = A.useLegacyLights === true ? Math.PI : 1;
      n.lightMapIntensity.value = i.lightMapIntensity * e;
      t(i.lightMap, n.lightMapTransform);
    }
    if (i.aoMap) {
      n.aoMap.value = i.aoMap;
      n.aoMapIntensity.value = i.aoMapIntensity;
      t(i.aoMap, n.aoMapTransform);
    }
  }
  return {
    refreshFogUniforms: function (e, t) {
      t.color.getRGB(e.fogColor.value, jr(A));
      if (t.isFog) {
        e.fogNear.value = t.near;
        e.fogFar.value = t.far;
      } else if (t.isFogExp2) {
        e.fogDensity.value = t.density;
      }
    },
    refreshMaterialUniforms: function (A, i, r, o, s) {
      if (i.isMeshBasicMaterial || i.isMeshLambertMaterial) {
        n(A, i);
      } else if (i.isMeshToonMaterial) {
        n(A, i);
        (function (A, e) {
          if (e.gradientMap) {
            A.gradientMap.value = e.gradientMap;
          }
        })(A, i);
      } else if (i.isMeshPhongMaterial) {
        n(A, i);
        (function (A, e) {
          A.specular.value.copy(e.specular);
          A.shininess.value = Math.max(e.shininess, 0.0001);
        })(A, i);
      } else if (i.isMeshStandardMaterial) {
        n(A, i);
        (function (A, n) {
          A.metalness.value = n.metalness;
          if (n.metalnessMap) {
            A.metalnessMap.value = n.metalnessMap;
            t(n.metalnessMap, A.metalnessMapTransform);
          }
          A.roughness.value = n.roughness;
          if (n.roughnessMap) {
            A.roughnessMap.value = n.roughnessMap;
            t(n.roughnessMap, A.roughnessMapTransform);
          }
          if (e.get(n).envMap) {
            A.envMapIntensity.value = n.envMapIntensity;
          }
        })(A, i);
        if (i.isMeshPhysicalMaterial) {
          (function (A, e, n) {
            A.ior.value = e.ior;
            if (e.sheen > 0) {
              A.sheenColor.value.copy(e.sheenColor).multiplyScalar(e.sheen);
              A.sheenRoughness.value = e.sheenRoughness;
              if (e.sheenColorMap) {
                A.sheenColorMap.value = e.sheenColorMap;
                t(e.sheenColorMap, A.sheenColorMapTransform);
              }
              if (e.sheenRoughnessMap) {
                A.sheenRoughnessMap.value = e.sheenRoughnessMap;
                t(e.sheenRoughnessMap, A.sheenRoughnessMapTransform);
              }
            }
            if (e.clearcoat > 0) {
              A.clearcoat.value = e.clearcoat;
              A.clearcoatRoughness.value = e.clearcoatRoughness;
              if (e.clearcoatMap) {
                A.clearcoatMap.value = e.clearcoatMap;
                t(e.clearcoatMap, A.clearcoatMapTransform);
              }
              if (e.clearcoatRoughnessMap) {
                A.clearcoatRoughnessMap.value = e.clearcoatRoughnessMap;
                t(e.clearcoatRoughnessMap, A.clearcoatRoughnessMapTransform);
              }
              if (e.clearcoatNormalMap) {
                A.clearcoatNormalMap.value = e.clearcoatNormalMap;
                t(e.clearcoatNormalMap, A.clearcoatNormalMapTransform);
                A.clearcoatNormalScale.value.copy(e.clearcoatNormalScale);
                if (e.side === BackSide) {
                  A.clearcoatNormalScale.value.negate();
                }
              }
            }
            if (e.iridescence > 0) {
              A.iridescence.value = e.iridescence;
              A.iridescenceIOR.value = e.iridescenceIOR;
              A.iridescenceThicknessMinimum.value =
                e.iridescenceThicknessRange[0];
              A.iridescenceThicknessMaximum.value =
                e.iridescenceThicknessRange[1];
              if (e.iridescenceMap) {
                A.iridescenceMap.value = e.iridescenceMap;
                t(e.iridescenceMap, A.iridescenceMapTransform);
              }
              if (e.iridescenceThicknessMap) {
                A.iridescenceThicknessMap.value = e.iridescenceThicknessMap;
                t(
                  e.iridescenceThicknessMap,
                  A.iridescenceThicknessMapTransform,
                );
              }
            }
            if (e.transmission > 0) {
              A.transmission.value = e.transmission;
              A.transmissionSamplerMap.value = n.texture;
              A.transmissionSamplerSize.value.set(n.width, n.height);
              if (e.transmissionMap) {
                A.transmissionMap.value = e.transmissionMap;
                t(e.transmissionMap, A.transmissionMapTransform);
              }
              A.thickness.value = e.thickness;
              if (e.thicknessMap) {
                A.thicknessMap.value = e.thicknessMap;
                t(e.thicknessMap, A.thicknessMapTransform);
              }
              A.attenuationDistance.value = e.attenuationDistance;
              A.attenuationColor.value.copy(e.attenuationColor);
            }
            if (e.anisotropy > 0) {
              A.anisotropyVector.value.set(
                e.anisotropy * Math.cos(e.anisotropyRotation),
                e.anisotropy * Math.sin(e.anisotropyRotation),
              );
              if (e.anisotropyMap) {
                A.anisotropyMap.value = e.anisotropyMap;
                t(e.anisotropyMap, A.anisotropyMapTransform);
              }
            }
            A.specularIntensity.value = e.specularIntensity;
            A.specularColor.value.copy(e.specularColor);
            if (e.specularColorMap) {
              A.specularColorMap.value = e.specularColorMap;
              t(e.specularColorMap, A.specularColorMapTransform);
            }
            if (e.specularIntensityMap) {
              A.specularIntensityMap.value = e.specularIntensityMap;
              t(e.specularIntensityMap, A.specularIntensityMapTransform);
            }
          })(A, i, s);
        }
      } else if (i.isMeshMatcapMaterial) {
        n(A, i);
        (function (A, e) {
          if (e.matcap) {
            A.matcap.value = e.matcap;
          }
        })(A, i);
      } else if (i.isMeshDepthMaterial) {
        n(A, i);
      } else if (i.isMeshDistanceMaterial) {
        n(A, i);
        (function (A, t) {
          const n = e.get(t).light;
          A.referencePosition.value.setFromMatrixPosition(n.matrixWorld);
          A.nearDistance.value = n.shadow.camera.near;
          A.farDistance.value = n.shadow.camera.far;
        })(A, i);
      } else if (i.isMeshNormalMaterial) {
        n(A, i);
      } else if (i.isLineBasicMaterial) {
        (function (A, e) {
          A.diffuse.value.copy(e.color);
          A.opacity.value = e.opacity;
          if (e.map) {
            A.map.value = e.map;
            t(e.map, A.mapTransform);
          }
        })(A, i);
        if (i.isLineDashedMaterial) {
          (function (A, e) {
            A.dashSize.value = e.dashSize;
            A.totalSize.value = e.dashSize + e.gapSize;
            A.scale.value = e.scale;
          })(A, i);
        }
      } else if (i.isPointsMaterial) {
        (function (A, e, n, i) {
          A.diffuse.value.copy(e.color);
          A.opacity.value = e.opacity;
          A.size.value = e.size * n;
          A.scale.value = i * 0.5;
          if (e.map) {
            A.map.value = e.map;
            t(e.map, A.uvTransform);
          }
          if (e.alphaMap) {
            A.alphaMap.value = e.alphaMap;
            t(e.alphaMap, A.alphaMapTransform);
          }
          if (e.alphaTest > 0) {
            A.alphaTest.value = e.alphaTest;
          }
        })(A, i, r, o);
      } else if (i.isSpriteMaterial) {
        (function (A, e) {
          A.diffuse.value.copy(e.color);
          A.opacity.value = e.opacity;
          A.rotation.value = e.rotation;
          if (e.map) {
            A.map.value = e.map;
            t(e.map, A.mapTransform);
          }
          if (e.alphaMap) {
            A.alphaMap.value = e.alphaMap;
            t(e.alphaMap, A.alphaMapTransform);
          }
          if (e.alphaTest > 0) {
            A.alphaTest.value = e.alphaTest;
          }
        })(A, i);
      } else if (i.isShadowMaterial) {
        A.color.value.copy(i.color);
        A.opacity.value = i.opacity;
      } else if (i.isShaderMaterial) {
        i.uniformsNeedUpdate = false;
      }
    },
  };
}
function Ta(A, e, t, n) {
  let i = {};
  let r = {};
  let o = [];
  const s = t.isWebGL2 ? A.getParameter(A.MAX_UNIFORM_BUFFER_BINDINGS) : 0;
  function a(A, e, t) {
    const n = A.value;
    if (t[e] === undefined) {
      if (typeof n == "number") {
        t[e] = n;
      } else {
        const A = Array.isArray(n) ? n : [n];
        const i = [];
        for (let e = 0; e < A.length; e++) {
          i.push(A[e].clone());
        }
        t[e] = i;
      }
      return true;
    }
    if (typeof n == "number") {
      if (t[e] !== n) {
        t[e] = n;
        return true;
      }
    } else {
      const A = Array.isArray(t[e]) ? t[e] : [t[e]];
      const i = Array.isArray(n) ? n : [n];
      for (let e = 0; e < A.length; e++) {
        const t = A[e];
        if (t.equals(i[e]) === false) {
          t.copy(i[e]);
          return true;
        }
      }
    }
    return false;
  }
  function B(A) {
    const e = {
      boundary: 0,
      storage: 0,
    };
    if (typeof A == "number") {
      e.boundary = 4;
      e.storage = 4;
    } else if (A.isVector2) {
      e.boundary = 8;
      e.storage = 8;
    } else if (A.isVector3 || A.isColor) {
      e.boundary = 16;
      e.storage = 12;
    } else if (A.isVector4) {
      e.boundary = 16;
      e.storage = 16;
    } else if (A.isMatrix3) {
      e.boundary = 48;
      e.storage = 48;
    } else if (A.isMatrix4) {
      e.boundary = 64;
      e.storage = 64;
    } else if (A.isTexture) {
      console.warn(
        "THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.",
      );
    } else {
      console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", A);
    }
    return e;
  }
  function c(e) {
    const t = e.target;
    t.removeEventListener("dispose", c);
    const n = o.indexOf(t.__bindingPointIndex);
    o.splice(n, 1);
    A.deleteBuffer(i[t.id]);
    delete i[t.id];
    delete r[t.id];
  }
  return {
    bind: function (A, e) {
      const t = e.program;
      n.uniformBlockBinding(A, t);
    },
    update: function (t, g) {
      let E = i[t.id];
      if (E === undefined) {
        (function (A) {
          const e = A.uniforms;
          let t = 0;
          let n = 0;
          for (let A = 0, i = e.length; A < i; A++) {
            const i = e[A];
            const r = {
              boundary: 0,
              storage: 0,
            };
            const o = Array.isArray(i.value) ? i.value : [i.value];
            for (let A = 0, e = o.length; A < e; A++) {
              const e = B(o[A]);
              r.boundary += e.boundary;
              r.storage += e.storage;
            }
            i.__data = new Float32Array(
              r.storage / Float32Array.BYTES_PER_ELEMENT,
            );
            i.__offset = t;
            if (A > 0) {
              n = t % 16;
              const A = 16 - n;
              if (n !== 0 && A - r.boundary < 0) {
                t += 16 - n;
                i.__offset = t;
              }
            }
            t += r.storage;
          }
          n = t % 16;
          if (n > 0) {
            t += 16 - n;
          }
          A.__size = t;
          A.__cache = {};
        })(t);
        E = (function (e) {
          const t = (function () {
            for (let A = 0; A < s; A++) {
              if (o.indexOf(A) === -1) {
                o.push(A);
                return A;
              }
            }
            console.error(
              "THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.",
            );
            return 0;
          })();
          e.__bindingPointIndex = t;
          const n = A.createBuffer();
          const i = e.__size;
          const r = e.usage;
          A.bindBuffer(A.UNIFORM_BUFFER, n);
          A.bufferData(A.UNIFORM_BUFFER, i, r);
          A.bindBuffer(A.UNIFORM_BUFFER, null);
          A.bindBufferBase(A.UNIFORM_BUFFER, t, n);
          return n;
        })(t);
        i[t.id] = E;
        t.addEventListener("dispose", c);
      }
      const Q = g.program;
      n.updateUBOMapping(t, Q);
      const u = e.render.frame;
      if (r[t.id] !== u) {
        (function (e) {
          const t = i[e.id];
          const n = e.uniforms;
          const r = e.__cache;
          A.bindBuffer(A.UNIFORM_BUFFER, t);
          for (let e = 0, t = n.length; e < t; e++) {
            const t = n[e];
            if (a(t, e, r) === true) {
              const e = t.__offset;
              const n = Array.isArray(t.value) ? t.value : [t.value];
              let i = 0;
              for (let r = 0; r < n.length; r++) {
                const o = n[r];
                const s = B(o);
                if (typeof o == "number") {
                  t.__data[0] = o;
                  A.bufferSubData(A.UNIFORM_BUFFER, e + i, t.__data);
                } else if (o.isMatrix3) {
                  t.__data[0] = o.elements[0];
                  t.__data[1] = o.elements[1];
                  t.__data[2] = o.elements[2];
                  t.__data[3] = o.elements[0];
                  t.__data[4] = o.elements[3];
                  t.__data[5] = o.elements[4];
                  t.__data[6] = o.elements[5];
                  t.__data[7] = o.elements[0];
                  t.__data[8] = o.elements[6];
                  t.__data[9] = o.elements[7];
                  t.__data[10] = o.elements[8];
                  t.__data[11] = o.elements[0];
                } else {
                  o.toArray(t.__data, i);
                  i += s.storage / Float32Array.BYTES_PER_ELEMENT;
                }
              }
              A.bufferSubData(A.UNIFORM_BUFFER, e, t.__data);
            }
          }
          A.bindBuffer(A.UNIFORM_BUFFER, null);
        })(t);
        r[t.id] = u;
      }
    },
    dispose: function () {
      for (const e in i) {
        A.deleteBuffer(i[e]);
      }
      o = [];
      i = {};
      r = {};
    },
  };
}
export class WebGLRenderer {
  constructor(A = {}) {
    const e = A.canvas;
    const t =
      e === undefined
        ? (function () {
            const A = Zt("canvas");
            A.style.display = "block";
            return A;
          })()
        : e;
    const n = A.context;
    const i = n === undefined ? null : n;
    const o = A.depth;
    const s = o === undefined || o;
    const a = A.stencil;
    const B = a === undefined || a;
    const c = A.alpha;
    const g = c !== undefined && c;
    const E = A.antialias;
    const Q = E !== undefined && E;
    const u = A.premultipliedAlpha;
    const l = u === undefined || u;
    const I = A.preserveDrawingBuffer;
    const M = I !== undefined && I;
    const d = A.powerPreference;
    const p = d === undefined ? "default" : d;
    const m = A.failIfMajorPerformanceCaveat;
    const f = m !== undefined && m;
    let F;
    this.isWebGLRenderer = true;
    F = i !== null ? i.getContextAttributes().alpha : g;
    const D = new Uint32Array(4);
    const Y = new Int32Array(4);
    let N = null;
    let y = null;
    const U = [];
    const T = [];
    this.domElement = t;
    this.debug = {
      checkShaderErrors: true,
      onShaderError: null,
    };
    this.autoClear = true;
    this.autoClearColor = true;
    this.autoClearDepth = true;
    this.autoClearStencil = true;
    this.sortObjects = true;
    this.clippingPlanes = [];
    this.localClippingEnabled = false;
    this.outputColorSpace = SRGBColorSpace;
    this.useLegacyLights = true;
    this.toneMapping = NoToneMapping;
    this.toneMappingExposure = 1;
    const x = this;
    let R = false;
    let G = 0;
    let b = 0;
    let S = null;
    let H = -1;
    let v = null;
    const k = new Vector4();
    const j = new Vector4();
    let J = null;
    const z = new Color(0);
    let L = 0;
    let O = t.width;
    let P = t.height;
    let V = 1;
    let W = null;
    let K = null;
    const X = new Vector4(0, 0, O, P);
    const _ = new Vector4(0, 0, O, P);
    let Z = false;
    const q = new Frustum();
    let AA = false;
    let eA = false;
    let tA = null;
    const nA = new Matrix4();
    const iA = new Vector2();
    const rA = new Vector3();
    const oA = {
      background: null,
      fog: null,
      environment: null,
      overrideMaterial: null,
      isScene: true,
    };
    function sA() {
      if (S === null) {
        return V;
      } else {
        return 1;
      }
    }
    let aA;
    let BA;
    let cA;
    let gA;
    let EA;
    let QA;
    let uA;
    let lA;
    let hA;
    let wA;
    let CA;
    let IA;
    let MA;
    let dA;
    let mA;
    let FA;
    let DA;
    let NA;
    let bA;
    let HA;
    let vA;
    let kA;
    let jA;
    let JA;
    let LA = i;
    function VA(A, e) {
      for (let n = 0; n < A.length; n++) {
        const i = A[n];
        const r = t.getContext(i, e);
        if (r !== null) {
          return r;
        }
      }
      return null;
    }
    try {
      const A = {
        alpha: true,
        depth: s,
        stencil: B,
        antialias: Q,
        premultipliedAlpha: l,
        preserveDrawingBuffer: M,
        powerPreference: p,
        failIfMajorPerformanceCaveat: f,
      };
      if ("setAttribute" in t) {
        t.setAttribute("data-engine", `three.js r${REVISION}`);
      }
      t.addEventListener("webglcontextlost", XA, false);
      t.addEventListener("webglcontextrestored", _A, false);
      t.addEventListener("webglcontextcreationerror", ZA, false);
      if (LA === null) {
        const e = ["webgl2", "webgl", "experimental-webgl"];
        if (x.isWebGL1Renderer === true) {
          e.shift();
        }
        LA = VA(e, A);
        if (LA === null) {
          throw VA(e)
            ? new Error(
                "Error creating WebGL context with your selected attributes.",
              )
            : new Error("Error creating WebGL context.");
        }
      }
      if (LA instanceof WebGLRenderingContext) {
        console.warn(
          "THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163.",
        );
      }
      if (LA.getShaderPrecisionFormat === undefined) {
        LA.getShaderPrecisionFormat = function () {
          return {
            rangeMin: 1,
            rangeMax: 1,
            precision: 1,
          };
        };
      }
    } catch (A) {
      console.error("THREE.WebGLRenderer: " + A.message);
      throw A;
    }
    function WA() {
      aA = new yo(LA);
      BA = new go(LA, aA, A);
      aA.init(BA);
      kA = new WebGLUtils(LA, aA, BA);
      cA = new da(LA, aA, BA);
      gA = new xo(LA);
      EA = new sa();
      QA = new pa(LA, aA, cA, EA, BA, kA, gA);
      uA = new Qo(x);
      lA = new No(x);
      hA = new to(LA, BA);
      jA = new Bo(LA, aA, hA, BA);
      wA = new Uo(LA, hA, gA, jA);
      CA = new So(LA, wA, hA, gA);
      bA = new bo(LA, BA, QA);
      FA = new Eo(EA);
      IA = new oa(x, uA, lA, aA, BA, jA, FA);
      MA = new Ua(x, EA);
      dA = new ga();
      mA = new wa(aA, BA);
      NA = new ao(x, uA, lA, cA, CA, F, l);
      DA = new Ma(x, CA, BA);
      JA = new Ta(LA, gA, BA, cA);
      HA = new co(LA, aA, gA, BA);
      vA = new To(LA, aA, gA, BA);
      gA.programs = IA.programs;
      x.capabilities = BA;
      x.extensions = aA;
      x.properties = EA;
      x.renderLists = dA;
      x.shadowMap = DA;
      x.state = cA;
      x.info = gA;
    }
    WA();
    const KA = new ya(x, LA);
    function XA(A) {
      A.preventDefault();
      console.log("THREE.WebGLRenderer: Context Lost.");
      R = true;
    }
    function _A() {
      console.log("THREE.WebGLRenderer: Context Restored.");
      R = false;
      const A = gA.autoReset;
      const e = DA.enabled;
      const t = DA.autoUpdate;
      const n = DA.needsUpdate;
      const i = DA.type;
      WA();
      gA.autoReset = A;
      DA.enabled = e;
      DA.autoUpdate = t;
      DA.needsUpdate = n;
      DA.type = i;
    }
    function ZA(A) {
      console.error(
        "THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",
        A.statusMessage,
      );
    }
    function qA(A) {
      const e = A.target;
      e.removeEventListener("dispose", qA);
      (function (A) {
        (function (A) {
          const e = EA.get(A).programs;
          if (e !== undefined) {
            e.forEach(function (A) {
              IA.releaseProgram(A);
            });
            if (A.isShaderMaterial) {
              IA.releaseShaderCache(A);
            }
          }
        })(A);
        EA.remove(A);
      })(e);
    }
    this.xr = KA;
    this.getContext = function () {
      return LA;
    };
    this.getContextAttributes = function () {
      return LA.getContextAttributes();
    };
    this.forceContextLoss = function () {
      const A = aA.get("WEBGL_lose_context");
      if (A) {
        A.loseContext();
      }
    };
    this.forceContextRestore = function () {
      const A = aA.get("WEBGL_lose_context");
      if (A) {
        A.restoreContext();
      }
    };
    this.getPixelRatio = function () {
      return V;
    };
    this.setPixelRatio = function (A) {
      if (A !== undefined) {
        V = A;
        this.setSize(O, P, false);
      }
    };
    this.getSize = function (A) {
      return A.set(O, P);
    };
    this.setSize = function (A, e) {
      let n =
        !(arguments.length > 2) || arguments[2] === undefined || arguments[2];
      if (KA.isPresenting) {
        console.warn(
          "THREE.WebGLRenderer: Can't change size while VR device is presenting.",
        );
      } else {
        O = A;
        P = e;
        t.width = Math.floor(A * V);
        t.height = Math.floor(e * V);
        if (n === true) {
          t.style.width = A + "px";
          t.style.height = e + "px";
        }
        this.setViewport(0, 0, A, e);
      }
    };
    this.getDrawingBufferSize = function (A) {
      return A.set(O * V, P * V).floor();
    };
    this.setDrawingBufferSize = function (A, e, n) {
      O = A;
      P = e;
      V = n;
      t.width = Math.floor(A * n);
      t.height = Math.floor(e * n);
      this.setViewport(0, 0, A, e);
    };
    this.getCurrentViewport = function (A) {
      return A.copy(k);
    };
    this.getViewport = function (A) {
      return A.copy(X);
    };
    this.setViewport = function (A, e, t, n) {
      if (A.isVector4) {
        X.set(A.x, A.y, A.z, A.w);
      } else {
        X.set(A, e, t, n);
      }
      cA.viewport(k.copy(X).multiplyScalar(V).floor());
    };
    this.getScissor = function (A) {
      return A.copy(_);
    };
    this.setScissor = function (A, e, t, n) {
      if (A.isVector4) {
        _.set(A.x, A.y, A.z, A.w);
      } else {
        _.set(A, e, t, n);
      }
      cA.scissor(j.copy(_).multiplyScalar(V).floor());
    };
    this.getScissorTest = function () {
      return Z;
    };
    this.setScissorTest = function (A) {
      cA.setScissorTest((Z = A));
    };
    this.setOpaqueSort = function (A) {
      W = A;
    };
    this.setTransparentSort = function (A) {
      K = A;
    };
    this.getClearColor = function (A) {
      return A.copy(NA.getClearColor());
    };
    this.setClearColor = function () {
      NA.setClearColor.apply(NA, arguments);
    };
    this.getClearAlpha = function () {
      return NA.getClearAlpha();
    };
    this.setClearAlpha = function () {
      NA.setClearAlpha.apply(NA, arguments);
    };
    this.clear = function () {
      let A =
        !(arguments.length > 0) || arguments[0] === undefined || arguments[0];
      let e =
        !(arguments.length > 1) || arguments[1] === undefined || arguments[1];
      let t =
        !(arguments.length > 2) || arguments[2] === undefined || arguments[2];
      let n = 0;
      if (A) {
        let A = false;
        if (S !== null) {
          const e = S.texture.format;
          A =
            e === RGBAIntegerFormat ||
            e === RGIntegerFormat ||
            e === RedIntegerFormat;
        }
        if (A) {
          const A = S.texture.type;
          const e =
            A === UnsignedByteType ||
            A === UnsignedIntType ||
            A === UnsignedShortType ||
            A === UnsignedInt248Type ||
            A === UnsignedShort4444Type ||
            A === UnsignedShort5551Type;
          const t = NA.getClearColor();
          const n = NA.getClearAlpha();
          const i = t.r;
          const r = t.g;
          const o = t.b;
          const s = EA.get(S).__webglFramebuffer;
          if (e) {
            D[0] = i;
            D[1] = r;
            D[2] = o;
            D[3] = n;
            LA.clearBufferuiv(LA.COLOR, s, D);
          } else {
            Y[0] = i;
            Y[1] = r;
            Y[2] = o;
            Y[3] = n;
            LA.clearBufferiv(LA.COLOR, s, Y);
          }
        } else {
          n |= LA.COLOR_BUFFER_BIT;
        }
      }
      if (e) {
        n |= LA.DEPTH_BUFFER_BIT;
      }
      if (t) {
        n |= LA.STENCIL_BUFFER_BIT;
      }
      LA.clear(n);
    };
    this.clearColor = function () {
      this.clear(true, false, false);
    };
    this.clearDepth = function () {
      this.clear(false, true, false);
    };
    this.clearStencil = function () {
      this.clear(false, false, true);
    };
    this.dispose = function () {
      t.removeEventListener("webglcontextlost", XA, false);
      t.removeEventListener("webglcontextrestored", _A, false);
      t.removeEventListener("webglcontextcreationerror", ZA, false);
      dA.dispose();
      mA.dispose();
      EA.dispose();
      uA.dispose();
      lA.dispose();
      CA.dispose();
      jA.dispose();
      JA.dispose();
      IA.dispose();
      KA.dispose();
      KA.removeEventListener("sessionstart", Ae);
      KA.removeEventListener("sessionend", ee);
      if (tA) {
        tA.dispose();
        tA = null;
      }
      te.stop();
    };
    this.renderBufferDirect = function (A, e, t, n, i, r) {
      if (e === null) {
        e = oA;
      }
      const o = i.isMesh && i.matrixWorld.determinant() < 0;
      const s = (function (A, e, t, n, i) {
        if (e.isScene !== true) {
          e = oA;
        }
        QA.resetTextureUnits();
        const r = e.fog;
        const o = n.isMeshStandardMaterial ? e.environment : null;
        const s =
          S === null
            ? x.outputColorSpace
            : S.isXRRenderTarget === true
              ? S.texture.colorSpace
              : LinearSRGBColorSpace;
        const a = (n.isMeshStandardMaterial ? lA : uA).get(n.envMap || o);
        const B =
          n.vertexColors === true &&
          !!t.attributes.color &&
          t.attributes.color.itemSize === 4;
        const c = !!t.attributes.tangent && (!!n.normalMap || n.anisotropy > 0);
        const g = !!t.morphAttributes.position;
        const E = !!t.morphAttributes.normal;
        const Q = !!t.morphAttributes.color;
        const u = n.toneMapped ? x.toneMapping : NoToneMapping;
        const l =
          t.morphAttributes.position ||
          t.morphAttributes.normal ||
          t.morphAttributes.color;
        const h = l !== undefined ? l.length : 0;
        const w = EA.get(n);
        const C = y.state.lights;
        if (AA === true && (eA === true || A !== v)) {
          const e = A === v && n.id === H;
          FA.setState(n, A, e);
        }
        let I = false;
        if (n.version === w.__version) {
          if (
            (w.needsLights && w.lightsStateVersion !== C.state.version) ||
            w.outputColorSpace !== s ||
            (i.isInstancedMesh && w.instancing === false)
          ) {
            I = true;
          } else if (i.isInstancedMesh || w.instancing !== true) {
            if (i.isSkinnedMesh && w.skinning === false) {
              I = true;
            } else if (i.isSkinnedMesh || w.skinning !== true) {
              if (w.envMap !== a || (n.fog === true && w.fog !== r)) {
                I = true;
              } else if (
                w.numClippingPlanes === undefined ||
                (w.numClippingPlanes === FA.numPlanes &&
                  w.numIntersection === FA.numIntersection)
              ) {
                if (
                  w.vertexAlphas !== B ||
                  w.vertexTangents !== c ||
                  w.morphTargets !== g ||
                  w.morphNormals !== E ||
                  w.morphColors !== Q ||
                  w.toneMapping !== u ||
                  (BA.isWebGL2 === true && w.morphTargetsCount !== h)
                ) {
                  I = true;
                }
              } else {
                I = true;
              }
            } else {
              I = true;
            }
          } else {
            I = true;
          }
        } else {
          I = true;
          w.__version = n.version;
        }
        let M = w.currentProgram;
        if (I === true) {
          M = oe(n, e, i);
        }
        let d = false;
        let p = false;
        let m = false;
        const f = M.getUniforms();
        const F = w.uniforms;
        if (cA.useProgram(M.program)) {
          d = true;
          p = true;
          m = true;
        }
        if (n.id !== H) {
          H = n.id;
          p = true;
        }
        if (d || v !== A) {
          f.setValue(LA, "projectionMatrix", A.projectionMatrix);
          if (BA.logarithmicDepthBuffer) {
            f.setValue(
              LA,
              "logDepthBufFC",
              2 / (Math.log(A.far + 1) / Math.LN2),
            );
          }
          if (v !== A) {
            v = A;
            p = true;
            m = true;
          }
          if (
            n.isShaderMaterial ||
            n.isMeshPhongMaterial ||
            n.isMeshToonMaterial ||
            n.isMeshStandardMaterial ||
            n.envMap
          ) {
            const e = f.map.cameraPosition;
            if (e !== undefined) {
              e.setValue(LA, rA.setFromMatrixPosition(A.matrixWorld));
            }
          }
          if (
            n.isMeshPhongMaterial ||
            n.isMeshToonMaterial ||
            n.isMeshLambertMaterial ||
            n.isMeshBasicMaterial ||
            n.isMeshStandardMaterial ||
            n.isShaderMaterial
          ) {
            f.setValue(LA, "isOrthographic", A.isOrthographicCamera === true);
          }
          if (
            n.isMeshPhongMaterial ||
            n.isMeshToonMaterial ||
            n.isMeshLambertMaterial ||
            n.isMeshBasicMaterial ||
            n.isMeshStandardMaterial ||
            n.isShaderMaterial ||
            n.isShadowMaterial ||
            i.isSkinnedMesh
          ) {
            f.setValue(LA, "viewMatrix", A.matrixWorldInverse);
          }
        }
        if (i.isSkinnedMesh) {
          f.setOptional(LA, i, "bindMatrix");
          f.setOptional(LA, i, "bindMatrixInverse");
          const A = i.skeleton;
          if (A) {
            if (BA.floatVertexTextures) {
              if (A.boneTexture === null) {
                A.computeBoneTexture();
              }
              f.setValue(LA, "boneTexture", A.boneTexture, QA);
              f.setValue(LA, "boneTextureSize", A.boneTextureSize);
            } else {
              console.warn(
                "THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required.",
              );
            }
          }
        }
        const D = t.morphAttributes;
        if (
          D.position !== undefined ||
          D.normal !== undefined ||
          (D.color !== undefined && BA.isWebGL2 === true)
        ) {
          bA.update(i, t, M);
        }
        if (p || w.receiveShadow !== i.receiveShadow) {
          w.receiveShadow = i.receiveShadow;
          f.setValue(LA, "receiveShadow", i.receiveShadow);
        }
        if (n.isMeshGouraudMaterial && n.envMap !== null) {
          F.envMap.value = a;
          F.flipEnvMap.value =
            a.isCubeTexture && a.isRenderTargetTexture === false ? -1 : 1;
        }
        if (p) {
          f.setValue(LA, "toneMappingExposure", x.toneMappingExposure);
          if (w.needsLights) {
            N = m;
            (Y = F).ambientLightColor.needsUpdate = N;
            Y.lightProbe.needsUpdate = N;
            Y.directionalLights.needsUpdate = N;
            Y.directionalLightShadows.needsUpdate = N;
            Y.pointLights.needsUpdate = N;
            Y.pointLightShadows.needsUpdate = N;
            Y.spotLights.needsUpdate = N;
            Y.spotLightShadows.needsUpdate = N;
            Y.rectAreaLights.needsUpdate = N;
            Y.hemisphereLights.needsUpdate = N;
          }
          if (r && n.fog === true) {
            MA.refreshFogUniforms(F, r);
          }
          MA.refreshMaterialUniforms(F, n, V, P, tA);
          js.upload(LA, w.uniformsList, F, QA);
        }
        var Y;
        var N;
        if (n.isShaderMaterial && n.uniformsNeedUpdate === true) {
          js.upload(LA, w.uniformsList, F, QA);
          n.uniformsNeedUpdate = false;
        }
        if (n.isSpriteMaterial) {
          f.setValue(LA, "center", i.center);
        }
        f.setValue(LA, "modelViewMatrix", i.modelViewMatrix);
        f.setValue(LA, "normalMatrix", i.normalMatrix);
        f.setValue(LA, "modelMatrix", i.matrixWorld);
        if (n.isShaderMaterial || n.isRawShaderMaterial) {
          const A = n.uniformsGroups;
          for (let e = 0, t = A.length; e < t; e++) {
            if (BA.isWebGL2) {
              const t = A[e];
              JA.update(t, M);
              JA.bind(t, M);
            } else {
              console.warn(
                "THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.",
              );
            }
          }
        }
        return M;
      })(A, e, t, n, i);
      cA.setMaterial(n, o);
      let a = t.index;
      let B = 1;
      if (n.wireframe === true) {
        a = wA.getWireframeAttribute(t);
        B = 2;
      }
      const c = t.drawRange;
      const g = t.attributes.position;
      let E = c.start * B;
      let Q = (c.start + c.count) * B;
      if (r !== null) {
        E = Math.max(E, r.start * B);
        Q = Math.min(Q, (r.start + r.count) * B);
      }
      if (a !== null) {
        E = Math.max(E, 0);
        Q = Math.min(Q, a.count);
      } else if (g != null) {
        E = Math.max(E, 0);
        Q = Math.min(Q, g.count);
      }
      const u = Q - E;
      if (u < 0 || u === Infinity) {
        return;
      }
      let l;
      jA.setup(i, n, s, t, a);
      let h = HA;
      if (a !== null) {
        l = hA.get(a);
        h = vA;
        h.setIndex(l);
      }
      if (i.isMesh) {
        if (n.wireframe === true) {
          cA.setLineWidth(n.wireframeLinewidth * sA());
          h.setMode(LA.LINES);
        } else {
          h.setMode(LA.TRIANGLES);
        }
      } else if (i.isLine) {
        let A = n.linewidth;
        if (A === undefined) {
          A = 1;
        }
        cA.setLineWidth(A * sA());
        if (i.isLineSegments) {
          h.setMode(LA.LINES);
        } else if (i.isLineLoop) {
          h.setMode(LA.LINE_LOOP);
        } else {
          h.setMode(LA.LINE_STRIP);
        }
      } else if (i.isPoints) {
        h.setMode(LA.POINTS);
      } else if (i.isSprite) {
        h.setMode(LA.TRIANGLES);
      }
      if (i.isInstancedMesh) {
        h.renderInstances(E, u, i.count);
      } else if (t.isInstancedBufferGeometry) {
        const A =
          t._maxInstanceCount !== undefined ? t._maxInstanceCount : Infinity;
        const e = Math.min(t.instanceCount, A);
        h.renderInstances(E, u, e);
      } else {
        h.render(E, u);
      }
    };
    this.compile = function (A, e) {
      function t(A, e, t) {
        if (
          A.transparent === true &&
          A.side === DoubleSide &&
          A.forceSinglePass === false
        ) {
          A.side = BackSide;
          A.needsUpdate = true;
          oe(A, e, t);
          A.side = FrontSide;
          A.needsUpdate = true;
          oe(A, e, t);
          A.side = DoubleSide;
        } else {
          oe(A, e, t);
        }
      }
      y = mA.get(A);
      y.init();
      T.push(y);
      A.traverseVisible(function (A) {
        if (A.isLight && A.layers.test(e.layers)) {
          y.pushLight(A);
          if (A.castShadow) {
            y.pushShadow(A);
          }
        }
      });
      y.setupLights(x.useLegacyLights);
      A.traverse(function (e) {
        const n = e.material;
        if (n) {
          if (Array.isArray(n)) {
            for (let i = 0; i < n.length; i++) {
              t(n[i], A, e);
            }
          } else {
            t(n, A, e);
          }
        }
      });
      T.pop();
      y = null;
    };
    let $A = null;
    function Ae() {
      te.stop();
    }
    function ee() {
      te.start();
    }
    const te = new eo();
    function ne(A, e, t, n) {
      const i = A.opaque;
      const r = A.transmissive;
      const o = A.transparent;
      y.setupLightsView(t);
      if (AA === true) {
        FA.setGlobalState(x.clippingPlanes, t);
      }
      if (r.length > 0) {
        (function (A, e, t, n) {
          const i = BA.isWebGL2;
          if (tA === null) {
            tA = new WebGLRenderTarget(1, 1, {
              generateMipmaps: true,
              type: aA.has("EXT_color_buffer_half_float")
                ? HalfFloatType
                : UnsignedByteType,
              minFilter: LinearMipmapLinearFilter,
              samples: i && Q === true ? 4 : 0,
            });
          }
          x.getDrawingBufferSize(iA);
          if (i) {
            tA.setSize(iA.x, iA.y);
          } else {
            tA.setSize(Jt(iA.x), Jt(iA.y));
          }
          const r = x.getRenderTarget();
          x.setRenderTarget(tA);
          x.getClearColor(z);
          L = x.getClearAlpha();
          if (L < 1) {
            x.setClearColor(16777215, 0.5);
          }
          x.clear();
          const o = x.toneMapping;
          x.toneMapping = NoToneMapping;
          ie(A, t, n);
          QA.updateMultisampleRenderTarget(tA);
          QA.updateRenderTargetMipmap(tA);
          let s = false;
          for (let A = 0, i = e.length; A < i; A++) {
            const i = e[A];
            const r = i.object;
            const o = i.geometry;
            const a = i.material;
            const B = i.group;
            if (a.side === DoubleSide && r.layers.test(n.layers)) {
              const A = a.side;
              a.side = BackSide;
              a.needsUpdate = true;
              re(r, t, n, o, a, B);
              a.side = A;
              a.needsUpdate = true;
              s = true;
            }
          }
          if (s === true) {
            QA.updateMultisampleRenderTarget(tA);
            QA.updateRenderTargetMipmap(tA);
          }
          x.setRenderTarget(r);
          x.setClearColor(z, L);
          x.toneMapping = o;
        })(i, r, e, t);
      }
      if (n) {
        cA.viewport(k.copy(n));
      }
      if (i.length > 0) {
        ie(i, e, t);
      }
      if (r.length > 0) {
        ie(r, e, t);
      }
      if (o.length > 0) {
        ie(o, e, t);
      }
      cA.buffers.depth.setTest(true);
      cA.buffers.depth.setMask(true);
      cA.buffers.color.setMask(true);
      cA.setPolygonOffset(false);
    }
    function ie(A, e, t) {
      const n = e.isScene === true ? e.overrideMaterial : null;
      for (let i = 0, r = A.length; i < r; i++) {
        const r = A[i];
        const o = r.object;
        const s = r.geometry;
        const a = n === null ? r.material : n;
        const B = r.group;
        if (o.layers.test(t.layers)) {
          re(o, e, t, s, a, B);
        }
      }
    }
    function re(A, e, t, n, i, r) {
      A.onBeforeRender(x, e, t, n, i, r);
      A.modelViewMatrix.multiplyMatrices(t.matrixWorldInverse, A.matrixWorld);
      A.normalMatrix.getNormalMatrix(A.modelViewMatrix);
      i.onBeforeRender(x, e, t, n, A, r);
      if (
        i.transparent === true &&
        i.side === DoubleSide &&
        i.forceSinglePass === false
      ) {
        i.side = BackSide;
        i.needsUpdate = true;
        x.renderBufferDirect(t, e, n, i, A, r);
        i.side = FrontSide;
        i.needsUpdate = true;
        x.renderBufferDirect(t, e, n, i, A, r);
        i.side = DoubleSide;
      } else {
        x.renderBufferDirect(t, e, n, i, A, r);
      }
      A.onAfterRender(x, e, t, n, i, r);
    }
    function oe(A, e, t) {
      if (e.isScene !== true) {
        e = oA;
      }
      const n = EA.get(A);
      const i = y.state.lights;
      const r = y.state.shadowsArray;
      const o = i.state.version;
      const s = IA.getParameters(A, i.state, r, e, t);
      const a = IA.getProgramCacheKey(s);
      let B = n.programs;
      n.environment = A.isMeshStandardMaterial ? e.environment : null;
      n.fog = e.fog;
      n.envMap = (A.isMeshStandardMaterial ? lA : uA).get(
        A.envMap || n.environment,
      );
      if (B === undefined) {
        A.addEventListener("dispose", qA);
        B = new Map();
        n.programs = B;
      }
      let c = B.get(a);
      if (c !== undefined) {
        if (n.currentProgram === c && n.lightsStateVersion === o) {
          se(A, s);
          return c;
        }
      } else {
        s.uniforms = IA.getUniforms(A);
        A.onBuild(t, s, x);
        A.onBeforeCompile(s, x);
        c = IA.acquireProgram(s, a);
        B.set(a, c);
        n.uniforms = s.uniforms;
      }
      const g = n.uniforms;
      if (
        (!A.isShaderMaterial && !A.isRawShaderMaterial) ||
        A.clipping === true
      ) {
        g.clippingPlanes = FA.uniform;
      }
      se(A, s);
      n.needsLights = (function (A) {
        return (
          A.isMeshLambertMaterial ||
          A.isMeshToonMaterial ||
          A.isMeshPhongMaterial ||
          A.isMeshStandardMaterial ||
          A.isShadowMaterial ||
          (A.isShaderMaterial && A.lights === true)
        );
      })(A);
      n.lightsStateVersion = o;
      if (n.needsLights) {
        g.ambientLightColor.value = i.state.ambient;
        g.lightProbe.value = i.state.probe;
        g.directionalLights.value = i.state.directional;
        g.directionalLightShadows.value = i.state.directionalShadow;
        g.spotLights.value = i.state.spot;
        g.spotLightShadows.value = i.state.spotShadow;
        g.rectAreaLights.value = i.state.rectArea;
        g.ltc_1.value = i.state.rectAreaLTC1;
        g.ltc_2.value = i.state.rectAreaLTC2;
        g.pointLights.value = i.state.point;
        g.pointLightShadows.value = i.state.pointShadow;
        g.hemisphereLights.value = i.state.hemi;
        g.directionalShadowMap.value = i.state.directionalShadowMap;
        g.directionalShadowMatrix.value = i.state.directionalShadowMatrix;
        g.spotShadowMap.value = i.state.spotShadowMap;
        g.spotLightMatrix.value = i.state.spotLightMatrix;
        g.spotLightMap.value = i.state.spotLightMap;
        g.pointShadowMap.value = i.state.pointShadowMap;
        g.pointShadowMatrix.value = i.state.pointShadowMatrix;
      }
      const E = c.getUniforms();
      const Q = js.seqWithValue(E.seq, g);
      n.currentProgram = c;
      n.uniformsList = Q;
      return c;
    }
    function se(A, e) {
      const t = EA.get(A);
      t.outputColorSpace = e.outputColorSpace;
      t.instancing = e.instancing;
      t.skinning = e.skinning;
      t.morphTargets = e.morphTargets;
      t.morphNormals = e.morphNormals;
      t.morphColors = e.morphColors;
      t.morphTargetsCount = e.morphTargetsCount;
      t.numClippingPlanes = e.numClippingPlanes;
      t.numIntersection = e.numClipIntersection;
      t.vertexAlphas = e.vertexAlphas;
      t.vertexTangents = e.vertexTangents;
      t.toneMapping = e.toneMapping;
    }
    te.setAnimationLoop(function (A) {
      if ($A) {
        $A(A);
      }
    });
    if (typeof self != "undefined") {
      te.setContext(self);
    }
    this.setAnimationLoop = function (A) {
      $A = A;
      KA.setAnimationLoop(A);
      if (A === null) {
        te.stop();
      } else {
        te.start();
      }
    };
    KA.addEventListener("sessionstart", Ae);
    KA.addEventListener("sessionend", ee);
    this.render = function (A, e) {
      if (e !== undefined && e.isCamera !== true) {
        console.error(
          "THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.",
        );
        return;
      }
      if (R === true) {
        return;
      }
      if (A.matrixWorldAutoUpdate === true) {
        A.updateMatrixWorld();
      }
      if (e.parent === null && e.matrixWorldAutoUpdate === true) {
        e.updateMatrixWorld();
      }
      if (KA.enabled === true && KA.isPresenting === true) {
        e = KA.updateCameraXR(e);
      }
      if (A.isScene === true) {
        A.onBeforeRender(x, A, e, S);
      }
      y = mA.get(A, T.length);
      y.init();
      T.push(y);
      nA.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse);
      q.setFromProjectionMatrix(nA);
      eA = this.localClippingEnabled;
      AA = FA.init(this.clippingPlanes, eA);
      N = dA.get(A, U.length);
      N.init();
      U.push(N);
      (function A(e, t, n, i) {
        if (e.visible === false) {
          return;
        }
        if (e.layers.test(t.layers)) {
          if (e.isGroup) {
            n = e.renderOrder;
          } else if (e.isLOD) {
            if (e.autoUpdate === true) {
              e.update(t);
            }
          } else if (e.isLight) {
            y.pushLight(e);
            if (e.castShadow) {
              y.pushShadow(e);
            }
          } else if (e.isSprite) {
            if (!e.frustumCulled || q.intersectsSprite(e)) {
              if (i) {
                rA.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nA);
              }
              const A = CA.update(e);
              const t = e.material;
              if (t.visible) {
                N.push(e, A, t, n, rA.z, null);
              }
            }
          } else if (
            (e.isMesh || e.isLine || e.isPoints) &&
            (!e.frustumCulled || q.intersectsObject(e))
          ) {
            if (e.isSkinnedMesh && e.skeleton.frame !== gA.render.frame) {
              e.skeleton.update();
              e.skeleton.frame = gA.render.frame;
            }
            const A = CA.update(e);
            const t = e.material;
            if (i) {
              if (e.boundingSphere !== undefined) {
                if (e.boundingSphere === null) {
                  e.computeBoundingSphere();
                }
                rA.copy(e.boundingSphere.center);
              } else {
                if (A.boundingSphere === null) {
                  A.computeBoundingSphere();
                }
                rA.copy(A.boundingSphere.center);
              }
              rA.applyMatrix4(e.matrixWorld).applyMatrix4(nA);
            }
            if (Array.isArray(t)) {
              const i = A.groups;
              for (let r = 0, o = i.length; r < o; r++) {
                const o = i[r];
                const s = t[o.materialIndex];
                if (s && s.visible) {
                  N.push(e, A, s, n, rA.z, o);
                }
              }
            } else if (t.visible) {
              N.push(e, A, t, n, rA.z, null);
            }
          }
        }
        const r = e.children;
        for (let e = 0, o = r.length; e < o; e++) {
          A(r[e], t, n, i);
        }
      })(A, e, 0, x.sortObjects);
      N.finish();
      if (x.sortObjects === true) {
        N.sort(W, K);
      }
      if (AA === true) {
        FA.beginShadows();
      }
      const t = y.state.shadowsArray;
      DA.render(t, A, e);
      if (AA === true) {
        FA.endShadows();
      }
      if (this.info.autoReset === true) {
        this.info.reset();
      }
      this.info.render.frame++;
      NA.render(N, A);
      y.setupLights(x.useLegacyLights);
      if (e.isArrayCamera) {
        const t = e.cameras;
        for (let e = 0, n = t.length; e < n; e++) {
          const n = t[e];
          ne(N, A, n, n.viewport);
        }
      } else {
        ne(N, A, e);
      }
      if (S !== null) {
        QA.updateMultisampleRenderTarget(S);
        QA.updateRenderTargetMipmap(S);
      }
      if (A.isScene === true) {
        A.onAfterRender(x, A, e);
      }
      jA.resetDefaultState();
      H = -1;
      v = null;
      T.pop();
      y = T.length > 0 ? T[T.length - 1] : null;
      U.pop();
      N = U.length > 0 ? U[U.length - 1] : null;
    };
    this.getActiveCubeFace = function () {
      return G;
    };
    this.getActiveMipmapLevel = function () {
      return b;
    };
    this.getRenderTarget = function () {
      return S;
    };
    this.setRenderTargetTextures = function (A, e, t) {
      EA.get(A.texture).__webglTexture = e;
      EA.get(A.depthTexture).__webglTexture = t;
      const n = EA.get(A);
      n.__hasExternalTextures = true;
      if (n.__hasExternalTextures) {
        n.__autoAllocateDepthBuffer = t === undefined;
        if (!n.__autoAllocateDepthBuffer) {
          if (aA.has("WEBGL_multisampled_render_to_texture") === true) {
            console.warn(
              "THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided",
            );
            n.__useRenderToTexture = false;
          }
        }
      }
    };
    this.setRenderTargetFramebuffer = function (A, e) {
      const t = EA.get(A);
      t.__webglFramebuffer = e;
      t.__useDefaultFramebuffer = e === undefined;
    };
    this.setRenderTarget = function (A, e = 0, t = 0) {
      S = A;
      G = e;
      b = t;
      let n = true;
      let i = null;
      let r = false;
      let o = false;
      if (A) {
        const t = EA.get(A);
        if (t.__useDefaultFramebuffer !== undefined) {
          cA.bindFramebuffer(LA.FRAMEBUFFER, null);
          n = false;
        } else if (t.__webglFramebuffer === undefined) {
          QA.setupRenderTarget(A);
        } else if (t.__hasExternalTextures) {
          QA.rebindTextures(
            A,
            EA.get(A.texture).__webglTexture,
            EA.get(A.depthTexture).__webglTexture,
          );
        }
        const s = A.texture;
        if (
          s.isData3DTexture ||
          s.isDataArrayTexture ||
          s.isCompressedArrayTexture
        ) {
          o = true;
        }
        const a = EA.get(A).__webglFramebuffer;
        if (A.isWebGLCubeRenderTarget) {
          i = a[e];
          r = true;
        } else {
          i =
            BA.isWebGL2 && A.samples > 0 && QA.useMultisampledRTT(A) === false
              ? EA.get(A).__webglMultisampledFramebuffer
              : a;
        }
        k.copy(A.viewport);
        j.copy(A.scissor);
        J = A.scissorTest;
      } else {
        k.copy(X).multiplyScalar(V).floor();
        j.copy(_).multiplyScalar(V).floor();
        J = Z;
      }
      const s = cA.bindFramebuffer(LA.FRAMEBUFFER, i);
      if (s && BA.drawBuffers && n) {
        cA.drawBuffers(A, i);
      }
      cA.viewport(k);
      cA.scissor(j);
      cA.setScissorTest(J);
      if (r) {
        const n = EA.get(A.texture);
        LA.framebufferTexture2D(
          LA.FRAMEBUFFER,
          LA.COLOR_ATTACHMENT0,
          LA.TEXTURE_CUBE_MAP_POSITIVE_X + e,
          n.__webglTexture,
          t,
        );
      } else if (o) {
        const n = EA.get(A.texture);
        const i = e || 0;
        LA.framebufferTextureLayer(
          LA.FRAMEBUFFER,
          LA.COLOR_ATTACHMENT0,
          n.__webglTexture,
          t || 0,
          i,
        );
      }
      H = -1;
    };
    this.readRenderTargetPixels = function (A, e, t, n, i, r, o) {
      if (!A || !A.isWebGLRenderTarget) {
        console.error(
          "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
        );
        return;
      }
      let s = EA.get(A).__webglFramebuffer;
      if (A.isWebGLCubeRenderTarget && o !== undefined) {
        s = s[o];
      }
      if (s) {
        cA.bindFramebuffer(LA.FRAMEBUFFER, s);
        try {
          const o = A.texture;
          const s = o.format;
          const a = o.type;
          if (
            s !== RGBAFormat &&
            kA.convert(s) !==
              LA.getParameter(LA.IMPLEMENTATION_COLOR_READ_FORMAT)
          ) {
            console.error(
              "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.",
            );
            return;
          }
          const B =
            a === HalfFloatType &&
            (aA.has("EXT_color_buffer_half_float") ||
              (BA.isWebGL2 && aA.has("EXT_color_buffer_float")));
          if (
            a !== UnsignedByteType &&
            kA.convert(a) !==
              LA.getParameter(LA.IMPLEMENTATION_COLOR_READ_TYPE) &&
            (a !== FloatType ||
              (!BA.isWebGL2 &&
                !aA.has("OES_texture_float") &&
                !aA.has("WEBGL_color_buffer_float"))) &&
            !B
          ) {
            console.error(
              "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.",
            );
            return;
          }
          if (e >= 0 && e <= A.width - n && t >= 0 && t <= A.height - i) {
            LA.readPixels(e, t, n, i, kA.convert(s), kA.convert(a), r);
          }
        } finally {
          const A = S !== null ? EA.get(S).__webglFramebuffer : null;
          cA.bindFramebuffer(LA.FRAMEBUFFER, A);
        }
      }
    };
    this.copyFramebufferToTexture = function (A, e, t = 0) {
      const n = Math.pow(2, -t);
      const i = Math.floor(e.image.width * n);
      const r = Math.floor(e.image.height * n);
      QA.setTexture2D(e, 0);
      LA.copyTexSubImage2D(LA.TEXTURE_2D, t, 0, 0, A.x, A.y, i, r);
      cA.unbindTexture();
    };
    this.copyTextureToTexture = function (A, e, t, n = 0) {
      const i = e.image.width;
      const r = e.image.height;
      const o = kA.convert(t.format);
      const s = kA.convert(t.type);
      QA.setTexture2D(t, 0);
      LA.pixelStorei(LA.UNPACK_FLIP_Y_WEBGL, t.flipY);
      LA.pixelStorei(LA.UNPACK_PREMULTIPLY_ALPHA_WEBGL, t.premultiplyAlpha);
      LA.pixelStorei(LA.UNPACK_ALIGNMENT, t.unpackAlignment);
      if (e.isDataTexture) {
        LA.texSubImage2D(LA.TEXTURE_2D, n, A.x, A.y, i, r, o, s, e.image.data);
      } else if (e.isCompressedTexture) {
        LA.compressedTexSubImage2D(
          LA.TEXTURE_2D,
          n,
          A.x,
          A.y,
          e.mipmaps[0].width,
          e.mipmaps[0].height,
          o,
          e.mipmaps[0].data,
        );
      } else {
        LA.texSubImage2D(LA.TEXTURE_2D, n, A.x, A.y, o, s, e.image);
      }
      if (n === 0 && t.generateMipmaps) {
        LA.generateMipmap(LA.TEXTURE_2D);
      }
      cA.unbindTexture();
    };
    this.copyTextureToTexture3D = function (A, e, t, n, i = 0) {
      if (x.isWebGL1Renderer) {
        console.warn(
          "THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.",
        );
        return;
      }
      const r = A.max.x - A.min.x + 1;
      const o = A.max.y - A.min.y + 1;
      const s = A.max.z - A.min.z + 1;
      const a = kA.convert(n.format);
      const B = kA.convert(n.type);
      let c;
      if (n.isData3DTexture) {
        QA.setTexture3D(n, 0);
        c = LA.TEXTURE_3D;
      } else {
        if (!n.isDataArrayTexture) {
          console.warn(
            "THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.",
          );
          return;
        }
        QA.setTexture2DArray(n, 0);
        c = LA.TEXTURE_2D_ARRAY;
      }
      LA.pixelStorei(LA.UNPACK_FLIP_Y_WEBGL, n.flipY);
      LA.pixelStorei(LA.UNPACK_PREMULTIPLY_ALPHA_WEBGL, n.premultiplyAlpha);
      LA.pixelStorei(LA.UNPACK_ALIGNMENT, n.unpackAlignment);
      const g = LA.getParameter(LA.UNPACK_ROW_LENGTH);
      const E = LA.getParameter(LA.UNPACK_IMAGE_HEIGHT);
      const Q = LA.getParameter(LA.UNPACK_SKIP_PIXELS);
      const u = LA.getParameter(LA.UNPACK_SKIP_ROWS);
      const l = LA.getParameter(LA.UNPACK_SKIP_IMAGES);
      const h = t.isCompressedTexture ? t.mipmaps[0] : t.image;
      LA.pixelStorei(LA.UNPACK_ROW_LENGTH, h.width);
      LA.pixelStorei(LA.UNPACK_IMAGE_HEIGHT, h.height);
      LA.pixelStorei(LA.UNPACK_SKIP_PIXELS, A.min.x);
      LA.pixelStorei(LA.UNPACK_SKIP_ROWS, A.min.y);
      LA.pixelStorei(LA.UNPACK_SKIP_IMAGES, A.min.z);
      if (t.isDataTexture || t.isData3DTexture) {
        LA.texSubImage3D(c, i, e.x, e.y, e.z, r, o, s, a, B, h.data);
      } else if (t.isCompressedArrayTexture) {
        console.warn(
          "THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture.",
        );
        LA.compressedTexSubImage3D(c, i, e.x, e.y, e.z, r, o, s, a, h.data);
      } else {
        LA.texSubImage3D(c, i, e.x, e.y, e.z, r, o, s, a, B, h);
      }
      LA.pixelStorei(LA.UNPACK_ROW_LENGTH, g);
      LA.pixelStorei(LA.UNPACK_IMAGE_HEIGHT, E);
      LA.pixelStorei(LA.UNPACK_SKIP_PIXELS, Q);
      LA.pixelStorei(LA.UNPACK_SKIP_ROWS, u);
      LA.pixelStorei(LA.UNPACK_SKIP_IMAGES, l);
      if (i === 0 && n.generateMipmaps) {
        LA.generateMipmap(c);
      }
      cA.unbindTexture();
    };
    this.initTexture = function (A) {
      if (A.isCubeTexture) {
        QA.setTextureCube(A, 0);
      } else if (A.isData3DTexture) {
        QA.setTexture3D(A, 0);
      } else if (A.isDataArrayTexture || A.isCompressedArrayTexture) {
        QA.setTexture2DArray(A, 0);
      } else {
        QA.setTexture2D(A, 0);
      }
      cA.unbindTexture();
    };
    this.resetState = function () {
      G = 0;
      b = 0;
      S = null;
      cA.reset();
      jA.reset();
    };
    if (typeof __THREE_DEVTOOLS__ != "undefined") {
      __THREE_DEVTOOLS__.dispatchEvent(
        new CustomEvent("observe", {
          detail: this,
        }),
      );
    }
  }
  get coordinateSystem() {
    return WebGLCoordinateSystem;
  }
  get physicallyCorrectLights() {
    console.warn(
      "THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead.",
    );
    return !this.useLegacyLights;
  }
  set physicallyCorrectLights(A) {
    console.warn(
      "THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead.",
    );
    this.useLegacyLights = !A;
  }
  get outputEncoding() {
    console.warn(
      "THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.",
    );
    if (this.outputColorSpace === SRGBColorSpace) {
      return sRGBEncoding;
    } else {
      return LinearEncoding;
    }
  }
  set outputEncoding(A) {
    console.warn(
      "THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.",
    );
    this.outputColorSpace =
      A === sRGBEncoding ? SRGBColorSpace : LinearSRGBColorSpace;
  }
}
export class WebGL1Renderer extends WebGLRenderer {}
WebGL1Renderer.prototype.isWebGL1Renderer = true;
export class FogExp2 {
  constructor(A, e = 0.00025) {
    this.isFogExp2 = true;
    this.name = "";
    this.color = new Color(A);
    this.density = e;
  }
  clone() {
    return new FogExp2(this.color, this.density);
  }
  toJSON() {
    return {
      type: "FogExp2",
      color: this.color.getHex(),
      density: this.density,
    };
  }
}
export class Fog {
  constructor(A, e = 1, t = 1000) {
    this.isFog = true;
    this.name = "";
    this.color = new Color(A);
    this.near = e;
    this.far = t;
  }
  clone() {
    return new Fog(this.color, this.near, this.far);
  }
  toJSON() {
    return {
      type: "Fog",
      color: this.color.getHex(),
      near: this.near,
      far: this.far,
    };
  }
}
export class Scene extends Object3D {
  constructor() {
    super();
    this.isScene = true;
    this.type = "Scene";
    this.background = null;
    this.environment = null;
    this.fog = null;
    this.backgroundBlurriness = 0;
    this.backgroundIntensity = 1;
    this.overrideMaterial = null;
    if (typeof __THREE_DEVTOOLS__ != "undefined") {
      __THREE_DEVTOOLS__.dispatchEvent(
        new CustomEvent("observe", {
          detail: this,
        }),
      );
    }
  }
  copy(A, e) {
    super.copy(A, e);
    if (A.background !== null) {
      this.background = A.background.clone();
    }
    if (A.environment !== null) {
      this.environment = A.environment.clone();
    }
    if (A.fog !== null) {
      this.fog = A.fog.clone();
    }
    this.backgroundBlurriness = A.backgroundBlurriness;
    this.backgroundIntensity = A.backgroundIntensity;
    if (A.overrideMaterial !== null) {
      this.overrideMaterial = A.overrideMaterial.clone();
    }
    this.matrixAutoUpdate = A.matrixAutoUpdate;
    return this;
  }
  toJSON(A) {
    const e = super.toJSON(A);
    if (this.fog !== null) {
      e.object.fog = this.fog.toJSON();
    }
    if (this.backgroundBlurriness > 0) {
      e.object.backgroundBlurriness = this.backgroundBlurriness;
    }
    if (this.backgroundIntensity !== 1) {
      e.object.backgroundIntensity = this.backgroundIntensity;
    }
    return e;
  }
  get autoUpdate() {
    console.warn(
      "THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144.",
    );
    return this.matrixWorldAutoUpdate;
  }
  set autoUpdate(A) {
    console.warn(
      "THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144.",
    );
    this.matrixWorldAutoUpdate = A;
  }
}
export class InterleavedBuffer {
  constructor(A, e) {
    this.isInterleavedBuffer = true;
    this.array = A;
    this.stride = e;
    this.count = A !== undefined ? A.length / e : 0;
    this.usage = StaticDrawUsage;
    this.updateRange = {
      offset: 0,
      count: -1,
    };
    this.version = 0;
    this.uuid = bt();
  }
  onUploadCallback() {}
  set needsUpdate(A) {
    if (A === true) {
      this.version++;
    }
  }
  setUsage(A) {
    this.usage = A;
    return this;
  }
  copy(A) {
    this.array = new A.array.constructor(A.array);
    this.count = A.count;
    this.stride = A.stride;
    this.usage = A.usage;
    return this;
  }
  copyAt(A, e, t) {
    A *= this.stride;
    t *= e.stride;
    for (let n = 0, i = this.stride; n < i; n++) {
      this.array[A + n] = e.array[t + n];
    }
    return this;
  }
  set(A, e = 0) {
    this.array.set(A, e);
    return this;
  }
  clone(A) {
    if (A.arrayBuffers === undefined) {
      A.arrayBuffers = {};
    }
    if (this.array.buffer._uuid === undefined) {
      this.array.buffer._uuid = bt();
    }
    if (A.arrayBuffers[this.array.buffer._uuid] === undefined) {
      A.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer;
    }
    const e = new this.array.constructor(
      A.arrayBuffers[this.array.buffer._uuid],
    );
    const t = new this.constructor(e, this.stride);
    t.setUsage(this.usage);
    return t;
  }
  onUpload(A) {
    this.onUploadCallback = A;
    return this;
  }
  toJSON(A) {
    if (A.arrayBuffers === undefined) {
      A.arrayBuffers = {};
    }
    if (this.array.buffer._uuid === undefined) {
      this.array.buffer._uuid = bt();
    }
    if (A.arrayBuffers[this.array.buffer._uuid] === undefined) {
      A.arrayBuffers[this.array.buffer._uuid] = Array.from(
        new Uint32Array(this.array.buffer),
      );
    }
    return {
      uuid: this.uuid,
      buffer: this.array.buffer._uuid,
      type: this.array.constructor.name,
      stride: this.stride,
    };
  }
}
const va = new Vector3();
export class InterleavedBufferAttribute {
  constructor(A, e, t, n = false) {
    this.isInterleavedBufferAttribute = true;
    this.name = "";
    this.data = A;
    this.itemSize = e;
    this.offset = t;
    this.normalized = n;
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(A) {
    this.data.needsUpdate = A;
  }
  applyMatrix4(A) {
    for (let e = 0, t = this.data.count; e < t; e++) {
      va.fromBufferAttribute(this, e);
      va.applyMatrix4(A);
      this.setXYZ(e, va.x, va.y, va.z);
    }
    return this;
  }
  applyNormalMatrix(A) {
    for (let e = 0, t = this.count; e < t; e++) {
      va.fromBufferAttribute(this, e);
      va.applyNormalMatrix(A);
      this.setXYZ(e, va.x, va.y, va.z);
    }
    return this;
  }
  transformDirection(A) {
    for (let e = 0, t = this.count; e < t; e++) {
      va.fromBufferAttribute(this, e);
      va.transformDirection(A);
      this.setXYZ(e, va.x, va.y, va.z);
    }
    return this;
  }
  setX(A, e) {
    if (this.normalized) {
      e = Lt(e, this.array);
    }
    this.data.array[A * this.data.stride + this.offset] = e;
    return this;
  }
  setY(A, e) {
    if (this.normalized) {
      e = Lt(e, this.array);
    }
    this.data.array[A * this.data.stride + this.offset + 1] = e;
    return this;
  }
  setZ(A, e) {
    if (this.normalized) {
      e = Lt(e, this.array);
    }
    this.data.array[A * this.data.stride + this.offset + 2] = e;
    return this;
  }
  setW(A, e) {
    if (this.normalized) {
      e = Lt(e, this.array);
    }
    this.data.array[A * this.data.stride + this.offset + 3] = e;
    return this;
  }
  getX(A) {
    let e = this.data.array[A * this.data.stride + this.offset];
    if (this.normalized) {
      e = zt(e, this.array);
    }
    return e;
  }
  getY(A) {
    let e = this.data.array[A * this.data.stride + this.offset + 1];
    if (this.normalized) {
      e = zt(e, this.array);
    }
    return e;
  }
  getZ(A) {
    let e = this.data.array[A * this.data.stride + this.offset + 2];
    if (this.normalized) {
      e = zt(e, this.array);
    }
    return e;
  }
  getW(A) {
    let e = this.data.array[A * this.data.stride + this.offset + 3];
    if (this.normalized) {
      e = zt(e, this.array);
    }
    return e;
  }
  setXY(A, e, t) {
    A = A * this.data.stride + this.offset;
    if (this.normalized) {
      e = Lt(e, this.array);
      t = Lt(t, this.array);
    }
    this.data.array[A + 0] = e;
    this.data.array[A + 1] = t;
    return this;
  }
  setXYZ(A, e, t, n) {
    A = A * this.data.stride + this.offset;
    if (this.normalized) {
      e = Lt(e, this.array);
      t = Lt(t, this.array);
      n = Lt(n, this.array);
    }
    this.data.array[A + 0] = e;
    this.data.array[A + 1] = t;
    this.data.array[A + 2] = n;
    return this;
  }
  setXYZW(A, e, t, n, i) {
    A = A * this.data.stride + this.offset;
    if (this.normalized) {
      e = Lt(e, this.array);
      t = Lt(t, this.array);
      n = Lt(n, this.array);
      i = Lt(i, this.array);
    }
    this.data.array[A + 0] = e;
    this.data.array[A + 1] = t;
    this.data.array[A + 2] = n;
    this.data.array[A + 3] = i;
    return this;
  }
  clone(A) {
    if (A === undefined) {
      console.log(
        "THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.",
      );
      const A = [];
      for (let e = 0; e < this.count; e++) {
        const t = e * this.data.stride + this.offset;
        for (let e = 0; e < this.itemSize; e++) {
          A.push(this.data.array[t + e]);
        }
      }
      return new BufferAttribute(
        new this.array.constructor(A),
        this.itemSize,
        this.normalized,
      );
    }
    if (A.interleavedBuffers === undefined) {
      A.interleavedBuffers = {};
    }
    if (A.interleavedBuffers[this.data.uuid] === undefined) {
      A.interleavedBuffers[this.data.uuid] = this.data.clone(A);
    }
    return new InterleavedBufferAttribute(
      A.interleavedBuffers[this.data.uuid],
      this.itemSize,
      this.offset,
      this.normalized,
    );
  }
  toJSON(A) {
    if (A === undefined) {
      console.log(
        "THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.",
      );
      const A = [];
      for (let e = 0; e < this.count; e++) {
        const t = e * this.data.stride + this.offset;
        for (let e = 0; e < this.itemSize; e++) {
          A.push(this.data.array[t + e]);
        }
      }
      return {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: A,
        normalized: this.normalized,
      };
    }
    if (A.interleavedBuffers === undefined) {
      A.interleavedBuffers = {};
    }
    if (A.interleavedBuffers[this.data.uuid] === undefined) {
      A.interleavedBuffers[this.data.uuid] = this.data.toJSON(A);
    }
    return {
      isInterleavedBufferAttribute: true,
      itemSize: this.itemSize,
      data: this.data.uuid,
      offset: this.offset,
      normalized: this.normalized,
    };
  }
}
export class SpriteMaterial extends Material {
  constructor(A) {
    super();
    this.isSpriteMaterial = true;
    this.type = "SpriteMaterial";
    this.color = new Color(16777215);
    this.map = null;
    this.alphaMap = null;
    this.rotation = 0;
    this.sizeAttenuation = true;
    this.transparent = true;
    this.fog = true;
    this.setValues(A);
  }
  copy(A) {
    super.copy(A);
    this.color.copy(A.color);
    this.map = A.map;
    this.alphaMap = A.alphaMap;
    this.rotation = A.rotation;
    this.sizeAttenuation = A.sizeAttenuation;
    this.fog = A.fog;
    return this;
  }
}
let Ja;
const za = new Vector3();
const La = new Vector3();
const Oa = new Vector3();
const Pa = new Vector2();
const Va = new Vector2();
const Wa = new Matrix4();
const Ka = new Vector3();
const Xa = new Vector3();
const _a = new Vector3();
const Za = new Vector2();
const qa = new Vector2();
const $a = new Vector2();
export class Sprite extends Object3D {
  constructor(A) {
    super();
    this.isSprite = true;
    this.type = "Sprite";
    if (Ja === undefined) {
      Ja = new BufferGeometry();
      const A = new Float32Array([
        -0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5,
        0, 0, 1,
      ]);
      const e = new InterleavedBuffer(A, 5);
      Ja.setIndex([0, 1, 2, 0, 2, 3]);
      Ja.setAttribute(
        "position",
        new InterleavedBufferAttribute(e, 3, 0, false),
      );
      Ja.setAttribute("uv", new InterleavedBufferAttribute(e, 2, 3, false));
    }
    this.geometry = Ja;
    this.material = A !== undefined ? A : new SpriteMaterial();
    this.center = new Vector2(0.5, 0.5);
  }
  raycast(A, e) {
    if (A.camera === null) {
      console.error(
        'THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.',
      );
    }
    La.setFromMatrixScale(this.matrixWorld);
    Wa.copy(A.camera.matrixWorld);
    this.modelViewMatrix.multiplyMatrices(
      A.camera.matrixWorldInverse,
      this.matrixWorld,
    );
    Oa.setFromMatrixPosition(this.modelViewMatrix);
    if (
      A.camera.isPerspectiveCamera &&
      this.material.sizeAttenuation === false
    ) {
      La.multiplyScalar(-Oa.z);
    }
    const t = this.material.rotation;
    let n;
    let i;
    if (t !== 0) {
      i = Math.cos(t);
      n = Math.sin(t);
    }
    const r = this.center;
    eB(Ka.set(-0.5, -0.5, 0), Oa, r, La, n, i);
    eB(Xa.set(0.5, -0.5, 0), Oa, r, La, n, i);
    eB(_a.set(0.5, 0.5, 0), Oa, r, La, n, i);
    Za.set(0, 0);
    qa.set(1, 0);
    $a.set(1, 1);
    let o = A.ray.intersectTriangle(Ka, Xa, _a, false, za);
    if (
      o === null &&
      (eB(Xa.set(-0.5, 0.5, 0), Oa, r, La, n, i),
      qa.set(0, 1),
      (o = A.ray.intersectTriangle(Ka, _a, Xa, false, za)),
      o === null)
    ) {
      return;
    }
    const s = A.ray.origin.distanceTo(za);
    if (!(s < A.near) && !(s > A.far)) {
      e.push({
        distance: s,
        point: za.clone(),
        uv: Triangle.getInterpolation(
          za,
          Ka,
          Xa,
          _a,
          Za,
          qa,
          $a,
          new Vector2(),
        ),
        face: null,
        object: this,
      });
    }
  }
  copy(A, e) {
    super.copy(A, e);
    if (A.center !== undefined) {
      this.center.copy(A.center);
    }
    this.material = A.material;
    return this;
  }
}
function eB(A, e, t, n, i, r) {
  Pa.subVectors(A, t).addScalar(0.5).multiply(n);
  if (i !== undefined) {
    Va.x = r * Pa.x - i * Pa.y;
    Va.y = i * Pa.x + r * Pa.y;
  } else {
    Va.copy(Pa);
  }
  A.copy(e);
  A.x += Va.x;
  A.y += Va.y;
  A.applyMatrix4(Wa);
}
const tB = new Vector3();
const nB = new Vector3();
export class LOD extends Object3D {
  constructor() {
    super();
    this._currentLevel = 0;
    this.type = "LOD";
    Object.defineProperties(this, {
      levels: {
        enumerable: true,
        value: [],
      },
      isLOD: {
        value: true,
      },
    });
    this.autoUpdate = true;
  }
  copy(A) {
    super.copy(A, false);
    const e = A.levels;
    for (let A = 0, t = e.length; A < t; A++) {
      const t = e[A];
      this.addLevel(t.object.clone(), t.distance, t.hysteresis);
    }
    this.autoUpdate = A.autoUpdate;
    return this;
  }
  addLevel(A, e = 0, t = 0) {
    e = Math.abs(e);
    const n = this.levels;
    let i;
    for (i = 0; i < n.length && !(e < n[i].distance); i++);
    n.splice(i, 0, {
      distance: e,
      hysteresis: t,
      object: A,
    });
    this.add(A);
    return this;
  }
  getCurrentLevel() {
    return this._currentLevel;
  }
  getObjectForDistance(A) {
    const e = this.levels;
    if (e.length > 0) {
      let t;
      let n;
      t = 1;
      n = e.length;
      for (; t < n; t++) {
        let n = e[t].distance;
        if (e[t].object.visible) {
          n -= n * e[t].hysteresis;
        }
        if (A < n) {
          break;
        }
      }
      return e[t - 1].object;
    }
    return null;
  }
  raycast(A, e) {
    if (this.levels.length > 0) {
      tB.setFromMatrixPosition(this.matrixWorld);
      const t = A.ray.origin.distanceTo(tB);
      this.getObjectForDistance(t).raycast(A, e);
    }
  }
  update(A) {
    const e = this.levels;
    if (e.length > 1) {
      tB.setFromMatrixPosition(A.matrixWorld);
      nB.setFromMatrixPosition(this.matrixWorld);
      const t = tB.distanceTo(nB) / A.zoom;
      let n;
      let i;
      e[0].object.visible = true;
      n = 1;
      i = e.length;
      for (; n < i; n++) {
        let A = e[n].distance;
        if (e[n].object.visible) {
          A -= A * e[n].hysteresis;
        }
        if (!(t >= A)) {
          break;
        }
        e[n - 1].object.visible = false;
        e[n].object.visible = true;
      }
      for (this._currentLevel = n - 1; n < i; n++) {
        e[n].object.visible = false;
      }
    }
  }
  toJSON(A) {
    const e = super.toJSON(A);
    if (this.autoUpdate === false) {
      e.object.autoUpdate = false;
    }
    e.object.levels = [];
    const t = this.levels;
    for (let A = 0, n = t.length; A < n; A++) {
      const n = t[A];
      e.object.levels.push({
        object: n.object.uuid,
        distance: n.distance,
        hysteresis: n.hysteresis,
      });
    }
    return e;
  }
}
const rB = new Vector3();
const oB = new Vector4();
const sB = new Vector4();
const aB = new Vector3();
const BB = new Matrix4();
const cB = new Vector3();
const gB = new Sphere();
const EB = new Matrix4();
const QB = new Ray();
export class SkinnedMesh extends Mesh {
  constructor(A, e) {
    super(A, e);
    this.isSkinnedMesh = true;
    this.type = "SkinnedMesh";
    this.bindMode = "attached";
    this.bindMatrix = new Matrix4();
    this.bindMatrixInverse = new Matrix4();
    this.boundingBox = null;
    this.boundingSphere = null;
  }
  computeBoundingBox() {
    const A = this.geometry;
    if (this.boundingBox === null) {
      this.boundingBox = new Box3();
    }
    this.boundingBox.makeEmpty();
    const e = A.getAttribute("position");
    for (let A = 0; A < e.count; A++) {
      cB.fromBufferAttribute(e, A);
      this.applyBoneTransform(A, cB);
      this.boundingBox.expandByPoint(cB);
    }
  }
  computeBoundingSphere() {
    const A = this.geometry;
    if (this.boundingSphere === null) {
      this.boundingSphere = new Sphere();
    }
    this.boundingSphere.makeEmpty();
    const e = A.getAttribute("position");
    for (let A = 0; A < e.count; A++) {
      cB.fromBufferAttribute(e, A);
      this.applyBoneTransform(A, cB);
      this.boundingSphere.expandByPoint(cB);
    }
  }
  copy(A, e) {
    super.copy(A, e);
    this.bindMode = A.bindMode;
    this.bindMatrix.copy(A.bindMatrix);
    this.bindMatrixInverse.copy(A.bindMatrixInverse);
    this.skeleton = A.skeleton;
    if (A.boundingBox !== null) {
      this.boundingBox = A.boundingBox.clone();
    }
    if (A.boundingSphere !== null) {
      this.boundingSphere = A.boundingSphere.clone();
    }
    return this;
  }
  raycast(A, e) {
    const t = this.material;
    const n = this.matrixWorld;
    if (t !== undefined) {
      if (this.boundingSphere === null) {
        this.computeBoundingSphere();
      }
      gB.copy(this.boundingSphere);
      gB.applyMatrix4(n);
      if (A.ray.intersectsSphere(gB) !== false) {
        EB.copy(n).invert();
        QB.copy(A.ray).applyMatrix4(EB);
        if (
          this.boundingBox === null ||
          QB.intersectsBox(this.boundingBox) !== false
        ) {
          this._computeIntersections(A, e, QB);
        }
      }
    }
  }
  getVertexPosition(A, e) {
    super.getVertexPosition(A, e);
    this.applyBoneTransform(A, e);
    return e;
  }
  bind(A, e) {
    this.skeleton = A;
    if (e === undefined) {
      this.updateMatrixWorld(true);
      this.skeleton.calculateInverses();
      e = this.matrixWorld;
    }
    this.bindMatrix.copy(e);
    this.bindMatrixInverse.copy(e).invert();
  }
  pose() {
    this.skeleton.pose();
  }
  normalizeSkinWeights() {
    const A = new Vector4();
    const e = this.geometry.attributes.skinWeight;
    for (let t = 0, n = e.count; t < n; t++) {
      A.fromBufferAttribute(e, t);
      const n = 1 / A.manhattanLength();
      if (n !== Infinity) {
        A.multiplyScalar(n);
      } else {
        A.set(1, 0, 0, 0);
      }
      e.setXYZW(t, A.x, A.y, A.z, A.w);
    }
  }
  updateMatrixWorld(A) {
    super.updateMatrixWorld(A);
    if (this.bindMode === "attached") {
      this.bindMatrixInverse.copy(this.matrixWorld).invert();
    } else if (this.bindMode === "detached") {
      this.bindMatrixInverse.copy(this.bindMatrix).invert();
    } else {
      console.warn(
        "THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode,
      );
    }
  }
  applyBoneTransform(A, e) {
    const t = this.skeleton;
    const n = this.geometry;
    oB.fromBufferAttribute(n.attributes.skinIndex, A);
    sB.fromBufferAttribute(n.attributes.skinWeight, A);
    rB.copy(e).applyMatrix4(this.bindMatrix);
    e.set(0, 0, 0);
    for (let A = 0; A < 4; A++) {
      const n = sB.getComponent(A);
      if (n !== 0) {
        const i = oB.getComponent(A);
        BB.multiplyMatrices(t.bones[i].matrixWorld, t.boneInverses[i]);
        e.addScaledVector(aB.copy(rB).applyMatrix4(BB), n);
      }
    }
    return e.applyMatrix4(this.bindMatrixInverse);
  }
  boneTransform(A, e) {
    console.warn(
      "THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151.",
    );
    return this.applyBoneTransform(A, e);
  }
}
export class Bone extends Object3D {
  constructor() {
    super();
    this.isBone = true;
    this.type = "Bone";
  }
}
export class DataTexture extends Texture {
  constructor(A = null, e = 1, t = 1) {
    super(
      null,
      arguments.length > 5 ? arguments[5] : undefined,
      arguments.length > 6 ? arguments[6] : undefined,
      arguments.length > 7 ? arguments[7] : undefined,
      arguments.length > 8 && arguments[8] !== undefined
        ? arguments[8]
        : NearestFilter,
      arguments.length > 9 && arguments[9] !== undefined
        ? arguments[9]
        : NearestFilter,
      arguments.length > 3 ? arguments[3] : undefined,
      arguments.length > 4 ? arguments[4] : undefined,
      arguments.length > 10 ? arguments[10] : undefined,
      arguments.length > 11 ? arguments[11] : undefined,
    );
    this.isDataTexture = true;
    this.image = {
      data: A,
      width: e,
      height: t,
    };
    this.generateMipmaps = false;
    this.flipY = false;
    this.unpackAlignment = 1;
  }
}
const wB = new Matrix4();
const CB = new Matrix4();
export class Skeleton {
  constructor(A = [], e = []) {
    this.uuid = bt();
    this.bones = A.slice(0);
    this.boneInverses = e;
    this.boneMatrices = null;
    this.boneTexture = null;
    this.boneTextureSize = 0;
    this.frame = -1;
    this.init();
  }
  init() {
    const A = this.bones;
    const e = this.boneInverses;
    this.boneMatrices = new Float32Array(A.length * 16);
    if (e.length === 0) {
      this.calculateInverses();
    } else if (A.length !== e.length) {
      console.warn(
        "THREE.Skeleton: Number of inverse bone matrices does not match amount of bones.",
      );
      this.boneInverses = [];
      for (let A = 0, e = this.bones.length; A < e; A++) {
        this.boneInverses.push(new Matrix4());
      }
    }
  }
  calculateInverses() {
    this.boneInverses.length = 0;
    for (let A = 0, e = this.bones.length; A < e; A++) {
      const e = new Matrix4();
      if (this.bones[A]) {
        e.copy(this.bones[A].matrixWorld).invert();
      }
      this.boneInverses.push(e);
    }
  }
  pose() {
    for (let A = 0, e = this.bones.length; A < e; A++) {
      const e = this.bones[A];
      if (e) {
        e.matrixWorld.copy(this.boneInverses[A]).invert();
      }
    }
    for (let A = 0, e = this.bones.length; A < e; A++) {
      const e = this.bones[A];
      if (e) {
        if (e.parent && e.parent.isBone) {
          e.matrix.copy(e.parent.matrixWorld).invert();
          e.matrix.multiply(e.matrixWorld);
        } else {
          e.matrix.copy(e.matrixWorld);
        }
        e.matrix.decompose(e.position, e.quaternion, e.scale);
      }
    }
  }
  update() {
    const A = this.bones;
    const e = this.boneInverses;
    const t = this.boneMatrices;
    const n = this.boneTexture;
    for (let n = 0, i = A.length; n < i; n++) {
      const i = A[n] ? A[n].matrixWorld : CB;
      wB.multiplyMatrices(i, e[n]);
      wB.toArray(t, n * 16);
    }
    if (n !== null) {
      n.needsUpdate = true;
    }
  }
  clone() {
    return new Skeleton(this.bones, this.boneInverses);
  }
  computeBoneTexture() {
    let A = Math.sqrt(this.bones.length * 4);
    A = jt(A);
    A = Math.max(A, 4);
    const e = new Float32Array(A * A * 4);
    e.set(this.boneMatrices);
    const t = new DataTexture(e, A, A, RGBAFormat, FloatType);
    t.needsUpdate = true;
    this.boneMatrices = e;
    this.boneTexture = t;
    this.boneTextureSize = A;
    return this;
  }
  getBoneByName(A) {
    for (let e = 0, t = this.bones.length; e < t; e++) {
      const t = this.bones[e];
      if (t.name === A) {
        return t;
      }
    }
  }
  dispose() {
    if (this.boneTexture !== null) {
      this.boneTexture.dispose();
      this.boneTexture = null;
    }
  }
  fromJSON(A, e) {
    this.uuid = A.uuid;
    for (let t = 0, n = A.bones.length; t < n; t++) {
      const n = A.bones[t];
      let i = e[n];
      if (i === undefined) {
        console.warn("THREE.Skeleton: No bone found with UUID:", n);
        i = new Bone();
      }
      this.bones.push(i);
      this.boneInverses.push(new Matrix4().fromArray(A.boneInverses[t]));
    }
    this.init();
    return this;
  }
  toJSON() {
    const A = {
      metadata: {
        version: 4.6,
        type: "Skeleton",
        generator: "Skeleton.toJSON",
      },
      bones: [],
      boneInverses: [],
    };
    A.uuid = this.uuid;
    const e = this.bones;
    const t = this.boneInverses;
    for (let n = 0, i = e.length; n < i; n++) {
      const i = e[n];
      A.bones.push(i.uuid);
      const r = t[n];
      A.boneInverses.push(r.toArray());
    }
    return A;
  }
}
export class InstancedBufferAttribute extends BufferAttribute {
  constructor(A, e, t, n = 1) {
    super(A, e, t);
    this.isInstancedBufferAttribute = true;
    this.meshPerAttribute = n;
  }
  copy(A) {
    super.copy(A);
    this.meshPerAttribute = A.meshPerAttribute;
    return this;
  }
  toJSON() {
    const A = super.toJSON();
    A.meshPerAttribute = this.meshPerAttribute;
    A.isInstancedBufferAttribute = true;
    return A;
  }
}
const dB = new Matrix4();
const pB = new Matrix4();
const mB = [];
const fB = new Box3();
const FB = new Matrix4();
const DB = new Mesh();
const YB = new Sphere();
export class InstancedMesh extends Mesh {
  constructor(A, e, t) {
    super(A, e);
    this.isInstancedMesh = true;
    this.instanceMatrix = new InstancedBufferAttribute(
      new Float32Array(t * 16),
      16,
    );
    this.instanceColor = null;
    this.count = t;
    this.boundingBox = null;
    this.boundingSphere = null;
    for (let A = 0; A < t; A++) {
      this.setMatrixAt(A, FB);
    }
  }
  computeBoundingBox() {
    const A = this.geometry;
    const e = this.count;
    if (this.boundingBox === null) {
      this.boundingBox = new Box3();
    }
    if (A.boundingBox === null) {
      A.computeBoundingBox();
    }
    this.boundingBox.makeEmpty();
    for (let t = 0; t < e; t++) {
      this.getMatrixAt(t, dB);
      fB.copy(A.boundingBox).applyMatrix4(dB);
      this.boundingBox.union(fB);
    }
  }
  computeBoundingSphere() {
    const A = this.geometry;
    const e = this.count;
    if (this.boundingSphere === null) {
      this.boundingSphere = new Sphere();
    }
    if (A.boundingSphere === null) {
      A.computeBoundingSphere();
    }
    this.boundingSphere.makeEmpty();
    for (let t = 0; t < e; t++) {
      this.getMatrixAt(t, dB);
      YB.copy(A.boundingSphere).applyMatrix4(dB);
      this.boundingSphere.union(YB);
    }
  }
  copy(A, e) {
    super.copy(A, e);
    this.instanceMatrix.copy(A.instanceMatrix);
    if (A.instanceColor !== null) {
      this.instanceColor = A.instanceColor.clone();
    }
    this.count = A.count;
    if (A.boundingBox !== null) {
      this.boundingBox = A.boundingBox.clone();
    }
    if (A.boundingSphere !== null) {
      this.boundingSphere = A.boundingSphere.clone();
    }
    return this;
  }
  getColorAt(A, e) {
    e.fromArray(this.instanceColor.array, A * 3);
  }
  getMatrixAt(A, e) {
    e.fromArray(this.instanceMatrix.array, A * 16);
  }
  raycast(A, e) {
    const t = this.matrixWorld;
    const n = this.count;
    DB.geometry = this.geometry;
    DB.material = this.material;
    if (
      DB.material !== undefined &&
      (this.boundingSphere === null && this.computeBoundingSphere(),
      YB.copy(this.boundingSphere),
      YB.applyMatrix4(t),
      A.ray.intersectsSphere(YB) !== false)
    ) {
      for (let i = 0; i < n; i++) {
        this.getMatrixAt(i, dB);
        pB.multiplyMatrices(t, dB);
        DB.matrixWorld = pB;
        DB.raycast(A, mB);
        for (let A = 0, t = mB.length; A < t; A++) {
          const t = mB[A];
          t.instanceId = i;
          t.object = this;
          e.push(t);
        }
        mB.length = 0;
      }
    }
  }
  setColorAt(A, e) {
    if (this.instanceColor === null) {
      this.instanceColor = new InstancedBufferAttribute(
        new Float32Array(this.instanceMatrix.count * 3),
        3,
      );
    }
    e.toArray(this.instanceColor.array, A * 3);
  }
  setMatrixAt(A, e) {
    e.toArray(this.instanceMatrix.array, A * 16);
  }
  updateMorphTargets() {}
  dispose() {
    this.dispatchEvent({
      type: "dispose",
    });
  }
}
export class LineBasicMaterial extends Material {
  constructor(A) {
    super();
    this.isLineBasicMaterial = true;
    this.type = "LineBasicMaterial";
    this.color = new Color(16777215);
    this.map = null;
    this.linewidth = 1;
    this.linecap = "round";
    this.linejoin = "round";
    this.fog = true;
    this.setValues(A);
  }
  copy(A) {
    super.copy(A);
    this.color.copy(A.color);
    this.map = A.map;
    this.linewidth = A.linewidth;
    this.linecap = A.linecap;
    this.linejoin = A.linejoin;
    this.fog = A.fog;
    return this;
  }
}
const UB = new Vector3();
const TB = new Vector3();
const xB = new Matrix4();
const RB = new Ray();
const GB = new Sphere();
export class Line extends Object3D {
  constructor(A = new BufferGeometry(), e = new LineBasicMaterial()) {
    super();
    this.isLine = true;
    this.type = "Line";
    this.geometry = A;
    this.material = e;
    this.updateMorphTargets();
  }
  copy(A, e) {
    super.copy(A, e);
    this.material = A.material;
    this.geometry = A.geometry;
    return this;
  }
  computeLineDistances() {
    const A = this.geometry;
    if (A.index === null) {
      const e = A.attributes.position;
      const t = [0];
      for (let A = 1, n = e.count; A < n; A++) {
        UB.fromBufferAttribute(e, A - 1);
        TB.fromBufferAttribute(e, A);
        t[A] = t[A - 1];
        t[A] += UB.distanceTo(TB);
      }
      A.setAttribute("lineDistance", new Float32BufferAttribute(t, 1));
    } else {
      console.warn(
        "THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.",
      );
    }
    return this;
  }
  raycast(A, e) {
    const t = this.geometry;
    const n = this.matrixWorld;
    const i = A.params.Line.threshold;
    const r = t.drawRange;
    if (t.boundingSphere === null) {
      t.computeBoundingSphere();
    }
    GB.copy(t.boundingSphere);
    GB.applyMatrix4(n);
    GB.radius += i;
    if (A.ray.intersectsSphere(GB) === false) {
      return;
    }
    xB.copy(n).invert();
    RB.copy(A.ray).applyMatrix4(xB);
    const o = i / ((this.scale.x + this.scale.y + this.scale.z) / 3);
    const s = o * o;
    const a = new Vector3();
    const B = new Vector3();
    const c = new Vector3();
    const g = new Vector3();
    const E = this.isLineSegments ? 2 : 1;
    const Q = t.index;
    const u = t.attributes.position;
    if (Q !== null) {
      for (
        let t = Math.max(0, r.start),
          n = Math.min(Q.count, r.start + r.count) - 1;
        t < n;
        t += E
      ) {
        const n = Q.getX(t);
        const i = Q.getX(t + 1);
        a.fromBufferAttribute(u, n);
        B.fromBufferAttribute(u, i);
        if (RB.distanceSqToSegment(a, B, g, c) > s) {
          continue;
        }
        g.applyMatrix4(this.matrixWorld);
        const r = A.ray.origin.distanceTo(g);
        if (!(r < A.near) && !(r > A.far)) {
          e.push({
            distance: r,
            point: c.clone().applyMatrix4(this.matrixWorld),
            index: t,
            face: null,
            faceIndex: null,
            object: this,
          });
        }
      }
    } else {
      for (
        let t = Math.max(0, r.start),
          n = Math.min(u.count, r.start + r.count) - 1;
        t < n;
        t += E
      ) {
        a.fromBufferAttribute(u, t);
        B.fromBufferAttribute(u, t + 1);
        if (RB.distanceSqToSegment(a, B, g, c) > s) {
          continue;
        }
        g.applyMatrix4(this.matrixWorld);
        const n = A.ray.origin.distanceTo(g);
        if (!(n < A.near) && !(n > A.far)) {
          e.push({
            distance: n,
            point: c.clone().applyMatrix4(this.matrixWorld),
            index: t,
            face: null,
            faceIndex: null,
            object: this,
          });
        }
      }
    }
  }
  updateMorphTargets() {
    const A = this.geometry.morphAttributes;
    const e = Object.keys(A);
    if (e.length > 0) {
      const t = A[e[0]];
      if (t !== undefined) {
        this.morphTargetInfluences = [];
        this.morphTargetDictionary = {};
        for (let A = 0, e = t.length; A < e; A++) {
          const e = t[A].name || String(A);
          this.morphTargetInfluences.push(0);
          this.morphTargetDictionary[e] = A;
        }
      }
    }
  }
}
const SB = new Vector3();
const HB = new Vector3();
export class LineSegments extends Line {
  constructor(A, e) {
    super(A, e);
    this.isLineSegments = true;
    this.type = "LineSegments";
  }
  computeLineDistances() {
    const A = this.geometry;
    if (A.index === null) {
      const e = A.attributes.position;
      const t = [];
      for (let A = 0, n = e.count; A < n; A += 2) {
        SB.fromBufferAttribute(e, A);
        HB.fromBufferAttribute(e, A + 1);
        t[A] = A === 0 ? 0 : t[A - 1];
        t[A + 1] = t[A] + SB.distanceTo(HB);
      }
      A.setAttribute("lineDistance", new Float32BufferAttribute(t, 1));
    } else {
      console.warn(
        "THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.",
      );
    }
    return this;
  }
}
export class LineLoop extends Line {
  constructor(A, e) {
    super(A, e);
    this.isLineLoop = true;
    this.type = "LineLoop";
  }
}
export class PointsMaterial extends Material {
  constructor(A) {
    super();
    this.isPointsMaterial = true;
    this.type = "PointsMaterial";
    this.color = new Color(16777215);
    this.map = null;
    this.alphaMap = null;
    this.size = 1;
    this.sizeAttenuation = true;
    this.fog = true;
    this.setValues(A);
  }
  copy(A) {
    super.copy(A);
    this.color.copy(A.color);
    this.map = A.map;
    this.alphaMap = A.alphaMap;
    this.size = A.size;
    this.sizeAttenuation = A.sizeAttenuation;
    this.fog = A.fog;
    return this;
  }
}
const JB = new Matrix4();
const zB = new Ray();
const LB = new Sphere();
const OB = new Vector3();
export class Points extends Object3D {
  constructor(A = new BufferGeometry(), e = new PointsMaterial()) {
    super();
    this.isPoints = true;
    this.type = "Points";
    this.geometry = A;
    this.material = e;
    this.updateMorphTargets();
  }
  copy(A, e) {
    super.copy(A, e);
    this.material = A.material;
    this.geometry = A.geometry;
    return this;
  }
  raycast(A, e) {
    const t = this.geometry;
    const n = this.matrixWorld;
    const i = A.params.Points.threshold;
    const r = t.drawRange;
    if (t.boundingSphere === null) {
      t.computeBoundingSphere();
    }
    LB.copy(t.boundingSphere);
    LB.applyMatrix4(n);
    LB.radius += i;
    if (A.ray.intersectsSphere(LB) === false) {
      return;
    }
    JB.copy(n).invert();
    zB.copy(A.ray).applyMatrix4(JB);
    const o = i / ((this.scale.x + this.scale.y + this.scale.z) / 3);
    const s = o * o;
    const a = t.index;
    const B = t.attributes.position;
    if (a !== null) {
      for (
        let t = Math.max(0, r.start), i = Math.min(a.count, r.start + r.count);
        t < i;
        t++
      ) {
        const i = a.getX(t);
        OB.fromBufferAttribute(B, i);
        VB(OB, i, s, n, A, e, this);
      }
    } else {
      for (
        let t = Math.max(0, r.start), i = Math.min(B.count, r.start + r.count);
        t < i;
        t++
      ) {
        OB.fromBufferAttribute(B, t);
        VB(OB, t, s, n, A, e, this);
      }
    }
  }
  updateMorphTargets() {
    const A = this.geometry.morphAttributes;
    const e = Object.keys(A);
    if (e.length > 0) {
      const t = A[e[0]];
      if (t !== undefined) {
        this.morphTargetInfluences = [];
        this.morphTargetDictionary = {};
        for (let A = 0, e = t.length; A < e; A++) {
          const e = t[A].name || String(A);
          this.morphTargetInfluences.push(0);
          this.morphTargetDictionary[e] = A;
        }
      }
    }
  }
}
function VB(A, e, t, n, i, r, o) {
  const s = zB.distanceSqToPoint(A);
  if (s < t) {
    const t = new Vector3();
    zB.closestPointToPoint(A, t);
    t.applyMatrix4(n);
    const a = i.ray.origin.distanceTo(t);
    if (a < i.near || a > i.far) {
      return;
    }
    r.push({
      distance: a,
      distanceToRay: Math.sqrt(s),
      point: t,
      index: e,
      face: null,
      object: o,
    });
  }
}
export class VideoTexture extends Texture {
  constructor(A, e, t, n, i, r, o, s, a) {
    super(A, e, t, n, i, r, o, s, a);
    this.isVideoTexture = true;
    this.minFilter = r !== undefined ? r : LinearFilter;
    this.magFilter = i !== undefined ? i : LinearFilter;
    this.generateMipmaps = false;
    const B = this;
    if ("requestVideoFrameCallback" in A) {
      A.requestVideoFrameCallback(function e() {
        B.needsUpdate = true;
        A.requestVideoFrameCallback(e);
      });
    }
  }
  clone() {
    return new this.constructor(this.image).copy(this);
  }
  update() {
    const A = this.image;
    if (
      "requestVideoFrameCallback" in A === false &&
      A.readyState >= A.HAVE_CURRENT_DATA
    ) {
      this.needsUpdate = true;
    }
  }
}
export class FramebufferTexture extends Texture {
  constructor(A, e) {
    super({
      width: A,
      height: e,
    });
    this.isFramebufferTexture = true;
    this.magFilter = NearestFilter;
    this.minFilter = NearestFilter;
    this.generateMipmaps = false;
    this.needsUpdate = true;
  }
}
export class CompressedTexture extends Texture {
  constructor(A, e, t, n, i, r, o, s, a, B, c, g) {
    super(null, r, o, s, a, B, n, i, c, g);
    this.isCompressedTexture = true;
    this.image = {
      width: e,
      height: t,
    };
    this.mipmaps = A;
    this.flipY = false;
    this.generateMipmaps = false;
  }
}
export class CompressedArrayTexture extends CompressedTexture {
  constructor(A, e, t, n, i, r) {
    super(A, e, t, i, r);
    this.isCompressedArrayTexture = true;
    this.image.depth = n;
    this.wrapR = ClampToEdgeWrapping;
  }
}
export class CanvasTexture extends Texture {
  constructor(A, e, t, n, i, r, o, s, a) {
    super(A, e, t, n, i, r, o, s, a);
    this.isCanvasTexture = true;
    this.needsUpdate = true;
  }
}
export class Curve {
  constructor() {
    this.type = "Curve";
    this.arcLengthDivisions = 200;
  }
  getPoint() {
    console.warn("THREE.Curve: .getPoint() not implemented.");
    return null;
  }
  getPointAt(A, e) {
    const t = this.getUtoTmapping(A);
    return this.getPoint(t, e);
  }
  getPoints(A = 5) {
    const e = [];
    for (let t = 0; t <= A; t++) {
      e.push(this.getPoint(t / A));
    }
    return e;
  }
  getSpacedPoints(A = 5) {
    const e = [];
    for (let t = 0; t <= A; t++) {
      e.push(this.getPointAt(t / A));
    }
    return e;
  }
  getLength() {
    const A = this.getLengths();
    return A[A.length - 1];
  }
  getLengths(A = this.arcLengthDivisions) {
    if (
      this.cacheArcLengths &&
      this.cacheArcLengths.length === A + 1 &&
      !this.needsUpdate
    ) {
      return this.cacheArcLengths;
    }
    this.needsUpdate = false;
    const e = [];
    let t;
    let n = this.getPoint(0);
    let i = 0;
    e.push(0);
    for (let r = 1; r <= A; r++) {
      t = this.getPoint(r / A);
      i += t.distanceTo(n);
      e.push(i);
      n = t;
    }
    this.cacheArcLengths = e;
    return e;
  }
  updateArcLengths() {
    this.needsUpdate = true;
    this.getLengths();
  }
  getUtoTmapping(A, e) {
    const t = this.getLengths();
    let n = 0;
    const i = t.length;
    let r;
    r = e || A * t[i - 1];
    let o;
    let s = 0;
    let a = i - 1;
    while (s <= a) {
      n = Math.floor(s + (a - s) / 2);
      o = t[n] - r;
      if (o < 0) {
        s = n + 1;
      } else {
        if (!(o > 0)) {
          a = n;
          break;
        }
        a = n - 1;
      }
    }
    n = a;
    if (t[n] === r) {
      return n / (i - 1);
    }
    const B = t[n];
    return (n + (r - B) / (t[n + 1] - B)) / (i - 1);
  }
  getTangent(A, e) {
    let t = A - 0.0001;
    let n = A + 0.0001;
    if (t < 0) {
      t = 0;
    }
    if (n > 1) {
      n = 1;
    }
    const i = this.getPoint(t);
    const r = this.getPoint(n);
    const o = e || (i.isVector2 ? new Vector2() : new Vector3());
    o.copy(r).sub(i).normalize();
    return o;
  }
  getTangentAt(A, e) {
    const t = this.getUtoTmapping(A);
    return this.getTangent(t, e);
  }
  computeFrenetFrames(A, e) {
    const t = new Vector3();
    const n = [];
    const i = [];
    const r = [];
    const o = new Vector3();
    const s = new Matrix4();
    for (let e = 0; e <= A; e++) {
      const t = e / A;
      n[e] = this.getTangentAt(t, new Vector3());
    }
    i[0] = new Vector3();
    r[0] = new Vector3();
    let a = Number.MAX_VALUE;
    const B = Math.abs(n[0].x);
    const c = Math.abs(n[0].y);
    const g = Math.abs(n[0].z);
    if (B <= a) {
      a = B;
      t.set(1, 0, 0);
    }
    if (c <= a) {
      a = c;
      t.set(0, 1, 0);
    }
    if (g <= a) {
      t.set(0, 0, 1);
    }
    o.crossVectors(n[0], t).normalize();
    i[0].crossVectors(n[0], o);
    r[0].crossVectors(n[0], i[0]);
    for (let e = 1; e <= A; e++) {
      i[e] = i[e - 1].clone();
      r[e] = r[e - 1].clone();
      o.crossVectors(n[e - 1], n[e]);
      if (o.length() > Number.EPSILON) {
        o.normalize();
        const A = Math.acos(St(n[e - 1].dot(n[e]), -1, 1));
        i[e].applyMatrix4(s.makeRotationAxis(o, A));
      }
      r[e].crossVectors(n[e], i[e]);
    }
    if (e === true) {
      let e = Math.acos(St(i[0].dot(i[A]), -1, 1));
      e /= A;
      if (n[0].dot(o.crossVectors(i[0], i[A])) > 0) {
        e = -e;
      }
      for (let t = 1; t <= A; t++) {
        i[t].applyMatrix4(s.makeRotationAxis(n[t], e * t));
        r[t].crossVectors(n[t], i[t]);
      }
    }
    return {
      tangents: n,
      normals: i,
      binormals: r,
    };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(A) {
    this.arcLengthDivisions = A.arcLengthDivisions;
    return this;
  }
  toJSON() {
    const A = {
      metadata: {
        version: 4.6,
        type: "Curve",
        generator: "Curve.toJSON",
      },
    };
    A.arcLengthDivisions = this.arcLengthDivisions;
    A.type = this.type;
    return A;
  }
  fromJSON(A) {
    this.arcLengthDivisions = A.arcLengthDivisions;
    return this;
  }
}
export class EllipseCurve extends Curve {
  constructor(
    A = 0,
    e = 0,
    t = 1,
    n = 1,
    i = 0,
    r = Math.PI * 2,
    o = false,
    s = 0,
  ) {
    super();
    this.isEllipseCurve = true;
    this.type = "EllipseCurve";
    this.aX = A;
    this.aY = e;
    this.xRadius = t;
    this.yRadius = n;
    this.aStartAngle = i;
    this.aEndAngle = r;
    this.aClockwise = o;
    this.aRotation = s;
  }
  getPoint(A, e) {
    const t = e || new Vector2();
    const n = Math.PI * 2;
    let i = this.aEndAngle - this.aStartAngle;
    const r = Math.abs(i) < Number.EPSILON;
    while (i < 0) {
      i += n;
    }
    while (i > n) {
      i -= n;
    }
    if (i < Number.EPSILON) {
      i = r ? 0 : n;
    }
    if (this.aClockwise === true && !r) {
      if (i === n) {
        i = -n;
      } else {
        i -= n;
      }
    }
    const o = this.aStartAngle + A * i;
    let s = this.aX + this.xRadius * Math.cos(o);
    let a = this.aY + this.yRadius * Math.sin(o);
    if (this.aRotation !== 0) {
      const A = Math.cos(this.aRotation);
      const e = Math.sin(this.aRotation);
      const t = s - this.aX;
      const n = a - this.aY;
      s = t * A - n * e + this.aX;
      a = t * e + n * A + this.aY;
    }
    return t.set(s, a);
  }
  copy(A) {
    super.copy(A);
    this.aX = A.aX;
    this.aY = A.aY;
    this.xRadius = A.xRadius;
    this.yRadius = A.yRadius;
    this.aStartAngle = A.aStartAngle;
    this.aEndAngle = A.aEndAngle;
    this.aClockwise = A.aClockwise;
    this.aRotation = A.aRotation;
    return this;
  }
  toJSON() {
    const A = super.toJSON();
    A.aX = this.aX;
    A.aY = this.aY;
    A.xRadius = this.xRadius;
    A.yRadius = this.yRadius;
    A.aStartAngle = this.aStartAngle;
    A.aEndAngle = this.aEndAngle;
    A.aClockwise = this.aClockwise;
    A.aRotation = this.aRotation;
    return A;
  }
  fromJSON(A) {
    super.fromJSON(A);
    this.aX = A.aX;
    this.aY = A.aY;
    this.xRadius = A.xRadius;
    this.yRadius = A.yRadius;
    this.aStartAngle = A.aStartAngle;
    this.aEndAngle = A.aEndAngle;
    this.aClockwise = A.aClockwise;
    this.aRotation = A.aRotation;
    return this;
  }
}
export class ArcCurve extends EllipseCurve {
  constructor(A, e, t, n, i, r) {
    super(A, e, t, t, n, i, r);
    this.isArcCurve = true;
    this.type = "ArcCurve";
  }
}
function ec() {
  let A = 0;
  let e = 0;
  let t = 0;
  let n = 0;
  function i(i, r, o, s) {
    A = i;
    e = o;
    t = i * -3 + r * 3 - o * 2 - s;
    n = i * 2 - r * 2 + o + s;
  }
  return {
    initCatmullRom: function (A, e, t, n, r) {
      i(e, t, r * (t - A), r * (n - e));
    },
    initNonuniformCatmullRom: function (A, e, t, n, r, o, s) {
      let a = (e - A) / r - (t - A) / (r + o) + (t - e) / o;
      let B = (t - e) / o - (n - e) / (o + s) + (n - t) / s;
      a *= o;
      B *= o;
      i(e, t, a, B);
    },
    calc: function (i) {
      const r = i * i;
      return A + e * i + t * r + n * (r * i);
    },
  };
}
const tc = new Vector3();
const nc = new ec();
const ic = new ec();
const rc = new ec();
export class CatmullRomCurve3 extends Curve {
  constructor(A = [], e = false, t = "centripetal", n = 0.5) {
    super();
    this.isCatmullRomCurve3 = true;
    this.type = "CatmullRomCurve3";
    this.points = A;
    this.closed = e;
    this.curveType = t;
    this.tension = n;
  }
  getPoint(A, e = new Vector3()) {
    const t = this.points;
    const n = t.length;
    const i = (n - (this.closed ? 0 : 1)) * A;
    let r;
    let o;
    let s = Math.floor(i);
    let a = i - s;
    if (this.closed) {
      s += s > 0 ? 0 : (Math.floor(Math.abs(s) / n) + 1) * n;
    } else if (a === 0 && s === n - 1) {
      s = n - 2;
      a = 1;
    }
    if (this.closed || s > 0) {
      r = t[(s - 1) % n];
    } else {
      tc.subVectors(t[0], t[1]).add(t[0]);
      r = tc;
    }
    const B = t[s % n];
    const c = t[(s + 1) % n];
    if (this.closed || s + 2 < n) {
      o = t[(s + 2) % n];
    } else {
      tc.subVectors(t[n - 1], t[n - 2]).add(t[n - 1]);
      o = tc;
    }
    if (this.curveType === "centripetal" || this.curveType === "chordal") {
      const A = this.curveType === "chordal" ? 0.5 : 0.25;
      let e = Math.pow(r.distanceToSquared(B), A);
      let t = Math.pow(B.distanceToSquared(c), A);
      let n = Math.pow(c.distanceToSquared(o), A);
      if (t < 0.0001) {
        t = 1;
      }
      if (e < 0.0001) {
        e = t;
      }
      if (n < 0.0001) {
        n = t;
      }
      nc.initNonuniformCatmullRom(r.x, B.x, c.x, o.x, e, t, n);
      ic.initNonuniformCatmullRom(r.y, B.y, c.y, o.y, e, t, n);
      rc.initNonuniformCatmullRom(r.z, B.z, c.z, o.z, e, t, n);
    } else if (this.curveType === "catmullrom") {
      nc.initCatmullRom(r.x, B.x, c.x, o.x, this.tension);
      ic.initCatmullRom(r.y, B.y, c.y, o.y, this.tension);
      rc.initCatmullRom(r.z, B.z, c.z, o.z, this.tension);
    }
    e.set(nc.calc(a), ic.calc(a), rc.calc(a));
    return e;
  }
  copy(A) {
    super.copy(A);
    this.points = [];
    for (let e = 0, t = A.points.length; e < t; e++) {
      const t = A.points[e];
      this.points.push(t.clone());
    }
    this.closed = A.closed;
    this.curveType = A.curveType;
    this.tension = A.tension;
    return this;
  }
  toJSON() {
    const A = super.toJSON();
    A.points = [];
    for (let e = 0, t = this.points.length; e < t; e++) {
      const t = this.points[e];
      A.points.push(t.toArray());
    }
    A.closed = this.closed;
    A.curveType = this.curveType;
    A.tension = this.tension;
    return A;
  }
  fromJSON(A) {
    super.fromJSON(A);
    this.points = [];
    for (let e = 0, t = A.points.length; e < t; e++) {
      const t = A.points[e];
      this.points.push(new Vector3().fromArray(t));
    }
    this.closed = A.closed;
    this.curveType = A.curveType;
    this.tension = A.tension;
    return this;
  }
}
function sc(A, e, t, n, i) {
  const r = (n - e) * 0.5;
  const o = (i - t) * 0.5;
  const s = A * A;
  return (
    (t * 2 - n * 2 + r + o) * (A * s) +
    (t * -3 + n * 3 - r * 2 - o) * s +
    r * A +
    t
  );
}
function ac(A, e, t, n) {
  return (
    (function (A, e) {
      const t = 1 - A;
      return t * t * e;
    })(A, e) +
    (function (A, e) {
      return (1 - A) * 2 * A * e;
    })(A, t) +
    (function (A, e) {
      return A * A * e;
    })(A, n)
  );
}
function Bc(A, e, t, n, i) {
  return (
    (function (A, e) {
      const t = 1 - A;
      return t * t * t * e;
    })(A, e) +
    (function (A, e) {
      const t = 1 - A;
      return t * 3 * t * A * e;
    })(A, t) +
    (function (A, e) {
      return (1 - A) * 3 * A * A * e;
    })(A, n) +
    (function (A, e) {
      return A * A * A * e;
    })(A, i)
  );
}
export class CubicBezierCurve extends Curve {
  constructor(
    A = new Vector2(),
    e = new Vector2(),
    t = new Vector2(),
    n = new Vector2(),
  ) {
    super();
    this.isCubicBezierCurve = true;
    this.type = "CubicBezierCurve";
    this.v0 = A;
    this.v1 = e;
    this.v2 = t;
    this.v3 = n;
  }
  getPoint(A, e = new Vector2()) {
    const t = this.v0;
    const n = this.v1;
    const i = this.v2;
    const r = this.v3;
    e.set(Bc(A, t.x, n.x, i.x, r.x), Bc(A, t.y, n.y, i.y, r.y));
    return e;
  }
  copy(A) {
    super.copy(A);
    this.v0.copy(A.v0);
    this.v1.copy(A.v1);
    this.v2.copy(A.v2);
    this.v3.copy(A.v3);
    return this;
  }
  toJSON() {
    const A = super.toJSON();
    A.v0 = this.v0.toArray();
    A.v1 = this.v1.toArray();
    A.v2 = this.v2.toArray();
    A.v3 = this.v3.toArray();
    return A;
  }
  fromJSON(A) {
    super.fromJSON(A);
    this.v0.fromArray(A.v0);
    this.v1.fromArray(A.v1);
    this.v2.fromArray(A.v2);
    this.v3.fromArray(A.v3);
    return this;
  }
}
export class CubicBezierCurve3 extends Curve {
  constructor(
    A = new Vector3(),
    e = new Vector3(),
    t = new Vector3(),
    n = new Vector3(),
  ) {
    super();
    this.isCubicBezierCurve3 = true;
    this.type = "CubicBezierCurve3";
    this.v0 = A;
    this.v1 = e;
    this.v2 = t;
    this.v3 = n;
  }
  getPoint(A, e = new Vector3()) {
    const t = this.v0;
    const n = this.v1;
    const i = this.v2;
    const r = this.v3;
    e.set(
      Bc(A, t.x, n.x, i.x, r.x),
      Bc(A, t.y, n.y, i.y, r.y),
      Bc(A, t.z, n.z, i.z, r.z),
    );
    return e;
  }
  copy(A) {
    super.copy(A);
    this.v0.copy(A.v0);
    this.v1.copy(A.v1);
    this.v2.copy(A.v2);
    this.v3.copy(A.v3);
    return this;
  }
  toJSON() {
    const A = super.toJSON();
    A.v0 = this.v0.toArray();
    A.v1 = this.v1.toArray();
    A.v2 = this.v2.toArray();
    A.v3 = this.v3.toArray();
    return A;
  }
  fromJSON(A) {
    super.fromJSON(A);
    this.v0.fromArray(A.v0);
    this.v1.fromArray(A.v1);
    this.v2.fromArray(A.v2);
    this.v3.fromArray(A.v3);
    return this;
  }
}
export class LineCurve extends Curve {
  constructor(A = new Vector2(), e = new Vector2()) {
    super();
    this.isLineCurve = true;
    this.type = "LineCurve";
    this.v1 = A;
    this.v2 = e;
  }
  getPoint(A, e = new Vector2()) {
    if (A === 1) {
      e.copy(this.v2);
    } else {
      e.copy(this.v2).sub(this.v1);
      e.multiplyScalar(A).add(this.v1);
    }
    return e;
  }
  getPointAt(A, e) {
    return this.getPoint(A, e);
  }
  getTangent(A) {
    return (
      arguments.length > 1 && arguments[1] !== undefined
        ? arguments[1]
        : new Vector2()
    )
      .subVectors(this.v2, this.v1)
      .normalize();
  }
  getTangentAt(A, e) {
    return this.getTangent(A, e);
  }
  copy(A) {
    super.copy(A);
    this.v1.copy(A.v1);
    this.v2.copy(A.v2);
    return this;
  }
  toJSON() {
    const A = super.toJSON();
    A.v1 = this.v1.toArray();
    A.v2 = this.v2.toArray();
    return A;
  }
  fromJSON(A) {
    super.fromJSON(A);
    this.v1.fromArray(A.v1);
    this.v2.fromArray(A.v2);
    return this;
  }
}
export class LineCurve3 extends Curve {
  constructor(A = new Vector3(), e = new Vector3()) {
    super();
    this.isLineCurve3 = true;
    this.type = "LineCurve3";
    this.v1 = A;
    this.v2 = e;
  }
  getPoint(A, e = new Vector3()) {
    if (A === 1) {
      e.copy(this.v2);
    } else {
      e.copy(this.v2).sub(this.v1);
      e.multiplyScalar(A).add(this.v1);
    }
    return e;
  }
  getPointAt(A, e) {
    return this.getPoint(A, e);
  }
  getTangent(A) {
    return (
      arguments.length > 1 && arguments[1] !== undefined
        ? arguments[1]
        : new Vector3()
    )
      .subVectors(this.v2, this.v1)
      .normalize();
  }
  getTangentAt(A, e) {
    return this.getTangent(A, e);
  }
  copy(A) {
    super.copy(A);
    this.v1.copy(A.v1);
    this.v2.copy(A.v2);
    return this;
  }
  toJSON() {
    const A = super.toJSON();
    A.v1 = this.v1.toArray();
    A.v2 = this.v2.toArray();
    return A;
  }
  fromJSON(A) {
    super.fromJSON(A);
    this.v1.fromArray(A.v1);
    this.v2.fromArray(A.v2);
    return this;
  }
}
export class QuadraticBezierCurve extends Curve {
  constructor(A = new Vector2(), e = new Vector2(), t = new Vector2()) {
    super();
    this.isQuadraticBezierCurve = true;
    this.type = "QuadraticBezierCurve";
    this.v0 = A;
    this.v1 = e;
    this.v2 = t;
  }
  getPoint(A, e = new Vector2()) {
    const t = this.v0;
    const n = this.v1;
    const i = this.v2;
    e.set(ac(A, t.x, n.x, i.x), ac(A, t.y, n.y, i.y));
    return e;
  }
  copy(A) {
    super.copy(A);
    this.v0.copy(A.v0);
    this.v1.copy(A.v1);
    this.v2.copy(A.v2);
    return this;
  }
  toJSON() {
    const A = super.toJSON();
    A.v0 = this.v0.toArray();
    A.v1 = this.v1.toArray();
    A.v2 = this.v2.toArray();
    return A;
  }
  fromJSON(A) {
    super.fromJSON(A);
    this.v0.fromArray(A.v0);
    this.v1.fromArray(A.v1);
    this.v2.fromArray(A.v2);
    return this;
  }
}
export class QuadraticBezierCurve3 extends Curve {
  constructor(A = new Vector3(), e = new Vector3(), t = new Vector3()) {
    super();
    this.isQuadraticBezierCurve3 = true;
    this.type = "QuadraticBezierCurve3";
    this.v0 = A;
    this.v1 = e;
    this.v2 = t;
  }
  getPoint(A, e = new Vector3()) {
    const t = this.v0;
    const n = this.v1;
    const i = this.v2;
    e.set(ac(A, t.x, n.x, i.x), ac(A, t.y, n.y, i.y), ac(A, t.z, n.z, i.z));
    return e;
  }
  copy(A) {
    super.copy(A);
    this.v0.copy(A.v0);
    this.v1.copy(A.v1);
    this.v2.copy(A.v2);
    return this;
  }
  toJSON() {
    const A = super.toJSON();
    A.v0 = this.v0.toArray();
    A.v1 = this.v1.toArray();
    A.v2 = this.v2.toArray();
    return A;
  }
  fromJSON(A) {
    super.fromJSON(A);
    this.v0.fromArray(A.v0);
    this.v1.fromArray(A.v1);
    this.v2.fromArray(A.v2);
    return this;
  }
}
export class SplineCurve extends Curve {
  constructor(A = []) {
    super();
    this.isSplineCurve = true;
    this.type = "SplineCurve";
    this.points = A;
  }
  getPoint(A, e = new Vector2()) {
    const t = this.points;
    const n = (t.length - 1) * A;
    const i = Math.floor(n);
    const r = n - i;
    const o = t[i === 0 ? i : i - 1];
    const s = t[i];
    const a = t[i > t.length - 2 ? t.length - 1 : i + 1];
    const B = t[i > t.length - 3 ? t.length - 1 : i + 2];
    e.set(sc(r, o.x, s.x, a.x, B.x), sc(r, o.y, s.y, a.y, B.y));
    return e;
  }
  copy(A) {
    super.copy(A);
    this.points = [];
    for (let e = 0, t = A.points.length; e < t; e++) {
      const t = A.points[e];
      this.points.push(t.clone());
    }
    return this;
  }
  toJSON() {
    const A = super.toJSON();
    A.points = [];
    for (let e = 0, t = this.points.length; e < t; e++) {
      const t = this.points[e];
      A.points.push(t.toArray());
    }
    return A;
  }
  fromJSON(A) {
    super.fromJSON(A);
    this.points = [];
    for (let e = 0, t = A.points.length; e < t; e++) {
      const t = A.points[e];
      this.points.push(new Vector2().fromArray(t));
    }
    return this;
  }
}
var wc = Object.freeze({
  __proto__: null,
  ArcCurve: ArcCurve,
  CatmullRomCurve3: CatmullRomCurve3,
  CubicBezierCurve: CubicBezierCurve,
  CubicBezierCurve3: CubicBezierCurve3,
  EllipseCurve: EllipseCurve,
  LineCurve: LineCurve,
  LineCurve3: LineCurve3,
  QuadraticBezierCurve: QuadraticBezierCurve,
  QuadraticBezierCurve3: QuadraticBezierCurve3,
  SplineCurve: SplineCurve,
});
export class CurvePath extends Curve {
  constructor() {
    super();
    this.type = "CurvePath";
    this.curves = [];
    this.autoClose = false;
  }
  add(A) {
    this.curves.push(A);
  }
  closePath() {
    const A = this.curves[0].getPoint(0);
    const e = this.curves[this.curves.length - 1].getPoint(1);
    if (!A.equals(e)) {
      this.curves.push(new LineCurve(e, A));
    }
  }
  getPoint(A, e) {
    const t = A * this.getLength();
    const n = this.getCurveLengths();
    let i = 0;
    while (i < n.length) {
      if (n[i] >= t) {
        const A = n[i] - t;
        const r = this.curves[i];
        const o = r.getLength();
        const s = o === 0 ? 0 : 1 - A / o;
        return r.getPointAt(s, e);
      }
      i++;
    }
    return null;
  }
  getLength() {
    const A = this.getCurveLengths();
    return A[A.length - 1];
  }
  updateArcLengths() {
    this.needsUpdate = true;
    this.cacheLengths = null;
    this.getCurveLengths();
  }
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length) {
      return this.cacheLengths;
    }
    const A = [];
    let e = 0;
    for (let t = 0, n = this.curves.length; t < n; t++) {
      e += this.curves[t].getLength();
      A.push(e);
    }
    this.cacheLengths = A;
    return A;
  }
  getSpacedPoints(A = 40) {
    const e = [];
    for (let t = 0; t <= A; t++) {
      e.push(this.getPoint(t / A));
    }
    if (this.autoClose) {
      e.push(e[0]);
    }
    return e;
  }
  getPoints(A = 12) {
    const e = [];
    let t;
    for (let n = 0, i = this.curves; n < i.length; n++) {
      const r = i[n];
      const o = r.isEllipseCurve
        ? A * 2
        : r.isLineCurve || r.isLineCurve3
          ? 1
          : r.isSplineCurve
            ? A * r.points.length
            : A;
      const s = r.getPoints(o);
      for (let A = 0; A < s.length; A++) {
        const n = s[A];
        if (!t || !t.equals(n)) {
          e.push(n);
          t = n;
        }
      }
    }
    if (this.autoClose && e.length > 1 && !e[e.length - 1].equals(e[0])) {
      e.push(e[0]);
    }
    return e;
  }
  copy(A) {
    super.copy(A);
    this.curves = [];
    for (let e = 0, t = A.curves.length; e < t; e++) {
      const t = A.curves[e];
      this.curves.push(t.clone());
    }
    this.autoClose = A.autoClose;
    return this;
  }
  toJSON() {
    const A = super.toJSON();
    A.autoClose = this.autoClose;
    A.curves = [];
    for (let e = 0, t = this.curves.length; e < t; e++) {
      const t = this.curves[e];
      A.curves.push(t.toJSON());
    }
    return A;
  }
  fromJSON(A) {
    super.fromJSON(A);
    this.autoClose = A.autoClose;
    this.curves = [];
    for (let e = 0, t = A.curves.length; e < t; e++) {
      const t = A.curves[e];
      this.curves.push(new wc[t.type]().fromJSON(t));
    }
    return this;
  }
}
export class Path extends CurvePath {
  constructor(A) {
    super();
    this.type = "Path";
    this.currentPoint = new Vector2();
    if (A) {
      this.setFromPoints(A);
    }
  }
  setFromPoints(A) {
    this.moveTo(A[0].x, A[0].y);
    for (let e = 1, t = A.length; e < t; e++) {
      this.lineTo(A[e].x, A[e].y);
    }
    return this;
  }
  moveTo(A, e) {
    this.currentPoint.set(A, e);
    return this;
  }
  lineTo(A, e) {
    const t = new LineCurve(this.currentPoint.clone(), new Vector2(A, e));
    this.curves.push(t);
    this.currentPoint.set(A, e);
    return this;
  }
  quadraticCurveTo(A, e, t, n) {
    const i = new QuadraticBezierCurve(
      this.currentPoint.clone(),
      new Vector2(A, e),
      new Vector2(t, n),
    );
    this.curves.push(i);
    this.currentPoint.set(t, n);
    return this;
  }
  bezierCurveTo(A, e, t, n, i, r) {
    const o = new CubicBezierCurve(
      this.currentPoint.clone(),
      new Vector2(A, e),
      new Vector2(t, n),
      new Vector2(i, r),
    );
    this.curves.push(o);
    this.currentPoint.set(i, r);
    return this;
  }
  splineThru(A) {
    const e = [this.currentPoint.clone()].concat(A);
    const t = new SplineCurve(e);
    this.curves.push(t);
    this.currentPoint.copy(A[A.length - 1]);
    return this;
  }
  arc(A, e, t, n, i, r) {
    const o = this.currentPoint.x;
    const s = this.currentPoint.y;
    this.absarc(A + o, e + s, t, n, i, r);
    return this;
  }
  absarc(A, e, t, n, i, r) {
    this.absellipse(A, e, t, t, n, i, r);
    return this;
  }
  ellipse(A, e, t, n, i, r, o, s) {
    const a = this.currentPoint.x;
    const B = this.currentPoint.y;
    this.absellipse(A + a, e + B, t, n, i, r, o, s);
    return this;
  }
  absellipse(A, e, t, n, i, r, o, s) {
    const a = new EllipseCurve(A, e, t, n, i, r, o, s);
    if (this.curves.length > 0) {
      const A = a.getPoint(0);
      if (!A.equals(this.currentPoint)) {
        this.lineTo(A.x, A.y);
      }
    }
    this.curves.push(a);
    const B = a.getPoint(1);
    this.currentPoint.copy(B);
    return this;
  }
  copy(A) {
    super.copy(A);
    this.currentPoint.copy(A.currentPoint);
    return this;
  }
  toJSON() {
    const A = super.toJSON();
    A.currentPoint = this.currentPoint.toArray();
    return A;
  }
  fromJSON(A) {
    super.fromJSON(A);
    this.currentPoint.fromArray(A.currentPoint);
    return this;
  }
}
export class LatheGeometry extends BufferGeometry {
  constructor(
    A = [new Vector2(0, -0.5), new Vector2(0.5, 0), new Vector2(0, 0.5)],
    e = 12,
    t = 0,
    n = Math.PI * 2,
  ) {
    super();
    this.type = "LatheGeometry";
    this.parameters = {
      points: A,
      segments: e,
      phiStart: t,
      phiLength: n,
    };
    e = Math.floor(e);
    n = St(n, 0, Math.PI * 2);
    const i = [];
    const r = [];
    const o = [];
    const s = [];
    const a = [];
    const B = 1 / e;
    const c = new Vector3();
    const g = new Vector2();
    const E = new Vector3();
    const Q = new Vector3();
    const u = new Vector3();
    let l = 0;
    let h = 0;
    for (let e = 0; e <= A.length - 1; e++) {
      switch (e) {
        case 0:
          l = A[e + 1].x - A[e].x;
          h = A[e + 1].y - A[e].y;
          E.x = h * 1;
          E.y = -l;
          E.z = h * 0;
          u.copy(E);
          E.normalize();
          s.push(E.x, E.y, E.z);
          break;
        case A.length - 1:
          s.push(u.x, u.y, u.z);
          break;
        default:
          l = A[e + 1].x - A[e].x;
          h = A[e + 1].y - A[e].y;
          E.x = h * 1;
          E.y = -l;
          E.z = h * 0;
          Q.copy(E);
          E.x += u.x;
          E.y += u.y;
          E.z += u.z;
          E.normalize();
          s.push(E.x, E.y, E.z);
          u.copy(Q);
      }
    }
    for (let i = 0; i <= e; i++) {
      const E = t + i * B * n;
      const Q = Math.sin(E);
      const u = Math.cos(E);
      for (let t = 0; t <= A.length - 1; t++) {
        c.x = A[t].x * Q;
        c.y = A[t].y;
        c.z = A[t].x * u;
        r.push(c.x, c.y, c.z);
        g.x = i / e;
        g.y = t / (A.length - 1);
        o.push(g.x, g.y);
        const n = s[t * 3 + 0] * Q;
        const B = s[t * 3 + 1];
        const E = s[t * 3 + 0] * u;
        a.push(n, B, E);
      }
    }
    for (let t = 0; t < e; t++) {
      for (let e = 0; e < A.length - 1; e++) {
        const n = e + t * A.length;
        const r = n;
        const o = n + A.length;
        const s = n + A.length + 1;
        const a = n + 1;
        i.push(r, o, a);
        i.push(s, a, o);
      }
    }
    this.setIndex(i);
    this.setAttribute("position", new Float32BufferAttribute(r, 3));
    this.setAttribute("uv", new Float32BufferAttribute(o, 2));
    this.setAttribute("normal", new Float32BufferAttribute(a, 3));
  }
  copy(A) {
    super.copy(A);
    this.parameters = Object.assign({}, A.parameters);
    return this;
  }
  static fromJSON(A) {
    return new LatheGeometry(A.points, A.segments, A.phiStart, A.phiLength);
  }
}
export class CapsuleGeometry extends LatheGeometry {
  constructor(A = 1, e = 1, t = 4, n = 8) {
    const i = new Path();
    i.absarc(0, -e / 2, A, Math.PI * 1.5, 0);
    i.absarc(0, e / 2, A, 0, Math.PI * 0.5);
    super(i.getPoints(t), n);
    this.type = "CapsuleGeometry";
    this.parameters = {
      radius: A,
      height: e,
      capSegments: t,
      radialSegments: n,
    };
  }
  static fromJSON(A) {
    return new CapsuleGeometry(
      A.radius,
      A.length,
      A.capSegments,
      A.radialSegments,
    );
  }
}
export class CircleGeometry extends BufferGeometry {
  constructor(A = 1, e = 32, t = 0, n = Math.PI * 2) {
    super();
    this.type = "CircleGeometry";
    this.parameters = {
      radius: A,
      segments: e,
      thetaStart: t,
      thetaLength: n,
    };
    e = Math.max(3, e);
    const i = [];
    const r = [];
    const o = [];
    const s = [];
    const a = new Vector3();
    const B = new Vector2();
    r.push(0, 0, 0);
    o.push(0, 0, 1);
    s.push(0.5, 0.5);
    for (let i = 0, c = 3; i <= e; i++, c += 3) {
      const g = t + (i / e) * n;
      a.x = A * Math.cos(g);
      a.y = A * Math.sin(g);
      r.push(a.x, a.y, a.z);
      o.push(0, 0, 1);
      B.x = (r[c] / A + 1) / 2;
      B.y = (r[c + 1] / A + 1) / 2;
      s.push(B.x, B.y);
    }
    for (let A = 1; A <= e; A++) {
      i.push(A, A + 1, 0);
    }
    this.setIndex(i);
    this.setAttribute("position", new Float32BufferAttribute(r, 3));
    this.setAttribute("normal", new Float32BufferAttribute(o, 3));
    this.setAttribute("uv", new Float32BufferAttribute(s, 2));
  }
  copy(A) {
    super.copy(A);
    this.parameters = Object.assign({}, A.parameters);
    return this;
  }
  static fromJSON(A) {
    return new CircleGeometry(
      A.radius,
      A.segments,
      A.thetaStart,
      A.thetaLength,
    );
  }
}
export class CylinderGeometry extends BufferGeometry {
  constructor(
    A = 1,
    e = 1,
    t = 1,
    n = 32,
    i = 1,
    r = false,
    o = 0,
    s = Math.PI * 2,
  ) {
    super();
    this.type = "CylinderGeometry";
    this.parameters = {
      radiusTop: A,
      radiusBottom: e,
      height: t,
      radialSegments: n,
      heightSegments: i,
      openEnded: r,
      thetaStart: o,
      thetaLength: s,
    };
    const a = this;
    n = Math.floor(n);
    i = Math.floor(i);
    const B = [];
    const c = [];
    const g = [];
    const E = [];
    let Q = 0;
    const u = [];
    const l = t / 2;
    let h = 0;
    function w(t) {
      const i = Q;
      const r = new Vector2();
      const u = new Vector3();
      let w = 0;
      const C = t === true ? A : e;
      const I = t === true ? 1 : -1;
      for (let A = 1; A <= n; A++) {
        c.push(0, l * I, 0);
        g.push(0, I, 0);
        E.push(0.5, 0.5);
        Q++;
      }
      const M = Q;
      for (let A = 0; A <= n; A++) {
        const e = (A / n) * s + o;
        const t = Math.cos(e);
        const i = Math.sin(e);
        u.x = C * i;
        u.y = l * I;
        u.z = C * t;
        c.push(u.x, u.y, u.z);
        g.push(0, I, 0);
        r.x = t * 0.5 + 0.5;
        r.y = i * 0.5 * I + 0.5;
        E.push(r.x, r.y);
        Q++;
      }
      for (let A = 0; A < n; A++) {
        const e = i + A;
        const n = M + A;
        if (t === true) {
          B.push(n, n + 1, e);
        } else {
          B.push(n + 1, n, e);
        }
        w += 3;
      }
      a.addGroup(h, w, t === true ? 1 : 2);
      h += w;
    }
    (function () {
      const r = new Vector3();
      const w = new Vector3();
      let C = 0;
      const I = (e - A) / t;
      for (let a = 0; a <= i; a++) {
        const B = [];
        const h = a / i;
        const C = h * (e - A) + A;
        for (let A = 0; A <= n; A++) {
          const e = A / n;
          const i = e * s + o;
          const a = Math.sin(i);
          const u = Math.cos(i);
          w.x = C * a;
          w.y = -h * t + l;
          w.z = C * u;
          c.push(w.x, w.y, w.z);
          r.set(a, I, u).normalize();
          g.push(r.x, r.y, r.z);
          E.push(e, 1 - h);
          B.push(Q++);
        }
        u.push(B);
      }
      for (let A = 0; A < n; A++) {
        for (let e = 0; e < i; e++) {
          const t = u[e][A];
          const n = u[e + 1][A];
          const i = u[e + 1][A + 1];
          const r = u[e][A + 1];
          B.push(t, n, r);
          B.push(n, i, r);
          C += 6;
        }
      }
      a.addGroup(h, C, 0);
      h += C;
    })();
    if (r === false) {
      if (A > 0) {
        w(true);
      }
      if (e > 0) {
        w(false);
      }
    }
    this.setIndex(B);
    this.setAttribute("position", new Float32BufferAttribute(c, 3));
    this.setAttribute("normal", new Float32BufferAttribute(g, 3));
    this.setAttribute("uv", new Float32BufferAttribute(E, 2));
  }
  copy(A) {
    super.copy(A);
    this.parameters = Object.assign({}, A.parameters);
    return this;
  }
  static fromJSON(A) {
    return new CylinderGeometry(
      A.radiusTop,
      A.radiusBottom,
      A.height,
      A.radialSegments,
      A.heightSegments,
      A.openEnded,
      A.thetaStart,
      A.thetaLength,
    );
  }
}
export class ConeGeometry extends CylinderGeometry {
  constructor(A = 1, e = 1, t = 32, n = 1, i = false, r = 0, o = Math.PI * 2) {
    super(0, A, e, t, n, i, r, o);
    this.type = "ConeGeometry";
    this.parameters = {
      radius: A,
      height: e,
      radialSegments: t,
      heightSegments: n,
      openEnded: i,
      thetaStart: r,
      thetaLength: o,
    };
  }
  static fromJSON(A) {
    return new ConeGeometry(
      A.radius,
      A.height,
      A.radialSegments,
      A.heightSegments,
      A.openEnded,
      A.thetaStart,
      A.thetaLength,
    );
  }
}
export class PolyhedronGeometry extends BufferGeometry {
  constructor(A = [], e = [], t = 1, n = 0) {
    super();
    this.type = "PolyhedronGeometry";
    this.parameters = {
      vertices: A,
      indices: e,
      radius: t,
      detail: n,
    };
    const i = [];
    const r = [];
    function o(A, e, t, n) {
      const i = n + 1;
      const r = [];
      for (let n = 0; n <= i; n++) {
        r[n] = [];
        const o = A.clone().lerp(t, n / i);
        const s = e.clone().lerp(t, n / i);
        const a = i - n;
        for (let A = 0; A <= a; A++) {
          r[n][A] = A === 0 && n === i ? o : o.clone().lerp(s, A / a);
        }
      }
      for (let A = 0; A < i; A++) {
        for (let e = 0; e < (i - A) * 2 - 1; e++) {
          const t = Math.floor(e / 2);
          if (e % 2 == 0) {
            s(r[A][t + 1]);
            s(r[A + 1][t]);
            s(r[A][t]);
          } else {
            s(r[A][t + 1]);
            s(r[A + 1][t + 1]);
            s(r[A + 1][t]);
          }
        }
      }
    }
    function s(A) {
      i.push(A.x, A.y, A.z);
    }
    function a(e, t) {
      const n = e * 3;
      t.x = A[n + 0];
      t.y = A[n + 1];
      t.z = A[n + 2];
    }
    function B(A, e, t, n) {
      if (n < 0 && A.x === 1) {
        r[e] = A.x - 1;
      }
      if (t.x === 0 && t.z === 0) {
        r[e] = n / 2 / Math.PI + 0.5;
      }
    }
    function c(A) {
      return Math.atan2(A.z, -A.x);
    }
    (function (A) {
      const t = new Vector3();
      const n = new Vector3();
      const i = new Vector3();
      for (let r = 0; r < e.length; r += 3) {
        a(e[r + 0], t);
        a(e[r + 1], n);
        a(e[r + 2], i);
        o(t, n, i, A);
      }
    })(n);
    (function (A) {
      const e = new Vector3();
      for (let t = 0; t < i.length; t += 3) {
        e.x = i[t + 0];
        e.y = i[t + 1];
        e.z = i[t + 2];
        e.normalize().multiplyScalar(A);
        i[t + 0] = e.x;
        i[t + 1] = e.y;
        i[t + 2] = e.z;
      }
    })(t);
    (function () {
      const A = new Vector3();
      for (let t = 0; t < i.length; t += 3) {
        A.x = i[t + 0];
        A.y = i[t + 1];
        A.z = i[t + 2];
        const n = c(A) / 2 / Math.PI + 0.5;
        e = A;
        const o =
          Math.atan2(-e.y, Math.sqrt(e.x * e.x + e.z * e.z)) / Math.PI + 0.5;
        r.push(n, 1 - o);
      }
      var e;
      (function () {
        const A = new Vector3();
        const e = new Vector3();
        const t = new Vector3();
        const n = new Vector3();
        const o = new Vector2();
        const s = new Vector2();
        const a = new Vector2();
        for (let g = 0, E = 0; g < i.length; g += 9, E += 6) {
          A.set(i[g + 0], i[g + 1], i[g + 2]);
          e.set(i[g + 3], i[g + 4], i[g + 5]);
          t.set(i[g + 6], i[g + 7], i[g + 8]);
          o.set(r[E + 0], r[E + 1]);
          s.set(r[E + 2], r[E + 3]);
          a.set(r[E + 4], r[E + 5]);
          n.copy(A).add(e).add(t).divideScalar(3);
          const Q = c(n);
          B(o, E + 0, A, Q);
          B(s, E + 2, e, Q);
          B(a, E + 4, t, Q);
        }
      })();
      (function () {
        for (let A = 0; A < r.length; A += 6) {
          const e = r[A + 0];
          const t = r[A + 2];
          const n = r[A + 4];
          const i = Math.max(e, t, n);
          const o = Math.min(e, t, n);
          if (i > 0.9 && o < 0.1) {
            if (e < 0.2) {
              r[A + 0] += 1;
            }
            if (t < 0.2) {
              r[A + 2] += 1;
            }
            if (n < 0.2) {
              r[A + 4] += 1;
            }
          }
        }
      })();
    })();
    this.setAttribute("position", new Float32BufferAttribute(i, 3));
    this.setAttribute("normal", new Float32BufferAttribute(i.slice(), 3));
    this.setAttribute("uv", new Float32BufferAttribute(r, 2));
    if (n === 0) {
      this.computeVertexNormals();
    } else {
      this.normalizeNormals();
    }
  }
  copy(A) {
    super.copy(A);
    this.parameters = Object.assign({}, A.parameters);
    return this;
  }
  static fromJSON(A) {
    return new PolyhedronGeometry(A.vertices, A.indices, A.radius, A.details);
  }
}
export class DodecahedronGeometry extends PolyhedronGeometry {
  constructor(A = 1, e = 0) {
    const t = (1 + Math.sqrt(5)) / 2;
    const n = 1 / t;
    super(
      [
        -1,
        -1,
        -1,
        -1,
        -1,
        1,
        -1,
        1,
        -1,
        -1,
        1,
        1,
        1,
        -1,
        -1,
        1,
        -1,
        1,
        1,
        1,
        -1,
        1,
        1,
        1,
        0,
        -n,
        -t,
        0,
        -n,
        t,
        0,
        n,
        -t,
        0,
        n,
        t,
        -n,
        -t,
        0,
        -n,
        t,
        0,
        n,
        -t,
        0,
        n,
        t,
        0,
        -t,
        0,
        -n,
        t,
        0,
        -n,
        -t,
        0,
        n,
        t,
        0,
        n,
      ],
      [
        3, 11, 7, 3, 7, 15, 3, 15, 13, 7, 19, 17, 7, 17, 6, 7, 6, 15, 17, 4, 8,
        17, 8, 10, 17, 10, 6, 8, 0, 16, 8, 16, 2, 8, 2, 10, 0, 12, 1, 0, 1, 18,
        0, 18, 16, 6, 10, 2, 6, 2, 13, 6, 13, 15, 2, 16, 18, 2, 18, 3, 2, 3, 13,
        18, 1, 9, 18, 9, 11, 18, 11, 3, 4, 14, 12, 4, 12, 0, 4, 0, 8, 11, 9, 5,
        11, 5, 19, 11, 19, 7, 19, 5, 14, 19, 14, 4, 19, 4, 17, 1, 12, 14, 1, 14,
        5, 1, 5, 9,
      ],
      A,
      e,
    );
    this.type = "DodecahedronGeometry";
    this.parameters = {
      radius: A,
      detail: e,
    };
  }
  static fromJSON(A) {
    return new DodecahedronGeometry(A.radius, A.detail);
  }
}
const Yc = new Vector3();
const Nc = new Vector3();
const yc = new Vector3();
const Uc = new Triangle();
export class EdgesGeometry extends BufferGeometry {
  constructor(A = null, e = 1) {
    super();
    this.type = "EdgesGeometry";
    this.parameters = {
      geometry: A,
      thresholdAngle: e,
    };
    if (A !== null) {
      const t = 4;
      const n = Math.pow(10, t);
      const i = Math.cos(Rt * e);
      const r = A.getIndex();
      const o = A.getAttribute("position");
      const s = r ? r.count : o.count;
      const a = [0, 0, 0];
      const B = ["a", "b", "c"];
      const c = new Array(3);
      const g = {};
      const E = [];
      for (let A = 0; A < s; A += 3) {
        if (r) {
          a[0] = r.getX(A);
          a[1] = r.getX(A + 1);
          a[2] = r.getX(A + 2);
        } else {
          a[0] = A;
          a[1] = A + 1;
          a[2] = A + 2;
        }
        const e = Uc.a;
        const t = Uc.b;
        const s = Uc.c;
        e.fromBufferAttribute(o, a[0]);
        t.fromBufferAttribute(o, a[1]);
        s.fromBufferAttribute(o, a[2]);
        Uc.getNormal(yc);
        c[0] = `${Math.round(e.x * n)},${Math.round(e.y * n)},${Math.round(e.z * n)}`;
        c[1] = `${Math.round(t.x * n)},${Math.round(t.y * n)},${Math.round(t.z * n)}`;
        c[2] = `${Math.round(s.x * n)},${Math.round(s.y * n)},${Math.round(s.z * n)}`;
        if (c[0] !== c[1] && c[1] !== c[2] && c[2] !== c[0]) {
          for (let A = 0; A < 3; A++) {
            const e = (A + 1) % 3;
            const t = c[A];
            const n = c[e];
            const r = Uc[B[A]];
            const o = Uc[B[e]];
            const s = `${t}_${n}`;
            const Q = `${n}_${t}`;
            if (Q in g && g[Q]) {
              if (yc.dot(g[Q].normal) <= i) {
                E.push(r.x, r.y, r.z);
                E.push(o.x, o.y, o.z);
              }
              g[Q] = null;
            } else if (!(s in g)) {
              g[s] = {
                index0: a[A],
                index1: a[e],
                normal: yc.clone(),
              };
            }
          }
        }
      }
      for (const A in g) {
        if (g[A]) {
          const e = g[A];
          const t = e.index0;
          const n = e.index1;
          Yc.fromBufferAttribute(o, t);
          Nc.fromBufferAttribute(o, n);
          E.push(Yc.x, Yc.y, Yc.z);
          E.push(Nc.x, Nc.y, Nc.z);
        }
      }
      this.setAttribute("position", new Float32BufferAttribute(E, 3));
    }
  }
  copy(A) {
    super.copy(A);
    this.parameters = Object.assign({}, A.parameters);
    return this;
  }
}
export class Shape extends Path {
  constructor(A) {
    super(A);
    this.uuid = bt();
    this.type = "Shape";
    this.holes = [];
  }
  getPointsHoles(A) {
    const e = [];
    for (let t = 0, n = this.holes.length; t < n; t++) {
      e[t] = this.holes[t].getPoints(A);
    }
    return e;
  }
  extractPoints(A) {
    return {
      shape: this.getPoints(A),
      holes: this.getPointsHoles(A),
    };
  }
  copy(A) {
    super.copy(A);
    this.holes = [];
    for (let e = 0, t = A.holes.length; e < t; e++) {
      const t = A.holes[e];
      this.holes.push(t.clone());
    }
    return this;
  }
  toJSON() {
    const A = super.toJSON();
    A.uuid = this.uuid;
    A.holes = [];
    for (let e = 0, t = this.holes.length; e < t; e++) {
      const t = this.holes[e];
      A.holes.push(t.toJSON());
    }
    return A;
  }
  fromJSON(A) {
    super.fromJSON(A);
    this.uuid = A.uuid;
    this.holes = [];
    for (let e = 0, t = A.holes.length; e < t; e++) {
      const t = A.holes[e];
      this.holes.push(new Path().fromJSON(t));
    }
    return this;
  }
}
const Rc = function (A, e, t = 2) {
  const n = e && e.length;
  const i = n ? e[0] * t : A.length;
  let r = Gc(A, 0, i, t, true);
  const o = [];
  if (!r || r.next === r.prev) {
    return o;
  }
  let s;
  let a;
  let B;
  let c;
  let g;
  let E;
  let Q;
  if (n) {
    r = Jc(A, e, r, t);
  }
  if (A.length > t * 80) {
    s = B = A[0];
    a = c = A[1];
    for (let e = t; e < i; e += t) {
      g = A[e];
      E = A[e + 1];
      if (g < s) {
        s = g;
      }
      if (E < a) {
        a = E;
      }
      if (g > B) {
        B = g;
      }
      if (E > c) {
        c = E;
      }
    }
    Q = Math.max(B - s, c - a);
    Q = Q !== 0 ? 32767 / Q : 0;
  }
  Sc(r, o, t, s, a, Q, 0);
  return o;
};
function Gc(A, e, t, n, i) {
  let r;
  let o;
  if (
    i ===
    (function (A, e, t, n) {
      let i = 0;
      for (let r = e, o = t - n; r < t; r += n) {
        i += (A[o] - A[r]) * (A[r + 1] + A[o + 1]);
        o = r;
      }
      return i;
    })(A, e, t, n) >
      0
  ) {
    for (r = e; r < t; r += n) {
      o = tg(r, A[r], A[r + 1], o);
    }
  } else {
    for (r = t - n; r >= e; r -= n) {
      o = tg(r, A[r], A[r + 1], o);
    }
  }
  if (o && _c(o, o.next)) {
    ng(o);
    o = o.next;
  }
  return o;
}
function bc(A, e) {
  if (!A) {
    return A;
  }
  e ||= A;
  let t;
  let n = A;
  do {
    t = false;
    if (n.steiner || (!_c(n, n.next) && Xc(n.prev, n, n.next) !== 0)) {
      n = n.next;
    } else {
      ng(n);
      n = e = n.prev;
      if (n === n.next) {
        break;
      }
      t = true;
    }
  } while (t || n !== e);
  return e;
}
function Sc(A, e, t, n, i, r, o) {
  if (!A) {
    return;
  }
  if (!o && r) {
    (function (A, e, t, n) {
      let i = A;
      do {
        if (i.z === 0) {
          i.z = Pc(i.x, i.y, e, t, n);
        }
        i.prevZ = i.prev;
        i.nextZ = i.next;
        i = i.next;
      } while (i !== A);
      i.prevZ.nextZ = null;
      i.prevZ = null;
      (function (A) {
        let e;
        let t;
        let n;
        let i;
        let r;
        let o;
        let s;
        let a;
        let B = 1;
        do {
          t = A;
          A = null;
          r = null;
          o = 0;
          while (t) {
            o++;
            n = t;
            s = 0;
            e = 0;
            for (; e < B && (s++, (n = n.nextZ), n); e++);
            for (a = B; s > 0 || (a > 0 && n);) {
              if (s !== 0 && (a === 0 || !n || t.z <= n.z)) {
                i = t;
                t = t.nextZ;
                s--;
              } else {
                i = n;
                n = n.nextZ;
                a--;
              }
              if (r) {
                r.nextZ = i;
              } else {
                A = i;
              }
              i.prevZ = r;
              r = i;
            }
            t = n;
          }
          r.nextZ = null;
          B *= 2;
        } while (o > 1);
      })(i);
    })(A, n, i, r);
  }
  let s;
  let a;
  let B = A;
  while (A.prev !== A.next) {
    s = A.prev;
    a = A.next;
    if (r ? vc(A, n, i, r) : Hc(A)) {
      e.push((s.i / t) | 0);
      e.push((A.i / t) | 0);
      e.push((a.i / t) | 0);
      ng(A);
      A = a.next;
      B = a.next;
    } else if ((A = a) === B) {
      if (o) {
        if (o === 1) {
          Sc((A = kc(bc(A), e, t)), e, t, n, i, r, 2);
        } else if (o === 2) {
          jc(A, e, t, n, i, r);
        }
      } else {
        Sc(bc(A), e, t, n, i, r, 1);
      }
      break;
    }
  }
}
function Hc(A) {
  const e = A.prev;
  const t = A;
  const n = A.next;
  if (Xc(e, t, n) >= 0) {
    return false;
  }
  const i = e.x;
  const r = t.x;
  const o = n.x;
  const s = e.y;
  const a = t.y;
  const B = n.y;
  const c = i < r ? (i < o ? i : o) : r < o ? r : o;
  const g = s < a ? (s < B ? s : B) : a < B ? a : B;
  const E = i > r ? (i > o ? i : o) : r > o ? r : o;
  const Q = s > a ? (s > B ? s : B) : a > B ? a : B;
  let u = n.next;
  while (u !== e) {
    if (
      u.x >= c &&
      u.x <= E &&
      u.y >= g &&
      u.y <= Q &&
      Wc(i, s, r, a, o, B, u.x, u.y) &&
      Xc(u.prev, u, u.next) >= 0
    ) {
      return false;
    }
    u = u.next;
  }
  return true;
}
function vc(A, e, t, n) {
  const i = A.prev;
  const r = A;
  const o = A.next;
  if (Xc(i, r, o) >= 0) {
    return false;
  }
  const s = i.x;
  const a = r.x;
  const B = o.x;
  const c = i.y;
  const g = r.y;
  const E = o.y;
  const Q = s < a ? (s < B ? s : B) : a < B ? a : B;
  const u = c < g ? (c < E ? c : E) : g < E ? g : E;
  const l = s > a ? (s > B ? s : B) : a > B ? a : B;
  const h = c > g ? (c > E ? c : E) : g > E ? g : E;
  const w = Pc(Q, u, e, t, n);
  const C = Pc(l, h, e, t, n);
  let I = A.prevZ;
  let M = A.nextZ;
  while (I && I.z >= w && M && M.z <= C) {
    if (
      I.x >= Q &&
      I.x <= l &&
      I.y >= u &&
      I.y <= h &&
      I !== i &&
      I !== o &&
      Wc(s, c, a, g, B, E, I.x, I.y) &&
      Xc(I.prev, I, I.next) >= 0
    ) {
      return false;
    }
    I = I.prevZ;
    if (
      M.x >= Q &&
      M.x <= l &&
      M.y >= u &&
      M.y <= h &&
      M !== i &&
      M !== o &&
      Wc(s, c, a, g, B, E, M.x, M.y) &&
      Xc(M.prev, M, M.next) >= 0
    ) {
      return false;
    }
    M = M.nextZ;
  }
  while (I && I.z >= w) {
    if (
      I.x >= Q &&
      I.x <= l &&
      I.y >= u &&
      I.y <= h &&
      I !== i &&
      I !== o &&
      Wc(s, c, a, g, B, E, I.x, I.y) &&
      Xc(I.prev, I, I.next) >= 0
    ) {
      return false;
    }
    I = I.prevZ;
  }
  while (M && M.z <= C) {
    if (
      M.x >= Q &&
      M.x <= l &&
      M.y >= u &&
      M.y <= h &&
      M !== i &&
      M !== o &&
      Wc(s, c, a, g, B, E, M.x, M.y) &&
      Xc(M.prev, M, M.next) >= 0
    ) {
      return false;
    }
    M = M.nextZ;
  }
  return true;
}
function kc(A, e, t) {
  let n = A;
  do {
    const i = n.prev;
    const r = n.next.next;
    if (!_c(i, r) && Zc(i, n, n.next, r) && Ag(i, r) && Ag(r, i)) {
      e.push((i.i / t) | 0);
      e.push((n.i / t) | 0);
      e.push((r.i / t) | 0);
      ng(n);
      ng(n.next);
      n = A = r;
    }
    n = n.next;
  } while (n !== A);
  return bc(n);
}
function jc(A, e, t, n, i, r) {
  let o = A;
  do {
    let A = o.next.next;
    while (A !== o.prev) {
      if (o.i !== A.i && Kc(o, A)) {
        let s = eg(o, A);
        o = bc(o, o.next);
        s = bc(s, s.next);
        Sc(o, e, t, n, i, r, 0);
        Sc(s, e, t, n, i, r, 0);
        return;
      }
      A = A.next;
    }
    o = o.next;
  } while (o !== A);
}
function Jc(A, e, t, n) {
  const i = [];
  let r;
  let o;
  let s;
  let a;
  let B;
  r = 0;
  o = e.length;
  for (; r < o; r++) {
    s = e[r] * n;
    a = r < o - 1 ? e[r + 1] * n : A.length;
    B = Gc(A, s, a, n, false);
    if (B === B.next) {
      B.steiner = true;
    }
    i.push(Vc(B));
  }
  i.sort(zc);
  r = 0;
  for (; r < i.length; r++) {
    t = Lc(i[r], t);
  }
  return t;
}
function zc(A, e) {
  return A.x - e.x;
}
function Lc(A, e) {
  const t = (function (A, e) {
    let t;
    let n = e;
    let i = -Infinity;
    const r = A.x;
    const o = A.y;
    do {
      if (o <= n.y && o >= n.next.y && n.next.y !== n.y) {
        const A = n.x + ((o - n.y) * (n.next.x - n.x)) / (n.next.y - n.y);
        if (
          A <= r &&
          A > i &&
          ((i = A), (t = n.x < n.next.x ? n : n.next), A === r)
        ) {
          return t;
        }
      }
      n = n.next;
    } while (n !== e);
    if (!t) {
      return null;
    }
    const s = t;
    const a = t.x;
    const B = t.y;
    let c;
    let g = Infinity;
    n = t;
    do {
      if (
        r >= n.x &&
        n.x >= a &&
        r !== n.x &&
        Wc(o < B ? r : i, o, a, B, o < B ? i : r, o, n.x, n.y)
      ) {
        c = Math.abs(o - n.y) / (r - n.x);
        if (
          Ag(n, A) &&
          (c < g || (c === g && (n.x > t.x || (n.x === t.x && Oc(t, n)))))
        ) {
          t = n;
          g = c;
        }
      }
      n = n.next;
    } while (n !== s);
    return t;
  })(A, e);
  if (!t) {
    return e;
  }
  const n = eg(t, A);
  bc(n, n.next);
  return bc(t, t.next);
}
function Oc(A, e) {
  return Xc(A.prev, A, e.prev) < 0 && Xc(e.next, A, A.next) < 0;
}
function Pc(A, e, t, n, i) {
  return (
    (A =
      ((A =
        ((A =
          ((A = ((A = ((A - t) * i) | 0) | (A << 8)) & 16711935) | (A << 4)) &
          252645135) |
          (A << 2)) &
        858993459) |
        (A << 1)) &
      1431655765) |
    ((e =
      ((e =
        ((e =
          ((e = ((e = ((e - n) * i) | 0) | (e << 8)) & 16711935) | (e << 4)) &
          252645135) |
          (e << 2)) &
        858993459) |
        (e << 1)) &
      1431655765) <<
      1)
  );
}
function Vc(A) {
  let e = A;
  let t = A;
  do {
    if (e.x < t.x || (e.x === t.x && e.y < t.y)) {
      t = e;
    }
    e = e.next;
  } while (e !== A);
  return t;
}
function Wc(A, e, t, n, i, r, o, s) {
  return (
    (i - o) * (e - s) >= (A - o) * (r - s) &&
    (A - o) * (n - s) >= (t - o) * (e - s) &&
    (t - o) * (r - s) >= (i - o) * (n - s)
  );
}
function Kc(A, e) {
  return (
    A.next.i !== e.i &&
    A.prev.i !== e.i &&
    !(function (A, e) {
      let t = A;
      do {
        if (
          t.i !== A.i &&
          t.next.i !== A.i &&
          t.i !== e.i &&
          t.next.i !== e.i &&
          Zc(t, t.next, A, e)
        ) {
          return true;
        }
        t = t.next;
      } while (t !== A);
      return false;
    })(A, e) &&
    ((Ag(A, e) &&
      Ag(e, A) &&
      (function (A, e) {
        let t = A;
        let n = false;
        const i = (A.x + e.x) / 2;
        const r = (A.y + e.y) / 2;
        do {
          if (
            t.y > r != t.next.y > r &&
            t.next.y !== t.y &&
            i < ((t.next.x - t.x) * (r - t.y)) / (t.next.y - t.y) + t.x
          ) {
            n = !n;
          }
          t = t.next;
        } while (t !== A);
        return n;
      })(A, e) &&
      (Xc(A.prev, A, e.prev) || Xc(A, e.prev, e))) ||
      (_c(A, e) && Xc(A.prev, A, A.next) > 0 && Xc(e.prev, e, e.next) > 0))
  );
}
function Xc(A, e, t) {
  return (e.y - A.y) * (t.x - e.x) - (e.x - A.x) * (t.y - e.y);
}
function _c(A, e) {
  return A.x === e.x && A.y === e.y;
}
function Zc(A, e, t, n) {
  const i = $c(Xc(A, e, t));
  const r = $c(Xc(A, e, n));
  const o = $c(Xc(t, n, A));
  const s = $c(Xc(t, n, e));
  return (
    (i !== r && o !== s) ||
    (i === 0 && !!qc(A, t, e)) ||
    (r === 0 && !!qc(A, n, e)) ||
    (o === 0 && !!qc(t, A, n)) ||
    (s === 0 && !!qc(t, e, n))
  );
}
function qc(A, e, t) {
  return (
    e.x <= Math.max(A.x, t.x) &&
    e.x >= Math.min(A.x, t.x) &&
    e.y <= Math.max(A.y, t.y) &&
    e.y >= Math.min(A.y, t.y)
  );
}
function $c(A) {
  if (A > 0) {
    return 1;
  } else if (A < 0) {
    return -1;
  } else {
    return 0;
  }
}
function Ag(A, e) {
  if (Xc(A.prev, A, A.next) < 0) {
    return Xc(A, e, A.next) >= 0 && Xc(A, A.prev, e) >= 0;
  } else {
    return Xc(A, e, A.prev) < 0 || Xc(A, A.next, e) < 0;
  }
}
function eg(A, e) {
  const t = new ig(A.i, A.x, A.y);
  const n = new ig(e.i, e.x, e.y);
  const i = A.next;
  const r = e.prev;
  A.next = e;
  e.prev = A;
  t.next = i;
  i.prev = t;
  n.next = t;
  t.prev = n;
  r.next = n;
  n.prev = r;
  return n;
}
function tg(A, e, t, n) {
  const i = new ig(A, e, t);
  if (n) {
    i.next = n.next;
    i.prev = n;
    n.next.prev = i;
    n.next = i;
  } else {
    i.prev = i;
    i.next = i;
  }
  return i;
}
function ng(A) {
  A.next.prev = A.prev;
  A.prev.next = A.next;
  if (A.prevZ) {
    A.prevZ.nextZ = A.nextZ;
  }
  if (A.nextZ) {
    A.nextZ.prevZ = A.prevZ;
  }
}
function ig(A, e, t) {
  this.i = A;
  this.x = e;
  this.y = t;
  this.prev = null;
  this.next = null;
  this.z = 0;
  this.prevZ = null;
  this.nextZ = null;
  this.steiner = false;
}
export class ShapeUtils {
  static area(A) {
    const e = A.length;
    let t = 0;
    for (let n = e - 1, i = 0; i < e; n = i++) {
      t += A[n].x * A[i].y - A[i].x * A[n].y;
    }
    return t * 0.5;
  }
  static isClockWise(A) {
    return ShapeUtils.area(A) < 0;
  }
  static triangulateShape(A, e) {
    const t = [];
    const n = [];
    const i = [];
    og(A);
    sg(t, A);
    let r = A.length;
    e.forEach(og);
    for (let A = 0; A < e.length; A++) {
      n.push(r);
      r += e[A].length;
      sg(t, e[A]);
    }
    const o = Rc(t, n);
    for (let A = 0; A < o.length; A += 3) {
      i.push(o.slice(A, A + 3));
    }
    return i;
  }
}
function og(A) {
  const e = A.length;
  if (e > 2 && A[e - 1].equals(A[0])) {
    A.pop();
  }
}
function sg(A, e) {
  for (let t = 0; t < e.length; t++) {
    A.push(e[t].x);
    A.push(e[t].y);
  }
}
export class ExtrudeGeometry extends BufferGeometry {
  constructor(
    A = new Shape([
      new Vector2(0.5, 0.5),
      new Vector2(-0.5, 0.5),
      new Vector2(-0.5, -0.5),
      new Vector2(0.5, -0.5),
    ]),
    e = {},
  ) {
    super();
    this.type = "ExtrudeGeometry";
    this.parameters = {
      shapes: A,
      options: e,
    };
    A = Array.isArray(A) ? A : [A];
    const t = this;
    const n = [];
    const i = [];
    for (let e = 0, t = A.length; e < t; e++) {
      r(A[e]);
    }
    function r(A) {
      const r = [];
      const o = e.curveSegments !== undefined ? e.curveSegments : 12;
      const s = e.steps !== undefined ? e.steps : 1;
      const a = e.depth !== undefined ? e.depth : 1;
      let B = e.bevelEnabled === undefined || e.bevelEnabled;
      let c = e.bevelThickness !== undefined ? e.bevelThickness : 0.2;
      let g = e.bevelSize !== undefined ? e.bevelSize : c - 0.1;
      let E = e.bevelOffset !== undefined ? e.bevelOffset : 0;
      let Q = e.bevelSegments !== undefined ? e.bevelSegments : 3;
      const u = e.extrudePath;
      const l = e.UVGenerator !== undefined ? e.UVGenerator : Bg;
      let h;
      let w;
      let C;
      let I;
      let M;
      let d = false;
      if (u) {
        h = u.getSpacedPoints(s);
        d = true;
        B = false;
        w = u.computeFrenetFrames(s, false);
        C = new Vector3();
        I = new Vector3();
        M = new Vector3();
      }
      if (!B) {
        Q = 0;
        c = 0;
        g = 0;
        E = 0;
      }
      const p = A.extractPoints(o);
      let m = p.shape;
      const f = p.holes;
      if (!ShapeUtils.isClockWise(m)) {
        m = m.reverse();
        for (let A = 0, e = f.length; A < e; A++) {
          const e = f[A];
          if (ShapeUtils.isClockWise(e)) {
            f[A] = e.reverse();
          }
        }
      }
      const F = ShapeUtils.triangulateShape(m, f);
      const D = m;
      for (let A = 0, e = f.length; A < e; A++) {
        const e = f[A];
        m = m.concat(e);
      }
      function Y(A, e, t) {
        if (!e) {
          console.error("THREE.ExtrudeGeometry: vec does not exist");
        }
        return A.clone().addScaledVector(e, t);
      }
      const N = m.length;
      const y = F.length;
      function U(A, e, t) {
        let n;
        let i;
        let r;
        const o = A.x - e.x;
        const s = A.y - e.y;
        const a = t.x - A.x;
        const B = t.y - A.y;
        const c = o * o + s * s;
        const g = o * B - s * a;
        if (Math.abs(g) > Number.EPSILON) {
          const g = Math.sqrt(c);
          const E = Math.sqrt(a * a + B * B);
          const Q = e.x - s / g;
          const u = e.y + o / g;
          const l =
            ((t.x - B / E - Q) * B - (t.y + a / E - u) * a) / (o * B - s * a);
          n = Q + o * l - A.x;
          i = u + s * l - A.y;
          const h = n * n + i * i;
          if (h <= 2) {
            return new Vector2(n, i);
          }
          r = Math.sqrt(h / 2);
        } else {
          let A = false;
          if (o > Number.EPSILON) {
            if (a > Number.EPSILON) {
              A = true;
            }
          } else if (o < -Number.EPSILON) {
            if (a < -Number.EPSILON) {
              A = true;
            }
          } else if (Math.sign(s) === Math.sign(B)) {
            A = true;
          }
          if (A) {
            n = -s;
            i = o;
            r = Math.sqrt(c);
          } else {
            n = o;
            i = s;
            r = Math.sqrt(c / 2);
          }
        }
        return new Vector2(n / r, i / r);
      }
      const T = [];
      for (
        let A = 0, e = D.length, t = e - 1, n = A + 1;
        A < e;
        A++, t++, n++
      ) {
        if (t === e) {
          t = 0;
        }
        if (n === e) {
          n = 0;
        }
        T[A] = U(D[A], D[t], D[n]);
      }
      const x = [];
      let R;
      let G = T.concat();
      for (let A = 0, e = f.length; A < e; A++) {
        const e = f[A];
        R = [];
        for (
          let A = 0, t = e.length, n = t - 1, i = A + 1;
          A < t;
          A++, n++, i++
        ) {
          if (n === t) {
            n = 0;
          }
          if (i === t) {
            i = 0;
          }
          R[A] = U(e[A], e[n], e[i]);
        }
        x.push(R);
        G = G.concat(R);
      }
      for (let A = 0; A < Q; A++) {
        const e = A / Q;
        const t = c * Math.cos((e * Math.PI) / 2);
        const n = g * Math.sin((e * Math.PI) / 2) + E;
        for (let A = 0, e = D.length; A < e; A++) {
          const e = Y(D[A], T[A], n);
          H(e.x, e.y, -t);
        }
        for (let A = 0, e = f.length; A < e; A++) {
          const e = f[A];
          R = x[A];
          for (let A = 0, i = e.length; A < i; A++) {
            const i = Y(e[A], R[A], n);
            H(i.x, i.y, -t);
          }
        }
      }
      const b = g + E;
      for (let A = 0; A < N; A++) {
        const e = B ? Y(m[A], G[A], b) : m[A];
        if (d) {
          I.copy(w.normals[0]).multiplyScalar(e.x);
          C.copy(w.binormals[0]).multiplyScalar(e.y);
          M.copy(h[0]).add(I).add(C);
          H(M.x, M.y, M.z);
        } else {
          H(e.x, e.y, 0);
        }
      }
      for (let A = 1; A <= s; A++) {
        for (let e = 0; e < N; e++) {
          const t = B ? Y(m[e], G[e], b) : m[e];
          if (d) {
            I.copy(w.normals[A]).multiplyScalar(t.x);
            C.copy(w.binormals[A]).multiplyScalar(t.y);
            M.copy(h[A]).add(I).add(C);
            H(M.x, M.y, M.z);
          } else {
            H(t.x, t.y, (a / s) * A);
          }
        }
      }
      for (let A = Q - 1; A >= 0; A--) {
        const e = A / Q;
        const t = c * Math.cos((e * Math.PI) / 2);
        const n = g * Math.sin((e * Math.PI) / 2) + E;
        for (let A = 0, e = D.length; A < e; A++) {
          const e = Y(D[A], T[A], n);
          H(e.x, e.y, a + t);
        }
        for (let A = 0, e = f.length; A < e; A++) {
          const e = f[A];
          R = x[A];
          for (let A = 0, i = e.length; A < i; A++) {
            const i = Y(e[A], R[A], n);
            if (d) {
              H(i.x, i.y + h[s - 1].y, h[s - 1].x + t);
            } else {
              H(i.x, i.y, a + t);
            }
          }
        }
      }
      function S(A, e) {
        let t = A.length;
        while (--t >= 0) {
          const n = t;
          let i = t - 1;
          if (i < 0) {
            i = A.length - 1;
          }
          for (let A = 0, t = s + Q * 2; A < t; A++) {
            const t = N * A;
            const r = N * (A + 1);
            k(e + n + t, e + i + t, e + i + r, e + n + r);
          }
        }
      }
      function H(A, e, t) {
        r.push(A);
        r.push(e);
        r.push(t);
      }
      function v(A, e, i) {
        j(A);
        j(e);
        j(i);
        const r = n.length / 3;
        const o = l.generateTopUV(t, n, r - 3, r - 2, r - 1);
        J(o[0]);
        J(o[1]);
        J(o[2]);
      }
      function k(A, e, i, r) {
        j(A);
        j(e);
        j(r);
        j(e);
        j(i);
        j(r);
        const o = n.length / 3;
        const s = l.generateSideWallUV(t, n, o - 6, o - 3, o - 2, o - 1);
        J(s[0]);
        J(s[1]);
        J(s[3]);
        J(s[1]);
        J(s[2]);
        J(s[3]);
      }
      function j(A) {
        n.push(r[A * 3 + 0]);
        n.push(r[A * 3 + 1]);
        n.push(r[A * 3 + 2]);
      }
      function J(A) {
        i.push(A.x);
        i.push(A.y);
      }
      (function () {
        const A = n.length / 3;
        if (B) {
          let A = 0;
          let e = N * A;
          for (let A = 0; A < y; A++) {
            const t = F[A];
            v(t[2] + e, t[1] + e, t[0] + e);
          }
          A = s + Q * 2;
          e = N * A;
          for (let A = 0; A < y; A++) {
            const t = F[A];
            v(t[0] + e, t[1] + e, t[2] + e);
          }
        } else {
          for (let A = 0; A < y; A++) {
            const e = F[A];
            v(e[2], e[1], e[0]);
          }
          for (let A = 0; A < y; A++) {
            const e = F[A];
            v(e[0] + N * s, e[1] + N * s, e[2] + N * s);
          }
        }
        t.addGroup(A, n.length / 3 - A, 0);
      })();
      (function () {
        const A = n.length / 3;
        let e = 0;
        S(D, e);
        e += D.length;
        for (let A = 0, t = f.length; A < t; A++) {
          const t = f[A];
          S(t, e);
          e += t.length;
        }
        t.addGroup(A, n.length / 3 - A, 1);
      })();
    }
    this.setAttribute("position", new Float32BufferAttribute(n, 3));
    this.setAttribute("uv", new Float32BufferAttribute(i, 2));
    this.computeVertexNormals();
  }
  copy(A) {
    super.copy(A);
    this.parameters = Object.assign({}, A.parameters);
    return this;
  }
  toJSON() {
    const A = super.toJSON();
    return (function (A, e, t) {
      t.shapes = [];
      if (Array.isArray(A)) {
        for (let e = 0, n = A.length; e < n; e++) {
          const n = A[e];
          t.shapes.push(n.uuid);
        }
      } else {
        t.shapes.push(A.uuid);
      }
      t.options = Object.assign({}, e);
      if (e.extrudePath !== undefined) {
        t.options.extrudePath = e.extrudePath.toJSON();
      }
      return t;
    })(this.parameters.shapes, this.parameters.options, A);
  }
  static fromJSON(A, e) {
    const t = [];
    for (let n = 0, i = A.shapes.length; n < i; n++) {
      const i = e[A.shapes[n]];
      t.push(i);
    }
    const n = A.options.extrudePath;
    if (n !== undefined) {
      A.options.extrudePath = new wc[n.type]().fromJSON(n);
    }
    return new ExtrudeGeometry(t, A.options);
  }
}
const Bg = {
  generateTopUV: function (A, e, t, n, i) {
    const r = e[t * 3];
    const o = e[t * 3 + 1];
    const s = e[n * 3];
    const a = e[n * 3 + 1];
    const B = e[i * 3];
    const c = e[i * 3 + 1];
    return [new Vector2(r, o), new Vector2(s, a), new Vector2(B, c)];
  },
  generateSideWallUV: function (A, e, t, n, i, r) {
    const o = e[t * 3];
    const s = e[t * 3 + 1];
    const a = e[t * 3 + 2];
    const B = e[n * 3];
    const c = e[n * 3 + 1];
    const g = e[n * 3 + 2];
    const E = e[i * 3];
    const Q = e[i * 3 + 1];
    const u = e[i * 3 + 2];
    const l = e[r * 3];
    const h = e[r * 3 + 1];
    const w = e[r * 3 + 2];
    if (Math.abs(s - c) < Math.abs(o - B)) {
      return [
        new Vector2(o, 1 - a),
        new Vector2(B, 1 - g),
        new Vector2(E, 1 - u),
        new Vector2(l, 1 - w),
      ];
    } else {
      return [
        new Vector2(s, 1 - a),
        new Vector2(c, 1 - g),
        new Vector2(Q, 1 - u),
        new Vector2(h, 1 - w),
      ];
    }
  },
};
export class IcosahedronGeometry extends PolyhedronGeometry {
  constructor(A = 1, e = 0) {
    const t = (1 + Math.sqrt(5)) / 2;
    super(
      [
        -1,
        t,
        0,
        1,
        t,
        0,
        -1,
        -t,
        0,
        1,
        -t,
        0,
        0,
        -1,
        t,
        0,
        1,
        t,
        0,
        -1,
        -t,
        0,
        1,
        -t,
        t,
        0,
        -1,
        t,
        0,
        1,
        -t,
        0,
        -1,
        -t,
        0,
        1,
      ],
      [
        0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11,
        10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9,
        4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1,
      ],
      A,
      e,
    );
    this.type = "IcosahedronGeometry";
    this.parameters = {
      radius: A,
      detail: e,
    };
  }
  static fromJSON(A) {
    return new IcosahedronGeometry(A.radius, A.detail);
  }
}
export class OctahedronGeometry extends PolyhedronGeometry {
  constructor(A = 1, e = 0) {
    super(
      [1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1],
      [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1, 4, 2],
      A,
      e,
    );
    this.type = "OctahedronGeometry";
    this.parameters = {
      radius: A,
      detail: e,
    };
  }
  static fromJSON(A) {
    return new OctahedronGeometry(A.radius, A.detail);
  }
}
export class RingGeometry extends BufferGeometry {
  constructor(A = 0.5, e = 1, t = 32, n = 1, i = 0, r = Math.PI * 2) {
    super();
    this.type = "RingGeometry";
    this.parameters = {
      innerRadius: A,
      outerRadius: e,
      thetaSegments: t,
      phiSegments: n,
      thetaStart: i,
      thetaLength: r,
    };
    t = Math.max(3, t);
    n = Math.max(1, n);
    const o = [];
    const s = [];
    const a = [];
    const B = [];
    let c = A;
    const g = (e - A) / n;
    const E = new Vector3();
    const Q = new Vector2();
    for (let A = 0; A <= n; A++) {
      for (let A = 0; A <= t; A++) {
        const n = i + (A / t) * r;
        E.x = c * Math.cos(n);
        E.y = c * Math.sin(n);
        s.push(E.x, E.y, E.z);
        a.push(0, 0, 1);
        Q.x = (E.x / e + 1) / 2;
        Q.y = (E.y / e + 1) / 2;
        B.push(Q.x, Q.y);
      }
      c += g;
    }
    for (let A = 0; A < n; A++) {
      const e = A * (t + 1);
      for (let A = 0; A < t; A++) {
        const n = A + e;
        const i = n;
        const r = n + t + 1;
        const s = n + t + 2;
        const a = n + 1;
        o.push(i, r, a);
        o.push(r, s, a);
      }
    }
    this.setIndex(o);
    this.setAttribute("position", new Float32BufferAttribute(s, 3));
    this.setAttribute("normal", new Float32BufferAttribute(a, 3));
    this.setAttribute("uv", new Float32BufferAttribute(B, 2));
  }
  copy(A) {
    super.copy(A);
    this.parameters = Object.assign({}, A.parameters);
    return this;
  }
  static fromJSON(A) {
    return new RingGeometry(
      A.innerRadius,
      A.outerRadius,
      A.thetaSegments,
      A.phiSegments,
      A.thetaStart,
      A.thetaLength,
    );
  }
}
export class ShapeGeometry extends BufferGeometry {
  constructor(
    A = new Shape([
      new Vector2(0, 0.5),
      new Vector2(-0.5, -0.5),
      new Vector2(0.5, -0.5),
    ]),
    e = 12,
  ) {
    super();
    this.type = "ShapeGeometry";
    this.parameters = {
      shapes: A,
      curveSegments: e,
    };
    const t = [];
    const n = [];
    const i = [];
    const r = [];
    let o = 0;
    let s = 0;
    if (Array.isArray(A) === false) {
      a(A);
    } else {
      for (let e = 0; e < A.length; e++) {
        a(A[e]);
        this.addGroup(o, s, e);
        o += s;
        s = 0;
      }
    }
    function a(A) {
      const o = n.length / 3;
      const a = A.extractPoints(e);
      let B = a.shape;
      const c = a.holes;
      if (ShapeUtils.isClockWise(B) === false) {
        B = B.reverse();
      }
      for (let A = 0, e = c.length; A < e; A++) {
        const e = c[A];
        if (ShapeUtils.isClockWise(e) === true) {
          c[A] = e.reverse();
        }
      }
      const g = ShapeUtils.triangulateShape(B, c);
      for (let A = 0, e = c.length; A < e; A++) {
        const e = c[A];
        B = B.concat(e);
      }
      for (let A = 0, e = B.length; A < e; A++) {
        const e = B[A];
        n.push(e.x, e.y, 0);
        i.push(0, 0, 1);
        r.push(e.x, e.y);
      }
      for (let A = 0, e = g.length; A < e; A++) {
        const e = g[A];
        const n = e[0] + o;
        const i = e[1] + o;
        const r = e[2] + o;
        t.push(n, i, r);
        s += 3;
      }
    }
    this.setIndex(t);
    this.setAttribute("position", new Float32BufferAttribute(n, 3));
    this.setAttribute("normal", new Float32BufferAttribute(i, 3));
    this.setAttribute("uv", new Float32BufferAttribute(r, 2));
  }
  copy(A) {
    super.copy(A);
    this.parameters = Object.assign({}, A.parameters);
    return this;
  }
  toJSON() {
    const A = super.toJSON();
    return (function (A, e) {
      e.shapes = [];
      if (Array.isArray(A)) {
        for (let t = 0, n = A.length; t < n; t++) {
          const n = A[t];
          e.shapes.push(n.uuid);
        }
      } else {
        e.shapes.push(A.uuid);
      }
      return e;
    })(this.parameters.shapes, A);
  }
  static fromJSON(A, e) {
    const t = [];
    for (let n = 0, i = A.shapes.length; n < i; n++) {
      const i = e[A.shapes[n]];
      t.push(i);
    }
    return new ShapeGeometry(t, A.curveSegments);
  }
}
export class SphereGeometry extends BufferGeometry {
  constructor(
    A = 1,
    e = 32,
    t = 16,
    n = 0,
    i = Math.PI * 2,
    r = 0,
    o = Math.PI,
  ) {
    super();
    this.type = "SphereGeometry";
    this.parameters = {
      radius: A,
      widthSegments: e,
      heightSegments: t,
      phiStart: n,
      phiLength: i,
      thetaStart: r,
      thetaLength: o,
    };
    e = Math.max(3, Math.floor(e));
    t = Math.max(2, Math.floor(t));
    const s = Math.min(r + o, Math.PI);
    let a = 0;
    const B = [];
    const c = new Vector3();
    const g = new Vector3();
    const E = [];
    const Q = [];
    const u = [];
    const l = [];
    for (let E = 0; E <= t; E++) {
      const h = [];
      const w = E / t;
      let C = 0;
      if (E === 0 && r === 0) {
        C = 0.5 / e;
      } else if (E === t && s === Math.PI) {
        C = -0.5 / e;
      }
      for (let t = 0; t <= e; t++) {
        const s = t / e;
        c.x = -A * Math.cos(n + s * i) * Math.sin(r + w * o);
        c.y = A * Math.cos(r + w * o);
        c.z = A * Math.sin(n + s * i) * Math.sin(r + w * o);
        Q.push(c.x, c.y, c.z);
        g.copy(c).normalize();
        u.push(g.x, g.y, g.z);
        l.push(s + C, 1 - w);
        h.push(a++);
      }
      B.push(h);
    }
    for (let A = 0; A < t; A++) {
      for (let n = 0; n < e; n++) {
        const e = B[A][n + 1];
        const i = B[A][n];
        const o = B[A + 1][n];
        const a = B[A + 1][n + 1];
        if (A !== 0 || r > 0) {
          E.push(e, i, a);
        }
        if (A !== t - 1 || s < Math.PI) {
          E.push(i, o, a);
        }
      }
    }
    this.setIndex(E);
    this.setAttribute("position", new Float32BufferAttribute(Q, 3));
    this.setAttribute("normal", new Float32BufferAttribute(u, 3));
    this.setAttribute("uv", new Float32BufferAttribute(l, 2));
  }
  copy(A) {
    super.copy(A);
    this.parameters = Object.assign({}, A.parameters);
    return this;
  }
  static fromJSON(A) {
    return new SphereGeometry(
      A.radius,
      A.widthSegments,
      A.heightSegments,
      A.phiStart,
      A.phiLength,
      A.thetaStart,
      A.thetaLength,
    );
  }
}
export class TetrahedronGeometry extends PolyhedronGeometry {
  constructor(A = 1, e = 0) {
    super(
      [1, 1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1],
      [2, 1, 0, 0, 3, 2, 1, 3, 0, 2, 3, 1],
      A,
      e,
    );
    this.type = "TetrahedronGeometry";
    this.parameters = {
      radius: A,
      detail: e,
    };
  }
  static fromJSON(A) {
    return new TetrahedronGeometry(A.radius, A.detail);
  }
}
export class TorusGeometry extends BufferGeometry {
  constructor(A = 1, e = 0.4, t = 12, n = 48, i = Math.PI * 2) {
    super();
    this.type = "TorusGeometry";
    this.parameters = {
      radius: A,
      tube: e,
      radialSegments: t,
      tubularSegments: n,
      arc: i,
    };
    t = Math.floor(t);
    n = Math.floor(n);
    const r = [];
    const o = [];
    const s = [];
    const a = [];
    const B = new Vector3();
    const c = new Vector3();
    const g = new Vector3();
    for (let r = 0; r <= t; r++) {
      for (let E = 0; E <= n; E++) {
        const Q = (E / n) * i;
        const u = (r / t) * Math.PI * 2;
        c.x = (A + e * Math.cos(u)) * Math.cos(Q);
        c.y = (A + e * Math.cos(u)) * Math.sin(Q);
        c.z = e * Math.sin(u);
        o.push(c.x, c.y, c.z);
        B.x = A * Math.cos(Q);
        B.y = A * Math.sin(Q);
        g.subVectors(c, B).normalize();
        s.push(g.x, g.y, g.z);
        a.push(E / n);
        a.push(r / t);
      }
    }
    for (let A = 1; A <= t; A++) {
      for (let e = 1; e <= n; e++) {
        const t = (n + 1) * A + e - 1;
        const i = (n + 1) * (A - 1) + e - 1;
        const o = (n + 1) * (A - 1) + e;
        const s = (n + 1) * A + e;
        r.push(t, i, s);
        r.push(i, o, s);
      }
    }
    this.setIndex(r);
    this.setAttribute("position", new Float32BufferAttribute(o, 3));
    this.setAttribute("normal", new Float32BufferAttribute(s, 3));
    this.setAttribute("uv", new Float32BufferAttribute(a, 2));
  }
  copy(A) {
    super.copy(A);
    this.parameters = Object.assign({}, A.parameters);
    return this;
  }
  static fromJSON(A) {
    return new TorusGeometry(
      A.radius,
      A.tube,
      A.radialSegments,
      A.tubularSegments,
      A.arc,
    );
  }
}
export class TorusKnotGeometry extends BufferGeometry {
  constructor(A = 1, e = 0.4, t = 64, n = 8, i = 2, r = 3) {
    super();
    this.type = "TorusKnotGeometry";
    this.parameters = {
      radius: A,
      tube: e,
      tubularSegments: t,
      radialSegments: n,
      p: i,
      q: r,
    };
    t = Math.floor(t);
    n = Math.floor(n);
    const o = [];
    const s = [];
    const a = [];
    const B = [];
    const c = new Vector3();
    const g = new Vector3();
    const E = new Vector3();
    const Q = new Vector3();
    const u = new Vector3();
    const l = new Vector3();
    const h = new Vector3();
    for (let o = 0; o <= t; ++o) {
      const C = (o / t) * i * Math.PI * 2;
      w(C, i, r, A, E);
      w(C + 0.01, i, r, A, Q);
      l.subVectors(Q, E);
      h.addVectors(Q, E);
      u.crossVectors(l, h);
      h.crossVectors(u, l);
      u.normalize();
      h.normalize();
      for (let A = 0; A <= n; ++A) {
        const i = (A / n) * Math.PI * 2;
        const r = -e * Math.cos(i);
        const Q = e * Math.sin(i);
        c.x = E.x + (r * h.x + Q * u.x);
        c.y = E.y + (r * h.y + Q * u.y);
        c.z = E.z + (r * h.z + Q * u.z);
        s.push(c.x, c.y, c.z);
        g.subVectors(c, E).normalize();
        a.push(g.x, g.y, g.z);
        B.push(o / t);
        B.push(A / n);
      }
    }
    for (let A = 1; A <= t; A++) {
      for (let e = 1; e <= n; e++) {
        const t = (n + 1) * (A - 1) + (e - 1);
        const i = (n + 1) * A + (e - 1);
        const r = (n + 1) * A + e;
        const s = (n + 1) * (A - 1) + e;
        o.push(t, i, s);
        o.push(i, r, s);
      }
    }
    function w(A, e, t, n, i) {
      const r = Math.cos(A);
      const o = Math.sin(A);
      const s = (t / e) * A;
      const a = Math.cos(s);
      i.x = n * (2 + a) * 0.5 * r;
      i.y = n * (2 + a) * o * 0.5;
      i.z = n * Math.sin(s) * 0.5;
    }
    this.setIndex(o);
    this.setAttribute("position", new Float32BufferAttribute(s, 3));
    this.setAttribute("normal", new Float32BufferAttribute(a, 3));
    this.setAttribute("uv", new Float32BufferAttribute(B, 2));
  }
  copy(A) {
    super.copy(A);
    this.parameters = Object.assign({}, A.parameters);
    return this;
  }
  static fromJSON(A) {
    return new TorusKnotGeometry(
      A.radius,
      A.tube,
      A.tubularSegments,
      A.radialSegments,
      A.p,
      A.q,
    );
  }
}
export class TubeGeometry extends BufferGeometry {
  constructor(
    A = new QuadraticBezierCurve3(
      new Vector3(-1, -1, 0),
      new Vector3(-1, 1, 0),
      new Vector3(1, 1, 0),
    ),
    e = 64,
    t = 1,
    n = 8,
    i = false,
  ) {
    super();
    this.type = "TubeGeometry";
    this.parameters = {
      path: A,
      tubularSegments: e,
      radius: t,
      radialSegments: n,
      closed: i,
    };
    const r = A.computeFrenetFrames(e, i);
    this.tangents = r.tangents;
    this.normals = r.normals;
    this.binormals = r.binormals;
    const o = new Vector3();
    const s = new Vector3();
    const a = new Vector2();
    let B = new Vector3();
    const c = [];
    const g = [];
    const E = [];
    const Q = [];
    function u(i) {
      B = A.getPointAt(i / e, B);
      const a = r.normals[i];
      const E = r.binormals[i];
      for (let A = 0; A <= n; A++) {
        const e = (A / n) * Math.PI * 2;
        const i = Math.sin(e);
        const r = -Math.cos(e);
        s.x = r * a.x + i * E.x;
        s.y = r * a.y + i * E.y;
        s.z = r * a.z + i * E.z;
        s.normalize();
        g.push(s.x, s.y, s.z);
        o.x = B.x + t * s.x;
        o.y = B.y + t * s.y;
        o.z = B.z + t * s.z;
        c.push(o.x, o.y, o.z);
      }
    }
    (function () {
      for (let A = 0; A < e; A++) {
        u(A);
      }
      u(i === false ? e : 0);
      (function () {
        for (let A = 0; A <= e; A++) {
          for (let t = 0; t <= n; t++) {
            a.x = A / e;
            a.y = t / n;
            E.push(a.x, a.y);
          }
        }
      })();
      (function () {
        for (let A = 1; A <= e; A++) {
          for (let e = 1; e <= n; e++) {
            const t = (n + 1) * (A - 1) + (e - 1);
            const i = (n + 1) * A + (e - 1);
            const r = (n + 1) * A + e;
            const o = (n + 1) * (A - 1) + e;
            Q.push(t, i, o);
            Q.push(i, r, o);
          }
        }
      })();
    })();
    this.setIndex(Q);
    this.setAttribute("position", new Float32BufferAttribute(c, 3));
    this.setAttribute("normal", new Float32BufferAttribute(g, 3));
    this.setAttribute("uv", new Float32BufferAttribute(E, 2));
  }
  copy(A) {
    super.copy(A);
    this.parameters = Object.assign({}, A.parameters);
    return this;
  }
  toJSON() {
    const A = super.toJSON();
    A.path = this.parameters.path.toJSON();
    return A;
  }
  static fromJSON(A) {
    return new TubeGeometry(
      new wc[A.path.type]().fromJSON(A.path),
      A.tubularSegments,
      A.radius,
      A.radialSegments,
      A.closed,
    );
  }
}
export class WireframeGeometry extends BufferGeometry {
  constructor(A = null) {
    super();
    this.type = "WireframeGeometry";
    this.parameters = {
      geometry: A,
    };
    if (A !== null) {
      const e = [];
      const t = new Set();
      const n = new Vector3();
      const i = new Vector3();
      if (A.index !== null) {
        const r = A.attributes.position;
        const o = A.index;
        let s = A.groups;
        if (s.length === 0) {
          s = [
            {
              start: 0,
              count: o.count,
              materialIndex: 0,
            },
          ];
        }
        for (let A = 0, a = s.length; A < a; ++A) {
          const a = s[A];
          const B = a.start;
          for (let A = B, s = B + a.count; A < s; A += 3) {
            for (let s = 0; s < 3; s++) {
              const a = o.getX(A + s);
              const B = o.getX(A + ((s + 1) % 3));
              n.fromBufferAttribute(r, a);
              i.fromBufferAttribute(r, B);
              if (Mg(n, i, t) === true) {
                e.push(n.x, n.y, n.z);
                e.push(i.x, i.y, i.z);
              }
            }
          }
        }
      } else {
        const r = A.attributes.position;
        for (let A = 0, o = r.count / 3; A < o; A++) {
          for (let o = 0; o < 3; o++) {
            const s = A * 3 + o;
            const a = A * 3 + ((o + 1) % 3);
            n.fromBufferAttribute(r, s);
            i.fromBufferAttribute(r, a);
            if (Mg(n, i, t) === true) {
              e.push(n.x, n.y, n.z);
              e.push(i.x, i.y, i.z);
            }
          }
        }
      }
      this.setAttribute("position", new Float32BufferAttribute(e, 3));
    }
  }
  copy(A) {
    super.copy(A);
    this.parameters = Object.assign({}, A.parameters);
    return this;
  }
}
function Mg(A, e, t) {
  const n = `${A.x},${A.y},${A.z}-${e.x},${e.y},${e.z}`;
  const i = `${e.x},${e.y},${e.z}-${A.x},${A.y},${A.z}`;
  return t.has(n) !== true && t.has(i) !== true && (t.add(n), t.add(i), true);
}
var dg = Object.freeze({
  __proto__: null,
  BoxGeometry: BoxGeometry,
  CapsuleGeometry: CapsuleGeometry,
  CircleGeometry: CircleGeometry,
  ConeGeometry: ConeGeometry,
  CylinderGeometry: CylinderGeometry,
  DodecahedronGeometry: DodecahedronGeometry,
  EdgesGeometry: EdgesGeometry,
  ExtrudeGeometry: ExtrudeGeometry,
  IcosahedronGeometry: IcosahedronGeometry,
  LatheGeometry: LatheGeometry,
  OctahedronGeometry: OctahedronGeometry,
  PlaneGeometry: PlaneGeometry,
  PolyhedronGeometry: PolyhedronGeometry,
  RingGeometry: RingGeometry,
  ShapeGeometry: ShapeGeometry,
  SphereGeometry: SphereGeometry,
  TetrahedronGeometry: TetrahedronGeometry,
  TorusGeometry: TorusGeometry,
  TorusKnotGeometry: TorusKnotGeometry,
  TubeGeometry: TubeGeometry,
  WireframeGeometry: WireframeGeometry,
});
export class ShadowMaterial extends Material {
  constructor(A) {
    super();
    this.isShadowMaterial = true;
    this.type = "ShadowMaterial";
    this.color = new Color(0);
    this.transparent = true;
    this.fog = true;
    this.setValues(A);
  }
  copy(A) {
    super.copy(A);
    this.color.copy(A.color);
    this.fog = A.fog;
    return this;
  }
}
export class RawShaderMaterial extends ShaderMaterial {
  constructor(A) {
    super(A);
    this.isRawShaderMaterial = true;
    this.type = "RawShaderMaterial";
  }
}
export class MeshStandardMaterial extends Material {
  constructor(A) {
    super();
    this.isMeshStandardMaterial = true;
    this.defines = {
      STANDARD: "",
    };
    this.type = "MeshStandardMaterial";
    this.color = new Color(16777215);
    this.roughness = 1;
    this.metalness = 0;
    this.map = null;
    this.lightMap = null;
    this.lightMapIntensity = 1;
    this.aoMap = null;
    this.aoMapIntensity = 1;
    this.emissive = new Color(0);
    this.emissiveIntensity = 1;
    this.emissiveMap = null;
    this.bumpMap = null;
    this.bumpScale = 1;
    this.normalMap = null;
    this.normalMapType = TangentSpaceNormalMap;
    this.normalScale = new Vector2(1, 1);
    this.displacementMap = null;
    this.displacementScale = 1;
    this.displacementBias = 0;
    this.roughnessMap = null;
    this.metalnessMap = null;
    this.alphaMap = null;
    this.envMap = null;
    this.envMapIntensity = 1;
    this.wireframe = false;
    this.wireframeLinewidth = 1;
    this.wireframeLinecap = "round";
    this.wireframeLinejoin = "round";
    this.flatShading = false;
    this.fog = true;
    this.setValues(A);
  }
  copy(A) {
    super.copy(A);
    this.defines = {
      STANDARD: "",
    };
    this.color.copy(A.color);
    this.roughness = A.roughness;
    this.metalness = A.metalness;
    this.map = A.map;
    this.lightMap = A.lightMap;
    this.lightMapIntensity = A.lightMapIntensity;
    this.aoMap = A.aoMap;
    this.aoMapIntensity = A.aoMapIntensity;
    this.emissive.copy(A.emissive);
    this.emissiveMap = A.emissiveMap;
    this.emissiveIntensity = A.emissiveIntensity;
    this.bumpMap = A.bumpMap;
    this.bumpScale = A.bumpScale;
    this.normalMap = A.normalMap;
    this.normalMapType = A.normalMapType;
    this.normalScale.copy(A.normalScale);
    this.displacementMap = A.displacementMap;
    this.displacementScale = A.displacementScale;
    this.displacementBias = A.displacementBias;
    this.roughnessMap = A.roughnessMap;
    this.metalnessMap = A.metalnessMap;
    this.alphaMap = A.alphaMap;
    this.envMap = A.envMap;
    this.envMapIntensity = A.envMapIntensity;
    this.wireframe = A.wireframe;
    this.wireframeLinewidth = A.wireframeLinewidth;
    this.wireframeLinecap = A.wireframeLinecap;
    this.wireframeLinejoin = A.wireframeLinejoin;
    this.flatShading = A.flatShading;
    this.fog = A.fog;
    return this;
  }
}
export class MeshPhysicalMaterial extends MeshStandardMaterial {
  constructor(A) {
    super();
    this.isMeshPhysicalMaterial = true;
    this.defines = {
      STANDARD: "",
      PHYSICAL: "",
    };
    this.type = "MeshPhysicalMaterial";
    this.anisotropyRotation = 0;
    this.anisotropyMap = null;
    this.clearcoatMap = null;
    this.clearcoatRoughness = 0;
    this.clearcoatRoughnessMap = null;
    this.clearcoatNormalScale = new Vector2(1, 1);
    this.clearcoatNormalMap = null;
    this.ior = 1.5;
    Object.defineProperty(this, "reflectivity", {
      get: function () {
        return St(((this.ior - 1) * 2.5) / (this.ior + 1), 0, 1);
      },
      set: function (A) {
        this.ior = (1 + A * 0.4) / (1 - A * 0.4);
      },
    });
    this.iridescenceMap = null;
    this.iridescenceIOR = 1.3;
    this.iridescenceThicknessRange = [100, 400];
    this.iridescenceThicknessMap = null;
    this.sheenColor = new Color(0);
    this.sheenColorMap = null;
    this.sheenRoughness = 1;
    this.sheenRoughnessMap = null;
    this.transmissionMap = null;
    this.thickness = 0;
    this.thicknessMap = null;
    this.attenuationDistance = Infinity;
    this.attenuationColor = new Color(1, 1, 1);
    this.specularIntensity = 1;
    this.specularIntensityMap = null;
    this.specularColor = new Color(1, 1, 1);
    this.specularColorMap = null;
    this._anisotropy = 0;
    this._clearcoat = 0;
    this._iridescence = 0;
    this._sheen = 0;
    this._transmission = 0;
    this.setValues(A);
  }
  get anisotropy() {
    return this._anisotropy;
  }
  set anisotropy(A) {
    if (this._anisotropy > 0 != A > 0) {
      this.version++;
    }
    this._anisotropy = A;
  }
  get clearcoat() {
    return this._clearcoat;
  }
  set clearcoat(A) {
    if (this._clearcoat > 0 != A > 0) {
      this.version++;
    }
    this._clearcoat = A;
  }
  get iridescence() {
    return this._iridescence;
  }
  set iridescence(A) {
    if (this._iridescence > 0 != A > 0) {
      this.version++;
    }
    this._iridescence = A;
  }
  get sheen() {
    return this._sheen;
  }
  set sheen(A) {
    if (this._sheen > 0 != A > 0) {
      this.version++;
    }
    this._sheen = A;
  }
  get transmission() {
    return this._transmission;
  }
  set transmission(A) {
    if (this._transmission > 0 != A > 0) {
      this.version++;
    }
    this._transmission = A;
  }
  copy(A) {
    super.copy(A);
    this.defines = {
      STANDARD: "",
      PHYSICAL: "",
    };
    this.anisotropy = A.anisotropy;
    this.anisotropyRotation = A.anisotropyRotation;
    this.anisotropyMap = A.anisotropyMap;
    this.clearcoat = A.clearcoat;
    this.clearcoatMap = A.clearcoatMap;
    this.clearcoatRoughness = A.clearcoatRoughness;
    this.clearcoatRoughnessMap = A.clearcoatRoughnessMap;
    this.clearcoatNormalMap = A.clearcoatNormalMap;
    this.clearcoatNormalScale.copy(A.clearcoatNormalScale);
    this.ior = A.ior;
    this.iridescence = A.iridescence;
    this.iridescenceMap = A.iridescenceMap;
    this.iridescenceIOR = A.iridescenceIOR;
    this.iridescenceThicknessRange = [...A.iridescenceThicknessRange];
    this.iridescenceThicknessMap = A.iridescenceThicknessMap;
    this.sheen = A.sheen;
    this.sheenColor.copy(A.sheenColor);
    this.sheenColorMap = A.sheenColorMap;
    this.sheenRoughness = A.sheenRoughness;
    this.sheenRoughnessMap = A.sheenRoughnessMap;
    this.transmission = A.transmission;
    this.transmissionMap = A.transmissionMap;
    this.thickness = A.thickness;
    this.thicknessMap = A.thicknessMap;
    this.attenuationDistance = A.attenuationDistance;
    this.attenuationColor.copy(A.attenuationColor);
    this.specularIntensity = A.specularIntensity;
    this.specularIntensityMap = A.specularIntensityMap;
    this.specularColor.copy(A.specularColor);
    this.specularColorMap = A.specularColorMap;
    return this;
  }
}
export class MeshPhongMaterial extends Material {
  constructor(A) {
    super();
    this.isMeshPhongMaterial = true;
    this.type = "MeshPhongMaterial";
    this.color = new Color(16777215);
    this.specular = new Color(1118481);
    this.shininess = 30;
    this.map = null;
    this.lightMap = null;
    this.lightMapIntensity = 1;
    this.aoMap = null;
    this.aoMapIntensity = 1;
    this.emissive = new Color(0);
    this.emissiveIntensity = 1;
    this.emissiveMap = null;
    this.bumpMap = null;
    this.bumpScale = 1;
    this.normalMap = null;
    this.normalMapType = TangentSpaceNormalMap;
    this.normalScale = new Vector2(1, 1);
    this.displacementMap = null;
    this.displacementScale = 1;
    this.displacementBias = 0;
    this.specularMap = null;
    this.alphaMap = null;
    this.envMap = null;
    this.combine = MultiplyOperation;
    this.reflectivity = 1;
    this.refractionRatio = 0.98;
    this.wireframe = false;
    this.wireframeLinewidth = 1;
    this.wireframeLinecap = "round";
    this.wireframeLinejoin = "round";
    this.flatShading = false;
    this.fog = true;
    this.setValues(A);
  }
  copy(A) {
    super.copy(A);
    this.color.copy(A.color);
    this.specular.copy(A.specular);
    this.shininess = A.shininess;
    this.map = A.map;
    this.lightMap = A.lightMap;
    this.lightMapIntensity = A.lightMapIntensity;
    this.aoMap = A.aoMap;
    this.aoMapIntensity = A.aoMapIntensity;
    this.emissive.copy(A.emissive);
    this.emissiveMap = A.emissiveMap;
    this.emissiveIntensity = A.emissiveIntensity;
    this.bumpMap = A.bumpMap;
    this.bumpScale = A.bumpScale;
    this.normalMap = A.normalMap;
    this.normalMapType = A.normalMapType;
    this.normalScale.copy(A.normalScale);
    this.displacementMap = A.displacementMap;
    this.displacementScale = A.displacementScale;
    this.displacementBias = A.displacementBias;
    this.specularMap = A.specularMap;
    this.alphaMap = A.alphaMap;
    this.envMap = A.envMap;
    this.combine = A.combine;
    this.reflectivity = A.reflectivity;
    this.refractionRatio = A.refractionRatio;
    this.wireframe = A.wireframe;
    this.wireframeLinewidth = A.wireframeLinewidth;
    this.wireframeLinecap = A.wireframeLinecap;
    this.wireframeLinejoin = A.wireframeLinejoin;
    this.flatShading = A.flatShading;
    this.fog = A.fog;
    return this;
  }
}
export class MeshToonMaterial extends Material {
  constructor(A) {
    super();
    this.isMeshToonMaterial = true;
    this.defines = {
      TOON: "",
    };
    this.type = "MeshToonMaterial";
    this.color = new Color(16777215);
    this.map = null;
    this.gradientMap = null;
    this.lightMap = null;
    this.lightMapIntensity = 1;
    this.aoMap = null;
    this.aoMapIntensity = 1;
    this.emissive = new Color(0);
    this.emissiveIntensity = 1;
    this.emissiveMap = null;
    this.bumpMap = null;
    this.bumpScale = 1;
    this.normalMap = null;
    this.normalMapType = TangentSpaceNormalMap;
    this.normalScale = new Vector2(1, 1);
    this.displacementMap = null;
    this.displacementScale = 1;
    this.displacementBias = 0;
    this.alphaMap = null;
    this.wireframe = false;
    this.wireframeLinewidth = 1;
    this.wireframeLinecap = "round";
    this.wireframeLinejoin = "round";
    this.fog = true;
    this.setValues(A);
  }
  copy(A) {
    super.copy(A);
    this.color.copy(A.color);
    this.map = A.map;
    this.gradientMap = A.gradientMap;
    this.lightMap = A.lightMap;
    this.lightMapIntensity = A.lightMapIntensity;
    this.aoMap = A.aoMap;
    this.aoMapIntensity = A.aoMapIntensity;
    this.emissive.copy(A.emissive);
    this.emissiveMap = A.emissiveMap;
    this.emissiveIntensity = A.emissiveIntensity;
    this.bumpMap = A.bumpMap;
    this.bumpScale = A.bumpScale;
    this.normalMap = A.normalMap;
    this.normalMapType = A.normalMapType;
    this.normalScale.copy(A.normalScale);
    this.displacementMap = A.displacementMap;
    this.displacementScale = A.displacementScale;
    this.displacementBias = A.displacementBias;
    this.alphaMap = A.alphaMap;
    this.wireframe = A.wireframe;
    this.wireframeLinewidth = A.wireframeLinewidth;
    this.wireframeLinecap = A.wireframeLinecap;
    this.wireframeLinejoin = A.wireframeLinejoin;
    this.fog = A.fog;
    return this;
  }
}
export class MeshNormalMaterial extends Material {
  constructor(A) {
    super();
    this.isMeshNormalMaterial = true;
    this.type = "MeshNormalMaterial";
    this.bumpMap = null;
    this.bumpScale = 1;
    this.normalMap = null;
    this.normalMapType = TangentSpaceNormalMap;
    this.normalScale = new Vector2(1, 1);
    this.displacementMap = null;
    this.displacementScale = 1;
    this.displacementBias = 0;
    this.wireframe = false;
    this.wireframeLinewidth = 1;
    this.flatShading = false;
    this.setValues(A);
  }
  copy(A) {
    super.copy(A);
    this.bumpMap = A.bumpMap;
    this.bumpScale = A.bumpScale;
    this.normalMap = A.normalMap;
    this.normalMapType = A.normalMapType;
    this.normalScale.copy(A.normalScale);
    this.displacementMap = A.displacementMap;
    this.displacementScale = A.displacementScale;
    this.displacementBias = A.displacementBias;
    this.wireframe = A.wireframe;
    this.wireframeLinewidth = A.wireframeLinewidth;
    this.flatShading = A.flatShading;
    return this;
  }
}
export class MeshLambertMaterial extends Material {
  constructor(A) {
    super();
    this.isMeshLambertMaterial = true;
    this.type = "MeshLambertMaterial";
    this.color = new Color(16777215);
    this.map = null;
    this.lightMap = null;
    this.lightMapIntensity = 1;
    this.aoMap = null;
    this.aoMapIntensity = 1;
    this.emissive = new Color(0);
    this.emissiveIntensity = 1;
    this.emissiveMap = null;
    this.bumpMap = null;
    this.bumpScale = 1;
    this.normalMap = null;
    this.normalMapType = TangentSpaceNormalMap;
    this.normalScale = new Vector2(1, 1);
    this.displacementMap = null;
    this.displacementScale = 1;
    this.displacementBias = 0;
    this.specularMap = null;
    this.alphaMap = null;
    this.envMap = null;
    this.combine = MultiplyOperation;
    this.reflectivity = 1;
    this.refractionRatio = 0.98;
    this.wireframe = false;
    this.wireframeLinewidth = 1;
    this.wireframeLinecap = "round";
    this.wireframeLinejoin = "round";
    this.flatShading = false;
    this.fog = true;
    this.setValues(A);
  }
  copy(A) {
    super.copy(A);
    this.color.copy(A.color);
    this.map = A.map;
    this.lightMap = A.lightMap;
    this.lightMapIntensity = A.lightMapIntensity;
    this.aoMap = A.aoMap;
    this.aoMapIntensity = A.aoMapIntensity;
    this.emissive.copy(A.emissive);
    this.emissiveMap = A.emissiveMap;
    this.emissiveIntensity = A.emissiveIntensity;
    this.bumpMap = A.bumpMap;
    this.bumpScale = A.bumpScale;
    this.normalMap = A.normalMap;
    this.normalMapType = A.normalMapType;
    this.normalScale.copy(A.normalScale);
    this.displacementMap = A.displacementMap;
    this.displacementScale = A.displacementScale;
    this.displacementBias = A.displacementBias;
    this.specularMap = A.specularMap;
    this.alphaMap = A.alphaMap;
    this.envMap = A.envMap;
    this.combine = A.combine;
    this.reflectivity = A.reflectivity;
    this.refractionRatio = A.refractionRatio;
    this.wireframe = A.wireframe;
    this.wireframeLinewidth = A.wireframeLinewidth;
    this.wireframeLinecap = A.wireframeLinecap;
    this.wireframeLinejoin = A.wireframeLinejoin;
    this.flatShading = A.flatShading;
    this.fog = A.fog;
    return this;
  }
}
export class MeshMatcapMaterial extends Material {
  constructor(A) {
    super();
    this.isMeshMatcapMaterial = true;
    this.defines = {
      MATCAP: "",
    };
    this.type = "MeshMatcapMaterial";
    this.color = new Color(16777215);
    this.matcap = null;
    this.map = null;
    this.bumpMap = null;
    this.bumpScale = 1;
    this.normalMap = null;
    this.normalMapType = TangentSpaceNormalMap;
    this.normalScale = new Vector2(1, 1);
    this.displacementMap = null;
    this.displacementScale = 1;
    this.displacementBias = 0;
    this.alphaMap = null;
    this.flatShading = false;
    this.fog = true;
    this.setValues(A);
  }
  copy(A) {
    super.copy(A);
    this.defines = {
      MATCAP: "",
    };
    this.color.copy(A.color);
    this.matcap = A.matcap;
    this.map = A.map;
    this.bumpMap = A.bumpMap;
    this.bumpScale = A.bumpScale;
    this.normalMap = A.normalMap;
    this.normalMapType = A.normalMapType;
    this.normalScale.copy(A.normalScale);
    this.displacementMap = A.displacementMap;
    this.displacementScale = A.displacementScale;
    this.displacementBias = A.displacementBias;
    this.alphaMap = A.alphaMap;
    this.flatShading = A.flatShading;
    this.fog = A.fog;
    return this;
  }
}
export class LineDashedMaterial extends LineBasicMaterial {
  constructor(A) {
    super();
    this.isLineDashedMaterial = true;
    this.type = "LineDashedMaterial";
    this.scale = 1;
    this.dashSize = 3;
    this.gapSize = 1;
    this.setValues(A);
  }
  copy(A) {
    super.copy(A);
    this.scale = A.scale;
    this.dashSize = A.dashSize;
    this.gapSize = A.gapSize;
    return this;
  }
}
function xg(A, e, t) {
  if (Gg(A)) {
    return new A.constructor(A.subarray(e, t !== undefined ? t : A.length));
  } else {
    return A.slice(e, t);
  }
}
function Rg(A, e, t) {
  if (!A || (!t && A.constructor === e)) {
    return A;
  } else if (typeof e.BYTES_PER_ELEMENT == "number") {
    return new e(A);
  } else {
    return Array.prototype.slice.call(A);
  }
}
function Gg(A) {
  return ArrayBuffer.isView(A) && !(A instanceof DataView);
}
function bg(A) {
  const e = A.length;
  const t = new Array(e);
  for (let A = 0; A !== e; ++A) {
    t[A] = A;
  }
  t.sort(function (e, t) {
    return A[e] - A[t];
  });
  return t;
}
function Sg(A, e, t) {
  const n = A.length;
  const i = new A.constructor(n);
  for (let r = 0, o = 0; o !== n; ++r) {
    const n = t[r] * e;
    for (let t = 0; t !== e; ++t) {
      i[o++] = A[n + t];
    }
  }
  return i;
}
function Hg(A, e, t, n) {
  let i = 1;
  let r = A[0];
  while (r !== undefined && r[n] === undefined) {
    r = A[i++];
  }
  if (r === undefined) {
    return;
  }
  let o = r[n];
  if (o !== undefined) {
    if (Array.isArray(o)) {
      do {
        o = r[n];
        if (o !== undefined) {
          e.push(r.time);
          t.push.apply(t, o);
        }
        r = A[i++];
      } while (r !== undefined);
    } else if (o.toArray !== undefined) {
      do {
        o = r[n];
        if (o !== undefined) {
          e.push(r.time);
          o.toArray(t, t.length);
        }
        r = A[i++];
      } while (r !== undefined);
    } else {
      do {
        o = r[n];
        if (o !== undefined) {
          e.push(r.time);
          t.push(o);
        }
        r = A[i++];
      } while (r !== undefined);
    }
  }
}
export const AnimationUtils = {
  arraySlice: xg,
  convertArray: Rg,
  isTypedArray: Gg,
  getKeyframeOrder: bg,
  sortedArray: Sg,
  flattenJSON: Hg,
  subclip: function (A, e, t, n, i = 30) {
    const r = A.clone();
    r.name = e;
    const o = [];
    for (let A = 0; A < r.tracks.length; ++A) {
      const e = r.tracks[A];
      const s = e.getValueSize();
      const a = [];
      const B = [];
      for (let A = 0; A < e.times.length; ++A) {
        const r = e.times[A] * i;
        if (!(r < t) && !(r >= n)) {
          a.push(e.times[A]);
          for (let t = 0; t < s; ++t) {
            B.push(e.values[A * s + t]);
          }
        }
      }
      if (a.length !== 0) {
        e.times = Rg(a, e.times.constructor);
        e.values = Rg(B, e.values.constructor);
        o.push(e);
      }
    }
    r.tracks = o;
    let s = Infinity;
    for (let A = 0; A < r.tracks.length; ++A) {
      if (s > r.tracks[A].times[0]) {
        s = r.tracks[A].times[0];
      }
    }
    for (let A = 0; A < r.tracks.length; ++A) {
      r.tracks[A].shift(s * -1);
    }
    r.resetDuration();
    return r;
  },
  makeClipAdditive: function (A, e = 0, t = A, n = 30) {
    if (n <= 0) {
      n = 30;
    }
    const i = t.tracks.length;
    const r = e / n;
    for (let e = 0; e < i; ++e) {
      const n = t.tracks[e];
      const i = n.ValueTypeName;
      if (i === "bool" || i === "string") {
        continue;
      }
      const o = A.tracks.find(function (A) {
        return A.name === n.name && A.ValueTypeName === i;
      });
      if (o === undefined) {
        continue;
      }
      let s = 0;
      const a = n.getValueSize();
      if (n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline) {
        s = a / 3;
      }
      let B = 0;
      const c = o.getValueSize();
      if (o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline) {
        B = c / 3;
      }
      const g = n.times.length - 1;
      let E;
      if (r <= n.times[0]) {
        const A = s;
        const e = a - s;
        E = xg(n.values, A, e);
      } else if (r >= n.times[g]) {
        const A = g * a + s;
        const e = A + a - s;
        E = xg(n.values, A, e);
      } else {
        const A = n.createInterpolant();
        const e = s;
        const t = a - s;
        A.evaluate(r);
        E = xg(A.resultBuffer, e, t);
      }
      if (i === "quaternion") {
        new Quaternion().fromArray(E).normalize().conjugate().toArray(E);
      }
      const Q = o.times.length;
      for (let A = 0; A < Q; ++A) {
        const e = A * c + B;
        if (i === "quaternion") {
          Quaternion.multiplyQuaternionsFlat(o.values, e, E, 0, o.values, e);
        } else {
          const A = c - B * 2;
          for (let t = 0; t < A; ++t) {
            o.values[e + t] -= E[t];
          }
        }
      }
    }
    A.blendMode = AdditiveAnimationBlendMode;
    return A;
  },
};
export class Interpolant {
  constructor(A, e, t, n) {
    this.parameterPositions = A;
    this._cachedIndex = 0;
    this.resultBuffer = n !== undefined ? n : new e.constructor(t);
    this.sampleValues = e;
    this.valueSize = t;
    this.settings = null;
    this.DefaultSettings_ = {};
  }
  evaluate(A) {
    const e = this.parameterPositions;
    let t = this._cachedIndex;
    let n = e[t];
    let i = e[t - 1];
    A: {
      e: {
        let r;
        t: {
          n: if (!(A < n)) {
            for (let r = t + 2; ;) {
              if (n === undefined) {
                if (A < i) {
                  break n;
                }
                t = e.length;
                this._cachedIndex = t;
                return this.copySampleValue_(t - 1);
              }
              if (t === r) {
                break;
              }
              i = n;
              n = e[++t];
              if (A < n) {
                break e;
              }
            }
            r = e.length;
            break t;
          }
          if (A >= i) {
            break A;
          }
          {
            const o = e[1];
            if (A < o) {
              t = 2;
              i = o;
            }
            for (let r = t - 2; ;) {
              if (i === undefined) {
                this._cachedIndex = 0;
                return this.copySampleValue_(0);
              }
              if (t === r) {
                break;
              }
              n = i;
              i = e[--t - 1];
              if (A >= i) {
                break e;
              }
            }
            r = t;
            t = 0;
          }
        }
        while (t < r) {
          const n = (t + r) >>> 1;
          if (A < e[n]) {
            r = n;
          } else {
            t = n + 1;
          }
        }
        n = e[t];
        i = e[t - 1];
        if (i === undefined) {
          this._cachedIndex = 0;
          return this.copySampleValue_(0);
        }
        if (n === undefined) {
          t = e.length;
          this._cachedIndex = t;
          return this.copySampleValue_(t - 1);
        }
      }
      this._cachedIndex = t;
      this.intervalChanged_(t, i, n);
    }
    return this.interpolate_(t, i, A, n);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(A) {
    const e = this.resultBuffer;
    const t = this.sampleValues;
    const n = this.valueSize;
    const i = A * n;
    for (let A = 0; A !== n; ++A) {
      e[A] = t[i + A];
    }
    return e;
  }
  interpolate_() {
    throw new Error("call to abstract method");
  }
  intervalChanged_() {}
}
export class CubicInterpolant extends Interpolant {
  constructor(A, e, t, n) {
    super(A, e, t, n);
    this._weightPrev = -0;
    this._offsetPrev = -0;
    this._weightNext = -0;
    this._offsetNext = -0;
    this.DefaultSettings_ = {
      endingStart: ZeroCurvatureEnding,
      endingEnd: ZeroCurvatureEnding,
    };
  }
  intervalChanged_(A, e, t) {
    const n = this.parameterPositions;
    let i = A - 2;
    let r = A + 1;
    let o = n[i];
    let s = n[r];
    if (o === undefined) {
      switch (this.getSettings_().endingStart) {
        case ZeroSlopeEnding:
          i = A;
          o = e * 2 - t;
          break;
        case WrapAroundEnding:
          i = n.length - 2;
          o = e + n[i] - n[i + 1];
          break;
        default:
          i = A;
          o = t;
      }
    }
    if (s === undefined) {
      switch (this.getSettings_().endingEnd) {
        case ZeroSlopeEnding:
          r = A;
          s = t * 2 - e;
          break;
        case WrapAroundEnding:
          r = 1;
          s = t + n[1] - n[0];
          break;
        default:
          r = A - 1;
          s = e;
      }
    }
    const a = (t - e) * 0.5;
    const B = this.valueSize;
    this._weightPrev = a / (e - o);
    this._weightNext = a / (s - t);
    this._offsetPrev = i * B;
    this._offsetNext = r * B;
  }
  interpolate_(A, e, t, n) {
    const i = this.resultBuffer;
    const r = this.sampleValues;
    const o = this.valueSize;
    const s = A * o;
    const a = s - o;
    const B = this._offsetPrev;
    const c = this._offsetNext;
    const g = this._weightPrev;
    const E = this._weightNext;
    const Q = (t - e) / (n - e);
    const u = Q * Q;
    const l = u * Q;
    const h = -g * l + g * 2 * u - g * Q;
    const w = (1 + g) * l + (-1.5 - g * 2) * u + (-0.5 + g) * Q + 1;
    const C = (-1 - E) * l + (1.5 + E) * u + Q * 0.5;
    const I = E * l - E * u;
    for (let A = 0; A !== o; ++A) {
      i[A] = h * r[B + A] + w * r[a + A] + C * r[s + A] + I * r[c + A];
    }
    return i;
  }
}
export class LinearInterpolant extends Interpolant {
  constructor(A, e, t, n) {
    super(A, e, t, n);
  }
  interpolate_(A, e, t, n) {
    const i = this.resultBuffer;
    const r = this.sampleValues;
    const o = this.valueSize;
    const s = A * o;
    const a = s - o;
    const B = (t - e) / (n - e);
    const c = 1 - B;
    for (let A = 0; A !== o; ++A) {
      i[A] = r[a + A] * c + r[s + A] * B;
    }
    return i;
  }
}
export class DiscreteInterpolant extends Interpolant {
  constructor(A, e, t, n) {
    super(A, e, t, n);
  }
  interpolate_(A) {
    return this.copySampleValue_(A - 1);
  }
}
export class KeyframeTrack {
  constructor(A, e, t, n) {
    if (A === undefined) {
      throw new Error("THREE.KeyframeTrack: track name is undefined");
    }
    if (e === undefined || e.length === 0) {
      throw new Error("THREE.KeyframeTrack: no keyframes in track named " + A);
    }
    this.name = A;
    this.times = Rg(e, this.TimeBufferType);
    this.values = Rg(t, this.ValueBufferType);
    this.setInterpolation(n || this.DefaultInterpolation);
  }
  static toJSON(A) {
    const e = A.constructor;
    let t;
    if (e.toJSON !== this.toJSON) {
      t = e.toJSON(A);
    } else {
      t = {
        name: A.name,
        times: Rg(A.times, Array),
        values: Rg(A.values, Array),
      };
      const e = A.getInterpolation();
      if (e !== A.DefaultInterpolation) {
        t.interpolation = e;
      }
    }
    t.type = A.ValueTypeName;
    return t;
  }
  InterpolantFactoryMethodDiscrete(A) {
    return new DiscreteInterpolant(
      this.times,
      this.values,
      this.getValueSize(),
      A,
    );
  }
  InterpolantFactoryMethodLinear(A) {
    return new LinearInterpolant(
      this.times,
      this.values,
      this.getValueSize(),
      A,
    );
  }
  InterpolantFactoryMethodSmooth(A) {
    return new CubicInterpolant(
      this.times,
      this.values,
      this.getValueSize(),
      A,
    );
  }
  setInterpolation(A) {
    let e;
    switch (A) {
      case InterpolateDiscrete:
        e = this.InterpolantFactoryMethodDiscrete;
        break;
      case InterpolateLinear:
        e = this.InterpolantFactoryMethodLinear;
        break;
      case InterpolateSmooth:
        e = this.InterpolantFactoryMethodSmooth;
    }
    if (e === undefined) {
      const e =
        "unsupported interpolation for " +
        this.ValueTypeName +
        " keyframe track named " +
        this.name;
      if (this.createInterpolant === undefined) {
        if (A === this.DefaultInterpolation) {
          throw new Error(e);
        }
        this.setInterpolation(this.DefaultInterpolation);
      }
      console.warn("THREE.KeyframeTrack:", e);
      return this;
    }
    this.createInterpolant = e;
    return this;
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return InterpolateDiscrete;
      case this.InterpolantFactoryMethodLinear:
        return InterpolateLinear;
      case this.InterpolantFactoryMethodSmooth:
        return InterpolateSmooth;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(A) {
    if (A !== 0) {
      const e = this.times;
      for (let t = 0, n = e.length; t !== n; ++t) {
        e[t] += A;
      }
    }
    return this;
  }
  scale(A) {
    if (A !== 1) {
      const e = this.times;
      for (let t = 0, n = e.length; t !== n; ++t) {
        e[t] *= A;
      }
    }
    return this;
  }
  trim(A, e) {
    const t = this.times;
    const n = t.length;
    let i = 0;
    let r = n - 1;
    while (i !== n && t[i] < A) {
      ++i;
    }
    while (r !== -1 && t[r] > e) {
      --r;
    }
    ++r;
    if (i !== 0 || r !== n) {
      if (i >= r) {
        r = Math.max(r, 1);
        i = r - 1;
      }
      const A = this.getValueSize();
      this.times = xg(t, i, r);
      this.values = xg(this.values, i * A, r * A);
    }
    return this;
  }
  validate() {
    let A = true;
    const e = this.getValueSize();
    if (e - Math.floor(e) != 0) {
      console.error("THREE.KeyframeTrack: Invalid value size in track.", this);
      A = false;
    }
    const t = this.times;
    const n = this.values;
    const i = t.length;
    if (i === 0) {
      console.error("THREE.KeyframeTrack: Track is empty.", this);
      A = false;
    }
    let r = null;
    for (let e = 0; e !== i; e++) {
      const n = t[e];
      if (typeof n == "number" && isNaN(n)) {
        console.error(
          "THREE.KeyframeTrack: Time is not a valid number.",
          this,
          e,
          n,
        );
        A = false;
        break;
      }
      if (r !== null && r > n) {
        console.error("THREE.KeyframeTrack: Out of order keys.", this, e, n, r);
        A = false;
        break;
      }
      r = n;
    }
    if (n !== undefined && Gg(n)) {
      for (let e = 0, t = n.length; e !== t; ++e) {
        const t = n[e];
        if (isNaN(t)) {
          console.error(
            "THREE.KeyframeTrack: Value is not a valid number.",
            this,
            e,
            t,
          );
          A = false;
          break;
        }
      }
    }
    return A;
  }
  optimize() {
    const A = xg(this.times);
    const e = xg(this.values);
    const t = this.getValueSize();
    const n = this.getInterpolation() === InterpolateSmooth;
    const i = A.length - 1;
    let r = 1;
    for (let o = 1; o < i; ++o) {
      let i = false;
      const s = A[o];
      if (s !== A[o + 1] && (o !== 1 || s !== A[0])) {
        if (n) {
          i = true;
        } else {
          const A = o * t;
          const n = A - t;
          const r = A + t;
          for (let o = 0; o !== t; ++o) {
            const t = e[A + o];
            if (t !== e[n + o] || t !== e[r + o]) {
              i = true;
              break;
            }
          }
        }
      }
      if (i) {
        if (o !== r) {
          A[r] = A[o];
          const n = o * t;
          const i = r * t;
          for (let A = 0; A !== t; ++A) {
            e[i + A] = e[n + A];
          }
        }
        ++r;
      }
    }
    if (i > 0) {
      A[r] = A[i];
      for (let A = i * t, n = r * t, o = 0; o !== t; ++o) {
        e[n + o] = e[A + o];
      }
      ++r;
    }
    if (r !== A.length) {
      this.times = xg(A, 0, r);
      this.values = xg(e, 0, r * t);
    } else {
      this.times = A;
      this.values = e;
    }
    return this;
  }
  clone() {
    const A = xg(this.times, 0);
    const e = xg(this.values, 0);
    const t = new (0, this.constructor)(this.name, A, e);
    t.createInterpolant = this.createInterpolant;
    return t;
  }
}
KeyframeTrack.prototype.TimeBufferType = Float32Array;
KeyframeTrack.prototype.ValueBufferType = Float32Array;
KeyframeTrack.prototype.DefaultInterpolation = InterpolateLinear;
export class BooleanKeyframeTrack extends KeyframeTrack {}
BooleanKeyframeTrack.prototype.ValueTypeName = "bool";
BooleanKeyframeTrack.prototype.ValueBufferType = Array;
BooleanKeyframeTrack.prototype.DefaultInterpolation = InterpolateDiscrete;
BooleanKeyframeTrack.prototype.InterpolantFactoryMethodLinear = undefined;
BooleanKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = undefined;
export class ColorKeyframeTrack extends KeyframeTrack {}
ColorKeyframeTrack.prototype.ValueTypeName = "color";
export class NumberKeyframeTrack extends KeyframeTrack {}
NumberKeyframeTrack.prototype.ValueTypeName = "number";
export class QuaternionLinearInterpolant extends Interpolant {
  constructor(A, e, t, n) {
    super(A, e, t, n);
  }
  interpolate_(A, e, t, n) {
    const i = this.resultBuffer;
    const r = this.sampleValues;
    const o = this.valueSize;
    const s = (t - e) / (n - e);
    let a = A * o;
    for (let A = a + o; a !== A; a += 4) {
      Quaternion.slerpFlat(i, 0, r, a - o, r, a, s);
    }
    return i;
  }
}
export class QuaternionKeyframeTrack extends KeyframeTrack {
  InterpolantFactoryMethodLinear(A) {
    return new QuaternionLinearInterpolant(
      this.times,
      this.values,
      this.getValueSize(),
      A,
    );
  }
}
QuaternionKeyframeTrack.prototype.ValueTypeName = "quaternion";
QuaternionKeyframeTrack.prototype.DefaultInterpolation = InterpolateLinear;
QuaternionKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = undefined;
export class StringKeyframeTrack extends KeyframeTrack {}
StringKeyframeTrack.prototype.ValueTypeName = "string";
StringKeyframeTrack.prototype.ValueBufferType = Array;
StringKeyframeTrack.prototype.DefaultInterpolation = InterpolateDiscrete;
StringKeyframeTrack.prototype.InterpolantFactoryMethodLinear = undefined;
StringKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = undefined;
export class VectorKeyframeTrack extends KeyframeTrack {}
VectorKeyframeTrack.prototype.ValueTypeName = "vector";
export class AnimationClip {
  constructor(A, e = -1, t, n = NormalAnimationBlendMode) {
    this.name = A;
    this.tracks = t;
    this.duration = e;
    this.blendMode = n;
    this.uuid = bt();
    if (this.duration < 0) {
      this.resetDuration();
    }
  }
  static parse(A) {
    const e = [];
    const t = A.tracks;
    const n = 1 / (A.fps || 1);
    for (let A = 0, i = t.length; A !== i; ++A) {
      e.push(qg(t[A]).scale(n));
    }
    const i = new this(A.name, A.duration, e, A.blendMode);
    i.uuid = A.uuid;
    return i;
  }
  static toJSON(A) {
    const e = [];
    const t = A.tracks;
    const n = {
      name: A.name,
      duration: A.duration,
      tracks: e,
      uuid: A.uuid,
      blendMode: A.blendMode,
    };
    for (let A = 0, n = t.length; A !== n; ++A) {
      e.push(KeyframeTrack.toJSON(t[A]));
    }
    return n;
  }
  static CreateFromMorphTargetSequence(A, e, t, n) {
    const i = e.length;
    const r = [];
    for (let A = 0; A < i; A++) {
      let o = [];
      let s = [];
      o.push((A + i - 1) % i, A, (A + 1) % i);
      s.push(0, 1, 0);
      const a = bg(o);
      o = Sg(o, 1, a);
      s = Sg(s, 1, a);
      if (!n && o[0] === 0) {
        o.push(i);
        s.push(s[0]);
      }
      r.push(
        new NumberKeyframeTrack(
          ".morphTargetInfluences[" + e[A].name + "]",
          o,
          s,
        ).scale(1 / t),
      );
    }
    return new this(A, -1, r);
  }
  static findByName(A, e) {
    let t = A;
    if (!Array.isArray(A)) {
      const e = A;
      t = (e.geometry && e.geometry.animations) || e.animations;
    }
    for (let A = 0; A < t.length; A++) {
      if (t[A].name === e) {
        return t[A];
      }
    }
    return null;
  }
  static CreateClipsFromMorphTargetSequences(A, e, t) {
    const n = {};
    const i = /^([\w-]*?)([\d]+)$/;
    for (let e = 0, t = A.length; e < t; e++) {
      const t = A[e];
      const r = t.name.match(i);
      if (r && r.length > 1) {
        const A = r[1];
        let e = n[A];
        if (!e) {
          n[A] = e = [];
        }
        e.push(t);
      }
    }
    const r = [];
    for (const A in n) {
      r.push(this.CreateFromMorphTargetSequence(A, n[A], e, t));
    }
    return r;
  }
  static parseAnimation(A, e) {
    if (!A) {
      console.error("THREE.AnimationClip: No animation in JSONLoader data.");
      return null;
    }
    const t = function (A, e, t, n, i) {
      if (t.length !== 0) {
        const r = [];
        const o = [];
        Hg(t, r, o, n);
        if (r.length !== 0) {
          i.push(new A(e, r, o));
        }
      }
    };
    const n = [];
    const i = A.name || "default";
    const r = A.fps || 30;
    const o = A.blendMode;
    let s = A.length || -1;
    const a = A.hierarchy || [];
    for (let A = 0; A < a.length; A++) {
      const i = a[A].keys;
      if (i && i.length !== 0) {
        if (i[0].morphTargets) {
          const A = {};
          let e;
          for (e = 0; e < i.length; e++) {
            if (i[e].morphTargets) {
              for (let t = 0; t < i[e].morphTargets.length; t++) {
                A[i[e].morphTargets[t]] = -1;
              }
            }
          }
          for (const t in A) {
            const A = [];
            const r = [];
            for (let n = 0; n !== i[e].morphTargets.length; ++n) {
              const n = i[e];
              A.push(n.time);
              r.push(n.morphTarget === t ? 1 : 0);
            }
            n.push(
              new NumberKeyframeTrack(".morphTargetInfluence[" + t + "]", A, r),
            );
          }
          s = A.length * r;
        } else {
          const r = ".bones[" + e[A].name + "]";
          t(VectorKeyframeTrack, r + ".position", i, "pos", n);
          t(QuaternionKeyframeTrack, r + ".quaternion", i, "rot", n);
          t(VectorKeyframeTrack, r + ".scale", i, "scl", n);
        }
      }
    }
    if (n.length === 0) {
      return null;
    }
    return new this(i, s, n, o);
  }
  resetDuration() {
    let A = 0;
    for (let e = 0, t = this.tracks.length; e !== t; ++e) {
      const t = this.tracks[e];
      A = Math.max(A, t.times[t.times.length - 1]);
    }
    this.duration = A;
    return this;
  }
  trim() {
    for (let A = 0; A < this.tracks.length; A++) {
      this.tracks[A].trim(0, this.duration);
    }
    return this;
  }
  validate() {
    let A = true;
    for (let e = 0; e < this.tracks.length; e++) {
      A = A && this.tracks[e].validate();
    }
    return A;
  }
  optimize() {
    for (let A = 0; A < this.tracks.length; A++) {
      this.tracks[A].optimize();
    }
    return this;
  }
  clone() {
    const A = [];
    for (let e = 0; e < this.tracks.length; e++) {
      A.push(this.tracks[e].clone());
    }
    return new this.constructor(this.name, this.duration, A, this.blendMode);
  }
  toJSON() {
    return this.constructor.toJSON(this);
  }
}
function qg(A) {
  if (A.type === undefined) {
    throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");
  }
  const e = (function (A) {
    switch (A.toLowerCase()) {
      case "scalar":
      case "double":
      case "float":
      case "number":
      case "integer":
        return NumberKeyframeTrack;
      case "vector":
      case "vector2":
      case "vector3":
      case "vector4":
        return VectorKeyframeTrack;
      case "color":
        return ColorKeyframeTrack;
      case "quaternion":
        return QuaternionKeyframeTrack;
      case "bool":
      case "boolean":
        return BooleanKeyframeTrack;
      case "string":
        return StringKeyframeTrack;
    }
    throw new Error("THREE.KeyframeTrack: Unsupported typeName: " + A);
  })(A.type);
  if (A.times === undefined) {
    const e = [];
    const t = [];
    Hg(A.keys, e, t, "value");
    A.times = e;
    A.values = t;
  }
  if (e.parse !== undefined) {
    return e.parse(A);
  } else {
    return new e(A.name, A.times, A.values, A.interpolation);
  }
}
export const Cache = {
  enabled: false,
  files: {},
  add: function (A, e) {
    if (this.enabled !== false) {
      this.files[A] = e;
    }
  },
  get: function (A) {
    if (this.enabled !== false) {
      return this.files[A];
    }
  },
  remove: function (A) {
    delete this.files[A];
  },
  clear: function () {
    this.files = {};
  },
};
export class LoadingManager {
  constructor(A, e, t) {
    const n = this;
    let i = false;
    let r = 0;
    let o = 0;
    let s = undefined;
    const a = [];
    this.onStart = undefined;
    this.onLoad = A;
    this.onProgress = e;
    this.onError = t;
    this.itemStart = function (A) {
      o++;
      if (i === false && n.onStart !== undefined) {
        n.onStart(A, r, o);
      }
      i = true;
    };
    this.itemEnd = function (A) {
      r++;
      if (n.onProgress !== undefined) {
        n.onProgress(A, r, o);
      }
      if (r === o) {
        i = false;
        if (n.onLoad !== undefined) {
          n.onLoad();
        }
      }
    };
    this.itemError = function (A) {
      if (n.onError !== undefined) {
        n.onError(A);
      }
    };
    this.resolveURL = function (A) {
      if (s) {
        return s(A);
      } else {
        return A;
      }
    };
    this.setURLModifier = function (A) {
      s = A;
      return this;
    };
    this.addHandler = function (A, e) {
      a.push(A, e);
      return this;
    };
    this.removeHandler = function (A) {
      const e = a.indexOf(A);
      if (e !== -1) {
        a.splice(e, 2);
      }
      return this;
    };
    this.getHandler = function (A) {
      for (let e = 0, t = a.length; e < t; e += 2) {
        const t = a[e];
        const n = a[e + 1];
        if (t.global) {
          t.lastIndex = 0;
        }
        if (t.test(A)) {
          return n;
        }
      }
      return null;
    };
  }
}
export const DefaultLoadingManager = new LoadingManager();
export class Loader {
  constructor(A) {
    this.manager = A !== undefined ? A : DefaultLoadingManager;
    this.crossOrigin = "anonymous";
    this.withCredentials = false;
    this.path = "";
    this.resourcePath = "";
    this.requestHeader = {};
  }
  load() {}
  loadAsync(A, e) {
    const t = this;
    return new Promise(function (n, i) {
      t.load(A, n, e, i);
    });
  }
  parse() {}
  setCrossOrigin(A) {
    this.crossOrigin = A;
    return this;
  }
  setWithCredentials(A) {
    this.withCredentials = A;
    return this;
  }
  setPath(A) {
    this.path = A;
    return this;
  }
  setResourcePath(A) {
    this.resourcePath = A;
    return this;
  }
  setRequestHeader(A) {
    this.requestHeader = A;
    return this;
  }
}
const nE = {};
class iE extends Error {
  constructor(A, e) {
    super(A);
    this.response = e;
  }
}
export class FileLoader extends Loader {
  constructor(A) {
    super(A);
  }
  load(A = "", e, t, n) {
    if (this.path !== undefined) {
      A = this.path + A;
    }
    A = this.manager.resolveURL(A);
    const i = Cache.get(A);
    if (i !== undefined) {
      this.manager.itemStart(A);
      setTimeout(() => {
        if (e) {
          e(i);
        }
        this.manager.itemEnd(A);
      }, 0);
      return i;
    }
    if (nE[A] !== undefined) {
      nE[A].push({
        onLoad: e,
        onProgress: t,
        onError: n,
      });
      return;
    }
    nE[A] = [];
    nE[A].push({
      onLoad: e,
      onProgress: t,
      onError: n,
    });
    const r = new Request(A, {
      headers: new Headers(this.requestHeader),
      credentials: this.withCredentials ? "include" : "same-origin",
    });
    const o = this.mimeType;
    const s = this.responseType;
    fetch(r)
      .then((e) => {
        if (e.status === 200 || e.status === 0) {
          if (e.status === 0) {
            console.warn("THREE.FileLoader: HTTP Status 0 received.");
          }
          if (
            typeof ReadableStream == "undefined" ||
            e.body === undefined ||
            e.body.getReader === undefined
          ) {
            return e;
          }
          const t = nE[A];
          const n = e.body.getReader();
          const i =
            e.headers.get("Content-Length") || e.headers.get("X-File-Size");
          const r = i ? parseInt(i) : 0;
          const o = r !== 0;
          let s = 0;
          const a = new ReadableStream({
            start(A) {
              (function e() {
                n.read().then((n) => {
                  let i = n.done;
                  let a = n.value;
                  if (i) {
                    A.close();
                  } else {
                    s += a.byteLength;
                    const n = new ProgressEvent("progress", {
                      lengthComputable: o,
                      loaded: s,
                      total: r,
                    });
                    for (let A = 0, e = t.length; A < e; A++) {
                      const e = t[A];
                      if (e.onProgress) {
                        e.onProgress(n);
                      }
                    }
                    A.enqueue(a);
                    e();
                  }
                });
              })();
            },
          });
          return new Response(a);
        }
        throw new iE(
          `fetch for "${e.url}" responded with ${e.status}: ${e.statusText}`,
          e,
        );
      })
      .then((A) => {
        switch (s) {
          case "arraybuffer":
            return A.arrayBuffer();
          case "blob":
            return A.blob();
          case "document":
            return A.text().then((A) => new DOMParser().parseFromString(A, o));
          case "json":
            return A.json();
          default:
            if (o === undefined) {
              return A.text();
            }
            {
              const e = /charset="?([^;"\s]*)"?/i.exec(o);
              const t = e && e[1] ? e[1].toLowerCase() : undefined;
              const n = new TextDecoder(t);
              return A.arrayBuffer().then((A) => n.decode(A));
            }
        }
      })
      .then((e) => {
        Cache.add(A, e);
        const t = nE[A];
        delete nE[A];
        for (let A = 0, n = t.length; A < n; A++) {
          const n = t[A];
          if (n.onLoad) {
            n.onLoad(e);
          }
        }
      })
      .catch((e) => {
        const t = nE[A];
        if (t === undefined) {
          this.manager.itemError(A);
          throw e;
        }
        delete nE[A];
        for (let A = 0, n = t.length; A < n; A++) {
          const n = t[A];
          if (n.onError) {
            n.onError(e);
          }
        }
        this.manager.itemError(A);
      })
      .finally(() => {
        this.manager.itemEnd(A);
      });
    this.manager.itemStart(A);
  }
  setResponseType(A) {
    this.responseType = A;
    return this;
  }
  setMimeType(A) {
    this.mimeType = A;
    return this;
  }
}
export class AnimationLoader extends Loader {
  constructor(A) {
    super(A);
  }
  load(A, e, t, n) {
    const i = this;
    const r = new FileLoader(this.manager);
    r.setPath(this.path);
    r.setRequestHeader(this.requestHeader);
    r.setWithCredentials(this.withCredentials);
    r.load(
      A,
      function (t) {
        try {
          e(i.parse(JSON.parse(t)));
        } catch (e) {
          if (n) {
            n(e);
          } else {
            console.error(e);
          }
          i.manager.itemError(A);
        }
      },
      t,
      n,
    );
  }
  parse(A) {
    const e = [];
    for (let t = 0; t < A.length; t++) {
      const n = AnimationClip.parse(A[t]);
      e.push(n);
    }
    return e;
  }
}
export class CompressedTextureLoader extends Loader {
  constructor(A) {
    super(A);
  }
  load(A, e, t, n) {
    const i = this;
    const r = [];
    const o = new CompressedTexture();
    const s = new FileLoader(this.manager);
    s.setPath(this.path);
    s.setResponseType("arraybuffer");
    s.setRequestHeader(this.requestHeader);
    s.setWithCredentials(i.withCredentials);
    let a = 0;
    function B(B) {
      s.load(
        A[B],
        function (A) {
          const t = i.parse(A, true);
          r[B] = {
            width: t.width,
            height: t.height,
            format: t.format,
            mipmaps: t.mipmaps,
          };
          a += 1;
          if (a === 6) {
            if (t.mipmapCount === 1) {
              o.minFilter = LinearFilter;
            }
            o.image = r;
            o.format = t.format;
            o.needsUpdate = true;
            if (e) {
              e(o);
            }
          }
        },
        t,
        n,
      );
    }
    if (Array.isArray(A)) {
      for (let e = 0, t = A.length; e < t; ++e) {
        B(e);
      }
    } else {
      s.load(
        A,
        function (A) {
          const t = i.parse(A, true);
          if (t.isCubemap) {
            const A = t.mipmaps.length / t.mipmapCount;
            for (let e = 0; e < A; e++) {
              r[e] = {
                mipmaps: [],
              };
              for (let A = 0; A < t.mipmapCount; A++) {
                r[e].mipmaps.push(t.mipmaps[e * t.mipmapCount + A]);
                r[e].format = t.format;
                r[e].width = t.width;
                r[e].height = t.height;
              }
            }
            o.image = r;
          } else {
            o.image.width = t.width;
            o.image.height = t.height;
            o.mipmaps = t.mipmaps;
          }
          if (t.mipmapCount === 1) {
            o.minFilter = LinearFilter;
          }
          o.format = t.format;
          o.needsUpdate = true;
          if (e) {
            e(o);
          }
        },
        t,
        n,
      );
    }
    return o;
  }
}
export class ImageLoader extends Loader {
  constructor(A) {
    super(A);
  }
  load(A, e, t, n) {
    if (this.path !== undefined) {
      A = this.path + A;
    }
    A = this.manager.resolveURL(A);
    const i = this;
    const r = Cache.get(A);
    if (r !== undefined) {
      i.manager.itemStart(A);
      setTimeout(function () {
        if (e) {
          e(r);
        }
        i.manager.itemEnd(A);
      }, 0);
      return r;
    }
    const o = Zt("img");
    function s() {
      B();
      Cache.add(A, this);
      if (e) {
        e(this);
      }
      i.manager.itemEnd(A);
    }
    function a(e) {
      B();
      if (n) {
        n(e);
      }
      i.manager.itemError(A);
      i.manager.itemEnd(A);
    }
    function B() {
      o.removeEventListener("load", s, false);
      o.removeEventListener("error", a, false);
    }
    o.addEventListener("load", s, false);
    o.addEventListener("error", a, false);
    if (A.slice(0, 5) !== "data:" && this.crossOrigin !== undefined) {
      o.crossOrigin = this.crossOrigin;
    }
    i.manager.itemStart(A);
    o.src = A;
    return o;
  }
}
export class CubeTextureLoader extends Loader {
  constructor(A) {
    super(A);
  }
  load(A, e, t, n) {
    const i = new CubeTexture();
    i.colorSpace = SRGBColorSpace;
    const r = new ImageLoader(this.manager);
    r.setCrossOrigin(this.crossOrigin);
    r.setPath(this.path);
    let o = 0;
    function s(t) {
      r.load(
        A[t],
        function (A) {
          i.images[t] = A;
          o++;
          if (o === 6) {
            i.needsUpdate = true;
            if (e) {
              e(i);
            }
          }
        },
        undefined,
        n,
      );
    }
    for (let e = 0; e < A.length; ++e) {
      s(e);
    }
    return i;
  }
}
export class DataTextureLoader extends Loader {
  constructor(A) {
    super(A);
  }
  load(A, e, t, n) {
    const i = this;
    const r = new DataTexture();
    const o = new FileLoader(this.manager);
    o.setResponseType("arraybuffer");
    o.setRequestHeader(this.requestHeader);
    o.setPath(this.path);
    o.setWithCredentials(i.withCredentials);
    o.load(
      A,
      function (A) {
        const t = i.parse(A);
        if (t) {
          if (t.image !== undefined) {
            r.image = t.image;
          } else if (t.data !== undefined) {
            r.image.width = t.width;
            r.image.height = t.height;
            r.image.data = t.data;
          }
          r.wrapS = t.wrapS !== undefined ? t.wrapS : ClampToEdgeWrapping;
          r.wrapT = t.wrapT !== undefined ? t.wrapT : ClampToEdgeWrapping;
          r.magFilter = t.magFilter !== undefined ? t.magFilter : LinearFilter;
          r.minFilter = t.minFilter !== undefined ? t.minFilter : LinearFilter;
          r.anisotropy = t.anisotropy !== undefined ? t.anisotropy : 1;
          if (t.colorSpace !== undefined) {
            r.colorSpace = t.colorSpace;
          } else if (t.encoding !== undefined) {
            r.encoding = t.encoding;
          }
          if (t.flipY !== undefined) {
            r.flipY = t.flipY;
          }
          if (t.format !== undefined) {
            r.format = t.format;
          }
          if (t.type !== undefined) {
            r.type = t.type;
          }
          if (t.mipmaps !== undefined) {
            r.mipmaps = t.mipmaps;
            r.minFilter = LinearMipmapLinearFilter;
          }
          if (t.mipmapCount === 1) {
            r.minFilter = LinearFilter;
          }
          if (t.generateMipmaps !== undefined) {
            r.generateMipmaps = t.generateMipmaps;
          }
          r.needsUpdate = true;
          if (e) {
            e(r, t);
          }
        }
      },
      t,
      n,
    );
    return r;
  }
}
export class TextureLoader extends Loader {
  constructor(A) {
    super(A);
  }
  load(A, e, t, n) {
    const i = new Texture();
    const r = new ImageLoader(this.manager);
    r.setCrossOrigin(this.crossOrigin);
    r.setPath(this.path);
    r.load(
      A,
      function (A) {
        i.image = A;
        i.needsUpdate = true;
        if (e !== undefined) {
          e(i);
        }
      },
      t,
      n,
    );
    return i;
  }
}
export class Light extends Object3D {
  constructor(A, e = 1) {
    super();
    this.isLight = true;
    this.type = "Light";
    this.color = new Color(A);
    this.intensity = e;
  }
  dispose() {}
  copy(A, e) {
    super.copy(A, e);
    this.color.copy(A.color);
    this.intensity = A.intensity;
    return this;
  }
  toJSON(A) {
    const e = super.toJSON(A);
    e.object.color = this.color.getHex();
    e.object.intensity = this.intensity;
    if (this.groundColor !== undefined) {
      e.object.groundColor = this.groundColor.getHex();
    }
    if (this.distance !== undefined) {
      e.object.distance = this.distance;
    }
    if (this.angle !== undefined) {
      e.object.angle = this.angle;
    }
    if (this.decay !== undefined) {
      e.object.decay = this.decay;
    }
    if (this.penumbra !== undefined) {
      e.object.penumbra = this.penumbra;
    }
    if (this.shadow !== undefined) {
      e.object.shadow = this.shadow.toJSON();
    }
    return e;
  }
}
export class HemisphereLight extends Light {
  constructor(A, e, t) {
    super(A, t);
    this.isHemisphereLight = true;
    this.type = "HemisphereLight";
    this.position.copy(Object3D.DEFAULT_UP);
    this.updateMatrix();
    this.groundColor = new Color(e);
  }
  copy(A, e) {
    super.copy(A, e);
    this.groundColor.copy(A.groundColor);
    return this;
  }
}
const uE = new Matrix4();
const lE = new Vector3();
const hE = new Vector3();
class wE {
  constructor(A) {
    this.camera = A;
    this.bias = 0;
    this.normalBias = 0;
    this.radius = 1;
    this.blurSamples = 8;
    this.mapSize = new Vector2(512, 512);
    this.map = null;
    this.mapPass = null;
    this.matrix = new Matrix4();
    this.autoUpdate = true;
    this.needsUpdate = false;
    this._frustum = new Frustum();
    this._frameExtents = new Vector2(1, 1);
    this._viewportCount = 1;
    this._viewports = [new Vector4(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(A) {
    const e = this.camera;
    const t = this.matrix;
    lE.setFromMatrixPosition(A.matrixWorld);
    e.position.copy(lE);
    hE.setFromMatrixPosition(A.target.matrixWorld);
    e.lookAt(hE);
    e.updateMatrixWorld();
    uE.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse);
    this._frustum.setFromProjectionMatrix(uE);
    t.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
    t.multiply(uE);
  }
  getViewport(A) {
    return this._viewports[A];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    if (this.map) {
      this.map.dispose();
    }
    if (this.mapPass) {
      this.mapPass.dispose();
    }
  }
  copy(A) {
    this.camera = A.camera.clone();
    this.bias = A.bias;
    this.radius = A.radius;
    this.mapSize.copy(A.mapSize);
    return this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const A = {};
    if (this.bias !== 0) {
      A.bias = this.bias;
    }
    if (this.normalBias !== 0) {
      A.normalBias = this.normalBias;
    }
    if (this.radius !== 1) {
      A.radius = this.radius;
    }
    if (this.mapSize.x !== 512 || this.mapSize.y !== 512) {
      A.mapSize = this.mapSize.toArray();
    }
    A.camera = this.camera.toJSON(false).object;
    delete A.camera.matrix;
    return A;
  }
}
class CE extends wE {
  constructor() {
    super(new PerspectiveCamera(50, 1, 0.5, 500));
    this.isSpotLightShadow = true;
    this.focus = 1;
  }
  updateMatrices(A) {
    const e = this.camera;
    const t = Gt * 2 * A.angle * this.focus;
    const n = this.mapSize.width / this.mapSize.height;
    const i = A.distance || e.far;
    if (t !== e.fov || n !== e.aspect || i !== e.far) {
      e.fov = t;
      e.aspect = n;
      e.far = i;
      e.updateProjectionMatrix();
    }
    super.updateMatrices(A);
  }
  copy(A) {
    super.copy(A);
    this.focus = A.focus;
    return this;
  }
}
export class SpotLight extends Light {
  constructor(A, e, t = 0, n = Math.PI / 3, i = 0, r = 2) {
    super(A, e);
    this.isSpotLight = true;
    this.type = "SpotLight";
    this.position.copy(Object3D.DEFAULT_UP);
    this.updateMatrix();
    this.target = new Object3D();
    this.distance = t;
    this.angle = n;
    this.penumbra = i;
    this.decay = r;
    this.map = null;
    this.shadow = new CE();
  }
  get power() {
    return this.intensity * Math.PI;
  }
  set power(A) {
    this.intensity = A / Math.PI;
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(A, e) {
    super.copy(A, e);
    this.distance = A.distance;
    this.angle = A.angle;
    this.penumbra = A.penumbra;
    this.decay = A.decay;
    this.target = A.target.clone();
    this.shadow = A.shadow.clone();
    return this;
  }
}
const ME = new Matrix4();
const dE = new Vector3();
const pE = new Vector3();
class mE extends wE {
  constructor() {
    super(new PerspectiveCamera(90, 1, 0.5, 500));
    this.isPointLightShadow = true;
    this._frameExtents = new Vector2(4, 2);
    this._viewportCount = 6;
    this._viewports = [
      new Vector4(2, 1, 1, 1),
      new Vector4(0, 1, 1, 1),
      new Vector4(3, 1, 1, 1),
      new Vector4(1, 1, 1, 1),
      new Vector4(3, 0, 1, 1),
      new Vector4(1, 0, 1, 1),
    ];
    this._cubeDirections = [
      new Vector3(1, 0, 0),
      new Vector3(-1, 0, 0),
      new Vector3(0, 0, 1),
      new Vector3(0, 0, -1),
      new Vector3(0, 1, 0),
      new Vector3(0, -1, 0),
    ];
    this._cubeUps = [
      new Vector3(0, 1, 0),
      new Vector3(0, 1, 0),
      new Vector3(0, 1, 0),
      new Vector3(0, 1, 0),
      new Vector3(0, 0, 1),
      new Vector3(0, 0, -1),
    ];
  }
  updateMatrices(A, e = 0) {
    const t = this.camera;
    const n = this.matrix;
    const i = A.distance || t.far;
    if (i !== t.far) {
      t.far = i;
      t.updateProjectionMatrix();
    }
    dE.setFromMatrixPosition(A.matrixWorld);
    t.position.copy(dE);
    pE.copy(t.position);
    pE.add(this._cubeDirections[e]);
    t.up.copy(this._cubeUps[e]);
    t.lookAt(pE);
    t.updateMatrixWorld();
    n.makeTranslation(-dE.x, -dE.y, -dE.z);
    ME.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse);
    this._frustum.setFromProjectionMatrix(ME);
  }
}
export class PointLight extends Light {
  constructor(A, e, t = 0, n = 2) {
    super(A, e);
    this.isPointLight = true;
    this.type = "PointLight";
    this.distance = t;
    this.decay = n;
    this.shadow = new mE();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(A) {
    this.intensity = A / (Math.PI * 4);
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(A, e) {
    super.copy(A, e);
    this.distance = A.distance;
    this.decay = A.decay;
    this.shadow = A.shadow.clone();
    return this;
  }
}
class FE extends wE {
  constructor() {
    super(new OrthographicCamera(-5, 5, 5, -5, 0.5, 500));
    this.isDirectionalLightShadow = true;
  }
}
export class DirectionalLight extends Light {
  constructor(A, e) {
    super(A, e);
    this.isDirectionalLight = true;
    this.type = "DirectionalLight";
    this.position.copy(Object3D.DEFAULT_UP);
    this.updateMatrix();
    this.target = new Object3D();
    this.shadow = new FE();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(A) {
    super.copy(A);
    this.target = A.target.clone();
    this.shadow = A.shadow.clone();
    return this;
  }
}
export class AmbientLight extends Light {
  constructor(A, e) {
    super(A, e);
    this.isAmbientLight = true;
    this.type = "AmbientLight";
  }
}
export class RectAreaLight extends Light {
  constructor(A, e, t = 10, n = 10) {
    super(A, e);
    this.isRectAreaLight = true;
    this.type = "RectAreaLight";
    this.width = t;
    this.height = n;
  }
  get power() {
    return this.intensity * this.width * this.height * Math.PI;
  }
  set power(A) {
    this.intensity = A / (this.width * this.height * Math.PI);
  }
  copy(A) {
    super.copy(A);
    this.width = A.width;
    this.height = A.height;
    return this;
  }
  toJSON(A) {
    const e = super.toJSON(A);
    e.object.width = this.width;
    e.object.height = this.height;
    return e;
  }
}
export class SphericalHarmonics3 {
  constructor() {
    this.isSphericalHarmonics3 = true;
    this.coefficients = [];
    for (let A = 0; A < 9; A++) {
      this.coefficients.push(new Vector3());
    }
  }
  set(A) {
    for (let e = 0; e < 9; e++) {
      this.coefficients[e].copy(A[e]);
    }
    return this;
  }
  zero() {
    for (let A = 0; A < 9; A++) {
      this.coefficients[A].set(0, 0, 0);
    }
    return this;
  }
  getAt(A, e) {
    const t = A.x;
    const n = A.y;
    const i = A.z;
    const r = this.coefficients;
    e.copy(r[0]).multiplyScalar(0.282095);
    e.addScaledVector(r[1], n * 0.488603);
    e.addScaledVector(r[2], i * 0.488603);
    e.addScaledVector(r[3], t * 0.488603);
    e.addScaledVector(r[4], t * n * 1.092548);
    e.addScaledVector(r[5], n * i * 1.092548);
    e.addScaledVector(r[6], (i * 3 * i - 1) * 0.315392);
    e.addScaledVector(r[7], t * i * 1.092548);
    e.addScaledVector(r[8], (t * t - n * n) * 0.546274);
    return e;
  }
  getIrradianceAt(A, e) {
    const t = A.x;
    const n = A.y;
    const i = A.z;
    const r = this.coefficients;
    e.copy(r[0]).multiplyScalar(0.886227);
    e.addScaledVector(r[1], n * 1.023328);
    e.addScaledVector(r[2], i * 1.023328);
    e.addScaledVector(r[3], t * 1.023328);
    e.addScaledVector(r[4], t * 0.858086 * n);
    e.addScaledVector(r[5], n * 0.858086 * i);
    e.addScaledVector(r[6], i * 0.743125 * i - 0.247708);
    e.addScaledVector(r[7], t * 0.858086 * i);
    e.addScaledVector(r[8], (t * t - n * n) * 0.429043);
    return e;
  }
  add(A) {
    for (let e = 0; e < 9; e++) {
      this.coefficients[e].add(A.coefficients[e]);
    }
    return this;
  }
  addScaledSH(A, e) {
    for (let t = 0; t < 9; t++) {
      this.coefficients[t].addScaledVector(A.coefficients[t], e);
    }
    return this;
  }
  scale(A) {
    for (let e = 0; e < 9; e++) {
      this.coefficients[e].multiplyScalar(A);
    }
    return this;
  }
  lerp(A, e) {
    for (let t = 0; t < 9; t++) {
      this.coefficients[t].lerp(A.coefficients[t], e);
    }
    return this;
  }
  equals(A) {
    for (let e = 0; e < 9; e++) {
      if (!this.coefficients[e].equals(A.coefficients[e])) {
        return false;
      }
    }
    return true;
  }
  copy(A) {
    return this.set(A.coefficients);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  fromArray(A, e = 0) {
    const t = this.coefficients;
    for (let n = 0; n < 9; n++) {
      t[n].fromArray(A, e + n * 3);
    }
    return this;
  }
  toArray(A = [], e = 0) {
    const t = this.coefficients;
    for (let n = 0; n < 9; n++) {
      t[n].toArray(A, e + n * 3);
    }
    return A;
  }
  static getBasisAt(A, e) {
    const t = A.x;
    const n = A.y;
    const i = A.z;
    e[0] = 0.282095;
    e[1] = n * 0.488603;
    e[2] = i * 0.488603;
    e[3] = t * 0.488603;
    e[4] = t * 1.092548 * n;
    e[5] = n * 1.092548 * i;
    e[6] = (i * 3 * i - 1) * 0.315392;
    e[7] = t * 1.092548 * i;
    e[8] = (t * t - n * n) * 0.546274;
  }
}
export class LightProbe extends Light {
  constructor(A = new SphericalHarmonics3()) {
    super(
      undefined,
      arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1,
    );
    this.isLightProbe = true;
    this.sh = A;
  }
  copy(A) {
    super.copy(A);
    this.sh.copy(A.sh);
    return this;
  }
  fromJSON(A) {
    this.intensity = A.intensity;
    this.sh.fromArray(A.sh);
    return this;
  }
  toJSON(A) {
    const e = super.toJSON(A);
    e.object.sh = this.sh.toArray();
    return e;
  }
}
export class MaterialLoader extends Loader {
  constructor(A) {
    super(A);
    this.textures = {};
  }
  load(A, e, t, n) {
    const i = this;
    const r = new FileLoader(i.manager);
    r.setPath(i.path);
    r.setRequestHeader(i.requestHeader);
    r.setWithCredentials(i.withCredentials);
    r.load(
      A,
      function (t) {
        try {
          e(i.parse(JSON.parse(t)));
        } catch (e) {
          if (n) {
            n(e);
          } else {
            console.error(e);
          }
          i.manager.itemError(A);
        }
      },
      t,
      n,
    );
  }
  parse(A) {
    const e = this.textures;
    function t(A) {
      if (e[A] === undefined) {
        console.warn("THREE.MaterialLoader: Undefined texture", A);
      }
      return e[A];
    }
    const n = MaterialLoader.createMaterialFromType(A.type);
    if (A.uuid !== undefined) {
      n.uuid = A.uuid;
    }
    if (A.name !== undefined) {
      n.name = A.name;
    }
    if (A.color !== undefined && n.color !== undefined) {
      n.color.setHex(A.color);
    }
    if (A.roughness !== undefined) {
      n.roughness = A.roughness;
    }
    if (A.metalness !== undefined) {
      n.metalness = A.metalness;
    }
    if (A.sheen !== undefined) {
      n.sheen = A.sheen;
    }
    if (A.sheenColor !== undefined) {
      n.sheenColor = new Color().setHex(A.sheenColor);
    }
    if (A.sheenRoughness !== undefined) {
      n.sheenRoughness = A.sheenRoughness;
    }
    if (A.emissive !== undefined && n.emissive !== undefined) {
      n.emissive.setHex(A.emissive);
    }
    if (A.specular !== undefined && n.specular !== undefined) {
      n.specular.setHex(A.specular);
    }
    if (A.specularIntensity !== undefined) {
      n.specularIntensity = A.specularIntensity;
    }
    if (A.specularColor !== undefined && n.specularColor !== undefined) {
      n.specularColor.setHex(A.specularColor);
    }
    if (A.shininess !== undefined) {
      n.shininess = A.shininess;
    }
    if (A.clearcoat !== undefined) {
      n.clearcoat = A.clearcoat;
    }
    if (A.clearcoatRoughness !== undefined) {
      n.clearcoatRoughness = A.clearcoatRoughness;
    }
    if (A.iridescence !== undefined) {
      n.iridescence = A.iridescence;
    }
    if (A.iridescenceIOR !== undefined) {
      n.iridescenceIOR = A.iridescenceIOR;
    }
    if (A.iridescenceThicknessRange !== undefined) {
      n.iridescenceThicknessRange = A.iridescenceThicknessRange;
    }
    if (A.transmission !== undefined) {
      n.transmission = A.transmission;
    }
    if (A.thickness !== undefined) {
      n.thickness = A.thickness;
    }
    if (A.attenuationDistance !== undefined) {
      n.attenuationDistance = A.attenuationDistance;
    }
    if (A.attenuationColor !== undefined && n.attenuationColor !== undefined) {
      n.attenuationColor.setHex(A.attenuationColor);
    }
    if (A.anisotropy !== undefined) {
      n.anisotropy = A.anisotropy;
    }
    if (A.anisotropyRotation !== undefined) {
      n.anisotropyRotation = A.anisotropyRotation;
    }
    if (A.fog !== undefined) {
      n.fog = A.fog;
    }
    if (A.flatShading !== undefined) {
      n.flatShading = A.flatShading;
    }
    if (A.blending !== undefined) {
      n.blending = A.blending;
    }
    if (A.combine !== undefined) {
      n.combine = A.combine;
    }
    if (A.side !== undefined) {
      n.side = A.side;
    }
    if (A.shadowSide !== undefined) {
      n.shadowSide = A.shadowSide;
    }
    if (A.opacity !== undefined) {
      n.opacity = A.opacity;
    }
    if (A.transparent !== undefined) {
      n.transparent = A.transparent;
    }
    if (A.alphaTest !== undefined) {
      n.alphaTest = A.alphaTest;
    }
    if (A.depthTest !== undefined) {
      n.depthTest = A.depthTest;
    }
    if (A.depthWrite !== undefined) {
      n.depthWrite = A.depthWrite;
    }
    if (A.colorWrite !== undefined) {
      n.colorWrite = A.colorWrite;
    }
    if (A.stencilWrite !== undefined) {
      n.stencilWrite = A.stencilWrite;
    }
    if (A.stencilWriteMask !== undefined) {
      n.stencilWriteMask = A.stencilWriteMask;
    }
    if (A.stencilFunc !== undefined) {
      n.stencilFunc = A.stencilFunc;
    }
    if (A.stencilRef !== undefined) {
      n.stencilRef = A.stencilRef;
    }
    if (A.stencilFuncMask !== undefined) {
      n.stencilFuncMask = A.stencilFuncMask;
    }
    if (A.stencilFail !== undefined) {
      n.stencilFail = A.stencilFail;
    }
    if (A.stencilZFail !== undefined) {
      n.stencilZFail = A.stencilZFail;
    }
    if (A.stencilZPass !== undefined) {
      n.stencilZPass = A.stencilZPass;
    }
    if (A.wireframe !== undefined) {
      n.wireframe = A.wireframe;
    }
    if (A.wireframeLinewidth !== undefined) {
      n.wireframeLinewidth = A.wireframeLinewidth;
    }
    if (A.wireframeLinecap !== undefined) {
      n.wireframeLinecap = A.wireframeLinecap;
    }
    if (A.wireframeLinejoin !== undefined) {
      n.wireframeLinejoin = A.wireframeLinejoin;
    }
    if (A.rotation !== undefined) {
      n.rotation = A.rotation;
    }
    if (A.linewidth !== 1) {
      n.linewidth = A.linewidth;
    }
    if (A.dashSize !== undefined) {
      n.dashSize = A.dashSize;
    }
    if (A.gapSize !== undefined) {
      n.gapSize = A.gapSize;
    }
    if (A.scale !== undefined) {
      n.scale = A.scale;
    }
    if (A.polygonOffset !== undefined) {
      n.polygonOffset = A.polygonOffset;
    }
    if (A.polygonOffsetFactor !== undefined) {
      n.polygonOffsetFactor = A.polygonOffsetFactor;
    }
    if (A.polygonOffsetUnits !== undefined) {
      n.polygonOffsetUnits = A.polygonOffsetUnits;
    }
    if (A.dithering !== undefined) {
      n.dithering = A.dithering;
    }
    if (A.alphaToCoverage !== undefined) {
      n.alphaToCoverage = A.alphaToCoverage;
    }
    if (A.premultipliedAlpha !== undefined) {
      n.premultipliedAlpha = A.premultipliedAlpha;
    }
    if (A.forceSinglePass !== undefined) {
      n.forceSinglePass = A.forceSinglePass;
    }
    if (A.visible !== undefined) {
      n.visible = A.visible;
    }
    if (A.toneMapped !== undefined) {
      n.toneMapped = A.toneMapped;
    }
    if (A.userData !== undefined) {
      n.userData = A.userData;
    }
    if (A.vertexColors !== undefined) {
      if (typeof A.vertexColors == "number") {
        n.vertexColors = A.vertexColors > 0;
      } else {
        n.vertexColors = A.vertexColors;
      }
    }
    if (A.uniforms !== undefined) {
      for (const e in A.uniforms) {
        const i = A.uniforms[e];
        n.uniforms[e] = {};
        switch (i.type) {
          case "t":
            n.uniforms[e].value = t(i.value);
            break;
          case "c":
            n.uniforms[e].value = new Color().setHex(i.value);
            break;
          case "v2":
            n.uniforms[e].value = new Vector2().fromArray(i.value);
            break;
          case "v3":
            n.uniforms[e].value = new Vector3().fromArray(i.value);
            break;
          case "v4":
            n.uniforms[e].value = new Vector4().fromArray(i.value);
            break;
          case "m3":
            n.uniforms[e].value = new Matrix3().fromArray(i.value);
            break;
          case "m4":
            n.uniforms[e].value = new Matrix4().fromArray(i.value);
            break;
          default:
            n.uniforms[e].value = i.value;
        }
      }
    }
    if (A.defines !== undefined) {
      n.defines = A.defines;
    }
    if (A.vertexShader !== undefined) {
      n.vertexShader = A.vertexShader;
    }
    if (A.fragmentShader !== undefined) {
      n.fragmentShader = A.fragmentShader;
    }
    if (A.glslVersion !== undefined) {
      n.glslVersion = A.glslVersion;
    }
    if (A.extensions !== undefined) {
      for (const e in A.extensions) {
        n.extensions[e] = A.extensions[e];
      }
    }
    if (A.lights !== undefined) {
      n.lights = A.lights;
    }
    if (A.clipping !== undefined) {
      n.clipping = A.clipping;
    }
    if (A.size !== undefined) {
      n.size = A.size;
    }
    if (A.sizeAttenuation !== undefined) {
      n.sizeAttenuation = A.sizeAttenuation;
    }
    if (A.map !== undefined) {
      n.map = t(A.map);
    }
    if (A.matcap !== undefined) {
      n.matcap = t(A.matcap);
    }
    if (A.alphaMap !== undefined) {
      n.alphaMap = t(A.alphaMap);
    }
    if (A.bumpMap !== undefined) {
      n.bumpMap = t(A.bumpMap);
    }
    if (A.bumpScale !== undefined) {
      n.bumpScale = A.bumpScale;
    }
    if (A.normalMap !== undefined) {
      n.normalMap = t(A.normalMap);
    }
    if (A.normalMapType !== undefined) {
      n.normalMapType = A.normalMapType;
    }
    if (A.normalScale !== undefined) {
      let e = A.normalScale;
      if (Array.isArray(e) === false) {
        e = [e, e];
      }
      n.normalScale = new Vector2().fromArray(e);
    }
    if (A.displacementMap !== undefined) {
      n.displacementMap = t(A.displacementMap);
    }
    if (A.displacementScale !== undefined) {
      n.displacementScale = A.displacementScale;
    }
    if (A.displacementBias !== undefined) {
      n.displacementBias = A.displacementBias;
    }
    if (A.roughnessMap !== undefined) {
      n.roughnessMap = t(A.roughnessMap);
    }
    if (A.metalnessMap !== undefined) {
      n.metalnessMap = t(A.metalnessMap);
    }
    if (A.emissiveMap !== undefined) {
      n.emissiveMap = t(A.emissiveMap);
    }
    if (A.emissiveIntensity !== undefined) {
      n.emissiveIntensity = A.emissiveIntensity;
    }
    if (A.specularMap !== undefined) {
      n.specularMap = t(A.specularMap);
    }
    if (A.specularIntensityMap !== undefined) {
      n.specularIntensityMap = t(A.specularIntensityMap);
    }
    if (A.specularColorMap !== undefined) {
      n.specularColorMap = t(A.specularColorMap);
    }
    if (A.envMap !== undefined) {
      n.envMap = t(A.envMap);
    }
    if (A.envMapIntensity !== undefined) {
      n.envMapIntensity = A.envMapIntensity;
    }
    if (A.reflectivity !== undefined) {
      n.reflectivity = A.reflectivity;
    }
    if (A.refractionRatio !== undefined) {
      n.refractionRatio = A.refractionRatio;
    }
    if (A.lightMap !== undefined) {
      n.lightMap = t(A.lightMap);
    }
    if (A.lightMapIntensity !== undefined) {
      n.lightMapIntensity = A.lightMapIntensity;
    }
    if (A.aoMap !== undefined) {
      n.aoMap = t(A.aoMap);
    }
    if (A.aoMapIntensity !== undefined) {
      n.aoMapIntensity = A.aoMapIntensity;
    }
    if (A.gradientMap !== undefined) {
      n.gradientMap = t(A.gradientMap);
    }
    if (A.clearcoatMap !== undefined) {
      n.clearcoatMap = t(A.clearcoatMap);
    }
    if (A.clearcoatRoughnessMap !== undefined) {
      n.clearcoatRoughnessMap = t(A.clearcoatRoughnessMap);
    }
    if (A.clearcoatNormalMap !== undefined) {
      n.clearcoatNormalMap = t(A.clearcoatNormalMap);
    }
    if (A.clearcoatNormalScale !== undefined) {
      n.clearcoatNormalScale = new Vector2().fromArray(A.clearcoatNormalScale);
    }
    if (A.iridescenceMap !== undefined) {
      n.iridescenceMap = t(A.iridescenceMap);
    }
    if (A.iridescenceThicknessMap !== undefined) {
      n.iridescenceThicknessMap = t(A.iridescenceThicknessMap);
    }
    if (A.transmissionMap !== undefined) {
      n.transmissionMap = t(A.transmissionMap);
    }
    if (A.thicknessMap !== undefined) {
      n.thicknessMap = t(A.thicknessMap);
    }
    if (A.anisotropyMap !== undefined) {
      n.anisotropyMap = t(A.anisotropyMap);
    }
    if (A.sheenColorMap !== undefined) {
      n.sheenColorMap = t(A.sheenColorMap);
    }
    if (A.sheenRoughnessMap !== undefined) {
      n.sheenRoughnessMap = t(A.sheenRoughnessMap);
    }
    return n;
  }
  setTextures(A) {
    this.textures = A;
    return this;
  }
  static createMaterialFromType(A) {
    return new {
      ShadowMaterial: ShadowMaterial,
      SpriteMaterial: SpriteMaterial,
      RawShaderMaterial: RawShaderMaterial,
      ShaderMaterial: ShaderMaterial,
      PointsMaterial: PointsMaterial,
      MeshPhysicalMaterial: MeshPhysicalMaterial,
      MeshStandardMaterial: MeshStandardMaterial,
      MeshPhongMaterial: MeshPhongMaterial,
      MeshToonMaterial: MeshToonMaterial,
      MeshNormalMaterial: MeshNormalMaterial,
      MeshLambertMaterial: MeshLambertMaterial,
      MeshDepthMaterial: MeshDepthMaterial,
      MeshDistanceMaterial: MeshDistanceMaterial,
      MeshBasicMaterial: MeshBasicMaterial,
      MeshMatcapMaterial: MeshMatcapMaterial,
      LineDashedMaterial: LineDashedMaterial,
      LineBasicMaterial: LineBasicMaterial,
      Material: Material,
    }[A]();
  }
}
export class LoaderUtils {
  static decodeText(A) {
    if (typeof TextDecoder != "undefined") {
      return new TextDecoder().decode(A);
    }
    let e = "";
    for (let t = 0, n = A.length; t < n; t++) {
      e += String.fromCharCode(A[t]);
    }
    try {
      return decodeURIComponent(escape(e));
    } catch (A) {
      return e;
    }
  }
  static extractUrlBase(A) {
    const e = A.lastIndexOf("/");
    if (e === -1) {
      return "./";
    } else {
      return A.slice(0, e + 1);
    }
  }
  static resolveURL(A, e) {
    if (typeof A != "string" || A === "") {
      return "";
    } else {
      if (/^https?:\/\//i.test(e) && /^\//.test(A)) {
        e = e.replace(/(^https?:\/\/[^\/]+).*/i, "$1");
      }
      if (
        /^(https?:)?\/\//i.test(A) ||
        /^data:.*,.*$/i.test(A) ||
        /^blob:.*$/i.test(A)
      ) {
        return A;
      } else {
        return e + A;
      }
    }
  }
}
export class InstancedBufferGeometry extends BufferGeometry {
  constructor() {
    super();
    this.isInstancedBufferGeometry = true;
    this.type = "InstancedBufferGeometry";
    this.instanceCount = Infinity;
  }
  copy(A) {
    super.copy(A);
    this.instanceCount = A.instanceCount;
    return this;
  }
  toJSON() {
    const A = super.toJSON();
    A.instanceCount = this.instanceCount;
    A.isInstancedBufferGeometry = true;
    return A;
  }
}
export class BufferGeometryLoader extends Loader {
  constructor(A) {
    super(A);
  }
  load(A, e, t, n) {
    const i = this;
    const r = new FileLoader(i.manager);
    r.setPath(i.path);
    r.setRequestHeader(i.requestHeader);
    r.setWithCredentials(i.withCredentials);
    r.load(
      A,
      function (t) {
        try {
          e(i.parse(JSON.parse(t)));
        } catch (e) {
          if (n) {
            n(e);
          } else {
            console.error(e);
          }
          i.manager.itemError(A);
        }
      },
      t,
      n,
    );
  }
  parse(A) {
    const e = {};
    const t = {};
    function n(A, n) {
      if (e[n] !== undefined) {
        return e[n];
      }
      const i = A.interleavedBuffers[n];
      const r = (function (A, e) {
        if (t[e] !== undefined) {
          return t[e];
        }
        const n = A.arrayBuffers[e];
        const i = new Uint32Array(n).buffer;
        t[e] = i;
        return i;
      })(A, i.buffer);
      const o = _t(i.type, r);
      const s = new InterleavedBuffer(o, i.stride);
      s.uuid = i.uuid;
      e[n] = s;
      return s;
    }
    const i = A.isInstancedBufferGeometry
      ? new InstancedBufferGeometry()
      : new BufferGeometry();
    const r = A.data.index;
    if (r !== undefined) {
      const A = _t(r.type, r.array);
      i.setIndex(new BufferAttribute(A, 1));
    }
    const o = A.data.attributes;
    for (const e in o) {
      const t = o[e];
      let r;
      if (t.isInterleavedBufferAttribute) {
        const e = n(A.data, t.data);
        r = new InterleavedBufferAttribute(
          e,
          t.itemSize,
          t.offset,
          t.normalized,
        );
      } else {
        const A = _t(t.type, t.array);
        r = new (
          t.isInstancedBufferAttribute
            ? InstancedBufferAttribute
            : BufferAttribute
        )(A, t.itemSize, t.normalized);
      }
      if (t.name !== undefined) {
        r.name = t.name;
      }
      if (t.usage !== undefined) {
        r.setUsage(t.usage);
      }
      if (t.updateRange !== undefined) {
        r.updateRange.offset = t.updateRange.offset;
        r.updateRange.count = t.updateRange.count;
      }
      i.setAttribute(e, r);
    }
    const s = A.data.morphAttributes;
    if (s) {
      for (const e in s) {
        const t = s[e];
        const r = [];
        for (let e = 0, i = t.length; e < i; e++) {
          const i = t[e];
          let o;
          if (i.isInterleavedBufferAttribute) {
            const e = n(A.data, i.data);
            o = new InterleavedBufferAttribute(
              e,
              i.itemSize,
              i.offset,
              i.normalized,
            );
          } else {
            const A = _t(i.type, i.array);
            o = new BufferAttribute(A, i.itemSize, i.normalized);
          }
          if (i.name !== undefined) {
            o.name = i.name;
          }
          r.push(o);
        }
        i.morphAttributes[e] = r;
      }
    }
    if (A.data.morphTargetsRelative) {
      i.morphTargetsRelative = true;
    }
    const a = A.data.groups || A.data.drawcalls || A.data.offsets;
    if (a !== undefined) {
      for (let A = 0, e = a.length; A !== e; ++A) {
        const e = a[A];
        i.addGroup(e.start, e.count, e.materialIndex);
      }
    }
    const B = A.data.boundingSphere;
    if (B !== undefined) {
      const A = new Vector3();
      if (B.center !== undefined) {
        A.fromArray(B.center);
      }
      i.boundingSphere = new Sphere(A, B.radius);
    }
    if (A.name) {
      i.name = A.name;
    }
    if (A.userData) {
      i.userData = A.userData;
    }
    return i;
  }
}
export class ObjectLoader extends Loader {
  constructor(A) {
    super(A);
  }
  load(A, e, t, n) {
    const i = this;
    const r = this.path === "" ? LoaderUtils.extractUrlBase(A) : this.path;
    this.resourcePath = this.resourcePath || r;
    const o = new FileLoader(this.manager);
    o.setPath(this.path);
    o.setRequestHeader(this.requestHeader);
    o.setWithCredentials(this.withCredentials);
    o.load(
      A,
      function (t) {
        let r = null;
        try {
          r = JSON.parse(t);
        } catch (e) {
          if (n !== undefined) {
            n(e);
          }
          console.error(
            "THREE:ObjectLoader: Can't parse " + A + ".",
            e.message,
          );
          return;
        }
        const o = r.metadata;
        if (
          o === undefined ||
          o.type === undefined ||
          o.type.toLowerCase() === "geometry"
        ) {
          if (n !== undefined) {
            n(new Error("THREE.ObjectLoader: Can't load " + A));
          }
          console.error("THREE.ObjectLoader: Can't load " + A);
          return;
        }
        i.parse(r, e);
      },
      t,
      n,
    );
  }
  async loadAsync(A, e) {
    const t = this.path === "" ? LoaderUtils.extractUrlBase(A) : this.path;
    this.resourcePath = this.resourcePath || t;
    const n = new FileLoader(this.manager);
    n.setPath(this.path);
    n.setRequestHeader(this.requestHeader);
    n.setWithCredentials(this.withCredentials);
    const i = await n.loadAsync(A, e);
    const r = JSON.parse(i);
    const o = r.metadata;
    if (
      o === undefined ||
      o.type === undefined ||
      o.type.toLowerCase() === "geometry"
    ) {
      throw new Error("THREE.ObjectLoader: Can't load " + A);
    }
    return await this.parseAsync(r);
  }
  parse(A, e) {
    const t = this.parseAnimations(A.animations);
    const n = this.parseShapes(A.shapes);
    const i = this.parseGeometries(A.geometries, n);
    const r = this.parseImages(A.images, function () {
      if (e !== undefined) {
        e(a);
      }
    });
    const o = this.parseTextures(A.textures, r);
    const s = this.parseMaterials(A.materials, o);
    const a = this.parseObject(A.object, i, s, o, t);
    const B = this.parseSkeletons(A.skeletons, a);
    this.bindSkeletons(a, B);
    if (e !== undefined) {
      let A = false;
      for (const e in r) {
        if (r[e].data instanceof HTMLImageElement) {
          A = true;
          break;
        }
      }
      if (A === false) {
        e(a);
      }
    }
    return a;
  }
  async parseAsync(A) {
    const e = this.parseAnimations(A.animations);
    const t = this.parseShapes(A.shapes);
    const n = this.parseGeometries(A.geometries, t);
    const i = await this.parseImagesAsync(A.images);
    const r = this.parseTextures(A.textures, i);
    const o = this.parseMaterials(A.materials, r);
    const s = this.parseObject(A.object, n, o, r, e);
    const a = this.parseSkeletons(A.skeletons, s);
    this.bindSkeletons(s, a);
    return s;
  }
  parseShapes(A) {
    const e = {};
    if (A !== undefined) {
      for (let t = 0, n = A.length; t < n; t++) {
        const n = new Shape().fromJSON(A[t]);
        e[n.uuid] = n;
      }
    }
    return e;
  }
  parseSkeletons(A, e) {
    const t = {};
    const n = {};
    e.traverse(function (A) {
      if (A.isBone) {
        n[A.uuid] = A;
      }
    });
    if (A !== undefined) {
      for (let e = 0, i = A.length; e < i; e++) {
        const i = new Skeleton().fromJSON(A[e], n);
        t[i.uuid] = i;
      }
    }
    return t;
  }
  parseGeometries(A, e) {
    const t = {};
    if (A !== undefined) {
      const n = new BufferGeometryLoader();
      for (let i = 0, r = A.length; i < r; i++) {
        let r;
        const o = A[i];
        switch (o.type) {
          case "BufferGeometry":
          case "InstancedBufferGeometry":
            r = n.parse(o);
            break;
          default:
            if (o.type in dg) {
              r = dg[o.type].fromJSON(o, e);
            } else {
              console.warn(
                `THREE.ObjectLoader: Unsupported geometry type "${o.type}"`,
              );
            }
        }
        r.uuid = o.uuid;
        if (o.name !== undefined) {
          r.name = o.name;
        }
        if (o.userData !== undefined) {
          r.userData = o.userData;
        }
        t[o.uuid] = r;
      }
    }
    return t;
  }
  parseMaterials(A, e) {
    const t = {};
    const n = {};
    if (A !== undefined) {
      const i = new MaterialLoader();
      i.setTextures(e);
      for (let e = 0, r = A.length; e < r; e++) {
        const r = A[e];
        if (t[r.uuid] === undefined) {
          t[r.uuid] = i.parse(r);
        }
        n[r.uuid] = t[r.uuid];
      }
    }
    return n;
  }
  parseAnimations(A) {
    const e = {};
    if (A !== undefined) {
      for (let t = 0; t < A.length; t++) {
        const n = A[t];
        const i = AnimationClip.parse(n);
        e[i.uuid] = i;
      }
    }
    return e;
  }
  parseImages(A, e) {
    const t = this;
    const n = {};
    let i;
    function r(A) {
      if (typeof A == "string") {
        const e = A;
        return (function (A) {
          t.manager.itemStart(A);
          return i.load(
            A,
            function () {
              t.manager.itemEnd(A);
            },
            undefined,
            function () {
              t.manager.itemError(A);
              t.manager.itemEnd(A);
            },
          );
        })(/^(\/\/)|([a-z]+:(\/\/)?)/i.test(e) ? e : t.resourcePath + e);
      }
      if (A.data) {
        return {
          data: _t(A.type, A.data),
          width: A.width,
          height: A.height,
        };
      } else {
        return null;
      }
    }
    if (A !== undefined && A.length > 0) {
      const t = new LoadingManager(e);
      i = new ImageLoader(t);
      i.setCrossOrigin(this.crossOrigin);
      for (let e = 0, t = A.length; e < t; e++) {
        const t = A[e];
        const i = t.url;
        if (Array.isArray(i)) {
          const A = [];
          for (let e = 0, t = i.length; e < t; e++) {
            const t = r(i[e]);
            if (t !== null) {
              if (t instanceof HTMLImageElement) {
                A.push(t);
              } else {
                A.push(new DataTexture(t.data, t.width, t.height));
              }
            }
          }
          n[t.uuid] = new Source(A);
        } else {
          const A = r(t.url);
          n[t.uuid] = new Source(A);
        }
      }
    }
    return n;
  }
  async parseImagesAsync(A) {
    const e = this;
    const t = {};
    let n;
    async function i(A) {
      if (typeof A == "string") {
        const t = A;
        const i = /^(\/\/)|([a-z]+:(\/\/)?)/i.test(t) ? t : e.resourcePath + t;
        return await n.loadAsync(i);
      }
      if (A.data) {
        return {
          data: _t(A.type, A.data),
          width: A.width,
          height: A.height,
        };
      } else {
        return null;
      }
    }
    if (A !== undefined && A.length > 0) {
      n = new ImageLoader(this.manager);
      n.setCrossOrigin(this.crossOrigin);
      for (let e = 0, n = A.length; e < n; e++) {
        const n = A[e];
        const r = n.url;
        if (Array.isArray(r)) {
          const A = [];
          for (let e = 0, t = r.length; e < t; e++) {
            const t = r[e];
            const n = await i(t);
            if (n !== null) {
              if (n instanceof HTMLImageElement) {
                A.push(n);
              } else {
                A.push(new DataTexture(n.data, n.width, n.height));
              }
            }
          }
          t[n.uuid] = new Source(A);
        } else {
          const A = await i(n.url);
          t[n.uuid] = new Source(A);
        }
      }
    }
    return t;
  }
  parseTextures(A, e) {
    function t(A, e) {
      if (typeof A == "number") {
        return A;
      } else {
        console.warn(
          "THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",
          A,
        );
        return e[A];
      }
    }
    const n = {};
    if (A !== undefined) {
      for (let i = 0, r = A.length; i < r; i++) {
        const r = A[i];
        if (r.image === undefined) {
          console.warn('THREE.ObjectLoader: No "image" specified for', r.uuid);
        }
        if (e[r.image] === undefined) {
          console.warn("THREE.ObjectLoader: Undefined image", r.image);
        }
        const o = e[r.image];
        const s = o.data;
        let a;
        if (Array.isArray(s)) {
          a = new CubeTexture();
          if (s.length === 6) {
            a.needsUpdate = true;
          }
        } else {
          a = s && s.data ? new DataTexture() : new Texture();
          if (s) {
            a.needsUpdate = true;
          }
        }
        a.source = o;
        a.uuid = r.uuid;
        if (r.name !== undefined) {
          a.name = r.name;
        }
        if (r.mapping !== undefined) {
          a.mapping = t(r.mapping, SE);
        }
        if (r.channel !== undefined) {
          a.channel = r.channel;
        }
        if (r.offset !== undefined) {
          a.offset.fromArray(r.offset);
        }
        if (r.repeat !== undefined) {
          a.repeat.fromArray(r.repeat);
        }
        if (r.center !== undefined) {
          a.center.fromArray(r.center);
        }
        if (r.rotation !== undefined) {
          a.rotation = r.rotation;
        }
        if (r.wrap !== undefined) {
          a.wrapS = t(r.wrap[0], HE);
          a.wrapT = t(r.wrap[1], HE);
        }
        if (r.format !== undefined) {
          a.format = r.format;
        }
        if (r.internalFormat !== undefined) {
          a.internalFormat = r.internalFormat;
        }
        if (r.type !== undefined) {
          a.type = r.type;
        }
        if (r.colorSpace !== undefined) {
          a.colorSpace = r.colorSpace;
        }
        if (r.encoding !== undefined) {
          a.encoding = r.encoding;
        }
        if (r.minFilter !== undefined) {
          a.minFilter = t(r.minFilter, vE);
        }
        if (r.magFilter !== undefined) {
          a.magFilter = t(r.magFilter, vE);
        }
        if (r.anisotropy !== undefined) {
          a.anisotropy = r.anisotropy;
        }
        if (r.flipY !== undefined) {
          a.flipY = r.flipY;
        }
        if (r.generateMipmaps !== undefined) {
          a.generateMipmaps = r.generateMipmaps;
        }
        if (r.premultiplyAlpha !== undefined) {
          a.premultiplyAlpha = r.premultiplyAlpha;
        }
        if (r.unpackAlignment !== undefined) {
          a.unpackAlignment = r.unpackAlignment;
        }
        if (r.compareFunction !== undefined) {
          a.compareFunction = r.compareFunction;
        }
        if (r.userData !== undefined) {
          a.userData = r.userData;
        }
        n[r.uuid] = a;
      }
    }
    return n;
  }
  parseObject(A, e, t, n, i) {
    let r;
    let o;
    let s;
    function a(A) {
      if (e[A] === undefined) {
        console.warn("THREE.ObjectLoader: Undefined geometry", A);
      }
      return e[A];
    }
    function B(A) {
      if (A !== undefined) {
        if (Array.isArray(A)) {
          const e = [];
          for (let n = 0, i = A.length; n < i; n++) {
            const i = A[n];
            if (t[i] === undefined) {
              console.warn("THREE.ObjectLoader: Undefined material", i);
            }
            e.push(t[i]);
          }
          return e;
        }
        if (t[A] === undefined) {
          console.warn("THREE.ObjectLoader: Undefined material", A);
        }
        return t[A];
      }
    }
    function c(A) {
      if (n[A] === undefined) {
        console.warn("THREE.ObjectLoader: Undefined texture", A);
      }
      return n[A];
    }
    switch (A.type) {
      case "Scene":
        r = new Scene();
        if (A.background !== undefined) {
          if (Number.isInteger(A.background)) {
            r.background = new Color(A.background);
          } else {
            r.background = c(A.background);
          }
        }
        if (A.environment !== undefined) {
          r.environment = c(A.environment);
        }
        if (A.fog !== undefined) {
          if (A.fog.type === "Fog") {
            r.fog = new Fog(A.fog.color, A.fog.near, A.fog.far);
          } else if (A.fog.type === "FogExp2") {
            r.fog = new FogExp2(A.fog.color, A.fog.density);
          }
        }
        if (A.backgroundBlurriness !== undefined) {
          r.backgroundBlurriness = A.backgroundBlurriness;
        }
        if (A.backgroundIntensity !== undefined) {
          r.backgroundIntensity = A.backgroundIntensity;
        }
        break;
      case "PerspectiveCamera":
        r = new PerspectiveCamera(A.fov, A.aspect, A.near, A.far);
        if (A.focus !== undefined) {
          r.focus = A.focus;
        }
        if (A.zoom !== undefined) {
          r.zoom = A.zoom;
        }
        if (A.filmGauge !== undefined) {
          r.filmGauge = A.filmGauge;
        }
        if (A.filmOffset !== undefined) {
          r.filmOffset = A.filmOffset;
        }
        if (A.view !== undefined) {
          r.view = Object.assign({}, A.view);
        }
        break;
      case "OrthographicCamera":
        r = new OrthographicCamera(
          A.left,
          A.right,
          A.top,
          A.bottom,
          A.near,
          A.far,
        );
        if (A.zoom !== undefined) {
          r.zoom = A.zoom;
        }
        if (A.view !== undefined) {
          r.view = Object.assign({}, A.view);
        }
        break;
      case "AmbientLight":
        r = new AmbientLight(A.color, A.intensity);
        break;
      case "DirectionalLight":
        r = new DirectionalLight(A.color, A.intensity);
        break;
      case "PointLight":
        r = new PointLight(A.color, A.intensity, A.distance, A.decay);
        break;
      case "RectAreaLight":
        r = new RectAreaLight(A.color, A.intensity, A.width, A.height);
        break;
      case "SpotLight":
        r = new SpotLight(
          A.color,
          A.intensity,
          A.distance,
          A.angle,
          A.penumbra,
          A.decay,
        );
        break;
      case "HemisphereLight":
        r = new HemisphereLight(A.color, A.groundColor, A.intensity);
        break;
      case "LightProbe":
        r = new LightProbe().fromJSON(A);
        break;
      case "SkinnedMesh":
        o = a(A.geometry);
        s = B(A.material);
        r = new SkinnedMesh(o, s);
        if (A.bindMode !== undefined) {
          r.bindMode = A.bindMode;
        }
        if (A.bindMatrix !== undefined) {
          r.bindMatrix.fromArray(A.bindMatrix);
        }
        if (A.skeleton !== undefined) {
          r.skeleton = A.skeleton;
        }
        break;
      case "Mesh":
        o = a(A.geometry);
        s = B(A.material);
        r = new Mesh(o, s);
        break;
      case "InstancedMesh":
        o = a(A.geometry);
        s = B(A.material);
        const e = A.count;
        const t = A.instanceMatrix;
        const n = A.instanceColor;
        r = new InstancedMesh(o, s, e);
        r.instanceMatrix = new InstancedBufferAttribute(
          new Float32Array(t.array),
          16,
        );
        if (n !== undefined) {
          r.instanceColor = new InstancedBufferAttribute(
            new Float32Array(n.array),
            n.itemSize,
          );
        }
        break;
      case "LOD":
        r = new LOD();
        break;
      case "Line":
        r = new Line(a(A.geometry), B(A.material));
        break;
      case "LineLoop":
        r = new LineLoop(a(A.geometry), B(A.material));
        break;
      case "LineSegments":
        r = new LineSegments(a(A.geometry), B(A.material));
        break;
      case "PointCloud":
      case "Points":
        r = new Points(a(A.geometry), B(A.material));
        break;
      case "Sprite":
        r = new Sprite(B(A.material));
        break;
      case "Group":
        r = new Group();
        break;
      case "Bone":
        r = new Bone();
        break;
      default:
        r = new Object3D();
    }
    r.uuid = A.uuid;
    if (A.name !== undefined) {
      r.name = A.name;
    }
    if (A.matrix !== undefined) {
      r.matrix.fromArray(A.matrix);
      if (A.matrixAutoUpdate !== undefined) {
        r.matrixAutoUpdate = A.matrixAutoUpdate;
      }
      if (r.matrixAutoUpdate) {
        r.matrix.decompose(r.position, r.quaternion, r.scale);
      }
    } else {
      if (A.position !== undefined) {
        r.position.fromArray(A.position);
      }
      if (A.rotation !== undefined) {
        r.rotation.fromArray(A.rotation);
      }
      if (A.quaternion !== undefined) {
        r.quaternion.fromArray(A.quaternion);
      }
      if (A.scale !== undefined) {
        r.scale.fromArray(A.scale);
      }
    }
    if (A.up !== undefined) {
      r.up.fromArray(A.up);
    }
    if (A.castShadow !== undefined) {
      r.castShadow = A.castShadow;
    }
    if (A.receiveShadow !== undefined) {
      r.receiveShadow = A.receiveShadow;
    }
    if (A.shadow) {
      if (A.shadow.bias !== undefined) {
        r.shadow.bias = A.shadow.bias;
      }
      if (A.shadow.normalBias !== undefined) {
        r.shadow.normalBias = A.shadow.normalBias;
      }
      if (A.shadow.radius !== undefined) {
        r.shadow.radius = A.shadow.radius;
      }
      if (A.shadow.mapSize !== undefined) {
        r.shadow.mapSize.fromArray(A.shadow.mapSize);
      }
      if (A.shadow.camera !== undefined) {
        r.shadow.camera = this.parseObject(A.shadow.camera);
      }
    }
    if (A.visible !== undefined) {
      r.visible = A.visible;
    }
    if (A.frustumCulled !== undefined) {
      r.frustumCulled = A.frustumCulled;
    }
    if (A.renderOrder !== undefined) {
      r.renderOrder = A.renderOrder;
    }
    if (A.userData !== undefined) {
      r.userData = A.userData;
    }
    if (A.layers !== undefined) {
      r.layers.mask = A.layers;
    }
    if (A.children !== undefined) {
      const o = A.children;
      for (let A = 0; A < o.length; A++) {
        r.add(this.parseObject(o[A], e, t, n, i));
      }
    }
    if (A.animations !== undefined) {
      const e = A.animations;
      for (let A = 0; A < e.length; A++) {
        const t = e[A];
        r.animations.push(i[t]);
      }
    }
    if (A.type === "LOD") {
      if (A.autoUpdate !== undefined) {
        r.autoUpdate = A.autoUpdate;
      }
      const e = A.levels;
      for (let A = 0; A < e.length; A++) {
        const t = e[A];
        const n = r.getObjectByProperty("uuid", t.object);
        if (n !== undefined) {
          r.addLevel(n, t.distance, t.hysteresis);
        }
      }
    }
    return r;
  }
  bindSkeletons(A, e) {
    if (Object.keys(e).length !== 0) {
      A.traverse(function (A) {
        if (A.isSkinnedMesh === true && A.skeleton !== undefined) {
          const t = e[A.skeleton];
          if (t === undefined) {
            console.warn(
              "THREE.ObjectLoader: No skeleton found with UUID:",
              A.skeleton,
            );
          } else {
            A.bind(t, A.bindMatrix);
          }
        }
      });
    }
  }
}
const SE = {
  UVMapping: UVMapping,
  CubeReflectionMapping: CubeReflectionMapping,
  CubeRefractionMapping: CubeRefractionMapping,
  EquirectangularReflectionMapping: EquirectangularReflectionMapping,
  EquirectangularRefractionMapping: EquirectangularRefractionMapping,
  CubeUVReflectionMapping: CubeUVReflectionMapping,
};
const HE = {
  RepeatWrapping: RepeatWrapping,
  ClampToEdgeWrapping: ClampToEdgeWrapping,
  MirroredRepeatWrapping: MirroredRepeatWrapping,
};
const vE = {
  NearestFilter: NearestFilter,
  NearestMipmapNearestFilter: NearestMipmapNearestFilter,
  NearestMipmapLinearFilter: NearestMipmapLinearFilter,
  LinearFilter: LinearFilter,
  LinearMipmapNearestFilter: LinearMipmapNearestFilter,
  LinearMipmapLinearFilter: LinearMipmapLinearFilter,
};
export class ImageBitmapLoader extends Loader {
  constructor(A) {
    super(A);
    this.isImageBitmapLoader = true;
    if (typeof createImageBitmap == "undefined") {
      console.warn(
        "THREE.ImageBitmapLoader: createImageBitmap() not supported.",
      );
    }
    if (typeof fetch == "undefined") {
      console.warn("THREE.ImageBitmapLoader: fetch() not supported.");
    }
    this.options = {
      premultiplyAlpha: "none",
    };
  }
  setOptions(A) {
    this.options = A;
    return this;
  }
  load(A = "", e, t, n) {
    if (this.path !== undefined) {
      A = this.path + A;
    }
    A = this.manager.resolveURL(A);
    const i = this;
    const r = Cache.get(A);
    if (r !== undefined) {
      i.manager.itemStart(A);
      setTimeout(function () {
        if (e) {
          e(r);
        }
        i.manager.itemEnd(A);
      }, 0);
      return r;
    }
    const o = {
      credentials: this.crossOrigin === "anonymous" ? "same-origin" : "include",
      headers: this.requestHeader,
    };
    fetch(A, o)
      .then(function (A) {
        return A.blob();
      })
      .then(function (A) {
        return createImageBitmap(
          A,
          Object.assign(i.options, {
            colorSpaceConversion: "none",
          }),
        );
      })
      .then(function (t) {
        Cache.add(A, t);
        if (e) {
          e(t);
        }
        i.manager.itemEnd(A);
      })
      .catch(function (e) {
        if (n) {
          n(e);
        }
        i.manager.itemError(A);
        i.manager.itemEnd(A);
      });
    i.manager.itemStart(A);
  }
}
let jE;
export class AudioContext {
  static getContext() {
    if (jE === undefined) {
      jE = new (window.AudioContext || window.webkitAudioContext)();
    }
    return jE;
  }
  static setContext(A) {
    jE = A;
  }
}
export class AudioLoader extends Loader {
  constructor(A) {
    super(A);
  }
  load(A, e, t, n) {
    const i = this;
    const r = new FileLoader(this.manager);
    function o(e) {
      if (n) {
        n(e);
      } else {
        console.error(e);
      }
      i.manager.itemError(A);
    }
    r.setResponseType("arraybuffer");
    r.setPath(this.path);
    r.setRequestHeader(this.requestHeader);
    r.setWithCredentials(this.withCredentials);
    r.load(
      A,
      function (A) {
        try {
          const t = A.slice(0);
          AudioContext.getContext().decodeAudioData(
            t,
            function (A) {
              e(A);
            },
            o,
          );
        } catch (A) {
          o(A);
        }
      },
      t,
      n,
    );
  }
}
export class HemisphereLightProbe extends LightProbe {
  constructor(A, e) {
    super(
      undefined,
      arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1,
    );
    this.isHemisphereLightProbe = true;
    const t = new Color().set(A);
    const n = new Color().set(e);
    const i = new Vector3(t.r, t.g, t.b);
    const r = new Vector3(n.r, n.g, n.b);
    const o = Math.sqrt(Math.PI);
    const s = o * Math.sqrt(0.75);
    this.sh.coefficients[0].copy(i).add(r).multiplyScalar(o);
    this.sh.coefficients[1].copy(i).sub(r).multiplyScalar(s);
  }
}
export class AmbientLightProbe extends LightProbe {
  constructor(A) {
    super(
      undefined,
      arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1,
    );
    this.isAmbientLightProbe = true;
    const e = new Color().set(A);
    this.sh.coefficients[0]
      .set(e.r, e.g, e.b)
      .multiplyScalar(Math.sqrt(Math.PI) * 2);
  }
}
const PE = new Matrix4();
const VE = new Matrix4();
const WE = new Matrix4();
export class StereoCamera {
  constructor() {
    this.type = "StereoCamera";
    this.aspect = 1;
    this.eyeSep = 0.064;
    this.cameraL = new PerspectiveCamera();
    this.cameraL.layers.enable(1);
    this.cameraL.matrixAutoUpdate = false;
    this.cameraR = new PerspectiveCamera();
    this.cameraR.layers.enable(2);
    this.cameraR.matrixAutoUpdate = false;
    this._cache = {
      focus: null,
      fov: null,
      aspect: null,
      near: null,
      far: null,
      zoom: null,
      eyeSep: null,
    };
  }
  update(A) {
    const e = this._cache;
    if (
      e.focus !== A.focus ||
      e.fov !== A.fov ||
      e.aspect !== A.aspect * this.aspect ||
      e.near !== A.near ||
      e.far !== A.far ||
      e.zoom !== A.zoom ||
      e.eyeSep !== this.eyeSep
    ) {
      e.focus = A.focus;
      e.fov = A.fov;
      e.aspect = A.aspect * this.aspect;
      e.near = A.near;
      e.far = A.far;
      e.zoom = A.zoom;
      e.eyeSep = this.eyeSep;
      WE.copy(A.projectionMatrix);
      const t = e.eyeSep / 2;
      const n = (t * e.near) / e.focus;
      const i = (e.near * Math.tan(Rt * e.fov * 0.5)) / e.zoom;
      let r;
      let o;
      VE.elements[12] = -t;
      PE.elements[12] = t;
      r = -i * e.aspect + n;
      o = i * e.aspect + n;
      WE.elements[0] = (e.near * 2) / (o - r);
      WE.elements[8] = (o + r) / (o - r);
      this.cameraL.projectionMatrix.copy(WE);
      r = -i * e.aspect - n;
      o = i * e.aspect - n;
      WE.elements[0] = (e.near * 2) / (o - r);
      WE.elements[8] = (o + r) / (o - r);
      this.cameraR.projectionMatrix.copy(WE);
    }
    this.cameraL.matrixWorld.copy(A.matrixWorld).multiply(VE);
    this.cameraR.matrixWorld.copy(A.matrixWorld).multiply(PE);
  }
}
export class Clock {
  constructor() {
    let A =
      !(arguments.length > 0) || arguments[0] === undefined || arguments[0];
    this.autoStart = A;
    this.startTime = 0;
    this.oldTime = 0;
    this.elapsedTime = 0;
    this.running = false;
  }
  start() {
    this.startTime = _E();
    this.oldTime = this.startTime;
    this.elapsedTime = 0;
    this.running = true;
  }
  stop() {
    this.getElapsedTime();
    this.running = false;
    this.autoStart = false;
  }
  getElapsedTime() {
    this.getDelta();
    return this.elapsedTime;
  }
  getDelta() {
    let A = 0;
    if (this.autoStart && !this.running) {
      this.start();
      return 0;
    }
    if (this.running) {
      const e = _E();
      A = (e - this.oldTime) / 1000;
      this.oldTime = e;
      this.elapsedTime += A;
    }
    return A;
  }
}
function _E() {
  return (typeof performance == "undefined" ? Date : performance).now();
}
const ZE = new Vector3();
const qE = new Quaternion();
const $E = new Vector3();
const AQ = new Vector3();
export class AudioListener extends Object3D {
  constructor() {
    super();
    this.type = "AudioListener";
    this.context = AudioContext.getContext();
    this.gain = this.context.createGain();
    this.gain.connect(this.context.destination);
    this.filter = null;
    this.timeDelta = 0;
    this._clock = new Clock();
  }
  getInput() {
    return this.gain;
  }
  removeFilter() {
    if (this.filter !== null) {
      this.gain.disconnect(this.filter);
      this.filter.disconnect(this.context.destination);
      this.gain.connect(this.context.destination);
      this.filter = null;
    }
    return this;
  }
  getFilter() {
    return this.filter;
  }
  setFilter(A) {
    if (this.filter !== null) {
      this.gain.disconnect(this.filter);
      this.filter.disconnect(this.context.destination);
    } else {
      this.gain.disconnect(this.context.destination);
    }
    this.filter = A;
    this.gain.connect(this.filter);
    this.filter.connect(this.context.destination);
    return this;
  }
  getMasterVolume() {
    return this.gain.gain.value;
  }
  setMasterVolume(A) {
    this.gain.gain.setTargetAtTime(A, this.context.currentTime, 0.01);
    return this;
  }
  updateMatrixWorld(A) {
    super.updateMatrixWorld(A);
    const e = this.context.listener;
    const t = this.up;
    this.timeDelta = this._clock.getDelta();
    this.matrixWorld.decompose(ZE, qE, $E);
    AQ.set(0, 0, -1).applyQuaternion(qE);
    if (e.positionX) {
      const A = this.context.currentTime + this.timeDelta;
      e.positionX.linearRampToValueAtTime(ZE.x, A);
      e.positionY.linearRampToValueAtTime(ZE.y, A);
      e.positionZ.linearRampToValueAtTime(ZE.z, A);
      e.forwardX.linearRampToValueAtTime(AQ.x, A);
      e.forwardY.linearRampToValueAtTime(AQ.y, A);
      e.forwardZ.linearRampToValueAtTime(AQ.z, A);
      e.upX.linearRampToValueAtTime(t.x, A);
      e.upY.linearRampToValueAtTime(t.y, A);
      e.upZ.linearRampToValueAtTime(t.z, A);
    } else {
      e.setPosition(ZE.x, ZE.y, ZE.z);
      e.setOrientation(AQ.x, AQ.y, AQ.z, t.x, t.y, t.z);
    }
  }
}
export class Audio extends Object3D {
  constructor(A) {
    super();
    this.type = "Audio";
    this.listener = A;
    this.context = A.context;
    this.gain = this.context.createGain();
    this.gain.connect(A.getInput());
    this.autoplay = false;
    this.buffer = null;
    this.detune = 0;
    this.loop = false;
    this.loopStart = 0;
    this.loopEnd = 0;
    this.offset = 0;
    this.duration = undefined;
    this.playbackRate = 1;
    this.isPlaying = false;
    this.hasPlaybackControl = true;
    this.source = null;
    this.sourceType = "empty";
    this._startedAt = 0;
    this._progress = 0;
    this._connected = false;
    this.filters = [];
  }
  getOutput() {
    return this.gain;
  }
  setNodeSource(A) {
    this.hasPlaybackControl = false;
    this.sourceType = "audioNode";
    this.source = A;
    this.connect();
    return this;
  }
  setMediaElementSource(A) {
    this.hasPlaybackControl = false;
    this.sourceType = "mediaNode";
    this.source = this.context.createMediaElementSource(A);
    this.connect();
    return this;
  }
  setMediaStreamSource(A) {
    this.hasPlaybackControl = false;
    this.sourceType = "mediaStreamNode";
    this.source = this.context.createMediaStreamSource(A);
    this.connect();
    return this;
  }
  setBuffer(A) {
    this.buffer = A;
    this.sourceType = "buffer";
    if (this.autoplay) {
      this.play();
    }
    return this;
  }
  play(A = 0) {
    if (this.isPlaying === true) {
      console.warn("THREE.Audio: Audio is already playing.");
      return;
    }
    if (this.hasPlaybackControl === false) {
      console.warn("THREE.Audio: this Audio has no playback control.");
      return;
    }
    this._startedAt = this.context.currentTime + A;
    const e = this.context.createBufferSource();
    e.buffer = this.buffer;
    e.loop = this.loop;
    e.loopStart = this.loopStart;
    e.loopEnd = this.loopEnd;
    e.onended = this.onEnded.bind(this);
    e.start(this._startedAt, this._progress + this.offset, this.duration);
    this.isPlaying = true;
    this.source = e;
    this.setDetune(this.detune);
    this.setPlaybackRate(this.playbackRate);
    return this.connect();
  }
  pause() {
    if (this.hasPlaybackControl !== false) {
      if (this.isPlaying === true) {
        this._progress +=
          Math.max(this.context.currentTime - this._startedAt, 0) *
          this.playbackRate;
        if (this.loop === true) {
          this._progress =
            this._progress % (this.duration || this.buffer.duration);
        }
        this.source.stop();
        this.source.onended = null;
        this.isPlaying = false;
      }
      return this;
    }
    console.warn("THREE.Audio: this Audio has no playback control.");
  }
  stop() {
    if (this.hasPlaybackControl !== false) {
      this._progress = 0;
      if (this.source !== null) {
        this.source.stop();
        this.source.onended = null;
      }
      this.isPlaying = false;
      return this;
    }
    console.warn("THREE.Audio: this Audio has no playback control.");
  }
  connect() {
    if (this.filters.length > 0) {
      this.source.connect(this.filters[0]);
      for (let A = 1, e = this.filters.length; A < e; A++) {
        this.filters[A - 1].connect(this.filters[A]);
      }
      this.filters[this.filters.length - 1].connect(this.getOutput());
    } else {
      this.source.connect(this.getOutput());
    }
    this._connected = true;
    return this;
  }
  disconnect() {
    if (this.filters.length > 0) {
      this.source.disconnect(this.filters[0]);
      for (let A = 1, e = this.filters.length; A < e; A++) {
        this.filters[A - 1].disconnect(this.filters[A]);
      }
      this.filters[this.filters.length - 1].disconnect(this.getOutput());
    } else {
      this.source.disconnect(this.getOutput());
    }
    this._connected = false;
    return this;
  }
  getFilters() {
    return this.filters;
  }
  setFilters(A) {
    A ||= [];
    if (this._connected === true) {
      this.disconnect();
      this.filters = A.slice();
      this.connect();
    } else {
      this.filters = A.slice();
    }
    return this;
  }
  setDetune(A) {
    this.detune = A;
    if (this.source.detune !== undefined) {
      if (this.isPlaying === true) {
        this.source.detune.setTargetAtTime(
          this.detune,
          this.context.currentTime,
          0.01,
        );
      }
      return this;
    }
  }
  getDetune() {
    return this.detune;
  }
  getFilter() {
    return this.getFilters()[0];
  }
  setFilter(A) {
    return this.setFilters(A ? [A] : []);
  }
  setPlaybackRate(A) {
    if (this.hasPlaybackControl !== false) {
      this.playbackRate = A;
      if (this.isPlaying === true) {
        this.source.playbackRate.setTargetAtTime(
          this.playbackRate,
          this.context.currentTime,
          0.01,
        );
      }
      return this;
    }
    console.warn("THREE.Audio: this Audio has no playback control.");
  }
  getPlaybackRate() {
    return this.playbackRate;
  }
  onEnded() {
    this.isPlaying = false;
  }
  getLoop() {
    if (this.hasPlaybackControl === false) {
      console.warn("THREE.Audio: this Audio has no playback control.");
      return false;
    } else {
      return this.loop;
    }
  }
  setLoop(A) {
    if (this.hasPlaybackControl !== false) {
      this.loop = A;
      if (this.isPlaying === true) {
        this.source.loop = this.loop;
      }
      return this;
    }
    console.warn("THREE.Audio: this Audio has no playback control.");
  }
  setLoopStart(A) {
    this.loopStart = A;
    return this;
  }
  setLoopEnd(A) {
    this.loopEnd = A;
    return this;
  }
  getVolume() {
    return this.gain.gain.value;
  }
  setVolume(A) {
    this.gain.gain.setTargetAtTime(A, this.context.currentTime, 0.01);
    return this;
  }
}
const nQ = new Vector3();
const iQ = new Quaternion();
const rQ = new Vector3();
const oQ = new Vector3();
export class PositionalAudio extends Audio {
  constructor(A) {
    super(A);
    this.panner = this.context.createPanner();
    this.panner.panningModel = "HRTF";
    this.panner.connect(this.gain);
  }
  connect() {
    super.connect();
    this.panner.connect(this.gain);
  }
  disconnect() {
    super.disconnect();
    this.panner.disconnect(this.gain);
  }
  getOutput() {
    return this.panner;
  }
  getRefDistance() {
    return this.panner.refDistance;
  }
  setRefDistance(A) {
    this.panner.refDistance = A;
    return this;
  }
  getRolloffFactor() {
    return this.panner.rolloffFactor;
  }
  setRolloffFactor(A) {
    this.panner.rolloffFactor = A;
    return this;
  }
  getDistanceModel() {
    return this.panner.distanceModel;
  }
  setDistanceModel(A) {
    this.panner.distanceModel = A;
    return this;
  }
  getMaxDistance() {
    return this.panner.maxDistance;
  }
  setMaxDistance(A) {
    this.panner.maxDistance = A;
    return this;
  }
  setDirectionalCone(A, e, t) {
    this.panner.coneInnerAngle = A;
    this.panner.coneOuterAngle = e;
    this.panner.coneOuterGain = t;
    return this;
  }
  updateMatrixWorld(A) {
    super.updateMatrixWorld(A);
    if (this.hasPlaybackControl === true && this.isPlaying === false) {
      return;
    }
    this.matrixWorld.decompose(nQ, iQ, rQ);
    oQ.set(0, 0, 1).applyQuaternion(iQ);
    const e = this.panner;
    if (e.positionX) {
      const A = this.context.currentTime + this.listener.timeDelta;
      e.positionX.linearRampToValueAtTime(nQ.x, A);
      e.positionY.linearRampToValueAtTime(nQ.y, A);
      e.positionZ.linearRampToValueAtTime(nQ.z, A);
      e.orientationX.linearRampToValueAtTime(oQ.x, A);
      e.orientationY.linearRampToValueAtTime(oQ.y, A);
      e.orientationZ.linearRampToValueAtTime(oQ.z, A);
    } else {
      e.setPosition(nQ.x, nQ.y, nQ.z);
      e.setOrientation(oQ.x, oQ.y, oQ.z);
    }
  }
}
export class AudioAnalyser {
  constructor(A, e = 2048) {
    this.analyser = A.context.createAnalyser();
    this.analyser.fftSize = e;
    this.data = new Uint8Array(this.analyser.frequencyBinCount);
    A.getOutput().connect(this.analyser);
  }
  getFrequencyData() {
    this.analyser.getByteFrequencyData(this.data);
    return this.data;
  }
  getAverageFrequency() {
    let A = 0;
    const e = this.getFrequencyData();
    for (let t = 0; t < e.length; t++) {
      A += e[t];
    }
    return A / e.length;
  }
}
export class PropertyMixer {
  constructor(A, e, t) {
    let n;
    let i;
    let r;
    this.binding = A;
    this.valueSize = t;
    switch (e) {
      case "quaternion":
        n = this._slerp;
        i = this._slerpAdditive;
        r = this._setAdditiveIdentityQuaternion;
        this.buffer = new Float64Array(t * 6);
        this._workIndex = 5;
        break;
      case "string":
      case "bool":
        n = this._select;
        i = this._select;
        r = this._setAdditiveIdentityOther;
        this.buffer = new Array(t * 5);
        break;
      default:
        n = this._lerp;
        i = this._lerpAdditive;
        r = this._setAdditiveIdentityNumeric;
        this.buffer = new Float64Array(t * 5);
    }
    this._mixBufferRegion = n;
    this._mixBufferRegionAdditive = i;
    this._setIdentity = r;
    this._origIndex = 3;
    this._addIndex = 4;
    this.cumulativeWeight = 0;
    this.cumulativeWeightAdditive = 0;
    this.useCount = 0;
    this.referenceCount = 0;
  }
  accumulate(A, e) {
    const t = this.buffer;
    const n = this.valueSize;
    const i = A * n + n;
    let r = this.cumulativeWeight;
    if (r === 0) {
      for (let A = 0; A !== n; ++A) {
        t[i + A] = t[A];
      }
      r = e;
    } else {
      r += e;
      const A = e / r;
      this._mixBufferRegion(t, i, 0, A, n);
    }
    this.cumulativeWeight = r;
  }
  accumulateAdditive(A) {
    const e = this.buffer;
    const t = this.valueSize;
    const n = t * this._addIndex;
    if (this.cumulativeWeightAdditive === 0) {
      this._setIdentity();
    }
    this._mixBufferRegionAdditive(e, n, 0, A, t);
    this.cumulativeWeightAdditive += A;
  }
  apply(A) {
    const e = this.valueSize;
    const t = this.buffer;
    const n = A * e + e;
    const i = this.cumulativeWeight;
    const r = this.cumulativeWeightAdditive;
    const o = this.binding;
    this.cumulativeWeight = 0;
    this.cumulativeWeightAdditive = 0;
    if (i < 1) {
      const A = e * this._origIndex;
      this._mixBufferRegion(t, n, A, 1 - i, e);
    }
    if (r > 0) {
      this._mixBufferRegionAdditive(t, n, this._addIndex * e, 1, e);
    }
    for (let A = e, i = e + e; A !== i; ++A) {
      if (t[A] !== t[A + e]) {
        o.setValue(t, n);
        break;
      }
    }
  }
  saveOriginalState() {
    const A = this.binding;
    const e = this.buffer;
    const t = this.valueSize;
    const n = t * this._origIndex;
    A.getValue(e, n);
    for (let A = t, i = n; A !== i; ++A) {
      e[A] = e[n + (A % t)];
    }
    this._setIdentity();
    this.cumulativeWeight = 0;
    this.cumulativeWeightAdditive = 0;
  }
  restoreOriginalState() {
    const A = this.valueSize * 3;
    this.binding.setValue(this.buffer, A);
  }
  _setAdditiveIdentityNumeric() {
    const A = this._addIndex * this.valueSize;
    const e = A + this.valueSize;
    for (let t = A; t < e; t++) {
      this.buffer[t] = 0;
    }
  }
  _setAdditiveIdentityQuaternion() {
    this._setAdditiveIdentityNumeric();
    this.buffer[this._addIndex * this.valueSize + 3] = 1;
  }
  _setAdditiveIdentityOther() {
    const A = this._origIndex * this.valueSize;
    const e = this._addIndex * this.valueSize;
    for (let t = 0; t < this.valueSize; t++) {
      this.buffer[e + t] = this.buffer[A + t];
    }
  }
  _select(A, e, t, n, i) {
    if (n >= 0.5) {
      for (let n = 0; n !== i; ++n) {
        A[e + n] = A[t + n];
      }
    }
  }
  _slerp(A, e, t, n) {
    Quaternion.slerpFlat(A, e, A, e, A, t, n);
  }
  _slerpAdditive(A, e, t, n, i) {
    const r = this._workIndex * i;
    Quaternion.multiplyQuaternionsFlat(A, r, A, e, A, t);
    Quaternion.slerpFlat(A, e, A, e, A, r, n);
  }
  _lerp(A, e, t, n, i) {
    const r = 1 - n;
    for (let o = 0; o !== i; ++o) {
      const i = e + o;
      A[i] = A[i] * r + A[t + o] * n;
    }
  }
  _lerpAdditive(A, e, t, n, i) {
    for (let r = 0; r !== i; ++r) {
      const i = e + r;
      A[i] = A[i] + A[t + r] * n;
    }
  }
}
const cQ = new RegExp("[\\[\\]\\.:\\/]", "g");
const gQ = "[^" + "\\[\\]\\.:\\/".replace("\\.", "") + "]";
const EQ = new RegExp(
  "^" +
    /((?:WC+[\/:])*)/.source.replace("WC", "[^\\[\\]\\.:\\/]") +
    /(WCOD+)?/.source.replace("WCOD", gQ) +
    /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", "[^\\[\\]\\.:\\/]") +
    /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", "[^\\[\\]\\.:\\/]") +
    "$",
);
const QQ = ["material", "materials", "bones", "map"];
export class PropertyBinding {
  constructor(A, e, t) {
    this.path = e;
    this.parsedPath = t || PropertyBinding.parseTrackName(e);
    this.node = PropertyBinding.findNode(A, this.parsedPath.nodeName);
    this.rootNode = A;
    this.getValue = this._getValue_unbound;
    this.setValue = this._setValue_unbound;
  }
  static create(A, e, t) {
    if (A && A.isAnimationObjectGroup) {
      return new PropertyBinding.Composite(A, e, t);
    } else {
      return new PropertyBinding(A, e, t);
    }
  }
  static sanitizeNodeName(A) {
    return A.replace(/\s/g, "_").replace(cQ, "");
  }
  static parseTrackName(A) {
    const e = EQ.exec(A);
    if (e === null) {
      throw new Error("PropertyBinding: Cannot parse trackName: " + A);
    }
    const t = {
      nodeName: e[2],
      objectName: e[3],
      objectIndex: e[4],
      propertyName: e[5],
      propertyIndex: e[6],
    };
    const n = t.nodeName && t.nodeName.lastIndexOf(".");
    if (n !== undefined && n !== -1) {
      const A = t.nodeName.substring(n + 1);
      if (QQ.indexOf(A) !== -1) {
        t.nodeName = t.nodeName.substring(0, n);
        t.objectName = A;
      }
    }
    if (t.propertyName === null || t.propertyName.length === 0) {
      throw new Error(
        "PropertyBinding: can not parse propertyName from trackName: " + A,
      );
    }
    return t;
  }
  static findNode(A, e) {
    if (
      e === undefined ||
      e === "" ||
      e === "." ||
      e === -1 ||
      e === A.name ||
      e === A.uuid
    ) {
      return A;
    }
    if (A.skeleton) {
      const t = A.skeleton.getBoneByName(e);
      if (t !== undefined) {
        return t;
      }
    }
    if (A.children) {
      const t = function (A) {
        for (let n = 0; n < A.length; n++) {
          const i = A[n];
          if (i.name === e || i.uuid === e) {
            return i;
          }
          const r = t(i.children);
          if (r) {
            return r;
          }
        }
        return null;
      };
      const n = t(A.children);
      if (n) {
        return n;
      }
    }
    return null;
  }
  _getValue_unavailable() {}
  _setValue_unavailable() {}
  _getValue_direct(A, e) {
    A[e] = this.targetObject[this.propertyName];
  }
  _getValue_array(A, e) {
    const t = this.resolvedProperty;
    for (let n = 0, i = t.length; n !== i; ++n) {
      A[e++] = t[n];
    }
  }
  _getValue_arrayElement(A, e) {
    A[e] = this.resolvedProperty[this.propertyIndex];
  }
  _getValue_toArray(A, e) {
    this.resolvedProperty.toArray(A, e);
  }
  _setValue_direct(A, e) {
    this.targetObject[this.propertyName] = A[e];
  }
  _setValue_direct_setNeedsUpdate(A, e) {
    this.targetObject[this.propertyName] = A[e];
    this.targetObject.needsUpdate = true;
  }
  _setValue_direct_setMatrixWorldNeedsUpdate(A, e) {
    this.targetObject[this.propertyName] = A[e];
    this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_array(A, e) {
    const t = this.resolvedProperty;
    for (let n = 0, i = t.length; n !== i; ++n) {
      t[n] = A[e++];
    }
  }
  _setValue_array_setNeedsUpdate(A, e) {
    const t = this.resolvedProperty;
    for (let n = 0, i = t.length; n !== i; ++n) {
      t[n] = A[e++];
    }
    this.targetObject.needsUpdate = true;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(A, e) {
    const t = this.resolvedProperty;
    for (let n = 0, i = t.length; n !== i; ++n) {
      t[n] = A[e++];
    }
    this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_arrayElement(A, e) {
    this.resolvedProperty[this.propertyIndex] = A[e];
  }
  _setValue_arrayElement_setNeedsUpdate(A, e) {
    this.resolvedProperty[this.propertyIndex] = A[e];
    this.targetObject.needsUpdate = true;
  }
  _setValue_arrayElement_setMatrixWorldNeedsUpdate(A, e) {
    this.resolvedProperty[this.propertyIndex] = A[e];
    this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_fromArray(A, e) {
    this.resolvedProperty.fromArray(A, e);
  }
  _setValue_fromArray_setNeedsUpdate(A, e) {
    this.resolvedProperty.fromArray(A, e);
    this.targetObject.needsUpdate = true;
  }
  _setValue_fromArray_setMatrixWorldNeedsUpdate(A, e) {
    this.resolvedProperty.fromArray(A, e);
    this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _getValue_unbound(A, e) {
    this.bind();
    this.getValue(A, e);
  }
  _setValue_unbound(A, e) {
    this.bind();
    this.setValue(A, e);
  }
  bind() {
    let A = this.node;
    const e = this.parsedPath;
    const t = e.objectName;
    const n = e.propertyName;
    let i = e.propertyIndex;
    if (!A) {
      A = PropertyBinding.findNode(this.rootNode, e.nodeName);
      this.node = A;
    }
    this.getValue = this._getValue_unavailable;
    this.setValue = this._setValue_unavailable;
    if (!A) {
      console.error(
        "THREE.PropertyBinding: Trying to update node for track: " +
          this.path +
          " but it wasn't found.",
      );
      return;
    }
    if (t) {
      let n = e.objectIndex;
      switch (t) {
        case "materials":
          if (!A.material) {
            console.error(
              "THREE.PropertyBinding: Can not bind to material as node does not have a material.",
              this,
            );
            return;
          }
          if (!A.material.materials) {
            console.error(
              "THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",
              this,
            );
            return;
          }
          A = A.material.materials;
          break;
        case "bones":
          if (!A.skeleton) {
            console.error(
              "THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",
              this,
            );
            return;
          }
          A = A.skeleton.bones;
          for (let e = 0; e < A.length; e++) {
            if (A[e].name === n) {
              n = e;
              break;
            }
          }
          break;
        case "map":
          if ("map" in A) {
            A = A.map;
            break;
          }
          if (!A.material) {
            console.error(
              "THREE.PropertyBinding: Can not bind to material as node does not have a material.",
              this,
            );
            return;
          }
          if (!A.material.map) {
            console.error(
              "THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",
              this,
            );
            return;
          }
          A = A.material.map;
          break;
        default:
          if (A[t] === undefined) {
            console.error(
              "THREE.PropertyBinding: Can not bind to objectName of node undefined.",
              this,
            );
            return;
          }
          A = A[t];
      }
      if (n !== undefined) {
        if (A[n] === undefined) {
          console.error(
            "THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",
            this,
            A,
          );
          return;
        }
        A = A[n];
      }
    }
    const r = A[n];
    if (r === undefined) {
      const t = e.nodeName;
      console.error(
        "THREE.PropertyBinding: Trying to update property for track: " +
          t +
          "." +
          n +
          " but it wasn't found.",
        A,
      );
      return;
    }
    let o = this.Versioning.None;
    this.targetObject = A;
    if (A.needsUpdate !== undefined) {
      o = this.Versioning.NeedsUpdate;
    } else if (A.matrixWorldNeedsUpdate !== undefined) {
      o = this.Versioning.MatrixWorldNeedsUpdate;
    }
    let s = this.BindingType.Direct;
    if (i !== undefined) {
      if (n === "morphTargetInfluences") {
        if (!A.geometry) {
          console.error(
            "THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",
            this,
          );
          return;
        }
        if (!A.geometry.morphAttributes) {
          console.error(
            "THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",
            this,
          );
          return;
        }
        if (A.morphTargetDictionary[i] !== undefined) {
          i = A.morphTargetDictionary[i];
        }
      }
      s = this.BindingType.ArrayElement;
      this.resolvedProperty = r;
      this.propertyIndex = i;
    } else if (r.fromArray !== undefined && r.toArray !== undefined) {
      s = this.BindingType.HasFromToArray;
      this.resolvedProperty = r;
    } else if (Array.isArray(r)) {
      s = this.BindingType.EntireArray;
      this.resolvedProperty = r;
    } else {
      this.propertyName = n;
    }
    this.getValue = this.GetterByBindingType[s];
    this.setValue = this.SetterByBindingTypeAndVersioning[s][o];
  }
  unbind() {
    this.node = null;
    this.getValue = this._getValue_unbound;
    this.setValue = this._setValue_unbound;
  }
}
PropertyBinding.Composite = class {
  constructor(A, e, t) {
    const n = t || PropertyBinding.parseTrackName(e);
    this._targetGroup = A;
    this._bindings = A.subscribe_(e, n);
  }
  getValue(A, e) {
    this.bind();
    const t = this._targetGroup.nCachedObjects_;
    const n = this._bindings[t];
    if (n !== undefined) {
      n.getValue(A, e);
    }
  }
  setValue(A, e) {
    const t = this._bindings;
    for (
      let n = this._targetGroup.nCachedObjects_, i = t.length;
      n !== i;
      ++n
    ) {
      t[n].setValue(A, e);
    }
  }
  bind() {
    const A = this._bindings;
    for (
      let e = this._targetGroup.nCachedObjects_, t = A.length;
      e !== t;
      ++e
    ) {
      A[e].bind();
    }
  }
  unbind() {
    const A = this._bindings;
    for (
      let e = this._targetGroup.nCachedObjects_, t = A.length;
      e !== t;
      ++e
    ) {
      A[e].unbind();
    }
  }
};
PropertyBinding.prototype.BindingType = {
  Direct: 0,
  EntireArray: 1,
  ArrayElement: 2,
  HasFromToArray: 3,
};
PropertyBinding.prototype.Versioning = {
  None: 0,
  NeedsUpdate: 1,
  MatrixWorldNeedsUpdate: 2,
};
PropertyBinding.prototype.GetterByBindingType = [
  PropertyBinding.prototype._getValue_direct,
  PropertyBinding.prototype._getValue_array,
  PropertyBinding.prototype._getValue_arrayElement,
  PropertyBinding.prototype._getValue_toArray,
];
PropertyBinding.prototype.SetterByBindingTypeAndVersioning = [
  [
    PropertyBinding.prototype._setValue_direct,
    PropertyBinding.prototype._setValue_direct_setNeedsUpdate,
    PropertyBinding.prototype._setValue_direct_setMatrixWorldNeedsUpdate,
  ],
  [
    PropertyBinding.prototype._setValue_array,
    PropertyBinding.prototype._setValue_array_setNeedsUpdate,
    PropertyBinding.prototype._setValue_array_setMatrixWorldNeedsUpdate,
  ],
  [
    PropertyBinding.prototype._setValue_arrayElement,
    PropertyBinding.prototype._setValue_arrayElement_setNeedsUpdate,
    PropertyBinding.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate,
  ],
  [
    PropertyBinding.prototype._setValue_fromArray,
    PropertyBinding.prototype._setValue_fromArray_setNeedsUpdate,
    PropertyBinding.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate,
  ],
];
export class AnimationObjectGroup {
  constructor() {
    this.isAnimationObjectGroup = true;
    this.uuid = bt();
    this._objects = Array.prototype.slice.call(arguments);
    this.nCachedObjects_ = 0;
    const A = {};
    this._indicesByUUID = A;
    for (let e = 0, t = arguments.length; e !== t; ++e) {
      A[arguments[e].uuid] = e;
    }
    this._paths = [];
    this._parsedPaths = [];
    this._bindings = [];
    this._bindingsIndicesByPath = {};
    const e = this;
    this.stats = {
      objects: {
        get total() {
          return e._objects.length;
        },
        get inUse() {
          return this.total - e.nCachedObjects_;
        },
      },
      get bindingsPerObject() {
        return e._bindings.length;
      },
    };
  }
  add() {
    const A = this._objects;
    const e = this._indicesByUUID;
    const t = this._paths;
    const n = this._parsedPaths;
    const i = this._bindings;
    const r = i.length;
    let o = undefined;
    let s = A.length;
    let a = this.nCachedObjects_;
    for (let B = 0, c = arguments.length; B !== c; ++B) {
      const c = arguments[B];
      const g = c.uuid;
      let E = e[g];
      if (E === undefined) {
        E = s++;
        e[g] = E;
        A.push(c);
        for (let A = 0, e = r; A !== e; ++A) {
          i[A].push(new PropertyBinding(c, t[A], n[A]));
        }
      } else if (E < a) {
        o = A[E];
        const s = --a;
        const B = A[s];
        e[B.uuid] = E;
        A[E] = B;
        e[g] = s;
        A[s] = c;
        for (let A = 0, e = r; A !== e; ++A) {
          const e = i[A];
          const r = e[s];
          let o = e[E];
          e[E] = r;
          if (o === undefined) {
            o = new PropertyBinding(c, t[A], n[A]);
          }
          e[s] = o;
        }
      } else if (A[E] !== o) {
        console.error(
          "THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.",
        );
      }
    }
    this.nCachedObjects_ = a;
  }
  remove() {
    const A = this._objects;
    const e = this._indicesByUUID;
    const t = this._bindings;
    const n = t.length;
    let i = this.nCachedObjects_;
    for (let r = 0, o = arguments.length; r !== o; ++r) {
      const o = arguments[r];
      const s = o.uuid;
      const a = e[s];
      if (a !== undefined && a >= i) {
        const r = i++;
        const B = A[r];
        e[B.uuid] = a;
        A[a] = B;
        e[s] = r;
        A[r] = o;
        for (let A = 0, e = n; A !== e; ++A) {
          const e = t[A];
          const n = e[r];
          const i = e[a];
          e[a] = n;
          e[r] = i;
        }
      }
    }
    this.nCachedObjects_ = i;
  }
  uncache() {
    const A = this._objects;
    const e = this._indicesByUUID;
    const t = this._bindings;
    const n = t.length;
    let i = this.nCachedObjects_;
    let r = A.length;
    for (let o = 0, s = arguments.length; o !== s; ++o) {
      const s = arguments[o].uuid;
      const a = e[s];
      if (a !== undefined) {
        delete e[s];
        if (a < i) {
          const o = --i;
          const s = A[o];
          const B = --r;
          const c = A[B];
          e[s.uuid] = a;
          A[a] = s;
          e[c.uuid] = o;
          A[o] = c;
          A.pop();
          for (let A = 0, e = n; A !== e; ++A) {
            const e = t[A];
            const n = e[o];
            const i = e[B];
            e[a] = n;
            e[o] = i;
            e.pop();
          }
        } else {
          const i = --r;
          const o = A[i];
          if (i > 0) {
            e[o.uuid] = a;
          }
          A[a] = o;
          A.pop();
          for (let A = 0, e = n; A !== e; ++A) {
            const e = t[A];
            e[a] = e[i];
            e.pop();
          }
        }
      }
    }
    this.nCachedObjects_ = i;
  }
  subscribe_(A, e) {
    const t = this._bindingsIndicesByPath;
    let n = t[A];
    const i = this._bindings;
    if (n !== undefined) {
      return i[n];
    }
    const r = this._paths;
    const o = this._parsedPaths;
    const s = this._objects;
    const a = s.length;
    const B = this.nCachedObjects_;
    const c = new Array(a);
    n = i.length;
    t[A] = n;
    r.push(A);
    o.push(e);
    i.push(c);
    for (let t = B, n = s.length; t !== n; ++t) {
      const n = s[t];
      c[t] = new PropertyBinding(n, A, e);
    }
    return c;
  }
  unsubscribe_(A) {
    const e = this._bindingsIndicesByPath;
    const t = e[A];
    if (t !== undefined) {
      const n = this._paths;
      const i = this._parsedPaths;
      const r = this._bindings;
      const o = r.length - 1;
      const s = r[o];
      e[A[o]] = t;
      r[t] = s;
      r.pop();
      i[t] = i[o];
      i.pop();
      n[t] = n[o];
      n.pop();
    }
  }
}
export class AnimationAction {
  constructor(A, e, t = null, n = e.blendMode) {
    this._mixer = A;
    this._clip = e;
    this._localRoot = t;
    this.blendMode = n;
    const i = e.tracks;
    const r = i.length;
    const o = new Array(r);
    const s = {
      endingStart: ZeroCurvatureEnding,
      endingEnd: ZeroCurvatureEnding,
    };
    for (let A = 0; A !== r; ++A) {
      const e = i[A].createInterpolant(null);
      o[A] = e;
      e.settings = s;
    }
    this._interpolantSettings = s;
    this._interpolants = o;
    this._propertyBindings = new Array(r);
    this._cacheIndex = null;
    this._byClipCacheIndex = null;
    this._timeScaleInterpolant = null;
    this._weightInterpolant = null;
    this.loop = LoopRepeat;
    this._loopCount = -1;
    this._startTime = null;
    this.time = 0;
    this.timeScale = 1;
    this._effectiveTimeScale = 1;
    this.weight = 1;
    this._effectiveWeight = 1;
    this.repetitions = Infinity;
    this.paused = false;
    this.enabled = true;
    this.clampWhenFinished = false;
    this.zeroSlopeAtStart = true;
    this.zeroSlopeAtEnd = true;
  }
  play() {
    this._mixer._activateAction(this);
    return this;
  }
  stop() {
    this._mixer._deactivateAction(this);
    return this.reset();
  }
  reset() {
    this.paused = false;
    this.enabled = true;
    this.time = 0;
    this._loopCount = -1;
    this._startTime = null;
    return this.stopFading().stopWarping();
  }
  isRunning() {
    return (
      this.enabled &&
      !this.paused &&
      this.timeScale !== 0 &&
      this._startTime === null &&
      this._mixer._isActiveAction(this)
    );
  }
  isScheduled() {
    return this._mixer._isActiveAction(this);
  }
  startAt(A) {
    this._startTime = A;
    return this;
  }
  setLoop(A, e) {
    this.loop = A;
    this.repetitions = e;
    return this;
  }
  setEffectiveWeight(A) {
    this.weight = A;
    this._effectiveWeight = this.enabled ? A : 0;
    return this.stopFading();
  }
  getEffectiveWeight() {
    return this._effectiveWeight;
  }
  fadeIn(A) {
    return this._scheduleFading(A, 0, 1);
  }
  fadeOut(A) {
    return this._scheduleFading(A, 1, 0);
  }
  crossFadeFrom(A, e, t) {
    A.fadeOut(e);
    this.fadeIn(e);
    if (t) {
      const t = this._clip.duration;
      const n = A._clip.duration;
      const i = n / t;
      const r = t / n;
      A.warp(1, i, e);
      this.warp(r, 1, e);
    }
    return this;
  }
  crossFadeTo(A, e, t) {
    return A.crossFadeFrom(this, e, t);
  }
  stopFading() {
    const A = this._weightInterpolant;
    if (A !== null) {
      this._weightInterpolant = null;
      this._mixer._takeBackControlInterpolant(A);
    }
    return this;
  }
  setEffectiveTimeScale(A) {
    this.timeScale = A;
    this._effectiveTimeScale = this.paused ? 0 : A;
    return this.stopWarping();
  }
  getEffectiveTimeScale() {
    return this._effectiveTimeScale;
  }
  setDuration(A) {
    this.timeScale = this._clip.duration / A;
    return this.stopWarping();
  }
  syncWith(A) {
    this.time = A.time;
    this.timeScale = A.timeScale;
    return this.stopWarping();
  }
  halt(A) {
    return this.warp(this._effectiveTimeScale, 0, A);
  }
  warp(A, e, t) {
    const n = this._mixer;
    const i = n.time;
    const r = this.timeScale;
    let o = this._timeScaleInterpolant;
    if (o === null) {
      o = n._lendControlInterpolant();
      this._timeScaleInterpolant = o;
    }
    const s = o.parameterPositions;
    const a = o.sampleValues;
    s[0] = i;
    s[1] = i + t;
    a[0] = A / r;
    a[1] = e / r;
    return this;
  }
  stopWarping() {
    const A = this._timeScaleInterpolant;
    if (A !== null) {
      this._timeScaleInterpolant = null;
      this._mixer._takeBackControlInterpolant(A);
    }
    return this;
  }
  getMixer() {
    return this._mixer;
  }
  getClip() {
    return this._clip;
  }
  getRoot() {
    return this._localRoot || this._mixer._root;
  }
  _update(A, e, t, n) {
    if (!this.enabled) {
      this._updateWeight(A);
      return;
    }
    const i = this._startTime;
    if (i !== null) {
      const n = (A - i) * t;
      if (n < 0 || t === 0) {
        e = 0;
      } else {
        this._startTime = null;
        e = t * n;
      }
    }
    e *= this._updateTimeScale(A);
    const r = this._updateTime(e);
    const o = this._updateWeight(A);
    if (o > 0) {
      const A = this._interpolants;
      const e = this._propertyBindings;
      switch (this.blendMode) {
        case AdditiveAnimationBlendMode:
          for (let t = 0, n = A.length; t !== n; ++t) {
            A[t].evaluate(r);
            e[t].accumulateAdditive(o);
          }
          break;
        case NormalAnimationBlendMode:
        default:
          for (let t = 0, i = A.length; t !== i; ++t) {
            A[t].evaluate(r);
            e[t].accumulate(n, o);
          }
      }
    }
  }
  _updateWeight(A) {
    let e = 0;
    if (this.enabled) {
      e = this.weight;
      const t = this._weightInterpolant;
      if (t !== null) {
        const n = t.evaluate(A)[0];
        e *= n;
        if (A > t.parameterPositions[1]) {
          this.stopFading();
          if (n === 0) {
            this.enabled = false;
          }
        }
      }
    }
    this._effectiveWeight = e;
    return e;
  }
  _updateTimeScale(A) {
    let e = 0;
    if (!this.paused) {
      e = this.timeScale;
      const t = this._timeScaleInterpolant;
      if (t !== null) {
        e *= t.evaluate(A)[0];
        if (A > t.parameterPositions[1]) {
          this.stopWarping();
          if (e === 0) {
            this.paused = true;
          } else {
            this.timeScale = e;
          }
        }
      }
    }
    this._effectiveTimeScale = e;
    return e;
  }
  _updateTime(A) {
    const e = this._clip.duration;
    const t = this.loop;
    let n = this.time + A;
    let i = this._loopCount;
    const r = t === LoopPingPong;
    if (A === 0) {
      if (i === -1) {
        return n;
      } else if (r && (i & 1) == 1) {
        return e - n;
      } else {
        return n;
      }
    }
    if (t === LoopOnce) {
      if (i === -1) {
        this._loopCount = 0;
        this._setEndings(true, true, false);
      }
      A: {
        if (n >= e) {
          n = e;
        } else {
          if (!(n < 0)) {
            this.time = n;
            break A;
          }
          n = 0;
        }
        if (this.clampWhenFinished) {
          this.paused = true;
        } else {
          this.enabled = false;
        }
        this.time = n;
        this._mixer.dispatchEvent({
          type: "finished",
          action: this,
          direction: A < 0 ? -1 : 1,
        });
      }
    } else {
      if (i === -1) {
        if (A >= 0) {
          i = 0;
          this._setEndings(true, this.repetitions === 0, r);
        } else {
          this._setEndings(this.repetitions === 0, true, r);
        }
      }
      if (n >= e || n < 0) {
        const t = Math.floor(n / e);
        n -= e * t;
        i += Math.abs(t);
        const o = this.repetitions - i;
        if (o <= 0) {
          if (this.clampWhenFinished) {
            this.paused = true;
          } else {
            this.enabled = false;
          }
          n = A > 0 ? e : 0;
          this.time = n;
          this._mixer.dispatchEvent({
            type: "finished",
            action: this,
            direction: A > 0 ? 1 : -1,
          });
        } else {
          if (o === 1) {
            const e = A < 0;
            this._setEndings(e, !e, r);
          } else {
            this._setEndings(false, false, r);
          }
          this._loopCount = i;
          this.time = n;
          this._mixer.dispatchEvent({
            type: "loop",
            action: this,
            loopDelta: t,
          });
        }
      } else {
        this.time = n;
      }
      if (r && (i & 1) == 1) {
        return e - n;
      }
    }
    return n;
  }
  _setEndings(A, e, t) {
    const n = this._interpolantSettings;
    if (t) {
      n.endingStart = ZeroSlopeEnding;
      n.endingEnd = ZeroSlopeEnding;
    } else {
      n.endingStart = A
        ? this.zeroSlopeAtStart
          ? ZeroSlopeEnding
          : ZeroCurvatureEnding
        : WrapAroundEnding;
      n.endingEnd = e
        ? this.zeroSlopeAtEnd
          ? ZeroSlopeEnding
          : ZeroCurvatureEnding
        : WrapAroundEnding;
    }
  }
  _scheduleFading(A, e, t) {
    const n = this._mixer;
    const i = n.time;
    let r = this._weightInterpolant;
    if (r === null) {
      r = n._lendControlInterpolant();
      this._weightInterpolant = r;
    }
    const o = r.parameterPositions;
    const s = r.sampleValues;
    o[0] = i;
    s[0] = e;
    o[1] = i + A;
    s[1] = t;
    return this;
  }
}
const wQ = new Float32Array(1);
export class AnimationMixer extends EventDispatcher {
  constructor(A) {
    super();
    this._root = A;
    this._initMemoryManager();
    this._accuIndex = 0;
    this.time = 0;
    this.timeScale = 1;
  }
  _bindAction(A, e) {
    const t = A._localRoot || this._root;
    const n = A._clip.tracks;
    const i = n.length;
    const r = A._propertyBindings;
    const o = A._interpolants;
    const s = t.uuid;
    const a = this._bindingsByRootAndName;
    let B = a[s];
    if (B === undefined) {
      B = {};
      a[s] = B;
    }
    for (let A = 0; A !== i; ++A) {
      const i = n[A];
      const a = i.name;
      let c = B[a];
      if (c !== undefined) {
        ++c.referenceCount;
        r[A] = c;
      } else {
        c = r[A];
        if (c !== undefined) {
          if (c._cacheIndex === null) {
            ++c.referenceCount;
            this._addInactiveBinding(c, s, a);
          }
          continue;
        }
        const n = e && e._propertyBindings[A].binding.parsedPath;
        c = new PropertyMixer(
          PropertyBinding.create(t, a, n),
          i.ValueTypeName,
          i.getValueSize(),
        );
        ++c.referenceCount;
        this._addInactiveBinding(c, s, a);
        r[A] = c;
      }
      o[A].resultBuffer = c.buffer;
    }
  }
  _activateAction(A) {
    if (!this._isActiveAction(A)) {
      if (A._cacheIndex === null) {
        const e = (A._localRoot || this._root).uuid;
        const t = A._clip.uuid;
        const n = this._actionsByClip[t];
        this._bindAction(A, n && n.knownActions[0]);
        this._addInactiveAction(A, t, e);
      }
      const e = A._propertyBindings;
      for (let A = 0, t = e.length; A !== t; ++A) {
        const t = e[A];
        if (t.useCount++ == 0) {
          this._lendBinding(t);
          t.saveOriginalState();
        }
      }
      this._lendAction(A);
    }
  }
  _deactivateAction(A) {
    if (this._isActiveAction(A)) {
      const e = A._propertyBindings;
      for (let A = 0, t = e.length; A !== t; ++A) {
        const t = e[A];
        if (--t.useCount == 0) {
          t.restoreOriginalState();
          this._takeBackBinding(t);
        }
      }
      this._takeBackAction(A);
    }
  }
  _initMemoryManager() {
    this._actions = [];
    this._nActiveActions = 0;
    this._actionsByClip = {};
    this._bindings = [];
    this._nActiveBindings = 0;
    this._bindingsByRootAndName = {};
    this._controlInterpolants = [];
    this._nActiveControlInterpolants = 0;
    const A = this;
    this.stats = {
      actions: {
        get total() {
          return A._actions.length;
        },
        get inUse() {
          return A._nActiveActions;
        },
      },
      bindings: {
        get total() {
          return A._bindings.length;
        },
        get inUse() {
          return A._nActiveBindings;
        },
      },
      controlInterpolants: {
        get total() {
          return A._controlInterpolants.length;
        },
        get inUse() {
          return A._nActiveControlInterpolants;
        },
      },
    };
  }
  _isActiveAction(A) {
    const e = A._cacheIndex;
    return e !== null && e < this._nActiveActions;
  }
  _addInactiveAction(A, e, t) {
    const n = this._actions;
    const i = this._actionsByClip;
    let r = i[e];
    if (r === undefined) {
      r = {
        knownActions: [A],
        actionByRoot: {},
      };
      A._byClipCacheIndex = 0;
      i[e] = r;
    } else {
      const e = r.knownActions;
      A._byClipCacheIndex = e.length;
      e.push(A);
    }
    A._cacheIndex = n.length;
    n.push(A);
    r.actionByRoot[t] = A;
  }
  _removeInactiveAction(A) {
    const e = this._actions;
    const t = e[e.length - 1];
    const n = A._cacheIndex;
    t._cacheIndex = n;
    e[n] = t;
    e.pop();
    A._cacheIndex = null;
    const i = A._clip.uuid;
    const r = this._actionsByClip;
    const o = r[i];
    const s = o.knownActions;
    const a = s[s.length - 1];
    const B = A._byClipCacheIndex;
    a._byClipCacheIndex = B;
    s[B] = a;
    s.pop();
    A._byClipCacheIndex = null;
    delete o.actionByRoot[(A._localRoot || this._root).uuid];
    if (s.length === 0) {
      delete r[i];
    }
    this._removeInactiveBindingsForAction(A);
  }
  _removeInactiveBindingsForAction(A) {
    const e = A._propertyBindings;
    for (let A = 0, t = e.length; A !== t; ++A) {
      const t = e[A];
      if (--t.referenceCount == 0) {
        this._removeInactiveBinding(t);
      }
    }
  }
  _lendAction(A) {
    const e = this._actions;
    const t = A._cacheIndex;
    const n = this._nActiveActions++;
    const i = e[n];
    A._cacheIndex = n;
    e[n] = A;
    i._cacheIndex = t;
    e[t] = i;
  }
  _takeBackAction(A) {
    const e = this._actions;
    const t = A._cacheIndex;
    const n = --this._nActiveActions;
    const i = e[n];
    A._cacheIndex = n;
    e[n] = A;
    i._cacheIndex = t;
    e[t] = i;
  }
  _addInactiveBinding(A, e, t) {
    const n = this._bindingsByRootAndName;
    const i = this._bindings;
    let r = n[e];
    if (r === undefined) {
      r = {};
      n[e] = r;
    }
    r[t] = A;
    A._cacheIndex = i.length;
    i.push(A);
  }
  _removeInactiveBinding(A) {
    const e = this._bindings;
    const t = A.binding;
    const n = t.rootNode.uuid;
    const i = t.path;
    const r = this._bindingsByRootAndName;
    const o = r[n];
    const s = e[e.length - 1];
    const a = A._cacheIndex;
    s._cacheIndex = a;
    e[a] = s;
    e.pop();
    delete o[i];
    if (Object.keys(o).length === 0) {
      delete r[n];
    }
  }
  _lendBinding(A) {
    const e = this._bindings;
    const t = A._cacheIndex;
    const n = this._nActiveBindings++;
    const i = e[n];
    A._cacheIndex = n;
    e[n] = A;
    i._cacheIndex = t;
    e[t] = i;
  }
  _takeBackBinding(A) {
    const e = this._bindings;
    const t = A._cacheIndex;
    const n = --this._nActiveBindings;
    const i = e[n];
    A._cacheIndex = n;
    e[n] = A;
    i._cacheIndex = t;
    e[t] = i;
  }
  _lendControlInterpolant() {
    const A = this._controlInterpolants;
    const e = this._nActiveControlInterpolants++;
    let t = A[e];
    if (t === undefined) {
      t = new LinearInterpolant(
        new Float32Array(2),
        new Float32Array(2),
        1,
        wQ,
      );
      t.__cacheIndex = e;
      A[e] = t;
    }
    return t;
  }
  _takeBackControlInterpolant(A) {
    const e = this._controlInterpolants;
    const t = A.__cacheIndex;
    const n = --this._nActiveControlInterpolants;
    const i = e[n];
    A.__cacheIndex = n;
    e[n] = A;
    i.__cacheIndex = t;
    e[t] = i;
  }
  clipAction(A, e, t) {
    const n = e || this._root;
    const i = n.uuid;
    let r = typeof A == "string" ? AnimationClip.findByName(n, A) : A;
    const o = r !== null ? r.uuid : A;
    const s = this._actionsByClip[o];
    let a = null;
    if (t === undefined) {
      t = r !== null ? r.blendMode : NormalAnimationBlendMode;
    }
    if (s !== undefined) {
      const A = s.actionByRoot[i];
      if (A !== undefined && A.blendMode === t) {
        return A;
      }
      a = s.knownActions[0];
      if (r === null) {
        r = a._clip;
      }
    }
    if (r === null) {
      return null;
    }
    const B = new AnimationAction(this, r, e, t);
    this._bindAction(B, a);
    this._addInactiveAction(B, o, i);
    return B;
  }
  existingAction(A, e) {
    const t = e || this._root;
    const n = t.uuid;
    const i = typeof A == "string" ? AnimationClip.findByName(t, A) : A;
    const r = i ? i.uuid : A;
    const o = this._actionsByClip[r];
    return (o !== undefined && o.actionByRoot[n]) || null;
  }
  stopAllAction() {
    const A = this._actions;
    for (let e = this._nActiveActions - 1; e >= 0; --e) {
      A[e].stop();
    }
    return this;
  }
  update(A) {
    A *= this.timeScale;
    const e = this._actions;
    const t = this._nActiveActions;
    const n = (this.time += A);
    const i = Math.sign(A);
    const r = (this._accuIndex ^= 1);
    for (let o = 0; o !== t; ++o) {
      e[o]._update(n, A, i, r);
    }
    const o = this._bindings;
    const s = this._nActiveBindings;
    for (let A = 0; A !== s; ++A) {
      o[A].apply(r);
    }
    return this;
  }
  setTime(A) {
    this.time = 0;
    for (let A = 0; A < this._actions.length; A++) {
      this._actions[A].time = 0;
    }
    return this.update(A);
  }
  getRoot() {
    return this._root;
  }
  uncacheClip(A) {
    const e = this._actions;
    const t = A.uuid;
    const n = this._actionsByClip;
    const i = n[t];
    if (i !== undefined) {
      const A = i.knownActions;
      for (let t = 0, n = A.length; t !== n; ++t) {
        const n = A[t];
        this._deactivateAction(n);
        const i = n._cacheIndex;
        const r = e[e.length - 1];
        n._cacheIndex = null;
        n._byClipCacheIndex = null;
        r._cacheIndex = i;
        e[i] = r;
        e.pop();
        this._removeInactiveBindingsForAction(n);
      }
      delete n[t];
    }
  }
  uncacheRoot(A) {
    const e = A.uuid;
    const t = this._actionsByClip;
    for (const A in t) {
      const n = t[A].actionByRoot[e];
      if (n !== undefined) {
        this._deactivateAction(n);
        this._removeInactiveAction(n);
      }
    }
    const n = this._bindingsByRootAndName[e];
    if (n !== undefined) {
      for (const A in n) {
        const e = n[A];
        e.restoreOriginalState();
        this._removeInactiveBinding(e);
      }
    }
  }
  uncacheAction(A, e) {
    const t = this.existingAction(A, e);
    if (t !== null) {
      this._deactivateAction(t);
      this._removeInactiveAction(t);
    }
  }
}
export class Uniform {
  constructor(A) {
    this.value = A;
  }
  clone() {
    return new Uniform(
      this.value.clone === undefined ? this.value : this.value.clone(),
    );
  }
}
let MQ = 0;
export class UniformsGroup extends EventDispatcher {
  constructor() {
    super();
    this.isUniformsGroup = true;
    Object.defineProperty(this, "id", {
      value: MQ++,
    });
    this.name = "";
    this.usage = StaticDrawUsage;
    this.uniforms = [];
  }
  add(A) {
    this.uniforms.push(A);
    return this;
  }
  remove(A) {
    const e = this.uniforms.indexOf(A);
    if (e !== -1) {
      this.uniforms.splice(e, 1);
    }
    return this;
  }
  setName(A) {
    this.name = A;
    return this;
  }
  setUsage(A) {
    this.usage = A;
    return this;
  }
  dispose() {
    this.dispatchEvent({
      type: "dispose",
    });
    return this;
  }
  copy(A) {
    this.name = A.name;
    this.usage = A.usage;
    const e = A.uniforms;
    this.uniforms.length = 0;
    for (let A = 0, t = e.length; A < t; A++) {
      this.uniforms.push(e[A].clone());
    }
    return this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
export class InstancedInterleavedBuffer extends InterleavedBuffer {
  constructor(A, e, t = 1) {
    super(A, e);
    this.isInstancedInterleavedBuffer = true;
    this.meshPerAttribute = t;
  }
  copy(A) {
    super.copy(A);
    this.meshPerAttribute = A.meshPerAttribute;
    return this;
  }
  clone(A) {
    const e = super.clone(A);
    e.meshPerAttribute = this.meshPerAttribute;
    return e;
  }
  toJSON(A) {
    const e = super.toJSON(A);
    e.isInstancedInterleavedBuffer = true;
    e.meshPerAttribute = this.meshPerAttribute;
    return e;
  }
}
export class GLBufferAttribute {
  constructor(A, e, t, n, i) {
    this.isGLBufferAttribute = true;
    this.name = "";
    this.buffer = A;
    this.type = e;
    this.itemSize = t;
    this.elementSize = n;
    this.count = i;
    this.version = 0;
  }
  set needsUpdate(A) {
    if (A === true) {
      this.version++;
    }
  }
  setBuffer(A) {
    this.buffer = A;
    return this;
  }
  setType(A, e) {
    this.type = A;
    this.elementSize = e;
    return this;
  }
  setItemSize(A) {
    this.itemSize = A;
    return this;
  }
  setCount(A) {
    this.count = A;
    return this;
  }
}
export class Raycaster {
  constructor(A, e, t = 0, n = Infinity) {
    this.ray = new Ray(A, e);
    this.near = t;
    this.far = n;
    this.camera = null;
    this.layers = new Layers();
    this.params = {
      Mesh: {},
      Line: {
        threshold: 1,
      },
      LOD: {},
      Points: {
        threshold: 1,
      },
      Sprite: {},
    };
  }
  set(A, e) {
    this.ray.set(A, e);
  }
  setFromCamera(A, e) {
    if (e.isPerspectiveCamera) {
      this.ray.origin.setFromMatrixPosition(e.matrixWorld);
      this.ray.direction
        .set(A.x, A.y, 0.5)
        .unproject(e)
        .sub(this.ray.origin)
        .normalize();
      this.camera = e;
    } else if (e.isOrthographicCamera) {
      this.ray.origin
        .set(A.x, A.y, (e.near + e.far) / (e.near - e.far))
        .unproject(e);
      this.ray.direction.set(0, 0, -1).transformDirection(e.matrixWorld);
      this.camera = e;
    } else {
      console.error("THREE.Raycaster: Unsupported camera type: " + e.type);
    }
  }
  intersectObject(A, _param3, e = []) {
    DQ(
      A,
      this,
      e,
      !(arguments.length > 1) || arguments[1] === undefined || arguments[1],
    );
    e.sort(FQ);
    return e;
  }
  intersectObjects(A) {
    let e =
      !(arguments.length > 1) || arguments[1] === undefined || arguments[1];
    let t =
      arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
    for (let n = 0, i = A.length; n < i; n++) {
      DQ(A[n], this, t, e);
    }
    t.sort(FQ);
    return t;
  }
}
function FQ(A, e) {
  return A.distance - e.distance;
}
function DQ(A, e, t, n) {
  if (A.layers.test(e.layers)) {
    A.raycast(e, t);
  }
  if (n === true) {
    const n = A.children;
    for (let A = 0, i = n.length; A < i; A++) {
      DQ(n[A], e, t, true);
    }
  }
}
export class Spherical {
  constructor(A = 1, e = 0, t = 0) {
    this.radius = A;
    this.phi = e;
    this.theta = t;
    return this;
  }
  set(A, e, t) {
    this.radius = A;
    this.phi = e;
    this.theta = t;
    return this;
  }
  copy(A) {
    this.radius = A.radius;
    this.phi = A.phi;
    this.theta = A.theta;
    return this;
  }
  makeSafe() {
    this.phi = Math.max(0.000001, Math.min(Math.PI - 0.000001, this.phi));
    return this;
  }
  setFromVector3(A) {
    return this.setFromCartesianCoords(A.x, A.y, A.z);
  }
  setFromCartesianCoords(A, e, t) {
    this.radius = Math.sqrt(A * A + e * e + t * t);
    if (this.radius === 0) {
      this.theta = 0;
      this.phi = 0;
    } else {
      this.theta = Math.atan2(A, t);
      this.phi = Math.acos(St(e / this.radius, -1, 1));
    }
    return this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
export class Cylindrical {
  constructor(A = 1, e = 0, t = 0) {
    this.radius = A;
    this.theta = e;
    this.y = t;
    return this;
  }
  set(A, e, t) {
    this.radius = A;
    this.theta = e;
    this.y = t;
    return this;
  }
  copy(A) {
    this.radius = A.radius;
    this.theta = A.theta;
    this.y = A.y;
    return this;
  }
  setFromVector3(A) {
    return this.setFromCartesianCoords(A.x, A.y, A.z);
  }
  setFromCartesianCoords(A, e, t) {
    this.radius = Math.sqrt(A * A + t * t);
    this.theta = Math.atan2(A, t);
    this.y = e;
    return this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const yQ = new Vector2();
export class Box2 {
  constructor(
    A = new Vector2(Infinity, Infinity),
    e = new Vector2(-Infinity, -Infinity),
  ) {
    this.isBox2 = true;
    this.min = A;
    this.max = e;
  }
  set(A, e) {
    this.min.copy(A);
    this.max.copy(e);
    return this;
  }
  setFromPoints(A) {
    this.makeEmpty();
    for (let e = 0, t = A.length; e < t; e++) {
      this.expandByPoint(A[e]);
    }
    return this;
  }
  setFromCenterAndSize(A, e) {
    const t = yQ.copy(e).multiplyScalar(0.5);
    this.min.copy(A).sub(t);
    this.max.copy(A).add(t);
    return this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(A) {
    this.min.copy(A.min);
    this.max.copy(A.max);
    return this;
  }
  makeEmpty() {
    this.min.x = this.min.y = Infinity;
    this.max.x = this.max.y = -Infinity;
    return this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y;
  }
  getCenter(A) {
    if (this.isEmpty()) {
      return A.set(0, 0);
    } else {
      return A.addVectors(this.min, this.max).multiplyScalar(0.5);
    }
  }
  getSize(A) {
    if (this.isEmpty()) {
      return A.set(0, 0);
    } else {
      return A.subVectors(this.max, this.min);
    }
  }
  expandByPoint(A) {
    this.min.min(A);
    this.max.max(A);
    return this;
  }
  expandByVector(A) {
    this.min.sub(A);
    this.max.add(A);
    return this;
  }
  expandByScalar(A) {
    this.min.addScalar(-A);
    this.max.addScalar(A);
    return this;
  }
  containsPoint(A) {
    return (
      !(A.x < this.min.x) &&
      !(A.x > this.max.x) &&
      !(A.y < this.min.y) &&
      !(A.y > this.max.y)
    );
  }
  containsBox(A) {
    return (
      this.min.x <= A.min.x &&
      A.max.x <= this.max.x &&
      this.min.y <= A.min.y &&
      A.max.y <= this.max.y
    );
  }
  getParameter(A, e) {
    return e.set(
      (A.x - this.min.x) / (this.max.x - this.min.x),
      (A.y - this.min.y) / (this.max.y - this.min.y),
    );
  }
  intersectsBox(A) {
    return (
      !(A.max.x < this.min.x) &&
      !(A.min.x > this.max.x) &&
      !(A.max.y < this.min.y) &&
      !(A.min.y > this.max.y)
    );
  }
  clampPoint(A, e) {
    return e.copy(A).clamp(this.min, this.max);
  }
  distanceToPoint(A) {
    return this.clampPoint(A, yQ).distanceTo(A);
  }
  intersect(A) {
    this.min.max(A.min);
    this.max.min(A.max);
    if (this.isEmpty()) {
      this.makeEmpty();
    }
    return this;
  }
  union(A) {
    this.min.min(A.min);
    this.max.max(A.max);
    return this;
  }
  translate(A) {
    this.min.add(A);
    this.max.add(A);
    return this;
  }
  equals(A) {
    return A.min.equals(this.min) && A.max.equals(this.max);
  }
}
const TQ = new Vector3();
const xQ = new Vector3();
export class Line3 {
  constructor(A = new Vector3(), e = new Vector3()) {
    this.start = A;
    this.end = e;
  }
  set(A, e) {
    this.start.copy(A);
    this.end.copy(e);
    return this;
  }
  copy(A) {
    this.start.copy(A.start);
    this.end.copy(A.end);
    return this;
  }
  getCenter(A) {
    return A.addVectors(this.start, this.end).multiplyScalar(0.5);
  }
  delta(A) {
    return A.subVectors(this.end, this.start);
  }
  distanceSq() {
    return this.start.distanceToSquared(this.end);
  }
  distance() {
    return this.start.distanceTo(this.end);
  }
  at(A, e) {
    return this.delta(e).multiplyScalar(A).add(this.start);
  }
  closestPointToPointParameter(A, e) {
    TQ.subVectors(A, this.start);
    xQ.subVectors(this.end, this.start);
    const t = xQ.dot(xQ);
    let n = xQ.dot(TQ) / t;
    if (e) {
      n = St(n, 0, 1);
    }
    return n;
  }
  closestPointToPoint(A, e, t) {
    const n = this.closestPointToPointParameter(A, e);
    return this.delta(t).multiplyScalar(n).add(this.start);
  }
  applyMatrix4(A) {
    this.start.applyMatrix4(A);
    this.end.applyMatrix4(A);
    return this;
  }
  equals(A) {
    return A.start.equals(this.start) && A.end.equals(this.end);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const GQ = new Vector3();
export class SpotLightHelper extends Object3D {
  constructor(A, e) {
    super();
    this.light = A;
    this.matrix = A.matrixWorld;
    this.matrixAutoUpdate = false;
    this.color = e;
    this.type = "SpotLightHelper";
    const t = new BufferGeometry();
    const n = [
      0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, -1, 0, 1, 0, 0, 0, 0, 1, 1,
      0, 0, 0, 0, -1, 1,
    ];
    for (let A = 0, e = 1, t = 32; A < t; A++, e++) {
      const i = (A / t) * Math.PI * 2;
      const r = (e / t) * Math.PI * 2;
      n.push(Math.cos(i), Math.sin(i), 1, Math.cos(r), Math.sin(r), 1);
    }
    t.setAttribute("position", new Float32BufferAttribute(n, 3));
    const i = new LineBasicMaterial({
      fog: false,
      toneMapped: false,
    });
    this.cone = new LineSegments(t, i);
    this.add(this.cone);
    this.update();
  }
  dispose() {
    this.cone.geometry.dispose();
    this.cone.material.dispose();
  }
  update() {
    this.light.updateWorldMatrix(true, false);
    this.light.target.updateWorldMatrix(true, false);
    const A = this.light.distance ? this.light.distance : 1000;
    const e = A * Math.tan(this.light.angle);
    this.cone.scale.set(e, e, A);
    GQ.setFromMatrixPosition(this.light.target.matrixWorld);
    this.cone.lookAt(GQ);
    if (this.color !== undefined) {
      this.cone.material.color.set(this.color);
    } else {
      this.cone.material.color.copy(this.light.color);
    }
  }
}
const SQ = new Vector3();
const HQ = new Matrix4();
const vQ = new Matrix4();
export class SkeletonHelper extends LineSegments {
  constructor(A) {
    const e = (function A(e) {
      const t = [];
      if (e.isBone === true) {
        t.push(e);
      }
      for (let n = 0; n < e.children.length; n++) {
        t.push.apply(t, A(e.children[n]));
      }
      return t;
    })(A);
    const t = new BufferGeometry();
    const n = [];
    const i = [];
    const r = new Color(0, 0, 1);
    const o = new Color(0, 1, 0);
    for (let A = 0; A < e.length; A++) {
      const t = e[A];
      if (t.parent && t.parent.isBone) {
        n.push(0, 0, 0);
        n.push(0, 0, 0);
        i.push(r.r, r.g, r.b);
        i.push(o.r, o.g, o.b);
      }
    }
    t.setAttribute("position", new Float32BufferAttribute(n, 3));
    t.setAttribute("color", new Float32BufferAttribute(i, 3));
    super(
      t,
      new LineBasicMaterial({
        vertexColors: true,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
        transparent: true,
      }),
    );
    this.isSkeletonHelper = true;
    this.type = "SkeletonHelper";
    this.root = A;
    this.bones = e;
    this.matrix = A.matrixWorld;
    this.matrixAutoUpdate = false;
  }
  updateMatrixWorld(A) {
    const e = this.bones;
    const t = this.geometry;
    const n = t.getAttribute("position");
    vQ.copy(this.root.matrixWorld).invert();
    for (let A = 0, t = 0; A < e.length; A++) {
      const i = e[A];
      if (i.parent && i.parent.isBone) {
        HQ.multiplyMatrices(vQ, i.matrixWorld);
        SQ.setFromMatrixPosition(HQ);
        n.setXYZ(t, SQ.x, SQ.y, SQ.z);
        HQ.multiplyMatrices(vQ, i.parent.matrixWorld);
        SQ.setFromMatrixPosition(HQ);
        n.setXYZ(t + 1, SQ.x, SQ.y, SQ.z);
        t += 2;
      }
    }
    t.getAttribute("position").needsUpdate = true;
    super.updateMatrixWorld(A);
  }
  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
export class PointLightHelper extends Mesh {
  constructor(A, e, t) {
    super(
      new SphereGeometry(e, 4, 2),
      new MeshBasicMaterial({
        wireframe: true,
        fog: false,
        toneMapped: false,
      }),
    );
    this.light = A;
    this.color = t;
    this.type = "PointLightHelper";
    this.matrix = this.light.matrixWorld;
    this.matrixAutoUpdate = false;
    this.update();
  }
  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
  update() {
    this.light.updateWorldMatrix(true, false);
    if (this.color !== undefined) {
      this.material.color.set(this.color);
    } else {
      this.material.color.copy(this.light.color);
    }
  }
}
const JQ = new Vector3();
const zQ = new Color();
const LQ = new Color();
export class HemisphereLightHelper extends Object3D {
  constructor(A, e, t) {
    super();
    this.light = A;
    this.matrix = A.matrixWorld;
    this.matrixAutoUpdate = false;
    this.color = t;
    this.type = "HemisphereLightHelper";
    const n = new OctahedronGeometry(e);
    n.rotateY(Math.PI * 0.5);
    this.material = new MeshBasicMaterial({
      wireframe: true,
      fog: false,
      toneMapped: false,
    });
    if (this.color === undefined) {
      this.material.vertexColors = true;
    }
    const i = n.getAttribute("position");
    const r = new Float32Array(i.count * 3);
    n.setAttribute("color", new BufferAttribute(r, 3));
    this.add(new Mesh(n, this.material));
    this.update();
  }
  dispose() {
    this.children[0].geometry.dispose();
    this.children[0].material.dispose();
  }
  update() {
    const A = this.children[0];
    if (this.color !== undefined) {
      this.material.color.set(this.color);
    } else {
      const e = A.geometry.getAttribute("color");
      zQ.copy(this.light.color);
      LQ.copy(this.light.groundColor);
      for (let A = 0, t = e.count; A < t; A++) {
        const n = A < t / 2 ? zQ : LQ;
        e.setXYZ(A, n.r, n.g, n.b);
      }
      e.needsUpdate = true;
    }
    this.light.updateWorldMatrix(true, false);
    A.lookAt(JQ.setFromMatrixPosition(this.light.matrixWorld).negate());
  }
}
export class GridHelper extends LineSegments {
  constructor(A = 10, e = 10, t = 4473924, n = 8947848) {
    t = new Color(t);
    n = new Color(n);
    const i = e / 2;
    const r = A / e;
    const o = A / 2;
    const s = [];
    const a = [];
    for (let A = 0, B = 0, c = -o; A <= e; A++, c += r) {
      s.push(-o, 0, c, o, 0, c);
      s.push(c, 0, -o, c, 0, o);
      const e = A === i ? t : n;
      e.toArray(a, B);
      B += 3;
      e.toArray(a, B);
      B += 3;
      e.toArray(a, B);
      B += 3;
      e.toArray(a, B);
      B += 3;
    }
    const B = new BufferGeometry();
    B.setAttribute("position", new Float32BufferAttribute(s, 3));
    B.setAttribute("color", new Float32BufferAttribute(a, 3));
    super(
      B,
      new LineBasicMaterial({
        vertexColors: true,
        toneMapped: false,
      }),
    );
    this.type = "GridHelper";
  }
  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
export class PolarGridHelper extends LineSegments {
  constructor(A = 10, e = 16, t = 8, n = 64, i = 4473924, r = 8947848) {
    i = new Color(i);
    r = new Color(r);
    const o = [];
    const s = [];
    if (e > 1) {
      for (let t = 0; t < e; t++) {
        const n = (t / e) * (Math.PI * 2);
        const a = Math.sin(n) * A;
        const B = Math.cos(n) * A;
        o.push(0, 0, 0);
        o.push(a, 0, B);
        const c = t & 1 ? i : r;
        s.push(c.r, c.g, c.b);
        s.push(c.r, c.g, c.b);
      }
    }
    for (let e = 0; e < t; e++) {
      const a = e & 1 ? i : r;
      const B = A - (A / t) * e;
      for (let A = 0; A < n; A++) {
        let e = (A / n) * (Math.PI * 2);
        let t = Math.sin(e) * B;
        let i = Math.cos(e) * B;
        o.push(t, 0, i);
        s.push(a.r, a.g, a.b);
        e = ((A + 1) / n) * (Math.PI * 2);
        t = Math.sin(e) * B;
        i = Math.cos(e) * B;
        o.push(t, 0, i);
        s.push(a.r, a.g, a.b);
      }
    }
    const a = new BufferGeometry();
    a.setAttribute("position", new Float32BufferAttribute(o, 3));
    a.setAttribute("color", new Float32BufferAttribute(s, 3));
    super(
      a,
      new LineBasicMaterial({
        vertexColors: true,
        toneMapped: false,
      }),
    );
    this.type = "PolarGridHelper";
  }
  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
const WQ = new Vector3();
const KQ = new Vector3();
const XQ = new Vector3();
export class DirectionalLightHelper extends Object3D {
  constructor(A, e, t) {
    super();
    this.light = A;
    this.matrix = A.matrixWorld;
    this.matrixAutoUpdate = false;
    this.color = t;
    this.type = "DirectionalLightHelper";
    if (e === undefined) {
      e = 1;
    }
    let n = new BufferGeometry();
    n.setAttribute(
      "position",
      new Float32BufferAttribute(
        [-e, e, 0, e, e, 0, e, -e, 0, -e, -e, 0, -e, e, 0],
        3,
      ),
    );
    const i = new LineBasicMaterial({
      fog: false,
      toneMapped: false,
    });
    this.lightPlane = new Line(n, i);
    this.add(this.lightPlane);
    n = new BufferGeometry();
    n.setAttribute(
      "position",
      new Float32BufferAttribute([0, 0, 0, 0, 0, 1], 3),
    );
    this.targetLine = new Line(n, i);
    this.add(this.targetLine);
    this.update();
  }
  dispose() {
    this.lightPlane.geometry.dispose();
    this.lightPlane.material.dispose();
    this.targetLine.geometry.dispose();
    this.targetLine.material.dispose();
  }
  update() {
    this.light.updateWorldMatrix(true, false);
    this.light.target.updateWorldMatrix(true, false);
    WQ.setFromMatrixPosition(this.light.matrixWorld);
    KQ.setFromMatrixPosition(this.light.target.matrixWorld);
    XQ.subVectors(KQ, WQ);
    this.lightPlane.lookAt(KQ);
    if (this.color !== undefined) {
      this.lightPlane.material.color.set(this.color);
      this.targetLine.material.color.set(this.color);
    } else {
      this.lightPlane.material.color.copy(this.light.color);
      this.targetLine.material.color.copy(this.light.color);
    }
    this.targetLine.lookAt(KQ);
    this.targetLine.scale.z = XQ.length();
  }
}
const ZQ = new Vector3();
const qQ = new Camera();
export class CameraHelper extends LineSegments {
  constructor(A) {
    const e = new BufferGeometry();
    const t = new LineBasicMaterial({
      color: 16777215,
      vertexColors: true,
      toneMapped: false,
    });
    const n = [];
    const i = [];
    const r = {};
    function o(A, e) {
      s(A);
      s(e);
    }
    function s(A) {
      n.push(0, 0, 0);
      i.push(0, 0, 0);
      if (r[A] === undefined) {
        r[A] = [];
      }
      r[A].push(n.length / 3 - 1);
    }
    o("n1", "n2");
    o("n2", "n4");
    o("n4", "n3");
    o("n3", "n1");
    o("f1", "f2");
    o("f2", "f4");
    o("f4", "f3");
    o("f3", "f1");
    o("n1", "f1");
    o("n2", "f2");
    o("n3", "f3");
    o("n4", "f4");
    o("p", "n1");
    o("p", "n2");
    o("p", "n3");
    o("p", "n4");
    o("u1", "u2");
    o("u2", "u3");
    o("u3", "u1");
    o("c", "t");
    o("p", "c");
    o("cn1", "cn2");
    o("cn3", "cn4");
    o("cf1", "cf2");
    o("cf3", "cf4");
    e.setAttribute("position", new Float32BufferAttribute(n, 3));
    e.setAttribute("color", new Float32BufferAttribute(i, 3));
    super(e, t);
    this.type = "CameraHelper";
    this.camera = A;
    if (this.camera.updateProjectionMatrix) {
      this.camera.updateProjectionMatrix();
    }
    this.matrix = A.matrixWorld;
    this.matrixAutoUpdate = false;
    this.pointMap = r;
    this.update();
    const a = new Color(16755200);
    const B = new Color(16711680);
    const c = new Color(43775);
    const g = new Color(16777215);
    const E = new Color(3355443);
    this.setColors(a, B, c, g, E);
  }
  setColors(A, e, t, n, i) {
    const r = this.geometry.getAttribute("color");
    r.setXYZ(0, A.r, A.g, A.b);
    r.setXYZ(1, A.r, A.g, A.b);
    r.setXYZ(2, A.r, A.g, A.b);
    r.setXYZ(3, A.r, A.g, A.b);
    r.setXYZ(4, A.r, A.g, A.b);
    r.setXYZ(5, A.r, A.g, A.b);
    r.setXYZ(6, A.r, A.g, A.b);
    r.setXYZ(7, A.r, A.g, A.b);
    r.setXYZ(8, A.r, A.g, A.b);
    r.setXYZ(9, A.r, A.g, A.b);
    r.setXYZ(10, A.r, A.g, A.b);
    r.setXYZ(11, A.r, A.g, A.b);
    r.setXYZ(12, A.r, A.g, A.b);
    r.setXYZ(13, A.r, A.g, A.b);
    r.setXYZ(14, A.r, A.g, A.b);
    r.setXYZ(15, A.r, A.g, A.b);
    r.setXYZ(16, A.r, A.g, A.b);
    r.setXYZ(17, A.r, A.g, A.b);
    r.setXYZ(18, A.r, A.g, A.b);
    r.setXYZ(19, A.r, A.g, A.b);
    r.setXYZ(20, A.r, A.g, A.b);
    r.setXYZ(21, A.r, A.g, A.b);
    r.setXYZ(22, A.r, A.g, A.b);
    r.setXYZ(23, A.r, A.g, A.b);
    r.setXYZ(24, e.r, e.g, e.b);
    r.setXYZ(25, e.r, e.g, e.b);
    r.setXYZ(26, e.r, e.g, e.b);
    r.setXYZ(27, e.r, e.g, e.b);
    r.setXYZ(28, e.r, e.g, e.b);
    r.setXYZ(29, e.r, e.g, e.b);
    r.setXYZ(30, e.r, e.g, e.b);
    r.setXYZ(31, e.r, e.g, e.b);
    r.setXYZ(32, t.r, t.g, t.b);
    r.setXYZ(33, t.r, t.g, t.b);
    r.setXYZ(34, t.r, t.g, t.b);
    r.setXYZ(35, t.r, t.g, t.b);
    r.setXYZ(36, t.r, t.g, t.b);
    r.setXYZ(37, t.r, t.g, t.b);
    r.setXYZ(38, n.r, n.g, n.b);
    r.setXYZ(39, n.r, n.g, n.b);
    r.setXYZ(40, i.r, i.g, i.b);
    r.setXYZ(41, i.r, i.g, i.b);
    r.setXYZ(42, i.r, i.g, i.b);
    r.setXYZ(43, i.r, i.g, i.b);
    r.setXYZ(44, i.r, i.g, i.b);
    r.setXYZ(45, i.r, i.g, i.b);
    r.setXYZ(46, i.r, i.g, i.b);
    r.setXYZ(47, i.r, i.g, i.b);
    r.setXYZ(48, i.r, i.g, i.b);
    r.setXYZ(49, i.r, i.g, i.b);
    r.needsUpdate = true;
  }
  update() {
    const A = this.geometry;
    const e = this.pointMap;
    qQ.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse);
    Au("c", e, A, qQ, 0, 0, -1);
    Au("t", e, A, qQ, 0, 0, 1);
    Au("n1", e, A, qQ, -1, -1, -1);
    Au("n2", e, A, qQ, 1, -1, -1);
    Au("n3", e, A, qQ, -1, 1, -1);
    Au("n4", e, A, qQ, 1, 1, -1);
    Au("f1", e, A, qQ, -1, -1, 1);
    Au("f2", e, A, qQ, 1, -1, 1);
    Au("f3", e, A, qQ, -1, 1, 1);
    Au("f4", e, A, qQ, 1, 1, 1);
    Au("u1", e, A, qQ, 0.7, 1.1, -1);
    Au("u2", e, A, qQ, -0.7, 1.1, -1);
    Au("u3", e, A, qQ, 0, 2, -1);
    Au("cf1", e, A, qQ, -1, 0, 1);
    Au("cf2", e, A, qQ, 1, 0, 1);
    Au("cf3", e, A, qQ, 0, -1, 1);
    Au("cf4", e, A, qQ, 0, 1, 1);
    Au("cn1", e, A, qQ, -1, 0, -1);
    Au("cn2", e, A, qQ, 1, 0, -1);
    Au("cn3", e, A, qQ, 0, -1, -1);
    Au("cn4", e, A, qQ, 0, 1, -1);
    A.getAttribute("position").needsUpdate = true;
  }
  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
function Au(A, e, t, n, i, r, o) {
  ZQ.set(i, r, o).unproject(n);
  const s = e[A];
  if (s !== undefined) {
    const A = t.getAttribute("position");
    for (let e = 0, t = s.length; e < t; e++) {
      A.setXYZ(s[e], ZQ.x, ZQ.y, ZQ.z);
    }
  }
}
const eu = new Box3();
export class BoxHelper extends LineSegments {
  constructor(A, e = 16776960) {
    const t = new Uint16Array([
      0, 1, 1, 2, 2, 3, 3, 0, 4, 5, 5, 6, 6, 7, 7, 4, 0, 4, 1, 5, 2, 6, 3, 7,
    ]);
    const n = new Float32Array(24);
    const i = new BufferGeometry();
    i.setIndex(new BufferAttribute(t, 1));
    i.setAttribute("position", new BufferAttribute(n, 3));
    super(
      i,
      new LineBasicMaterial({
        color: e,
        toneMapped: false,
      }),
    );
    this.object = A;
    this.type = "BoxHelper";
    this.matrixAutoUpdate = false;
    this.update();
  }
  update(A) {
    if (A !== undefined) {
      console.warn("THREE.BoxHelper: .update() has no longer arguments.");
    }
    if (this.object !== undefined) {
      eu.setFromObject(this.object);
    }
    if (eu.isEmpty()) {
      return;
    }
    const e = eu.min;
    const t = eu.max;
    const n = this.geometry.attributes.position;
    const i = n.array;
    i[0] = t.x;
    i[1] = t.y;
    i[2] = t.z;
    i[3] = e.x;
    i[4] = t.y;
    i[5] = t.z;
    i[6] = e.x;
    i[7] = e.y;
    i[8] = t.z;
    i[9] = t.x;
    i[10] = e.y;
    i[11] = t.z;
    i[12] = t.x;
    i[13] = t.y;
    i[14] = e.z;
    i[15] = e.x;
    i[16] = t.y;
    i[17] = e.z;
    i[18] = e.x;
    i[19] = e.y;
    i[20] = e.z;
    i[21] = t.x;
    i[22] = e.y;
    i[23] = e.z;
    n.needsUpdate = true;
    this.geometry.computeBoundingSphere();
  }
  setFromObject(A) {
    this.object = A;
    this.update();
    return this;
  }
  copy(A, e) {
    super.copy(A, e);
    this.object = A.object;
    return this;
  }
  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
export class Box3Helper extends LineSegments {
  constructor(A, e = 16776960) {
    const t = new Uint16Array([
      0, 1, 1, 2, 2, 3, 3, 0, 4, 5, 5, 6, 6, 7, 7, 4, 0, 4, 1, 5, 2, 6, 3, 7,
    ]);
    const n = new BufferGeometry();
    n.setIndex(new BufferAttribute(t, 1));
    n.setAttribute(
      "position",
      new Float32BufferAttribute(
        [
          1, 1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1,
          -1, 1, -1, -1,
        ],
        3,
      ),
    );
    super(
      n,
      new LineBasicMaterial({
        color: e,
        toneMapped: false,
      }),
    );
    this.box = A;
    this.type = "Box3Helper";
    this.geometry.computeBoundingSphere();
  }
  updateMatrixWorld(A) {
    const e = this.box;
    if (!e.isEmpty()) {
      e.getCenter(this.position);
      e.getSize(this.scale);
      this.scale.multiplyScalar(0.5);
      super.updateMatrixWorld(A);
    }
  }
  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
export class PlaneHelper extends Line {
  constructor(A, e = 1, t = 16776960) {
    const n = new BufferGeometry();
    n.setAttribute(
      "position",
      new Float32BufferAttribute(
        [
          1, -1, 0, -1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0, -1, -1, 0, 1, -1, 0,
          1, 1, 0,
        ],
        3,
      ),
    );
    n.computeBoundingSphere();
    super(
      n,
      new LineBasicMaterial({
        color: t,
        toneMapped: false,
      }),
    );
    this.type = "PlaneHelper";
    this.plane = A;
    this.size = e;
    const i = new BufferGeometry();
    i.setAttribute(
      "position",
      new Float32BufferAttribute(
        [1, 1, 0, -1, 1, 0, -1, -1, 0, 1, 1, 0, -1, -1, 0, 1, -1, 0],
        3,
      ),
    );
    i.computeBoundingSphere();
    this.add(
      new Mesh(
        i,
        new MeshBasicMaterial({
          color: t,
          opacity: 0.2,
          transparent: true,
          depthWrite: false,
          toneMapped: false,
        }),
      ),
    );
  }
  updateMatrixWorld(A) {
    this.position.set(0, 0, 0);
    this.scale.set(this.size * 0.5, this.size * 0.5, 1);
    this.lookAt(this.plane.normal);
    this.translateZ(-this.plane.constant);
    super.updateMatrixWorld(A);
  }
  dispose() {
    this.geometry.dispose();
    this.material.dispose();
    this.children[0].geometry.dispose();
    this.children[0].material.dispose();
  }
}
const ru = new Vector3();
let ou;
let su;
export class ArrowHelper extends Object3D {
  constructor(
    A = new Vector3(0, 0, 1),
    e = new Vector3(0, 0, 0),
    t = 1,
    n = 16776960,
    i = t * 0.2,
    r = i * 0.2,
  ) {
    super();
    this.type = "ArrowHelper";
    if (ou === undefined) {
      ou = new BufferGeometry();
      ou.setAttribute(
        "position",
        new Float32BufferAttribute([0, 0, 0, 0, 1, 0], 3),
      );
      su = new CylinderGeometry(0, 0.5, 1, 5, 1);
      su.translate(0, -0.5, 0);
    }
    this.position.copy(e);
    this.line = new Line(
      ou,
      new LineBasicMaterial({
        color: n,
        toneMapped: false,
      }),
    );
    this.line.matrixAutoUpdate = false;
    this.add(this.line);
    this.cone = new Mesh(
      su,
      new MeshBasicMaterial({
        color: n,
        toneMapped: false,
      }),
    );
    this.cone.matrixAutoUpdate = false;
    this.add(this.cone);
    this.setDirection(A);
    this.setLength(t, i, r);
  }
  setDirection(A) {
    if (A.y > 0.99999) {
      this.quaternion.set(0, 0, 0, 1);
    } else if (A.y < -0.99999) {
      this.quaternion.set(1, 0, 0, 0);
    } else {
      ru.set(A.z, 0, -A.x).normalize();
      const e = Math.acos(A.y);
      this.quaternion.setFromAxisAngle(ru, e);
    }
  }
  setLength(A, e = A * 0.2, t = e * 0.2) {
    this.line.scale.set(1, Math.max(0.0001, A - e), 1);
    this.line.updateMatrix();
    this.cone.scale.set(t, e, t);
    this.cone.position.y = A;
    this.cone.updateMatrix();
  }
  setColor(A) {
    this.line.material.color.set(A);
    this.cone.material.color.set(A);
  }
  copy(A) {
    super.copy(A, false);
    this.line.copy(A.line);
    this.cone.copy(A.cone);
    return this;
  }
  dispose() {
    this.line.geometry.dispose();
    this.line.material.dispose();
    this.cone.geometry.dispose();
    this.cone.material.dispose();
  }
}
export class AxesHelper extends LineSegments {
  constructor(A = 1) {
    const e = [0, 0, 0, A, 0, 0, 0, 0, 0, 0, A, 0, 0, 0, 0, 0, 0, A];
    const t = new BufferGeometry();
    t.setAttribute("position", new Float32BufferAttribute(e, 3));
    t.setAttribute(
      "color",
      new Float32BufferAttribute(
        [1, 0, 0, 1, 0.6, 0, 0, 1, 0, 0.6, 1, 0, 0, 0, 1, 0, 0.6, 1],
        3,
      ),
    );
    super(
      t,
      new LineBasicMaterial({
        vertexColors: true,
        toneMapped: false,
      }),
    );
    this.type = "AxesHelper";
  }
  setColors(A, e, t) {
    const n = new Color();
    const i = this.geometry.attributes.color.array;
    n.set(A);
    n.toArray(i, 0);
    n.toArray(i, 3);
    n.set(e);
    n.toArray(i, 6);
    n.toArray(i, 9);
    n.set(t);
    n.toArray(i, 12);
    n.toArray(i, 15);
    this.geometry.attributes.color.needsUpdate = true;
    return this;
  }
  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
export class ShapePath {
  constructor() {
    this.type = "ShapePath";
    this.color = new Color();
    this.subPaths = [];
    this.currentPath = null;
  }
  moveTo(A, e) {
    this.currentPath = new Path();
    this.subPaths.push(this.currentPath);
    this.currentPath.moveTo(A, e);
    return this;
  }
  lineTo(A, e) {
    this.currentPath.lineTo(A, e);
    return this;
  }
  quadraticCurveTo(A, e, t, n) {
    this.currentPath.quadraticCurveTo(A, e, t, n);
    return this;
  }
  bezierCurveTo(A, e, t, n, i, r) {
    this.currentPath.bezierCurveTo(A, e, t, n, i, r);
    return this;
  }
  splineThru(A) {
    this.currentPath.splineThru(A);
    return this;
  }
  toShapes(A) {
    function e(A, e) {
      const t = e.length;
      let n = false;
      for (let i = t - 1, r = 0; r < t; i = r++) {
        let t = e[i];
        let o = e[r];
        let s = o.x - t.x;
        let a = o.y - t.y;
        if (Math.abs(a) > Number.EPSILON) {
          if (a < 0) {
            t = e[r];
            s = -s;
            o = e[i];
            a = -a;
          }
          if (A.y < t.y || A.y > o.y) {
            continue;
          }
          if (A.y === t.y) {
            if (A.x === t.x) {
              return true;
            }
          } else {
            const e = a * (A.x - t.x) - s * (A.y - t.y);
            if (e === 0) {
              return true;
            }
            if (e < 0) {
              continue;
            }
            n = !n;
          }
        } else {
          if (A.y !== t.y) {
            continue;
          }
          if ((o.x <= A.x && A.x <= t.x) || (t.x <= A.x && A.x <= o.x)) {
            return true;
          }
        }
      }
      return n;
    }
    const t = ShapeUtils.isClockWise;
    const n = this.subPaths;
    if (n.length === 0) {
      return [];
    }
    let i;
    let r;
    let o;
    const s = [];
    if (n.length === 1) {
      r = n[0];
      o = new Shape();
      o.curves = r.curves;
      s.push(o);
      return s;
    }
    let a = !t(n[0].getPoints());
    a = A ? !a : a;
    const B = [];
    const c = [];
    let g;
    let E;
    let Q = [];
    let u = 0;
    c[u] = undefined;
    Q[u] = [];
    for (let e = 0, o = n.length; e < o; e++) {
      r = n[e];
      g = r.getPoints();
      i = t(g);
      i = A ? !i : i;
      if (i) {
        if (!a && c[u]) {
          u++;
        }
        c[u] = {
          s: new Shape(),
          p: g,
        };
        c[u].s.curves = r.curves;
        if (a) {
          u++;
        }
        Q[u] = [];
      } else {
        Q[u].push({
          h: r,
          p: g[0],
        });
      }
    }
    if (!c[0]) {
      return (function (A) {
        const e = [];
        for (let t = 0, n = A.length; t < n; t++) {
          const n = A[t];
          const i = new Shape();
          i.curves = n.curves;
          e.push(i);
        }
        return e;
      })(n);
    }
    if (c.length > 1) {
      let A = false;
      let t = 0;
      for (let A = 0, e = c.length; A < e; A++) {
        B[A] = [];
      }
      for (let n = 0, i = c.length; n < i; n++) {
        const i = Q[n];
        for (let r = 0; r < i.length; r++) {
          const o = i[r];
          let s = true;
          for (let i = 0; i < c.length; i++) {
            if (e(o.p, c[i].p)) {
              if (n !== i) {
                t++;
              }
              if (s) {
                s = false;
                B[i].push(o);
              } else {
                A = true;
              }
            }
          }
          if (s) {
            B[n].push(o);
          }
        }
      }
      if (t > 0 && A === false) {
        Q = B;
      }
    }
    for (let A = 0, e = c.length; A < e; A++) {
      o = c[A].s;
      s.push(o);
      E = Q[A];
      for (let A = 0, e = E.length; A < e; A++) {
        o.holes.push(E[A].h);
      }
    }
    return s;
  }
}
export class BoxBufferGeometry extends BoxGeometry {
  constructor(A, e, t, n, i, r) {
    console.warn(
      "THREE.BoxBufferGeometry has been renamed to THREE.BoxGeometry.",
    );
    super(A, e, t, n, i, r);
  }
}
export class CapsuleBufferGeometry extends CapsuleGeometry {
  constructor(A, e, t, n) {
    console.warn(
      "THREE.CapsuleBufferGeometry has been renamed to THREE.CapsuleGeometry.",
    );
    super(A, e, t, n);
  }
}
export class CircleBufferGeometry extends CircleGeometry {
  constructor(A, e, t, n) {
    console.warn(
      "THREE.CircleBufferGeometry has been renamed to THREE.CircleGeometry.",
    );
    super(A, e, t, n);
  }
}
export class ConeBufferGeometry extends ConeGeometry {
  constructor(A, e, t, n, i, r, o) {
    console.warn(
      "THREE.ConeBufferGeometry has been renamed to THREE.ConeGeometry.",
    );
    super(A, e, t, n, i, r, o);
  }
}
export class CylinderBufferGeometry extends CylinderGeometry {
  constructor(A, e, t, n, i, r, o, s) {
    console.warn(
      "THREE.CylinderBufferGeometry has been renamed to THREE.CylinderGeometry.",
    );
    super(A, e, t, n, i, r, o, s);
  }
}
export class DodecahedronBufferGeometry extends DodecahedronGeometry {
  constructor(A, e) {
    console.warn(
      "THREE.DodecahedronBufferGeometry has been renamed to THREE.DodecahedronGeometry.",
    );
    super(A, e);
  }
}
export class ExtrudeBufferGeometry extends ExtrudeGeometry {
  constructor(A, e) {
    console.warn(
      "THREE.ExtrudeBufferGeometry has been renamed to THREE.ExtrudeGeometry.",
    );
    super(A, e);
  }
}
export class IcosahedronBufferGeometry extends IcosahedronGeometry {
  constructor(A, e) {
    console.warn(
      "THREE.IcosahedronBufferGeometry has been renamed to THREE.IcosahedronGeometry.",
    );
    super(A, e);
  }
}
export class LatheBufferGeometry extends LatheGeometry {
  constructor(A, e, t, n) {
    console.warn(
      "THREE.LatheBufferGeometry has been renamed to THREE.LatheGeometry.",
    );
    super(A, e, t, n);
  }
}
export class OctahedronBufferGeometry extends OctahedronGeometry {
  constructor(A, e) {
    console.warn(
      "THREE.OctahedronBufferGeometry has been renamed to THREE.OctahedronGeometry.",
    );
    super(A, e);
  }
}
export class PlaneBufferGeometry extends PlaneGeometry {
  constructor(A, e, t, n) {
    console.warn(
      "THREE.PlaneBufferGeometry has been renamed to THREE.PlaneGeometry.",
    );
    super(A, e, t, n);
  }
}
export class PolyhedronBufferGeometry extends PolyhedronGeometry {
  constructor(A, e, t, n) {
    console.warn(
      "THREE.PolyhedronBufferGeometry has been renamed to THREE.PolyhedronGeometry.",
    );
    super(A, e, t, n);
  }
}
export class RingBufferGeometry extends RingGeometry {
  constructor(A, e, t, n, i, r) {
    console.warn(
      "THREE.RingBufferGeometry has been renamed to THREE.RingGeometry.",
    );
    super(A, e, t, n, i, r);
  }
}
export class ShapeBufferGeometry extends ShapeGeometry {
  constructor(A, e) {
    console.warn(
      "THREE.ShapeBufferGeometry has been renamed to THREE.ShapeGeometry.",
    );
    super(A, e);
  }
}
export class SphereBufferGeometry extends SphereGeometry {
  constructor(A, e, t, n, i, r, o) {
    console.warn(
      "THREE.SphereBufferGeometry has been renamed to THREE.SphereGeometry.",
    );
    super(A, e, t, n, i, r, o);
  }
}
export class TetrahedronBufferGeometry extends TetrahedronGeometry {
  constructor(A, e) {
    console.warn(
      "THREE.TetrahedronBufferGeometry has been renamed to THREE.TetrahedronGeometry.",
    );
    super(A, e);
  }
}
export class TorusBufferGeometry extends TorusGeometry {
  constructor(A, e, t, n, i) {
    console.warn(
      "THREE.TorusBufferGeometry has been renamed to THREE.TorusGeometry.",
    );
    super(A, e, t, n, i);
  }
}
export class TorusKnotBufferGeometry extends TorusKnotGeometry {
  constructor(A, e, t, n, i, r) {
    console.warn(
      "THREE.TorusKnotBufferGeometry has been renamed to THREE.TorusKnotGeometry.",
    );
    super(A, e, t, n, i, r);
  }
}
export class TubeBufferGeometry extends TubeGeometry {
  constructor(A, e, t, n, i) {
    console.warn(
      "THREE.TubeBufferGeometry has been renamed to THREE.TubeGeometry.",
    );
    super(A, e, t, n, i);
  }
}
if (typeof __THREE_DEVTOOLS__ != "undefined") {
  __THREE_DEVTOOLS__.dispatchEvent(
    new CustomEvent("register", {
      detail: {
        revision: REVISION,
      },
    }),
  );
}
if (typeof window != "undefined") {
  if (window.__THREE__) {
    console.warn("WARNING: Multiple instances of Three.js being imported.");
  } else {
    window.__THREE__ = REVISION;
  }
}
