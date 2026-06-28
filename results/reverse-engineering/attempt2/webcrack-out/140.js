module.exports = function (A) {
  var e = r.codegen(
    ["r", "l", "e", "n"],
    A.name + "$decode",
  )("if(!(r instanceof Reader))")("r=Reader.create(r)")("if(n===undefined)n=0")(
    "if(n>Reader.recursionLimit)",
  )('throw Error("maximum nesting depth exceeded")')(
    "var c=l===undefined?r.len:r.pos+l,m=new this.ctor" +
      (A.fieldsArray.filter(function (A) {
        return A.map;
      }).length
        ? ",k,value"
        : ""),
  )("while(r.pos<c){")("var t=r.uint32()")("if(t===e)")("break")(
    "switch(t>>>3){",
  );
  for (var t = 0; t < A.fieldsArray.length; ++t) {
    var s = A._fieldsArray[t].resolve();
    var a = s.resolvedType instanceof n ? "int32" : s.type;
    var B = "m" + r.safeProp(s.name);
    e("case %i: {", s.id);
    if (s.map) {
      e("if(%s===util.emptyObject)", B)("%s={}", B)(
        "var c2 = r.uint32()+r.pos",
      );
      if (i.defaults[s.keyType] !== undefined) {
        e("k=%j", i.defaults[s.keyType]);
      } else {
        e("k=null");
      }
      if (i.defaults[a] !== undefined) {
        e("value=%j", i.defaults[a]);
      } else {
        e("value=null");
      }
      e("while(r.pos<c2){")("var tag2=r.uint32()")("switch(tag2>>>3){")(
        "case 1: k=r.%s(); break",
        s.keyType,
      )("case 2:");
      if (i.basic[a] === undefined) {
        e("value=types[%i].decode(r,r.uint32(),undefined,n+1)", t);
      } else {
        e("value=r.%s()", a);
      }
      e("break")("default:")("r.skipType(tag2&7,n)")("break")("}")("}");
      if (i.long[s.keyType] !== undefined) {
        e('%s[typeof k==="object"?util.longToHash(k):k]=value', B);
      } else {
        if (s.keyType === "string") {
          e('if(k==="__proto__")')("util.makeProp(%s,k)", B);
        }
        e("%s[k]=value", B);
      }
    } else if (s.repeated) {
      e("if(!(%s&&%s.length))", B, B)("%s=[]", B);
      if (i.packed[a] !== undefined) {
        e("if((t&7)===2){")("var c2=r.uint32()+r.pos")("while(r.pos<c2)")(
          "%s.push(r.%s())",
          B,
          a,
        )("}else");
      }
      if (i.basic[a] === undefined) {
        e(
          s.delimited
            ? "%s.push(types[%i].decode(r,undefined,((t&~7)|4),n+1))"
            : "%s.push(types[%i].decode(r,r.uint32(),undefined,n+1))",
          B,
          t,
        );
      } else {
        e("%s.push(r.%s())", B, a);
      }
    } else if (i.basic[a] === undefined) {
      e(
        s.delimited
          ? "%s=types[%i].decode(r,undefined,((t&~7)|4),n+1)"
          : "%s=types[%i].decode(r,r.uint32(),undefined,n+1)",
        B,
        t,
      );
    } else {
      e("%s=r.%s()", B, a);
    }
    e("break")("}");
  }
  e("default:")("r.skipType(t&7,n)")("break")("}")("}");
  t = 0;
  for (; t < A._fieldsArray.length; ++t) {
    var c = A._fieldsArray[t];
    if (c.required) {
      e("if(!Object.hasOwnProperty.call(m,%j))", c.name)(
        "throw util.ProtocolError(%j,{instance:m})",
        o(c),
      );
    }
  }
  return e("return m");
};
var n = require("./21.js");
var i = require("./37.js");
var r = require("./11.js");
function o(A) {
  return "missing required '" + A.name + "'";
}
