module.exports = r;
var n = require("./85.js");
(r.prototype = Object.create(n.prototype)).constructor = r;
var i = require("./20.js");
function r(A) {
  n.call(this, A);
}
r._configure = function () {
  if (i.Buffer) {
    r.prototype._slice = i.Buffer.prototype.slice;
  }
};
r.prototype.string = function () {
  var A = this.uint32();
  if (this.buf.utf8Slice) {
    return this.buf.utf8Slice(
      this.pos,
      (this.pos = Math.min(this.pos + A, this.len)),
    );
  } else {
    return this.buf.toString(
      "utf-8",
      this.pos,
      (this.pos = Math.min(this.pos + A, this.len)),
    );
  }
};
r._configure();
