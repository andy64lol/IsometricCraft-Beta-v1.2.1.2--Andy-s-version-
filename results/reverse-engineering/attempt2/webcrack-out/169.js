var n = ["number", "date", "time", "ordinal", "duration", "spellout"];
var i = ["plural", "select", "selectordinal"];
function r(A, e) {
  var t = A.pattern;
  var n = t.length;
  var i = [];
  var r = A.index;
  var s = o(A, e);
  if (s) {
    i.push(s);
  }
  if (s && A.tokens) {
    A.tokens.push(["text", t.slice(r, A.index)]);
  }
  while (A.index < n) {
    if (t[A.index] === "}") {
      if (!e) {
        throw u(A);
      }
      break;
    }
    if (e && A.tagsType && t.slice(A.index, A.index + "</".length) === "</") {
      break;
    }
    i.push(B(A));
    r = A.index;
    if ((s = o(A, e))) {
      i.push(s);
    }
    if (s && A.tokens) {
      A.tokens.push(["text", t.slice(r, A.index)]);
    }
  }
  return i;
}
function o(A, e) {
  var t = A.pattern;
  for (
    var n = t.length,
      i = e === "plural" || e === "selectordinal",
      r = !!A.tagsType,
      o = e === "{style}",
      a = "";
    A.index < n;
  ) {
    var B = t[A.index];
    if (
      B === "{" ||
      B === "}" ||
      (i && B === "#") ||
      (r && B === "<") ||
      (o && s(B.charCodeAt(0)))
    ) {
      break;
    }
    if (B === "'") {
      if ((B = t[++A.index]) === "'") {
        a += B;
        ++A.index;
      } else if (
        B === "{" ||
        B === "}" ||
        (i && B === "#") ||
        (r && B === "<") ||
        o
      ) {
        for (a += B; ++A.index < n;) {
          if ((B = t[A.index]) === "'" && t[A.index + 1] === "'") {
            a += "'";
            ++A.index;
          } else {
            if (B === "'") {
              ++A.index;
              break;
            }
            a += B;
          }
        }
      } else {
        a += "'";
      }
    } else {
      a += B;
      ++A.index;
    }
  }
  return a;
}
function s(A) {
  return (
    (A >= 9 && A <= 13) ||
    A === 32 ||
    A === 133 ||
    A === 160 ||
    A === 6158 ||
    (A >= 8192 && A <= 8205) ||
    A === 8232 ||
    A === 8233 ||
    A === 8239 ||
    A === 8287 ||
    A === 8288 ||
    A === 12288 ||
    A === 65279
  );
}
function a(A) {
  for (
    var e = A.pattern, t = e.length, n = A.index;
    A.index < t && s(e.charCodeAt(A.index));
  ) {
    ++A.index;
  }
  if (n < A.index && A.tokens) {
    A.tokens.push(["space", A.pattern.slice(n, A.index)]);
  }
}
function B(A) {
  var e = A.pattern;
  if (e[A.index] === "#") {
    if (A.tokens) {
      A.tokens.push(["syntax", "#"]);
    }
    ++A.index;
    return ["#"];
  }
  var t = (function (A) {
    var e = A.tagsType;
    if (!e || A.pattern[A.index] !== "<") {
      return;
    }
    if (A.pattern.slice(A.index, A.index + "</".length) === "</") {
      throw u(A, null, "closing tag without matching opening tag");
    }
    if (A.tokens) {
      A.tokens.push(["syntax", "<"]);
    }
    ++A.index;
    var t = c(A, true);
    if (!t) {
      throw u(A, "placeholder id");
    }
    if (A.tokens) {
      A.tokens.push(["id", t]);
    }
    a(A);
    if (A.pattern.slice(A.index, A.index + "/>".length) === "/>") {
      if (A.tokens) {
        A.tokens.push(["syntax", "/>"]);
      }
      A.index += "/>".length;
      return [t, e];
    }
    if (A.pattern[A.index] !== ">") {
      throw u(A, ">");
    }
    if (A.tokens) {
      A.tokens.push(["syntax", ">"]);
    }
    ++A.index;
    var n = r(A, e);
    var i = A.index;
    if (A.pattern.slice(A.index, A.index + "</".length) !== "</") {
      throw u(A, "</" + t + ">");
    }
    if (A.tokens) {
      A.tokens.push(["syntax", "</"]);
    }
    A.index += "</".length;
    var o = c(A, true);
    if (o && A.tokens) {
      A.tokens.push(["id", o]);
    }
    if (t !== o) {
      A.index = i;
      throw u(A, "</" + t + ">", "</" + o + ">");
    }
    a(A);
    if (A.pattern[A.index] !== ">") {
      throw u(A, ">");
    }
    if (A.tokens) {
      A.tokens.push(["syntax", ">"]);
    }
    ++A.index;
    return [
      t,
      e,
      {
        children: n,
      },
    ];
  })(A);
  if (t) {
    return t;
  }
  if (e[A.index] !== "{") {
    throw u(A, "{");
  }
  if (A.tokens) {
    A.tokens.push(["syntax", "{"]);
  }
  ++A.index;
  a(A);
  var i = c(A);
  if (!i) {
    throw u(A, "placeholder id");
  }
  if (A.tokens) {
    A.tokens.push(["id", i]);
  }
  a(A);
  var o = e[A.index];
  if (o === "}") {
    if (A.tokens) {
      A.tokens.push(["syntax", "}"]);
    }
    ++A.index;
    return [i];
  }
  if (o !== ",") {
    throw u(A, ", or }");
  }
  if (A.tokens) {
    A.tokens.push(["syntax", ","]);
  }
  ++A.index;
  a(A);
  var s;
  var B = c(A);
  if (!B) {
    throw u(A, "placeholder type");
  }
  if (A.tokens) {
    A.tokens.push(["type", B]);
  }
  a(A);
  if ((o = e[A.index]) === "}") {
    if (A.tokens) {
      A.tokens.push(["syntax", "}"]);
    }
    if (B === "plural" || B === "selectordinal" || B === "select") {
      throw u(A, B + " sub-messages");
    }
    ++A.index;
    return [i, B];
  }
  if (o !== ",") {
    throw u(A, ", or }");
  }
  if (A.tokens) {
    A.tokens.push(["syntax", ","]);
  }
  ++A.index;
  a(A);
  if (B === "plural" || B === "selectordinal") {
    var Q = (function (A) {
      var e = A.pattern;
      var t = e.length;
      var n = 0;
      if (e.slice(A.index, A.index + "offset:".length) === "offset:") {
        if (A.tokens) {
          A.tokens.push(["offset", "offset"], ["syntax", ":"]);
        }
        A.index += "offset:".length;
        a(A);
        var i = A.index;
        while (A.index < t && (r = e.charCodeAt(A.index)) >= 48 && r <= 57) {
          ++A.index;
        }
        if (i === A.index) {
          throw u(A, "offset number");
        }
        if (A.tokens) {
          A.tokens.push(["number", e.slice(i, A.index)]);
        }
        n = +e.slice(i, A.index);
      }
      var r;
      return n;
    })(A);
    a(A);
    s = [i, B, Q, E(A, B)];
  } else if (B === "select") {
    s = [i, B, E(A, B)];
  } else if (n.indexOf(B) >= 0) {
    s = [i, B, g(A)];
  } else {
    var l = A.index;
    var h = g(A);
    a(A);
    if (e[A.index] === "{") {
      A.index = l;
      h = E(A, B);
    }
    s = [i, B, h];
  }
  a(A);
  if (e[A.index] !== "}") {
    throw u(A, "}");
  }
  if (A.tokens) {
    A.tokens.push(["syntax", "}"]);
  }
  ++A.index;
  return s;
}
function c(A, e) {
  var t = A.pattern;
  for (var n = t.length, i = ""; A.index < n;) {
    var r = t[A.index];
    if (
      r === "{" ||
      r === "}" ||
      r === "," ||
      r === "#" ||
      r === "'" ||
      s(r.charCodeAt(0)) ||
      (e && (r === "<" || r === ">" || r === "/"))
    ) {
      break;
    }
    i += r;
    ++A.index;
  }
  return i;
}
function g(A) {
  var e = A.index;
  var t = o(A, "{style}");
  if (!t) {
    throw u(A, "placeholder style name");
  }
  if (A.tokens) {
    A.tokens.push(["style", A.pattern.slice(e, A.index)]);
  }
  return t;
}
function E(A, e) {
  for (
    var t = A.pattern, n = t.length, r = {};
    A.index < n && t[A.index] !== "}";
  ) {
    var o = c(A);
    if (!o) {
      throw u(A, "sub-message selector");
    }
    if (A.tokens) {
      A.tokens.push(["selector", o]);
    }
    a(A);
    r[o] = Q(A, e);
    a(A);
  }
  if (!r.other && i.indexOf(e) >= 0) {
    throw u(A, null, null, '"other" sub-message must be specified in ' + e);
  }
  return r;
}
function Q(A, e) {
  if (A.pattern[A.index] !== "{") {
    throw u(A, "{ to start sub-message");
  }
  if (A.tokens) {
    A.tokens.push(["syntax", "{"]);
  }
  ++A.index;
  var t = r(A, e);
  if (A.pattern[A.index] !== "}") {
    throw u(A, "} to end sub-message");
  }
  if (A.tokens) {
    A.tokens.push(["syntax", "}"]);
  }
  ++A.index;
  return t;
}
function u(A, e, t, n) {
  var i = A.pattern;
  var r = i.slice(0, A.index).split(/\r?\n/);
  var o = A.index;
  var s = r.length;
  var a = r.slice(-1)[0].length;
  t =
    t || (A.index >= i.length ? "end of message pattern" : c(A) || i[A.index]);
  n ||= (function (A, e) {
    if (A) {
      return "Expected " + A + " but found " + e;
    } else {
      return "Unexpected " + e + " found";
    }
  })(e, t);
  return new l((n += " in " + i.replace(/\r?\n/g, "\n")), e, t, o, s, a);
}
function l(A, e, t, n, i, r) {
  Error.call(this, A);
  this.name = "SyntaxError";
  this.message = A;
  this.expected = e;
  this.found = t;
  this.offset = n;
  this.line = i;
  this.column = r;
}
exports = module.exports = function (A, e) {
  return r(
    {
      pattern: String(A),
      index: 0,
      tagsType: (e && e.tagsType) || null,
      tokens: (e && e.tokens) || null,
    },
    "",
  );
};
l.prototype = Object.create(Error.prototype);
exports.SyntaxError = l;
