module.exports = function (A, e) {
  var t = new Array(arguments.length - 1);
  var n = 0;
  var i = 2;
  var r = true;
  while (i < arguments.length) {
    t[n++] = arguments[i++];
  }
  return new Promise(function (i, o) {
    t[n] = function (A) {
      if (r) {
        r = false;
        if (A) {
          o(A);
        } else {
          for (var e = new Array(arguments.length - 1), t = 0; t < e.length;) {
            e[t++] = arguments[t];
          }
          i.apply(null, e);
        }
      }
    };
    try {
      A.apply(e || null, t);
    } catch (A) {
      if (r) {
        r = false;
        o(A);
      }
    }
  });
};
