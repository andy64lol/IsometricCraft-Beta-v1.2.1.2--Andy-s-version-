const n = require("./3.js");
const i = require("./1.js");
const r = require("./2.js");
const o = require("./8.js");
const s = function (A) {
  return (A = r.toString(A)).replace(/[<>&'"]/g, (A) => {
    switch (A) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      case '"':
        return "&quot;";
    }
  });
};
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.DOMPurify = A.renderer.exports.SVGRenderer.DOMPurify;
    this.letterInfo = {
      color: "#000000",
      font: "Arial",
      size: "12",
      align: "left",
      letterSpacing: "0",
      linHeight: "1.2",
    };
    this.imgInfo = {
      width: "100",
      height: "100",
      x: 0,
      y: 0,
      rot: 0,
    };
    this.isCameraScreenshotEnabled = false;
    this.lastHTMLtxt = "";
    this.elementsToPrint = [];
    this.printBackground = null;
  }
  getInfo() {
    return {
      id: "sharkpoolPrinting",
      name: "Printing",
      blocks: [
        {
          opcode: "isPrintingSupported",
          blockType: i.BOOLEAN,
          text: "is printing supported?",
          hideFromPalette: true,
          disableMonitor: true,
        },
        {
          opcode: "printElements",
          blockType: i.COMMAND,
          text: "print elements and wait",
        },
        "---",
        {
          opcode: "addElementText",
          blockType: i.COMMAND,
          text: "add text [TXT]",
          arguments: {
            TXT: {
              type: n.STRING,
              defaultValue: "Hello world!",
            },
          },
        },
        {
          opcode: "addElementScreenshot",
          blockType: i.COMMAND,
          text: "add stage screenshot",
        },
        {
          opcode: "addElementImg",
          blockType: i.COMMAND,
          text: "add image [IMG]",
          arguments: {
            IMG: {
              type: n.STRING,
              defaultValue: "https://penguinmod.com/favicon.png",
            },
          },
        },
        {
          opcode: "addElementHtml",
          blockType: i.COMMAND,
          text: "add html [HTML]",
          arguments: {
            HTML: {
              type: n.STRING,
              defaultValue: "<h1>Header text</h1><p>Paragraph here</p>",
            },
          },
        },
        {
          opcode: "removeElements",
          blockType: i.COMMAND,
          text: "remove all elements",
        },
        {
          blockType: i.LABEL,
          text: "Formatting",
        },
        {
          opcode: "txtFont",
          blockType: i.COMMAND,
          text: "set font to [FONT] size [SZ]",
          arguments: {
            FONT: {
              type: n.STRING,
              defaultValue: "Arial",
            },
            SZ: {
              type: n.NUMBER,
              defaultValue: 12,
            },
          },
        },
        {
          opcode: "txtColor",
          blockType: i.COMMAND,
          text: "set text color [COLOR]",
          arguments: {
            COLOR: {
              type: n.COLOR,
            },
          },
        },
        {
          opcode: "txtAlign",
          blockType: i.COMMAND,
          text: "align text [ALIGN]",
          arguments: {
            ALIGN: {
              type: n.STRING,
              menu: "ALIGNMENTS",
            },
          },
        },
        {
          opcode: "txtSpacing",
          blockType: i.COMMAND,
          text: "set text spacing letter [LET] line [LIN]",
          arguments: {
            LET: {
              type: n.NUMBER,
              defaultValue: 0,
            },
            LIN: {
              type: n.NUMBER,
              defaultValue: 1.2,
            },
          },
        },
        "---",
        {
          opcode: "imgSize",
          blockType: i.COMMAND,
          text: "set image width [W] height [H]",
          arguments: {
            W: {
              type: n.NUMBER,
              defaultValue: 200,
            },
            H: {
              type: n.NUMBER,
              defaultValue: 200,
            },
          },
        },
        {
          opcode: "imgPos",
          blockType: i.COMMAND,
          text: "set image position to x [x] y [y]",
          arguments: {
            x: {
              type: n.NUMBER,
              defaultValue: 100,
            },
            y: {
              type: n.NUMBER,
              defaultValue: 0,
            },
          },
        },
        {
          opcode: "imgRot",
          blockType: i.COMMAND,
          text: "set image rotation to [rot]",
          arguments: {
            rot: {
              type: n.ANGLE,
              defaultValue: 90,
            },
          },
        },
        {
          blockType: i.LABEL,
          text: "Background",
        },
        {
          opcode: "setBGColor",
          blockType: i.COMMAND,
          text: "set background color [COLOR]",
          arguments: {
            COLOR: {
              type: n.COLOR,
            },
          },
        },
        {
          opcode: "setBGImage",
          blockType: i.COMMAND,
          text: "set background image [IMG]",
          arguments: {
            IMG: {
              type: n.STRING,
              defaultValue: "https://penguinmod.com/test.png",
            },
          },
        },
        {
          opcode: "setBGRepeat",
          blockType: i.COMMAND,
          text: "set background to [BGMODE]",
          arguments: {
            BGMODE: {
              type: n.STRING,
              menu: "BGMODE",
            },
          },
        },
        {
          opcode: "resetBackground",
          blockType: i.COMMAND,
          text: "remove background",
        },
        {
          blockType: i.LABEL,
          text: "Miscellaneous",
        },
        {
          opcode: "elementCount",
          blockType: i.REPORTER,
          text: "elements in print",
        },
        {
          opcode: "lastHTML",
          blockType: i.REPORTER,
          text: "last printed html",
        },
      ],
      menus: {
        ALIGNMENTS: {
          acceptReporters: true,
          items: ["left", "right", "center"],
        },
        BGMODE: {
          acceptReporters: true,
          items: ["repeat", "not repeat", "fill", "stretch"],
        },
      },
    };
  }
  _getStageScreenshot() {
    if (
      this.runtime.prism_screenshot_checkForExternalCanvas &&
      this.runtime.prism_screenshot_externalCanvas
    ) {
      return this.runtime.prism_screenshot_externalCanvas.toDataURL();
    } else {
      return new Promise((A) => {
        this.runtime.renderer.requestSnapshot((e) => {
          A(e);
        });
      });
    }
  }
  _convertToDataURL(A, e) {
    return new Promise((t, n) => {
      const i = {};
      if (e) {
        i.type = e;
      }
      const r = new Blob([A], i);
      const o = new FileReader();
      o.onload = () => {
        const A = o.result;
        t(A);
      };
      o.onerror = (A) => {
        n(A);
      };
      o.readAsDataURL(r);
    });
  }
  waitForLoad(A) {
    return new Promise((e, t) => {
      A.onload = e;
      A.onerror = t;
    });
  }
  applyStylings(A, e) {
    for (const t in A) {
      e.style[t] = A[t];
    }
  }
  isPrintingSupported() {
    return "print" in window;
  }
  async printElements() {
    await this.beginPrint();
  }
  addElementText(A) {
    this.prepare(s(A.TXT), "txt");
  }
  async addElementScreenshot() {
    const A = await this._getStageScreenshot();
    this.prepare(s(A), "img");
  }
  async addElementImg(A) {
    let e = A.IMG;
    if (!(await this.runtime.vm.securityManager.canFetch(e))) {
      e = "https://penguinmod.com/notallowed.png";
    }
    this.prepare(s(e), "img");
  }
  async addElementHtml(A) {
    const e = A.HTML;
    const t = await this._convertToDataURL(e, "text/html");
    if (await this.runtime.vm.securityManager.canEmbed(t)) {
      this.prepare(e, "html");
    }
  }
  removeElements() {
    this.elementsToPrint = [];
  }
  txtFont(A) {
    this.letterInfo.font = s(A.FONT);
    this.letterInfo.size = r.toNumber(A.SZ);
  }
  txtColor(A) {
    const e = r.toRgbColorObject(A.COLOR);
    const t = o.rgbToHex(e);
    this.letterInfo.color = s(t);
  }
  txtAlign(A) {
    this.letterInfo.align = s(A.ALIGN);
  }
  txtSpacing(A) {
    this.letterInfo.letterSpacing = r.toNumber(A.LET);
    this.letterInfo.linHeight = r.toNumber(A.LIN);
  }
  imgSize(A) {
    this.imgInfo.width = r.toNumber(A.W);
    this.imgInfo.height = r.toNumber(A.H);
  }
  imgPos(A) {
    this.imgInfo.x = r.toNumber(A.x);
    this.imgInfo.y = r.toNumber(A.y);
  }
  imgRot(A) {
    this.imgInfo.rot = r.toNumber(A.rot) - 90;
  }
  setBGColor(A) {
    this.printBackground ||= {};
    const e = r.toRgbColorObject(A.COLOR);
    const t = o.rgbToHex(e);
    this.printBackground.color = t;
  }
  async setBGImage(A) {
    let e = A.IMG;
    if (await this.runtime.vm.securityManager.canFetch(e)) {
      this.printBackground ||= {};
      this.printBackground.image = e;
    }
  }
  setBGRepeat(A) {
    this.printBackground ||= {};
    this.printBackground.bgmode = A.BGMODE;
  }
  resetBackground() {
    this.printBackground = null;
  }
  elementCount() {
    return this.elementsToPrint.length;
  }
  lastHTML() {
    return this.lastHTMLtxt;
  }
  prepare(A, e) {
    const t = {
      type: e,
    };
    switch (e) {
      case "txt":
        t.style = {};
        t.style.fontFamily = this.letterInfo.font;
        t.style.fontSize = `${this.letterInfo.size}px`;
        t.style.color = this.letterInfo.color;
        t.style.textAlign = this.letterInfo.align;
        t.style.letterSpacing = `${this.letterInfo.letterSpacing}px`;
        t.style.lineHeight = `${this.letterInfo.linHeight}px`;
        t.textContent = A;
        break;
      case "img":
        t.style = {};
        t.width = this.imgInfo.width;
        t.height = this.imgInfo.height;
        t.style.display = "block";
        t.style.transform = `translate(${r.toNumber(this.imgInfo.x)}px, ${r.toNumber(this.imgInfo.y)}px) rotate(${r.toNumber(this.imgInfo.rot)}deg)`;
        t.src = A;
        break;
      case "html":
        t.html = this.DOMPurify.sanitize(A);
    }
    this.elementsToPrint.push(t);
  }
  async beginPrint() {
    const A = document.createElement("div");
    const e = [];
    for (const t of this.elementsToPrint) {
      switch (t.type) {
        case "txt": {
          const e = document.createElement("div");
          this.applyStylings(t.style, e);
          e.textContent = t.textContent;
          A.appendChild(e);
          break;
        }
        case "img": {
          const n = document.createElement("img");
          n.width = t.width;
          n.height = t.height;
          this.applyStylings(t.style, n);
          n.src = t.src;
          A.appendChild(n);
          e.push(n);
          break;
        }
        case "html":
          A.innerHTML += t.html;
      }
    }
    this.lastHTMLtxt = A.innerHTML;
    const t = window.open(
      "",
      "Document",
      "scrollbars=yes,resizable=yes,status=no,location=no,toolbar=no,menubar=no,width=720,height=720,left=10,top=10",
    );
    if (t) {
      t.document.body.appendChild(A);
      t.document.title = "Document";
      if (this.printBackground) {
        const A = this.printBackground;
        const e = document.createElement("style");
        let n = "body {\nbackground-attachment: fixed;\n";
        if (A.color) {
          n += `background: ${s(A.color)};`;
        }
        if (A.image) {
          n += `background-image: url(${JSON.stringify(s(A.image))});`;
        }
        if (A.bgmode) {
          let e = "no-repeat";
          switch (A.bgmode) {
            case "repeat":
              e = "repeat";
            case "not repeat":
              n += `background-repeat: ${e};`;
              break;
            case "stretch":
              n += "background-size: 100% 100%;";
              break;
            case "fill":
              n += "background-size: 100%;";
          }
        }
        n += "\n}";
        e.innerHTML = n;
        t.document.head.appendChild(e);
        if (A.image) {
          const e = new Image();
          e.style = "position: absolute; left: 0px; top: 0px;";
          try {
            const n = this.waitForLoad(e);
            e.src = A.image;
            t.document.head.appendChild(e);
            await n;
          } finally {
            e.remove();
          }
        }
      }
      if (e.length > 0) {
        for (const A of e) {
          try {
            await this.waitForLoad(A);
          } catch (e) {
            console.warn("Failed to load", A, e);
          }
        }
      }
      await ((n = 50),
      new Promise((A) => {
        setTimeout(() => {
          A();
        }, n);
      }));
      await t.print();
      t.close();
      A.remove();
    } else {
      console.error("Unable to open print window");
    }
    var n;
  }
};
