module.exports = function (A) {
  var e;
  var t = r.codegen(["m", "w", "q"], A.name + "$encode")("if(!w)")(
    "w=Writer.create()",
  )("if(q===undefined)q=0")("if(q>util.recursionLimit)")(
    'throw Error("max depth exceeded")',
  );
  for (
    var s = A.fieldsArray.slice().sort(r.compareFieldsById), a = 0;
    a < s.length;
    ++a
  ) {
    var B = s[a].resolve();
    var c = A._fieldsArray.indexOf(B);
    var g = B.resolvedType instanceof n ? "int32" : B.type;
    var E = i.basic[g];
    e = "m" + r.safeProp(B.name);
    if (B.map) {
      t(
        "if(%s!=null&&Object.hasOwnProperty.call(m,%j)){",
        e,
        B.name,
      )("for(var ks=Object.keys(%s),i=0;i<ks.length;++i){", e)(
        "w.uint32(%i).fork().uint32(%i).%s(ks[i])",
        ((B.id << 3) | 2) >>> 0,
        i.mapKey[B.keyType] | 8,
        B.keyType,
      );
      if (E === undefined) {
        t(
          "types[%i].encode(%s[ks[i]],w.uint32(18).fork(),q+1).ldelim().ldelim()",
          c,
          e,
        );
      } else {
        t(".uint32(%i).%s(%s[ks[i]]).ldelim()", E | 16, g, e);
      }
      t("}")("}");
    } else if (B.repeated) {
      t("if(%s!=null&&%s.length){", e, e);
      if (B.packed && i.packed[g] !== undefined) {
        t("w.uint32(%i).fork()", ((B.id << 3) | 2) >>> 0)(
          "for(var i=0;i<%s.length;++i)",
          e,
        )(
          "w.%s(%s[i])",
          g,
          e,
        )("w.ldelim()");
      } else {
        t("for(var i=0;i<%s.length;++i)", e);
        if (E === undefined) {
          o(t, B, c, e + "[i]");
        } else {
          t("w.uint32(%i).%s(%s[i])", ((B.id << 3) | E) >>> 0, g, e);
        }
      }
      t("}");
    } else {
      if (B.optional) {
        t("if(%s!=null&&Object.hasOwnProperty.call(m,%j))", e, B.name);
      }
      if (E === undefined) {
        o(t, B, c, e);
      } else {
        t("w.uint32(%i).%s(%s)", ((B.id << 3) | E) >>> 0, g, e);
      }
    }
  }
  return t("return w");
};
var n = require("./21.js");
var i = require("./37.js");
var r = require("./11.js");
function o(A, e, t, n) {
  if (e.delimited) {
    return A(
      "types[%i].encode(%s,w.uint32(%i),q+1).uint32(%i)",
      t,
      n,
      ((e.id << 3) | 3) >>> 0,
      ((e.id << 3) | 4) >>> 0,
    );
  } else {
    return A(
      "types[%i].encode(%s,w.uint32(%i).fork(),q+1).ldelim()",
      t,
      n,
      ((e.id << 3) | 2) >>> 0,
    );
  }
}
