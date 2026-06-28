/**
 * @file scratch-cast.js
 * @tier api
 * @origin webpack module 2.js (webcrack-extracted)
 *
 * Cast utility class. Provides toNumber(), toBoolean(), toString(), toRgbColorList() — safe type coercion for block args.
 */
import n from "../reverse-engineering/attempt2/webcrack-out/8.js";

const i = (A) => {
  if (typeof A != "string") {
    return false;
  }
  for (let e = 0; e < A.length; e++) {
    const t = A.charCodeAt(e);
    if (t === 48 || t === 9) {
      return false;
    }
  }
  return true;
};
class r {
  static toNumber(A) {
    if (typeof A == "number") {
      if (Number.isNaN(A)) {
        return 0;
      } else {
        return A;
      }
    }
    const e = Number(A);
    if (Number.isNaN(e)) {
      return 0;
    } else {
      return e;
    }
  }
  static toBoolean(A) {
    if (typeof A == "boolean") {
      return A;
    } else if (typeof A == "string") {
      return A !== "" && A !== "0" && A.toLowerCase() !== "false";
    } else {
      return Boolean(A);
    }
  }
  static toString(A) {
    return String(A);
  }
  static toRgbColorList(A) {
    const e = r.toRgbColorObject(A);
    return [e.r, e.g, e.b];
  }
  static toRgbColorObject(A) {
    let e;
    if (typeof A == "object") {
      A += "";
    }
    if (typeof A == "string" && A.substring(0, 1) === "#") {
      e = n.hexToRgb(A);
      e ||= {
        r: 0,
        g: 0,
        b: 0,
        a: 255,
      };
    } else {
      e = n.decimalToRgb(r.toNumber(A));
    }
    return e;
  }
  static isWhiteSpace(A) {
    return A === null || (typeof A == "string" && A.trim().length === 0);
  }
  static compare(A, e) {
    let t = Number(A);
    let n = Number(e);
    if (t === 0 && i(A)) {
      t = NaN;
    } else if (n === 0 && i(e)) {
      n = NaN;
    }
    if (isNaN(t) || isNaN(n)) {
      const t = String(A).toLowerCase();
      const n = String(e).toLowerCase();
      if (t < n) {
        return -1;
      } else if (t > n) {
        return 1;
      } else {
        return 0;
      }
    }
    if (
      (t === Infinity && n === Infinity) ||
      (t === -Infinity && n === -Infinity)
    ) {
      return 0;
    } else {
      return t - n;
    }
  }
  static isInt(A) {
    if (typeof A == "number") {
      return !!isNaN(A) || A === Math.floor(A);
    } else {
      return (
        typeof A == "boolean" || (typeof A == "string" && A.indexOf(".") < 0)
      );
    }
  }
  static get LIST_INVALID() {
    return "INVALID";
  }
  static get LIST_ALL() {
    return "ALL";
  }
  static toListIndex(A, e, t) {
    if (typeof A != "number") {
      if (A === "all") {
        if (t) {
          return r.LIST_ALL;
        } else {
          return r.LIST_INVALID;
        }
      }
      if (A === "last") {
        if (e > 0) {
          return e;
        } else {
          return r.LIST_INVALID;
        }
      }
      if (A === "random" || A === "any") {
        if (e > 0) {
          return 1 + Math.floor(Math.random() * e);
        } else {
          return r.LIST_INVALID;
        }
      }
    }
    if ((A = Math.floor(r.toNumber(A))) < 1 || A > e) {
      return r.LIST_INVALID;
    } else {
      return A;
    }
  }
}
export default r;
