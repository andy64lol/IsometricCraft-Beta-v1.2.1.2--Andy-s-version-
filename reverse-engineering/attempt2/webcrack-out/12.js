const n = require("./5.js");
class i {
  static withoutTrailingDigits(A) {
    let e = A.length - 1;
    while (e >= 0 && "0123456789".indexOf(A.charAt(e)) > -1) {
      e--;
    }
    return A.slice(0, e + 1);
  }
  static unusedName(A, e) {
    if (e.indexOf(A) < 0) {
      return A;
    }
    A = i.withoutTrailingDigits(A);
    let t = 2;
    while (e.indexOf(A + t) >= 0) {
      t++;
    }
    return A + t;
  }
  static splitFirst(A, e) {
    const t = A.indexOf(e);
    if (t >= 0) {
      return [A.substring(0, t), A.substring(t + 1)];
    } else {
      return [A, null];
    }
  }
  static stringify(A, e) {
    return JSON.stringify(
      A,
      (A, e) =>
        typeof e != "number" || (e !== Infinity && e !== -Infinity && !isNaN(e))
          ? e
          : 0,
      e ? 4 : 0,
    );
  }
  static replaceUnsafeChars(A) {
    if (typeof A != "string") {
      if (!Array.isArray(A)) {
        n.error("Unexpected input recieved in replaceUnsafeChars");
        return A;
      }
      A = String(A);
    }
    return A.replace(/[<>&'"]/g, (A) => {
      switch (A) {
        case "<":
          return "lt";
        case ">":
          return "gt";
        case "&":
          return "amp";
        case "'":
          return "apos";
        case '"':
          return "quot";
      }
    });
  }
}
module.exports = i;
