const n = require("./1.js");
const i = require("./3.js");
const r = require("./2.js");
require("./6.js");
require("./28.js");
require("./377.js");
require("./75.js");
require("./26.js");
require("./7.js");
require("./54.js");
require("./64.js");
require("./42.js");
require("./378.js");
require("./16.js");
require("./62.js");
require("./5.js");
const o = (A, e) => A + Math.round(Math.random() * (e - A));
const s = `${o(0, 255)}.${o(0, 255)}.${o(0, 255)}.${o(0, 255)}`;
const a = new TextEncoder();
module.exports = class {
  constructor(A) {
    this.runtime = A;
  }
  getInfo() {
    return {
      id: "jgDooDoo",
      name: "doo doo",
      color1: "#59C059",
      color2: "#46B946",
      color3: "#389438",
      blocks: [
        {
          opcode: "returnSelectedCharacter",
          text: "[CHAR]",
          blockType: n.REPORTER,
          disableMonitor: true,
          arguments: {
            CHAR: {
              type: i.STRING,
              menu: "funny",
            },
          },
        },
        {
          text: "ip addresses are fake",
          blockType: n.LABEL,
        },
        {
          text: "(sorry not sorry)",
          blockType: n.LABEL,
        },
        {
          opcode: "fullNameIp",
          text: "ip address of [NAME]",
          blockType: n.REPORTER,
          disableMonitor: true,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "gloobert dooben",
            },
          },
        },
        {
          opcode: "randomStartupIp",
          text: "ip address",
          blockType: n.REPORTER,
          disableMonitor: false,
        },
        {
          opcode: "chicago",
          text: "chicago",
          blockType: n.REPORTER,
          disableMonitor: false,
        },
        "---",
        {
          opcode: "doodoo",
          text: "go to x: 17 y: 36",
          blockType: n.COMMAND,
          disableMonitor: false,
        },
        {
          opcode: "visualReportbad",
          text: "give me admin on PenguinMod",
          blockType: n.COMMAND,
        },
        "---",
        {
          opcode: "launchroblox",
          text: "launch roblox",
          blockType: n.COMMAND,
        },
        {
          opcode: "launchrobloxgame",
          text: "open roblox game id: [ID]",
          blockType: n.COMMAND,
          arguments: {
            ID: {
              type: i.NUMBER,
              defaultValue: 11219669059,
            },
          },
        },
      ],
      menus: {
        funny: "getAllCharacters",
      },
    };
  }
  getAllCharacters() {
    const A = [];
    for (let e = 8; e < 16385; e++) {
      A.push(String.fromCharCode(e));
    }
    return A.map((A) => ({
      text: A,
      value: A,
    }));
  }
  returnSelectedCharacter(A) {
    return r.toString(A.CHAR);
  }
  randomStartupIp() {
    return s;
  }
  chicago() {
    return "Chicago, IL";
  }
  doodoo(A, e) {
    e.target.setXY(17, 36);
  }
  visualReportbad(A, e) {
    if (e.thread) {
      this.runtime.visualReport(e.thread.topBlock, "no");
    }
  }
  fullNameIp(A) {
    return new Promise((e, t) => {
      const n = r
        .toString(A.NAME)
        .toLowerCase()
        .replace(/[^a-z ]/g, "")
        .split(" ");
      if (n.length == 0) {
        return e("A name is required");
      }
      if (n.length < 2) {
        return e("2nd name required");
      }
      var i = a.encode(n[0]);
      var s = a.encode(n[1]);
      if (i.length == 0 || s.length == 0) {
        return e("Put the first and second name");
      }
      i = Math.ceil(i.reduce((A, e) => A + e * 1.53, 0) % 253);
      s = Math.floor(s.reduce((A, e) => A + e * 1.35, 0) % 235);
      const B = i + "." + Math.round(i / 3) + "." + s + "." + Math.floor(s / 2);
      setTimeout((A) => e(B), o(300, 1500));
    });
  }
  launchroblox() {
    if (!confirm("Launch Roblox?")) {
      return;
    }
    const A = document.createElement("a");
    A.href = "roblox:";
    A.target = "_blank";
    A.style = "display: none;";
    document.body.appendChild(A);
    A.click();
    A.remove();
  }
  launchrobloxgame(A) {
    if (!confirm("Launch Roblox?")) {
      return;
    }
    const e = r.toString(A.ID);
    const t = document.createElement("a");
    t.href = `roblox://placeID=${e}`;
    t.target = "_blank";
    t.style = "display: none;";
    document.body.appendChild(t);
    t.click();
    t.remove();
  }
};
