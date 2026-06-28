function n(A, e, t) {
  if (
    (e = (function (A) {
      var e = (function (A, e) {
        if (typeof A != "object" || !A) {
          return A;
        }
        var t = A[Symbol.toPrimitive];
        if (t !== undefined) {
          var n = t.call(A, e || "default");
          if (typeof n != "object") {
            return n;
          }
          throw new TypeError("@@toPrimitive must return a primitive value.");
        }
        return (e === "string" ? String : Number)(A);
      })(A, "string");
      if (typeof e == "symbol") {
        return e;
      } else {
        return e + "";
      }
    })(e)) in A
  ) {
    Object.defineProperty(A, e, {
      value: t,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  } else {
    A[e] = t;
  }
  return A;
}
const i = require("./4.js");
const r = require("./1.js");
const o = require("./3.js");
const s = "https://proxy.jwklong.repl.co";
const a = "https://postlit.dev/";
module.exports = class {
  constructor(A) {
    n(this, "loginData", {
      username: "",
      token: "",
    });
    n(this, "latestPost", "");
    this.runtime = A;
  }
  getInfo() {
    return {
      id: "jwPostLit",
      name: "postLit",
      color2: "#14f789",
      color1: "#0fd173",
      blocks: [
        {
          opcode: "categorySignIn",
          text: i({
            id: "jwPostLit.blocks.categorySignIn",
            default: "Sign In",
            description: "Sign in to postLit.",
          }),
          blockType: r.LABEL,
        },
        {
          opcode: "signIn",
          text: i({
            id: "jwPostLit.blocks.signIn",
            default: "sign in [USER] [PASS]",
            description: "Sign in to postLit.",
          }),
          disableMonitor: true,
          blockType: r.COMMAND,
          arguments: {
            USER: {
              type: o.STRING,
              defaultValue: "username",
            },
            PASS: {
              type: o.STRING,
              defaultValue: "password",
            },
          },
        },
        {
          opcode: "currentUsername",
          text: i({
            id: "jwPostLit.blocks.currentUsername",
            default: "username",
            description: "Username for your postLit account.",
          }),
          disableMonitor: false,
          blockType: r.REPORTER,
        },
        {
          opcode: "currentToken",
          text: i({
            id: "jwPostLit.blocks.currentToken",
            default: "token",
            description: "Token for your postLit account.",
          }),
          disableMonitor: false,
          blockType: r.REPORTER,
        },
        {
          opcode: "isSignedIn",
          text: i({
            id: "jwPostLit.blocks.isSignedIn",
            default: "signed in?",
            description:
              "Checks if you are currently signed into a postLit account.",
          }),
          disableMonitor: false,
          blockType: r.BOOLEAN,
        },
        "---",
        {
          opcode: "categoryPosts",
          text: i({
            id: "jwPostLit.blocks.categoryPosts",
            default: "Posts",
            description: "Blocks to create and get data from posts",
          }),
          blockType: r.LABEL,
        },
        {
          opcode: "createPost",
          text: i({
            id: "jwPostLit.blocks.createPost",
            default: "create post [STRING]",
            description: "Create a post.",
          }),
          disableMonitor: true,
          blockType: r.COMMAND,
          arguments: {
            STRING: {
              type: o.STRING,
              defaultValue: "post",
            },
          },
        },
        {
          opcode: "getLatestPost",
          text: i({
            id: "jwPostLit.blocks.getLatestPost",
            default: "latest post id",
            description:
              "Gets the ID of the latest post made with the create post block.",
          }),
          disableMonitor: false,
          blockType: r.REPORTER,
        },
        "---",
        {
          opcode: "getPost",
          text: i({
            id: "jwPostLit.blocks.getPost",
            default: "get post [ID] [WANTS]",
            description: "Gets some data from a post.",
          }),
          disableMonitor: true,
          blockType: r.REPORTER,
          arguments: {
            ID: {
              type: o.STRING,
              defaultValue: "id",
            },
            WANTS: {
              type: o.STRING,
              defaultValue: "json",
              menu: "getPostWants",
            },
          },
        },
        {
          opcode: "likePost",
          text: i({
            id: "jwPostLit.blocks.likePost",
            default: "like post [ID]",
            description: "Like a post.",
          }),
          disableMonitor: true,
          blockType: r.COMMAND,
          arguments: {
            ID: {
              type: o.STRING,
              defaultValue: "id",
            },
          },
        },
        {
          opcode: "unlikePost",
          text: i({
            id: "jwPostLit.blocks.unlikePost",
            default: "unlike post [ID]",
            description: "Unlike a post.",
          }),
          disableMonitor: true,
          blockType: r.COMMAND,
          arguments: {
            ID: {
              type: o.STRING,
              defaultValue: "id",
            },
          },
        },
      ],
      menus: {
        getPostWants: [
          "json",
          "author",
          "content",
          "time",
          "comments",
          "likes",
          "likers",
          "reposts",
        ],
      },
    };
  }
  async signIn(A, e) {
    const t = String(A.USER);
    const n = String(A.PASS);
    var i = await fetch(s, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        url: a + "signin",
        method: "POST",
        body: {
          username: t,
          password: n,
        },
      }),
    });
    var r = await i.json();
    if (r.success) {
      this.loginData = {
        username: t,
        token: r.token,
      };
    }
  }
  currentUsername(A, e) {
    return this.loginData.username;
  }
  currentToken(A, e) {
    return this.loginData.token;
  }
  isSignedIn(A, e) {
    return this.loginData.token !== "";
  }
  async createPost(A, e) {
    const t = String(A.STRING);
    var n = await fetch(s, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        url: a + "post",
        method: "POST",
        headers: {
          cookie: "token=" + this.loginData.token,
        },
        body: {
          content: t,
        },
      }),
    });
    const i = await n.json();
    if (i.success) {
      this.latestPost = i.success.split("/")[2];
    }
  }
  getLatestPost(A, e) {
    return this.latestPost;
  }
  async getPost(A, e) {
    const t = String(A.ID);
    const n = String(A.WANTS);
    const i = a + "posts/" + t + "/data/";
    var r = await fetch(s, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        url: i,
        headers: {
          cookie: "token=" + this.loginData.token,
        },
      }),
    });
    const o = await r.json();
    switch (n) {
      case "json":
        return JSON.stringify(o);
      case "author":
        return o.author;
      case "content":
        return o.content;
      case "time":
        return o.time;
      case "comments":
        return o.comments;
      case "likes":
        return (o.likes || []).length;
      case "likers":
        return JSON.stringify(o.likes || []);
      case "reposts":
        return o.reposts || 0;
      default:
        return "";
    }
  }
  likePost(A, e) {
    const t = String(A.ID);
    fetch(s, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: {
        url: a + "like",
        method: "POST",
        headers: {
          cookie: "token=" + this.loginData.token,
        },
        body: {
          post: t,
        },
      },
    });
  }
  unlikePost(A, e) {
    const t = String(A.ID);
    fetch(s, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: {
        url: a + "unlike",
        method: "POST",
        headers: {
          cookie: "token=" + this.loginData.token,
        },
        body: {
          post: t,
        },
      },
    });
  }
};
