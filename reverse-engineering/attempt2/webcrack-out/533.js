module.exports = i;
var n =
  /^(?:do|if|in|for|let|new|try|var|case|else|enum|eval|false|null|this|true|void|with|break|catch|class|const|super|throw|while|yield|delete|export|import|public|return|static|switch|typeof|default|extends|finally|package|private|continue|debugger|function|arguments|interface|protected|implements|instanceof)$/;
function i(A, e) {
  if (typeof A == "string") {
    e = A;
    A = undefined;
  }
  var t = [];
  function r(A) {
    if (typeof A != "string") {
      var e = o();
      if (i.verbose) {
        console.log("codegen: " + e);
      }
      e = "return " + e;
      if (A) {
        for (
          var n = Object.keys(A),
            s = new Array(n.length + 1),
            a = new Array(n.length),
            B = 0;
          B < n.length;
        ) {
          s[B] = n[B];
          a[B] = A[n[B++]];
        }
        s[B] = e;
        return Function.apply(null, s).apply(null, a);
      }
      return Function(e)();
    }
    for (var c = new Array(arguments.length - 1), g = 0; g < c.length;) {
      c[g] = arguments[++g];
    }
    g = 0;
    A = A.replace(/%([%dfijs])/g, function (A, e) {
      var t = c[g++];
      switch (e) {
        case "d":
        case "f":
          return String(Number(t));
        case "i":
          return String(Math.floor(t));
        case "j":
          return JSON.stringify(t);
        case "s":
          return String(t);
      }
      return "%";
    });
    if (g !== c.length) {
      throw Error("parameter count mismatch");
    }
    t.push(A);
    return r;
  }
  function o(i) {
    return (
      "function " +
      (function (A) {
        if (!A) {
          return "";
        }
        if (!(A = String(A).replace(/[^\w$]/g, ""))) {
          return "";
        }
        if (/^\d/.test(A)) {
          A = "_" + A;
        }
        if (n.test(A)) {
          return A + "_";
        } else {
          return A;
        }
      })(i || e) +
      "(" +
      ((A && A.join(",")) || "") +
      "){\n  " +
      t.join("\n  ") +
      "\n}"
    );
  }
  r.toString = o;
  return r;
}
i.verbose = false;
