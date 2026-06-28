var n = exports;
var i = require("./11.js");
var r = [
  "double",
  "float",
  "int32",
  "uint32",
  "sint32",
  "fixed32",
  "sfixed32",
  "int64",
  "uint64",
  "sint64",
  "fixed64",
  "sfixed64",
  "bool",
  "string",
  "bytes",
];
function o(A, e) {
  var t = 0;
  var n = Object.create(null);
  for (e |= 0; t < A.length;) {
    n[r[t + e]] = A[t++];
  }
  return n;
}
n.basic = o([1, 5, 0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0, 2, 2]);
n.defaults = o([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  false,
  "",
  i.emptyArray,
  null,
]);
n.long = o([0, 0, 0, 1, 1], 7);
n.mapKey = o([0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0, 2], 2);
n.packed = o([1, 5, 0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0]);
