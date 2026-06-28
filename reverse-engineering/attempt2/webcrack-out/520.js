var n = (module.exports = require("./521.js"));
n.build = "full";
n.tokenize = require("./144.js");
n.parse = require("./541.js");
n.common = require("./542.js");
n.Root._configure(n.Type, n.parse, n.common);
