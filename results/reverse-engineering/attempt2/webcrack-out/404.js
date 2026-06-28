var n;
n = () =>
  (() => {
    "use strict";

    var A = {
      d: (e, t) => {
        for (var n in t) {
          if (A.o(t, n) && !A.o(e, n)) {
            Object.defineProperty(e, n, {
              enumerable: true,
              get: t[n],
            });
          }
        }
      },
      o: (A, e) => Object.prototype.hasOwnProperty.call(A, e),
      r: (A) => {
        if (typeof Symbol != "undefined" && Symbol.toStringTag) {
          Object.defineProperty(A, Symbol.toStringTag, {
            value: "Module",
          });
        }
        Object.defineProperty(A, "__esModule", {
          value: true,
        });
      },
    };
    var e = {};
    A.r(e);
    A.d(e, {
      default: () => _,
    });
    var t = {
      preserveOrder: false,
      attributeNamePrefix: "@_",
      attributesGroupName: false,
      textNodeName: "#text",
      ignoreAttributes: true,
      removeNSPrefix: false,
      allowBooleanAttributes: false,
      parseTagValue: true,
      parseAttributeValue: false,
      trimValues: true,
      cdataPropName: false,
      numberParseOptions: {
        hex: true,
        leadingZeros: true,
        eNotation: true,
      },
      tagValueProcessor: function (A, e) {
        return e;
      },
      attributeValueProcessor: function (A, e) {
        return e;
      },
      stopNodes: [],
      alwaysCreateTextNode: false,
      isArray: function () {
        return false;
      },
      commentPropName: false,
      unpairedTags: [],
      processEntities: true,
      htmlEntities: false,
      ignoreDeclaration: false,
      ignorePiTags: false,
      transformTagName: false,
      transformAttributeName: false,
      updateTag: function (A, e, t) {
        return A;
      },
      captureMetaData: false,
    };
    var n =
      ":A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD";
    var i = new RegExp(
      "^[" + n + "][" + n + "\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    );
    function r(A, e) {
      var t = [];
      for (var n = e.exec(A); n;) {
        var i = [];
        i.startIndex = e.lastIndex - n[0].length;
        for (var r = n.length, o = 0; o < r; o++) {
          i.push(n[o]);
        }
        t.push(i);
        n = e.exec(A);
      }
      return t;
    }
    var o;
    function s(A) {
      return i.exec(A) != null;
    }
    o =
      typeof Symbol != "function"
        ? "@@xmlMetadata"
        : Symbol("XML Node Metadata");
    var a = (function () {
      function A(A) {
        this.tagname = A;
        this.child = [];
        this[":@"] = {};
      }
      var e = A.prototype;
      e.add = function (A, e) {
        var t;
        if (A === "__proto__") {
          A = "#__proto__";
        }
        this.child.push((((t = {})[A] = e), t));
      };
      e.addChild = function (A, e) {
        var t;
        var n;
        if (A.tagname === "__proto__") {
          A.tagname = "#__proto__";
        }
        if (A[":@"] && Object.keys(A[":@"]).length > 0) {
          this.child.push(
            (((t = {})[A.tagname] = A.child), (t[":@"] = A[":@"]), t),
          );
        } else {
          this.child.push((((n = {})[A.tagname] = A.child), n));
        }
        if (e !== undefined) {
          this.child[this.child.length - 1][o] = {
            startIndex: e,
          };
        }
      };
      A.getMetaDataSymbol = function () {
        return o;
      };
      return A;
    })();
    var B = (function () {
      function A(A) {
        this.suppressValidationErr = !A;
      }
      var e = A.prototype;
      e.readDocType = function (A, e) {
        var t = {};
        if (
          A[e + 3] !== "O" ||
          A[e + 4] !== "C" ||
          A[e + 5] !== "T" ||
          A[e + 6] !== "Y" ||
          A[e + 7] !== "P" ||
          A[e + 8] !== "E"
        ) {
          throw new Error("Invalid Tag instead of DOCTYPE");
        }
        e += 9;
        var n = 1;
        var i = false;
        var r = false;
        for (; e < A.length; e++) {
          if (A[e] !== "<" || r) {
            if (A[e] === ">") {
              if (r) {
                if (A[e - 1] === "-" && A[e - 2] === "-") {
                  r = false;
                  n--;
                }
              } else {
                n--;
              }
              if (n === 0) {
                break;
              }
            } else if (A[e] === "[") {
              i = true;
            } else {
              A[e];
            }
          } else {
            if (i && g(A, "!ENTITY", e)) {
              e += 7;
              var o;
              var s = undefined;
              var a = this.readEntityExp(A, e + 1, this.suppressValidationErr);
              o = a[0];
              s = a[1];
              e = a[2];
              if (s.indexOf("&") === -1) {
                t[o] = {
                  regx: RegExp("&" + o + ";", "g"),
                  val: s,
                };
              }
            } else if (i && g(A, "!ELEMENT", e)) {
              e += 8;
              e = this.readElementExp(A, e + 1).index;
            } else if (i && g(A, "!ATTLIST", e)) {
              e += 8;
            } else if (i && g(A, "!NOTATION", e)) {
              e += 9;
              e = this.readNotationExp(
                A,
                e + 1,
                this.suppressValidationErr,
              ).index;
            } else {
              if (!g(A, "!--", e)) {
                throw new Error("Invalid DOCTYPE");
              }
              r = true;
            }
            n++;
          }
        }
        if (n !== 0) {
          throw new Error("Unclosed DOCTYPE");
        }
        return {
          entities: t,
          i: e,
        };
      };
      e.readEntityExp = function (A, e) {
        e = c(A, e);
        var t = "";
        while (
          e < A.length &&
          !/\s/.test(A[e]) &&
          A[e] !== '"' &&
          A[e] !== "'"
        ) {
          t += A[e];
          e++;
        }
        E(t);
        e = c(A, e);
        if (!this.suppressValidationErr) {
          if (A.substring(e, e + 6).toUpperCase() === "SYSTEM") {
            throw new Error("External entities are not supported");
          }
          if (A[e] === "%") {
            throw new Error("Parameter entities are not supported");
          }
        }
        var n = this.readIdentifierVal(A, e, "entity");
        e = n[0];
        return [t, n[1], --e];
      };
      e.readNotationExp = function (A, e) {
        e = c(A, e);
        var t = "";
        while (e < A.length && !/\s/.test(A[e])) {
          t += A[e];
          e++;
        }
        if (!this.suppressValidationErr) {
          E(t);
        }
        e = c(A, e);
        var n = A.substring(e, e + 6).toUpperCase();
        if (!this.suppressValidationErr && n !== "SYSTEM" && n !== "PUBLIC") {
          throw new Error('Expected SYSTEM or PUBLIC, found "' + n + '"');
        }
        e += n.length;
        e = c(A, e);
        var i = null;
        var r = null;
        if (n === "PUBLIC") {
          var o = this.readIdentifierVal(A, e, "publicIdentifier");
          e = o[0];
          i = o[1];
          if (A[(e = c(A, e))] === '"' || A[e] === "'") {
            var s = this.readIdentifierVal(A, e, "systemIdentifier");
            e = s[0];
            r = s[1];
          }
        } else if (n === "SYSTEM") {
          var a = this.readIdentifierVal(A, e, "systemIdentifier");
          e = a[0];
          r = a[1];
          if (!this.suppressValidationErr && !r) {
            throw new Error(
              "Missing mandatory system identifier for SYSTEM notation",
            );
          }
        }
        return {
          notationName: t,
          publicIdentifier: i,
          systemIdentifier: r,
          index: --e,
        };
      };
      e.readIdentifierVal = function (A, e, t) {
        var n = "";
        var i = A[e];
        if (i !== '"' && i !== "'") {
          throw new Error('Expected quoted string, found "' + i + '"');
        }
        for (e++; e < A.length && A[e] !== i;) {
          n += A[e];
          e++;
        }
        if (A[e] !== i) {
          throw new Error("Unterminated " + t + " value");
        }
        return [++e, n];
      };
      e.readElementExp = function (A, e) {
        e = c(A, e);
        var t = "";
        while (e < A.length && !/\s/.test(A[e])) {
          t += A[e];
          e++;
        }
        if (!this.suppressValidationErr && !s(t)) {
          throw new Error('Invalid element name: "' + t + '"');
        }
        var n = "";
        if (A[(e = c(A, e))] === "E" && g(A, "MPTY", e)) {
          e += 4;
        } else if (A[e] === "A" && g(A, "NY", e)) {
          e += 2;
        } else if (A[e] === "(") {
          for (e++; e < A.length && A[e] !== ")";) {
            n += A[e];
            e++;
          }
          if (A[e] !== ")") {
            throw new Error("Unterminated content model");
          }
        } else if (!this.suppressValidationErr) {
          throw new Error('Invalid Element Expression, found "' + A[e] + '"');
        }
        return {
          elementName: t,
          contentModel: n.trim(),
          index: e,
        };
      };
      e.readAttlistExp = function (A, e) {
        e = c(A, e);
        var t = "";
        while (e < A.length && !/\s/.test(A[e])) {
          t += A[e];
          e++;
        }
        E(t);
        e = c(A, e);
        var n = "";
        while (e < A.length && !/\s/.test(A[e])) {
          n += A[e];
          e++;
        }
        if (!E(n)) {
          throw new Error('Invalid attribute name: "' + n + '"');
        }
        e = c(A, e);
        var i = "";
        if (A.substring(e, e + 8).toUpperCase() === "NOTATION") {
          i = "NOTATION";
          if (A[(e = c(A, (e += 8)))] !== "(") {
            throw new Error("Expected '(', found \"" + A[e] + '"');
          }
          e++;
          var r = [];
          while (e < A.length && A[e] !== ")") {
            var o = "";
            while (e < A.length && A[e] !== "|" && A[e] !== ")") {
              o += A[e];
              e++;
            }
            if (!E((o = o.trim()))) {
              throw new Error('Invalid notation name: "' + o + '"');
            }
            r.push(o);
            if (A[e] === "|") {
              e++;
              e = c(A, e);
            }
          }
          if (A[e] !== ")") {
            throw new Error("Unterminated list of notations");
          }
          e++;
          i += " (" + r.join("|") + ")";
        } else {
          while (e < A.length && !/\s/.test(A[e])) {
            i += A[e];
            e++;
          }
          if (
            !this.suppressValidationErr &&
            ![
              "CDATA",
              "ID",
              "IDREF",
              "IDREFS",
              "ENTITY",
              "ENTITIES",
              "NMTOKEN",
              "NMTOKENS",
            ].includes(i.toUpperCase())
          ) {
            throw new Error('Invalid attribute type: "' + i + '"');
          }
        }
        e = c(A, e);
        var s = "";
        if (A.substring(e, e + 8).toUpperCase() === "#REQUIRED") {
          s = "#REQUIRED";
          e += 8;
        } else if (A.substring(e, e + 7).toUpperCase() === "#IMPLIED") {
          s = "#IMPLIED";
          e += 7;
        } else {
          var a = this.readIdentifierVal(A, e, "ATTLIST");
          e = a[0];
          s = a[1];
        }
        return {
          elementName: t,
          attributeName: n,
          attributeType: i,
          defaultValue: s,
          index: e,
        };
      };
      return A;
    })();
    function c(A, e) {
      while (e < A.length && /\s/.test(A[e])) {
        e++;
      }
      return e;
    }
    function g(A, e, t) {
      for (var n = 0; n < e.length; n++) {
        if (e[n] !== A[t + n + 1]) {
          return false;
        }
      }
      return true;
    }
    function E(A) {
      if (s(A)) {
        return A;
      }
      throw new Error("Invalid entity name " + A);
    }
    const Q = /^[-+]?0x[a-fA-F0-9]+$/;
    const u = /^([\-\+])?(0*)([0-9]*(\.[0-9]*)?)$/;
    const l = {
      hex: true,
      leadingZeros: true,
      decimalPoint: ".",
      eNotation: true,
    };
    const h = /^([-+])?(0*)(\d*(\.\d*)?[eE][-\+]?\d+)$/;
    function w(A, e) {
      if (e == null || e > A.length) {
        e = A.length;
      }
      for (var t = 0, n = Array(e); t < e; t++) {
        n[t] = A[t];
      }
      return n;
    }
    function C(A) {
      var e;
      this.options = A;
      this.currentNode = null;
      this.tagsNodeStack = [];
      this.docTypeEntities = {};
      this.lastEntities = {
        apos: {
          regex: /&(apos|#39|#x27);/g,
          val: "'",
        },
        gt: {
          regex: /&(gt|#62|#x3E);/g,
          val: ">",
        },
        lt: {
          regex: /&(lt|#60|#x3C);/g,
          val: "<",
        },
        quot: {
          regex: /&(quot|#34|#x22);/g,
          val: '"',
        },
      };
      this.ampEntity = {
        regex: /&(amp|#38|#x26);/g,
        val: "&",
      };
      this.htmlEntities = {
        space: {
          regex: /&(nbsp|#160);/g,
          val: " ",
        },
        cent: {
          regex: /&(cent|#162);/g,
          val: "¢",
        },
        pound: {
          regex: /&(pound|#163);/g,
          val: "£",
        },
        yen: {
          regex: /&(yen|#165);/g,
          val: "¥",
        },
        euro: {
          regex: /&(euro|#8364);/g,
          val: "€",
        },
        copyright: {
          regex: /&(copy|#169);/g,
          val: "©",
        },
        reg: {
          regex: /&(reg|#174);/g,
          val: "®",
        },
        inr: {
          regex: /&(inr|#8377);/g,
          val: "₹",
        },
        num_dec: {
          regex: /&#([0-9]{1,7});/g,
          val: function (A, e) {
            return String.fromCodePoint(Number.parseInt(e, 10));
          },
        },
        num_hex: {
          regex: /&#x([0-9a-fA-F]{1,6});/g,
          val: function (A, e) {
            return String.fromCodePoint(Number.parseInt(e, 16));
          },
        },
      };
      this.addExternalEntities = I;
      this.parseXml = f;
      this.parseTextData = M;
      this.resolveNameSpace = d;
      this.buildAttributesMap = m;
      this.isItStopNode = N;
      this.replaceEntitiesValue = D;
      this.readStopNodeData = T;
      this.saveTextToParentTag = Y;
      this.addChild = F;
      this.ignoreAttributesFn =
        typeof (e = this.options.ignoreAttributes) == "function"
          ? e
          : Array.isArray(e)
            ? function (A) {
                for (
                  var t,
                    n = (function (A, e) {
                      var t =
                        (typeof Symbol != "undefined" && A[Symbol.iterator]) ||
                        A["@@iterator"];
                      if (t) {
                        return (t = t.call(A)).next.bind(t);
                      }
                      if (
                        Array.isArray(A) ||
                        (t = (function (A, e) {
                          if (A) {
                            if (typeof A == "string") {
                              return w(A, e);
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
                              return w(A, e);
                            } else {
                              return undefined;
                            }
                          }
                        })(A))
                      ) {
                        if (t) {
                          A = t;
                        }
                        var n = 0;
                        return function () {
                          if (n >= A.length) {
                            return {
                              done: true,
                            };
                          } else {
                            return {
                              done: false,
                              value: A[n++],
                            };
                          }
                        };
                      }
                      throw new TypeError(
                        "Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                      );
                    })(e);
                  !(t = n()).done;
                ) {
                  var i = t.value;
                  if (typeof i == "string" && A === i) {
                    return true;
                  }
                  if (i instanceof RegExp && i.test(A)) {
                    return true;
                  }
                }
              }
            : function () {
                return false;
              };
    }
    function I(A) {
      for (var e = Object.keys(A), t = 0; t < e.length; t++) {
        var n = e[t];
        this.lastEntities[n] = {
          regex: new RegExp("&" + n + ";", "g"),
          val: A[n],
        };
      }
    }
    function M(A, e, t, n, i, r, o) {
      if (
        A !== undefined &&
        (this.options.trimValues && !n && (A = A.trim()), A.length > 0)
      ) {
        if (!o) {
          A = this.replaceEntitiesValue(A);
        }
        var s = this.options.tagValueProcessor(e, A, t, i, r);
        if (s == null) {
          return A;
        } else if (typeof s != typeof A || s !== A) {
          return s;
        } else if (this.options.trimValues || A.trim() === A) {
          return x(
            A,
            this.options.parseTagValue,
            this.options.numberParseOptions,
          );
        } else {
          return A;
        }
      }
    }
    function d(A) {
      if (this.options.removeNSPrefix) {
        var e = A.split(":");
        var t = A.charAt(0) === "/" ? "/" : "";
        if (e[0] === "xmlns") {
          return "";
        }
        if (e.length === 2) {
          A = t + e[1];
        }
      }
      return A;
    }
    var p = new RegExp("([^\\s=]+)\\s*(=\\s*(['\"])([\\s\\S]*?)\\3)?", "gm");
    function m(A, e, t) {
      if (this.options.ignoreAttributes !== true && typeof A == "string") {
        var n = r(A, p);
        for (var i = n.length, o = {}, s = 0; s < i; s++) {
          var a = this.resolveNameSpace(n[s][1]);
          if (!this.ignoreAttributesFn(a, e)) {
            var B = n[s][4];
            var c = this.options.attributeNamePrefix + a;
            if (a.length) {
              if (this.options.transformAttributeName) {
                c = this.options.transformAttributeName(c);
              }
              if (c === "__proto__") {
                c = "#__proto__";
              }
              if (B !== undefined) {
                if (this.options.trimValues) {
                  B = B.trim();
                }
                B = this.replaceEntitiesValue(B);
                var g = this.options.attributeValueProcessor(a, B, e);
                o[c] =
                  g == null
                    ? B
                    : typeof g != typeof B || g !== B
                      ? g
                      : x(
                          B,
                          this.options.parseAttributeValue,
                          this.options.numberParseOptions,
                        );
              } else if (this.options.allowBooleanAttributes) {
                o[c] = true;
              }
            }
          }
        }
        if (!Object.keys(o).length) {
          return;
        }
        if (this.options.attributesGroupName) {
          var E = {
            [this.options.attributesGroupName]: o,
          };
          return E;
        }
        return o;
      }
    }
    function f(A) {
      A = A.replace(/\r\n?/g, "\n");
      var e = new a("!xml");
      var t = e;
      var n = "";
      var i = "";
      var r = new B(this.options.processEntities);
      for (var o = 0; o < A.length; o++) {
        if (A[o] === "<") {
          if (A[o + 1] === "/") {
            var s = y(A, ">", o, "Closing Tag is not closed.");
            var c = A.substring(o + 2, s).trim();
            if (this.options.removeNSPrefix) {
              var g = c.indexOf(":");
              if (g !== -1) {
                c = c.substr(g + 1);
              }
            }
            if (this.options.transformTagName) {
              c = this.options.transformTagName(c);
            }
            if (t) {
              n = this.saveTextToParentTag(n, t, i);
            }
            var E = i.substring(i.lastIndexOf(".") + 1);
            if (c && this.options.unpairedTags.indexOf(c) !== -1) {
              throw new Error(
                "Unpaired tag can not be used as closing tag: </" + c + ">",
              );
            }
            var Q = 0;
            if (E && this.options.unpairedTags.indexOf(E) !== -1) {
              Q = i.lastIndexOf(".", i.lastIndexOf(".") - 1);
              this.tagsNodeStack.pop();
            } else {
              Q = i.lastIndexOf(".");
            }
            i = i.substring(0, Q);
            t = this.tagsNodeStack.pop();
            n = "";
            o = s;
          } else if (A[o + 1] === "?") {
            var u = U(A, o, false, "?>");
            if (!u) {
              throw new Error("Pi Tag is not closed.");
            }
            n = this.saveTextToParentTag(n, t, i);
            if (
              (this.options.ignoreDeclaration && u.tagName === "?xml") ||
              this.options.ignorePiTags
            );
            else {
              var l = new a(u.tagName);
              l.add(this.options.textNodeName, "");
              if (u.tagName !== u.tagExp && u.attrExpPresent) {
                l[":@"] = this.buildAttributesMap(u.tagExp, i, u.tagName);
              }
              this.addChild(t, l, i, o);
            }
            o = u.closeIndex + 1;
          } else if (A.substr(o + 1, 3) === "!--") {
            var h = y(A, "-->", o + 4, "Comment is not closed.");
            if (this.options.commentPropName) {
              var w;
              var C = A.substring(o + 4, h - 2);
              n = this.saveTextToParentTag(n, t, i);
              t.add(this.options.commentPropName, [
                ((w = {}), (w[this.options.textNodeName] = C), w),
              ]);
            }
            o = h;
          } else if (A.substr(o + 1, 2) === "!D") {
            var I = r.readDocType(A, o);
            this.docTypeEntities = I.entities;
            o = I.i;
          } else if (A.substr(o + 1, 2) === "![") {
            var M = y(A, "]]>", o, "CDATA is not closed.") - 2;
            var d = A.substring(o + 9, M);
            n = this.saveTextToParentTag(n, t, i);
            var p;
            var m = this.parseTextData(
              d,
              t.tagname,
              i,
              true,
              false,
              true,
              true,
            );
            if (m == null) {
              m = "";
            }
            if (this.options.cdataPropName) {
              t.add(this.options.cdataPropName, [
                ((p = {}), (p[this.options.textNodeName] = d), p),
              ]);
            } else {
              t.add(this.options.textNodeName, m);
            }
            o = M + 2;
          } else {
            var f = U(A, o, this.options.removeNSPrefix);
            var F = f.tagName;
            var D = f.rawTagName;
            var Y = f.tagExp;
            var N = f.attrExpPresent;
            var T = f.closeIndex;
            if (this.options.transformTagName) {
              F = this.options.transformTagName(F);
            }
            if (t && n && t.tagname !== "!xml") {
              n = this.saveTextToParentTag(n, t, i, false);
            }
            var x = t;
            if (x && this.options.unpairedTags.indexOf(x.tagname) !== -1) {
              t = this.tagsNodeStack.pop();
              i = i.substring(0, i.lastIndexOf("."));
            }
            if (F !== e.tagname) {
              i += i ? "." + F : F;
            }
            var R = o;
            if (this.isItStopNode(this.options.stopNodes, i, F)) {
              var G = "";
              if (Y.length > 0 && Y.lastIndexOf("/") === Y.length - 1) {
                if (F[F.length - 1] === "/") {
                  F = F.substr(0, F.length - 1);
                  i = i.substr(0, i.length - 1);
                  Y = F;
                } else {
                  Y = Y.substr(0, Y.length - 1);
                }
                o = f.closeIndex;
              } else if (this.options.unpairedTags.indexOf(F) !== -1) {
                o = f.closeIndex;
              } else {
                var b = this.readStopNodeData(A, D, T + 1);
                if (!b) {
                  throw new Error("Unexpected end of " + D);
                }
                o = b.i;
                G = b.tagContent;
              }
              var S = new a(F);
              if (F !== Y && N) {
                S[":@"] = this.buildAttributesMap(Y, i, F);
              }
              G &&= this.parseTextData(G, F, i, true, N, true, true);
              i = i.substr(0, i.lastIndexOf("."));
              S.add(this.options.textNodeName, G);
              this.addChild(t, S, i, R);
            } else {
              if (Y.length > 0 && Y.lastIndexOf("/") === Y.length - 1) {
                if (F[F.length - 1] === "/") {
                  F = F.substr(0, F.length - 1);
                  i = i.substr(0, i.length - 1);
                  Y = F;
                } else {
                  Y = Y.substr(0, Y.length - 1);
                }
                if (this.options.transformTagName) {
                  F = this.options.transformTagName(F);
                }
                var H = new a(F);
                if (F !== Y && N) {
                  H[":@"] = this.buildAttributesMap(Y, i, F);
                }
                this.addChild(t, H, i, R);
                i = i.substr(0, i.lastIndexOf("."));
              } else {
                var v = new a(F);
                this.tagsNodeStack.push(t);
                if (F !== Y && N) {
                  v[":@"] = this.buildAttributesMap(Y, i, F);
                }
                this.addChild(t, v, i, R);
                t = v;
              }
              n = "";
              o = T;
            }
          }
        } else {
          n += A[o];
        }
      }
      return e.child;
    }
    function F(A, e, t, n) {
      if (!this.options.captureMetaData) {
        n = undefined;
      }
      var i = this.options.updateTag(e.tagname, t, e[":@"]);
      if (i !== false) {
        if (typeof i == "string") {
          e.tagname = i;
          A.addChild(e, n);
        } else {
          A.addChild(e, n);
        }
      }
    }
    function D(A) {
      if (this.options.processEntities) {
        for (var e in this.docTypeEntities) {
          var t = this.docTypeEntities[e];
          A = A.replace(t.regx, t.val);
        }
        for (var n in this.lastEntities) {
          var i = this.lastEntities[n];
          A = A.replace(i.regex, i.val);
        }
        if (this.options.htmlEntities) {
          for (var r in this.htmlEntities) {
            var o = this.htmlEntities[r];
            A = A.replace(o.regex, o.val);
          }
        }
        A = A.replace(this.ampEntity.regex, this.ampEntity.val);
      }
      return A;
    }
    function Y(A, e, t, n) {
      if (A) {
        if (n === undefined) {
          n = e.child.length === 0;
        }
        if (
          (A = this.parseTextData(
            A,
            e.tagname,
            t,
            false,
            !!e[":@"] && Object.keys(e[":@"]).length !== 0,
            n,
          )) !== undefined &&
          A !== ""
        ) {
          e.add(this.options.textNodeName, A);
        }
        A = "";
      }
      return A;
    }
    function N(A, e, t) {
      var n = "*." + t;
      for (var i in A) {
        var r = A[i];
        if (n === r || e === r) {
          return true;
        }
      }
      return false;
    }
    function y(A, e, t, n) {
      var i = A.indexOf(e, t);
      if (i === -1) {
        throw new Error(n);
      }
      return i + e.length - 1;
    }
    function U(A, e, t, n = ">") {
      var i = (function (A, e, t) {
        var n;
        if (t === undefined) {
          t = ">";
        }
        var i = "";
        for (var r = e; r < A.length; r++) {
          var o = A[r];
          if (n) {
            if (o === n) {
              n = "";
            }
          } else if (o === '"' || o === "'") {
            n = o;
          } else if (o === t[0]) {
            if (!t[1]) {
              return {
                data: i,
                index: r,
              };
            }
            if (A[r + 1] === t[1]) {
              return {
                data: i,
                index: r,
              };
            }
          } else if (o === "\t") {
            o = " ";
          }
          i += o;
        }
      })(A, e + 1, n);
      if (i) {
        var r = i.data;
        var o = i.index;
        var s = r.search(/\s/);
        var a = r;
        var B = true;
        if (s !== -1) {
          a = r.substring(0, s);
          r = r.substring(s + 1).trimStart();
        }
        var c = a;
        if (t) {
          var g = a.indexOf(":");
          if (g !== -1) {
            B = (a = a.substr(g + 1)) !== i.data.substr(g + 1);
          }
        }
        return {
          tagName: a,
          tagExp: r,
          closeIndex: o,
          attrExpPresent: B,
          rawTagName: c,
        };
      }
    }
    function T(A, e, t) {
      var n = t;
      var i = 1;
      for (; t < A.length; t++) {
        if (A[t] === "<") {
          if (A[t + 1] === "/") {
            var r = y(A, ">", t, e + " is not closed");
            if (A.substring(t + 2, r).trim() === e && --i == 0) {
              return {
                tagContent: A.substring(n, t),
                i: r,
              };
            }
            t = r;
          } else if (A[t + 1] === "?") {
            t = y(A, "?>", t + 1, "StopNode is not closed.");
          } else if (A.substr(t + 1, 3) === "!--") {
            t = y(A, "-->", t + 3, "StopNode is not closed.");
          } else if (A.substr(t + 1, 2) === "![") {
            t = y(A, "]]>", t, "StopNode is not closed.") - 2;
          } else {
            var o = U(A, t, ">");
            if (o) {
              if (
                (o && o.tagName) === e &&
                o.tagExp[o.tagExp.length - 1] !== "/"
              ) {
                i++;
              }
              t = o.closeIndex;
            }
          }
        }
      }
    }
    function x(A, e, t) {
      if (e && typeof A == "string") {
        var n = A.trim();
        return (
          n === "true" ||
          (n !== "false" &&
            (function (A, e = {}) {
              e = Object.assign({}, l, e);
              if (!A || typeof A != "string") {
                return A;
              }
              let t = A.trim();
              if (e.skipLike !== undefined && e.skipLike.test(t)) {
                return A;
              }
              if (A === "0") {
                return 0;
              }
              if (e.hex && Q.test(t)) {
                return (function (A) {
                  if (parseInt) {
                    return parseInt(A, 16);
                  }
                  if (Number.parseInt) {
                    return Number.parseInt(A, 16);
                  }
                  if (window && window.parseInt) {
                    return window.parseInt(A, 16);
                  }
                  throw new Error(
                    "parseInt, Number.parseInt, window.parseInt are not supported",
                  );
                })(t);
              }
              if (t.search(/.+[eE].+/) !== -1) {
                return (function (A, e, t) {
                  if (!t.eNotation) {
                    return A;
                  }
                  const n = e.match(h);
                  if (n) {
                    let i = n[1] || "";
                    const r = n[3].indexOf("e") === -1 ? "E" : "e";
                    const o = n[2];
                    const s = i ? A[o.length + 1] === r : A[o.length] === r;
                    if (o.length > 1 && s) {
                      return A;
                    } else if (
                      o.length !== 1 ||
                      (!n[3].startsWith(`.${r}`) && n[3][0] !== r)
                    ) {
                      if (t.leadingZeros && !s) {
                        e = (n[1] || "") + n[3];
                        return Number(e);
                      } else {
                        return A;
                      }
                    } else {
                      return Number(e);
                    }
                  }
                  return A;
                })(A, t, e);
              }
              {
                const i = u.exec(t);
                if (i) {
                  const r = i[1] || "";
                  const o = i[2];
                  let s =
                    (n = i[3]) && n.indexOf(".") !== -1
                      ? ((n = n.replace(/0+$/, "")) === "."
                          ? (n = "0")
                          : n[0] === "."
                            ? (n = "0" + n)
                            : n[n.length - 1] === "." &&
                              (n = n.substring(0, n.length - 1)),
                        n)
                      : n;
                  const a = r ? A[o.length + 1] === "." : A[o.length] === ".";
                  if (
                    !e.leadingZeros &&
                    (o.length > 1 || (o.length === 1 && !a))
                  ) {
                    return A;
                  }
                  {
                    const n = Number(t);
                    const i = String(n);
                    if (n === 0 || n === -0) {
                      return n;
                    }
                    if (i.search(/[eE]/) !== -1) {
                      if (e.eNotation) {
                        return n;
                      } else {
                        return A;
                      }
                    }
                    if (t.indexOf(".") !== -1) {
                      if (i === "0" || i === s || i === `${r}${s}`) {
                        return n;
                      } else {
                        return A;
                      }
                    }
                    let a = o ? s : t;
                    if (o) {
                      if (a === i || r + a === i) {
                        return n;
                      } else {
                        return A;
                      }
                    } else if (a === i || a === r + i) {
                      return n;
                    } else {
                      return A;
                    }
                  }
                }
                return A;
              }
              var n;
            })(A, t))
        );
      }
      if (A !== undefined) {
        return A;
      } else {
        return "";
      }
    }
    var R = a.getMetaDataSymbol();
    function G(A, e) {
      return (function A(e, t, n) {
        var i;
        var r = {};
        for (var o = 0; o < e.length; o++) {
          var s;
          var a = e[o];
          var B = b(a);
          s = n === undefined ? B : n + "." + B;
          if (B === t.textNodeName) {
            if (i === undefined) {
              i = a[B];
            } else {
              i += "" + a[B];
            }
          } else {
            if (B === undefined) {
              continue;
            }
            if (a[B]) {
              var c = A(a[B], t, s);
              var g = H(c, t);
              if (a[R] !== undefined) {
                c[R] = a[R];
              }
              if (a[":@"]) {
                S(c, a[":@"], s, t);
              } else if (
                Object.keys(c).length !== 1 ||
                c[t.textNodeName] === undefined ||
                t.alwaysCreateTextNode
              ) {
                if (Object.keys(c).length === 0) {
                  if (t.alwaysCreateTextNode) {
                    c[t.textNodeName] = "";
                  } else {
                    c = "";
                  }
                }
              } else {
                c = c[t.textNodeName];
              }
              if (r[B] !== undefined && r.hasOwnProperty(B)) {
                if (!Array.isArray(r[B])) {
                  r[B] = [r[B]];
                }
                r[B].push(c);
              } else if (t.isArray(B, s, g)) {
                r[B] = [c];
              } else {
                r[B] = c;
              }
            }
          }
        }
        if (typeof i == "string") {
          if (i.length > 0) {
            r[t.textNodeName] = i;
          }
        } else if (i !== undefined) {
          r[t.textNodeName] = i;
        }
        return r;
      })(A, e);
    }
    function b(A) {
      for (var e = Object.keys(A), t = 0; t < e.length; t++) {
        var n = e[t];
        if (n !== ":@") {
          return n;
        }
      }
    }
    function S(A, e, t, n) {
      if (e) {
        var i = Object.keys(e);
        for (var r = i.length, o = 0; o < r; o++) {
          var s = i[o];
          if (n.isArray(s, t + "." + s, true, true)) {
            A[s] = [e[s]];
          } else {
            A[s] = e[s];
          }
        }
      }
    }
    function H(A, e) {
      var t = e.textNodeName;
      var n = Object.keys(A).length;
      return (
        n === 0 ||
        (n === 1 && (!!A[t] || typeof A[t] == "boolean" || A[t] === 0))
      );
    }
    var v = {
      allowBooleanAttributes: false,
      unpairedTags: [],
    };
    function k(A) {
      return A === " " || A === "\t" || A === "\n" || A === "\r";
    }
    function j(A, e) {
      var t = e;
      for (; e < A.length; e++) {
        if (A[e] != "?" && A[e] != " ");
        else {
          var n = A.substr(t, e - t);
          if (e > 5 && n === "xml") {
            return V(
              "InvalidXml",
              "XML declaration allowed only at the start of the document.",
              K(A, e),
            );
          }
          if (A[e] == "?" && A[e + 1] == ">") {
            e++;
            break;
          }
        }
      }
      return e;
    }
    function J(A, e) {
      if (A.length > e + 5 && A[e + 1] === "-" && A[e + 2] === "-") {
        for (e += 3; e < A.length; e++) {
          if (A[e] === "-" && A[e + 1] === "-" && A[e + 2] === ">") {
            e += 2;
            break;
          }
        }
      } else if (
        A.length > e + 8 &&
        A[e + 1] === "D" &&
        A[e + 2] === "O" &&
        A[e + 3] === "C" &&
        A[e + 4] === "T" &&
        A[e + 5] === "Y" &&
        A[e + 6] === "P" &&
        A[e + 7] === "E"
      ) {
        var t = 1;
        for (e += 8; e < A.length; e++) {
          if (A[e] === "<") {
            t++;
          } else if (A[e] === ">" && --t == 0) {
            break;
          }
        }
      } else if (
        A.length > e + 9 &&
        A[e + 1] === "[" &&
        A[e + 2] === "C" &&
        A[e + 3] === "D" &&
        A[e + 4] === "A" &&
        A[e + 5] === "T" &&
        A[e + 6] === "A" &&
        A[e + 7] === "["
      ) {
        for (e += 8; e < A.length; e++) {
          if (A[e] === "]" && A[e + 1] === "]" && A[e + 2] === ">") {
            e += 2;
            break;
          }
        }
      }
      return e;
    }
    function z(A, e) {
      var t = "";
      var n = "";
      var i = false;
      for (; e < A.length; e++) {
        if (A[e] === '"' || A[e] === "'") {
          if (n === "") {
            n = A[e];
          } else if (n === A[e]) {
            n = "";
          }
        } else if (A[e] === ">" && n === "") {
          i = true;
          break;
        }
        t += A[e];
      }
      return (
        n === "" && {
          value: t,
          index: e,
          tagClosed: i,
        }
      );
    }
    var L = new RegExp(
      "(\\s*)([^\\s=]+)(\\s*=)?(\\s*(['\"])(([\\s\\S])*?)\\5)?",
      "g",
    );
    function O(A, e) {
      for (var t = r(A, L), n = {}, i = 0; i < t.length; i++) {
        if (t[i][1].length === 0) {
          return V(
            "InvalidAttr",
            "Attribute '" + t[i][2] + "' has no space in starting.",
            X(t[i]),
          );
        }
        if (t[i][3] !== undefined && t[i][4] === undefined) {
          return V(
            "InvalidAttr",
            "Attribute '" + t[i][2] + "' is without value.",
            X(t[i]),
          );
        }
        if (t[i][3] === undefined && !e.allowBooleanAttributes) {
          return V(
            "InvalidAttr",
            "boolean attribute '" + t[i][2] + "' is not allowed.",
            X(t[i]),
          );
        }
        var o = t[i][2];
        if (!W(o)) {
          return V(
            "InvalidAttr",
            "Attribute '" + o + "' is an invalid name.",
            X(t[i]),
          );
        }
        if (n.hasOwnProperty(o)) {
          return V(
            "InvalidAttr",
            "Attribute '" + o + "' is repeated.",
            X(t[i]),
          );
        }
        n[o] = 1;
      }
      return true;
    }
    function P(A, e) {
      if (A[++e] === ";") {
        return -1;
      }
      if (A[e] === "#") {
        return (function (A, e) {
          var t = /\d/;
          for (A[e] === "x" && (e++, (t = /[\da-fA-F]/)); e < A.length; e++) {
            if (A[e] === ";") {
              return e;
            }
            if (!A[e].match(t)) {
              break;
            }
          }
          return -1;
        })(A, ++e);
      }
      for (var t = 0; e < A.length; e++, t++) {
        if (!A[e].match(/\w/) || !(t < 20)) {
          if (A[e] === ";") {
            break;
          }
          return -1;
        }
      }
      return e;
    }
    function V(A, e, t) {
      return {
        err: {
          code: A,
          msg: e,
          line: t.line || t,
          col: t.col,
        },
      };
    }
    function W(A) {
      return s(A);
    }
    function K(A, e) {
      var t = A.substring(0, e).split(/\r?\n/);
      return {
        line: t.length,
        col: t[t.length - 1].length + 1,
      };
    }
    function X(A) {
      return A.startIndex + A[1].length;
    }
    var _ = (function () {
      function A(A) {
        this.externalEntities = {};
        this.options = (function (A) {
          return Object.assign({}, t, A);
        })(A);
      }
      var e = A.prototype;
      e.parse = function (A, e) {
        if (typeof A != "string" && A.toString) {
          A = A.toString();
        } else if (typeof A != "string") {
          throw new Error("XML data is accepted in String or Bytes[] form.");
        }
        if (e) {
          if (e === true) {
            e = {};
          }
          var t = (function (A, e) {
            e = Object.assign({}, v, e);
            var t = [];
            var n = false;
            var i = false;
            if (A[0] === "﻿") {
              A = A.substr(1);
            }
            for (var r = 0; r < A.length; r++) {
              if (A[r] === "<" && A[r + 1] === "?") {
                if ((r = j(A, (r += 2))).err) {
                  return r;
                }
              } else {
                if (A[r] !== "<") {
                  if (k(A[r])) {
                    continue;
                  }
                  return V(
                    "InvalidChar",
                    "char '" + A[r] + "' is not expected.",
                    K(A, r),
                  );
                }
                var o = r;
                if (A[++r] === "!") {
                  r = J(A, r);
                  continue;
                }
                var a = false;
                if (A[r] === "/") {
                  a = true;
                  r++;
                }
                var B = "";
                for (
                  ;
                  r < A.length &&
                  A[r] !== ">" &&
                  A[r] !== " " &&
                  A[r] !== "\t" &&
                  A[r] !== "\n" &&
                  A[r] !== "\r";
                  r++
                ) {
                  B += A[r];
                }
                if ((B = B.trim())[B.length - 1] === "/") {
                  B = B.substring(0, B.length - 1);
                  r--;
                }
                if (!s(B)) {
                  return V(
                    "InvalidTag",
                    B.trim().length === 0
                      ? "Invalid space after '<'."
                      : "Tag '" + B + "' is an invalid name.",
                    K(A, r),
                  );
                }
                var c = z(A, r);
                if (c === false) {
                  return V(
                    "InvalidAttr",
                    "Attributes for '" + B + "' have open quote.",
                    K(A, r),
                  );
                }
                var g = c.value;
                r = c.index;
                if (g[g.length - 1] === "/") {
                  var E = r - g.length;
                  var Q = O((g = g.substring(0, g.length - 1)), e);
                  if (Q !== true) {
                    return V(Q.err.code, Q.err.msg, K(A, E + Q.err.line));
                  }
                  n = true;
                } else if (a) {
                  if (!c.tagClosed) {
                    return V(
                      "InvalidTag",
                      "Closing tag '" + B + "' doesn't have proper closing.",
                      K(A, r),
                    );
                  }
                  if (g.trim().length > 0) {
                    return V(
                      "InvalidTag",
                      "Closing tag '" +
                        B +
                        "' can't have attributes or invalid starting.",
                      K(A, o),
                    );
                  }
                  if (t.length === 0) {
                    return V(
                      "InvalidTag",
                      "Closing tag '" + B + "' has not been opened.",
                      K(A, o),
                    );
                  }
                  var u = t.pop();
                  if (B !== u.tagName) {
                    var l = K(A, u.tagStartPos);
                    return V(
                      "InvalidTag",
                      "Expected closing tag '" +
                        u.tagName +
                        "' (opened in line " +
                        l.line +
                        ", col " +
                        l.col +
                        ") instead of closing tag '" +
                        B +
                        "'.",
                      K(A, o),
                    );
                  }
                  if (t.length == 0) {
                    i = true;
                  }
                } else {
                  var h = O(g, e);
                  if (h !== true) {
                    return V(
                      h.err.code,
                      h.err.msg,
                      K(A, r - g.length + h.err.line),
                    );
                  }
                  if (i === true) {
                    return V(
                      "InvalidXml",
                      "Multiple possible root nodes found.",
                      K(A, r),
                    );
                  }
                  if (e.unpairedTags.indexOf(B) === -1) {
                    t.push({
                      tagName: B,
                      tagStartPos: o,
                    });
                  }
                  n = true;
                }
                for (r++; r < A.length; r++) {
                  if (A[r] === "<") {
                    if (A[r + 1] === "!") {
                      r = J(A, ++r);
                      continue;
                    }
                    if (A[r + 1] !== "?") {
                      break;
                    }
                    if ((r = j(A, ++r)).err) {
                      return r;
                    }
                  } else if (A[r] === "&") {
                    var w = P(A, r);
                    if (w == -1) {
                      return V(
                        "InvalidChar",
                        "char '&' is not expected.",
                        K(A, r),
                      );
                    }
                    r = w;
                  } else if (i === true && !k(A[r])) {
                    return V("InvalidXml", "Extra text at the end", K(A, r));
                  }
                }
                if (A[r] === "<") {
                  r--;
                }
              }
            }
            if (n) {
              if (t.length == 1) {
                return V(
                  "InvalidTag",
                  "Unclosed tag '" + t[0].tagName + "'.",
                  K(A, t[0].tagStartPos),
                );
              } else {
                return (
                  !(t.length > 0) ||
                  V(
                    "InvalidXml",
                    "Invalid '" +
                      JSON.stringify(
                        t.map(function (A) {
                          return A.tagName;
                        }),
                        null,
                        4,
                      ).replace(/\r?\n/g, "") +
                      "' found.",
                    {
                      line: 1,
                      col: 1,
                    },
                  )
                );
              }
            } else {
              return V("InvalidXml", "Start tag expected.", 1);
            }
          })(A, e);
          if (t !== true) {
            throw Error(t.err.msg + ":" + t.err.line + ":" + t.err.col);
          }
        }
        var n = new C(this.options);
        n.addExternalEntities(this.externalEntities);
        var i = n.parseXml(A);
        if (this.options.preserveOrder || i === undefined) {
          return i;
        } else {
          return G(i, this.options);
        }
      };
      e.addEntity = function (A, e) {
        if (e.indexOf("&") !== -1) {
          throw new Error("Entity value can't have '&'");
        }
        if (A.indexOf("&") !== -1 || A.indexOf(";") !== -1) {
          throw new Error(
            "An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'",
          );
        }
        if (e === "&") {
          throw new Error("An entity with value '&' is not permitted");
        }
        this.externalEntities[A] = e;
      };
      A.getMetaDataSymbol = function () {
        return a.getMetaDataSymbol();
      };
      return A;
    })();
    return e;
  })();
module.exports = n();
