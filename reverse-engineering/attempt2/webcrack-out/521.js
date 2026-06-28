var n = (module.exports = require("./522.js"));
n.build = "light";
n.load = function (A, e, t) {
  if (typeof e == "function") {
    t = e;
    e = new n.Root();
  } else {
    e ||= new n.Root();
  }
  return e.load(A, t);
};
n.loadSync = function (A, e) {
  e ||= new n.Root();
  return e.loadSync(A);
};
n.encoder = require("./139.js");
n.decoder = require("./140.js");
n.verifier = require("./141.js");
n.converter = require("./142.js");
n.ReflectionObject = require("./30.js");
n.Namespace = require("./47.js");
n.Root = require("./91.js");
n.Enum = require("./21.js");
n.Type = require("./86.js");
n.Field = require("./31.js");
n.OneOf = require("./36.js");
n.MapField = require("./87.js");
n.Service = require("./88.js");
n.Method = require("./89.js");
n.Message = require("./90.js");
n.wrappers = require("./143.js");
n.types = require("./37.js");
n.util = require("./11.js");
n.ReflectionObject._configure(n.Root);
n.Namespace._configure(n.Type, n.Service, n.Enum);
n.Root._configure(n.Type);
n.Field._configure(n.Type);
