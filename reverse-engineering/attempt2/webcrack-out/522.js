var n = exports;
function i() {
  n.util._configure();
  n.Writer._configure(n.BufferWriter);
  n.Reader._configure(n.BufferReader);
}
n.build = "minimal";
n.Writer = require("./84.js");
n.BufferWriter = require("./530.js");
n.Reader = require("./85.js");
n.BufferReader = require("./531.js");
n.util = require("./20.js");
n.rpc = require("./137.js");
n.roots = require("./138.js");
n.configure = i;
i();
