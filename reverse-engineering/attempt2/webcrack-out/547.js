const t =
  "!#%()*+,-./:;=?@[]^_`{|}~ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
module.exports = function () {
  const A = t.length;
  const e = [];
  for (let n = 0; n < 20; n++) {
    e[n] = t.charAt(Math.random() * A);
  }
  return e.join("");
};
