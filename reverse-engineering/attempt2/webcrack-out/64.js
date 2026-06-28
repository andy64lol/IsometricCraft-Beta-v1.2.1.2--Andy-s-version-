module.exports = (A, e, t) => {
  let n = null;
  const i = window.AbortController ? new window.AbortController() : null;
  const r = i ? i.signal : null;
  return Promise.race([
    fetch(
      A,
      Object.assign(
        {
          signal: r,
        },
        e,
      ),
    ).then((A) => {
      clearTimeout(n);
      return A;
    }),
    new Promise((A, e) => {
      n = setTimeout(() => {
        if (i) {
          i.abort();
        }
        e(new Error(`Fetch timed out after ${t} ms`));
      }, t);
    }),
  ]);
};
