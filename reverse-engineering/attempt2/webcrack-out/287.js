const n = require("./1.js");
const i = require("./3.js");
const r = require("./16.js").validateArray;
const o = new (require("./28.js"))();
const s = ["modal", "selector", "only-selector"];
let a = "modal";
let B = "";
const c = (A, e) =>
  new Promise((t) => {
    const n = (A) => {
      t(A);
      g.remove();
      document.body.removeEventListener("keydown", c);
    };
    let i = false;
    let r = false;
    const s = (A) => {
      if (i) {
        return;
      }
      i = true;
      const t = new FileReader();
      t.onload = () => {
        n(r ? JSON.stringify(o.bufferToArray(t.result)) : t.result);
      };
      t.onerror = () => {
        console.error("Failed to read file as text", t.error);
        n("");
      };
      if (e === "url") {
        t.readAsDataURL(A);
      } else if (e === "buffer") {
        r = true;
        t.readAsArrayBuffer(A);
      } else {
        t.readAsText(A);
      }
    };
    const c = (A) => {
      if (A.key === "Escape") {
        A.stopPropagation();
        A.preventDefault();
        n("");
      }
    };
    document.body.addEventListener("keydown", c, {
      capture: true,
    });
    const g = document.createElement("div");
    g.className = "extension-content";
    g.style.position = "fixed";
    g.style.top = "0";
    g.style.left = "0";
    g.style.width = "100%";
    g.style.height = "100%";
    g.style.display = "flex";
    g.style.alignItems = "center";
    g.style.justifyContent = "center";
    g.style.background = "rgba(0, 0, 0, 0.5)";
    g.style.zIndex = "20000";
    g.style.color = "black";
    g.style.colorScheme = "light";
    g.addEventListener("dragover", (A) => {
      if (A.dataTransfer.types.includes("Files")) {
        A.preventDefault();
        A.dataTransfer.dropEffect = "copy";
        E.style.borderColor = "#03a9fc";
      }
    });
    g.addEventListener("dragleave", () => {
      E.style.borderColor = "#888";
    });
    g.addEventListener("drop", (A) => {
      const e = A.dataTransfer.files[0];
      if (e) {
        B = e.name;
        A.preventDefault();
        s(e);
      }
    });
    g.addEventListener("click", (A) => {
      if (A.target === g) {
        n("");
      }
    });
    const E = document.createElement("button");
    E.style.boxShadow = "0 0 10px -5px currentColor";
    E.style.cursor = "pointer";
    E.style.font = "inherit";
    E.style.background = "white";
    E.style.padding = "16px";
    E.style.borderRadius = "16px";
    E.style.border = `8px dashed #888`;
    E.style.position = "relative";
    E.style.textAlign = "center";
    E.addEventListener("click", () => {
      Q.click();
    });
    E.focus();
    g.appendChild(E);
    const Q = document.createElement("input");
    Q.type = "file";
    Q.accept = A;
    Q.addEventListener("change", (A) => {
      const e = A.target.files[0];
      if (e) {
        B = e.name;
        s(e);
      }
    });
    const u = document.createElement("div");
    u.textContent = "Select or drop file";
    u.style.fontSize = "1.5em";
    u.style.marginBottom = "8px";
    E.appendChild(u);
    const l = document.createElement("div");
    const h = A || "any";
    l.textContent = `Accepted formats: ${h}`;
    E.appendChild(l);
    document.body.appendChild(g);
    if (a === "selector" || a === "only-selector") {
      Q.click();
    }
    if (a === "only-selector") {
      Q.addEventListener("cancel", () => {
        n("");
      });
      g.remove();
    }
  });
const g = (A, e, t) => {
  let n;
  if (t === "url") {
    n = ((A) => {
      var e = A.split(",");
      var t = e[0].match(/:(.*?);/)[1];
      var n = atob(e[1]);
      for (var i = n.length, r = new Uint8Array(i); i--;) {
        r[i] = n.charCodeAt(i);
      }
      return new Blob([r], {
        type: t,
      });
    })(A);
  } else if (t === "buffer") {
    const e = r(A);
    if (e.isValid) {
      A = o.arrayToBuffer(e.array);
    }
    n = new Blob([A]);
  } else {
    n = new Blob([A]);
  }
  const i = n;
  const s = URL.createObjectURL(i);
  const a = document.createElement("a");
  a.href = s;
  a.download = e;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(s);
};
module.exports = class {
  getInfo() {
    return {
      id: "twFiles",
      name: "Files",
      color1: "#fcb103",
      color2: "#db9a37",
      color3: "#db8937",
      blocks: [
        {
          opcode: "showPicker",
          blockType: n.REPORTER,
          text: "open a file",
          disableMonitor: true,
          hideFromPalette: true,
        },
        {
          opcode: "showPickerExtensions",
          blockType: n.REPORTER,
          text: "open a [extension] file",
          arguments: {
            extension: {
              type: i.STRING,
              defaultValue: ".txt",
            },
          },
          hideFromPalette: true,
        },
        {
          opcode: "showPickerAs",
          blockType: n.REPORTER,
          text: "open a file as [as]",
          arguments: {
            as: {
              type: i.STRING,
              menu: "encoding",
            },
          },
        },
        {
          opcode: "showPickerExtensionsAs",
          blockType: n.REPORTER,
          text: "open a [extension] file as [as]",
          arguments: {
            extension: {
              type: i.STRING,
              defaultValue: ".txt",
            },
            as: {
              type: i.STRING,
              menu: "encoding",
            },
          },
        },
        "---",
        {
          opcode: "download",
          blockType: n.COMMAND,
          text: "download [encoding] [text] as [file]",
          arguments: {
            encoding: {
              type: i.STRING,
              menu: "encoding",
            },
            text: {
              type: i.STRING,
              defaultValue: "Hello, world!",
            },
            file: {
              type: i.STRING,
              defaultValue: "save.txt",
            },
          },
        },
        {
          opcode: "setOpenMode",
          blockType: n.COMMAND,
          text: "set open file selector mode to [mode]",
          arguments: {
            mode: {
              type: i.STRING,
              defaultValue: "modal",
              menu: "automaticallyOpen",
            },
          },
        },
        "---",
        {
          opcode: "getFileName",
          blockType: n.REPORTER,
          text: "last opened file name",
          disableMonitor: true,
        },
      ],
      menus: {
        encoding: {
          acceptReporters: true,
          items: [
            {
              text: "text",
              value: "text",
            },
            {
              text: "data: URL",
              value: "url",
            },
            {
              text: "array buffer",
              value: "buffer",
            },
          ],
        },
        automaticallyOpen: {
          acceptReporters: true,
          items: [
            {
              text: "show modal",
              value: "modal",
            },
            {
              text: "open selector immediately",
              value: "selector",
            },
          ],
        },
      },
    };
  }
  showPicker() {
    return c("", "text");
  }
  showPickerExtensions(A) {
    return c(A.extension, "text");
  }
  showPickerAs(A) {
    return c("", A.as);
  }
  showPickerExtensionsAs(A) {
    return c(A.extension, A.as);
  }
  download(A) {
    g(A.text, A.file, A.encoding);
  }
  setOpenMode(A) {
    if (s.includes(A.mode)) {
      a = A.mode;
    } else {
      console.warn("unknown mode", A.mode);
    }
  }
  getFileName() {
    return B || "";
  }
};
