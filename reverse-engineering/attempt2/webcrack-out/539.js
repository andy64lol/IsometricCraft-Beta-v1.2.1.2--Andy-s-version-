var n = null;
try {
  if (!(n = require("./540.js")) || !n.readFile || !n.readFileSync) {
    n = null;
  }
} catch (A) {}
module.exports = n;
