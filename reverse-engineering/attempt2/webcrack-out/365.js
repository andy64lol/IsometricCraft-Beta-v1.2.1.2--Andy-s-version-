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
  if (r !== 0 && o !== 0) {
    if (this._jump(A + r, e, A, e) || this._jump(A, e + o, A, e)) {
      return [A, e];
    }
  } else if (r !== 0) {
    if (
      (i.isWalkableAt(A, e - 1) && !i.isWalkableAt(A - r, e - 1)) ||
      (i.isWalkableAt(A, e + 1) && !i.isWalkableAt(A - r, e + 1))
    ) {
      return [A, e];
    }
  } else if (
    o !== 0 &&
    ((i.isWalkableAt(A - 1, e) && !i.isWalkableAt(A - 1, e - o)) ||
      (i.isWalkableAt(A + 1, e) && !i.isWalkableAt(A + 1, e - o)))
  ) {
    return [A, e];
  }
  if (i.isWalkableAt(A + r, e) && i.isWalkableAt(A, e + o)) {
    return this._jump(A + r, e + o, A, e);
  } else {
    return null;
  }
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
  var c;
  var g = A.parent;
  var E = A.x;
  var Q = A.y;
  var u = this.grid;
  var l = [];
  if (g) {
    e = g.x;
    t = g.y;
    n = (E - e) / Math.max(Math.abs(E - e), 1);
    r = (Q - t) / Math.max(Math.abs(Q - t), 1);
    if (n !== 0 && r !== 0) {
      if (u.isWalkableAt(E, Q + r)) {
        l.push([E, Q + r]);
      }
      if (u.isWalkableAt(E + n, Q)) {
        l.push([E + n, Q]);
      }
      if (u.isWalkableAt(E, Q + r) && u.isWalkableAt(E + n, Q)) {
        l.push([E + n, Q + r]);
      }
    } else if (n !== 0) {
      c = u.isWalkableAt(E + n, Q);
      var h = u.isWalkableAt(E, Q + 1);
      var w = u.isWalkableAt(E, Q - 1);
      if (c) {
        l.push([E + n, Q]);
        if (h) {
          l.push([E + n, Q + 1]);
        }
        if (w) {
          l.push([E + n, Q - 1]);
        }
      }
      if (h) {
        l.push([E, Q + 1]);
      }
      if (w) {
        l.push([E, Q - 1]);
      }
    } else if (r !== 0) {
      c = u.isWalkableAt(E, Q + r);
      var C = u.isWalkableAt(E + 1, Q);
      var I = u.isWalkableAt(E - 1, Q);
      if (c) {
        l.push([E, Q + r]);
        if (C) {
          l.push([E + 1, Q + r]);
        }
        if (I) {
          l.push([E - 1, Q + r]);
        }
      }
      if (C) {
        l.push([E + 1, Q]);
      }
      if (I) {
        l.push([E - 1, Q]);
      }
    }
  } else {
    a = 0;
    B = (o = u.getNeighbors(A, i.OnlyWhenNoObstacles)).length;
    for (; a < B; ++a) {
      s = o[a];
      l.push([s.x, s.y]);
    }
  }
  return l;
};
module.exports = r;
