/**
 * @file penguinmod-compositing-ext.js
 * @tier extensions
 * @origin webpack module 417.js (webcrack-extracted)
 *
 * PenguinMod canvas compositing extension. Exposes all 26 globalCompositeOperation blend modes, CSS filters, fonts and shadows as Scratch blocks.
 */
import n from "./scratch-block-types.js";
import i from "./scratch-argument-types.js";
import r from "../reverse-engineering/attempt2/webcrack-out/418.js";
import o from "../reverse-engineering/attempt2/webcrack-out/9.js";
import "../reverse-engineering/attempt2/webcrack-out/6.js";

const s = "https://studio.penguinmod.com/favicon.ico";
const a = [
  [
    "compositing method",
    "globalCompositeOperation",
    [
      ["source over", "source-over"],
      ["source in", "source-in"],
      ["source out", "source-out"],
      ["source atop", "source-atop"],
      ["destination over", "destination-over"],
      ["destination in", "destination-in"],
      ["destination out", "destination-out"],
      ["destination atop", "destination-atop"],
      ["lighter", "lighter"],
      ["copy", "copy"],
      ["xor", "xor"],
      ["multiply", "multiply"],
      ["screen", "screen"],
      ["overlay", "overlay"],
      ["darken", "darken"],
      ["lighten", "lighten"],
      ["color dodge", "color-dodge"],
      ["color burn", "color-burn"],
      ["hard light", "hard-light"],
      ["soft light", "soft-light"],
      ["difference", "difference"],
      ["exclusion", "exclusion"],
      ["hue", "hue"],
      ["saturation", "saturation"],
      ["color", "color"],
      ["luminosity", "luminosity"],
    ],
    "source-over",
  ],
  ["CSS filter", "filter", i.STRING, "none"],
  ["font", "font", i.STRING, ""],
  [
    "font kerning method",
    "fontKerning",
    [
      ["browser defined", "auto"],
      ["font defined", "normal"],
      ["none", "none"],
    ],
    "normal",
  ],
  [
    "font stretch",
    "fontStretch",
    [
      ["ultra condensed", "ultra-condensed"],
      ["extra condensed", "extra-condensed"],
      ["condensed", "condensed"],
      ["normal", "normal"],
      ["semi expanded", "semi-expanded"],
      ["expanded", "expanded"],
      ["extra expanded", "extra-expanded"],
      ["ultra expanded", "ultra-expanded"],
    ],
    "normal",
  ],
  [
    "font case sizing",
    "fontVariantCaps",
    [
      ["normal", "normal"],
      ["uni-case", "unicase"],
      ["titling-case", "titling-caps"],
      ["smaller uppercase", "small-caps"],
      ["smaller cased characters", "all-small-caps"],
      ["petite uppercase", "petite-caps"],
      ["petite cased characters", "all-petite-caps"],
    ],
    "normal",
  ],
  ["transparency", "globalAlpha", i.NUMBER, "0"],
  ["image smoothing", "imageSmoothingEnabled", i.BOOLEAN, ""],
  [
    "image smoothing quality",
    "imageSmoothingQuality",
    [
      ["low", "low"],
      ["medium", "medium"],
      ["high", "high"],
    ],
    "low",
  ],
  ["letter spacing", "letterSpacing", i.NUMBER, "0"],
  [
    "line cap shape",
    "lineCap",
    [
      ["sharp", "butt"],
      ["round", "round"],
      ["square", "square"],
    ],
    "butt",
  ],
  ["line dash offset", "lineDashOffset", i.NUMBER, "0"],
  [
    "line join shape",
    "lineJoin",
    [
      ["round", "round"],
      ["beveled", "bevel"],
      ["sharp", "miter"],
    ],
    "miter",
  ],
  ["line size", "lineWidth", i.NUMBER, "1"],
  ["sharp line join limit", "miterLimit", i.NUMBER, "10"],
  ["shadow blur", "shadowBlur", i.NUMBER, "0"],
  ["shadow color", "shadowColor", i.COLOR, null],
  ["shadow X offset", "shadowOffsetX", i.NUMBER, "0"],
  ["shadow Y offset", "shadowOffsetY", i.NUMBER, "0"],
  ["line color", "strokeStyle", i.COLOR, null],
  [
    "text horizontal alignment",
    "textAlign",
    [
      ["start", "start"],
      ["left", "left"],
      ["center", "center"],
      ["right", "right"],
      ["end", "end"],
    ],
    "start",
  ],
  [
    "text vertical alignment",
    "textBaseline",
    [
      ["top", "top"],
      ["hanging", "hanging"],
      ["middle", "middle"],
      ["alphabetic", "alphabetic"],
      ["ideographic", "ideographic"],
      ["bottom", "bottom"],
    ],
    "alphabetic",
  ],
  [
    "text rendering optimisation",
    "textRendering",
    [
      ["auto", "auto"],
      ["render speed", "optimizeSpeed"],
      ["legibility", "optimizeLegibility"],
      ["geometric precision", "geometricPrecision"],
    ],
    "auto",
  ],
  ["word spacing", "wordSpacing", i.NUMBER, "0"],
];
export default class {
  constructor(A) {
    this.runtime = A;
    this.lastVars = [];
    this.preloadedImages = {};
    this.propList = [];
    this.sbInfo = {};
    for (const A of a) {
      this.propList.push(A.slice(0, 2));
      const e = {
        isDummy: false,
        default: A[3],
        type: A[2],
      };
      switch (A[2]) {
        case i.STRING:
          e.shadow = "text";
          break;
        case i.NUMBER:
          e.shadow = "math_number";
          break;
        case i.BOOLEAN:
          e.check = "Boolean";
          e.shadow = "checkbox";
          break;
        case i.COLOR:
          e.shadow = "colour_picker";
          break;
        default:
          e.isDummy = true;
          e.options = A[2];
      }
      this.sbInfo[A[1]] = e;
    }
    this.runtime.registerVariable("canvas", r);
    this.runtime.registerSerializer(
      r.customId,
      (A) => A.id,
      (A, e) => {
        let t = e.variables[A];
        if (!t) {
          for (const e of this.runtime.targets) {
            if (e.variables[A]) {
              t = e.variables[A];
              break;
            }
          }
        }
        return t;
      },
    );
    this.runtime.registerCompiledExtensionBlocks(
      "newCanvas",
      this.getCompileInfo(),
    );
    const e = (A) => {
      if (A === "canvas") {
        this.runtime.vm.emitWorkspaceUpdate();
      }
    };
    this.runtime.on("variableCreate", e);
    this.runtime.on("variableChange", e);
    this.runtime.on("variableDelete", e);
    let t = {};
    const n = () => {
      if (window.ScratchBlocks?.Blocks !== undefined) {
        this.runtime.vm.off("workspaceUpdate", n);
        Object.defineProperty(ScratchBlocks.Blocks, "newCanvas_setProperty", {
          set: (A) => {
            this._implementSBInfo(A);
            t = A;
          },
          get: () => t,
        });
      }
    };
    this.runtime.vm.on("workspaceUpdate", n);
    n();
  }
  orderCategoryBlocks(A) {
    const e = A[0];
    const t = A[1];
    const n = [e];
    delete A[0];
    delete A[1];
    const i = this.runtime.getTargetForStage();
    const r = this.runtime.vm.editingTarget;
    const o = Object.values(i.variables)
      .filter((A) => A.type === "canvas")
      .map((A) => A.toToolboxDefault("canvas"))
      .map((A) => t.replace("></block>", `>${A}</block>`));
    const s = Object.values(r.variables)
      .filter((A) => A.type === "canvas")
      .map((A) => A.toToolboxDefault("canvas"))
      .map((A) => t.replace("></block>", `>${A}</block>`));
    if (o.length) {
      n.push('<label text="Canvases for all sprites"></label>');
      n.push(...o);
    }
    if (s.length && r.id !== i.id) {
      n.push('<label text="Canvases for this sprite"></label>');
      n.push(...s);
    }
    if (o.length || s.length) {
      n.push(...A);
    }
    return n;
  }
  _implementSBInfo(A) {
    const e = this.sbInfo;
    A.renderInput = function (A) {
      var t;
      var n;
      A ||= this.getFieldValue("prop");
      const i = this.getInput("value");
      const r =
        i.type !== ScratchBlocks.DUMMY_INPUT &&
        ((t = i.connection.targetBlock()) === null ||
          t === undefined ||
          (n = t.isShadow) === null ||
          n === undefined ||
          !n.call(t));
      const o = e[A];
      if (this.lastItem === A || (r && !o.isDummy)) {
        return;
      }
      this.removeInput("value");
      if (o.isDummy) {
        const A = this.appendDummyInput("value");
        const e = new ScratchBlocks.FieldDropdown(o.options);
        A.appendField(e, "value");
        e.setValue(o.default);
        return;
      }
      const s = this.appendValueInput("value");
      s.setCheck(o.check);
      if (o.shadow && !this.isInsertionMarker()) {
        const A = this.workspace.newBlock(o.shadow);
        A.setShadow(true);
        A.initSvg();
        A.inputList[0].fieldRow[0].setValue(o.default);
        s.connection.connect(A.outputConnection);
        A.render(false);
      }
    };
    const t = A.init;
    A.init = function () {
      t.apply(this);
      this.appendDummyInput("value");
      this.getField("prop").setValidator((A) => {
        this.renderInput(A);
        return A;
      });
      this.renderInput();
    };
  }
  getInfo() {
    return {
      id: "newCanvas",
      name: "HTML Canvas",
      color1: "#0069c2",
      isDynamic: true,
      orderBlocks: this.orderCategoryBlocks.bind(this),
      blocks: [
        {
          opcode: "createNewCanvas",
          blockType: n.BUTTON,
          text: "Make a Canvas",
        },
        {
          opcode: "canvasGetter",
          blockType: n.REPORTER,
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
          text: "[canvas]",
        },
        {
          blockType: n.LABEL,
          text: "Utilizing",
        },
        {
          opcode: "putOffSprite",
          blockType: n.COMMAND,
          text: "show this sprite",
        },
        {
          opcode: "putOntoSprite",
          blockType: n.COMMAND,
          text: "show canvas [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "getDataURI",
          blockType: n.REPORTER,
          text: "get data URL of [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "getWidthOfCanvas",
          blockType: n.REPORTER,
          text: "get width of [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "getHeightOfCanvas",
          blockType: n.REPORTER,
          text: "get height of [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          blockType: n.LABEL,
          text: "Stylizing",
        },
        {
          opcode: "setSize",
          text: "set width: [width] height: [height] of [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
            width: {
              type: i.NUMBER,
              defaultValue: this.runtime.stageWidth,
            },
            height: {
              type: i.NUMBER,
              defaultValue: this.runtime.stageHeight,
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "setProperty",
          text: "set [prop] of [canvas] to ",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
            prop: {
              type: i.STRING,
              menu: "canvasProps",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "getProperty",
          text: "get [prop] of [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
            prop: {
              type: i.STRING,
              menu: "canvasProps",
            },
          },
          blockType: n.REPORTER,
        },
        {
          opcode: "dash",
          blockType: n.COMMAND,
          text: "set line dash to [dashing] in [canvas]",
          arguments: {
            dashing: {
              type: i.STRING,
              defaultValue: "[10, 10]",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          blockType: n.LABEL,
          text: "Canvas Reseting",
        },
        {
          opcode: "clearCanvas",
          text: "clear canvas [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "clearAria",
          text: "clear area at x: [x] y: [y] with width: [width] height: [height] on [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
            x: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            width: {
              type: i.NUMBER,
              defaultValue: this.runtime.stageWidth,
            },
            height: {
              type: i.NUMBER,
              defaultValue: this.runtime.stageHeight,
            },
          },
          blockType: n.COMMAND,
        },
        {
          blockType: n.LABEL,
          text: "Simple Drawing",
        },
        {
          opcode: "drawRect",
          text: "draw rectangle at x: [x] y: [y] with width: [width] height: [height] on [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
            x: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            width: {
              type: i.NUMBER,
              defaultValue: this.runtime.stageWidth,
            },
            height: {
              type: i.NUMBER,
              defaultValue: this.runtime.stageHeight,
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "outlineRect",
          text: "draw rectangle outline at x: [x] y: [y] with width: [width] height: [height] on [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
            x: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            width: {
              type: i.NUMBER,
              defaultValue: this.runtime.stageWidth,
            },
            height: {
              type: i.NUMBER,
              defaultValue: this.runtime.stageHeight,
            },
          },
          blockType: n.COMMAND,
        },
        "---",
        {
          opcode: "drawText",
          text: "draw text [text] at [x] [y] onto [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
            text: {
              type: i.STRING,
              defaultValue: "photos printed",
            },
            x: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "drawTextWithCap",
          text: "draw text [text] at [x] [y] with size cap [cap] onto [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
            text: {
              type: i.STRING,
              defaultValue: "photos printed",
            },
            x: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            cap: {
              type: i.NUMBER,
              defauleValue: "10",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "outlineText",
          text: "draw text outline for [text] at [x] [y] onto [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
            text: {
              type: i.STRING,
              defaultValue: "photos printed",
            },
            x: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "outlineTextWithCap",
          text: "draw text outline for [text] at [x] [y] with size cap [cap] onto [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
            text: {
              type: i.STRING,
              defaultValue: "photos printed",
            },
            x: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            cap: {
              type: i.NUMBER,
              defauleValue: "10",
            },
          },
          blockType: n.COMMAND,
        },
        {
          opcode: "getDrawnWidthOfText",
          blockType: n.REPORTER,
          text: "get [dimension] of text [text] when drawn to [canvas]",
          arguments: {
            dimension: {
              type: i.STRING,
              menu: "textDimension",
            },
            text: {
              type: i.STRING,
              defaultValue: "bogos binted",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          blockType: n.LABEL,
          text: "Image Drawing",
        },
        {
          opcode: "preloadUriImage",
          blockType: n.COMMAND,
          text: "preload image [URI] as [NAME]",
          arguments: {
            URI: {
              type: i.STRING,
              exemptFromNormalization: true,
              defaultValue: s,
            },
            NAME: {
              type: i.STRING,
              defaultValue: "preloaded image",
            },
          },
        },
        {
          opcode: "unloadUriImage",
          blockType: n.COMMAND,
          text: "unload image [NAME]",
          arguments: {
            NAME: {
              type: i.STRING,
              defaultValue: "preloaded image",
            },
          },
        },
        {
          opcode: "getWidthOfPreloaded",
          blockType: n.REPORTER,
          text: "get width of [name]",
          arguments: {
            name: {
              type: i.STRING,
              defaultValue: "preloaded image",
            },
          },
        },
        {
          opcode: "getHeightOfPreloaded",
          blockType: n.REPORTER,
          text: "get height of [name]",
          arguments: {
            name: {
              type: i.STRING,
              defaultValue: "preloaded image",
            },
          },
        },
        {
          opcode: "drawUriImage",
          blockType: n.COMMAND,
          text: "draw image [URI] at x:[X] y:[Y] onto canvas [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
            URI: {
              type: i.STRING,
              exemptFromNormalization: true,
              defaultValue: s,
            },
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
          opcode: "drawUriImageWHR",
          blockType: n.COMMAND,
          text: "draw image [URI] at x:[X] y:[Y] width:[WIDTH] height:[HEIGHT] pointed at: [ROTATE] onto canvas [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
            URI: {
              type: i.STRING,
              exemptFromNormalization: true,
              defaultValue: s,
            },
            X: {
              type: i.NUMBER,
              defaultValue: 0,
            },
            Y: {
              type: i.NUMBER,
              defaultValue: 0,
            },
            WIDTH: {
              type: i.NUMBER,
              defaultValue: 64,
            },
            HEIGHT: {
              type: i.NUMBER,
              defaultValue: 64,
            },
            ROTATE: {
              type: i.ANGLE,
              defaultValue: 90,
            },
          },
        },
        {
          opcode: "drawUriImageWHCX1Y1X2Y2R",
          blockType: n.COMMAND,
          text: "draw image [URI] at x:[X] y:[Y] width:[WIDTH] height:[HEIGHT] cropping from x:[CROPX] y:[CROPY] width:[CROPW] height:[CROPH] pointed at: [ROTATE] onto canvas [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
            URI: {
              type: i.STRING,
              exemptFromNormalization: true,
              defaultValue: s,
            },
            X: {
              type: i.NUMBER,
              defaultValue: 0,
            },
            Y: {
              type: i.NUMBER,
              defaultValue: 0,
            },
            WIDTH: {
              type: i.NUMBER,
              defaultValue: 64,
            },
            HEIGHT: {
              type: i.NUMBER,
              defaultValue: 64,
            },
            CROPX: {
              type: i.NUMBER,
              defaultValue: 0,
            },
            CROPY: {
              type: i.NUMBER,
              defaultValue: 0,
            },
            CROPW: {
              type: i.NUMBER,
              defaultValue: 100,
            },
            CROPH: {
              type: i.NUMBER,
              defaultValue: 100,
            },
            ROTATE: {
              type: i.ANGLE,
              defaultValue: 90,
            },
          },
        },
        {
          blockType: n.LABEL,
          text: "Path Drawing",
        },
        {
          opcode: "beginPath",
          blockType: n.COMMAND,
          text: "begin path drawing on [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "moveTo",
          blockType: n.COMMAND,
          text: "move pen to x:[x] y:[y] on [canvas]",
          arguments: {
            x: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "lineTo",
          blockType: n.COMMAND,
          text: "add line going to x:[x] y:[y] on [canvas]",
          arguments: {
            x: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "arcTo",
          blockType: n.COMMAND,
          text: "add arc going to x:[x] y:[y] on [canvas] with control points [controlPoints] and radius [radius]",
          arguments: {
            x: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            controlPoints: {
              type: i.POLYGON,
              nodes: 2,
            },
            radius: {
              type: i.NUMBER,
              defaultValue: "10",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        "---",
        {
          opcode: "addRect",
          blockType: n.COMMAND,
          text: "add a rectangle at x:[x] y:[y] with width:[width] height:[height] to [canvas]",
          arguments: {
            x: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            width: {
              type: i.NUMBER,
              defaultValue: 10,
            },
            height: {
              type: i.NUMBER,
              defaultValue: 10,
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "addEllipse",
          blockType: n.COMMAND,
          text: "add a ellipse at x:[x] y:[y] with width:[width] height:[height] pointed towards [dir] to [canvas]",
          arguments: {
            x: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            width: {
              type: i.NUMBER,
              defaultValue: 10,
            },
            height: {
              type: i.NUMBER,
              defaultValue: 10,
            },
            dir: {
              type: i.ANGLE,
              defaultValue: 90,
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "addEllipseStartStop",
          blockType: n.COMMAND,
          text: "add a ellipse with starting rotation [start] and ending rotation [end] at x:[x] y:[y] with width:[width] height:[height] pointed towards [dir] to [canvas]",
          arguments: {
            x: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            width: {
              type: i.NUMBER,
              defaultValue: 10,
            },
            height: {
              type: i.NUMBER,
              defaultValue: 10,
            },
            start: {
              type: i.NUMBER,
              defaultValue: "0",
            },
            end: {
              type: i.NUMBER,
              defaultValue: "360",
            },
            dir: {
              type: i.ANGLE,
              defaultValue: 90,
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        "---",
        {
          opcode: "closePath",
          blockType: n.COMMAND,
          text: "close current path in [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "stroke",
          blockType: n.COMMAND,
          text: "draw outline for current path in [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "fill",
          blockType: n.COMMAND,
          text: "draw fill for current path in [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          blockType: n.LABEL,
          text: "Transforms",
        },
        {
          opcode: "resetTransform",
          blockType: n.COMMAND,
          text: "clear transform in [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "saveTransform",
          blockType: n.COMMAND,
          text: "save [canvas]'s transform",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "restoreTransform",
          blockType: n.COMMAND,
          text: "reset to [canvas]'s saved transform",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        "---",
        {
          opcode: "turnRotationLeft",
          blockType: n.COMMAND,
          text: "turn left [degrees] in [canvas]",
          arguments: {
            degrees: {
              type: i.NUMBER,
              defaultValue: "90",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "turnRotationRight",
          blockType: n.COMMAND,
          text: "turn right [degrees] in [canvas]",
          arguments: {
            degrees: {
              type: i.NUMBER,
              defaultValue: "90",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "setRotation",
          blockType: n.COMMAND,
          text: "set rotation to [degrees] in [canvas]",
          arguments: {
            degrees: {
              type: i.ANGLE,
              defaultValue: "90",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        "---",
        {
          opcode: "setTranslateXY",
          blockType: n.COMMAND,
          text: "set translation X: [x] Y: [y] on [canvas]",
          arguments: {
            x: {
              type: i.NUMBER,
              defaultValue: "10",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "10",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "changeTranslateXY",
          blockType: n.COMMAND,
          text: "change translation X: [x] Y: [y] on [canvas]",
          arguments: {
            x: {
              type: i.NUMBER,
              defaultValue: "10",
            },
            y: {
              type: i.NUMBER,
              defaultValue: "10",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        "---",
        {
          opcode: "changeTranslateX",
          blockType: n.COMMAND,
          text: "change X translation by [amount] on [canvas]",
          arguments: {
            amount: {
              type: i.NUMBER,
              defaultValue: "10",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "setTranslateX",
          blockType: n.COMMAND,
          text: "set X translation to [amount] on [canvas]",
          arguments: {
            amount: {
              type: i.NUMBER,
              defaultValue: "50",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "changeTranslateY",
          blockType: n.COMMAND,
          text: "change Y translation by [amount] on [canvas]",
          arguments: {
            amount: {
              type: i.NUMBER,
              defaultValue: "10",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "setTranslateY",
          blockType: n.COMMAND,
          text: "set Y translation by [amount] on [canvas]",
          arguments: {
            amount: {
              type: i.NUMBER,
              defaultValue: "50",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        "---",
        {
          opcode: "changeScaleXY",
          blockType: n.COMMAND,
          text: "change scale by [percent]% on [canvas]",
          arguments: {
            percent: {
              type: i.NUMBER,
              defaultValue: "10",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "setScaleXY",
          blockType: n.COMMAND,
          text: "set scale to [percent]% on [canvas]",
          arguments: {
            percent: {
              type: i.NUMBER,
              defaultValue: "50",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "changeScaleX",
          blockType: n.COMMAND,
          text: "change X scale by [percent]% on [canvas]",
          arguments: {
            percent: {
              type: i.NUMBER,
              defaultValue: "10",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "setScaleX",
          blockType: n.COMMAND,
          text: "set X scale to [percent]% on [canvas]",
          arguments: {
            percent: {
              type: i.NUMBER,
              defaultValue: "50",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "changeScaleY",
          blockType: n.COMMAND,
          text: "change Y scale by [percent]% on [canvas]",
          arguments: {
            percent: {
              type: i.NUMBER,
              defaultValue: "50",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "setScaleY",
          blockType: n.COMMAND,
          text: "set Y scale to [percent]% on [canvas]",
          arguments: {
            percent: {
              type: i.NUMBER,
              defaultValue: "50",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        "---",
        {
          opcode: "loadTransform",
          blockType: n.COMMAND,
          text: "set new transform [transform] on [canvas]",
          arguments: {
            transform: {
              type: i.STRING,
              defaultValue: "[1, 0, 0, 1, 0, 0]",
            },
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
        {
          opcode: "getTransform",
          blockType: n.REPORTER,
          text: "get current transform in [canvas]",
          arguments: {
            canvas: {
              type: i.STRING,
              menu: "canvas",
            },
          },
        },
      ],
      menus: {
        textDimension: {
          items: [
            "width",
            "height",
            ["bounding box left", "actualBoundingBoxLeft"],
            ["bounding box right", "actualBoundingBoxRight"],
            ["bounding box ascent", "actualBoundingBoxAscent"],
            ["bounding box descent", "actualBoundingBoxDescent"],
            ["font bounding box ascent", "fontBoundingBoxAscent"],
            ["font bounding box descent", "fontBoundingBoxDescent"],
          ],
        },
        canvas: {
          variableType: "canvas",
        },
        canvasProps: {
          items: this.propList,
        },
      },
    };
  }
  createNewCanvas() {
    ScratchBlocks.prompt(
      "New Canvas name:",
      "",
      (A, e, t) => {
        let n = t.scope;
        if (
          !(A = ScratchBlocks.Variables.validateScalarVarOrListName_(
            A,
            ScratchBlocks.getMainWorkspace(),
            e,
            false,
            "canvas",
            'A Canvas named "%1" already exists.',
          ))
        ) {
          return;
        }
        (n
          ? this.runtime.getTargetForStage()
          : this.runtime.vm.editingTarget
        ).createVariable(o(), A, "canvas");
        this.runtime.vm.emitWorkspaceUpdate();
      },
      "New Canvas",
      "canvas",
    );
  }
  getCompileInfo() {
    return {
      ir: {
        canvasGetter: (A, e) => ({
          kind: "input",
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        setSize: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
          width: A.descendInputOfBlock(e, "width"),
          height: A.descendInputOfBlock(e, "height"),
        }),
        setProperty: (A, e) => {
          var n;
          return {
            kind: "stack",
            isField: !!e.fields.value,
            prop: e.fields.prop.value,
            value:
              ((n = e.fields) === null ||
              n === undefined ||
              (n = n.value) === null ||
              n === undefined
                ? undefined
                : n.value) ?? A.descendInputOfBlock(e, "value"),
            canvas: A.descendVariable(e, "canvas", "canvas"),
          };
        },
        getProperty: (A, e) => ({
          kind: "input",
          prop: e.fields.prop.value,
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        dash: (A, e) => ({
          kind: "stack",
          dashing: A.descendInputOfBlock(e, "dashing"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        clearCanvas: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        clearAria: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
          x: A.descendInputOfBlock(e, "x"),
          y: A.descendInputOfBlock(e, "y"),
          width: A.descendInputOfBlock(e, "width"),
          height: A.descendInputOfBlock(e, "height"),
        }),
        drawText: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
          x: A.descendInputOfBlock(e, "x"),
          y: A.descendInputOfBlock(e, "y"),
          text: A.descendInputOfBlock(e, "text"),
        }),
        drawTextWithCap: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
          x: A.descendInputOfBlock(e, "x"),
          y: A.descendInputOfBlock(e, "y"),
          text: A.descendInputOfBlock(e, "text"),
          cap: A.descendInputOfBlock(e, "cap"),
        }),
        outlineText: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
          x: A.descendInputOfBlock(e, "x"),
          y: A.descendInputOfBlock(e, "y"),
          text: A.descendInputOfBlock(e, "text"),
        }),
        outlineTextWithCap: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
          x: A.descendInputOfBlock(e, "x"),
          y: A.descendInputOfBlock(e, "y"),
          text: A.descendInputOfBlock(e, "text"),
          cap: A.descendInputOfBlock(e, "cap"),
        }),
        drawRect: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
          x: A.descendInputOfBlock(e, "x"),
          y: A.descendInputOfBlock(e, "y"),
          width: A.descendInputOfBlock(e, "width"),
          height: A.descendInputOfBlock(e, "height"),
        }),
        outlineRect: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
          x: A.descendInputOfBlock(e, "x"),
          y: A.descendInputOfBlock(e, "y"),
          width: A.descendInputOfBlock(e, "width"),
          height: A.descendInputOfBlock(e, "height"),
        }),
        preloadUriImage: (A, e) => ({
          kind: "stack",
          URI: A.descendInputOfBlock(e, "URI"),
          NAME: A.descendInputOfBlock(e, "NAME"),
        }),
        unloadUriImage: (A, e) => ({
          kind: "stack",
          NAME: A.descendInputOfBlock(e, "NAME"),
        }),
        getWidthOfPreloaded: (A, e) => ({
          kind: "input",
          name: A.descendInputOfBlock(e, "name"),
        }),
        getHeightOfPreloaded: (A, e) => ({
          kind: "input",
          name: A.descendInputOfBlock(e, "name"),
        }),
        drawUriImage: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
          URI: A.descendInputOfBlock(e, "URI"),
          X: A.descendInputOfBlock(e, "X"),
          Y: A.descendInputOfBlock(e, "Y"),
        }),
        drawUriImageWHR: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
          URI: A.descendInputOfBlock(e, "URI"),
          X: A.descendInputOfBlock(e, "X"),
          Y: A.descendInputOfBlock(e, "Y"),
          WIDTH: A.descendInputOfBlock(e, "WIDTH"),
          HEIGHT: A.descendInputOfBlock(e, "HEIGHT"),
          ROTATE: A.descendInputOfBlock(e, "ROTATE"),
        }),
        drawUriImageWHCX1Y1X2Y2R: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
          URI: A.descendInputOfBlock(e, "URI"),
          X: A.descendInputOfBlock(e, "X"),
          Y: A.descendInputOfBlock(e, "Y"),
          WIDTH: A.descendInputOfBlock(e, "WIDTH"),
          HEIGHT: A.descendInputOfBlock(e, "HEIGHT"),
          CROPX: A.descendInputOfBlock(e, "CROPX"),
          CROPY: A.descendInputOfBlock(e, "CROPY"),
          CROPW: A.descendInputOfBlock(e, "CROPW"),
          CROPH: A.descendInputOfBlock(e, "CROPH"),
          ROTATE: A.descendInputOfBlock(e, "ROTATE"),
        }),
        getWidthOfCanvas: (A, e) => ({
          kind: "input",
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        getHeightOfCanvas: (A, e) => ({
          kind: "input",
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        beginPath: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        moveTo: (A, e) => ({
          kind: "stack",
          x: A.descendInputOfBlock(e, "x"),
          y: A.descendInputOfBlock(e, "y"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        lineTo: (A, e) => ({
          kind: "stack",
          x: A.descendInputOfBlock(e, "x"),
          y: A.descendInputOfBlock(e, "y"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        arcTo: (A, e) => ({
          kind: "stack",
          x: A.descendInputOfBlock(e, "x"),
          y: A.descendInputOfBlock(e, "y"),
          controlPoints: A.descendInputOfBlock(e, "controlPoints"),
          radius: A.descendInputOfBlock(e, "radius"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        addRect: (A, e) => ({
          kind: "stack",
          x: A.descendInputOfBlock(e, "x"),
          y: A.descendInputOfBlock(e, "y"),
          width: A.descendInputOfBlock(e, "width"),
          height: A.descendInputOfBlock(e, "height"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        addEllipse: (A, e) => ({
          kind: "stack",
          x: A.descendInputOfBlock(e, "x"),
          y: A.descendInputOfBlock(e, "y"),
          width: A.descendInputOfBlock(e, "width"),
          height: A.descendInputOfBlock(e, "height"),
          dir: A.descendInputOfBlock(e, "dir"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        addEllipseStartStop: (A, e) => ({
          kind: "stack",
          x: A.descendInputOfBlock(e, "x"),
          y: A.descendInputOfBlock(e, "y"),
          width: A.descendInputOfBlock(e, "width"),
          height: A.descendInputOfBlock(e, "height"),
          start: A.descendInputOfBlock(e, "start"),
          end: A.descendInputOfBlock(e, "end"),
          dir: A.descendInputOfBlock(e, "dir"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        stroke: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        fill: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        saveTransform: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        restoreTransform: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        turnRotationLeft: (A, e) => ({
          kind: "stack",
          degrees: A.descendInputOfBlock(e, "degrees"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        turnRotationRight: (A, e) => ({
          kind: "stack",
          degrees: A.descendInputOfBlock(e, "degrees"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        setRotation: (A, e) => ({
          kind: "stack",
          degrees: A.descendInputOfBlock(e, "degrees"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        setTranslateXY: (A, e) => ({
          kind: "stack",
          x: A.descendInputOfBlock(e, "x"),
          y: A.descendInputOfBlock(e, "y"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        changeTranslateXY: (A, e) => ({
          kind: "stack",
          x: A.descendInputOfBlock(e, "x"),
          y: A.descendInputOfBlock(e, "y"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        changeTranslateX: (A, e) => ({
          kind: "stack",
          x: A.descendInputOfBlock(e, "amount"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        setTranslateX: (A, e) => ({
          kind: "stack",
          x: A.descendInputOfBlock(e, "amount"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        changeTranslateY: (A, e) => ({
          kind: "stack",
          y: A.descendInputOfBlock(e, "amount"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        setTranslateY: (A, e) => ({
          kind: "stack",
          y: A.descendInputOfBlock(e, "amount"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        changeScaleXY: (A, e) => ({
          kind: "stack",
          scale: A.descendInputOfBlock(e, "percent"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        setScaleXY: (A, e) => ({
          kind: "stack",
          scale: A.descendInputOfBlock(e, "percent"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        changeScaleX: (A, e) => ({
          kind: "stack",
          scale: A.descendInputOfBlock(e, "percent"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        setScaleX: (A, e) => ({
          kind: "stack",
          scale: A.descendInputOfBlock(e, "percent"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        changeScaleY: (A, e) => ({
          kind: "stack",
          scale: A.descendInputOfBlock(e, "percent"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        setScaleY: (A, e) => ({
          kind: "stack",
          scale: A.descendInputOfBlock(e, "percent"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        resetTransform: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        loadTransform: (A, e) => ({
          kind: "stack",
          transform: A.descendInputOfBlock(e, "transform"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        getTransform: (A, e) => ({
          kind: "input",
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        putOffSprite: (A, e) => ({
          kind: "stack",
        }),
        putOntoSprite: (A, e) => ({
          kind: "stack",
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        getDataURI: (A, e) => ({
          kind: "input",
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
        getDrawnWidthOfText: (A, e) => ({
          kind: "input",
          prop: e.fields.dimension.value,
          text: A.descendInputOfBlock(e, "text"),
          canvas: A.descendVariable(e, "canvas", "canvas"),
        }),
      },
      js: {
        canvasGetter: (A, e, t) => {
          let n = t.TypedInput;
          let i = t.TYPE_UNKNOWN;
          return new n(e.referenceVariable(A.canvas), i);
        },
        setSize: (A, e) => {
          console.log(A);
          const t = e.referenceVariable(A.canvas);
          const n = e.descendInput(A.width).asNumber();
          const i = e.descendInput(A.height).asNumber();
          e.source += `${t}.canvas.width = ${n};
`;
          e.source += `${t}.canvas.height = ${i};
`;
          e.source += `${t}.updateCanvasContentRenders();
`;
        },
        setProperty: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const r = A.isField ? A.value : e.descendInput(A.value);
          e.source += `${n}.${A.prop} = `;
          switch (this.sbInfo[A.prop].type) {
            case i.STRING:
              e.source += r.asString();
              break;
            case i.NUMBER:
              e.source += r.asNumber();
              break;
            case i.BOOLEAN:
              e.source += r.asBoolean();
              break;
            case i.COLOR:
              e.source += r.asString();
              break;
            default:
              e.source += `"${(typeof (o = r) != "string" && (log.warn(`sanitize got unexpected type: ${typeof o}`), (o = "" + o)), JSON.stringify(o).slice(1, -1))}"`;
          }
          var o;
          e.source += ";\n";
        },
        getProperty: (A, e, t) => {
          let n = t.TypedInput;
          let r = t.TYPE_NUMBER;
          let o = t.TYPE_STRING;
          let s = t.TYPE_BOOLEAN;
          let a = t.TYPE_UNKNOWN;
          const B = e.referenceVariable(A.canvas);
          const c = e.evaluateOnce(`${B}.canvas.getContext('2d')`);
          let g = a;
          switch (this.sbInfo[A.prop].type) {
            case i.STRING:
              g = o;
              break;
            case i.NUMBER:
              g = r;
              break;
            case i.BOOLEAN:
              g = s;
              break;
            case i.COLOR:
              g = o;
              break;
            default:
              g = o;
          }
          return new n(`${c}.${A.prop}`, g);
        },
        dash: (A, e, t) => {
          let n = t.ConstantInput;
          const i = e.referenceVariable(A.canvas);
          const r = e.evaluateOnce(`${i}.canvas.getContext('2d')`);
          const o = e.descendInput(A.dashing);
          const s = o instanceof n;
          e.source += `${r}.setLineDash(`;
          if (!s) {
            e.source += "parseJSONSafe(";
          }
          e.source += s ? o.constantValue : o.asUnknown();
          if (!s) {
            e.source += ")";
          }
          e.source += ");\n";
        },
        clearCanvas: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          e.source += `${n}.save();
`;
          e.source += `${n}.resetTransform();
`;
          e.source += `${n}.clearRect(0, 0, ${t}.canvas.width, ${t}.canvas.height);
`;
          e.source += `${n}.restore();
`;
          e.source += `${t}.updateCanvasContentRenders();
`;
        },
        clearAria: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.x).asNumber();
          const r = e.descendInput(A.y).asNumber();
          const o = e.descendInput(A.width).asNumber();
          const s = e.descendInput(A.height).asNumber();
          e.source += `${n}.clearRect(${i}, ${r}, ${o}, ${s});
`;
          e.source += `${t}.updateCanvasContentRenders();
`;
        },
        drawText: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.x).asNumber();
          const r = e.descendInput(A.y).asNumber();
          const o = e.descendInput(A.text).asString();
          e.source += `${n}.fillText(${o}, ${i}, ${r});
`;
          e.source += `${t}.updateCanvasContentRenders();
`;
        },
        drawTextWithCap: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.x).asNumber();
          const r = e.descendInput(A.y).asNumber();
          const o = e.descendInput(A.text).asString();
          const s = e.descendInput(A.cap).asNumber();
          e.source += `${n}.fillText(${o}, ${i}, ${r}, ${s});
`;
          e.source += `${t}.updateCanvasContentRenders();
`;
        },
        outlineText: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.x).asNumber();
          const r = e.descendInput(A.y).asNumber();
          const o = e.descendInput(A.text).asString();
          e.source += `${n}.strokeText(${o}, ${i}, ${r});
`;
          e.source += `${t}.updateCanvasContentRenders();
`;
        },
        outlineTextWithCap: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.x).asNumber();
          const r = e.descendInput(A.y).asNumber();
          const o = e.descendInput(A.text).asString();
          const s = e.descendInput(A.cap).asNumber();
          e.source += `${n}.strokeText(${o}, ${i}, ${r}, ${s});
`;
          e.source += `${t}.updateCanvasContentRenders();
`;
        },
        drawRect: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.x).asNumber();
          const r = e.descendInput(A.y).asNumber();
          const o = e.descendInput(A.width).asNumber();
          const s = e.descendInput(A.height).asNumber();
          e.source += `${n}.fillRect(${i}, ${r}, ${o}, ${s});
`;
          e.source += `${t}.updateCanvasContentRenders();
`;
        },
        outlineRect: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.x).asNumber();
          const r = e.descendInput(A.y).asNumber();
          const o = e.descendInput(A.width).asNumber();
          const s = e.descendInput(A.height).asNumber();
          e.source += `${n}.strokeRect(${i}, ${r}, ${o}, ${s});
`;
          e.source += `${t}.updateCanvasContentRenders();
`;
        },
        preloadUriImage: (A, e) => {
          const t = e.evaluateOnce("{}");
          const n = e.descendInput(A.NAME).asString();
          const i = e.descendInput(A.URI).asUnknown();
          e.source += `${t}[${n}] = yield* waitPromise(`;
          e.source += `resolveImageURL(${i})`;
          e.source += ");\n";
        },
        unloadUriImage: (A, e) => {
          const t = e.evaluateOnce("{}");
          const n = e.descendInput(A.NAME).asString();
          e.source += `if (${t}[${n}]) {`;
          e.source += `${t}[${n}].remove();
`;
          e.source += `delete ${t}[${n}];
`;
          e.source += "}";
        },
        getWidthOfPreloaded: (A, e, t) => {
          let n = t.TypedInput;
          let i = t.TYPE_NUMBER;
          const r = e.evaluateOnce("{}");
          const o = e.descendInput(A.name).asString();
          return new n(`${r}[${o}]?.width ?? 0`, i);
        },
        getHeightOfPreloaded: (A, e, t) => {
          let n = t.TypedInput;
          let i = t.TYPE_NUMBER;
          const r = e.evaluateOnce("{}");
          const o = e.descendInput(A.name).asString();
          return new n(`${r}[${o}]?.height ?? 0`, i);
        },
        drawUriImage: (A, e) => {
          const t = e.evaluateOnce("{}");
          const n = e.referenceVariable(A.canvas);
          const i = e.evaluateOnce(`${n}.canvas.getContext('2d')`);
          const r = e.descendInput(A.URI).asUnknown();
          const o = e.descendInput(A.X).asNumber();
          const s = e.descendInput(A.Y).asNumber();
          e.source += `${i}.drawImage(`;
          e.source += `${t}[${r}]`;
          e.source += `? ${t}[${r}]`;
          e.source += `: yield* waitPromise(resolveImageURL(${r}))`;
          e.source += `, ${o}, ${s});
`;
          e.source += `${n}.updateCanvasContentRenders();
`;
        },
        drawUriImageWHR: (A, e) => {
          const t = e.evaluateOnce("{}");
          const n = e.referenceVariable(A.canvas);
          const i = e.evaluateOnce(`${n}.canvas.getContext('2d')`);
          const r = e.descendInput(A.URI).asUnknown();
          const o = e.descendInput(A.X).asNumber();
          const s = e.descendInput(A.Y).asNumber();
          const a = e.descendInput(A.WIDTH).asNumber();
          const B = e.descendInput(A.HEIGHT).asNumber();
          const c = e.descendInput(A.ROTATE).asNumber();
          e.source += `${i}.drawImage(`;
          e.source += `${t}[${r}] ? `;
          e.source += `${t}[${r}] : `;
          e.source += `yield* waitPromise(resolveImageURL(${r}))`;
          e.source += `, ${o}, ${s}, ${a}, ${B}, ${c});
`;
          e.source += `${n}.updateCanvasContentRenders();
`;
        },
        drawUriImageWHCX1Y1X2Y2R: (A, e) => {
          const t = e.evaluateOnce("{}");
          const n = e.referenceVariable(A.canvas);
          const i = e.evaluateOnce(`${n}.canvas.getContext('2d')`);
          const r = e.descendInput(A.URI).asUnknown();
          const o = e.descendInput(A.X).asNumber();
          const s = e.descendInput(A.Y).asNumber();
          const a = e.descendInput(A.WIDTH).asNumber();
          const B = e.descendInput(A.HEIGHT).asNumber();
          const c = e.descendInput(A.ROTATE).asNumber();
          const g = e.descendInput(A.CROPX).asNumber();
          const E = e.descendInput(A.CROPY).asNumber();
          const Q = e.descendInput(A.CROPW).asNumber();
          const u = e.descendInput(A.CROPH).asNumber();
          e.source += `${i}.drawImage(`;
          e.source += `${t}[${r}] ? `;
          e.source += `${t}[${r}] : `;
          e.source += `yield* waitPromise(resolveImageURL(${r}))`;
          e.source += `, ${o}, ${s}, ${a}, ${B}, ${c}, `;
          e.source += `${g}, ${E}, ${Q}, ${u});
`;
          e.source += `${n}.updateCanvasContentRenders();
`;
        },
        getWidthOfCanvas: (A, e, t) => {
          let n = t.TYPE_NUMBER;
          let i = t.TypedInput;
          const r = e.referenceVariable(A.canvas);
          return new i(`${r}.canvas.width`, n);
        },
        getHeightOfCanvas: (A, e, t) => {
          let n = t.TYPE_NUMBER;
          let i = t.TypedInput;
          const r = e.referenceVariable(A.canvas);
          return new i(`${r}.canvas.height`, n);
        },
        beginPath: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          e.source += `${n}.beginPath();
`;
        },
        moveTo: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.x).asNumber();
          const r = e.descendInput(A.y).asNumber();
          e.source += `${n}.moveTo(${i}, ${r});
`;
        },
        lineTo: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.x).asNumber();
          const r = e.descendInput(A.y).asNumber();
          e.source += `${n}.lineTo(${i}, ${r});
`;
        },
        arcTo: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.x).asNumber();
          const r = e.descendInput(A.y).asNumber();
          const o = e.descendInput(A.controlPoints).asUnknown();
          const s = e.descendInput(A.radius).asNumber();
          e.source += `${n}.arcTo(${i}, ${r}, ...${o}, ${s});
`;
        },
        addRect: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.x).asNumber();
          const r = e.descendInput(A.y).asNumber();
          const o = e.descendInput(A.width).asNumber();
          const s = e.descendInput(A.height).asNumber();
          e.source += `${n}.rect(${i}, ${r}, ${o}, ${s});
`;
        },
        addEllipse: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.x).asNumber();
          const r = e.descendInput(A.y).asNumber();
          const o = e.descendInput(A.width).asNumber();
          const s = e.descendInput(A.height).asNumber();
          const a = e.descendInput(A.dir).asNumber();
          e.source += `${n}.ellipse(${i}, ${r}, ${o}, ${s}`;
          e.source += `, (${a} - 90) * Math.PI / 180, 0, 2 * Math.PI);
`;
        },
        addEllipseStartStop: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.x).asNumber();
          const r = e.descendInput(A.y).asNumber();
          const o = e.descendInput(A.width).asNumber();
          const s = e.descendInput(A.height).asNumber();
          const a = e.descendInput(A.dir).asNumber();
          const B = e.descendInput(A.start).asNumber();
          const c = e.descendInput(A.end).asNumber();
          e.source += `${n}.ellipse(${i}, ${r}, ${o}, ${s}, `;
          e.source += `(${a} - 90) * Math.PI / 180, (${B} - 90) * Math.PI / 180, (${c} - 90) * Math.PI / 180);
`;
        },
        closePath: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          e.soource += `${n}.closePath()`;
        },
        stroke: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          e.source += `${n}.stroke();
`;
          e.source += `${t}.updateCanvasContentRenders();
`;
        },
        fill: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          e.source += `${n}.fill();
`;
          e.source += `${t}.updateCanvasContentRenders();
`;
        },
        saveTransform: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          e.source += `${n}.save();
`;
        },
        restoreTransform: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          e.source += `${n}.restore();
`;
        },
        turnRotationLeft: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.degrees).asNumber();
          e.source += `${n}.rotate(`;
          e.source += `(${t}._cameraStuff.rotation -= ${i}) * Math.PI / 180`;
          e.source += ");\n";
        },
        turnRotationRight: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.degrees).asNumber();
          e.source += `${n}.rotate(`;
          e.source += `(${t}._cameraStuff.rotation += ${i}) * Math.PI / 180`;
          e.source += ");\n";
        },
        setRotation: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.degrees).asNumber();
          e.source += `${n}.rotate(`;
          e.source += `((${t}._cameraStuff.rotation = ${i}) - 90) * Math.PI / 180`;
          e.source += ");\n";
        },
        setTranslateXY: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.x).asNumber();
          const r = e.descendInput(A.y).asNumber();
          e.source += `${n}.translate(`;
          e.source += `${t}._cameraStuff.x = ${i},`;
          e.source += `${t}._cameraStuff.y = ${r}`;
          e.source += ");\n";
        },
        changeTranslateXY: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.x).asNumber();
          const r = e.descendInput(A.y).asNumber();
          e.source += `${n}.translate(`;
          e.source += `${t}._cameraStuff.x += ${i},`;
          e.source += `${t}._cameraStuff.y += ${r}`;
          e.source += ");\n";
        },
        changeTranslateX: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.x).asNumber();
          e.source += `${n}.translate(`;
          e.source += `${t}._cameraStuff.x += ${i},`;
          e.source += `${t}._cameraStuff.y`;
          e.source += ");\n";
        },
        setTranslateX: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.x).asNumber();
          e.source += `${n}.translate(`;
          e.source += `${t}._cameraStuff.x = ${i},`;
          e.source += `${t}._cameraStuff.y`;
          e.source += ");\n";
        },
        changeTranslateY: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.y).asNumber();
          e.source += `${n}.translate(`;
          e.source += `${t}._cameraStuff.x,`;
          e.source += `${t}._cameraStuff.y += ${i}`;
          e.source += ");\n";
        },
        setTranslateY: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.y).asNumber();
          e.source += `${n}.translate(`;
          e.source += `${t}._cameraStuff.x,`;
          e.source += `${t}._cameraStuff.y = ${i}`;
          e.source += ");\n";
        },
        changeScaleXY: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.scale).asNumber();
          e.source += `${n}.scale(`;
          e.source += `${t}._cameraStuff.scaleX += (${i} / 100),`;
          e.source += `${t}._cameraStuff.scaleY += (${i} / 100)`;
          e.source += ");\n";
        },
        setScaleXY: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.scale).asNumber();
          e.source += `${n}.scale(`;
          e.source += `${t}._cameraStuff.scaleX = (${i} / 100),`;
          e.source += `${t}._cameraStuff.scaleY = (${i} / 100)`;
          e.source += ");\n";
        },
        changeScaleX: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.scale).asNumber();
          e.source += `${n}.scale(`;
          e.source += `${t}._cameraStuff.scaleX += (${i} / 100),`;
          e.source += `${t}._cameraStuff.scaleY`;
          e.source += ");\n";
        },
        setScaleX: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.scale).asNumber();
          e.source += `${n}.scale(`;
          e.source += `${t}._cameraStuff.scaleX = (${i} / 100),`;
          e.source += `${t}._cameraStuff.scaleY`;
          e.source += ");\n";
        },
        changeScaleY: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.scale).asNumber();
          e.source += `${n}.scale(`;
          e.source += `${t}._cameraStuff.scaleX,`;
          e.source += `${t}._cameraStuff.scaleY += (${i} / 100)`;
          e.source += ");\n";
        },
        setScaleY: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.scale).asNumber();
          e.source += `${n}.scale(`;
          e.source += `${t}._cameraStuff.scaleX,`;
          e.source += `${t}._cameraStuff.scaleY = (${i} / 100)`;
          e.source += ");\n";
        },
        resetTransform: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          e.source += `${n}.resetTransform();
`;
        },
        loadTransform: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          const n = e.evaluateOnce(`${t}.canvas.getContext('2d')`);
          const i = e.descendInput(A.transform).asString();
          e.source += `${n}.setTransform(`;
          e.source += `parseJSONSafe(${i})`;
          e.source += ");\n";
        },
        getTransform: (A, e, t) => {
          let n = t.TypedInput;
          let i = t.TYPE_STRING;
          const r = e.referenceVariable(A.canvas);
          const o = e.evaluateOnce(`${r}.canvas.getContext('2d')`);
          let s = "(() => {";
          s += `const transform = ${o}.getTransform(); `;
          s += "return JSON.stringify([";
          s += "transform.a, transform.b, transform.c, ";
          s += "transform.d, transform.e, transform.f";
          s += "])})()";
          return new n(s, i);
        },
        putOffSprite: (A, e) => {
          e.source +=
            "target.renderer.updateDrawableSkinId(target.drawableID, target.getCostumes()[target.currentCostume].skinId);\n";
        },
        putOntoSprite: (A, e) => {
          const t = e.referenceVariable(A.canvas);
          e.source += `${t}.applyCanvasToTarget(target);
`;
        },
        getDataURI: (A, e, t) => {
          let n = t.TypedInput;
          let i = t.TYPE_STRING;
          const r = e.referenceVariable(A.canvas);
          return new n(`${r}.toString()`, i);
        },
        getDrawnWidthOfText: (A, e, t) => {
          let n = t.TypedInput;
          let i = t.TYPE_NUMBER;
          const r = e.referenceVariable(A.canvas);
          const o = e.descendInput(A.text).asString();
          const s = e.evaluateOnce(`${r}.canvas.getContext('2d')`);
          const a = e.evaluateOnce("{}");
          let B = "(text => {";
          B += `let textMeasure = ${a}[text + ${s}.font];`;
          B += "if (!textMeasure) {";
          B += `textMeasure = ${s}.measureText(text);
`;
          B += `${a}[text + ${s}.font] = textMeasure;
`;
          B += "}\n";
          B += "return textMeasure[";
          switch (A.prop) {
            case "height":
              B +=
                "'actualBoundingBoxAscent'] + textMeasure['actualBoundingBoxDescent'";
              break;
            default:
              B += JSON.stringify(A.prop);
          }
          B += `];})(${o})`;
          return new n(B, i);
        },
      },
    };
  }
  getOrCreateVariable(A, e, t) {
    const i = this.runtime.getTargetForStage();
    const r = A.variables[e] ?? i.variables[e];
    return r || A.createVariable(e, t);
  }
  canvasGetter(A, e) {
    return this.getOrCreateVariable(e.target, A.canvas.id, A.canvas.name);
  }
  getProperty(A, e) {
    return this.getOrCreateVariable(
      e.target,
      A.canvas.id,
      A.canvas.name,
    ).canvas.getContext("2d")[A.prop];
  }
  getDataURI(A, e) {
    return this.getOrCreateVariable(
      e.target,
      A.canvas.id,
      A.canvas.name,
    ).toString();
  }
  getWidthOfPreloaded(A) {
    let e = A.name;
    if (this.preloadedImages.hasOwnProperty(e)) {
      return this.preloadedImages[e].width;
    } else {
      return 0;
    }
  }
  getHeightOfPreloaded(A) {
    let e = A.name;
    if (this.preloadedImages.hasOwnProperty(e)) {
      return this.preloadedImages[e].height;
    } else {
      return 0;
    }
  }
  getWidthOfCanvas(A, e) {
    let t = A.canvas;
    return this.getOrCreateVariable(e.target, t.id, t.name).size[0];
  }
  getHeightOfCanvas(A, e) {
    let t = A.canvas;
    return this.getOrCreateVariable(e.target, t.id, t.name).size[1];
  }
};
