module.exports = {
  validateJSON: (A) => {
    let e = false;
    let t = {};
    try {
      if (!A.startsWith("{")) {
        throw new Error("error lol");
      }
      t = JSON.parse(A);
      e = true;
    } catch (A) {}
    return {
      object: t,
      json: A,
      isValid: e,
    };
  },
  validateArray: (A) => {
    let e = false;
    let t = [];
    try {
      if (!A.startsWith("[")) {
        throw new Error("error lol");
      }
      t = JSON.parse(A);
      e = true;
    } catch (A) {}
    return {
      array: t,
      json: A,
      isValid: e,
    };
  },
  stringToEqivalint: (A) => {
    try {
      if (!A.startsWith("{") && !A.startsWith("[")) {
        throw new Error("not actualy a json!!!!!!!!!!");
      }
      A = JSON.parse(A);
    } catch (e) {
      if (String(Number(A)) === A) {
        A = Number(A);
      } else if (A.toLowerCase() === "true") {
        A = true;
      } else if (A.toLowerCase() === "false") {
        A = false;
      } else if (A === "undefined") {
        A = undefined;
      } else if (A === "null") {
        A = null;
      }
    }
    return A;
  },
  valueToString: (A) =>
    (A = typeof A == "object" ? JSON.stringify(A) : String(A)),
  validateRegex: (A, e) => {
    let t = false;
    try {
      new RegExp(A, e);
      t = true;
    } catch (A) {}
    return t;
  },
};
