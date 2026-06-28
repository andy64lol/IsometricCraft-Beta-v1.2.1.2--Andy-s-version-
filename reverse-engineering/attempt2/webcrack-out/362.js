var n = require("./13.js");
var i = require("./363.js");
var r = require("./364.js");
var o = require("./365.js");
var s = require("./366.js");
module.exports = function (A) {
  if ((A = A || {}).diagonalMovement === n.Never) {
    return new i(A);
  } else if (A.diagonalMovement === n.Always) {
    return new r(A);
  } else if (A.diagonalMovement === n.OnlyWhenNoObstacles) {
    return new o(A);
  } else {
    return new s(A);
  }
};
