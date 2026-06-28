const n = ["url"];
const i = ["url", "withCredentials"];
function r(A, e) {
  if (A == null) {
    return {};
  }
  var t;
  var n;
  var i = (function (A, e) {
    if (A == null) {
      return {};
    }
    var t = {};
    for (var n in A) {
      if ({}.hasOwnProperty.call(A, n)) {
        if (e.indexOf(n) !== -1) {
          continue;
        }
        t[n] = A[n];
      }
    }
    return t;
  })(A, e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(A);
    for (n = 0; n < r.length; n++) {
      t = r[n];
      if (e.indexOf(t) === -1 && {}.propertyIsEnumerable.call(A, t)) {
        i[t] = A[t];
      }
    }
  }
  return i;
}
const o = require("./135.js");
const s = require("./518.js");
module.exports = class {
  get isGetSupported() {
    return typeof fetch != "undefined";
  }
  get(A) {
    let e = A.url;
    let t = r(A, n);
    return o(
      e,
      Object.assign(
        {
          method: "GET",
        },
        t,
      ),
    ).then((A) => {
      if (A) {
        let e = s.protobufToJson(new Uint8Array(A));
        return new TextEncoder().encode(JSON.stringify(e));
      }
      return A;
    });
  }
  get isSendSupported() {
    return false;
  }
  send(A) {
    A.url;
    A.withCredentials;
    r(A, i);
    throw new Error("we dont send in the editor!");
  }
};
