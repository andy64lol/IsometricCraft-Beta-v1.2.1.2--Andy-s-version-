module.exports = function (A) {
  var e = i.codegen(
    ["m", "n"],
    A.name + "$verify",
  )('if(typeof m!=="object"||m===null)')(
    "return%j",
    "object expected",
  )("if(n===undefined)n=0")("if(n>util.recursionLimit)")(
    "return%j",
    "maximum nesting depth exceeded",
  );
  var t = A.oneofsArray;
  var n = {};
  if (t.length) {
    e("var p={}");
  }
  for (var a = 0; a < A.fieldsArray.length; ++a) {
    var B = A._fieldsArray[a].resolve();
    var c = "m" + i.safeProp(B.name);
    if (B.optional) {
      e("if(%s!=null&&Object.hasOwnProperty.call(m,%j)){", c, B.name);
    }
    if (B.map) {
      e("if(!util.isObject(%s))", c)("return%j", r(B, "object"))(
        "var k=Object.keys(%s)",
        c,
      )("for(var i=0;i<k.length;++i){");
      s(e, B, "k[i]");
      o(e, B, a, c + "[k[i]]")("}");
    } else if (B.repeated) {
      e("if(!Array.isArray(%s))", c)("return%j", r(B, "array"))(
        "for(var i=0;i<%s.length;++i){",
        c,
      );
      o(e, B, a, c + "[i]")("}");
    } else {
      if (B.partOf) {
        var g = i.safeProp(B.partOf.name);
        if (n[B.partOf.name] === 1) {
          e("if(p%s===1)", g)("return%j", B.partOf.name + ": multiple values");
        }
        n[B.partOf.name] = 1;
        e("p%s=1", g);
      }
      o(e, B, a, c);
    }
    if (B.optional) {
      e("}");
    }
  }
  return e("return null");
};
var n = require("./21.js");
var i = require("./11.js");
function r(A, e) {
  return (
    A.name +
    ": " +
    e +
    (A.repeated && e !== "array"
      ? "[]"
      : A.map && e !== "object"
        ? "{k:" + A.keyType + "}"
        : "") +
    " expected"
  );
}
function o(A, e, t, i) {
  if (e.resolvedType) {
    if (e.resolvedType instanceof n) {
      A("switch(%s){", i)("default:")("return%j", r(e, "enum value"));
      for (
        var o = Object.keys(e.resolvedType.values), s = 0;
        s < o.length;
        ++s
      ) {
        A("case %i:", e.resolvedType.values[o[s]]);
      }
      A("break")("}");
    } else {
      A("{")("var e=types[%i].verify(%s,n+1);", t, i)("if(e)")(
        "return%j+e",
        e.name + ".",
      )("}");
    }
  } else {
    switch (e.type) {
      case "int32":
      case "uint32":
      case "sint32":
      case "fixed32":
      case "sfixed32":
        A("if(!util.isInteger(%s))", i)("return%j", r(e, "integer"));
        break;
      case "int64":
      case "uint64":
      case "sint64":
      case "fixed64":
      case "sfixed64":
        A(
          "if(!util.isInteger(%s)&&!(%s&&util.isInteger(%s.low)&&util.isInteger(%s.high)))",
          i,
          i,
          i,
          i,
        )("return%j", r(e, "integer|Long"));
        break;
      case "float":
      case "double":
        A('if(typeof %s!=="number")', i)("return%j", r(e, "number"));
        break;
      case "bool":
        A('if(typeof %s!=="boolean")', i)("return%j", r(e, "boolean"));
        break;
      case "string":
        A("if(!util.isString(%s))", i)("return%j", r(e, "string"));
        break;
      case "bytes":
        A(
          'if(!(%s&&typeof %s.length==="number"||util.isString(%s)))',
          i,
          i,
          i,
        )("return%j", r(e, "buffer"));
    }
  }
  return A;
}
function s(A, e, t) {
  switch (e.keyType) {
    case "int32":
    case "uint32":
    case "sint32":
    case "fixed32":
    case "sfixed32":
      A("if(!util.key32Re.test(%s))", t)("return%j", r(e, "integer key"));
      break;
    case "int64":
    case "uint64":
    case "sint64":
    case "fixed64":
    case "sfixed64":
      A("if(!util.key64Re.test(%s))", t)("return%j", r(e, "integer|Long key"));
      break;
    case "bool":
      A("if(!util.key2Re.test(%s))", t)("return%j", r(e, "boolean key"));
  }
  return A;
}
