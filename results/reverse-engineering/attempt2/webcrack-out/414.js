const n = require("./3.js");
const i = require("./1.js");
const r = require("./2.js");
module.exports = class {
  getInfo() {
    return {
      id: "profanityAPI",
      name: "Censorship",
      blocks: [
        {
          opcode: "checkProfanity",
          blockType: i.REPORTER,
          disableMonitor: false,
          text: "remove profanity from [TEXT]",
          arguments: {
            TEXT: {
              type: n.STRING,
              defaultValue: "Hello, I love pizza!",
            },
          },
        },
      ],
    };
  }
  checkProfanity(A) {
    let e = A.TEXT;
    const t = encodeURIComponent(r.toString(e));
    return fetch(`https://www.purgomalum.com/service/plain?text=${t}`)
      .then((A) => A.text())
      .catch(() => "");
  }
};
