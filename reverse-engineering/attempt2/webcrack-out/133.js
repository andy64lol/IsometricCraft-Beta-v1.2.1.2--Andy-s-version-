const n = require("./82.js");
const i = {
  ImageBitmap: {
    contentType: "image/png",
    name: "ImageBitmap",
    runtimeFormat: n.PNG,
    immutable: true,
  },
  ImageVector: {
    contentType: "image/svg+xml",
    name: "ImageVector",
    runtimeFormat: n.SVG,
    immutable: true,
  },
  Project: {
    contentType: "application/json",
    name: "Project",
    runtimeFormat: n.JSON,
    immutable: false,
  },
  Sound: {
    contentType: "audio/x-wav",
    name: "Sound",
    runtimeFormat: n.WAV,
    immutable: true,
  },
  Sprite: {
    contentType: "application/json",
    name: "Sprite",
    runtimeFormat: n.JSON,
    immutable: true,
  },
  Font: {
    contentType: "font/ttf",
    name: "Font",
    runtimeFormat: n.TTF,
    immutable: true,
  },
  TextBubble: {
    contentType: "application/json",
    name: "TextBubbleProperties",
    runtimeFormat: n.JSON,
    immutable: true,
  },
  ExternalFile: {
    contentType: "text/plain",
    name: "ExternalFile",
    runtimeFormat: n.TXT,
    immutable: false,
  },
};
module.exports = i;
