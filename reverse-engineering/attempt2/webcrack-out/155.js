var t = {}.toString;
module.exports =
  Array.isArray ||
  function (A) {
    return t.call(A) == "[object Array]";
  };
