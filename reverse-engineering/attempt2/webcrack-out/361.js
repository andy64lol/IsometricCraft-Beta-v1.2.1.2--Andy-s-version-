require("./29.js");
var n = require("./44.js");
var i = require("./72.js");
var r = require("./13.js");
function o(A) {
  A = A || {};
  this.allowDiagonal = A.allowDiagonal;
  this.dontCrossCorners = A.dontCrossCorners;
  this.diagonalMovement = A.diagonalMovement;
  this.heuristic = A.heuristic || n.manhattan;
  this.weight = A.weight || 1;
  this.trackRecursion = A.trackRecursion || false;
  this.timeLimit = A.timeLimit || Infinity;
  if (!this.diagonalMovement) {
    if (this.allowDiagonal) {
      if (this.dontCrossCorners) {
        this.diagonalMovement = r.OnlyWhenNoObstacles;
      } else {
        this.diagonalMovement = r.IfAtMostOneObstacle;
      }
    } else {
      this.diagonalMovement = r.Never;
    }
  }
  if (this.diagonalMovement === r.Never) {
    this.heuristic = A.heuristic || n.manhattan;
  } else {
    this.heuristic = A.heuristic || n.octile;
  }
}
o.prototype.findPath = function (A, e, t, n, r) {
  var o;
  var s;
  var a;
  var B = new Date().getTime();
  var c = function (A, e) {
    return this.heuristic(Math.abs(e.x - A.x), Math.abs(e.y - A.y));
  }.bind(this);
  var g = function (A, e, t, n, o) {
    if (
      this.timeLimit > 0 &&
      new Date().getTime() - B > this.timeLimit * 1000
    ) {
      return Infinity;
    }
    var s;
    var a;
    var E;
    var u;
    var l = e + c(A, Q) * this.weight;
    if (l > t) {
      return l;
    }
    if (A == Q) {
      n[o] = [A.x, A.y];
      return A;
    }
    var h;
    var w;
    var C = r.getNeighbors(A, this.diagonalMovement);
    E = 0;
    s = Infinity;
    for (; (u = C[E]); ++E) {
      if (this.trackRecursion) {
        u.retainCount = u.retainCount + 1 || 1;
        if (u.tested !== true) {
          u.tested = true;
        }
      }
      if (
        (a = g(
          u,
          e + ((w = u), (h = A).x === w.x || h.y === w.y ? 1 : Math.SQRT2),
          t,
          n,
          o + 1,
        )) instanceof i
      ) {
        n[o] = [A.x, A.y];
        return a;
      }
      if (this.trackRecursion && --u.retainCount == 0) {
        u.tested = false;
      }
      if (a < s) {
        s = a;
      }
    }
    return s;
  }.bind(this);
  var E = r.getNodeAt(A, e);
  var Q = r.getNodeAt(t, n);
  var u = c(E, Q);
  for (o = 0; ; ++o) {
    if ((a = g(E, 0, u, (s = []), 0)) === Infinity) {
      return [];
    }
    if (a instanceof i) {
      return s;
    }
    u = a;
  }
  return [];
};
module.exports = o;
