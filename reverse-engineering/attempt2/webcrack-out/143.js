var n = exports;
var i = require("./90.js");
var r = require("./20.js");
n[".google.protobuf.Any"] = {
  fromObject: function (A, e) {
    if (A && A["@type"]) {
      var t = A["@type"].substring(A["@type"].lastIndexOf("/") + 1);
      var n = this.lookup(t);
      if (n) {
        var i = A["@type"].charAt(0) === "." ? A["@type"].slice(1) : A["@type"];
        if (i.indexOf("/") === -1) {
          i = "/" + i;
        }
        return this.create({
          type_url: i,
          value: n
            .encode(n.fromObject(A, e === undefined ? 1 : e + 1))
            .finish(),
        });
      }
    }
    return this.fromObject(A, e);
  },
  toObject: function (A, e, t = 0) {
    if (t > r.recursionLimit) {
      throw Error("max depth exceeded");
    }
    var n = "";
    var o = "";
    if (e && e.json && A.type_url && A.value) {
      o = A.type_url.substring(A.type_url.lastIndexOf("/") + 1);
      n = A.type_url.substring(0, A.type_url.lastIndexOf("/") + 1);
      var s = this.lookup(o);
      if (s) {
        A = s.decode(A.value, undefined, undefined, t + 1);
      }
    }
    if (!(A instanceof this.ctor) && A instanceof i) {
      var a = A.$type.toObject(A, e, t + 1);
      if (n === "") {
        n = "type.googleapis.com/";
      }
      o =
        n +
        (A.$type.fullName[0] === "."
          ? A.$type.fullName.slice(1)
          : A.$type.fullName);
      a["@type"] = o;
      return a;
    }
    return this.toObject(A, e, t);
  },
};
