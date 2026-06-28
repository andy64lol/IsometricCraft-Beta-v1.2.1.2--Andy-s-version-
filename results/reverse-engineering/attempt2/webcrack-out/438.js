const t = (A) => {
  if (
    !A.startsWith("http:") &&
    !A.startsWith("https:") &&
    !A.startsWith("data:") &&
    !A.startsWith("blob:")
  ) {
    throw new Error(`Unsupported URL: ${A}`);
  }
};
const n = {
  importModule: (A) => {
    t(A);
    return import(A);
  },
  fetch: async (A) => {
    t(A);
    const e = await fetch(A);
    if (!e.ok) {
      throw new Error(`HTTP ${e.status} fetching ${A}`);
    }
    return e;
  },
  dataURL: async (A) => {
    const e = await n.fetch(A);
    const t = await e.blob();
    return new Promise((A, e) => {
      const n = new FileReader();
      n.onload = () => A(n.result);
      n.onerror = () => e(n.error);
      n.readAsDataURL(t);
    });
  },
  blob: async (A) => (await n.fetch(A)).blob(),
  evalAndReturn: async (A, e) => {
    const t = await n.fetch(A);
    const i = await t.text();
    const r = `${i}
return ${e};`;
    return new Function(r)();
  },
};
module.exports = n;
