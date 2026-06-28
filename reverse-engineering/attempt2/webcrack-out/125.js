const n = require("./9.js");
module.exports = (A) => {
  const e = {};
  for (let t = 0; t < A.length; t++) {
    const i = n();
    const r = A[t].id;
    A[t].id = e[r] = i;
  }
  for (let t = 0; t < A.length; t++) {
    for (const n in A[t].inputs) {
      const i = A[t].inputs[n];
      i.block = e[i.block];
      i.shadow = e[i.shadow];
    }
    A[t].parent &&= e[A[t].parent];
    A[t].next &&= e[A[t].next];
  }
};
