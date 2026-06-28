const n = require("./3.js");
const i = require("./1.js");
const r = require("./16.js").validateArray;
const o = new (require("./28.js"))();
const s = require("./2.js");
const a = require("./411.js");
module.exports = class {
  getInfo() {
    return {
      id: "shovellzcompresss",
      name: "LZ Compress",
      blocks: [
        {
          opcode: "compress",
          blockType: i.REPORTER,
          text: "compress [TEXT] to [TYPE]",
          arguments: {
            TEXT: {
              type: n.STRING,
              defaultValue: "Hello world!",
            },
            TYPE: {
              type: n.STRING,
              menu: "COMPRESSIONTYPES",
            },
          },
        },
        {
          opcode: "decompress",
          blockType: i.REPORTER,
          text: "decompress [TEXT] from [TYPE]",
          arguments: {
            TEXT: {
              type: n.STRING,
              defaultValue: "҅〶惶@✰Ӏ葀",
            },
            TYPE: {
              type: n.STRING,
              menu: "COMPRESSIONTYPES",
            },
          },
        },
      ],
      menus: {
        COMPRESSIONTYPES: {
          acceptReporters: true,
          items: [
            "Raw",
            "Base64",
            "EncodedURIComponent",
            "ArrayBuffer",
            "UTF16",
          ],
        },
      },
    };
  }
  compress(A) {
    const e = s.toString(A.TEXT);
    if (A.TYPE == "Raw") {
      return a.compress(e);
    }
    if (A.TYPE == "Base64") {
      return a.compressToBase64(e);
    }
    if (A.TYPE == "EncodedURIComponent") {
      return a.compressToEncodedURIComponent(e);
    }
    if (A.TYPE == "ArrayBuffer") {
      const A = a.compressToUint8Array(e);
      const t = o.uint8ArrayToBuffer(A);
      const n = o.bufferToArray(t);
      return JSON.stringify(n);
    }
    if (A.TYPE == "UTF16") {
      return a.compressToUTF16(e);
    } else {
      return "";
    }
  }
  decompress(A) {
    try {
      const e = s.toString(A.TEXT);
      if (A.TYPE == "Raw") {
        return a.decompress(e) || "";
      }
      if (A.TYPE == "Base64") {
        return a.decompressFromBase64(e) || "";
      }
      if (A.TYPE == "EncodedURIComponent") {
        return a.decompressFromEncodedURIComponent(e) || "";
      }
      if (A.TYPE == "ArrayBuffer") {
        const A = r(e);
        if (!A.isValid) {
          return "";
        }
        const t = o.arrayToBuffer(A.array);
        const n = o.bufferToUint8Array(t);
        return a.decompressFromUint8Array(n) || "";
      }
      if (A.TYPE == "UTF16") {
        return a.decompressFromUTF16(e) || "";
      }
    } catch (A) {
      console.error("decompress error", A);
    }
    return "";
  }
};
