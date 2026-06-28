var t = "long";
var n = "short";
var i = "numeric";
module.exports = {
  number: {
    decimal: {
      style: "decimal",
    },
    integer: {
      style: "decimal",
      maximumFractionDigits: 0,
    },
    currency: {
      style: "currency",
      currency: "USD",
    },
    percent: {
      style: "percent",
    },
    default: {
      style: "decimal",
    },
  },
  date: {
    short: {
      month: i,
      day: i,
      year: "2-digit",
    },
    medium: {
      month: n,
      day: i,
      year: i,
    },
    long: {
      month: t,
      day: i,
      year: i,
    },
    full: {
      month: t,
      day: i,
      year: i,
      weekday: t,
    },
    default: {
      month: n,
      day: i,
      year: i,
    },
  },
  time: {
    short: {
      hour: i,
      minute: i,
    },
    medium: {
      hour: i,
      minute: i,
      second: i,
    },
    long: {
      hour: i,
      minute: i,
      second: i,
      timeZoneName: n,
    },
    full: {
      hour: i,
      minute: i,
      second: i,
      timeZoneName: n,
    },
    default: {
      hour: i,
      minute: i,
      second: i,
    },
  },
  duration: {
    default: {
      hours: {
        minimumIntegerDigits: 1,
        maximumFractionDigits: 0,
      },
      minutes: {
        minimumIntegerDigits: 2,
        maximumFractionDigits: 0,
      },
      seconds: {
        minimumIntegerDigits: 2,
        maximumFractionDigits: 3,
      },
    },
  },
  parseNumberPattern: function (A) {
    if (A) {
      var e = {};
      var t = A.match(/\b[A-Z]{3}\b/i);
      var n = A.replace(/[^¤]/g, "").length;
      if (!n && t) {
        n = 1;
      }
      if (n) {
        e.style = "currency";
        e.currencyDisplay = n === 1 ? "symbol" : n === 2 ? "code" : "name";
        e.currency = t ? t[0].toUpperCase() : "USD";
      } else if (A.indexOf("%") >= 0) {
        e.style = "percent";
      }
      if (!/[@#0]/.test(A)) {
        if (e.style) {
          return e;
        } else {
          return undefined;
        }
      }
      e.useGrouping = A.indexOf(",") >= 0;
      if (/E\+?[@#0]+/i.test(A) || A.indexOf("@") >= 0) {
        var i = A.replace(/E\+?[@#0]+|[^@#0]/gi, "");
        e.minimumSignificantDigits = Math.min(
          Math.max(i.replace(/[^@0]/g, "").length, 1),
          21,
        );
        e.maximumSignificantDigits = Math.min(Math.max(i.length, 1), 21);
      } else {
        var r = A.replace(/[^#0.]/g, "").split(".");
        for (var o = r[0], s = o.length - 1; o[s] === "0";) {
          --s;
        }
        e.minimumIntegerDigits = Math.min(Math.max(o.length - 1 - s, 1), 21);
        var a = r[1] || "";
        for (s = 0; a[s] === "0";) {
          ++s;
        }
        for (
          e.minimumFractionDigits = Math.min(Math.max(s, 0), 20);
          a[s] === "#";
        ) {
          ++s;
        }
        e.maximumFractionDigits = Math.min(Math.max(s, 0), 20);
      }
      return e;
    }
  },
  parseDatePattern: function (A) {
    if (A) {
      var e = {};
      for (var r = 0; r < A.length;) {
        for (var o = A[r], s = 1; A[++r] === o;) {
          ++s;
        }
        switch (o) {
          case "G":
            e.era = s === 5 ? "narrow" : s === 4 ? t : n;
            break;
          case "y":
          case "Y":
            e.year = s === 2 ? "2-digit" : i;
            break;
          case "M":
          case "L":
            s = Math.min(Math.max(s - 1, 0), 4);
            e.month = [i, "2-digit", n, t, "narrow"][s];
            break;
          case "E":
          case "e":
          case "c":
            e.weekday = s === 5 ? "narrow" : s === 4 ? t : n;
            break;
          case "d":
          case "D":
            e.day = s === 2 ? "2-digit" : i;
            break;
          case "h":
          case "K":
            e.hour12 = true;
            e.hour = s === 2 ? "2-digit" : i;
            break;
          case "H":
          case "k":
            e.hour12 = false;
            e.hour = s === 2 ? "2-digit" : i;
            break;
          case "m":
            e.minute = s === 2 ? "2-digit" : i;
            break;
          case "s":
          case "S":
            e.second = s === 2 ? "2-digit" : i;
            break;
          case "z":
          case "Z":
          case "v":
          case "V":
            e.timeZoneName = s === 1 ? n : t;
        }
      }
      if (Object.keys(e).length) {
        return e;
      } else {
        return undefined;
      }
    }
  },
};
