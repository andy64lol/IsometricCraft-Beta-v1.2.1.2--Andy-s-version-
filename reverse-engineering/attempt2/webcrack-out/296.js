const n = require("./1.js");
const i = require("./3.js");
const r = require("./16.js").validateArray;
const o = new (require("./28.js"))();
const s = {
  isNoop: true,
};
module.exports = class {
  constructor(A) {
    this.runtime = A;
  }
  getInfo() {
    return {
      id: "jgFiles",
      name: "Files (legacy)",
      color1: "#ffbb00",
      color2: "#ffaa00",
      blocks: [
        {
          opcode: "isFileReaderSupported",
          text: "can files be used?",
          disableMonitor: false,
          blockType: n.BOOLEAN,
        },
        {
          opcode: "askUserForFileOfType",
          text: "ask user for a file of type [FILE_TYPE]",
          disableMonitor: true,
          blockType: n.REPORTER,
          arguments: {
            FILE_TYPE: {
              type: i.STRING,
              defaultValue: "txt savefile",
            },
          },
          switches: [
            s,
            "askUserForFileOfTypeAsArrayBuffer",
            "askUserForFileOfTypeAsDataUri",
          ],
          switchText: "ask for file",
        },
        {
          opcode: "askUserForFileOfTypeAsArrayBuffer",
          text: "ask user for an array buffer file of type [FILE_TYPE]",
          disableMonitor: true,
          blockType: n.REPORTER,
          arguments: {
            FILE_TYPE: {
              type: i.STRING,
              defaultValue: "txt savefile",
            },
          },
          switches: [
            "askUserForFileOfType",
            s,
            "askUserForFileOfTypeAsDataUri",
          ],
          switchText: "ask for array buffer",
        },
        {
          opcode: "askUserForFileOfTypeAsDataUri",
          text: "ask user for a data uri file of type [FILE_TYPE]",
          disableMonitor: true,
          blockType: n.REPORTER,
          arguments: {
            FILE_TYPE: {
              type: i.STRING,
              defaultValue: "png",
            },
          },
          switches: [
            "askUserForFileOfType",
            "askUserForFileOfTypeAsArrayBuffer",
            s,
          ],
          switchText: "ask for data uri",
        },
        {
          opcode: "downloadFile",
          text: "download content [FILE_CONTENT] as file name [FILE_NAME]",
          blockType: n.COMMAND,
          arguments: {
            FILE_CONTENT: {
              type: i.STRING,
              defaultValue: "Hello!",
            },
            FILE_NAME: {
              type: i.STRING,
              defaultValue: "text.txt",
            },
          },
          switches: [s, "downloadFileDataUri", "downloadFileBuffer"],
          switchText: "download file",
        },
        {
          opcode: "downloadFileDataUri",
          text: "download data uri [FILE_CONTENT] as file name [FILE_NAME]",
          blockType: n.COMMAND,
          arguments: {
            FILE_CONTENT: {
              type: i.STRING,
              defaultValue: "data:image/png;base64,",
            },
            FILE_NAME: {
              type: i.STRING,
              defaultValue: "content.png",
            },
          },
          switches: ["downloadFile", s, "downloadFileBuffer"],
          switchText: "download data uri",
        },
        {
          opcode: "downloadFileBuffer",
          text: "download array buffer [FILE_CONTENT] as file name [FILE_NAME]",
          blockType: n.COMMAND,
          arguments: {
            FILE_CONTENT: {
              type: i.STRING,
              defaultValue: "[]",
            },
            FILE_NAME: {
              type: i.STRING,
              defaultValue: "data.bin",
            },
          },
          switches: ["downloadFile", "downloadFileDataUri", s],
          switchText: "download array buffer",
        },
      ],
    };
  }
  isFileReaderSupported() {
    return window.FileReader !== null && window.document !== null;
  }
  dataURLtoBlob(A) {
    var e = A.split(",");
    var t = e[0].match(/:(.*?);/)[1];
    var n = atob(e[1]);
    for (var i = n.length, r = new Uint8Array(i); i--;) {
      r[i] = n.charCodeAt(i);
    }
    return new Blob([r], {
      type: t,
    });
  }
  __askUserForFile(A) {
    try {
      return new Promise((e) => {
        const t = new FileReader();
        t.onload = (A) => {
          e(A.target.result);
        };
        const n = document.createElement("input");
        n.type = "file";
        if (A !== null) {
          n.accept = A;
        }
        n.style.display = "none";
        document.body.append(n);
        n.onchange = () => {
          const A = n.files[0];
          if (A) {
            t.readAsText(A);
            n.remove();
          } else {
            e("");
          }
        };
        n.onblur = () => {
          n.onchange();
        };
        n.focus();
        n.click();
      });
    } catch (A) {
      return;
    }
  }
  __askUserForFilearraybuffer(A) {
    try {
      return new Promise((e) => {
        const t = new FileReader();
        t.onload = (A) => {
          e(JSON.stringify(o.bufferToArray(A.target.result)));
        };
        const n = document.createElement("input");
        n.type = "file";
        if (A !== null) {
          n.accept = A;
        }
        n.style.display = "none";
        document.body.append(n);
        n.onchange = () => {
          const A = n.files[0];
          if (A) {
            t.readAsArrayBuffer(A);
            n.remove();
          } else {
            e("");
          }
        };
        n.onblur = () => {
          n.onchange();
        };
        n.focus();
        n.click();
      });
    } catch (A) {
      return;
    }
  }
  __askUserForFiledatauri(A) {
    try {
      return new Promise((e) => {
        const t = new FileReader();
        t.onload = (A) => {
          e(A.target.result);
        };
        const n = document.createElement("input");
        n.type = "file";
        if (A !== null) {
          n.accept = A;
        }
        n.style.display = "none";
        document.body.append(n);
        n.onchange = () => {
          const A = n.files[0];
          if (A) {
            t.readAsDataURL(A);
            n.remove();
          } else {
            e("");
          }
        };
        n.onblur = () => {
          n.onchange();
        };
        n.focus();
        n.click();
      });
    } catch (A) {
      return;
    }
  }
  askUserForFileOfType(A) {
    const e = [];
    const t = A.FILE_TYPE.toLowerCase().replace(/.,/gim, "");
    if (t === "any") {
      return this.__askUserForFile(null);
    } else {
      t.split(" ").forEach((A) => {
        e.push(`.${A}`);
      });
      return this.__askUserForFile(e.join(","), false);
    }
  }
  askUserForFileOfTypeAsArrayBuffer(A) {
    const e = [];
    const t = A.FILE_TYPE.toLowerCase().replace(/.,/gim, "");
    if (t === "any") {
      return this.__askUserForFilearraybuffer(null);
    } else {
      t.split(" ").forEach((A) => {
        e.push(`.${A}`);
      });
      return this.__askUserForFilearraybuffer(e.join(","));
    }
  }
  askUserForFileOfTypeAsDataUri(A) {
    const e = [];
    const t = A.FILE_TYPE.toLowerCase().replace(/.,/gim, "");
    if (t === "any") {
      return this.__askUserForFiledatauri(null);
    } else {
      t.split(" ").forEach((A) => {
        e.push(`.${A}`);
      });
      return this.__askUserForFiledatauri(e.join(","));
    }
  }
  downloadFile(A, e, t, n, i) {
    let s = "";
    let a = "text.txt";
    s = String(A.FILE_CONTENT) || s;
    a = String(A.FILE_NAME) || a;
    const B = r(A.FILE_CONTENT);
    let c;
    if (B.isValid && n) {
      s = o.arrayToBuffer(B.array);
    }
    c = i ? this.dataURLtoBlob(s) : new Blob([s]);
    const g = document.createElement("a");
    g.style.display = "none";
    document.body.append(g);
    const E = window.URL.createObjectURL(c);
    g.href = E;
    g.download = a;
    g.click();
    window.URL.revokeObjectURL(E);
    g.remove();
  }
  downloadFileDataUri(A) {
    return this.downloadFile(A, null, null, false, true);
  }
  downloadFileBuffer(A) {
    return this.downloadFile(A, null, null, true, false);
  }
};
