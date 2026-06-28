var n = require("./52.js");
var i = require("./29.js");
var r = require("./44.js");
var o = require("./13.js");
function s(A) {
  A = A || {};
  this.allowDiagonal = A.allowDiagonal;
  this.dontCrossCorners = A.dontCrossCorners;
  this.diagonalMovement = A.diagonalMovement;
  this.heuristic = A.heuristic || r.manhattan;
  this.weight = A.weight || 1;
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
  function l(A, e) {
    return A.f - e.f;
  }
  var h = new n(l);
  var w = new n(l);
  var C = o.getNodeAt(A, e);
  var I = o.getNodeAt(t, r);
  var M = this.heuristic;
  var d = this.diagonalMovement;
  var p = this.weight;
  var m = Math.abs;
  var f = Math.SQRT2;
  C.g = 0;
  C.f = 0;
  h.push(C);
  C.opened = 1;
  I.g = 0;
  I.f = 0;
  w.push(I);
  I.opened = 2;
  while (!h.empty() && !w.empty()) {
    (s = h.pop()).closed = true;
    c = 0;
    g = (a = o.getNeighbors(s, d)).length;
    for (; c < g; ++c) {
      if (!(B = a[c]).closed) {
        if (B.opened === 2) {
          return i.biBacktrace(s, B);
        }
        E = B.x;
        Q = B.y;
        u = s.g + (E - s.x == 0 || Q - s.y == 0 ? 1 : f);
        if (!B.opened || u < B.g) {
          B.g = u;
          B.h = B.h || p * M(m(E - t), m(Q - r));
          B.f = B.g + B.h;
          B.parent = s;
          if (B.opened) {
            h.updateItem(B);
          } else {
            h.push(B);
            B.opened = 1;
          }
        }
      }
    }
    (s = w.pop()).closed = true;
    c = 0;
    g = (a = o.getNeighbors(s, d)).length;
    for (; c < g; ++c) {
      if (!(B = a[c]).closed) {
        if (B.opened === 1) {
          return i.biBacktrace(B, s);
        }
        E = B.x;
        Q = B.y;
        u = s.g + (E - s.x == 0 || Q - s.y == 0 ? 1 : f);
        if (!B.opened || u < B.g) {
          B.g = u;
          B.h = B.h || p * M(m(E - A), m(Q - e));
          B.f = B.g + B.h;
          B.parent = s;
          if (B.opened) {
            w.updateItem(B);
          } else {
            w.push(B);
            B.opened = 2;
          }
        }
      }
    }
  }
  return [];
};
module.exports = s;
