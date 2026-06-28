var n;
var i;
i = require("./499.js");
n = (function () {
  function A(A) {
    var e;
    var t;
    var n;
    if (
      (e =
        typeof A.readUInt32BE == "function" && typeof A.slice == "function") ||
      A instanceof Uint8Array
    ) {
      if (e) {
        this.highStart = A.readUInt32BE(0);
        this.errorValue = A.readUInt32BE(4);
        t = A.readUInt32BE(8);
        A = A.slice(12);
      } else {
        n = new DataView(A.buffer);
        this.highStart = n.getUint32(0);
        this.errorValue = n.getUint32(4);
        t = n.getUint32(8);
        A = A.subarray(12);
      }
      A = i(A, new Uint8Array(t));
      A = i(A, new Uint8Array(t));
      this.data = new Uint32Array(A.buffer);
    } else {
      this.data = A.data;
      this.highStart = A.highStart;
      this.errorValue = A.errorValue;
    }
  }
  11;
  5;
  6;
  32;
  64;
  63;
  2;
  32;
  31;
  2048;
  32;
  2080;
  2080;
  32;
  2112;
  4;
  A.prototype.get = function (A) {
    var e;
    if (A < 0 || A > 1114111) {
      return this.errorValue;
    } else if (A < 55296 || (A > 56319 && A <= 65535)) {
      e = (this.data[A >> 5] << 2) + (A & 31);
      return this.data[e];
    } else if (A <= 65535) {
      e = (this.data[2048 + ((A - 55296) >> 5)] << 2) + (A & 31);
      return this.data[e];
    } else if (A < this.highStart) {
      e = this.data[2080 + (A >> 11)];
      e = ((e = this.data[e + ((A >> 5) & 63)]) << 2) + (A & 31);
      return this.data[e];
    } else {
      return this.data[this.data.length - 4];
    }
  };
  return A;
})();
module.exports = n;
