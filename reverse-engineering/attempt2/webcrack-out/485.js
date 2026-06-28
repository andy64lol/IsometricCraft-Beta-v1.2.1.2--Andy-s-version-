function t(A, e) {
  this._cells = [];
  this._cellSize = e;
  A.forEach(function (A) {
    var e = this.point2CellXY(A);
    var t = e[0];
    var n = e[1];
    if (this._cells[t] === undefined) {
      this._cells[t] = [];
    }
    if (this._cells[t][n] === undefined) {
      this._cells[t][n] = [];
    }
    this._cells[t][n].push(A);
  }, this);
}
t.prototype = {
  cellPoints: function (A, e) {
    if (this._cells[A] !== undefined && this._cells[A][e] !== undefined) {
      return this._cells[A][e];
    } else {
      return [];
    }
  },
  rangePoints: function (A) {
    var e = this.point2CellXY([A[0], A[1]]);
    for (
      var t = this.point2CellXY([A[2], A[3]]), n = [], i = e[0];
      i <= t[0];
      i++
    ) {
      for (var r = e[1]; r <= t[1]; r++) {
        n = n.concat(this.cellPoints(i, r));
      }
    }
    return n;
  },
  removePoint: function (A) {
    var e;
    var t = this.point2CellXY(A);
    for (var n = this._cells[t[0]][t[1]], i = 0; i < n.length; i++) {
      if (n[i][0] === A[0] && n[i][1] === A[1]) {
        e = i;
        break;
      }
    }
    n.splice(e, 1);
    return n;
  },
  point2CellXY: function (A) {
    return [parseInt(A[0] / this._cellSize), parseInt(A[1] / this._cellSize)];
  },
  extendBbox: function (A, e) {
    return [
      A[0] - e * this._cellSize,
      A[1] - e * this._cellSize,
      A[2] + e * this._cellSize,
      A[3] + e * this._cellSize,
    ];
  },
};
module.exports = function (A, e) {
  return new t(A, e);
};
