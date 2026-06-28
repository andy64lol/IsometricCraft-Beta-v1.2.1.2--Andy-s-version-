const n = require("./1.js");
const i = require("./3.js");
const r = require("./2.js");
const o = require("./9.js");
const s = (A) => {
  if (typeof A == "object" && A != null && typeof A.customId == "string") {
    try {
      return JSON.stringify({
        customType: true,
        typeId: A.customId,
        serialized: vm.runtime.serializers[A.customId].serialize(A),
      });
    } catch (A) {}
  }
  return JSON.stringify(r.toString(A));
};
const a = (A) => {
  try {
    let e = JSON.parse(A);
    if (typeof e == "object" && e != null && e.customType === true) {
      try {
        return vm.runtime.serializers[e.typeId].deserialize(e.serialized);
      } catch (A) {}
    }
    return e;
  } catch (A) {}
  return A;
};
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.currentServer = "https://storage-ext.penguinmod.com/";
    this.usePenguinMod = true;
    this.useGlobal = true;
    this.waitingForResponse = false;
    this.serverFailedResponse = false;
    this.serverError = "";
    this.uniquePrefix = "u" + o();
  }
  getInfo() {
    return {
      id: "jgStorage",
      name: "Storage",
      color1: "#76A8FE",
      color2: "#538EFC",
      docsURI: "https://docs.penguinmod.com/extensions/storage",
      blocks: [
        {
          blockType: n.LABEL,
          text: "Local Storage",
        },
        {
          opcode: "getValue",
          text: "get [KEY]",
          disableMonitor: true,
          blockType: n.REPORTER,
          allowDropAnywhere: true,
          arguments: {
            KEY: {
              type: i.STRING,
              defaultValue: "key",
            },
          },
        },
        {
          opcode: "setValue",
          text: "set [KEY] to [VALUE]",
          blockType: n.COMMAND,
          arguments: {
            KEY: {
              type: i.STRING,
              defaultValue: "key",
            },
            VALUE: {
              type: i.STRING,
              exemptFromNormalization: true,
              defaultValue: "value",
            },
          },
        },
        {
          opcode: "deleteValue",
          text: "delete [KEY]",
          blockType: n.COMMAND,
          arguments: {
            KEY: {
              type: i.STRING,
              defaultValue: "key",
            },
          },
        },
        {
          opcode: "getKeys",
          text: "get all stored names",
          disableMonitor: true,
          blockType: n.REPORTER,
        },
        {
          blockType: n.LABEL,
          text: "Local Uploaded Project Storage",
        },
        {
          opcode: "getProjectValue",
          text: "get uploaded project [KEY]",
          disableMonitor: true,
          blockType: n.REPORTER,
          allowDropAnywhere: true,
          arguments: {
            KEY: {
              type: i.STRING,
              defaultValue: "key",
            },
          },
        },
        {
          opcode: "setProjectValue",
          text: "set uploaded project [KEY] to [VALUE]",
          blockType: n.COMMAND,
          arguments: {
            KEY: {
              type: i.STRING,
              defaultValue: "key",
            },
            VALUE: {
              type: i.STRING,
              exemptFromNormalization: true,
              defaultValue: "value",
            },
          },
        },
        {
          opcode: "deleteProjectValue",
          text: "delete uploaded project [KEY]",
          blockType: n.COMMAND,
          arguments: {
            KEY: {
              type: i.STRING,
              defaultValue: "key",
            },
          },
        },
        {
          opcode: "getProjectKeys",
          text: "get all stored names in this uploaded project",
          disableMonitor: true,
          blockType: n.REPORTER,
        },
        {
          blockType: n.LABEL,
          text: "Local Project Storage",
        },
        {
          opcode: "getUniqueValue",
          text: "get local project [KEY]",
          disableMonitor: true,
          blockType: n.REPORTER,
          allowDropAnywhere: true,
          arguments: {
            KEY: {
              type: i.STRING,
              defaultValue: "key",
            },
          },
        },
        {
          opcode: "setUniqueValue",
          text: "set local project [KEY] to [VALUE]",
          blockType: n.COMMAND,
          arguments: {
            KEY: {
              type: i.STRING,
              defaultValue: "key",
            },
            VALUE: {
              type: i.STRING,
              exemptFromNormalization: true,
              defaultValue: "value",
            },
          },
        },
        {
          opcode: "deleteUniqueValue",
          text: "delete local project [KEY]",
          blockType: n.COMMAND,
          arguments: {
            KEY: {
              type: i.STRING,
              defaultValue: "key",
            },
          },
        },
        {
          opcode: "getUniqueKeys",
          text: "get all stored names in this local project",
          disableMonitor: true,
          blockType: n.REPORTER,
        },
        {
          blockType: n.LABEL,
          text: "Server Storage",
        },
        {
          opcode: "isGlobalServer",
          text: "is using global server?",
          disableMonitor: true,
          blockType: n.BOOLEAN,
        },
        {
          opcode: "useCertainServer",
          text: "set server to [SERVER] server",
          disableMonitor: true,
          blockType: n.COMMAND,
          arguments: {
            SERVER: {
              type: i.STRING,
              menu: "serverType",
            },
          },
        },
        {
          opcode: "waitingForConnection",
          text: "waiting for server to respond?",
          disableMonitor: true,
          blockType: n.BOOLEAN,
        },
        {
          opcode: "connectionFailed",
          text: "server failed to respond?",
          disableMonitor: true,
          blockType: n.BOOLEAN,
        },
        {
          opcode: "serverErrorOutput",
          text: "server error",
          disableMonitor: false,
          blockType: n.REPORTER,
        },
        "---",
        {
          opcode: "getServerValue",
          text: "get server [KEY]",
          disableMonitor: true,
          blockType: n.REPORTER,
          arguments: {
            KEY: {
              type: i.STRING,
              defaultValue: "key",
            },
          },
        },
        {
          opcode: "setServerValue",
          text: "set server [KEY] to [VALUE]",
          blockType: n.COMMAND,
          arguments: {
            KEY: {
              type: i.STRING,
              defaultValue: "key",
            },
            VALUE: {
              type: i.STRING,
              exemptFromNormalization: true,
              defaultValue: "value",
            },
          },
        },
        {
          opcode: "deleteServerValue",
          text: "delete server [KEY]",
          blockType: n.COMMAND,
          arguments: {
            KEY: {
              type: i.STRING,
              defaultValue: "key",
            },
          },
        },
      ],
      menus: {
        serverType: {
          acceptReporters: true,
          items: ["project", "global"].map((A) => ({
            text: A,
            value: A,
          })),
        },
      },
    };
  }
  serialize() {
    return {
      uniqueId: this.uniquePrefix,
    };
  }
  deserialize(A) {
    this.uniquePrefix = A.uniqueId;
  }
  getPrefix(A) {
    return `PM_PROJECTSTORAGE_EXT_${A == null ? "" : `${A}_`}`;
  }
  getAllKeys(A) {
    return Object.keys(localStorage)
      .filter((e) => e.startsWith(this.getPrefix(A)))
      .map((e) => e.replace(this.getPrefix(A), ""));
  }
  getProjectId() {
    const A = String(window.location.hash).replace(/#/gim, "");
    return r.toNumber(A);
  }
  runPenguinWebRequest(A, e, t) {
    this.waitingForResponse = true;
    this.serverFailedResponse = false;
    this.serverError = "";
    return new Promise((n) => {
      let i = null;
      i = e !== null ? fetch(A, e) : fetch(A);
      i.then((A) => {
        A.text()
          .then((e) => {
            if (!A.ok) {
              this.waitingForResponse = false;
              this.serverFailedResponse = true;
              this.serverError = r.toString(e);
              if (t !== null) {
                return n(t);
              } else {
                n(e);
                return;
              }
            }
            this.waitingForResponse = false;
            this.serverFailedResponse = false;
            this.serverError = "";
            n(e);
          })
          .catch((A) => {
            this.waitingForResponse = false;
            this.serverFailedResponse = true;
            this.serverError = r.toString(A);
            if (t !== null) {
              return n(t);
            }
            n(A);
          });
      }).catch((A) => {
        this.waitingForResponse = false;
        this.serverFailedResponse = true;
        this.serverError = r.toString(A);
        if (t !== null) {
          return n(t);
        }
        n(A);
      });
    });
  }
  getCurrentServer() {
    return "https://storage-ext.penguinmod.com/";
  }
  getKeys() {
    return JSON.stringify(this.getAllKeys());
  }
  getValue(A) {
    const e = this.getPrefix() + r.toString(A.KEY);
    const t = localStorage.getItem(e);
    return a(t);
  }
  setValue(A) {
    const e = this.getPrefix() + r.toString(A.KEY);
    const t = A.VALUE;
    return localStorage.setItem(e, s(t));
  }
  deleteValue(A) {
    const e = this.getPrefix() + r.toString(A.KEY);
    return localStorage.removeItem(e);
  }
  getProjectKeys() {
    return JSON.stringify(this.getAllKeys(this.getProjectId()));
  }
  getProjectValue(A) {
    const e = this.getPrefix(this.getProjectId()) + r.toString(A.KEY);
    const t = localStorage.getItem(e);
    return a(t);
  }
  setProjectValue(A) {
    const e = this.getPrefix(this.getProjectId()) + r.toString(A.KEY);
    const t = A.VALUE;
    return localStorage.setItem(e, s(t));
  }
  deleteProjectValue(A) {
    const e = this.getPrefix(this.getProjectId()) + r.toString(A.KEY);
    return localStorage.removeItem(e);
  }
  getUniqueKeys() {
    return JSON.stringify(this.getAllKeys(this.uniquePrefix));
  }
  getUniqueValue(A) {
    const e = this.getPrefix(this.uniquePrefix) + r.toString(A.KEY);
    const t = localStorage.getItem(e);
    return a(t);
  }
  setUniqueValue(A) {
    const e = this.getPrefix(this.uniquePrefix) + r.toString(A.KEY);
    const t = A.VALUE;
    return localStorage.setItem(e, s(t));
  }
  deleteUniqueValue(A) {
    const e = this.getPrefix(this.uniquePrefix) + r.toString(A.KEY);
    return localStorage.removeItem(e);
  }
  isGlobalServer() {
    return this.useGlobal;
  }
  useCertainServer(A) {
    const e = r.toString(A.SERVER).toLowerCase();
    if (["project", "global"].includes(e)) {
      this.currentServer = "https://storage-ext.penguinmod.com/";
      this.usePenguinMod = true;
      this.useGlobal = e === "global";
    } else {
      this.currentServer = r.toString(A.SERVER);
      if (!this.currentServer.endsWith("/")) {
        this.currentServer += "/";
      }
      this.usePenguinMod = false;
      this.useGlobal = true;
    }
    return this.runPenguinWebRequest(this.currentServer);
  }
  waitingForConnection() {
    return this.waitingForResponse;
  }
  connectionFailed() {
    return this.serverFailedResponse;
  }
  serverErrorOutput() {
    return this.serverError;
  }
  async getServerValue(A) {
    const e = r.toString(A.KEY);
    return a(
      await this.runPenguinWebRequest(
        `${this.currentServer}get?key=${e}${this.useGlobal ? "" : `&project=${this.getProjectId()}`}`,
        null,
        "",
      ),
    );
  }
  setServerValue(A) {
    const e = r.toString(A.KEY);
    const t = s(A.VALUE);
    return this.runPenguinWebRequest(
      `${this.currentServer}set?key=${e}${this.useGlobal ? "" : `&project=${this.getProjectId()}`}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          value: t,
        }),
      },
    );
  }
  deleteServerValue(A) {
    const e = r.toString(A.KEY);
    return this.runPenguinWebRequest(
      `${this.currentServer}delete?key=${e}${this.useGlobal ? "" : `&project=${this.getProjectId()}`}`,
      {
        method: "DELETE",
      },
    );
  }
};
