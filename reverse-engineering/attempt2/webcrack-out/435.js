var e = require("./14.js");
const n = require("./436.js");
const i = require("./439.js");
const r = require("./75.js");
const o = require("./115.js");
const s = (A) => {
  try {
    return new URL(A, location.href);
  } catch (A) {
    return null;
  }
};
const a = (A) =>
  new Promise((t) => {
    const r = [];
    const a = Object.assign({}, e.Scratch || {}, n);
    a.extensions = {
      unsandboxed: true,
      isPenguinMod: true,
      register: (A) => {
        r.push(A);
        t(r);
      },
    };
    a.vm = A;
    a.renderer = A.runtime.renderer;
    a.canFetch = async (e) => {
      const t = s(e);
      return (
        !!t &&
        (t.protocol === "blob:" ||
          t.protocol === "data:" ||
          A.securityManager.canFetch(t.href))
      );
    };
    a.canOpenWindow = async (e) => {
      const t = s(e);
      return (
        !!t &&
        t.protocol !== "javascript:" &&
        A.securityManager.canOpenWindow(t.href)
      );
    };
    a.canRedirect = async (e) => {
      const t = s(e);
      return (
        !!t &&
        t.protocol !== "javascript:" &&
        A.securityManager.canRedirect(t.href)
      );
    };
    a.fetch = async (A, e) => {
      const t = A instanceof Request ? A.url : A;
      if (!(await a.canFetch(t))) {
        throw new Error(`Permission to fetch ${t} rejected.`);
      }
      return fetch(A, e);
    };
    a.openWindow = async (A, e) => {
      if (!(await a.canOpenWindow(A))) {
        throw new Error(`Permission to open tab ${A} rejected.`);
      }
      return window.open(A, "_blank", e);
    };
    a.redirect = async (A) => {
      if (!(await a.canRedirect(A))) {
        throw new Error(`Permission to redirect to ${A} rejected.`);
      }
      location.href = A;
    };
    a.canRecordAudio = async () => A.securityManager.canRecordAudio();
    a.canRecordVideo = async () => A.securityManager.canRecordVideo();
    a.canReadClipboard = async () => A.securityManager.canReadClipboard();
    a.canNotify = async () => A.securityManager.canNotify();
    a.canGeolocate = async () => A.securityManager.canGeolocate();
    a.canEmbed = async (e) => {
      const t = s(e);
      return !!t && A.securityManager.canEmbed(t.href);
    };
    a.canUnsandbox = async () => A.securityManager.canUnsandbox();
    a.canScreenshotCamera = async () => A.securityManager.canScreenshotCamera();
    a.canDownload = async (e, t) => {
      const n = s(e);
      return (
        !!n &&
        n.protocol !== "javascript:" &&
        A.securityManager.canDownload(e, t)
      );
    };
    a.download = async (A, e) => {
      if (!(await a.canDownload(A, e))) {
        throw new Error(`Permission to download ${e} rejected.`);
      }
      const t = document.createElement("a");
      t.href = A;
      t.download = e;
      document.body.appendChild(t);
      t.click();
      t.remove();
    };
    a.translate = o(A);
    e.Scratch = a;
    e.ScratchExtensions = i(a);
    A.emit("CREATE_UNSANDBOXED_EXTENSION_API", a);
  });
const B = new r(
  (A, t) =>
    new Promise((e, n) => {
      a(t).then(e);
      const i = document.createElement("script");
      i.onerror = () => {
        n(
          new Error(
            `Error in unsandboxed script ${A}. Check the console for more information.`,
          ),
        );
      };
      i.src = A;
      document.body.appendChild(i);
    }).then((A) => {
      e.Scratch.extensions.register = () => {
        throw new Error("Too late to register new extensions.");
      };
      return A;
    }),
  1,
);
module.exports = {
  setupUnsandboxedExtensionAPI: a,
  load: (A, e) => B.do(A, e),
};
