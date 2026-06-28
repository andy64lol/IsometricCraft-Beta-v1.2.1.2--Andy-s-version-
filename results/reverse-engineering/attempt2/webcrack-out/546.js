const t = [
  "mousedown",
  "mouseup",
  "keydown",
  "keyup",
  "touchstart",
  "touchend",
];
module.exports = (A) => {
  if (A.state === "running") {
    return;
  }
  const e = () => {
    if (A.state === "running") {
      (() => {
        A.removeEventListener("statechange", e);
        for (const A of t) {
          document.body.removeEventListener(A, n);
        }
      })();
    }
  };
  A.addEventListener("statechange", e);
  const n = () => {
    A.resume();
  };
  for (const A of t) {
    document.body.addEventListener(A, n);
  }
};
