var n = require("./72.js");
var i = require("./13.js");
function r(A, e, t) {
  var n;
  if (typeof A != "object") {
    n = A;
  } else {
    e = A.length;
    n = A[0].length;
    t = A;
  }
  this.width = n;
  this.height = e;
  this.nodes = this._buildNodes(n, e, t);
}
r.prototype._buildNodes = function (A, e, t) {
  var i;
  var r;
  var o = new Array(e);
  for (i = 0; i < e; ++i) {
    o[i] = new Array(A);
    r = 0;
    for (; r < A; ++r) {
      o[i][r] = new n(r, i);
    }
  }
  if (t === undefined) {
    return o;
  }
  if (t.length !== e || t[0].length !== A) {
    throw new Error("Matrix size does not fit");
  }
  for (i = 0; i < e; ++i) {
    for (r = 0; r < A; ++r) {
      if (t[i][r]) {
        o[i][r].walkable = false;
      }
    }
  }
  return o;
};
r.prototype.getNodeAt = function (A, e) {
  return this.nodes[e][A];
};
r.prototype.isWalkableAt = function (A, e) {
  return this.isInside(A, e) && this.nodes[e][A].walkable;
};
r.prototype.isInside = function (A, e) {
  return A >= 0 && A < this.width && e >= 0 && e < this.height;
};
r.prototype.setWalkableAt = function (A, e, t) {
  this.nodes[e][A].walkable = t;
};
r.prototype.getNeighbors = function (A, e) {
  var t = A.x;
  var n = A.y;
  var r = [];
  var o = false;
  var s = false;
  var a = false;
  var B = false;
  var c = false;
  var g = false;
  var E = false;
  var Q = false;
  var u = this.nodes;
  if (this.isWalkableAt(t, n - 1)) {
    r.push(u[n - 1][t]);
    o = true;
  }
  if (this.isWalkableAt(t + 1, n)) {
    r.push(u[n][t + 1]);
    a = true;
  }
  if (this.isWalkableAt(t, n + 1)) {
    r.push(u[n + 1][t]);
    c = true;
  }
  if (this.isWalkableAt(t - 1, n)) {
    r.push(u[n][t - 1]);
    E = true;
  }
  if (e === i.Never) {
    return r;
  }
  if (e === i.OnlyWhenNoObstacles) {
    s = E && o;
    B = o && a;
    g = a && c;
    Q = c && E;
  } else if (e === i.IfAtMostOneObstacle) {
    s = E || o;
    B = o || a;
    g = a || c;
    Q = c || E;
  } else {
    if (e !== i.Always) {
      throw new Error("Incorrect value of diagonalMovement");
    }
    s = true;
    B = true;
    g = true;
    Q = true;
  }
  if (s && this.isWalkableAt(t - 1, n - 1)) {
    r.push(u[n - 1][t - 1]);
  }
  if (B && this.isWalkableAt(t + 1, n - 1)) {
    r.push(u[n - 1][t + 1]);
  }
  if (g && this.isWalkableAt(t + 1, n + 1)) {
    r.push(u[n + 1][t + 1]);
  }
  if (Q && this.isWalkableAt(t - 1, n + 1)) {
    r.push(u[n + 1][t - 1]);
  }
  return r;
};
r.prototype.clone = function () {
  var A;
  var e;
  var t = this.width;
  var i = this.height;
  var o = this.nodes;
  var s = new r(t, i);
  var a = new Array(i);
  for (A = 0; A < i; ++A) {
    a[A] = new Array(t);
    e = 0;
    for (; e < t; ++e) {
      a[A][e] = new n(e, A, o[A][e].walkable);
    }
  }
  s.nodes = a;
  return s;
};
module.exports = r;
