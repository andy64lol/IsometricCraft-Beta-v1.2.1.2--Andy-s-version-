/**
 * @file dompurify-sanitizer.js
 * @tier utils
 * @origin webpack module 77.js (webcrack-extracted)
 *
 * DOMPurify 2.5.9. HTML sanitizer that prevents XSS when cloud variable values are inserted into the DOM.
 */

/*! @license DOMPurify 2.5.9 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/2.5.9/LICENSE */
module.exports = (function () {
  "use strict";

  function A(e) {
    return (A =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (A) {
            return typeof A;
          }
        : function (A) {
            if (
              A &&
              typeof Symbol == "function" &&
              A.constructor === Symbol &&
              A !== Symbol.prototype
            ) {
              return "symbol";
            } else {
              return typeof A;
            }
          })(e);
  }
  function e(A, t) {
    return (e =
      Object.setPrototypeOf ||
      function (A, e) {
        A.__proto__ = e;
        return A;
      })(A, t);
  }
  function t() {
    if (typeof Reflect == "undefined" || !Reflect.construct) {
      return false;
    }
    if (Reflect.construct.sham) {
      return false;
    }
    if (typeof Proxy == "function") {
      return true;
    }
    try {
      Boolean.prototype.valueOf.call(
        Reflect.construct(Boolean, [], function () {}),
      );
      return true;
    } catch (A) {
      return false;
    }
  }
  function n(A, i, r) {
    return (n = t()
      ? Reflect.construct
      : function (A, t, n) {
          var i = [null];
          i.push.apply(i, t);
          var r = new (Function.bind.apply(A, i))();
          if (n) {
            e(r, n.prototype);
          }
          return r;
        }).apply(null, arguments);
  }
  function i(A) {
    return (
      (function (A) {
        if (Array.isArray(A)) {
          return r(A);
        }
      })(A) ||
      (function (A) {
        if (
          (typeof Symbol != "undefined" && A[Symbol.iterator] != null) ||
          A["@@iterator"] != null
        ) {
          return Array.from(A);
        }
      })(A) ||
      (function (A, e) {
        if (A) {
          if (typeof A == "string") {
            return r(A, e);
          }
          var t = Object.prototype.toString.call(A).slice(8, -1);
          if (t === "Object" && A.constructor) {
            t = A.constructor.name;
          }
          if (t === "Map" || t === "Set") {
            return Array.from(A);
          } else if (
            t === "Arguments" ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
          ) {
            return r(A, e);
          } else {
            return undefined;
          }
        }
      })(A) ||
      (function () {
        throw new TypeError(
          "Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
        );
      })()
    );
  }
  function r(A, e) {
    if (e == null || e > A.length) {
      e = A.length;
    }
    for (var t = 0, n = new Array(e); t < e; t++) {
      n[t] = A[t];
    }
    return n;
  }
  var o = Object.hasOwnProperty;
  var s = Object.setPrototypeOf;
  var a = Object.isFrozen;
  var B = Object.getPrototypeOf;
  var c = Object.getOwnPropertyDescriptor;
  var g = Object.freeze;
  var E = Object.seal;
  var Q = Object.create;
  var u = typeof Reflect != "undefined" && Reflect;
  var l = u.apply;
  var h = u.construct;
  l ||= function (A, e, t) {
    return A.apply(e, t);
  };
  g ||= function (A) {
    return A;
  };
  E ||= function (A) {
    return A;
  };
  h ||= function (A, e) {
    return n(A, i(e));
  };
  var w;
  var C = y(Array.prototype.forEach);
  var I = y(Array.prototype.pop);
  var M = y(Array.prototype.push);
  var d = y(String.prototype.toLowerCase);
  var p = y(String.prototype.toString);
  var m = y(String.prototype.match);
  var f = y(String.prototype.replace);
  var F = y(String.prototype.indexOf);
  var D = y(String.prototype.trim);
  var Y = y(RegExp.prototype.test);
  w = TypeError;
  function N() {
    for (var A = arguments.length, e = new Array(A), t = 0; t < A; t++) {
      e[t] = arguments[t];
    }
    return h(w, e);
  }
  function y(A) {
    return function (e) {
      for (
        var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), i = 1;
        i < t;
        i++
      ) {
        n[i - 1] = arguments[i];
      }
      return l(A, e, n);
    };
  }
  function U(A, e, t) {
    t = t ?? d;
    if (s) {
      s(A, null);
    }
    for (var i = e.length; i--;) {
      var r = e[i];
      if (typeof r == "string") {
        var o = t(r);
        if (o !== r) {
          if (!a(e)) {
            e[i] = o;
          }
          r = o;
        }
      }
      A[r] = true;
    }
    return A;
  }
  function T(A) {
    var e;
    var t = Q(null);
    for (e in A) {
      if (l(o, A, [e]) === true) {
        t[e] = A[e];
      }
    }
    return t;
  }
  function x(A, e) {
    while (A !== null) {
      var t = c(A, e);
      if (t) {
        if (t.get) {
          return y(t.get);
        }
        if (typeof t.value == "function") {
          return y(t.value);
        }
      }
      A = B(A);
    }
    return function (A) {
      console.warn("fallback value for", A);
      return null;
    };
  }
  var R = g([
    "a",
    "abbr",
    "acronym",
    "address",
    "area",
    "article",
    "aside",
    "audio",
    "b",
    "bdi",
    "bdo",
    "big",
    "blink",
    "blockquote",
    "body",
    "br",
    "button",
    "canvas",
    "caption",
    "center",
    "cite",
    "code",
    "col",
    "colgroup",
    "content",
    "data",
    "datalist",
    "dd",
    "decorator",
    "del",
    "details",
    "dfn",
    "dialog",
    "dir",
    "div",
    "dl",
    "dt",
    "element",
    "em",
    "fieldset",
    "figcaption",
    "figure",
    "font",
    "footer",
    "form",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "head",
    "header",
    "hgroup",
    "hr",
    "html",
    "i",
    "img",
    "input",
    "ins",
    "kbd",
    "label",
    "legend",
    "li",
    "main",
    "map",
    "mark",
    "marquee",
    "menu",
    "menuitem",
    "meter",
    "nav",
    "nobr",
    "ol",
    "optgroup",
    "option",
    "output",
    "p",
    "picture",
    "pre",
    "progress",
    "q",
    "rp",
    "rt",
    "ruby",
    "s",
    "samp",
    "section",
    "select",
    "shadow",
    "small",
    "source",
    "spacer",
    "span",
    "strike",
    "strong",
    "style",
    "sub",
    "summary",
    "sup",
    "table",
    "tbody",
    "td",
    "template",
    "textarea",
    "tfoot",
    "th",
    "thead",
    "time",
    "tr",
    "track",
    "tt",
    "u",
    "ul",
    "var",
    "video",
    "wbr",
  ]);
  var G = g([
    "svg",
    "a",
    "altglyph",
    "altglyphdef",
    "altglyphitem",
    "animatecolor",
    "animatemotion",
    "animatetransform",
    "circle",
    "clippath",
    "defs",
    "desc",
    "ellipse",
    "filter",
    "font",
    "g",
    "glyph",
    "glyphref",
    "hkern",
    "image",
    "line",
    "lineargradient",
    "marker",
    "mask",
    "metadata",
    "mpath",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "radialgradient",
    "rect",
    "stop",
    "style",
    "switch",
    "symbol",
    "text",
    "textpath",
    "title",
    "tref",
    "tspan",
    "view",
    "vkern",
  ]);
  var b = g([
    "feBlend",
    "feColorMatrix",
    "feComponentTransfer",
    "feComposite",
    "feConvolveMatrix",
    "feDiffuseLighting",
    "feDisplacementMap",
    "feDistantLight",
    "feFlood",
    "feFuncA",
    "feFuncB",
    "feFuncG",
    "feFuncR",
    "feGaussianBlur",
    "feImage",
    "feMerge",
    "feMergeNode",
    "feMorphology",
    "feOffset",
    "fePointLight",
    "feSpecularLighting",
    "feSpotLight",
    "feTile",
    "feTurbulence",
  ]);
  var S = g([
    "animate",
    "color-profile",
    "cursor",
    "discard",
    "fedropshadow",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "foreignobject",
    "hatch",
    "hatchpath",
    "mesh",
    "meshgradient",
    "meshpatch",
    "meshrow",
    "missing-glyph",
    "script",
    "set",
    "solidcolor",
    "unknown",
    "use",
  ]);
  var H = g([
    "math",
    "menclose",
    "merror",
    "mfenced",
    "mfrac",
    "mglyph",
    "mi",
    "mlabeledtr",
    "mmultiscripts",
    "mn",
    "mo",
    "mover",
    "mpadded",
    "mphantom",
    "mroot",
    "mrow",
    "ms",
    "mspace",
    "msqrt",
    "mstyle",
    "msub",
    "msup",
    "msubsup",
    "mtable",
    "mtd",
    "mtext",
    "mtr",
    "munder",
    "munderover",
  ]);
  var v = g([
    "maction",
    "maligngroup",
    "malignmark",
    "mlongdiv",
    "mscarries",
    "mscarry",
    "msgroup",
    "mstack",
    "msline",
    "msrow",
    "semantics",
    "annotation",
    "annotation-xml",
    "mprescripts",
    "none",
  ]);
  var k = g(["#text"]);
  var j = g([
    "accept",
    "action",
    "align",
    "alt",
    "autocapitalize",
    "autocomplete",
    "autopictureinpicture",
    "autoplay",
    "background",
    "bgcolor",
    "border",
    "capture",
    "cellpadding",
    "cellspacing",
    "checked",
    "cite",
    "class",
    "clear",
    "color",
    "cols",
    "colspan",
    "controls",
    "controlslist",
    "coords",
    "crossorigin",
    "datetime",
    "decoding",
    "default",
    "dir",
    "disabled",
    "disablepictureinpicture",
    "disableremoteplayback",
    "download",
    "draggable",
    "enctype",
    "enterkeyhint",
    "face",
    "for",
    "headers",
    "height",
    "hidden",
    "high",
    "href",
    "hreflang",
    "id",
    "inputmode",
    "integrity",
    "ismap",
    "kind",
    "label",
    "lang",
    "list",
    "loading",
    "loop",
    "low",
    "max",
    "maxlength",
    "media",
    "method",
    "min",
    "minlength",
    "multiple",
    "muted",
    "name",
    "nonce",
    "noshade",
    "novalidate",
    "nowrap",
    "open",
    "optimum",
    "pattern",
    "placeholder",
    "playsinline",
    "poster",
    "preload",
    "pubdate",
    "radiogroup",
    "readonly",
    "rel",
    "required",
    "rev",
    "reversed",
    "role",
    "rows",
    "rowspan",
    "spellcheck",
    "scope",
    "selected",
    "shape",
    "size",
    "sizes",
    "span",
    "srclang",
    "start",
    "src",
    "srcset",
    "step",
    "style",
    "summary",
    "tabindex",
    "title",
    "translate",
    "type",
    "usemap",
    "valign",
    "value",
    "width",
    "xmlns",
    "slot",
  ]);
  var J = g([
    "accent-height",
    "accumulate",
    "additive",
    "alignment-baseline",
    "ascent",
    "attributename",
    "attributetype",
    "azimuth",
    "basefrequency",
    "baseline-shift",
    "begin",
    "bias",
    "by",
    "class",
    "clip",
    "clippathunits",
    "clip-path",
    "clip-rule",
    "color",
    "color-interpolation",
    "color-interpolation-filters",
    "color-profile",
    "color-rendering",
    "cx",
    "cy",
    "d",
    "dx",
    "dy",
    "diffuseconstant",
    "direction",
    "display",
    "divisor",
    "dur",
    "edgemode",
    "elevation",
    "end",
    "fill",
    "fill-opacity",
    "fill-rule",
    "filter",
    "filterunits",
    "flood-color",
    "flood-opacity",
    "font-family",
    "font-size",
    "font-size-adjust",
    "font-stretch",
    "font-style",
    "font-variant",
    "font-weight",
    "fx",
    "fy",
    "g1",
    "g2",
    "glyph-name",
    "glyphref",
    "gradientunits",
    "gradienttransform",
    "height",
    "href",
    "id",
    "image-rendering",
    "in",
    "in2",
    "k",
    "k1",
    "k2",
    "k3",
    "k4",
    "kerning",
    "keypoints",
    "keysplines",
    "keytimes",
    "lang",
    "lengthadjust",
    "letter-spacing",
    "kernelmatrix",
    "kernelunitlength",
    "lighting-color",
    "local",
    "marker-end",
    "marker-mid",
    "marker-start",
    "markerheight",
    "markerunits",
    "markerwidth",
    "maskcontentunits",
    "maskunits",
    "max",
    "mask",
    "media",
    "method",
    "mode",
    "min",
    "name",
    "numoctaves",
    "offset",
    "operator",
    "opacity",
    "order",
    "orient",
    "orientation",
    "origin",
    "overflow",
    "paint-order",
    "path",
    "pathlength",
    "patterncontentunits",
    "patterntransform",
    "patternunits",
    "points",
    "preservealpha",
    "preserveaspectratio",
    "primitiveunits",
    "r",
    "rx",
    "ry",
    "radius",
    "refx",
    "refy",
    "repeatcount",
    "repeatdur",
    "restart",
    "result",
    "rotate",
    "scale",
    "seed",
    "shape-rendering",
    "specularconstant",
    "specularexponent",
    "spreadmethod",
    "startoffset",
    "stddeviation",
    "stitchtiles",
    "stop-color",
    "stop-opacity",
    "stroke-dasharray",
    "stroke-dashoffset",
    "stroke-linecap",
    "stroke-linejoin",
    "stroke-miterlimit",
    "stroke-opacity",
    "stroke",
    "stroke-width",
    "style",
    "surfacescale",
    "systemlanguage",
    "tabindex",
    "targetx",
    "targety",
    "transform",
    "transform-origin",
    "text-anchor",
    "text-decoration",
    "text-rendering",
    "textlength",
    "type",
    "u1",
    "u2",
    "unicode",
    "values",
    "viewbox",
    "visibility",
    "version",
    "vert-adv-y",
    "vert-origin-x",
    "vert-origin-y",
    "width",
    "word-spacing",
    "wrap",
    "writing-mode",
    "xchannelselector",
    "ychannelselector",
    "x",
    "x1",
    "x2",
    "xmlns",
    "y",
    "y1",
    "y2",
    "z",
    "zoomandpan",
  ]);
  var z = g([
    "accent",
    "accentunder",
    "align",
    "bevelled",
    "close",
    "columnsalign",
    "columnlines",
    "columnspan",
    "denomalign",
    "depth",
    "dir",
    "display",
    "displaystyle",
    "encoding",
    "fence",
    "frame",
    "height",
    "href",
    "id",
    "largeop",
    "length",
    "linethickness",
    "lspace",
    "lquote",
    "mathbackground",
    "mathcolor",
    "mathsize",
    "mathvariant",
    "maxsize",
    "minsize",
    "movablelimits",
    "notation",
    "numalign",
    "open",
    "rowalign",
    "rowlines",
    "rowspacing",
    "rowspan",
    "rspace",
    "rquote",
    "scriptlevel",
    "scriptminsize",
    "scriptsizemultiplier",
    "selection",
    "separator",
    "separators",
    "stretchy",
    "subscriptshift",
    "supscriptshift",
    "symmetric",
    "voffset",
    "width",
    "xmlns",
  ]);
  var L = g([
    "xlink:href",
    "xml:id",
    "xlink:title",
    "xml:space",
    "xmlns:xlink",
  ]);
  var O = E(/\{\{[\w\W]*|[\w\W]*\}\}/gm);
  var P = E(/<%[\w\W]*|[\w\W]*%>/gm);
  var V = E(/\${[\w\W]*}/gm);
  var W = E(/^data-[\-\w.\u00B7-\uFFFF]+$/);
  var K = E(/^aria-[\-\w]+$/);
  var X = E(
    /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|cid|xmpp):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i,
  );
  var _ = E(/^(?:\w+script|data):/i);
  var Z = E(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g);
  var q = E(/^html$/i);
  var $ = E(/^[a-z][.\w]*(-[.\w]+)+$/i);
  function AA() {
    if (typeof window == "undefined") {
      return null;
    } else {
      return window;
    }
  }
  function eA(e, t) {
    if (A(e) !== "object" || typeof e.createPolicy != "function") {
      return null;
    }
    var n = null;
    if (
      t.currentScript &&
      t.currentScript.hasAttribute("data-tt-policy-suffix")
    ) {
      n = t.currentScript.getAttribute("data-tt-policy-suffix");
    }
    var i = "dompurify" + (n ? "#" + n : "");
    try {
      return e.createPolicy(i, {
        createHTML: function (A) {
          return A;
        },
        createScriptURL: function (A) {
          return A;
        },
      });
    } catch (A) {
      console.warn("TrustedTypes policy " + i + " could not be created.");
      return null;
    }
  }
  return (function e(t = AA()) {
    function n(A) {
      return e(A);
    }
    n.version = "2.5.9";
    n.removed = [];
    if (!t || !t.document || t.document.nodeType !== 9) {
      n.isSupported = false;
      return n;
    }
    var r = t.document;
    var o = t.document;
    var s = t.DocumentFragment;
    var a = t.HTMLTemplateElement;
    var B = t.Node;
    var c = t.Element;
    var E = t.NodeFilter;
    var Q = t.NamedNodeMap;
    var u = Q === undefined ? t.NamedNodeMap || t.MozNamedAttrMap : Q;
    var l = t.HTMLFormElement;
    var h = t.DOMParser;
    var w = t.trustedTypes;
    var y = c.prototype;
    var tA = x(y, "cloneNode");
    var nA = x(y, "nextSibling");
    var iA = x(y, "childNodes");
    var rA = x(y, "parentNode");
    if (typeof a == "function") {
      var oA = o.createElement("template");
      if (oA.content && oA.content.ownerDocument) {
        o = oA.content.ownerDocument;
      }
    }
    var sA = eA(w, r);
    var aA = sA ? sA.createHTML("") : "";
    var BA = o;
    var cA = BA.implementation;
    var gA = BA.createNodeIterator;
    var EA = BA.createDocumentFragment;
    var QA = BA.getElementsByTagName;
    var uA = r.importNode;
    var lA = {};
    try {
      lA = T(o).documentMode ? o.documentMode : {};
    } catch (A) {}
    var hA = {};
    n.isSupported =
      typeof rA == "function" &&
      cA &&
      cA.createHTMLDocument !== undefined &&
      lA !== 9;
    var wA;
    var CA;
    var IA = O;
    var MA = P;
    var dA = V;
    var pA = W;
    var mA = K;
    var fA = _;
    var FA = Z;
    var DA = $;
    var YA = X;
    var NA = null;
    var yA = U({}, [].concat(i(R), i(G), i(b), i(H), i(k)));
    var UA = null;
    var TA = U({}, [].concat(i(j), i(J), i(z), i(L)));
    var xA = Object.seal(
      Object.create(null, {
        tagNameCheck: {
          writable: true,
          configurable: false,
          enumerable: true,
          value: null,
        },
        attributeNameCheck: {
          writable: true,
          configurable: false,
          enumerable: true,
          value: null,
        },
        allowCustomizedBuiltInElements: {
          writable: true,
          configurable: false,
          enumerable: true,
          value: false,
        },
      }),
    );
    var RA = null;
    var GA = null;
    var bA = true;
    var SA = true;
    var HA = false;
    var vA = true;
    var kA = false;
    var jA = true;
    var JA = false;
    var zA = false;
    var LA = false;
    var OA = false;
    var PA = false;
    var VA = false;
    var WA = true;
    var KA = false;
    var XA = "user-content-";
    var _A = true;
    var ZA = false;
    var qA = {};
    var $A = null;
    var Ae = U({}, [
      "annotation-xml",
      "audio",
      "colgroup",
      "desc",
      "foreignobject",
      "head",
      "iframe",
      "math",
      "mi",
      "mn",
      "mo",
      "ms",
      "mtext",
      "noembed",
      "noframes",
      "noscript",
      "plaintext",
      "script",
      "style",
      "svg",
      "template",
      "thead",
      "title",
      "video",
      "xmp",
    ]);
    var ee = null;
    var te = U({}, ["audio", "video", "img", "source", "image", "track"]);
    var ne = null;
    var ie = U({}, [
      "alt",
      "class",
      "for",
      "id",
      "label",
      "name",
      "pattern",
      "placeholder",
      "role",
      "summary",
      "title",
      "value",
      "style",
      "xmlns",
    ]);
    var re = "http://www.w3.org/1998/Math/MathML";
    var oe = "http://www.w3.org/2000/svg";
    var se = "http://www.w3.org/1999/xhtml";
    var ae = se;
    var Be = false;
    var ce = null;
    var ge = U({}, [re, oe, se], p);
    var Ee = ["application/xhtml+xml", "text/html"];
    var Qe = "text/html";
    var ue = null;
    var le = o.createElement("form");
    function he(A) {
      return A instanceof RegExp || A instanceof Function;
    }
    function we(e) {
      if (!ue || ue !== e) {
        if (!e || A(e) !== "object") {
          e = {};
        }
        e = T(e);
        wA = wA =
          Ee.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? Qe : e.PARSER_MEDIA_TYPE;
        CA = wA === "application/xhtml+xml" ? p : d;
        NA = "ALLOWED_TAGS" in e ? U({}, e.ALLOWED_TAGS, CA) : yA;
        UA = "ALLOWED_ATTR" in e ? U({}, e.ALLOWED_ATTR, CA) : TA;
        ce = "ALLOWED_NAMESPACES" in e ? U({}, e.ALLOWED_NAMESPACES, p) : ge;
        ne = "ADD_URI_SAFE_ATTR" in e ? U(T(ie), e.ADD_URI_SAFE_ATTR, CA) : ie;
        ee = "ADD_DATA_URI_TAGS" in e ? U(T(te), e.ADD_DATA_URI_TAGS, CA) : te;
        $A = "FORBID_CONTENTS" in e ? U({}, e.FORBID_CONTENTS, CA) : Ae;
        RA = "FORBID_TAGS" in e ? U({}, e.FORBID_TAGS, CA) : {};
        GA = "FORBID_ATTR" in e ? U({}, e.FORBID_ATTR, CA) : {};
        qA = "USE_PROFILES" in e && e.USE_PROFILES;
        bA = e.ALLOW_ARIA_ATTR !== false;
        SA = e.ALLOW_DATA_ATTR !== false;
        HA = e.ALLOW_UNKNOWN_PROTOCOLS || false;
        vA = e.ALLOW_SELF_CLOSE_IN_ATTR !== false;
        kA = e.SAFE_FOR_TEMPLATES || false;
        jA = e.SAFE_FOR_XML !== false;
        JA = e.WHOLE_DOCUMENT || false;
        OA = e.RETURN_DOM || false;
        PA = e.RETURN_DOM_FRAGMENT || false;
        VA = e.RETURN_TRUSTED_TYPE || false;
        LA = e.FORCE_BODY || false;
        WA = e.SANITIZE_DOM !== false;
        KA = e.SANITIZE_NAMED_PROPS || false;
        _A = e.KEEP_CONTENT !== false;
        ZA = e.IN_PLACE || false;
        YA = e.ALLOWED_URI_REGEXP || YA;
        ae = e.NAMESPACE || se;
        xA = e.CUSTOM_ELEMENT_HANDLING || {};
        if (
          e.CUSTOM_ELEMENT_HANDLING &&
          he(e.CUSTOM_ELEMENT_HANDLING.tagNameCheck)
        ) {
          xA.tagNameCheck = e.CUSTOM_ELEMENT_HANDLING.tagNameCheck;
        }
        if (
          e.CUSTOM_ELEMENT_HANDLING &&
          he(e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck)
        ) {
          xA.attributeNameCheck = e.CUSTOM_ELEMENT_HANDLING.attributeNameCheck;
        }
        if (
          e.CUSTOM_ELEMENT_HANDLING &&
          typeof e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements ==
            "boolean"
        ) {
          xA.allowCustomizedBuiltInElements =
            e.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements;
        }
        if (kA) {
          SA = false;
        }
        if (PA) {
          OA = true;
        }
        if (qA) {
          NA = U({}, i(k));
          UA = [];
          if (qA.html === true) {
            U(NA, R);
            U(UA, j);
          }
          if (qA.svg === true) {
            U(NA, G);
            U(UA, J);
            U(UA, L);
          }
          if (qA.svgFilters === true) {
            U(NA, b);
            U(UA, J);
            U(UA, L);
          }
          if (qA.mathMl === true) {
            U(NA, H);
            U(UA, z);
            U(UA, L);
          }
        }
        if (e.ADD_TAGS) {
          if (NA === yA) {
            NA = T(NA);
          }
          U(NA, e.ADD_TAGS, CA);
        }
        if (e.ADD_ATTR) {
          if (UA === TA) {
            UA = T(UA);
          }
          U(UA, e.ADD_ATTR, CA);
        }
        if (e.ADD_URI_SAFE_ATTR) {
          U(ne, e.ADD_URI_SAFE_ATTR, CA);
        }
        if (e.FORBID_CONTENTS) {
          if ($A === Ae) {
            $A = T($A);
          }
          U($A, e.FORBID_CONTENTS, CA);
        }
        if (_A) {
          NA["#text"] = true;
        }
        if (JA) {
          U(NA, ["html", "head", "body"]);
        }
        if (NA.table) {
          U(NA, ["tbody"]);
          delete RA.tbody;
        }
        if (g) {
          g(e);
        }
        ue = e;
      }
    }
    var Ce = U({}, ["mi", "mo", "mn", "ms", "mtext"]);
    var Ie = U({}, ["annotation-xml"]);
    var Me = U({}, ["title", "style", "font", "a", "script"]);
    var de = U({}, G);
    U(de, b);
    U(de, S);
    var pe = U({}, H);
    U(pe, v);
    function me(A) {
      var e = rA(A);
      if (!e || !e.tagName) {
        e = {
          namespaceURI: ae,
          tagName: "template",
        };
      }
      var t = d(A.tagName);
      var n = d(e.tagName);
      return (
        !!ce[A.namespaceURI] &&
        (A.namespaceURI === oe
          ? e.namespaceURI === se
            ? t === "svg"
            : e.namespaceURI === re
              ? t === "svg" && (n === "annotation-xml" || Ce[n])
              : Boolean(de[t])
          : A.namespaceURI === re
            ? e.namespaceURI === se
              ? t === "math"
              : e.namespaceURI === oe
                ? t === "math" && Ie[n]
                : Boolean(pe[t])
            : A.namespaceURI === se
              ? (e.namespaceURI !== oe || !!Ie[n]) &&
                (e.namespaceURI !== re || !!Ce[n]) &&
                !pe[t] &&
                (Me[t] || !de[t])
              : wA === "application/xhtml+xml" && !!ce[A.namespaceURI])
      );
    }
    function fe(A) {
      M(n.removed, {
        element: A,
      });
      try {
        A.parentNode.removeChild(A);
      } catch (e) {
        try {
          A.outerHTML = aA;
        } catch (e) {
          A.remove();
        }
      }
    }
    function Fe(A, e) {
      try {
        M(n.removed, {
          attribute: e.getAttributeNode(A),
          from: e,
        });
      } catch (A) {
        M(n.removed, {
          attribute: null,
          from: e,
        });
      }
      e.removeAttribute(A);
      if (A === "is" && !UA[A]) {
        if (OA || PA) {
          try {
            fe(e);
          } catch (A) {}
        } else {
          try {
            e.setAttribute(A, "");
          } catch (A) {}
        }
      }
    }
    function De(A) {
      var e;
      var t;
      if (LA) {
        A = "<remove></remove>" + A;
      } else {
        var n = m(A, /^[\r\n\t ]+/);
        t = n && n[0];
      }
      if (wA === "application/xhtml+xml" && ae === se) {
        A =
          '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' +
          A +
          "</body></html>";
      }
      var i = sA ? sA.createHTML(A) : A;
      if (ae === se) {
        try {
          e = new h().parseFromString(i, wA);
        } catch (A) {}
      }
      if (!e || !e.documentElement) {
        e = cA.createDocument(ae, "template", null);
        try {
          e.documentElement.innerHTML = Be ? aA : i;
        } catch (A) {}
      }
      var r = e.body || e.documentElement;
      if (A && t) {
        r.insertBefore(o.createTextNode(t), r.childNodes[0] || null);
      }
      if (ae === se) {
        return QA.call(e, JA ? "html" : "body")[0];
      } else if (JA) {
        return e.documentElement;
      } else {
        return r;
      }
    }
    function Ye(A) {
      return gA.call(
        A.ownerDocument || A,
        A,
        E.SHOW_ELEMENT |
          E.SHOW_COMMENT |
          E.SHOW_TEXT |
          E.SHOW_PROCESSING_INSTRUCTION |
          E.SHOW_CDATA_SECTION,
        null,
        false,
      );
    }
    function Ne(A) {
      return (
        A instanceof l &&
        (typeof A.nodeName != "string" ||
          typeof A.textContent != "string" ||
          typeof A.removeChild != "function" ||
          !(A.attributes instanceof u) ||
          typeof A.removeAttribute != "function" ||
          typeof A.setAttribute != "function" ||
          typeof A.namespaceURI != "string" ||
          typeof A.insertBefore != "function" ||
          typeof A.hasChildNodes != "function")
      );
    }
    function ye(e) {
      if (A(B) === "object") {
        return e instanceof B;
      } else {
        return (
          e &&
          A(e) === "object" &&
          typeof e.nodeType == "number" &&
          typeof e.nodeName == "string"
        );
      }
    }
    function Ue(A, e, t) {
      if (hA[A]) {
        C(hA[A], function (A) {
          A.call(n, e, t, ue);
        });
      }
    }
    function Te(A) {
      var e;
      Ue("beforeSanitizeElements", A, null);
      if (Ne(A)) {
        fe(A);
        return true;
      }
      if (Y(/[\u0080-\uFFFF]/, A.nodeName)) {
        fe(A);
        return true;
      }
      var t = CA(A.nodeName);
      Ue("uponSanitizeElement", A, {
        tagName: t,
        allowedTags: NA,
      });
      if (
        A.hasChildNodes() &&
        !ye(A.firstElementChild) &&
        (!ye(A.content) || !ye(A.content.firstElementChild)) &&
        Y(/<[/\w]/g, A.innerHTML) &&
        Y(/<[/\w]/g, A.textContent)
      ) {
        fe(A);
        return true;
      }
      if (t === "select" && Y(/<template/i, A.innerHTML)) {
        fe(A);
        return true;
      }
      if (A.nodeType === 7) {
        fe(A);
        return true;
      }
      if (jA && A.nodeType === 8 && Y(/<[/\w]/g, A.data)) {
        fe(A);
        return true;
      }
      if (!NA[t] || RA[t]) {
        if (!RA[t] && Re(t)) {
          if (xA.tagNameCheck instanceof RegExp && Y(xA.tagNameCheck, t)) {
            return false;
          }
          if (xA.tagNameCheck instanceof Function && xA.tagNameCheck(t)) {
            return false;
          }
        }
        if (_A && !$A[t]) {
          var i = rA(A) || A.parentNode;
          var r = iA(A) || A.childNodes;
          if (r && i) {
            for (var o = r.length - 1; o >= 0; --o) {
              var s = tA(r[o], true);
              s.__removalCount = (A.__removalCount || 0) + 1;
              i.insertBefore(s, nA(A));
            }
          }
        }
        fe(A);
        return true;
      }
      if (A instanceof c && !me(A)) {
        fe(A);
        return true;
      } else if (
        (t !== "noscript" && t !== "noembed" && t !== "noframes") ||
        !Y(/<\/no(script|embed|frames)/i, A.innerHTML)
      ) {
        if (kA && A.nodeType === 3) {
          e = A.textContent;
          e = f(e, IA, " ");
          e = f(e, MA, " ");
          e = f(e, dA, " ");
          if (A.textContent !== e) {
            M(n.removed, {
              element: A.cloneNode(),
            });
            A.textContent = e;
          }
        }
        Ue("afterSanitizeElements", A, null);
        return false;
      } else {
        fe(A);
        return true;
      }
    }
    function xe(A, e, t) {
      if (WA && (e === "id" || e === "name") && (t in o || t in le)) {
        return false;
      }
      if (SA && !GA[e] && Y(pA, e));
      else if (bA && Y(mA, e));
      else if (!UA[e] || GA[e]) {
        if (
          (!Re(A) ||
            ((!(xA.tagNameCheck instanceof RegExp) || !Y(xA.tagNameCheck, A)) &&
              (!(xA.tagNameCheck instanceof Function) ||
                !xA.tagNameCheck(A))) ||
            ((!(xA.attributeNameCheck instanceof RegExp) ||
              !Y(xA.attributeNameCheck, e)) &&
              (!(xA.attributeNameCheck instanceof Function) ||
                !xA.attributeNameCheck(e)))) &&
          (e !== "is" ||
            !xA.allowCustomizedBuiltInElements ||
            ((!(xA.tagNameCheck instanceof RegExp) || !Y(xA.tagNameCheck, t)) &&
              (!(xA.tagNameCheck instanceof Function) || !xA.tagNameCheck(t))))
        ) {
          return false;
        }
      } else if (ne[e]);
      else if (Y(YA, f(t, FA, "")));
      else if (
        (e !== "src" && e !== "xlink:href" && e !== "href") ||
        A === "script" ||
        F(t, "data:") !== 0 ||
        !ee[A]
      ) {
        if (HA && !Y(fA, f(t, FA, "")));
        else if (t) {
          return false;
        }
      }
      return true;
    }
    function Re(A) {
      return A !== "annotation-xml" && m(A, DA);
    }
    function Ge(e) {
      var t;
      var i;
      var r;
      var o;
      Ue("beforeSanitizeAttributes", e, null);
      var s = e.attributes;
      if (s && !Ne(e)) {
        var a = {
          attrName: "",
          attrValue: "",
          keepAttr: true,
          allowedAttributes: UA,
        };
        for (o = s.length; o--;) {
          var B = (t = s[o]);
          var c = B.name;
          var g = B.namespaceURI;
          i = c === "value" ? t.value : D(t.value);
          r = CA(c);
          a.attrName = r;
          a.attrValue = i;
          a.keepAttr = true;
          a.forceKeepAttr = undefined;
          Ue("uponSanitizeAttribute", e, a);
          i = a.attrValue;
          if (!a.forceKeepAttr && (Fe(c, e), a.keepAttr)) {
            if (vA || !Y(/\/>/i, i)) {
              if (kA) {
                i = f(i, IA, " ");
                i = f(i, MA, " ");
                i = f(i, dA, " ");
              }
              var E = CA(e.nodeName);
              if (xe(E, r, i)) {
                if (!!KA && (r === "id" || r === "name")) {
                  Fe(c, e);
                  i = XA + i;
                }
                if (
                  jA &&
                  Y(
                    /((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i,
                    i,
                  )
                ) {
                  Fe(c, e);
                } else {
                  if (
                    sA &&
                    A(w) === "object" &&
                    typeof w.getAttributeType == "function"
                  ) {
                    if (g);
                    else {
                      switch (w.getAttributeType(E, r)) {
                        case "TrustedHTML":
                          i = sA.createHTML(i);
                          break;
                        case "TrustedScriptURL":
                          i = sA.createScriptURL(i);
                      }
                    }
                  }
                  try {
                    if (g) {
                      e.setAttributeNS(g, c, i);
                    } else {
                      e.setAttribute(c, i);
                    }
                    if (Ne(e)) {
                      fe(e);
                    } else {
                      I(n.removed);
                    }
                  } catch (A) {}
                }
              }
            } else {
              Fe(c, e);
            }
          }
        }
        Ue("afterSanitizeAttributes", e, null);
      }
    }
    var be = function A(e) {
      var t;
      var n = Ye(e);
      for (Ue("beforeSanitizeShadowDOM", e, null); (t = n.nextNode());) {
        Ue("uponSanitizeShadowNode", t, null);
        Te(t);
        Ge(t);
        if (t.content instanceof s) {
          A(t.content);
        }
      }
      Ue("afterSanitizeShadowDOM", e, null);
    };
    n.sanitize = function (e) {
      var i;
      var o;
      var a;
      var c;
      var g;
      var E =
        arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      if ((Be = !e)) {
        e = "<!-->";
      }
      if (typeof e != "string" && !ye(e)) {
        if (typeof e.toString != "function") {
          throw N("toString is not a function");
        }
        if (typeof (e = e.toString()) != "string") {
          throw N("dirty is not a string, aborting");
        }
      }
      if (!n.isSupported) {
        if (
          A(t.toStaticHTML) === "object" ||
          typeof t.toStaticHTML == "function"
        ) {
          if (typeof e == "string") {
            return t.toStaticHTML(e);
          }
          if (ye(e)) {
            return t.toStaticHTML(e.outerHTML);
          }
        }
        return e;
      }
      if (!zA) {
        we(E);
      }
      n.removed = [];
      if (typeof e == "string") {
        ZA = false;
      }
      if (ZA) {
        if (e.nodeName) {
          var Q = CA(e.nodeName);
          if (!NA[Q] || RA[Q]) {
            throw N("root node is forbidden and cannot be sanitized in-place");
          }
        }
      } else if (e instanceof B) {
        if (
          ((o = (i = De("<!---->")).ownerDocument.importNode(e, true))
            .nodeType === 1 &&
            o.nodeName === "BODY") ||
          o.nodeName === "HTML"
        ) {
          i = o;
        } else {
          i.appendChild(o);
        }
      } else {
        if (!OA && !kA && !JA && e.indexOf("<") === -1) {
          if (sA && VA) {
            return sA.createHTML(e);
          } else {
            return e;
          }
        }
        if (!(i = De(e))) {
          if (OA) {
            return null;
          } else if (VA) {
            return aA;
          } else {
            return "";
          }
        }
      }
      if (i && LA) {
        fe(i.firstChild);
      }
      for (var u = Ye(ZA ? e : i); (a = u.nextNode());) {
        if (a.nodeType !== 3 || a !== c) {
          Te(a);
          Ge(a);
          if (a.content instanceof s) {
            be(a.content);
          }
          c = a;
        }
      }
      c = null;
      if (ZA) {
        return e;
      }
      if (OA) {
        if (PA) {
          for (g = EA.call(i.ownerDocument); i.firstChild;) {
            g.appendChild(i.firstChild);
          }
        } else {
          g = i;
        }
        if (UA.shadowroot || UA.shadowrootmod) {
          g = uA.call(r, g, true);
        }
        return g;
      }
      var l = JA ? i.outerHTML : i.innerHTML;
      if (
        JA &&
        NA["!doctype"] &&
        i.ownerDocument &&
        i.ownerDocument.doctype &&
        i.ownerDocument.doctype.name &&
        Y(q, i.ownerDocument.doctype.name)
      ) {
        l = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + l;
      }
      if (kA) {
        l = f(l, IA, " ");
        l = f(l, MA, " ");
        l = f(l, dA, " ");
      }
      if (sA && VA) {
        return sA.createHTML(l);
      } else {
        return l;
      }
    };
    n.setConfig = function (A) {
      we(A);
      zA = true;
    };
    n.clearConfig = function () {
      ue = null;
      zA = false;
    };
    n.isValidAttribute = function (A, e, t) {
      if (!ue) {
        we({});
      }
      var n = CA(A);
      var i = CA(e);
      return xe(n, i, t);
    };
    n.addHook = function (A, e) {
      if (typeof e == "function") {
        hA[A] = hA[A] || [];
        M(hA[A], e);
      }
    };
    n.removeHook = function (A) {
      if (hA[A]) {
        return I(hA[A]);
      }
    };
    n.removeHooks = function (A) {
      hA[A] &&= [];
    };
    n.removeAllHooks = function () {
      hA = {};
    };
    return n;
  })();
})();
