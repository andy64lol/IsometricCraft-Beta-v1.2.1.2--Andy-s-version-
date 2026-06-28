var n = exports;
var i = require("./21.js");
var r = require("./11.js");
function o(A, e, t, n) {
  var r = false;
  if (e.resolvedType) {
    if (e.resolvedType instanceof i) {
      A("switch(d%s){", n);
      var o = e.resolvedType.values;
      for (var s = Object.keys(o), a = 0; a < s.length; ++a) {
        if (o[s[a]] === e.typeDefault && !r) {
          A("default:")('if(typeof(d%s)==="number"){m%s=d%s;break}', n, n, n);
          if (!e.repeated) {
            A("break");
          }
          r = true;
        }
        A("case%j:", s[a])("case %i:", o[s[a]])("m%s=%j", n, o[s[a]])("break");
      }
      A("}");
    } else {
      A("if(!util.isObject(d%s))", n)(
        "throw TypeError(%j)",
        e.fullName + ": object expected",
      )("m%s=types[%i].fromObject(d%s,n+1)", n, t, n);
    }
  } else {
    var B = false;
    switch (e.type) {
      case "double":
      case "float":
        A("m%s=Number(d%s)", n, n);
        break;
      case "uint32":
      case "fixed32":
        A("m%s=d%s>>>0", n, n);
        break;
      case "int32":
      case "sint32":
      case "sfixed32":
        A("m%s=d%s|0", n, n);
        break;
      case "uint64":
      case "fixed64":
        B = true;
      case "int64":
      case "sint64":
      case "sfixed64":
        A("if(util.Long)")("m%s=util.Long.fromValue(d%s,%j)", n, n, B)(
          'else if(typeof d%s==="string")',
          n,
        )(
          "m%s=parseInt(d%s,10)",
          n,
          n,
        )('else if(typeof d%s==="number")', n)(
          "m%s=d%s",
          n,
          n,
        )('else if(typeof d%s==="object")', n)(
          "m%s=new util.LongBits(d%s.low>>>0,d%s.high>>>0).toNumber(%s)",
          n,
          n,
          n,
          B ? "true" : "",
        );
        break;
      case "bytes":
        A('if(typeof d%s==="string")', n)(
          "util.base64.decode(d%s,m%s=util.newBuffer(util.base64.length(d%s)),0)",
          n,
          n,
          n,
        )("else if(d%s.length >= 0)", n)("m%s=d%s", n, n);
        break;
      case "string":
        A("m%s=String(d%s)", n, n);
        break;
      case "bool":
        A("m%s=Boolean(d%s)", n, n);
    }
  }
  return A;
}
function s(A, e, t, n) {
  if (e.resolvedType) {
    if (e.resolvedType instanceof i) {
      A(
        "d%s=o.enums===String?(types[%i].values[m%s]===undefined?m%s:types[%i].values[m%s]):m%s",
        n,
        t,
        n,
        n,
        t,
        n,
        n,
      );
    } else {
      A("d%s=types[%i].toObject(m%s,o,q+1)", n, t, n);
    }
  } else {
    var r = false;
    switch (e.type) {
      case "double":
      case "float":
        A("d%s=o.json&&!isFinite(m%s)?String(m%s):m%s", n, n, n, n);
        break;
      case "uint64":
      case "fixed64":
        r = true;
      case "int64":
      case "sint64":
      case "sfixed64":
        A('if(typeof BigInt!=="undefined"&&o.longs===BigInt)')(
          'd%s=typeof m%s==="number"?BigInt(m%s):util.Long.fromBits(m%s.low>>>0,m%s.high>>>0,%j).toBigInt()',
          n,
          n,
          n,
          n,
          n,
          r,
        )('else if(typeof m%s==="number")', n)(
          "d%s=o.longs===String?String(m%s):m%s",
          n,
          n,
          n,
        )("else")(
          "d%s=o.longs===String?util.Long.prototype.toString.call(m%s):o.longs===Number?new util.LongBits(m%s.low>>>0,m%s.high>>>0).toNumber(%s):m%s",
          n,
          n,
          n,
          n,
          r ? "true" : "",
          n,
        );
        break;
      case "bytes":
        A(
          "d%s=o.bytes===String?util.base64.encode(m%s,0,m%s.length):o.bytes===Array?Array.prototype.slice.call(m%s):m%s",
          n,
          n,
          n,
          n,
          n,
        );
        break;
      default:
        A("d%s=m%s", n, n);
    }
  }
  return A;
}
n.fromObject = function (A) {
  var e = A.fieldsArray;
  var t = r.codegen(
    ["d", "n"],
    A.name + "$fromObject",
  )("if(d instanceof this.ctor)")("return d");
  if (!e.length) {
    return t("return new this.ctor");
  }
  t("if(!util.isObject(d))")(
    "throw TypeError(%j)",
    A.fullName + ": object expected",
  )("if(n===undefined)n=0")("if(n>util.recursionLimit)")(
    'throw Error("maximum nesting depth exceeded")',
  );
  t("var m=new this.ctor");
  for (var n = 0; n < e.length; ++n) {
    var s = e[n].resolve();
    var a = r.safeProp(s.name);
    if (s.map) {
      t("if(d%s){", a)("if(!util.isObject(d%s))", a)(
        "throw TypeError(%j)",
        s.fullName + ": object expected",
      )("m%s={}", a)("for(var ks=Object.keys(d%s),i=0;i<ks.length;++i){", a);
      t('if(ks[i]==="__proto__")')("util.makeProp(m%s,ks[i])", a);
      o(t, s, n, a + "[ks[i]]")("}")("}");
    } else if (s.repeated) {
      t("if(d%s){", a)("if(!Array.isArray(d%s))", a)(
        "throw TypeError(%j)",
        s.fullName + ": array expected",
      )("m%s=[]", a)("for(var i=0;i<d%s.length;++i){", a);
      o(t, s, n, a + "[i]")("}")("}");
    } else {
      if (!(s.resolvedType instanceof i)) {
        t("if(d%s!=null){", a);
      }
      o(t, s, n, a);
      if (!(s.resolvedType instanceof i)) {
        t("}");
      }
    }
  }
  return t("return m");
};
n.toObject = function (A) {
  var e = A.fieldsArray.slice().sort(r.compareFieldsById);
  if (!e.length) {
    return r.codegen()("return {}");
  }
  var t = r.codegen(["m", "o", "q"], A.name + "$toObject")("if(!o)")("o={}")(
    "if(q===undefined)q=0",
  )("if(q>util.recursionLimit)")('throw Error("max depth exceeded")')(
    "var d={}",
  );
  var n = [];
  var o = [];
  var a = [];
  for (var B = 0; B < e.length; ++B) {
    if (!e[B].partOf) {
      (e[B].resolve().repeated ? n : e[B].map ? o : a).push(e[B]);
    }
  }
  if (n.length) {
    t("if(o.arrays||o.defaults){");
    B = 0;
    for (; B < n.length; ++B) {
      t("d%s=[]", r.safeProp(n[B].name));
    }
    t("}");
  }
  if (o.length) {
    t("if(o.objects||o.defaults){");
    B = 0;
    for (; B < o.length; ++B) {
      t("d%s={}", r.safeProp(o[B].name));
    }
    t("}");
  }
  if (a.length) {
    t("if(o.defaults){");
    B = 0;
    for (; B < a.length; ++B) {
      var c = a[B];
      var g = r.safeProp(c.name);
      if (c.resolvedType instanceof i) {
        t(
          "d%s=o.enums===String?%j:%j",
          g,
          c.resolvedType.valuesById[c.typeDefault],
          c.typeDefault,
        );
      } else if (c.long) {
        t("if(util.Long){")(
          "var n=new util.Long(%i,%i,%j)",
          c.typeDefault.low,
          c.typeDefault.high,
          c.typeDefault.unsigned,
        )(
          'd%s=o.longs===String?n.toString():o.longs===Number?n.toNumber():typeof BigInt!=="undefined"&&o.longs===BigInt?n.toBigInt():n',
          g,
        )("}else")(
          'd%s=o.longs===String?%j:typeof BigInt!=="undefined"&&o.longs===BigInt?BigInt(%j):%i',
          g,
          c.typeDefault.toString(),
          c.typeDefault.toString(),
          c.typeDefault.toNumber(),
        );
      } else if (c.bytes) {
        var E = Array.prototype.slice.call(c.typeDefault);
        t(
          "if(o.bytes===String)d%s=%j",
          g,
          String.fromCharCode.apply(String, c.typeDefault),
        )("else{")("d%s=%j", g, E)(
          "if(o.bytes!==Array)d%s=util.newBuffer(d%s)",
          g,
          g,
        )("}");
      } else {
        t("d%s=%j", g, c.typeDefault);
      }
    }
    t("}");
  }
  var Q = false;
  for (B = 0; B < e.length; ++B) {
    c = e[B];
    var u = A._fieldsArray.indexOf(c);
    g = r.safeProp(c.name);
    if (c.map) {
      if (!Q) {
        Q = true;
        t("var ks2");
      }
      t("if(m%s&&(ks2=Object.keys(m%s)).length){", g, g)("d%s={}", g)(
        "for(var j=0;j<ks2.length;++j){",
      );
      t('if(ks2[j]==="__proto__")')("util.makeProp(d%s,ks2[j])", g);
      s(t, c, u, g + "[ks2[j]]")("}");
    } else if (c.repeated) {
      t("if(m%s&&m%s.length){", g, g)("d%s=[]", g)(
        "for(var j=0;j<m%s.length;++j){",
        g,
      );
      s(t, c, u, g + "[j]")("}");
    } else {
      t("if(m%s!=null&&Object.hasOwnProperty.call(m,%j)){", g, c.name);
      s(t, c, u, g);
      if (c.partOf) {
        t("if(o.oneofs)")("d%s=%j", r.safeProp(c.partOf.name), c.name);
      }
    }
    t("}");
  }
  return t("return d");
};
