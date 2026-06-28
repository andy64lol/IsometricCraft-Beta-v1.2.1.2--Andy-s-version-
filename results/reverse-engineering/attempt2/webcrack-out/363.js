var n = require("./53.js");
var i = require("./13.js");
function r(A) {
  n.call(this, A);
}
r.prototype = new n();
r.prototype.constructor = r;
r.prototype._jump = function (A, e, t, n) {
  var i = this.grid;
  var r = A - t;
  var o = e - n;
  if (!i.isWalkableAt(A, e)) {
    return null;
  }
  if (this.trackJumpRecursion === true) {
    i.getNodeAt(A, e).tested = true;
  }
  if (i.getNodeAt(A, e) === this.endNode) {
    return [A, e];
  }
  if (r !== 0) {
    if (
      (i.isWalkableAt(A, e - 1) && !i.isWalkableAt(A - r, e - 1)) ||
      (i.isWalkableAt(A, e + 1) && !i.isWalkableAt(A - r, e + 1))
    ) {
      return [A, e];
    }
  } else {
    if (o === 0) {
      throw new Error("Only horizontal and vertical movements are allowed");
    }
    if (
      (i.isWalkableAt(A - 1, e) && !i.isWalkableAt(A - 1, e - o)) ||
      (i.isWalkableAt(A + 1, e) && !i.isWalkableAt(A + 1, e - o))
    ) {
      return [A, e];
    }
    if (this._jump(A + 1, e, A, e) || this._jump(A - 1, e, A, e)) {
      return [A, e];
    }
  }
  return this._jump(A + r, e + o, A, e);
};
r.prototype._findNeighbors = function (A) {
  var e;
  var t;
  var n;
  var r;
  var o;
  var s;
  var a;
  var B;
  var c = A.parent;
  var g = A.x;
  var E = A.y;
  var Q = this.grid;
  var u = [];
  if (c) {
    e = c.x;
    t = c.y;
    n = (g - e) / Math.max(Math.abs(g - e), 1);
    r = (E - t) / Math.max(Math.abs(E - t), 1);
    if (n !== 0) {
      if (Q.isWalkableAt(g, E - 1)) {
        u.push([g, E - 1]);
      }
      if (Q.isWalkableAt(g, E + 1)) {
        u.push([g, E + 1]);
      }
      if (Q.isWalkableAt(g + n, E)) {
        u.push([g + n, E]);
      }
    } else if (r !== 0) {
      if (Q.isWalkableAt(g - 1, E)) {
        u.push([g - 1, E]);
      }
      if (Q.isWalkableAt(g + 1, E)) {
        u.push([g + 1, E]);
      }
      if (Q.isWalkableAt(g, E + r)) {
        u.push([g, E + r]);
      }
    }
  } else {
    a = 0;
    B = (o = Q.getNeighbors(A, i.Never)).length;
    for (; a < B; ++a) {
      s = o[a];
      u.push([s.x, s.y]);
    }
  }
  return u;
};
module.exports = r;
