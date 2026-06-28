var n = require("./29.js");
var i = require("./13.js");
function r(A) {
  A = A || {};
  this.allowDiagonal = A.allowDiagonal;
  this.dontCrossCorners = A.dontCrossCorners;
  this.diagonalMovement = A.diagonalMovement;
  if (!this.diagonalMovement) {
    if (this.allowDiagonal) {
      if (this.dontCrossCorners) {
        this.diagonalMovement = i.OnlyWhenNoObstacles;
      } else {
        this.diagonalMovement = i.IfAtMostOneObstacle;
      }
    } else {
      this.diagonalMovement = i.Never;
    }
  }
}
r.prototype.findPath = function (A, e, t, i, r) {
  var o;
  var s;
  var a;
  var B;
  var c;
  var g = [];
  var E = this.diagonalMovement;
  var Q = r.getNodeAt(A, e);
  var u = r.getNodeAt(t, i);
  g.push(Q);
  Q.opened = true;
  while (g.length) {
    (a = g.shift()).closed = true;
    if (a === u) {
      return n.backtrace(u);
    }
    B = 0;
    c = (o = r.getNeighbors(a, E)).length;
    for (; B < c; ++B) {
      if (!(s = o[B]).closed && !s.opened) {
        g.push(s);
        s.opened = true;
        s.parent = a;
      }
    }
  }
  return [];
};
module.exports = r;
