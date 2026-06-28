function n(A, e, t) {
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
const i = require("./1.js");
const r = require("./3.js");
module.exports = class {
  constructor() {
    n(this, "xmlsInGeneration", []);
  }
  getInfo() {
    return {
      id: "jwXml",
      name: "XML",
      color1: "#ffbb3d",
      color2: "#cc9837",
      blocks: [
        {
          opcode: "createNewXML",
          text: "generate xml [ROOT] with:",
          arguments: {
            ROOT: {
              type: r.STRING,
              defaultValue: "root",
            },
          },
          blockType: i.CONDITIONAL,
        },
        {
          opcode: "addText",
          text: "add text [TEXT]",
          arguments: {
            TEXT: {
              type: r.STRING,
              defaultValue: "foo",
            },
          },
          blockType: i.COMMAND,
        },
        {
          opcode: "addChild",
          text: "add child [CHILD]",
          arguments: {
            CHILD: {},
          },
          blockType: i.COMMAND,
        },
        {
          opcode: "addAttribute",
          text: "add attribute [ATT] as [TEXT]",
          arguments: {
            ATT: {
              type: r.STRING,
              defaultValue: "foo",
            },
            TEXT: {
              type: r.STRING,
              defaultValue: "bar",
            },
          },
          blockType: i.COMMAND,
        },
        {
          opcode: "generated",
          text: "xml generated",
          blockType: i.REPORTER,
        },
        {
          opcode: "clear",
          text: "clear (ADVANCED)",
          blockType: i.COMMAND,
        },
        "---",
        {
          opcode: "getChild",
          text: "get child [NUM] from [XML]",
          arguments: {
            NUM: {
              type: r.NUMBER,
              defaultValue: 1,
            },
          },
          blockType: i.REPORTER,
        },
        {
          opcode: "getNamed",
          text: "get element [STR] from [XML]",
          arguments: {
            STR: {
              type: r.STRING,
              defaultValue: "element",
            },
          },
          blockType: i.REPORTER,
        },
        {
          opcode: "getAttr",
          text: "get attribute [ATT] from [XML]",
          arguments: {
            ATT: {
              type: r.STRING,
              defaultValue: "attribute",
            },
          },
          blockType: i.REPORTER,
        },
      ],
    };
  }
  _XMLToString(A) {
    return A.outerHTML;
  }
  _StringToXML(A) {
    var e = document.createElement("div");
    e.innerHTML = A.trim();
    return e.firstChild;
  }
  createNewXML(A, e) {
    let t = A.ROOT;
    this.xmlsInGeneration.unshift(document.createElement(t));
    e.startBranch(1, false);
  }
  addText(A) {
    let e = A.TEXT;
    this.xmlsInGeneration[0].append(e);
  }
  addChild(A) {
    let e = A.CHILD;
    e = this._StringToXML(e);
    this.xmlsInGeneration[0].appendChild(e);
  }
  addAttribute(A) {
    let e = A.ATT;
    let t = A.TEXT;
    this.xmlsInGeneration[0].setAttribute(e, t);
  }
  generated() {
    try {
      return this._XMLToString(this.xmlsInGeneration[0]);
    } catch (A) {
      return "";
    }
  }
  clear() {
    this.xmlsInGeneration.shift();
  }
  getChild(A) {
    let e = A.NUM;
    let t = A.XML;
    try {
      e -= 1;
      t = this._StringToXML(t);
      return (
        (typeof t.childNodes[e] != "string"
          ? this._XMLToString(t.childNodes[e])
          : t.childNodes[e]) || ""
      );
    } catch (A) {
      return "";
    }
  }
  getNamed(A) {
    A.STR;
    let e = A.XML;
    try {
      e = this._StringToXML(e);
      return (
        this._XMLToString(
          Array.from(e.children).find((A) => A.localName == "".toLowerCase()),
        ) || ""
      );
    } catch (A) {
      return "";
    }
  }
  getAttr(A) {
    let e = A.ATT;
    let t = A.XML;
    try {
      t = this._StringToXML(t);
      return t.getAttribute(e) || "";
    } catch (A) {
      return "";
    }
  }
};
