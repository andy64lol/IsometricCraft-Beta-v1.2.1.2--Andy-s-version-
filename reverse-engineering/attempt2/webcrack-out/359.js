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
  var g = r.getNodeAt(A, e);
  var E = r.getNodeAt(t, i);
  var Q = [];
  var u = [];
  var l = this.diagonalMovement;
  Q.push(g);
  g.opened = true;
  g.by = 0;
  u.push(E);
  E.opened = true;
  E.by = 1;
  while (Q.length && u.length) {
    (a = Q.shift()).closed = true;
    B = 0;
    c = (o = r.getNeighbors(a, l)).length;
    for (; B < c; ++B) {
      if (!(s = o[B]).closed) {
        if (s.opened) {
          if (s.by === 1) {
            return n.biBacktrace(a, s);
          }
        } else {
          Q.push(s);
          s.parent = a;
          s.opened = true;
          s.by = 0;
        }
      }
    }
    (a = u.shift()).closed = true;
    B = 0;
    c = (o = r.getNeighbors(a, l)).length;
    for (; B < c; ++B) {
      if (!(s = o[B]).closed) {
        if (s.opened) {
          if (s.by === 0) {
            return n.biBacktrace(s, a);
          }
        } else {
          u.push(s);
          s.parent = a;
          s.opened = true;
          s.by = 1;
        }
      }
    }
  }
  return [];
};
module.exports = r;
