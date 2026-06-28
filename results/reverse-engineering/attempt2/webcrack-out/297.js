const n = require("./4.js");
const i = require("./1.js");
const r = require("./3.js");
const o = new (require("./28.js"))();
module.exports = class {
  constructor(A) {
    this.runtime = A;
  }
  getInfo() {
    return {
      id: "jgWebsiteRequests",
      name: "Website Requests",
      color1: "#004299",
      color2: "#003478",
      blocks: [
        {
          opcode: "encodeTextForURL",
          text: n({
            id: "jgWebsiteRequests.blocks.encodeTextForURL",
            default: "encode [TEXT] for URL",
            description: "Encodes text to be usable in a URL.",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            TEXT: {
              type: r.STRING,
              defaultValue: n({
                id: "jgWebsiteRequests.text_encode_for_url",
                default: "Text here",
                description: "The text to encode.",
              }),
            },
          },
        },
        {
          opcode: "decodeUrlForText",
          text: n({
            id: "jgWebsiteRequests.blocks.decodeUrlForText",
            default: "decode [TEXT] for text",
            description:
              "Decodes text used in query parameters and other areas.",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            TEXT: {
              type: r.STRING,
              defaultValue: n({
                id: "jgWebsiteRequests.text_decode_for_url",
                default: "Text%20here",
                description: "The text to decode.",
              }),
            },
          },
        },
        {
          opcode: "getWebsiteContent",
          text: n({
            id: "jgWebsiteRequests.blocks.getWebsiteContent",
            default: "get [WEBSITE]'s content",
            description:
              "Gets the contents of the specified website. Includes HTML if it's a normal website.",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            WEBSITE: {
              type: r.STRING,
              defaultValue: n({
                id: "jgWebsiteRequests.website_fetch_content",
                default: "https://www.google.com",
                description: "The website to get the content of.",
              }),
            },
          },
        },
        {
          opcode: "getWebsiteBinaryData",
          text: n({
            id: "jgWebsiteRequests.blocks.getWebsiteBinaryData",
            default: "get binary data from [WEBSITE]",
            description: "Gets the data of the specified website.",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            WEBSITE: {
              type: r.STRING,
              defaultValue: n({
                id: "jgWebsiteRequests.website_fetch_content",
                default: "https://www.google.com",
                description: "The website to get the content of.",
              }),
            },
          },
        },
        {
          opcode: "postWithContentToWebsite",
          text: n({
            id: "jgWebsiteRequests.blocks.postWithContentToWebsite",
            default: "post [CONTENT] as [KEY] to [WEBSITE]",
            description:
              "Posts to a website using a JSON body with the key text set to the content.",
          }),
          disableMonitor: true,
          blockType: i.REPORTER,
          arguments: {
            CONTENT: {
              type: r.STRING,
              defaultValue: n({
                id: "jgWebsiteRequests.website_post_content",
                default: "value",
                description: "The content of the key to post.",
              }),
            },
            KEY: {
              type: r.STRING,
              defaultValue: n({
                id: "jgWebsiteRequests.website_post_key",
                default: "key",
                description: "The key in the request body to post.",
              }),
            },
            WEBSITE: {
              type: r.STRING,
              defaultValue: n({
                id: "jgWebsiteRequests.website_post_website",
                default: "https://httpbin.org/post",
                description: "The website to post the key and content to.",
              }),
            },
          },
        },
      ],
    };
  }
  encodeTextForURL(A) {
    return encodeURIComponent(String(A.TEXT));
  }
  decodeUrlForText(A) {
    return decodeURI(String(A.TEXT));
  }
  getWebsiteContent(A) {
    return new Promise((e) => {
      if (window && !window.fetch) {
        return e("");
      }
      const t = A.WEBSITE.replace("rawRequest()", "");
      fetch(t, {
        cache: "no-cache",
      })
        .then((A) => {
          A.text()
            .then((A) => {
              e(String(A));
            })
            .catch(() => {
              e("");
            });
        })
        .catch(() => {
          e("");
        });
    });
  }
  getWebsiteBinaryData(A) {
    return new Promise((e) => {
      if (window && !window.fetch) {
        return e("[]");
      }
      const t = A.WEBSITE.replace("rawRequest()", "");
      fetch(t, {
        cache: "no-cache",
      })
        .then((A) => {
          A.arrayBuffer()
            .then((A) => {
              e(String(JSON.stringify(o.bufferToArray(A))));
            })
            .catch(() => {
              e("[]");
            });
        })
        .catch(() => {
          e("[]");
        });
    });
  }
  postWithContentToWebsite(A) {
    return new Promise((e) => {
      if (window && !window.fetch) {
        return e("");
      }
      const t = {};
      const n = String(A.CONTENT);
      let i = true;
      try {
        JSON.parse(n);
      } catch (A) {
        i = false;
      }
      t[String(A.KEY)] =
        n === "true" ||
        (n !== "false" &&
          (Number(n)
            ? Number(n)
            : n === "null"
              ? null
              : i
                ? JSON.parse(n)
                : n));
      fetch(A.WEBSITE, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-cache",
        body: JSON.stringify(t),
      })
        .then((A) => {
          A.text()
            .then((A) => {
              e(String(A));
            })
            .catch(() => {
              e("");
            });
        })
        .catch(() => {
          e("");
        });
    });
  }
};
