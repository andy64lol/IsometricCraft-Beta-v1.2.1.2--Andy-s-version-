var n = require("./52.js");
var i = require("./29.js");
var r = require("./44.js");
require("./13.js");
function o(A) {
  A = A || {};
  this.heuristic = A.heuristic || r.manhattan;
  this.trackJumpRecursion = A.trackJumpRecursion || false;
}
o.prototype.findPath = function (A, e, t, r, o) {
  var s;
  var a = (this.openList = new n(function (A, e) {
    return A.f - e.f;
  }));
  var B = (this.startNode = o.getNodeAt(A, e));
  var c = (this.endNode = o.getNodeAt(t, r));
  this.grid = o;
  B.g = 0;
  B.f = 0;
  a.push(B);
  B.opened = true;
  while (!a.empty()) {
    (s = a.pop()).closed = true;
    if (s === c) {
      return i.expandPath(i.backtrace(c));
    }
    this._identifySuccessors(s);
  }
  return [];
};
o.prototype._identifySuccessors = function (A) {
  var e;
  var t;
  var n;
  var i;
  var o;
  var s;
  var a;
  var B;
  var c;
  var g;
  var E = this.grid;
  var Q = this.heuristic;
  var u = this.openList;
  var l = this.endNode.x;
  var h = this.endNode.y;
  var w = A.x;
  var C = A.y;
  var I = Math.abs;
  Math.max;
  i = 0;
  o = (e = this._findNeighbors(A)).length;
  for (; i < o; ++i) {
    t = e[i];
    if ((n = this._jump(t[0], t[1], w, C))) {
      s = n[0];
      a = n[1];
      if ((g = E.getNodeAt(s, a)).closed) {
        continue;
      }
      B = r.octile(I(s - w), I(a - C));
      c = A.g + B;
      if (!g.opened || c < g.g) {
        g.g = c;
        g.h = g.h || Q(I(s - l), I(a - h));
        g.f = g.g + g.h;
        g.parent = A;
        if (g.opened) {
          u.updateItem(g);
        } else {
          u.push(g);
          g.opened = true;
        }
      }
    }
  }
};
module.exports = o;
