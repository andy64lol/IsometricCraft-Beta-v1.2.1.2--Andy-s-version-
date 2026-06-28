const n = require("./4.js");
const i = require("./1.js");
const r = require("./3.js");
const o = require("./34.js");
const s = {
  deflate: require("./301.js"),
  inflate: require("./302.js"),
};
const a = require("./16.js").validateArray;
const B = new (require("./28.js"))();
const c = require("./2.js");
const g =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAC8SURBVDhPpZPBDYMwDEWhJw4MQzdgG0bi0APDlHuPZRv6X2xUaqJWpE8y2Pk/JkRJFVnXtVOMiqdig5yxzm1HJDZu+gWexqcZDCjuqHtcRo/gfTdRkf2yy7kGMG4i/5wlGYSXObqL9MFsRQw06C0voq9ZhxcHasH7m4cV/AUNFkuLWGgwW17EzB5wPB9Wn+aanmoysVGRJAovI5PLydAqzh7l1mWDAUV2JQE8n5P3SORo3xTxOjMWrnNVvQChGZRpEqnWPQAAAABJRU5ErkJggg==";
module.exports = class {
  constructor(A) {
    this.runtime = A;
    this.audioPlayer = new Audio();
    this.isJSPermissionGranted = false;
    this.isCameraScreenshotEnabled = false;
    this.mouseScrollDelta = {
      x: 0,
      y: 0,
      z: 0,
    };
    addEventListener("wheel", (A) => {
      this.mouseScrollDelta.x = A.deltaX;
      this.mouseScrollDelta.y = A.deltaY;
      this.mouseScrollDelta.z = A.deltaZ;
    });
    setInterval(() => {
      this.mouseScrollDelta = {
        x: 0,
        y: 0,
        z: 0,
      };
    }, 65);
    this.encodeCharacterLength = 6;
  }
  deserialize() {
    this.isJSPermissionGranted = false;
    this.isCameraScreenshotEnabled = false;
  }
  getInfo() {
    return {
      id: "jgPrism",
      name: "Prism",
      color1: "#BC7FFF",
      color2: "#AD66FF",
      blocks: [
        {
          opcode: "playAudioFromUrl",
          text: n({
            id: "jgPrism.blocks.playAudioFromUrl",
            default: "play audio from [URL]",
            description: "Plays sound from a URL.",
          }),
          blockType: i.COMMAND,
          hideFromPalette: true,
          arguments: {
            URL: {
              type: r.STRING,
              defaultValue: "https://extensions.turbowarp.org/meow.mp3",
            },
          },
        },
        {
          opcode: "setAudioToLooping",
          text: n({
            id: "jgPrism.blocks.setAudioToLooping",
            default: "set audio to loop",
            description: "Sets the audio to be looping.",
          }),
          hideFromPalette: true,
          blockType: i.COMMAND,
        },
        {
          opcode: "setAudioToNotLooping",
          text: n({
            id: "jgPrism.blocks.setAudioToNotLooping",
            default: "set audio to not loop",
            description: "Sets the audio to not be looping.",
          }),
          hideFromPalette: true,
          blockType: i.COMMAND,
        },
        {
          opcode: "pauseAudio",
          text: n({
            id: "jgPrism.blocks.pauseAudio",
            default: "pause audio",
            description: "Pauses the audio player.",
          }),
          hideFromPalette: true,
          blockType: i.COMMAND,
        },
        {
          opcode: "playAudio",
          text: n({
            id: "jgPrism.blocks.playAudio",
            default: "resume audio",
            description: "Resumes the audio player.",
          }),
          hideFromPalette: true,
          blockType: i.COMMAND,
        },
        {
          opcode: "setAudioPlaybackSpeed",
          text: n({
            id: "jgPrism.blocks.setAudioPlaybackSpeed",
            default: "set audio speed to [SPEED]%",
            description: "Sets the speed of the audio player.",
          }),
          hideFromPalette: true,
          blockType: i.COMMAND,
          arguments: {
            SPEED: {
              type: r.NUMBER,
              defaultValue: 100,
            },
          },
        },
        {
          opcode: "getAudioPlaybackSpeed",
          text: n({
            id: "jgRuntime.blocks.getAudioPlaybackSpeed",
            default: "audio speed",
            description:
              "Block that returns the playback speed of the audio player.",
          }),
          hideFromPalette: true,
          disableMonitor: false,
          blockType: i.REPORTER,
        },
        {
          opcode: "setAudioPosition",
          text: n({
            id: "jgPrism.blocks.setAudioPosition",
            default: "set audio position to [POSITION] seconds",
            description:
              "Sets the position of the current audio in the audio player.",
          }),
          blockType: i.COMMAND,
          hideFromPalette: true,
          arguments: {
            POSITION: {
              type: r.NUMBER,
              defaultValue: 5,
            },
          },
        },
        {
          opcode: "getAudioPosition",
          text: "audio position",
          disableMonitor: false,
          hideFromPalette: true,
          blockType: i.REPORTER,
        },
        {
          opcode: "setAudioVolume",
          text: n({
            id: "jgPrism.blocks.setAudioVolume",
            default: "set audio volume to [VOLUME]%",
            description:
              "Sets the volume of the current audio in the audio player.",
          }),
          blockType: i.COMMAND,
          hideFromPalette: true,
          arguments: {
            VOLUME: {
              type: r.NUMBER,
              defaultValue: 100,
            },
          },
        },
        {
          opcode: "getAudioVolume",
          text: n({
            id: "jgRuntime.blocks.getAudioVolume",
            default: "audio volume",
            description: "Block that returns the volume of the audio player.",
          }),
          disableMonitor: false,
          hideFromPalette: true,
          blockType: i.REPORTER,
        },
        {
          blockType: i.LABEL,
          text: "Data URIs",
        },
        {
          opcode: "screenshotStage",
          text: n({
            id: "jgRuntime.blocks.screenshotStage",
            default: "screenshot the stage",
            description:
              "Block that screenshots the stage and returns a Data URI of it.",
          }),
          blockType: i.REPORTER,
          disableMonitor: true,
        },
        {
          opcode: "dataUriOfCostume",
          text: n({
            id: "jgRuntime.blocks.dataUriOfCostume",
            default: "data url of costume #[INDEX]",
            description:
              "Block that returns a Data URI of the costume at the index.",
          }),
          blockType: i.REPORTER,
          disableMonitor: true,
          arguments: {
            INDEX: {
              type: r.NUMBER,
              defaultValue: "1",
            },
          },
        },
        {
          opcode: "dataUriFromImageUrl",
          text: n({
            id: "jgRuntime.blocks.dataUriFromImageUrl",
            default: "data url of image at url: [URL]",
            description:
              "Block that returns a Data URI of the content fetched from the URL.",
          }),
          blockType: i.REPORTER,
          disableMonitor: true,
          arguments: {
            URL: {
              type: r.STRING,
              defaultValue: "url",
            },
          },
        },
        {
          opcode: "dataUriFromArrayBuffer",
          text: n({
            id: "jgRuntime.blocks.dataUriFromArrayBuffer",
            default: "convert array buffer [BUFFER] to data url",
            description: "Block that returns a Data URI from an array buffer.",
          }),
          blockType: i.REPORTER,
          disableMonitor: true,
          arguments: {
            BUFFER: {
              type: r.STRING,
              defaultValue: "[72,101,108,108,111]",
            },
          },
        },
        {
          opcode: "arrayBufferFromDataUri",
          text: n({
            id: "jgRuntime.blocks.arrayBufferFromDataUri",
            default: "convert data url [URL] to array buffer",
            description: "Block that returns an array buffer from a Data URL.",
          }),
          blockType: i.REPORTER,
          disableMonitor: true,
          arguments: {
            URL: {
              type: r.STRING,
              defaultValue: "data:text/plain;base64,SGVsbG8=",
            },
          },
        },
        {
          opcode: "currentMouseScrollX",
          text: n({
            id: "jgRuntime.blocks.currentMouseScrollX",
            default: "mouse scroll x",
            description: "im too lazy to write these anymore tbh",
          }),
          disableMonitor: false,
          hideFromPalette: true,
          blockIconURI: g,
          blockType: i.REPORTER,
        },
        {
          opcode: "currentMouseScroll",
          text: n({
            id: "jgRuntime.blocks.currentMouseScroll",
            default: "mouse scroll y",
            description: "im too lazy to write these anymore tbh",
          }),
          disableMonitor: false,
          hideFromPalette: true,
          blockIconURI: g,
          blockType: i.REPORTER,
        },
        {
          opcode: "currentMouseScrollZ",
          text: n({
            id: "jgRuntime.blocks.currentMouseScrollZ",
            default: "mouse scroll z",
            description: "im too lazy to write these anymore tbh",
          }),
          disableMonitor: false,
          hideFromPalette: true,
          blockIconURI: g,
          blockType: i.REPORTER,
        },
        {
          blockType: i.LABEL,
          text: "Base64",
        },
        {
          opcode: "base64Encode",
          text: n({
            id: "jgRuntime.blocks.base64Encode",
            default: "base64 encode [TEXT]",
            description: "Block that encodes and returns the result of it.",
          }),
          blockType: i.REPORTER,
          disableMonitor: true,
          arguments: {
            TEXT: {
              type: r.STRING,
              defaultValue: "abc",
            },
          },
        },
        {
          opcode: "base64Decode",
          text: n({
            id: "jgRuntime.blocks.base64Decode",
            default: "base64 decode [TEXT]",
            description: "Block that decodes and returns the result of it.",
          }),
          blockType: i.REPORTER,
          disableMonitor: true,
          arguments: {
            TEXT: {
              type: r.STRING,
              defaultValue: "YWJj",
            },
          },
        },
        {
          opcode: "fromCharacterCodeString",
          text: n({
            id: "jgRuntime.blocks.fromCharacterCodeString",
            default: "character from character code [TEXT]",
            description: "Block that decodes and returns the result of it.",
          }),
          blockType: i.REPORTER,
          disableMonitor: true,
          hideFromPalette: true,
          blockIconURI: g,
          arguments: {
            TEXT: {
              type: r.NUMBER,
              defaultValue: 97,
            },
          },
        },
        {
          opcode: "toCharacterCodeString",
          text: n({
            id: "jgRuntime.blocks.toCharacterCodeString",
            default: "character code of [TEXT]",
            description: "Block that encodes and returns the result of it.",
          }),
          blockType: i.REPORTER,
          disableMonitor: true,
          hideFromPalette: true,
          blockIconURI: g,
          arguments: {
            TEXT: {
              type: r.STRING,
              defaultValue: "a",
            },
          },
        },
        "---",
        "---",
        {
          blockType: i.LABEL,
          text: "JS Deflate by BeatGammit",
        },
        {
          opcode: "lib_deflate_deflateArray",
          text: n({
            id: "jgRuntime.blocks.lib_deflate_deflateArray",
            default: "deflate [ARRAY]",
            description: "abc",
          }),
          blockType: i.REPORTER,
          disableMonitor: true,
          arguments: {
            ARRAY: {
              type: r.STRING,
              defaultValue: "[]",
            },
          },
        },
        {
          opcode: "lib_deflate_inflateArray",
          text: n({
            id: "jgRuntime.blocks.lib_deflate_inflateArray",
            default: "inflate [ARRAY]",
            description: "abc",
          }),
          blockType: i.REPORTER,
          disableMonitor: true,
          arguments: {
            ARRAY: {
              type: r.STRING,
              defaultValue: "[]",
            },
          },
        },
        {
          blockType: i.LABEL,
          text: "Numerical Encoding by cs2627883",
        },
        {
          opcode: "NumericalEncode",
          blockType: i.REPORTER,
          text: "encode [DATA] to number",
          arguments: {
            DATA: {
              type: r.STRING,
              defaultValue: "Hello!",
            },
          },
        },
        {
          opcode: "NumericalDecode",
          blockType: i.REPORTER,
          text: "decode [ENCODED] from number",
          arguments: {
            ENCODED: {
              type: r.STRING,
              defaultValue: "000072000101000108000108000111000033",
            },
          },
        },
        {
          opcode: "evaluate",
          text: n({
            id: "jgRuntime.blocks.evaluate",
            default: "eval [JAVASCRIPT]",
            description: "Block that runs JavaScript code.",
          }),
          blockType: i.COMMAND,
          blockIconURI: g,
          hideFromPalette: true,
          arguments: {
            JAVASCRIPT: {
              type: r.STRING,
              defaultValue: "console.log('Hello!')",
            },
          },
        },
        {
          opcode: "evaluate2",
          text: n({
            id: "jgRuntime.blocks.evaluate2",
            default: "eval [JAVASCRIPT]",
            description:
              "Block that runs JavaScript code and returns the result of it.",
          }),
          blockType: i.REPORTER,
          disableMonitor: true,
          blockIconURI: g,
          hideFromPalette: true,
          arguments: {
            JAVASCRIPT: {
              type: r.STRING,
              defaultValue: "Math.random()",
            },
          },
        },
        {
          opcode: "evaluate3",
          text: n({
            id: "jgRuntime.blocks.evaluate3",
            default: "eval [JAVASCRIPT]",
            description: "Block that runs JavaScript code.",
          }),
          blockType: i.HAT,
          blockIconURI: g,
          hideFromPalette: true,
          arguments: {
            JAVASCRIPT: {
              type: r.STRING,
              defaultValue: "Math.round(Math.random()) == 1",
            },
          },
        },
      ],
    };
  }
  playAudioFromUrl(A) {
    this.audioPlayer ||= new Audio();
    this.audioPlayer.pause();
    this.audioPlayer.src = `${A.URL}`;
    this.audioPlayer.currentTime = 0;
    this.audioPlayer.play();
  }
  setAudioToLooping() {
    this.audioPlayer.loop = true;
  }
  setAudioToNotLooping() {
    this.audioPlayer.loop = false;
  }
  pauseAudio() {
    this.audioPlayer.pause();
  }
  playAudio() {
    this.audioPlayer.play();
  }
  setAudioPlaybackSpeed(A) {
    this.audioPlayer.playbackRate =
      (isNaN(Number(A.SPEED)) ? 100 : Number(A.SPEED)) / 100;
  }
  getAudioPlaybackSpeed() {
    return this.audioPlayer.playbackRate * 100;
  }
  setAudioPosition(A) {
    this.audioPlayer.currentTime = isNaN(Number(A.POSITION))
      ? 0
      : Number(A.POSITION);
  }
  getAudioPosition() {
    return this.audioPlayer.currentTime;
  }
  setAudioVolume(A) {
    this.audioPlayer.volume =
      (isNaN(Number(A.VOLUME)) ? 100 : Number(A.VOLUME)) / 100;
  }
  getAudioVolume() {
    return this.audioPlayer.volume * 100;
  }
  evaluate(A, e, t) {
    return new Promise((e, t) => {
      o.execute(String(A.JAVASCRIPT)).then((A) => {
        if (!A.success) {
          alert(A.value);
          console.error(A.value);
          return;
        }
        e(A.value);
      });
    });
  }
  evaluate2(A, e, t) {
    return new Promise((e, t) => {
      o.execute(String(A.JAVASCRIPT)).then((A) => {
        if (!A.success) {
          console.error(A.value);
        }
        e(A.value);
      });
    });
  }
  evaluate3(A, e, t) {
    return new Promise((e, t) => {
      o.execute(String(A.JAVASCRIPT)).then((A) => {
        if (!A.success) {
          console.error(A.value);
        }
        e(A.value === true);
      });
    });
  }
  screenshotStage() {
    if (
      this.runtime.prism_screenshot_checkForExternalCanvas &&
      this.runtime.prism_screenshot_externalCanvas
    ) {
      return this.runtime.prism_screenshot_externalCanvas.toDataURL();
    } else {
      return new Promise((A) => {
        vm.renderer.requestSnapshot((e) => {
          A(e);
        });
      });
    }
  }
  dataUriOfCostume(A, e) {
    const t = Number(A.INDEX);
    if (isNaN(t)) {
      return "";
    }
    if (t < 1) {
      return "";
    }
    const n = e.target;
    if (
      n.sprite.costumes[t - 1] === undefined ||
      n.sprite.costumes[t - 1] === null
    ) {
      return "";
    }
    const i = n.sprite.costumes[t - 1].asset.encodeDataURI();
    return String(i);
  }
  dataUriFromImageUrl(A) {
    return new Promise((e) =>
      (window && !window.FileReader) || (window && !window.fetch)
        ? e("")
        : void fetch(
            `https://api.allorigins.win/raw?url=${encodeURIComponent(String(A.URL))}`,
          )
            .then((A) => {
              A.blob()
                .then((A) => {
                  const t = new FileReader();
                  t.onload = (A) => {
                    e(A.target.result);
                  };
                  t.readAsDataURL(A);
                })
                .catch(() => {
                  e("");
                });
            })
            .catch(() => {
              e("");
            }),
    );
  }
  dataUriFromArrayBuffer(A) {
    const e = a(A.BUFFER);
    if (!e.isValid) {
      return "data:text/plain;base64,";
    }
    const t = B.arrayToBuffer(e.array);
    let n = "";
    let i = new Uint8Array(t);
    let r = i.byteLength;
    for (let A = 0; A < r; A++) {
      n += String.fromCharCode(i[A]);
    }
    return `data:application/octet-stream;base64,${btoa(n)}`;
  }
  arrayBufferFromDataUri(A) {
    const e = c.toString(A.URL);
    return new Promise((A) => {
      fetch(e)
        .then((e) => {
          e.arrayBuffer()
            .then((e) => {
              const t = B.bufferToArray(e);
              A(JSON.stringify(t));
            })
            .catch(() => {
              A("[]");
            });
        })
        .catch(() => {
          A("[]");
        });
    });
  }
  currentMouseScrollX() {
    return this.mouseScrollDelta.x;
  }
  currentMouseScroll() {
    return this.mouseScrollDelta.y;
  }
  currentMouseScrollZ() {
    return this.mouseScrollDelta.z;
  }
  base64Encode(A) {
    let e = "";
    try {
      e = btoa(String(A.TEXT));
    } catch (A) {}
    return e;
  }
  base64Decode(A) {
    let e = "";
    try {
      e = atob(String(A.TEXT));
    } catch (A) {}
    return e;
  }
  fromCharacterCodeString(A) {
    return String.fromCharCode(A.TEXT);
  }
  toCharacterCodeString(A) {
    return String(A.TEXT).charCodeAt(0);
  }
  lib_deflate_deflateArray(A) {
    const e = a(A.ARRAY).array;
    return JSON.stringify(s.deflate(e));
  }
  lib_deflate_inflateArray(A) {
    const e = a(A.ARRAY).array;
    return JSON.stringify(s.inflate(e));
  }
  NumericalEncode(A) {
    const e = String(A.DATA);
    let t = "";
    for (let A = 0; A < e.length; ++A) {
      let n = String(e.charCodeAt(A));
      n = "0".repeat(this.encodeCharacterLength - n.length) + n;
      t += n;
    }
    return t;
  }
  NumericalDecode(A) {
    const e = String(A.ENCODED);
    if (e == "") {
      return "";
    }
    let t = "";
    const n = new RegExp(".{1," + this.encodeCharacterLength + "}", "g");
    let i = e.match(n);
    for (let A = 0; A < i.length; A++) {
      t += String.fromCharCode(i[A]);
    }
    return t;
  }
};
