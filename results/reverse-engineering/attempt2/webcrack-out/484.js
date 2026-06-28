function t(A, e, t, n, i, r) {
  var o = (r - e) * (t - A) - (n - e) * (i - A);
  return o > 0 || !(o < 0);
}
module.exports = function (A, e) {
  var n = A[0][0];
  var i = A[0][1];
  var r = A[1][0];
  var o = A[1][1];
  var s = e[0][0];
  var a = e[0][1];
  var B = e[1][0];
  var c = e[1][1];
  return (
    t(n, i, s, a, B, c) !== t(r, o, s, a, B, c) &&
    t(n, i, r, o, s, a) !== t(n, i, r, o, B, c)
  );
};
