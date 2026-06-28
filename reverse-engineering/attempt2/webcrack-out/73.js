var n = require("./52.js");
var i = require("./29.js");
var r = require("./44.js");
var o = require("./13.js");
function s(A) {
  A = A || {};
  this.allowDiagonal = A.allowDiagonal;
  this.dontCrossCorners = A.dontCrossCorners;
  this.heuristic = A.heuristic || r.manhattan;
  this.weight = A.weight || 1;
  this.diagonalMovement = A.diagonalMovement;
  if (!this.diagonalMovement) {
    if (this.allowDiagonal) {
      if (this.dontCrossCorners) {
        this.diagonalMovement = o.OnlyWhenNoObstacles;
      } else {
        this.diagonalMovement = o.IfAtMostOneObstacle;
      }
    } else {
      this.diagonalMovement = o.Never;
    }
  }
  if (this.diagonalMovement === o.Never) {
    this.heuristic = A.heuristic || r.manhattan;
  } else {
    this.heuristic = A.heuristic || r.octile;
  }
}
s.prototype.findPath = function (A, e, t, r, o) {
  var s;
  var a;
  var B;
  var c;
  var g;
  var E;
  var Q;
  var u;
  var l = new n(function (A, e) {
    return A.f - e.f;
  });
  var h = o.getNodeAt(A, e);
  var w = o.getNodeAt(t, r);
  var C = this.heuristic;
  var I = this.diagonalMovement;
  var M = this.weight;
  var d = Math.abs;
  var p = Math.SQRT2;
  h.g = 0;
  h.f = 0;
  l.push(h);
  h.opened = true;
  while (!l.empty()) {
    (s = l.pop()).closed = true;
    if (s === w) {
      return i.backtrace(w);
    }
    c = 0;
    g = (a = o.getNeighbors(s, I)).length;
    for (; c < g; ++c) {
      if (!(B = a[c]).closed) {
        E = B.x;
        Q = B.y;
        u = s.g + (E - s.x == 0 || Q - s.y == 0 ? 1 : p);
        if (!B.opened || u < B.g) {
          B.g = u;
          B.h = B.h || M * C(d(E - t), d(Q - r));
          B.f = B.g + B.h;
          B.parent = s;
          if (B.opened) {
            l.updateItem(B);
          } else {
            l.push(B);
            B.opened = true;
          }
        }
      }
    }
  }
  return [];
};
module.exports = s;
