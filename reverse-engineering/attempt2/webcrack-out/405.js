function n(A, e) {
  var t = Object.keys(A);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(A);
    if (e) {
      n = n.filter(function (e) {
        return Object.getOwnPropertyDescriptor(A, e).enumerable;
      });
    }
    t.push.apply(t, n);
  }
  return t;
}
function i(A) {
  for (var e = 1; e < arguments.length; e++) {
    var t = arguments[e] ?? {};
    if (e % 2) {
      n(Object(t), true).forEach(function (e) {
        r(A, e, t[e]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(A, Object.getOwnPropertyDescriptors(t));
    } else {
      n(Object(t)).forEach(function (e) {
        Object.defineProperty(A, e, Object.getOwnPropertyDescriptor(t, e));
      });
    }
  }
  return A;
}
function r(A, e, t) {
  if (
    (e = (function (A) {
      var e = (function (A, e) {
        if (typeof A != "object" || !A) {
          return A;
        }
        var t = A[Symbol.toPrimitive];
        if (t !== undefined) {
          var n = t.call(A, e || "default");
          if (typeof n != "object") {
            return n;
          }
          throw new TypeError("@@toPrimitive must return a primitive value.");
        }
        return (e === "string" ? String : Number)(A);
      })(A, "string");
      if (typeof e == "symbol") {
        return e;
      } else {
        return e + "";
      }
    })(e)) in A
  ) {
    Object.defineProperty(A, e, {
      value: t,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  } else {
    A[e] = t;
  }
  return A;
}
const o = require("./1.js");
const s = require("./10.js");
const a = require("./3.js");
const B = require("./2.js");
function c(A) {
  let e = document.createElement("span");
  e.innerHTML = A;
  e.style.display = "hidden";
  e.style.width = "100%";
  e.style.boxSizing = "border-box";
  e.style.textAlign = "center";
  return e;
}
const g = Number.MAX_SAFE_INTEGER;
let E = 0;
const Q = new Map();
class u {
  constructor(A) {
    r(this, "customId", "jwPointer");
    this.pointerID = A;
  }
  static create() {
    E++;
    let A = E;
    if (E == g) {
      E = 1;
    }
    let e = new u(A);
    e.init();
    return e;
  }
  static toPointer(A) {
    if (A instanceof u) {
      return A;
    }
    let e = B.toNumber(A);
    return new u(e > 0 && e <= g ? e : 0);
  }
  init() {
    Q.set(this.pointerID, null);
  }
  destroy() {
    Q.delete(this.pointerID);
  }
  get value() {
    try {
      let A = Q.get(this.pointerID);
      if (A === undefined) {
        return null;
      } else {
        return A;
      }
    } catch (A) {
      return null;
    }
  }
  set value(A) {
    if (Q.has(this.pointerID)) {
      Q.set(this.pointerID, A);
    }
  }
  jwArrayHandler() {
    if (Q.has(this.pointerID)) {
      if (this.value === null) {
        return "Pointer&lt;null&gt;";
      } else if (this.value instanceof u) {
        return "Pointer&lt;...&gt;";
      } else if (this.value.jwArrayHandler) {
        return `Pointer&lt;${this.value.jwArrayHandler()}&gt;`;
      } else {
        return `Pointer&lt;${vm.jwArray.Type.display(this.value)}&gt;`;
      }
    } else {
      return "Pointer";
    }
  }
  toString() {
    return this.pointerID.toString();
  }
  toReporterContent() {
    let A = !Q.has(this.pointerID);
    let e = document.createElement("div");
    e.style.display = "flex";
    e.style.flexDirection = "column";
    e.style.maxWidth = "100%";
    let t = c(`Pointer | ${A ? "Invalid" : this.pointerID}`);
    t.style.opacity = "0.5";
    e.appendChild(t);
    if (!A) {
      let A;
      try {
        A =
          this.value === null
            ? c("null")
            : this.value instanceof u
              ? c("(Pointer)")
              : this.value.toReporterContent
                ? this.value.toReporterContent()
                : c(
                    B.toString(this.value)
                      .replaceAll("&", "&amp;")
                      .replaceAll("<", "&lt;")
                      .replaceAll(">", "&gt;")
                      .replaceAll('"', "&quot;")
                      .replaceAll("'", "&#039;"),
                  );
      } catch (e) {
        A = c("(Recursive)");
      }
      A.style.maxWidth = "100%";
      A.style.overflow = "auto";
      e.appendChild(A);
    }
    return e;
  }
}
const l = {
  Type: u,
  Block: {
    blockType: o.REPORTER,
    forceOutputType: "Pointer",
    disableMonitor: true,
  },
  Argument: {
    check: ["Pointer"],
    exemptFromNormalization: true,
    neglectTypes: ["jwPointer"],
  },
  pointers: Q,
};
module.exports = class {
  constructor() {
    vm.jwPointer = l;
    vm.runtime.registerSerializer(
      "jwPointer",
      (A) => [A.pointerID, Q.has(A.pointerID)],
      (A) => {
        E = Math.max(A[0] + 1, E);
        return new l.Type(A[0]);
      },
    );
    vm.runtime.on("PROJECT_START", this.destroyAll.bind(this));
  }
  getInfo() {
    return {
      id: "jwPointer",
      name: "Pointers",
      color1: "#8511d3",
      menuIconURI:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMCAyMCI+CiAgPGVsbGlwc2Ugc3R5bGU9InN0cm9rZS1saW5lam9pbjogcm91bmQ7IHBhaW50LW9yZGVyOiBmaWxsOyBzdHJva2Utd2lkdGg6IDE7IGZpbGw6IHJnYigxMzMsIDE3LCAyMTEpOyBzdHJva2U6IHJnYigxMDYsIDE0LCAxNjkpOyIgY3g9IjEwIiBjeT0iMTAiIHJ4PSI5LjUiIHJ5PSI5LjUiPjwvZWxsaXBzZT4KICA8cGF0aCBkPSJNIDUuMjIzIDguNTMgQyA0LjczMiA4LjUzIDQuNDg4IDguNzc2IDQuNDg4IDkuMjY1IEwgNC40ODggMTAuODgyIEMgNC40ODggMTEuMjc0IDQuNzMyIDExLjQ3IDUuMjIzIDExLjQ3IEwgOC44OTggMTEuNDcgQyA5LjcwOSAxMS40NyAxMC4zNjggMTIuMTI4IDEwLjM2OCAxMi45NCBMIDEwLjM2OCAxNC40MDkgQyAxMC4zNjggMTUuMzkgMTAuODU3IDE1LjM5IDExLjgzNyAxNC40MDkgTCAxNC43NzcgMTEuNDcgQyAxNS43NTYgMTAuNDg5IDE1Ljc1NiA5LjUxMSAxNC43NzcgOC41MyBMIDExLjgzNyA1LjU5MSBDIDEwLjg1NyA0LjYxIDEwLjM2OCA0LjYxIDEwLjM2OCA1LjU5MSBMIDEwLjM2OCA3LjA2IEMgMTAuMzY4IDcuODcyIDkuNzA5IDguNTMgOC44OTggOC41MyBMIDUuMjIzIDguNTMgWiIgZmlsbD0iI2ZmZiIgc3R5bGU9InN0cm9rZS13aWR0aDogMTsiPjwvcGF0aD4KPC9zdmc+",
      blocks: [
        i(
          {
            opcode: "create",
            text: "create pointer",
          },
          l.Block,
        ),
        {
          opcode: "createC",
          text: "create pointer",
          blockType: o.COMMAND,
        },
        i(
          {
            opcode: "createData",
            text: "create pointer to data [DATA]",
            arguments: {
              DATA: {
                type: a.STRING,
                defaultValue: "data",
                exemptFromNormalization: true,
              },
            },
          },
          l.Block,
        ),
        {
          opcode: "createDataC",
          text: "create pointer to data [DATA]",
          blockType: o.COMMAND,
          arguments: {
            DATA: {
              type: a.STRING,
              defaultValue: "data",
              exemptFromNormalization: true,
            },
          },
        },
        "---",
        i(
          {
            opcode: "findID",
            text: "get pointer of ID [ID]",
            arguments: {
              ID: {
                type: a.NUMBER,
                defaultValue: 1,
              },
            },
          },
          l.Block,
        ),
        "---",
        {
          opcode: "getData",
          text: "value of [POINTER]",
          blockType: o.REPORTER,
          allowDropAnywhere: true,
          arguments: {
            POINTER: l.Argument,
          },
        },
        {
          opcode: "getID",
          text: "ID of [POINTER]",
          blockType: o.REPORTER,
          arguments: {
            POINTER: l.Argument,
          },
        },
        {
          opcode: "isDestroyed",
          text: "is [POINTER] valid?",
          blockType: o.BOOLEAN,
          arguments: {
            POINTER: l.Argument,
          },
        },
        "---",
        {
          opcode: "setData",
          text: "set [POINTER] to [DATA]",
          blockType: o.COMMAND,
          arguments: {
            POINTER: l.Argument,
            DATA: {
              type: a.STRING,
              defaultValue: "data",
              exemptFromNormalization: true,
            },
          },
        },
        {
          opcode: "changeData",
          text: "change [POINTER] by [AMOUNT]",
          blockType: o.COMMAND,
          arguments: {
            POINTER: l.Argument,
            AMOUNT: {
              type: a.NUMBER,
              defaultValue: 1,
            },
          },
        },
        "---",
        {
          opcode: "destroy",
          text: "delete [POINTER]",
          blockType: o.COMMAND,
          arguments: {
            POINTER: l.Argument,
          },
        },
        {
          opcode: "destroyAll",
          text: "delete all pointers",
          blockType: o.COMMAND,
        },
        "---",
        {
          opcode: "lastID",
          text: "last pointer ID",
          blockType: o.REPORTER,
        },
        {
          opcode: "isPointer",
          text: "is [INPUT] a pointer?",
          blockType: o.BOOLEAN,
          arguments: {
            INPUT: l.Argument,
          },
        },
        ...(vm.runtime.ext_jwArray ? ["---"] : []),
        i(
          {
            opcode: "allPointers",
            text: "all pointers",
            blockType: o.REPORTER,
            blockShape: s.SQUARE,
            hideFromPalette: !vm.runtime.ext_jwArray,
          },
          vm.jwArray ? vm.jwArray.Block : {},
        ),
      ],
    };
  }
  create() {
    return l.Type.create();
  }
  createC() {
    l.Type.create();
  }
  createData(A) {
    let e = A.DATA;
    let t = l.Type.create();
    t.value = e;
    return t;
  }
  createDataC(A) {
    let e = A.DATA;
    l.Type.create().value = e;
  }
  findID(A) {
    let e = A.ID;
    e = B.toNumber(e);
    if (Q.has(e)) {
      return new l.Type(e);
    } else {
      return new l.Type(0);
    }
  }
  getData(A) {
    let e = A.POINTER;
    e = l.Type.toPointer(e);
    return e.value;
  }
  getID(A) {
    let e = A.POINTER;
    e = l.Type.toPointer(e);
    return e.pointerID;
  }
  isDestroyed(A) {
    let e = A.POINTER;
    e = l.Type.toPointer(e);
    return Q.has(e.pointerID);
  }
  setData(A) {
    let e = A.POINTER;
    let t = A.DATA;
    e = l.Type.toPointer(e);
    e.value = t;
  }
  changeData(A) {
    let e = A.POINTER;
    let t = A.AMOUNT;
    e = l.Type.toPointer(e);
    t = B.toNumber(t);
    e.value = B.toNumber(e.value) + t;
  }
  destroy(A) {
    let e = A.POINTER;
    e = l.Type.toPointer(e);
    e.destroy();
  }
  destroyAll() {
    Q.clear();
  }
  lastID() {
    return E;
  }
  isPointer(A) {
    return A.INPUT instanceof l.Type;
  }
  allPointers() {
    if (!vm.jwArray) {
      return 0;
    }
    let A = Array.from(Q.keys()).map((A) => new l.Type(A));
    return vm.jwArray.Type.toArray(A);
  }
};
