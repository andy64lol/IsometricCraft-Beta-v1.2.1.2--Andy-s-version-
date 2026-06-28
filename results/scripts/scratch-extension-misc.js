/**
 * @file scratch-extension-misc.js
 * @tier extensions
 * @origin webpack module 299.js (webcrack-extracted)
 *
 * Scratch miscellaneous extension module. Uses BlockType, ArgumentType and Cast for additional built-in blocks.
 */
import n from "../reverse-engineering/attempt2/webcrack-out/4.js";
import i from "./scratch-block-types.js";
import r from "./scratch-argument-types.js";
import s from "./scratch-cast.js";
import a from "../reverse-engineering/attempt2/webcrack-out/8.js";

const o = new (require("./28.js"))();
const B = {
  isNoop: true,
};
let c = 0;
export default class {
  constructor(A) {
    this.runtime = A;
    this.pausedScripts = Object.create(null);
    const e = [];
    c = this.runtime.frameLoop.framerate;
    this.runtime.on("RUNTIME_STEP_START", () => {
      const A = performance.now();
      while (e.length > 0 && e[0] <= A - 1000) {
        e.shift();
      }
      e.push(A);
      c = e.length;
    });
    this.runtime.on("PROJECT_STOP_ALL", () => {
      this.pausedScripts = Object.create(null);
    });
  }
  _typeIsBitmap(A) {
    return (
      A === "image/png" ||
      A === "image/bmp" ||
      A === "image/jpg" ||
      A === "image/jpeg" ||
      A === "image/jfif" ||
      A === "image/webp" ||
      A === "image/gif"
    );
  }
  getInfo() {
    return {
      id: "jgRuntime",
      name: "Runtime",
      color1: "#777777",
      color2: "#6a6a6a",
      blocks: [
        {
          opcode: "addSpriteUrl",
          text: "add sprite from [URL]",
          blockType: i.COMMAND,
          arguments: {
            URL: {
              type: r.STRING,
              defaultValue: `https://corsproxy.io/?${encodeURIComponent("https://penguinmod.com/Sprite1.pms")}`,
            },
          },
          switches: [
            B,
            "addCostumeUrl",
            "addCostumeUrlForceMime",
            "addSoundUrl",
            "loadProjectDataUrl",
          ],
          switchText: "add sprite from url",
        },
        {
          opcode: "addCostumeUrl",
          text: "add costume [name] from [URL]",
          blockType: i.COMMAND,
          arguments: {
            URL: {
              type: r.STRING,
              defaultValue: `https://corsproxy.io/?${encodeURIComponent("https://penguinmod.com/navicon.png")}`,
            },
            name: {
              type: r.STRING,
              defaultValue: "penguinmod",
            },
          },
          switches: [
            "addSpriteUrl",
            B,
            "addCostumeUrlForceMime",
            {
              opcode: "addSoundUrl",
              remapArguments: {
                name: "NAME",
              },
            },
            "loadProjectDataUrl",
          ],
          switchText: "add costume from url",
        },
        {
          opcode: "addCostumeUrlForceMime",
          text: "add [costtype] costume [name] from [URL]",
          blockType: i.COMMAND,
          arguments: {
            costtype: {
              type: r.STRING,
              menu: "costumeMimeType",
            },
            URL: {
              type: r.STRING,
              defaultValue: `https://corsproxy.io/?${encodeURIComponent("https://penguinmod.com/navicon.png")}`,
            },
            name: {
              type: r.STRING,
              defaultValue: "penguinmod",
            },
          },
          switches: [
            "addSpriteUrl",
            "addCostumeUrl",
            B,
            {
              opcode: "addSoundUrl",
              remapArguments: {
                name: "NAME",
              },
            },
            "loadProjectDataUrl",
          ],
          switchText: "add typed costume from url",
        },
        {
          opcode: "addSoundUrl",
          text: "add sound [NAME] from [URL]",
          blockType: i.COMMAND,
          arguments: {
            URL: {
              type: r.STRING,
              defaultValue: "https://extensions.turbowarp.org/meow.mp3",
            },
            NAME: {
              type: r.STRING,
              defaultValue: "Meow",
            },
          },
          switches: [
            "addSpriteUrl",
            {
              opcode: "addCostumeUrl",
              remapArguments: {
                NAME: "name",
              },
            },
            {
              opcode: "addCostumeUrlForceMime",
              remapArguments: {
                NAME: "name",
              },
            },
            B,
            "loadProjectDataUrl",
          ],
          switchText: "add sound from url",
        },
        {
          opcode: "loadProjectDataUrl",
          text: "load project from [URL]",
          blockType: i.COMMAND,
          arguments: {
            URL: {
              type: r.STRING,
              defaultValue: "",
            },
          },
          switches: [
            "addSpriteUrl",
            "addCostumeUrl",
            "addCostumeUrlForceMime",
            "addSoundUrl",
            B,
          ],
          switchText: "load project from url",
        },
        {
          opcode: "getIndexOfCostume",
          text: "get costume index of [costume]",
          blockType: i.REPORTER,
          arguments: {
            costume: {
              type: r.STRING,
              defaultValue: "costume1",
            },
          },
          switches: [
            B,
            {
              opcode: "getIndexOfSound",
              remapArguments: {
                costume: "NAME",
              },
            },
          ],
          switchText: "get costume index",
        },
        {
          opcode: "getIndexOfSound",
          text: "get sound index of [NAME]",
          blockType: i.REPORTER,
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "Pop",
            },
          },
          switches: [
            {
              opcode: "getIndexOfCostume",
              remapArguments: {
                NAME: "costume",
              },
            },
            B,
          ],
          switchText: "get sound index of",
        },
        {
          opcode: "getProjectDataUrl",
          text: "get data url of project",
          blockType: i.REPORTER,
          disableMonitor: true,
        },
        "---",
        {
          opcode: "setStageSize",
          text: n({
            id: "jgRuntime.blocks.setStageSize",
            default: "set stage width: [WIDTH] height: [HEIGHT]",
            description: "Sets the width and height of the stage.",
          }),
          blockType: i.COMMAND,
          arguments: {
            WIDTH: {
              type: r.NUMBER,
              defaultValue: 480,
            },
            HEIGHT: {
              type: r.NUMBER,
              defaultValue: 360,
            },
          },
        },
        {
          opcode: "getStageWidth",
          text: n({
            id: "jgRuntime.blocks.getStageWidth",
            default: "stage width",
            description: "Block that returns the width of the stage.",
          }),
          disableMonitor: false,
          blockType: i.REPORTER,
          switches: [B, "getStageHeight"],
          switchText: "get stage width",
        },
        {
          opcode: "getStageHeight",
          text: n({
            id: "jgRuntime.blocks.getStageHeight",
            default: "stage height",
            description: "Block that returns the height of the stage.",
          }),
          disableMonitor: false,
          blockType: i.REPORTER,
          switches: ["getStageWidth", B],
          switchText: "get stage height",
        },
        "---",
        {
          opcode: "updateRuntimeConfig",
          text: n({
            id: "jgRuntime.blocks.updateRuntimeConfig",
            default: "set [OPTION] to [ENABLED]",
            description:
              "Block that enables or disables configuration on the runtime like high quality pen or turbo mode.",
          }),
          disableMonitor: false,
          blockType: i.COMMAND,
          arguments: {
            OPTION: {
              menu: "runtimeConfig",
            },
            ENABLED: {
              menu: "onoff",
            },
          },
        },
        {
          opcode: "changeRenderingCapping",
          text: n({
            id: "jgRuntime.blocks.changeRenderingCapping",
            default: "change render setting [OPTION] to [CAPPED]",
            description:
              "Block that updates configuration on the renderer like resolution for certain content.",
          }),
          disableMonitor: false,
          blockType: i.COMMAND,
          arguments: {
            OPTION: {
              menu: "renderConfigCappable",
            },
            CAPPED: {
              menu: "cappableSettings",
            },
          },
        },
        {
          opcode: "setRenderingNumber",
          text: n({
            id: "jgRuntime.blocks.setRenderingNumber",
            default: "set render setting [OPTION] to [NUM]",
            description:
              "Block that sets configuration on the renderer like resolution for certain content.",
          }),
          disableMonitor: false,
          blockType: i.COMMAND,
          arguments: {
            OPTION: {
              menu: "renderConfigNumber",
            },
            NUM: {
              type: r.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "runtimeConfigEnabled",
          text: n({
            id: "jgRuntime.blocks.runtimeConfigEnabled",
            default: "[OPTION] enabled?",
            description:
              "Block that returns whether a runtime option like Turbo Mode is enabled on the project or not.",
          }),
          disableMonitor: false,
          blockType: i.BOOLEAN,
          arguments: {
            OPTION: {
              menu: "runtimeConfig",
            },
          },
        },
        {
          opcode: "turboModeEnabled",
          text: n({
            id: "jgRuntime.blocks.turboModeEnabled",
            default: "turbo mode enabled?",
            description:
              "Block that returns whether Turbo Mode is enabled on the project or not.",
          }),
          disableMonitor: false,
          hideFromPalette: true,
          blockType: i.BOOLEAN,
        },
        "---",
        {
          opcode: "setMaxClones",
          text: n({
            id: "jgRuntime.blocks.setMaxClones",
            default: "set max clones to [MAX]",
            description:
              "Block that enables or disables configuration on the runtime like high quality pen or turbo mode.",
          }),
          disableMonitor: false,
          blockType: i.COMMAND,
          arguments: {
            MAX: {
              menu: "cloneLimit",
              defaultValue: 300,
            },
          },
        },
        {
          opcode: "maxAmountOfClones",
          text: n({
            id: "jgRuntime.blocks.maxAmountOfClones",
            default: "max clone count",
            description:
              "Block that returns the maximum amount of clones that may exist.",
          }),
          disableMonitor: false,
          blockType: i.REPORTER,
          switches: [B, "amountOfClones", "getIsClone"],
          switchText: "max clone count",
        },
        {
          opcode: "amountOfClones",
          text: n({
            id: "jgRuntime.blocks.amountOfClones",
            default: "clone count",
            description:
              "Block that returns the amount of clones that currently exist.",
          }),
          disableMonitor: false,
          blockType: i.REPORTER,
          switches: ["maxAmountOfClones", B, "getIsClone"],
          switchText: "clone count",
        },
        {
          opcode: "getIsClone",
          text: n({
            id: "jgRuntime.blocks.getIsClone",
            default: "is clone?",
            description:
              "Block that returns whether the sprite is a clone or not.",
          }),
          disableMonitor: true,
          blockType: i.BOOLEAN,
          switches: ["maxAmountOfClones", "amountOfClones", B],
          switchText: "is clone?",
        },
        "---",
        {
          opcode: "setMaxFrameRate",
          text: n({
            id: "jgRuntime.blocks.setMaxFrameRate",
            default: "set max framerate to: [FRAMERATE]",
            description: "Sets the max allowed framerate.",
          }),
          blockType: i.COMMAND,
          arguments: {
            FRAMERATE: {
              type: r.NUMBER,
              defaultValue: 30,
            },
          },
        },
        {
          opcode: "getMaxFrameRate",
          text: n({
            id: "jgRuntime.blocks.getMaxFrameRate",
            default: "max framerate",
            description: "Block that returns the amount of FPS allowed.",
          }),
          disableMonitor: false,
          blockType: i.REPORTER,
          switches: [B, "getFrameRate"],
          switchText: "max framerate",
        },
        {
          opcode: "getFrameRate",
          text: n({
            id: "jgRuntime.blocks.getFrameRate",
            default: "framerate",
            description: "Block that returns the amount of FPS.",
          }),
          disableMonitor: false,
          blockType: i.REPORTER,
          switches: ["getMaxFrameRate", B],
          switchText: "framerate",
        },
        "---",
        {
          opcode: "setBackgroundColor",
          text: n({
            id: "jgRuntime.blocks.setBackgroundColor",
            default: "set stage background color to [COLOR]",
            description: "Sets the background color of the stage.",
          }),
          blockType: i.COMMAND,
          arguments: {
            COLOR: {
              type: r.COLOR,
            },
          },
        },
        {
          opcode: "getBackgroundColor",
          text: n({
            id: "jgRuntime.blocks.getBackgroundColor",
            default: "stage background color",
            description:
              "Block that returns the stage background color in HEX.",
          }),
          disableMonitor: false,
          blockType: i.REPORTER,
        },
        "---",
        {
          opcode: "pauseScript",
          blockType: i.COMMAND,
          text: "pause this script using name: [NAME]",
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "my script",
            },
          },
          switches: ["pauseScript", "unpauseScript"],
          switchText: "pause this script",
        },
        {
          opcode: "unpauseScript",
          blockType: i.COMMAND,
          text: "unpause script named: [NAME]",
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "my script",
            },
          },
          switches: ["pauseScript", B],
          switchText: "unpause script named",
        },
        {
          opcode: "isScriptPaused",
          blockType: i.BOOLEAN,
          text: "is script named [NAME] paused?",
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "my script",
            },
          },
        },
        "---",
        {
          opcode: "variables_createVariable",
          text: "create variable named [NAME] for [SCOPE]",
          blockType: i.COMMAND,
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "my variable",
            },
            SCOPE: {
              type: r.STRING,
              menu: "variableScope",
            },
          },
          switches: [
            B,
            "variables_createCloudVariable",
            "variables_createList",
          ],
          switchText: "create variable",
        },
        {
          opcode: "variables_createCloudVariable",
          text: "create cloud variable named [NAME]",
          blockType: i.COMMAND,
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "cloud variable",
            },
          },
          switches: ["variables_createVariable", B, "variables_createList"],
          switchText: "create cloud variable",
        },
        {
          opcode: "variables_createList",
          text: "create list named [NAME] for [SCOPE]",
          blockType: i.COMMAND,
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "list",
            },
            SCOPE: {
              type: r.STRING,
              menu: "variableScope",
            },
          },
          switches: [
            "variables_createVariable",
            "variables_createCloudVariable",
            B,
          ],
          switchText: "create list",
        },
        {
          opcode: "variables_getVariable",
          text: "get value of variable named [NAME] in [SCOPE]",
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "my variable",
            },
            SCOPE: {
              type: r.STRING,
              menu: "variableTypes",
            },
          },
          switches: [
            B,
            {
              opcode: "variables_getList",
              remapMenus: {
                SCOPE: {
                  "all sprites": "for all sprites",
                  "this sprite": "in this sprite",
                  cloud: "for all sprites",
                },
              },
            },
            "variables_existsVariable",
            "variables_existsList",
          ],
          switchText: "value of variable in scope",
        },
        {
          opcode: "variables_getList",
          text: "get array of list named [NAME] in [SCOPE]",
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "list",
            },
            SCOPE: {
              type: r.STRING,
              menu: "variableScope",
            },
          },
          switches: [
            "variables_getVariable",
            B,
            "variables_existsVariable",
            "variables_existsList",
          ],
          switchText: "value of list in scope",
        },
        {
          opcode: "variables_existsVariable",
          text: "variable named [NAME] exists in [SCOPE]?",
          disableMonitor: true,
          blockType: i.BOOLEAN,
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "my variable",
            },
            SCOPE: {
              type: r.STRING,
              menu: "variableTypes",
            },
          },
          switches: [
            "variables_getVariable",
            "variables_getList",
            B,
            "variables_existsList",
          ],
          switchText: "variable exists in scope",
        },
        {
          opcode: "variables_existsList",
          text: "list named [NAME] exists in [SCOPE]?",
          disableMonitor: true,
          blockType: i.BOOLEAN,
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "list",
            },
            SCOPE: {
              type: r.STRING,
              menu: "variableScope",
            },
          },
          switches: [
            "variables_getVariable",
            "variables_getList",
            "variables_existsVariable",
            B,
          ],
          switchText: "list exists in scope",
        },
        "---",
        {
          opcode: "getDataOption",
          text: n({
            id: "jgRuntime.blocks.getDataOption",
            default: "get binary data of [OPTION] named [NAME]",
            description:
              "Block that returns the binary data of a sprite, sound or costume.",
          }),
          disableMonitor: false,
          blockType: i.REPORTER,
          arguments: {
            OPTION: {
              type: r.STRING,
              menu: "objectType",
            },
            NAME: {
              type: r.STRING,
              defaultValue: "Sprite1",
            },
          },
          switches: [B, "getDataUriOption"],
          switchText: "get binary data of option",
        },
        {
          opcode: "getDataUriOption",
          text: n({
            id: "jgRuntime.blocks.getDataUriOption",
            default: "get data uri of [OPTION] named [NAME]",
            description:
              "Block that returns the data URI of a sprite, sound or costume.",
          }),
          disableMonitor: false,
          blockType: i.REPORTER,
          arguments: {
            OPTION: {
              type: r.STRING,
              menu: "objectType",
            },
            NAME: {
              type: r.STRING,
              defaultValue: "Sprite1",
            },
          },
          switches: ["getDataOption", B],
          switchText: "get data uri of option",
        },
        "---",
        {
          opcode: "getAllSprites",
          text: "get all sprites",
          disableMonitor: false,
          blockType: i.REPORTER,
          switches: [B, "getAllCostumes", "getAllSounds", "getAllFonts"],
        },
        {
          opcode: "getAllCostumes",
          text: "get all costumes",
          disableMonitor: false,
          blockType: i.REPORTER,
          switches: ["getAllSprites", B, "getAllSounds", "getAllFonts"],
        },
        {
          opcode: "getAllSounds",
          text: "get all sounds",
          disableMonitor: false,
          blockType: i.REPORTER,
          switches: ["getAllSprites", "getAllCostumes", B, "getAllFonts"],
        },
        {
          opcode: "getAllFonts",
          text: "get all fonts",
          disableMonitor: false,
          blockType: i.REPORTER,
          switches: ["getAllSprites", "getAllCostumes", "getAllSounds", B],
        },
        "---",
        {
          opcode: "getAllVariables",
          text: "get all variables [ALLSCOPE]",
          disableMonitor: false,
          blockType: i.REPORTER,
          arguments: {
            ALLSCOPE: {
              type: r.STRING,
              menu: "allVariableType",
            },
          },
          switches: [
            B,
            {
              opcode: "getAllLists",
              remapMenus: {
                ALLSCOPE: {
                  "for all sprites": "for all sprites",
                  "in every sprite": "in every sprite",
                  "in this sprite": "in this sprite",
                  "in the cloud": "for all sprites",
                },
              },
            },
          ],
          switchText: "get all variables",
        },
        {
          opcode: "getAllLists",
          text: "get all lists [ALLSCOPE]",
          disableMonitor: false,
          blockType: i.REPORTER,
          arguments: {
            ALLSCOPE: {
              type: r.STRING,
              menu: "allVariableScope",
            },
          },
          switches: ["getAllVariables", B],
          switchText: "get all lists",
        },
        "---",
        {
          blockType: i.LABEL,
          text: "Potentially Dangerous",
        },
        {
          opcode: "deleteCostume",
          text: n({
            id: "jgRuntime.blocks.deleteCostume",
            default: "delete costume at index [COSTUME]",
            description: "Deletes a costume at the specified index.",
          }),
          blockType: i.COMMAND,
          arguments: {
            COSTUME: {
              type: r.NUMBER,
              defaultValue: 1,
            },
          },
          switches: [
            B,
            {
              opcode: "deleteSound",
              remapArguments: {
                COSTUME: "SOUND",
              },
            },
            {
              opcode: "deleteSprite",
              remapArguments: {
                COSTUME: "NAME",
              },
            },
          ],
          switchText: "delete costume at index",
        },
        {
          opcode: "deleteSound",
          text: n({
            id: "jgRuntime.blocks.deleteSound",
            default: "delete sound at index [SOUND]",
            description: "Deletes a sound at the specified index.",
          }),
          blockType: i.COMMAND,
          arguments: {
            SOUND: {
              type: r.NUMBER,
              defaultValue: 1,
            },
          },
          switches: [
            {
              opcode: "deleteCostume",
              remapArguments: {
                SOUND: "COSTUME",
              },
            },
            B,
            {
              opcode: "deleteSprite",
              remapArguments: {
                SOUND: "NAME",
              },
            },
          ],
          switchText: "delete sound at index",
        },
        "---",
        {
          opcode: "variables_deleteVariable",
          text: "delete variable named [NAME] in [SCOPE]",
          blockType: i.COMMAND,
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "my variable",
            },
            SCOPE: {
              type: r.STRING,
              menu: "variableTypes",
            },
          },
          switches: [
            B,
            {
              opcode: "variables_deleteList",
              remapMenus: {
                SCOPE: {
                  "all sprites": "all sprites",
                  "this sprite": "this sprite",
                  cloud: "all sprites",
                },
              },
            },
          ],
          switchText: "delete variable",
        },
        {
          opcode: "variables_deleteList",
          text: "delete list named [NAME] in [SCOPE]",
          blockType: i.COMMAND,
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "list",
            },
            SCOPE: {
              type: r.STRING,
              menu: "variableScope",
            },
          },
          switches: ["variables_deleteVariable", B],
          switchText: "delete list",
        },
        "---",
        {
          opcode: "deleteSprite",
          text: n({
            id: "jgRuntime.blocks.deleteSprite",
            default: "delete sprite named [NAME]",
            description: "Deletes a sprite with the specified name.",
          }),
          blockType: i.COMMAND,
          arguments: {
            NAME: {
              type: r.STRING,
              defaultValue: "Sprite1",
            },
          },
          switches: [
            {
              opcode: "deleteCostume",
              remapArguments: {
                NAME: "COSTUME",
              },
            },
            {
              opcode: "deleteSound",
              remapArguments: {
                NAME: "SOUND",
              },
            },
            B,
          ],
          switchText: "delete sprite named",
        },
      ],
      menus: {
        objectType: {
          acceptReporters: true,
          items: ["sprite", "costume", "sound"].map((A) => ({
            text: A,
            value: A,
          })),
        },
        variableScope: {
          acceptReporters: true,
          items: ["all sprites", "this sprite"].map((A) => ({
            text: A,
            value: A,
          })),
        },
        allVariableScope: {
          acceptReporters: true,
          items: ["for all sprites", "in every sprite", "in this sprite"].map(
            (A) => ({
              text: A,
              value: A,
            }),
          ),
        },
        allVariableType: {
          acceptReporters: true,
          items: [
            "for all sprites",
            "in every sprite",
            "in this sprite",
            "in the cloud",
          ].map((A) => ({
            text: A,
            value: A,
          })),
        },
        variableTypes: {
          acceptReporters: true,
          items: ["all sprites", "this sprite", "cloud"].map((A) => ({
            text: A,
            value: A,
          })),
        },
        cloneLimit: {
          items: [
            "100",
            "128",
            "300",
            "500",
            "1000",
            "1024",
            "5000",
            "10000",
            "16384",
            "Infinity",
          ],
          isTypeable: true,
          isNumeric: true,
        },
        runtimeConfig: {
          acceptReporters: true,
          items: [
            "turbo mode",
            "high quality pen",
            "offscreen sprites",
            "remove miscellaneous limits",
            "disable offscreen rendering",
            "disable direction clamping",
            "interpolation",
            "warp timer",
          ],
        },
        renderConfigCappable: {
          acceptReporters: true,
          items: ["animated text resolution"],
        },
        renderConfigNumber: {
          acceptReporters: true,
          items: ["animated text resolution"],
        },
        onoff: ["on", "off"],
        costumeMimeType: [
          "png",
          "bmp",
          "jpg",
          "jpeg",
          "jfif",
          "webp",
          "gif",
          "vector",
        ],
        cappableSettings: ["uncapped", "capped", "fixed"],
      },
    };
  }
  _generateScratchId() {
    const A =
      "!#%()*+,-./:;=?@[]^_`{|}~ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const e = [];
    for (let t = 0; t < 20; t++) {
      e[t] = A.charAt(Math.random() * A.length);
    }
    return e.join("");
  }
  addCostumeUrl(A, e) {
    const t = e.target.id;
    return new Promise((e) => {
      fetch(A.URL, {
        method: "GET",
      }).then((n) =>
        n.blob().then((n) => {
          const i = !!A.costtype;
          const r = A.costtype !== "vector";
          if (!this._typeIsBitmap(n.type) && n.type !== "image/svg+xml" && !i) {
            e();
            throw new Error(`Invalid mime type: "${n.type}"`);
          }
          const o = (i ? r : this._typeIsBitmap(n.type))
            ? this.runtime.storage.AssetType.ImageBitmap
            : this.runtime.storage.AssetType.ImageVector;
          const s = i
            ? r
              ? A.costtype
              : "svg"
            : n.type === "image/svg+xml"
              ? "svg"
              : n.type.split("/")[1];
          n.arrayBuffer()
            .then((n) => {
              const a = i
                ? r
                  ? new Uint8Array(n)
                  : n
                : s === "image/svg+xml"
                  ? n
                  : new Uint8Array(n);
              const B = this.runtime.storage.createAsset(o, s, a, null, true);
              const c = `${B.assetId}.${B.dataFormat}`;
              const g = {
                asset: B,
                md5ext: c,
                name: A.name,
              };
              const E = vm.addCostume(c, g, t);
              if (E.then) {
                E.then(e);
              } else {
                e();
              }
            })
            .catch((A) => {
              console.error(`Failed to Load Costume: ${A}`);
              e();
            });
        }),
      );
    });
  }
  addCostumeUrlForceMime(A, e) {
    this.addCostumeUrl(A, e);
  }
  deleteCostume(A, e) {
    const t = Math.round(s.toNumber(A.COSTUME)) - 1;
    if (!(t < 0)) {
      e.target.deleteCostume(t);
    }
  }
  deleteSound(A, e) {
    const t = Math.round(s.toNumber(A.SOUND)) - 1;
    if (!(t < 0)) {
      e.target.deleteSound(t);
    }
  }
  getIndexOfCostume(A, e) {
    return e.target.getCostumeIndexByName(A.costume) + 1;
  }
  getIndexOfSound(A, e) {
    let t = 0;
    const n = e.target.getSounds();
    for (let e = 0; e < n.length; e++) {
      if (n[e].name === A.NAME) {
        t = e + 1;
      }
    }
    return t;
  }
  setStageSize(A) {
    if (vm) {
      vm.setStageSize(
        Math.max(1, s.toNumber(A.WIDTH)),
        Math.max(1, s.toNumber(A.HEIGHT)),
      );
    }
  }
  turboModeEnabled() {
    return this.runtime.turboMode;
  }
  amountOfClones() {
    return this.runtime._cloneCounter;
  }
  getStageWidth() {
    return this.runtime.stageWidth;
  }
  getStageHeight() {
    return this.runtime.stageHeight;
  }
  getMaxFrameRate() {
    return this.runtime.frameLoop.framerate;
  }
  getIsClone(A, e) {
    return !e.target.isOriginal;
  }
  changeRenderingCapping(A) {
    const e = s.toString(A.OPTION).toLowerCase();
    const t = s.toString(A.CAPPED).toLowerCase();
    switch (e) {
      case "animated text resolution":
        this.runtime.renderer.customRenderConfig.textCostumeResolution.fixed = false;
        this.runtime.renderer.customRenderConfig.textCostumeResolution.capped = false;
        if (t === "fixed") {
          this.runtime.renderer.customRenderConfig.textCostumeResolution.fixed = true;
        } else if (t === "capped") {
          this.runtime.renderer.customRenderConfig.textCostumeResolution.capped = true;
        }
    }
    this.runtime.renderer.dirty = true;
    this.runtime.requestRedraw();
  }
  setRenderingNumber(A) {
    const e = s.toString(A.OPTION).toLowerCase();
    const t = s.toNumber(A.NUM);
    switch (e) {
      case "animated text resolution":
        this.runtime.renderer.customRenderConfig.textCostumeResolution.value =
          t;
        break;
      case "max texture scale for new svg images":
        this.runtime.renderer.setMaxTextureDimension(t);
    }
    this.runtime.renderer.dirty = true;
    this.runtime.requestRedraw();
  }
  updateRuntimeConfig(A) {
    const e = s.toString(A.ENABLED).toLowerCase() === "on";
    switch (s.toString(A.OPTION).toLowerCase()) {
      case "turbo mode":
        return vm.setTurboMode(e);
      case "high quality pen":
        return this.runtime.renderer.setUseHighQualityRender(e);
      case "offscreen sprites":
        return this.runtime.setRuntimeOptions({
          fencing: !e,
        });
      case "remove miscellaneous limits":
        return this.runtime.setRuntimeOptions({
          miscLimits: !e,
        });
      case "disable offscreen rendering":
        return this.runtime.setRuntimeOptions({
          disableOffscreenRendering: e,
        });
      case "disable direction clamping":
        return this.runtime.setRuntimeOptions({
          disableDirectionClamping: e,
        });
      case "interpolation":
        return vm.setInterpolation(e);
      case "warp timer":
        return this.runtime.setCompilerOptions({
          warpTimer: e,
        });
    }
  }
  runtimeConfigEnabled(A) {
    switch (s.toString(A.OPTION).toLowerCase()) {
      case "turbo mode":
        return this.runtime.turboMode;
      case "high quality pen":
        return this.runtime.renderer.useHighQualityRender;
      case "offscreen sprites":
        return !this.runtime.runtimeOptions.fencing;
      case "remove miscellaneous limits":
        return !this.runtime.runtimeOptions.miscLimits;
      case "disable offscreen rendering":
        return this.runtime.runtimeOptions.disableOffscreenRendering;
      case "disable direction clamping":
        return this.runtime.runtimeOptions.disableDirectionClamping;
      case "interpolation":
        return this.runtime.interpolationEnabled;
      case "warp timer":
        return this.runtime.compilerOptions.warpTimer;
      default:
        return false;
    }
  }
  setMaxClones(A) {
    const e = Math.round(s.toNumber(A.MAX));
    this.runtime.vm.setRuntimeOptions({
      maxClones: e,
    });
  }
  maxAmountOfClones() {
    return this.runtime.runtimeOptions.maxClones;
  }
  setBackgroundColor(A) {
    let e;
    if (typeof A.COLOR == "number") {
      e = s.toRgbColorObject(A.COLOR);
      this.runtime.renderer.setBackgroundColor(e.r / 255, e.g / 255, e.b / 255);
    } else {
      e = s.toString(A.COLOR);
      e = e.startsWith("#") ? e.slice(1) : e;
      this.runtime.renderer.setBackgroundColor(
        parseInt(e.slice(0, 2), 16) / 255,
        parseInt(e.slice(2, 4), 16) / 255,
        parseInt(e.slice(4, 6), 16) / 255,
        e.length === 8 ? parseInt(e.slice(6, 8), 16) / 255 : 1,
      );
    }
  }
  getBackgroundColor() {
    const A = this.runtime.renderer._backgroundColor3b;
    const e = {
      r: Math.round(s.toNumber(A[0])),
      g: Math.round(s.toNumber(A[1])),
      b: Math.round(s.toNumber(A[2])),
    };
    return a.rgbToHex(e);
  }
  pauseScript(A, e) {
    const t = s.toString(A.NAME);
    const n = e.stackFrame.pausedScript;
    if (n) {
      if (n in this.pausedScripts) {
        e.yield();
      }
    } else {
      this.pausedScripts[t] = true;
      e.stackFrame.pausedScript = t;
      e.yield();
    }
  }
  unpauseScript(A) {
    const e = s.toString(A.NAME);
    if (e in this.pausedScripts) {
      delete this.pausedScripts[e];
    }
  }
  isScriptPaused(A) {
    return s.toString(A.NAME) in this.pausedScripts;
  }
  setMaxFrameRate(A) {
    let e = s.toNumber(A.FRAMERATE);
    this.runtime.setFramerate(e);
  }
  deleteSprite(A) {
    const e = this.runtime.getSpriteTargetByName(A.NAME);
    if (e) {
      vm.deleteSpriteInternal(e.id);
    }
  }
  getDataOption(A, e) {
    switch (A.OPTION) {
      case "sprite": {
        const e = this.runtime.targets
          .filter((A) => A.isOriginal)
          .filter((e) => e.sprite.name === A.NAME)[0];
        if (e) {
          return new Promise((A) => {
            vm.exportSprite(e.id)
              .then((e) => {
                e.arrayBuffer()
                  .then((e) => {
                    const t = o.bufferToArray(e);
                    const n = JSON.stringify(t);
                    A(n);
                  })
                  .catch(() => A("[]"));
              })
              .catch(() => A("[]"));
          });
        } else {
          return "[]";
        }
      }
      case "costume": {
        const t = e.target.getCostumes();
        const n = e.target.getCostumeIndexByName(A.NAME);
        if (!t[n]) {
          return "[]";
        }
        const i = t[n].asset.data;
        const r = o.bufferToArray(i.buffer);
        return JSON.stringify(r);
      }
      case "sound": {
        const t = e.target.getSounds();
        const n = this.getIndexOfSound(A, e) - 1;
        if (!t[n]) {
          return "[]";
        }
        const i = t[n].asset.data;
        const r = o.bufferToArray(i.buffer);
        return JSON.stringify(r);
      }
      default:
        return "[]";
    }
  }
  getDataUriOption(A, e) {
    switch (A.OPTION) {
      case "sprite": {
        const e = this.runtime.targets
          .filter((A) => A.isOriginal)
          .filter((e) => e.sprite.name === A.NAME)[0];
        if (e) {
          return new Promise((A) => {
            vm.exportSprite(e.id)
              .then((e) => {
                const t = new FileReader();
                t.onload = () => A(t.result);
                t.onerror = () => A("");
                t.onabort = () => A("");
                t.readAsDataURL(e);
              })
              .catch(() => A(""));
          });
        } else {
          return "";
        }
      }
      case "costume": {
        const t = e.target.getCostumes();
        const n = e.target.getCostumeIndexByName(A.NAME);
        if (!t[n]) {
          return "";
        }
        return t[n].asset.encodeDataURI();
      }
      case "sound": {
        const t = e.target.getSounds();
        const n = this.getIndexOfSound(A, e) - 1;
        if (!t[n]) {
          return "";
        }
        return t[n].asset.encodeDataURI();
      }
      default:
        return "";
    }
  }
  getAllSprites() {
    return JSON.stringify(
      this.runtime.targets
        .filter((A) => A.isOriginal && !A.isStage)
        .map((A) => A.sprite.name),
    );
  }
  getAllCostumes(A, e) {
    const t = e.target.getCostumes();
    return JSON.stringify(t.map((A) => A.name));
  }
  getAllSounds(A, e) {
    const t = e.target.getSounds();
    return JSON.stringify(t.map((A) => A.name));
  }
  getAllFonts() {
    const A = this.runtime.fontManager.getFonts();
    return JSON.stringify(A.map((A) => A.name));
  }
  loadProjectDataUrl(A) {
    const e = s.toString(A.URL);
    if (
      typeof ScratchBlocks == "undefined" ||
      confirm(
        "Runtime Extension - Editor: Are you sure you want to load a new project?\nEverything in the current project will be permanently deleted.",
      )
    ) {
      console.log("Loading project from custom source...");
      fetch(e)
        .then((A) => A.arrayBuffer())
        .then((A) => vm.loadProject(A))
        .then(() => {
          console.log("Loaded project!");
          vm.greenFlag();
        })
        .catch((A) => {
          console.log("Error loading custom project;", A);
        });
    }
  }
  getProjectDataUrl() {
    return new Promise((A) => {
      const e = "data:application/octet-stream;base64,";
      vm.saveProjectSb3()
        .then((t) => {
          const n = new FileReader();
          n.onload = () => {
            A(n.result);
          };
          n.onerror = () => {
            A(e);
          };
          n.readAsDataURL(t);
        })
        .catch(() => {
          A(e);
        });
    });
  }
  getAllVariables(A, e) {
    switch (A.ALLSCOPE) {
      case "for all sprites": {
        const A = this.runtime.getTargetForStage();
        if (!A) {
          return "[]";
        }
        const e = A.variables;
        if (e) {
          return JSON.stringify(
            Object.values(e)
              .filter((A) => A.type !== "list")
              .map((A) => A.name),
          );
        } else {
          return "[]";
        }
      }
      case "in every sprite": {
        const A = this.runtime.targets;
        if (!A) {
          return "[]";
        }
        const e = A.filter((A) => A.isOriginal).map((A) => A.variables);
        if (e) {
          return JSON.stringify(
            e
              .map((A) => Object.values(A))
              .map((A) => A.filter((A) => A.type !== "list").map((A) => A.name))
              .flat(1),
          );
        } else {
          return "[]";
        }
      }
      case "in this sprite": {
        const A = e.target;
        if (!A) {
          return "[]";
        }
        const t = A.variables;
        if (t) {
          return JSON.stringify(
            Object.values(t)
              .filter((A) => A.type !== "list")
              .map((A) => A.name),
          );
        } else {
          return "[]";
        }
      }
      case "in the cloud": {
        const A = this.runtime.getTargetForStage();
        if (!A) {
          return "[]";
        }
        const e = A.variables;
        if (e) {
          return JSON.stringify(
            Object.values(e)
              .filter((A) => A.type !== "list")
              .filter((A) => A.isCloud === true)
              .map((A) => A.name),
          );
        } else {
          return "[]";
        }
      }
      default:
        return "[]";
    }
  }
  getAllLists(A, e) {
    switch (A.ALLSCOPE) {
      case "for all sprites": {
        const A = this.runtime.getTargetForStage();
        if (!A) {
          return "[]";
        }
        const e = A.variables;
        if (e) {
          return JSON.stringify(
            Object.values(e)
              .filter((A) => A.type === "list")
              .map((A) => A.name),
          );
        } else {
          return "[]";
        }
      }
      case "in every sprite": {
        const A = this.runtime.targets;
        if (!A) {
          return "[]";
        }
        const e = A.filter((A) => A.isOriginal).map((A) => A.variables);
        if (e) {
          return JSON.stringify(
            e
              .map((A) => Object.values(A))
              .map((A) => A.filter((A) => A.type === "list").map((A) => A.name))
              .flat(1),
          );
        } else {
          return "[]";
        }
      }
      case "in this sprite": {
        const A = e.target;
        if (!A) {
          return "[]";
        }
        const t = A.variables;
        if (t) {
          return JSON.stringify(
            Object.values(t)
              .filter((A) => A.type === "list")
              .map((A) => A.name),
          );
        } else {
          return "[]";
        }
      }
      default:
        return "[]";
    }
  }
  getFrameRate() {
    return c;
  }
  addSoundUrl(A, e) {
    const t = e.target.id;
    return new Promise((e) => {
      fetch(A.URL)
        .then((A) => A.arrayBuffer())
        .then((n) => {
          const i = this.runtime.storage;
          const r = new i.Asset(
            i.AssetType.Sound,
            null,
            i.DataFormat.MP3,
            new Uint8Array(n),
            true,
          );
          e(
            vm.addSound(
              {
                md5: r.assetId + "." + r.dataFormat,
                asset: r,
                name: A.NAME,
              },
              t,
            ),
          );
        })
        .catch(e);
    });
  }
  addSpriteUrl(A) {
    return new Promise((e) => {
      fetch(A.URL)
        .then((A) => {
          A.arrayBuffer()
            .then((A) => {
              vm.addSprite(A).finally(e);
            })
            .catch(e);
        })
        .catch(e);
    });
  }
  variables_createVariable(A, e) {
    const t = A.NAME;
    switch (A.SCOPE) {
      case "all sprites":
        return this.runtime.createNewGlobalVariable(t);
      case "this sprite":
        return e.target.createVariable(this._generateScratchId(), t, "");
    }
  }
  variables_createCloudVariable(A) {
    const e = `☁ ${A.NAME}`;
    const t = this.runtime.getTargetForStage();
    if (!t) {
      return;
    }
    const n = this._generateScratchId();
    t.createVariable(n, e, "", true);
  }
  variables_createList(A, e) {
    const t = A.NAME;
    switch (A.SCOPE) {
      case "all sprites":
        return this.runtime.createNewGlobalVariable(t, null, "list");
      case "this sprite":
        return e.target.createVariable(this._generateScratchId(), t, "list");
    }
  }
  variables_getVariable(A, e) {
    const t = A.NAME;
    let n;
    let i = false;
    if (A.SCOPE === "all sprites") {
      n = this.runtime.getTargetForStage();
    } else if (A.SCOPE === "this sprite") {
      n = e.target;
    } else {
      if (A.SCOPE !== "cloud") {
        return "";
      }
      n = this.runtime.getTargetForStage();
      i = true;
    }
    const r = Object.values(n.variables)
      .filter((A) => A.type !== "list")
      .filter((A) =>
        A.isCloud ? String(A.name).replace("☁ ", "") === t : !i && A.name === t,
      );
    if (!r) {
      return "";
    }
    const o = r[0];
    if (o) {
      return o.value;
    } else {
      return "";
    }
  }
  variables_getList(A, e) {
    const t = A.NAME;
    let n;
    if (A.SCOPE === "all sprites") {
      n = this.runtime.getTargetForStage();
    } else {
      if (A.SCOPE !== "this sprite") {
        return "[]";
      }
      n = e.target;
    }
    const i = Object.values(n.variables)
      .filter((A) => A.type === "list")
      .filter((A) => A.name === t);
    if (!i) {
      return "[]";
    }
    const r = i[0];
    if (r) {
      return JSON.stringify(r.value);
    } else {
      return "[]";
    }
  }
  variables_deleteVariable(A, e) {
    const t = A.NAME;
    let n;
    let i = false;
    if (A.SCOPE === "all sprites") {
      n = this.runtime.getTargetForStage();
    } else if (A.SCOPE === "this sprite") {
      n = e.target;
    } else {
      if (A.SCOPE !== "cloud") {
        return;
      }
      n = this.runtime.getTargetForStage();
      i = true;
    }
    const r = Object.values(n.variables)
      .filter((A) => A.type !== "list")
      .filter((A) =>
        A.isCloud ? String(A.name).replace("☁ ", "") === t : !i && A.name === t,
      );
    if (!r) {
      return;
    }
    const o = r[0];
    if (o) {
      return n.deleteVariable(o.id);
    } else {
      return undefined;
    }
  }
  variables_deleteList(A, e) {
    const t = A.NAME;
    let n;
    if (A.SCOPE === "all sprites") {
      n = this.runtime.getTargetForStage();
    } else {
      if (A.SCOPE !== "this sprite") {
        return;
      }
      n = e.target;
    }
    const i = Object.values(n.variables)
      .filter((A) => A.type === "list")
      .filter((A) => A.name === t);
    if (!i) {
      return;
    }
    const r = i[0];
    if (r) {
      return n.deleteVariable(r.id);
    } else {
      return undefined;
    }
  }
  variables_existsVariable(A, e) {
    const t = A.NAME;
    let n;
    let i = false;
    if (A.SCOPE === "all sprites") {
      n = this.runtime.getTargetForStage();
    } else if (A.SCOPE === "this sprite") {
      n = e.target;
    } else {
      if (A.SCOPE !== "cloud") {
        return false;
      }
      n = this.runtime.getTargetForStage();
      i = true;
    }
    const r = Object.values(n.variables)
      .filter((A) => A.type !== "list")
      .filter((A) =>
        A.isCloud ? String(A.name).replace("☁ ", "") === t : !i && A.name === t,
      );
    if (!r) {
      return false;
    }
    return !!r[0];
  }
  variables_existsList(A, e) {
    const t = A.NAME;
    let n;
    if (A.SCOPE === "all sprites") {
      n = this.runtime.getTargetForStage();
    } else {
      if (A.SCOPE !== "this sprite") {
        return false;
      }
      n = e.target;
    }
    const i = Object.values(n.variables)
      .filter((A) => A.type === "list")
      .filter((A) => A.name === t);
    if (!i) {
      return false;
    }
    return !!i[0];
  }
};
