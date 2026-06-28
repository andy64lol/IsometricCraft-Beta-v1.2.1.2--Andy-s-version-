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
function r(A, e) {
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
function o(A) {
  for (var e = 1; e < arguments.length; e++) {
    var t = arguments[e] ?? {};
    if (e % 2) {
      r(Object(t), true).forEach(function (e) {
        s(A, e, t[e]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(A, Object.getOwnPropertyDescriptors(t));
    } else {
      r(Object(t)).forEach(function (e) {
        Object.defineProperty(A, e, Object.getOwnPropertyDescriptor(t, e));
      });
    }
  }
  return A;
}
function s(A, e, t) {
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
const a = require("./1.js");
const B = require("./10.js");
const c = require("./3.js");
require("./15.js");
const g = require("./2.js");
const E = require("./404.js");
function Q(A) {
  let e = document.createElement("span");
  e.innerText = A;
  e.style.width = "100%";
  return e;
}
class u {
  constructor(A, e = [], t = {}) {
    s(this, "customId", "jwXML");
    s(this, "children", undefined);
    s(this, "attributes", undefined);
    s(this, "name", undefined);
    s(this, "toMonitorContent", () => Q(this.toString()));
    this.name = u.safeName(A);
    this.children = e;
    this.attributes = t;
  }
  static toXML(A) {
    if (A instanceof u) {
      return new u(A.name, [...A.children], o({}, A.attributes));
    }
    if (A == null) {
      return new u();
    }
    let e = u.stringToMultiple(g.toString(A)).filter((A) => A instanceof u);
    if (e.length > 0) {
      return e[0];
    } else {
      return new u("node", [g.toString(A)]);
    }
  }
  static stringToMultiple(A) {
    let e = new E.default({
      ignoreAttributes: false,
      attributeNamePrefix: "",
      allowBooleanAttributes: true,
      textNodeName: "#text",
      preserveOrder: true,
      ignoreDeclaration: true,
      ignorePiTags: true,
    }).parse(`${A}`);
    let t = (A) => {
      let e = [];
      for (let r of A) {
        if (r["#text"]) {
          e.push(r["#text"]);
          continue;
        }
        let A;
        let o = {};
        if (r[":@"]) {
          for (let A of Object.entries(r[":@"])) {
            var i = n(A, 2);
            let e = i[0];
            let t = i[1];
            o[e] = g.toString(t);
          }
        }
        for (let e of Object.keys(r)) {
          if (e !== "#text" && e !== ":@") {
            A = e;
            break;
          }
        }
        let s = t(r[A]);
        e.push(new u(A, s, o));
      }
      return e;
    };
    return t(e);
  }
  static forXML(A) {
    if (A instanceof u) {
      return A;
    } else {
      return g.toString(A);
    }
  }
  static safeName(A) {
    if (A == null) {
      A = "node";
    }
    if (/^[A-z_][A-z0-9_\-:]*$/.exec(A)) {
      return A;
    } else {
      return "node";
    }
  }
  static safeText(A) {
    return [
      ["&", "&amp;"],
      ["<", "&lt;"],
      [">", "&gt;"],
      ['"', "&quot;"],
      ["'", "&apos;"],
      ["\r\n", "&#10;"],
      ["\n", "&#10;"],
      ["\t", "&#9;"],
    ].reduce((A, e) => A.replaceAll(e[0], e[1]), A);
  }
  static safeDisplayText(A) {
    return ["\r", "\n", "\t"].reduce((A, e) => A.replaceAll(e, ""), A);
  }
  jwArrayHandler() {
    return u.safeText(`<${this.name} />`);
  }
  toString(A = false, e = 0) {
    let t = `${"\t".repeat(A ? e : 0)}<${this.name}`;
    for (let A of Object.entries(this.attributes)) {
      var i = n(A, 2);
      let e = i[0];
      let r = i[1];
      t += ` ${e}="${u.safeText(r)}"`;
    }
    if (this.children.length === 0) {
      t += " />";
    } else {
      t += ">" + (A ? "\n" : "");
      for (let n of this.children) {
        t +=
          (n instanceof u
            ? n.toString(A, e + 1)
            : "\t".repeat(A ? e + 1 : 0) + u.safeText(n)) + (A ? "\n" : "");
      }
      t += `${"\t".repeat(A ? e : 0)}</${this.name}>`;
    }
    return t;
  }
  toReporterContent() {
    let A = `<${this.name}`;
    for (let t of Object.entries(this.attributes)) {
      var e = n(t, 2);
      let i = e[0];
      let r = e[1];
      A += ` ${i}="${u.safeText(r)}"`;
    }
    if (this.children.length === 0) {
      A += " />";
    } else {
      A += ">\n";
      for (let e of this.children.slice(0, 50)) {
        A += "\t";
        if (e instanceof u) {
          A += `<${e.name}`;
          for (let i of Object.entries(e.attributes)) {
            var t = n(i, 2);
            let e = t[0];
            let r = t[1];
            A += ` ${e}="${u.safeText(r)}"`;
          }
          if (e.children.length === 0) {
            A += " />";
          } else {
            A += `>...</${e.name}>`;
          }
        } else {
          A += `"${u.safeDisplayText(e)}"`;
        }
        A += "\n";
      }
      if (this.children.length > 50) {
        A += `\t... (${this.children.length - 50} nodes)
`;
      }
      A += `</${this.name}>`;
    }
    return Q(A);
  }
  serialize() {
    return {
      name: this.name,
      children: this.children.map((A) => (A instanceof u ? A.serialize() : A)),
      attributes: this.attributes,
    };
  }
  static deserialize(A) {
    return new u(
      A.name,
      A.children.map((A) =>
        typeof A == "object" && A !== null ? u.deserialize(A) : A,
      ),
      A.attributes,
    );
  }
}
let l = {
  Type: u,
  Block: {
    blockType: a.REPORTER,
    blockShape: B.INDENTED,
    forceOutputType: "jwXML",
    disableMonitor: true,
  },
  Argument: {
    shape: B.INDENTED,
    check: ["jwXML"],
    exemptFromNormalization: true,
  },
  fxp: E,
};
let h = {
  Type: class {},
  Block: {},
  Argument: {},
};
module.exports = class {
  constructor() {
    vm.jwXML = l;
    vm.runtime.registerSerializer(
      "jwXML",
      (A) => A.serialize(),
      (A) => l.Type.deserialize(A),
    );
    if (!vm.jwArray) {
      vm.extensionManager.loadExtensionIdSync("jwArray");
    }
    h = vm.jwArray;
  }
  getInfo() {
    return {
      id: "jwXML",
      name: "XML",
      color1: "#8dd941",
      menuIconURI:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMCAyMCI+CiAgPGVsbGlwc2Ugc3R5bGU9InN0cm9rZTogcmdiKDExMiwgMTczLCA1Mik7IGZpbGw6IHJnYigxNDEsIDIxNywgNjUpOyIgY3g9IjEwIiBjeT0iMTAiIHJ4PSI5LjUiIHJ5PSI5LjUiPjwvZWxsaXBzZT4KICA8cGF0aCBkPSJNIDguMjg3IDYuMjE0IEwgNC41IDEzLjc4NiBNIDEyLjA3MyA2LjIxNCBMIDE1Ljg2IDEwIEwgMTIuMDczIDEzLjc4NiIgc3Ryb2tlPSIjZmZmIiBmaWxsPSJub25lIiBzdHlsZT0ic3Ryb2tlLWxpbmVjYXA6IHJvdW5kOyBzdHJva2UtbGluZWpvaW46IHJvdW5kOyBzdHJva2Utd2lkdGg6IDJweDsiPjwvcGF0aD4KPC9zdmc+",
      blocks: [
        o(
          {
            opcode: "newNode",
            text: "new node [NAME]",
            arguments: {
              NAME: {
                type: c.STRING,
                defaultValue: "name",
              },
            },
          },
          l.Block,
        ),
        o(
          {
            opcode: "parse",
            text: "parse [INPUT] as node",
            arguments: {
              INPUT: {
                type: c.STRING,
                defaultValue: "<name />",
                exemptFromNormalization: true,
              },
            },
          },
          l.Block,
        ),
        o(
          {
            opcode: "parseMultiple",
            text: "parse [INPUT] as nodes",
            arguments: {
              INPUT: {
                type: c.STRING,
                defaultValue: "<one /><two />",
                exemptFromNormalization: true,
              },
            },
          },
          h.Block,
        ),
        "---",
        {
          opcode: "getName",
          text: "name of [NODE]",
          blockType: a.REPORTER,
          arguments: {
            NODE: l.Argument,
          },
        },
        o(
          {
            opcode: "setName",
            text: "set name of [NODE] to [NAME]",
            arguments: {
              NODE: l.Argument,
              NAME: {
                type: c.STRING,
                defaultValue: "name",
              },
            },
          },
          l.Block,
        ),
        "---",
        o(
          {
            opcode: "appendChild",
            text: "append [CHILD] to [NODE]",
            arguments: {
              CHILD: {
                type: c.STRING,
                defaultValue: "text / node",
                exemptFromNormalization: true,
              },
              NODE: l.Argument,
            },
          },
          l.Block,
        ),
        o(
          {
            opcode: "removeChildren",
            text: "remove children of [NODE]",
            arguments: {
              NODE: l.Argument,
            },
          },
          l.Block,
        ),
        o(
          {
            opcode: "getChildren",
            text: "children of [NODE]",
            arguments: {
              NODE: l.Argument,
            },
          },
          h.Block,
        ),
        o(
          {
            opcode: "setChildren",
            text: "set children of [NODE] to [CHILDREN]",
            arguments: {
              NODE: l.Argument,
              CHILDREN: h.Argument,
            },
          },
          l.Block,
        ),
        "---",
        {
          opcode: "getAttribute",
          text: "attribute [ATTRIBUTE] of [NODE]",
          blockType: a.REPORTER,
          arguments: {
            ATTRIBUTE: {
              type: c.STRING,
              defaultValue: "name",
            },
            NODE: l.Argument,
          },
        },
        o(
          {
            opcode: "setAttribute",
            text: "set attribute [ATTRIBUTE] of [NODE] to [VALUE]",
            arguments: {
              ATTRIBUTE: {
                type: c.STRING,
                defaultValue: "name",
              },
              NODE: l.Argument,
              VALUE: {
                type: c.STRING,
                defaultValue: "value",
              },
            },
          },
          l.Block,
        ),
        o(
          {
            opcode: "removeAttribute",
            text: "remove attribute [ATTRIBUTE] of [NODE]",
            arguments: {
              ATTRIBUTE: {
                type: c.STRING,
                defaultValue: "name",
              },
              NODE: l.Argument,
            },
          },
          l.Block,
        ),
        o(
          {
            opcode: "removeAttributes",
            text: "remove all attributes of [NODE]",
            arguments: {
              NODE: l.Argument,
            },
          },
          l.Block,
        ),
        {
          opcode: "hasAttribute",
          text: "[NODE] has attribute [ATTRIBUTE]",
          blockType: a.BOOLEAN,
          arguments: {
            NODE: l.Argument,
            ATTRIBUTE: {
              type: c.STRING,
              defaultValue: "name",
            },
          },
        },
        o(
          {
            opcode: "getAttributes",
            text: "attributes of [NODE]",
            arguments: {
              NODE: l.Argument,
            },
          },
          h.Block,
        ),
        "---",
        {
          opcode: "toString",
          text: "stringify [NODE] [FORMAT]",
          blockType: a.REPORTER,
          arguments: {
            NODE: l.Argument,
            FORMAT: {
              menu: "stringifyFormat",
              defaultValue: "compact",
            },
          },
        },
        "---",
        {
          opcode: "validName",
          text: "is [NAME] valid name",
          blockType: a.BOOLEAN,
          arguments: {
            NAME: {
              type: c.STRING,
              defaultValue: "name",
            },
          },
        },
        {
          opcode: "toStringSafe",
          text: "make [TEXT] XML safe",
          blockType: a.REPORTER,
          arguments: {
            TEXT: {
              type: c.STRING,
              defaultValue: "<unsafe>",
            },
          },
        },
        o(
          {
            opcode: "filterArray",
            text: "elements named [NAME] in [INPUT]",
            blockType: a.REPORTER,
            arguments: {
              NAME: {
                type: c.STRING,
                defaultValue: "name",
              },
              INPUT: h.Argument,
            },
          },
          h.Block,
        ),
      ],
      menus: {
        stringifyFormat: {
          acceptReporters: false,
          items: ["compact", "pretty"],
        },
      },
    };
  }
  newNode(A) {
    let e = A.NAME;
    e = g.toString(e);
    return new l.Type(l.Type.safeName(e));
  }
  parse(A) {
    let e = A.INPUT;
    return l.Type.toXML(e);
  }
  parseMultiple(A) {
    let e = A.INPUT;
    if (e instanceof l.Type) {
      return new h.Type([e], true);
    } else if (e instanceof h.Type) {
      return new h.Type(
        e.array.map((A) => l.Type.toXML(A)),
        true,
      );
    } else {
      return new h.Type(l.Type.stringToMultiple(g.toString(e)), true);
    }
  }
  getName(A) {
    let e = A.NODE;
    e = l.Type.toXML(e);
    return e.name;
  }
  setName(A) {
    let e = A.NODE;
    let t = A.NAME;
    e = l.Type.toXML(e);
    t = g.toString(t);
    e.name = l.Type.safeName(t);
    return e;
  }
  appendChild(A) {
    let e = A.NODE;
    let t = A.CHILD;
    e = l.Type.toXML(e);
    t = l.Type.forXML(t);
    e.children.push(t);
    return e;
  }
  removeChildren(A) {
    let e = A.NODE;
    e = l.Type.toXML(e);
    e.children = [];
    return e;
  }
  getChildren(A) {
    let e = A.NODE;
    e = l.Type.toXML(e);
    return new h.Type(e.children, true);
  }
  setChildren(A) {
    let e = A.NODE;
    let t = A.CHILDREN;
    e = l.Type.toXML(e);
    t = h.Type.toArray(t).array.map((A) => l.Type.forXML(A));
    e.children = t;
    return e;
  }
  getAttribute(A) {
    let e = A.NODE;
    let t = A.ATTRIBUTE;
    e = l.Type.toXML(e);
    t = g.toString(t);
    if (e.attributes[t] === undefined) {
      return "";
    } else {
      return e.attributes[t];
    }
  }
  setAttribute(A) {
    let e = A.NODE;
    let t = A.ATTRIBUTE;
    let n = A.VALUE;
    e = l.Type.toXML(e);
    t = g.toString(t);
    n = g.toString(n);
    if (
      this.validName({
        NAME: t,
      })
    ) {
      e.attributes[t] = n;
    }
    return e;
  }
  removeAttribute(A) {
    let e = A.NODE;
    let t = A.ATTRIBUTE;
    e = l.Type.toXML(e);
    t = g.toString(t);
    delete e.attributes[t];
    return e;
  }
  removeAttributes(A) {
    let e = A.NODE;
    e = l.Type.toXML(e);
    e.attributes = {};
    return e;
  }
  hasAttribute(A) {
    let e = A.NODE;
    let t = A.ATTRIBUTE;
    e = l.Type.toXML(e);
    t = g.toString(t);
    return e.attributes[t] !== undefined;
  }
  getAttributes(A) {
    let e = A.NODE;
    e = l.Type.toXML(e);
    return new h.Type(Object.keys(e.attributes), true);
  }
  toString(A) {
    let e = A.NODE;
    let t = A.FORMAT;
    e = l.Type.toXML(e);
    return e.toString(t === "pretty");
  }
  validName(A) {
    let e = A.NAME;
    e = g.toString(e);
    return l.Type.safeName(e) === e;
  }
  toStringSafe(A) {
    let e = A.TEXT;
    e = g.toString(e);
    return l.Type.safeText(e);
  }
  filterArray(A) {
    let e = A.NAME;
    let t = A.INPUT;
    e = g.toString(e);
    t = h.Type.toArray(t);
    if (
      this.validName({
        NAME: e,
      })
    ) {
      t.array = t.array.filter((A) => A instanceof l.Type && A.name === e);
      return t;
    } else {
      return new h.Type([], true);
    }
  }
};
