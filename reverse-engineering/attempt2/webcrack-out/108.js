export const _parse = (A) => {
  let e = 0;
  const t = (t) => {
    const n = (() => {
      let t = 0;
      let n = 0;
      for (let i = 0; i < e; i++) {
        if (A[i] === "\n") {
          t++;
          n = 0;
        } else {
          n++;
        }
      }
      return {
        line: t + 1,
        column: n + 1,
      };
    })();
    const i = n.line;
    const r = n.column;
    throw new SyntaxError(`${t} (Line ${i} Column ${r})`);
  };
  const n = (e) => {
    if (e >= A.length) {
      t("Unexpected end of input");
    }
    return A[e];
  };
  const i = () => n(e);
  const r = () => {
    e++;
  };
  const o = (A) => {
    if (i() !== A) {
      t(`Expected '${A}' but found '${i()}'`);
    }
    r();
  };
  const s = function (t = 1, i = 1) {
    if (e + i + t > A.length) {
      return "";
    }
    if (t === 1) {
      return n(e + i);
    }
    let r = "";
    for (let A = 0; A < t; A++) {
      r += n(e + i + A);
    }
    return r;
  };
  const a = () => {
    while (true) {
      if (/\s/.test(i())) {
        r();
      } else {
        const A = s(2, 0);
        if (A === "//") {
          r();
          r();
          while (i() !== "\n") {
            r();
          }
        } else {
          if (A !== "/*") {
            break;
          }
          r();
          r();
          while (s(2, 0) !== "*/") {
            r();
          }
          r();
          r();
        }
      }
    }
  };
  const B = () => {
    a();
    switch (i()) {
      case '"':
        return E();
      case "{":
        return u();
      case "[":
        return Q();
      case "0":
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
      case "6":
      case "7":
      case "8":
      case "9":
      case "-":
        return g();
      default:
        return c();
    }
  };
  const c = () => {
    if (s(4, 0) === "null") {
      for (let A = 0; A < 4; A++) {
        r();
      }
      return null;
    }
    if (s(4, 0) === "true") {
      for (let A = 0; A < 4; A++) {
        r();
      }
      return true;
    }
    if (s(5, 0) === "false") {
      for (let A = 0; A < 5; A++) {
        r();
      }
      return false;
    }
    if (s(8, 0) === "Infinity") {
      for (let A = 0; A < 8; A++) {
        r();
      }
      return Infinity;
    }
    if (s(3, 0) === "NaN") {
      for (let A = 0; A < 3; A++) {
        r();
      }
      return NaN;
    }
    t(`Unexpected character '${i()}'`);
  };
  const g = () => {
    if (s(9, 0) === "-Infinity") {
      for (let A = 0; A < 9; A++) {
        r();
      }
      return -Infinity;
    }
    let A = "";
    while (((A += i()), /[\d.e+-]/i.test(s()))) {
      r();
    }
    r();
    const e = +A;
    if (Number.isNaN(e)) {
      t(`Not a number: ${A}`);
    }
    return e;
  };
  const E = () => {
    o('"');
    let A = "";
    while (true) {
      const e = i();
      if (e === '"') {
        break;
      }
      if (e === "\\") {
        r();
        switch (i()) {
          case '"':
            A += '"';
            break;
          case "/":
            A += "/";
            break;
          case "\\":
            A += "\\";
            break;
          case "b":
            A += "\b";
            break;
          case "f":
            A += "\f";
            break;
          case "n":
            A += "\n";
            break;
          case "r":
            A += "\r";
            break;
          case "t":
            A += "\t";
            break;
          case "u": {
            let e = "";
            for (let A = 0; A < 4; A++) {
              r();
              const A = i();
              if (!/[0-9a-f]/i.test(A)) {
                t(`Invalid hex code: ${A}`);
              }
              e += A;
            }
            const n = Number.parseInt(e, 16);
            A += String.fromCharCode(n);
            break;
          }
          default:
            t(`Invalid escape code: \\${i()}`);
        }
      } else {
        A += e;
      }
      r();
    }
    o('"');
    return A;
  };
  const Q = () => {
    o("[");
    a();
    const A = [];
    while ((a(), i() !== "]")) {
      const e = B();
      A.push(e);
      a();
      if (i() !== ",") {
        break;
      }
      r();
    }
    o("]");
    return A;
  };
  const u = () => {
    o("{");
    a();
    const A = {};
    while ((a(), i() !== "}")) {
      const e = E();
      a();
      o(":");
      const t = B();
      A[e] = t;
      a();
      if (i() !== ",") {
        break;
      }
      r();
    }
    o("}");
    return A;
  };
  return B();
};
export const parse = (A) => {
  try {
    return JSON.parse(A);
  } catch (e) {
    try {
      return _parse(A);
    } catch (A) {
      throw e;
    }
  }
};
export const stringify = (A) => {
  if (typeof A == "string") {
    return JSON.stringify(A);
  }
  if (typeof A == "number" || typeof A == "boolean") {
    return A.toString();
  }
  if (A == null || typeof A == "symbol") {
    return "null";
  }
  if (Array.isArray(A)) {
    return `[${A.map((A) => stringify(A)).join(",")}]`;
  }
  if (typeof A == "object") {
    let e = "{";
    let t = true;
    const n = Object.keys(A);
    for (let i = 0; i < n.length; i++) {
      const o = n[i];
      const s = A[o];
      if (s !== undefined) {
        if (!t) {
          e += ",";
        }
        e += `${JSON.stringify(o)}:${stringify(s)}`;
        t = false;
      }
    }
    e += "}";
    return e;
  }
  if (typeof A == "bigint") {
    throw new TypeError("Can not stringify bigint");
  }
  throw new TypeError(`Can not stringify: ${A}`);
};
