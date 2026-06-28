const n = require("./4.js");
const i = require("./1.js");
const r = require("./3.js");
const o = require("./2.js");
const s = require("./308.js");
const a = require("./309.js");
let B = "";
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.promptStatus = {
      inProgress: false,
      blocked: false,
      completed: false,
      userClosed: false,
    };
    this.loginInfo = {};
    this.keepAllowingAuthBlock = true;
    this.disableConfirmationShown = false;
  }
  deserialize() {
    this.disableConfirmationShown = false;
  }
  getInfo() {
    return {
      id: "jgScratchAuthenticate",
      name: "Scratch Auth",
      color1: "#FFA01C",
      color2: "#ff8C00",
      blockIconURI: a,
      blocks: [
        {
          opcode: "authenticate",
          text: n({
            id: "jgScratchAuthenticate.blocks.authenticate",
            default:
              "get scratch username and set sign in location name to [NAME]",
            description: "Block that returns the user's name on Scratch.",
          }),
          disableMonitor: true,
          hideFromPalette: true,
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "PenguinMod",
            },
          },
          blockType: i.REPORTER,
        },
        {
          opcode: "showPrompt",
          text: n({
            id: "jgScratchAuthenticate.blocks.showPrompt",
            default: "show login message as [NAME]",
            description:
              "Block that shows the Log in menu from Scratch Authentication.",
          }),
          arguments: {
            NAME: {
              type: r.STRING,
              menu: "loginLocation",
            },
          },
          blockType: i.COMMAND,
        },
        {
          opcode: "getPromptStatus",
          text: n({
            id: "jgScratchAuthenticate.blocks.promptStatus",
            default: "login prompt [STATUS]?",
            description:
              "The status of the login prompt for Scratch Authentication.",
          }),
          arguments: {
            STATUS: {
              type: r.STRING,
              menu: "promptStatus",
            },
          },
          disableMonitor: true,
          blockType: i.BOOLEAN,
        },
        {
          opcode: "privateCode",
          text: n({
            id: "jgScratchAuthenticate.blocks.privateCode",
            default: "authentication code",
            description:
              "The login code when Scratch Authentication closes the login prompt.",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
        },
        {
          opcode: "serverRedirectLocation",
          text: n({
            id: "jgScratchAuthenticate.blocks.serverRedirectLocation",
            default: "redirect location",
            description:
              "The redirect location when Scratch Authentication closes the login prompt.",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
        },
        "---",
        {
          text: n({
            id: "jgScratchAuthenticate.labels.loginInfo1",
            default: "The blocks below invalidate",
            description:
              "Label to denote that blocks invalidate the Scratch Auth private code below this label",
          }),
          blockType: i.LABEL,
        },
        {
          text: n({
            id: "jgScratchAuthenticate.labels.loginInfo2",
            default: "the authentication code from above.",
            description:
              "Label to denote that blocks invalidate the Scratch Auth private code below this label",
          }),
          blockType: i.LABEL,
        },
        {
          opcode: "validLogin",
          text: n({
            id: "jgScratchAuthenticate.blocks.validLogin",
            default: "login is valid?",
            description: "Whether or not the authentication was valid.",
          }),
          disableMonitor: true,
          hideFromPalette: true,
          blockType: i.BOOLEAN,
        },
        {
          opcode: "scratchUsername",
          text: n({
            id: "jgScratchAuthenticate.blocks.scratchUsername",
            default: "scratch username",
            description: "The username that was logged in.",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
        },
      ],
      menus: {
        loginLocation: {
          items: "_getLoginLocations",
          isTypeable: true,
        },
        promptStatus: [
          {
            text: "in progress",
            value: "inProgress",
          },
          {
            text: "blocked",
            value: "blocked",
          },
          {
            text: "complete",
            value: "completed",
          },
          {
            text: "closed by the user",
            value: "userClosed",
          },
        ],
      },
    };
  }
  _getLoginLocations() {
    const A = document.title.split(" - ");
    A.pop();
    const e = o.toString(A.join(" - "));
    return [e === "PenguinMod" ? "Project" : e, "PenguinMod", "Game"];
  }
  async parseLoginCode_() {
    if (!B) {
      throw new Error("Private code not present");
    }
    const A = await fetch(
      `https://pm-bapi.vercel.app/api/verifyToken?privateCode=${B}`,
    );
    const e = await A.json();
    this.loginInfo = {
      valid: e.valid,
      username: e.username,
    };
    return this.loginInfo;
  }
  showPrompt(A) {
    this.promptStatus = {
      inProgress: true,
      blocked: false,
      completed: false,
      userClosed: false,
    };
    this.loginInfo = {};
    const e = o.toString(A.NAME);
    const t = encodeURIComponent(
      e.substring(0, 256).replace(/[^a-zA-Z0-9 _\-\.\[\]\(\)]+/gim, ""),
    );
    const n = `https://studio.penguinmod.com/scratchAuthExt.html?openLocation=${encodeURIComponent(window.origin)}`;
    let i;
    let r = false;
    const s = (A) => {
      if (A.origin !== new URL(n).origin) {
        return;
      }
      if (!A.data || !A.data.scratchauthd1) {
        return;
      }
      const e = A.data.scratchauthd1.pv;
      B = e;
      this.promptStatus.inProgress = false;
      this.promptStatus.completed = true;
      r = true;
      window.removeEventListener("message", s);
      i.close();
    };
    window.addEventListener("message", s);
    i = window.open(
      `https://auth.itinerary.eu.org/auth/?redirect=${btoa(n)}${t.length > 0 ? `&name=${t}` : ""}`,
      "Scratch Authentication",
      "scrollbars=yes,resizable=yes,status=no,location=yes,toolbar=no,menubar=no,width=768,height=512,left=200,top=200",
    );
    if (!i) {
      this.promptStatus.inProgress = false;
      this.promptStatus.blocked = true;
      return;
    }
    const a = setInterval(() => {
      if (i.closed) {
        this.promptStatus.inProgress = false;
        if (!r) {
          this.promptStatus.userClosed = true;
        }
        window.removeEventListener("message", s);
        clearInterval(a);
      }
    }, 500);
  }
  privateCode() {
    const A = B;
    B = "";
    return A;
  }
  serverRedirectLocation() {
    return `https://studio.penguinmod.com/scratchAuthExt.html?openLocation=${window.origin}`;
  }
  getPromptStatus(A) {
    const e = o.toString(A.STATUS);
    return e in this.promptStatus && this.promptStatus[e];
  }
  async validLogin() {
    if (Object.keys(this.loginInfo).length <= 0) {
      try {
        await this.parseLoginCode_();
      } catch (A) {
        return false;
      }
    }
    return !!this.loginInfo.valid;
  }
  async scratchUsername() {
    if (Object.keys(this.loginInfo).length <= 0) {
      try {
        await this.parseLoginCode_();
      } catch (A) {
        return "";
      }
    }
    return o.toString(this.loginInfo.username);
  }
  authenticate() {
    for (var A = arguments.length, e = new Array(A), t = 0; t < A; t++) {
      e[t] = arguments[t];
    }
    return s.authenticate(this, ...e);
  }
};
