module.exports = i;
var n = require("./20.js");
function i(A) {
  if (A) {
    for (var e = Object.keys(A), t = 0; t < e.length; ++t) {
      var n = e[t];
      if (n !== "__proto__") {
        this[n] = A[n];
      }
    }
  }
}
i.create = function (A) {
  return this.$type.create(A);
};
i.encode = function (A, e) {
  return this.$type.encode(A, e);
};
i.encodeDelimited = function (A, e) {
  return this.$type.encodeDelimited(A, e);
};
i.decode = function (A) {
  return this.$type.decode(A);
};
i.decodeDelimited = function (A) {
  return this.$type.decodeDelimited(A);
};
i.verify = function (A) {
  return this.$type.verify(A);
};
i.fromObject = function (A) {
  return this.$type.fromObject(A);
};
i.toObject = function (A, e) {
  return this.$type.toObject(A, e);
};
i.prototype.toJSON = function () {
  return this.$type.toObject(this, n.toJSONOptions);
};
