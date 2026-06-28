const n = require("./1.js");
const i = require("./3.js");
const r = require("./4.js");
const o = require("./2.js");
const s = require("./8.js");
const a = `
<block type="sensing_thing_has_number">
    <value name="TEXT1">
        <shadow type="text">
            <field name="TEXT">abc 10 def</field>
        </shadow>
    </value>
</block>
<block type="sensing_isUpperCase">
    <value name="text">
        <shadow type="text">
            <field name="TEXT">A</field>
        </shadow>
    </value>
</block>
<block type="sensing_regextest">
    <value name="text">
        <shadow type="text">
            <field name="TEXT">foo bar</field>
        </shadow>
    </value>
    <value name="reg">
        <shadow type="text">
            <field name="TEXT">foo</field>
        </shadow>
    </value>
    <value name="regrule">
        <shadow type="text">
            <field name="TEXT">g</field>
        </shadow>
    </value>
</block>
<sep gap="36"/>
%b16>
%b17>
%b20>
%b22>
<block type="pmSensingExpansion_amountOfTimeKeyHasBeenHeld">
    <value name="KEY">
        <shadow type="sensing_keyoptions" />
    </value>
</block>
%b18>
%b19>
%b23>
%b24>
<sep gap="36"/>
%b14>
<block type="sensing_getspritewithattrib">
    <value name="var">
        <shadow type="text">
            <field name="TEXT">my variable</field>
        </shadow>
    </value>
    <value name="val">
        <shadow type="text">
            <field name="TEXT">0</field>
        </shadow>
    </value>
</block>
%b10>
<sep gap="36"/>
%b6>
%b9>
%b11>
%b15>
%b12>
%b13>
<sep gap="36"/>
<block type="sensing_getoperatingsystem"/>
<block type="sensing_getbrowser"/>
<block type="sensing_geturl"/>
<sep gap="36"/>
%b7>
%b5>
%b8>
%b4>
<sep gap="36"/>
%b3>
<sep gap="36"/>
%b0>
%b1>
<sep gap="36"/>
%b2>
`;
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.canVibrate = true;
    this.lastUpdate = Date.now();
    this.canGetLoudness = false;
    this.loudnessArray = [0];
    this.scrollDistance = 0;
    this.lastValues = {};
  }
  orderCategoryBlocks(A) {
    let e = a;
    let t = 0;
    for (const n of A) {
      e = e.replace("%b" + t + ">", n);
      t++;
    }
    return [e];
  }
  getInfo() {
    return {
      id: "pmSensingExpansion",
      name: "Sensing Expansion",
      color1: "#5CB1D6",
      color2: "#47A8D1",
      color3: "#2E8EB8",
      isDynamic: true,
      orderBlocks: this.orderCategoryBlocks,
      blocks: [
        {
          opcode: "batteryPercentage",
          text: "battery percentage",
          blockType: n.REPORTER,
          disableMonitor: true,
        },
        {
          opcode: "batteryCharging",
          text: "is device charging?",
          blockType: n.BOOLEAN,
          disableMonitor: true,
        },
        {
          opcode: "vibrateDevice",
          text: "vibrate",
          blockType: n.COMMAND,
        },
        {
          opcode: "browserLanguage",
          text: "preferred language",
          blockType: n.REPORTER,
          disableMonitor: true,
        },
        {
          opcode: "urlOptions",
          text: "url [OPTIONS]",
          blockType: n.REPORTER,
          disableMonitor: true,
          arguments: {
            OPTIONS: {
              type: i.STRING,
              menu: "urlSections",
            },
          },
        },
        {
          opcode: "urlOptionsOf",
          text: "[OPTIONS] of url [URL]",
          blockType: n.REPORTER,
          disableMonitor: true,
          arguments: {
            OPTIONS: {
              type: i.STRING,
              menu: "urlSections",
            },
            URL: {
              type: i.STRING,
              defaultValue:
                "https://home.penguinmod.com:3000/some/random/page?param=10#20",
            },
          },
        },
        {
          opcode: "setUsername",
          text: "set username to [NAME]",
          blockType: n.COMMAND,
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "Penguin",
            },
          },
        },
        {
          opcode: "setUrlEnd",
          text: "set url path to [PATH]",
          blockType: n.COMMAND,
          arguments: {
            PATH: {
              type: i.STRING,
              defaultValue:
                "?parameter=10#you-can-change-these-without-refreshing",
            },
          },
        },
        {
          opcode: "queryParamOfUrl",
          text: "query parameter [PARAM] of url [URL]",
          blockType: n.REPORTER,
          disableMonitor: true,
          arguments: {
            PARAM: {
              type: i.STRING,
              defaultValue: "param",
            },
            URL: {
              type: i.STRING,
              defaultValue: "https://penguinmod.com/?param=10",
            },
          },
        },
        {
          opcode: "packaged",
          text: "project packaged?",
          blockType: n.BOOLEAN,
          disableMonitor: true,
        },
        {
          opcode: "spriteName",
          text: "sprite name",
          blockType: n.REPORTER,
          disableMonitor: true,
        },
        {
          opcode: "framed",
          text: "project in iframe?",
          blockType: n.BOOLEAN,
          disableMonitor: true,
        },
        {
          opcode: "currentMillisecond",
          text: "current millisecond",
          blockType: n.REPORTER,
          disableMonitor: false,
        },
        {
          opcode: "deltaTime",
          text: "delta time",
          blockType: n.REPORTER,
          disableMonitor: false,
        },
        {
          opcode: "pickColor",
          text: "grab color at x: [X] y: [Y]",
          blockType: n.REPORTER,
          arguments: {
            X: {
              type: i.NUMBER,
              defaultValue: 0,
            },
            Y: {
              type: i.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "maxSpriteLayers",
          text: "max sprite layers",
          blockType: n.REPORTER,
        },
        {
          opcode: "averageLoudness",
          text: "average loudness",
          blockType: n.REPORTER,
        },
        {
          opcode: "scrollingDistance",
          text: "scrolling distance",
          blockType: n.REPORTER,
        },
        {
          opcode: "setScrollingDistance",
          text: "set scrolling distance to [AMOUNT]",
          blockType: n.COMMAND,
          arguments: {
            AMOUNT: {
              type: i.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "changeScrollingDistanceBy",
          text: "change scrolling distance by [AMOUNT]",
          blockType: n.COMMAND,
          arguments: {
            AMOUNT: {
              type: i.NUMBER,
              defaultValue: 100,
            },
          },
        },
        {
          opcode: "currentKeyPressed",
          text: "current key pressed",
          blockType: n.REPORTER,
        },
        {
          opcode: "amountOfTimeKeyHasBeenHeld",
          text: "seconds since holding [KEY]",
          blockType: n.REPORTER,
          arguments: {
            KEY: {
              type: i.STRING,
              defaultValue: "a",
            },
          },
        },
        {
          opcode: "getLastKeyPressed",
          text: r({
            id: "tw.blocks.lastKeyPressed",
            default: "last key pressed",
            description: "Block that returns the last key that was pressed",
          }),
          blockType: n.REPORTER,
        },
        {
          opcode: "getButtonIsDown",
          text: r({
            id: "tw.blocks.buttonIsDown",
            default: "[MOUSE_BUTTON] mouse button down?",
            description:
              "Block that returns whether a specific mouse button is down",
          }),
          blockType: n.BOOLEAN,
          arguments: {
            MOUSE_BUTTON: {
              type: i.NUMBER,
              menu: "mouseButton",
              defaultValue: "0",
            },
          },
        },
        {
          opcode: "changed",
          blockType: n.BOOLEAN,
          text: "[ONE] changed?",
          arguments: {
            ONE: {
              type: null,
            },
          },
        },
      ],
      menus: {
        mouseButton: {
          items: [
            {
              text: r({
                id: "tw.blocks.mouseButton.primary",
                default: "(0) primary",
                description:
                  "Dropdown item to select primary (usually left) mouse button",
              }),
              value: "0",
            },
            {
              text: r({
                id: "tw.blocks.mouseButton.middle",
                default: "(1) middle",
                description: "Dropdown item to select middle mouse button",
              }),
              value: "1",
            },
            {
              text: r({
                id: "tw.blocks.mouseButton.secondary",
                default: "(2) secondary",
                description:
                  "Dropdown item to select secondary (usually right) mouse button",
              }),
              value: "2",
            },
          ],
          acceptReporters: true,
        },
        urlSections: {
          acceptReporters: true,
          items: [
            "protocol",
            "host",
            "hostname",
            "port",
            "pathname",
            "search",
            "hash",
            "origin",
            "subdomain",
            "path",
          ].map((A) => ({
            text: A,
            value: A,
          })),
        },
      },
    };
  }
  getLastKeyPressed(A, e) {
    return e.ioQuery("keyboard", "getLastKeyPressed");
  }
  getButtonIsDown(A, e) {
    const t = o.toNumber(A.MOUSE_BUTTON);
    return e.ioQuery("mouse", "getButtonIsDown", [t]);
  }
  changed(A, e) {
    const t = e.thread.peekStack();
    this.lastValues[t] ||= o.toString(A.ONE);
    return (
      o.toString(A.ONE) !== this.lastValues[t] &&
      ((this.lastValues[t] = o.toString(A.ONE)), true)
    );
  }
  pickColor(A) {
    const e = this.runtime.renderer;
    const t = o.toNumber(A.X);
    const n = o.toNumber(A.Y);
    const i = Math.round(
      ((this.runtime.stageWidth / 2 + t) / this.runtime.stageWidth) *
        e._gl.canvas.clientWidth,
    );
    const r = Math.round(
      ((this.runtime.stageHeight / 2 - n) / this.runtime.stageHeight) *
        e._gl.canvas.clientHeight,
    );
    const a = e.extractColor(i, r, 20);
    return s.rgbToHex(a.color);
  }
  urlOptionFromObject(A, e) {
    if (
      ![
        "protocol",
        "host",
        "hostname",
        "port",
        "pathname",
        "search",
        "hash",
        "origin",
        "subdomain",
        "path",
      ].includes(A)
    ) {
      return "";
    }
    switch (A) {
      case "subdomain": {
        const A = e.origin;
        if (A.split(".").length <= 2) {
          return "";
        }
        const t = A.split(".")[0].split("//")[1];
        if (t) {
          return t.replace(/\./gim, "");
        } else {
          return "";
        }
      }
      case "path": {
        const A = e.origin;
        if (A.endsWith("/")) {
          return e.href.replace(A, "");
        } else {
          return e.href.replace(A + "/", "");
        }
      }
    }
    return o.toString(e[A]);
  }
  validateUrl(A) {
    let e = true;
    try {
      new URL(A);
    } catch (A) {
      e = false;
    }
    return e;
  }
  batteryPercentage() {
    if ("getBattery" in navigator) {
      return new Promise((A) => {
        navigator
          .getBattery()
          .then((e) => {
            A(e.level * 100);
          })
          .catch(() => 100);
      });
    } else {
      return 100;
    }
  }
  batteryCharging() {
    return (
      !("getBattery" in navigator) ||
      new Promise((A) => {
        navigator
          .getBattery()
          .then((e) => {
            A(e.charging);
          })
          .catch(() => true);
      })
    );
  }
  maxSpriteLayers() {
    return this.runtime.renderer._drawList.length - 1;
  }
  averageLoudness() {
    if (!this.canGetLoudness) {
      console.log("created average loudness loop");
      setInterval(() => {
        if (!this.canGetLoudness) {
          return;
        }
        const A = this.runtime.audioEngine.getLoudness();
        if (typeof A == "number") {
          if (this.loudnessArray.length > 20) {
            this.loudnessArray.shift();
          }
          if (A < 0) {
            this.loudnessArray.push(0);
          } else {
            this.loudnessArray.push(A);
          }
        }
      }, 50);
    }
    this.canGetLoudness = true;
    let A = 0;
    let e = this.loudnessArray.length;
    for (const e of this.loudnessArray) {
      A += e;
    }
    return A / e;
  }
  scrollingDistance() {
    return this.scrollDistance;
  }
  setScrollingDistance(A) {
    const e = o.toNumber(A.AMOUNT);
    this.scrollDistance = e;
  }
  changeScrollingDistanceBy(A) {
    const e = o.toNumber(A.AMOUNT);
    this.scrollDistance += e;
  }
  currentKeyPressed(A, e) {
    const t = e.ioQuery("keyboard", "getAllKeysPressed");
    const n = t[t.length - 1];
    if (n) {
      return o.toString(n).toLowerCase();
    } else {
      return "";
    }
  }
  amountOfTimeKeyHasBeenHeld(A, e) {
    const t = o.toString(A.KEY);
    const n = e.ioQuery("keyboard", "getKeyTimestamp", [t]);
    if (n === 0) {
      return 0;
    }
    return (Date.now() - n) / 1000;
  }
  vibrateDevice() {
    if (this.canVibrate && "vibrate" in navigator) {
      this.canVibrate = false;
      navigator.vibrate(250);
      setTimeout(() => {
        this.canVibrate = true;
      }, 1000);
    }
  }
  browserLanguage() {
    if (!("language" in navigator)) {
      return "Unknown";
    }
    switch (o.toString(navigator.language).split("-")[0].toLowerCase()) {
      case "en":
        return "English";
      case "es":
        return "Spanish";
      case "fr":
        return "French";
      case "it":
        return "Italian";
      case "pt":
        return "Portuguese";
      case "de":
        return "German";
      case "ru":
        return "Russian";
      case "ar":
        return "Arabic";
      case "zh":
        return "Chinese (Mandarin)";
      case "he":
        return "Hebrew";
      case "ja":
        return "Japanese";
      case "ko":
        return "Korean";
      case "sw":
        return "Swahili";
      case "sq":
        return "Albanian";
      case "hy":
        return "Armenian";
      case "eu":
        return "Basque";
      case "nl":
        return "Dutch";
      case "ka":
        return "Georgian";
      case "gd":
        return "Scottish Gaelic";
      case "ga":
        return "Modern Irish";
      case "fa":
        return "Persian (Farsi)";
      case "bo":
        return "Tibetan";
      case "cy":
        return "Welsh";
      case "el":
        return "Modern Greek";
      case "grc":
        return "Ancient Greek";
      case "la":
        return "Latin";
      case "ang":
        return "Anglo-Saxon";
      case "enm":
        return "Middle English";
      default:
        return "Unknown";
    }
  }
  urlOptions(A) {
    if (!("location" in window)) {
      return "";
    }
    const e = o.toString(A.OPTIONS).toLowerCase();
    return this.urlOptionFromObject(e, location);
  }
  urlOptionsOf(A) {
    if (!("location" in window)) {
      return "";
    }
    const e = o.toString(A.OPTIONS).toLowerCase();
    const t = o.toString(A.URL);
    if (this.validateUrl(t)) {
      return this.urlOptionFromObject(e, new URL(t));
    } else {
      return "";
    }
  }
  setUsername(A) {
    const e = o.toString(A.NAME);
    vm.postIOData("userData", {
      username: e,
      loggedIn: false,
    });
  }
  setUrlEnd(A) {
    if (!("history" in window)) {
      return;
    }
    const e = o.toString(A.PATH);
    const t = location.origin.endsWith("/")
      ? location.origin + e
      : location.origin + "/" + e;
    history.replaceState("", "", t);
  }
  queryParamOfUrl(A) {
    if (!("URLSearchParams" in window)) {
      return "";
    }
    const e = o.toString(A.URL);
    if (!this.validateUrl(e)) {
      return "";
    }
    const t = new URL(e);
    return new URLSearchParams(t.search).get(o.toString(A.PARAM));
  }
  packaged() {
    return this.runtime.isPackagedProject;
  }
  spriteName(A, e) {
    return e.target.getName();
  }
  framed() {
    return !!window.parent && window.parent !== window;
  }
  currentMillisecond() {
    return Date.now() % 1000;
  }
  deltaTime() {
    let A = Date.now();
    let e = A - this.lastUpdate;
    this.lastUpdate = A;
    return e;
  }
};
