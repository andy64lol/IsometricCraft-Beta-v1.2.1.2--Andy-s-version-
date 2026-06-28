var n = "one";
var i = "two";
var r = "few";
var o = "many";
var s = "other";
var a = [
  function (A) {
    if (+A === 1) {
      return n;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e >= 0 && e <= 1) {
      return n;
    } else {
      return s;
    }
  },
  function (A) {
    if (Math.floor(Math.abs(+A)) === 0 || +A === 1) {
      return n;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e === 0) {
      return "zero";
    } else if (e === 1) {
      return n;
    } else if (e === 2) {
      return i;
    } else if (e % 100 >= 3 && e % 100 <= 10) {
      return r;
    } else if (e % 100 >= 11 && e % 100 <= 99) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    var t = (A + ".").split(".")[1].length;
    if (e === 1 && t === 0) {
      return n;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e % 10 == 1 && e % 100 != 11) {
      return n;
    } else if (e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 12 || e % 100 > 14)) {
      return r;
    } else if (
      e % 10 == 0 ||
      (e % 10 >= 5 && e % 10 <= 9) ||
      (e % 100 >= 11 && e % 100 <= 14)
    ) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e % 10 == 1 && e % 100 != 11 && e % 100 != 71 && e % 100 != 91) {
      return n;
    } else if (e % 10 == 2 && e % 100 != 12 && e % 100 != 72 && e % 100 != 92) {
      return i;
    } else if (
      ((e % 10 >= 3 && e % 10 <= 4) || e % 10 == 9) &&
      (e % 100 < 10 || e % 100 > 19) &&
      (e % 100 < 70 || e % 100 > 79) &&
      (e % 100 < 90 || e % 100 > 99)
    ) {
      return r;
    } else if (e !== 0 && e % 1000000 == 0) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    var t = (A + ".").split(".")[1].length;
    var i = +(A + ".").split(".")[1];
    if (
      (t === 0 && e % 10 == 1 && e % 100 != 11) ||
      (i % 10 == 1 && i % 100 != 11)
    ) {
      return n;
    } else if (
      (t === 0 &&
        e % 10 >= 2 &&
        e % 10 <= 4 &&
        (e % 100 < 12 || e % 100 > 14)) ||
      (i % 10 >= 2 && i % 10 <= 4 && (i % 100 < 12 || i % 100 > 14))
    ) {
      return r;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    var t = (A + ".").split(".")[1].length;
    if (e === 1 && t === 0) {
      return n;
    } else if (e >= 2 && e <= 4 && t === 0) {
      return r;
    } else if (t !== 0) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e === 0) {
      return "zero";
    } else if (e === 1) {
      return n;
    } else if (e === 2) {
      return i;
    } else if (e === 3) {
      return r;
    } else if (e === 6) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    var t = +("" + A).replace(/^[^.]*.?|0+$/g, "");
    if (+A === 1 || (t !== 0 && (e === 0 || e === 1))) {
      return n;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    var t = (A + ".").split(".")[1].length;
    var o = +(A + ".").split(".")[1];
    if ((t === 0 && e % 100 == 1) || o % 100 == 1) {
      return n;
    } else if ((t === 0 && e % 100 == 2) || o % 100 == 2) {
      return i;
    } else if (
      (t === 0 && e % 100 >= 3 && e % 100 <= 4) ||
      (o % 100 >= 3 && o % 100 <= 4)
    ) {
      return r;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    if (e === 0 || e === 1) {
      return n;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    var t = (A + ".").split(".")[1].length;
    var i = +(A + ".").split(".")[1];
    if (
      (t === 0 && (e === 1 || e === 2 || e === 3)) ||
      (t === 0 && e % 10 != 4 && e % 10 != 6 && e % 10 != 9) ||
      (t !== 0 && i % 10 != 4 && i % 10 != 6 && i % 10 != 9)
    ) {
      return n;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e === 1) {
      return n;
    } else if (e === 2) {
      return i;
    } else if (e >= 3 && e <= 6) {
      return r;
    } else if (e >= 7 && e <= 10) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e === 1 || e === 11) {
      return n;
    } else if (e === 2 || e === 12) {
      return i;
    } else if ((e >= 3 && e <= 10) || (e >= 13 && e <= 19)) {
      return r;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    var t = (A + ".").split(".")[1].length;
    if (t === 0 && e % 10 == 1) {
      return n;
    } else if (t === 0 && e % 10 == 2) {
      return i;
    } else if (
      t !== 0 ||
      (e % 100 != 0 &&
        e % 100 != 20 &&
        e % 100 != 40 &&
        e % 100 != 60 &&
        e % 100 != 80)
    ) {
      if (t !== 0) {
        return o;
      } else {
        return s;
      }
    } else {
      return r;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    var t = (A + ".").split(".")[1].length;
    var r = +A;
    if (e === 1 && t === 0) {
      return n;
    } else if (e === 2 && t === 0) {
      return i;
    } else if (t === 0 && (r < 0 || r > 10) && r % 10 == 0) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    var t = +("" + A).replace(/^[^.]*.?|0+$/g, "");
    if ((t === 0 && e % 10 == 1 && e % 100 != 11) || t !== 0) {
      return n;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e === 1) {
      return n;
    } else if (e === 2) {
      return i;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e === 0) {
      return "zero";
    } else if (e === 1) {
      return n;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    var t = +A;
    if (t === 0) {
      return "zero";
    } else if ((e !== 0 && e !== 1) || t === 0) {
      return s;
    } else {
      return n;
    }
  },
  function (A) {
    var e = +(A + ".").split(".")[1];
    var t = +A;
    if (t % 10 == 1 && (t % 100 < 11 || t % 100 > 19)) {
      return n;
    } else if (t % 10 >= 2 && t % 10 <= 9 && (t % 100 < 11 || t % 100 > 19)) {
      return r;
    } else if (e !== 0) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = (A + ".").split(".")[1].length;
    var t = +(A + ".").split(".")[1];
    var i = +A;
    if (
      i % 10 == 0 ||
      (i % 100 >= 11 && i % 100 <= 19) ||
      (e === 2 && t % 100 >= 11 && t % 100 <= 19)
    ) {
      return "zero";
    } else if (
      (i % 10 == 1 && i % 100 != 11) ||
      (e === 2 && t % 10 == 1 && t % 100 != 11) ||
      (e !== 2 && t % 10 == 1)
    ) {
      return n;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    var t = (A + ".").split(".")[1].length;
    var i = +(A + ".").split(".")[1];
    if (
      (t === 0 && e % 10 == 1 && e % 100 != 11) ||
      (i % 10 == 1 && i % 100 != 11)
    ) {
      return n;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    var t = (A + ".").split(".")[1].length;
    var i = +A;
    if (e === 1 && t === 0) {
      return n;
    } else if (
      t !== 0 ||
      i === 0 ||
      (i !== 1 && i % 100 >= 1 && i % 100 <= 19)
    ) {
      return r;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e === 1) {
      return n;
    } else if (e === 0 || (e % 100 >= 2 && e % 100 <= 10)) {
      return r;
    } else if (e % 100 >= 11 && e % 100 <= 19) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    var t = (A + ".").split(".")[1].length;
    if (e === 1 && t === 0) {
      return n;
    } else if (
      t === 0 &&
      e % 10 >= 2 &&
      e % 10 <= 4 &&
      (e % 100 < 12 || e % 100 > 14)
    ) {
      return r;
    } else if (
      (t === 0 && e !== 1 && e % 10 >= 0 && e % 10 <= 1) ||
      (t === 0 && e % 10 >= 5 && e % 10 <= 9) ||
      (t === 0 && e % 100 >= 12 && e % 100 <= 14)
    ) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    if (e >= 0 && e <= 1) {
      return n;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    var t = (A + ".").split(".")[1].length;
    if (t === 0 && e % 10 == 1 && e % 100 != 11) {
      return n;
    } else if (
      t === 0 &&
      e % 10 >= 2 &&
      e % 10 <= 4 &&
      (e % 100 < 12 || e % 100 > 14)
    ) {
      return r;
    } else if (
      (t === 0 && e % 10 == 0) ||
      (t === 0 && e % 10 >= 5 && e % 10 <= 9) ||
      (t === 0 && e % 100 >= 11 && e % 100 <= 14)
    ) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (Math.floor(Math.abs(+A)) === 0 || e === 1) {
      return n;
    } else if (e >= 2 && e <= 10) {
      return r;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    var t = +(A + ".").split(".")[1];
    var i = +A;
    if (i === 0 || i === 1 || (e === 0 && t === 1)) {
      return n;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    var t = (A + ".").split(".")[1].length;
    if (t === 0 && e % 100 == 1) {
      return n;
    } else if (t === 0 && e % 100 == 2) {
      return i;
    } else if ((t === 0 && e % 100 >= 3 && e % 100 <= 4) || t !== 0) {
      return r;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if ((e >= 0 && e <= 1) || (e >= 11 && e <= 99)) {
      return n;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e === 1 || e === 5 || e === 7 || e === 8 || e === 9 || e === 10) {
      return n;
    } else if (e === 2 || e === 3) {
      return i;
    } else if (e === 4) {
      return r;
    } else if (e === 6) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    if (
      e % 10 == 1 ||
      e % 10 == 2 ||
      e % 10 == 5 ||
      e % 10 == 7 ||
      e % 10 == 8 ||
      e % 100 == 20 ||
      e % 100 == 50 ||
      e % 100 == 70 ||
      e % 100 == 80
    ) {
      return n;
    } else if (
      e % 10 == 3 ||
      e % 10 == 4 ||
      e % 1000 == 100 ||
      e % 1000 == 200 ||
      e % 1000 == 300 ||
      e % 1000 == 400 ||
      e % 1000 == 500 ||
      e % 1000 == 600 ||
      e % 1000 == 700 ||
      e % 1000 == 800 ||
      e % 1000 == 900
    ) {
      return r;
    } else if (
      e === 0 ||
      e % 10 == 6 ||
      e % 100 == 40 ||
      e % 100 == 60 ||
      e % 100 == 90
    ) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if ((e % 10 != 2 && e % 10 != 3) || e % 100 == 12 || e % 100 == 13) {
      return s;
    } else {
      return r;
    }
  },
  function (A) {
    var e = +A;
    if (e === 1 || e === 3) {
      return n;
    } else if (e === 2) {
      return i;
    } else if (e === 4) {
      return r;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e === 0 || e === 7 || e === 8 || e === 9) {
      return "zero";
    } else if (e === 1) {
      return n;
    } else if (e === 2) {
      return i;
    } else if (e === 3 || e === 4) {
      return r;
    } else if (e === 5 || e === 6) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e % 10 == 1 && e % 100 != 11) {
      return n;
    } else if (e % 10 == 2 && e % 100 != 12) {
      return i;
    } else if (e % 10 == 3 && e % 100 != 13) {
      return r;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e === 1 || e === 11) {
      return n;
    } else if (e === 2 || e === 12) {
      return i;
    } else if (e === 3 || e === 13) {
      return r;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e === 1) {
      return n;
    } else if (e === 2 || e === 3) {
      return i;
    } else if (e === 4) {
      return r;
    } else if (e === 6) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e === 1 || e === 5) {
      return n;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e === 11 || e === 8 || e === 80 || e === 800) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    if (e === 1) {
      return n;
    } else if (
      e === 0 ||
      (e % 100 >= 2 && e % 100 <= 20) ||
      e % 100 == 40 ||
      e % 100 == 60 ||
      e % 100 == 80
    ) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e % 10 == 6 || e % 10 == 9 || (e % 10 == 0 && e !== 0)) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = Math.floor(Math.abs(+A));
    if (e % 10 == 1 && e % 100 != 11) {
      return n;
    } else if (e % 10 == 2 && e % 100 != 12) {
      return i;
    } else if ((e % 10 != 7 && e % 10 != 8) || e % 100 == 17 || e % 100 == 18) {
      return s;
    } else {
      return o;
    }
  },
  function (A) {
    var e = +A;
    if (e === 1) {
      return n;
    } else if (e === 2 || e === 3) {
      return i;
    } else if (e === 4) {
      return r;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e >= 1 && e <= 4) {
      return n;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e === 1 || e === 5 || (e >= 7 && e <= 9)) {
      return n;
    } else if (e === 2 || e === 3) {
      return i;
    } else if (e === 4) {
      return r;
    } else if (e === 6) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e === 1) {
      return n;
    } else if (e % 10 == 4 && e % 100 != 14) {
      return o;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if ((e % 10 != 1 && e % 10 != 2) || e % 100 == 11 || e % 100 == 12) {
      return s;
    } else {
      return n;
    }
  },
  function (A) {
    var e = +A;
    if (e % 10 == 6 || e % 10 == 9 || e === 10) {
      return r;
    } else {
      return s;
    }
  },
  function (A) {
    var e = +A;
    if (e % 10 == 3 && e % 100 != 13) {
      return r;
    } else {
      return s;
    }
  },
];
module.exports = {
  af: {
    cardinal: a[0],
  },
  ak: {
    cardinal: a[1],
  },
  am: {
    cardinal: a[2],
  },
  ar: {
    cardinal: a[3],
  },
  ars: {
    cardinal: a[3],
  },
  as: {
    cardinal: a[2],
    ordinal: a[34],
  },
  asa: {
    cardinal: a[0],
  },
  ast: {
    cardinal: a[4],
  },
  az: {
    cardinal: a[0],
    ordinal: a[35],
  },
  be: {
    cardinal: a[5],
    ordinal: a[36],
  },
  bem: {
    cardinal: a[0],
  },
  bez: {
    cardinal: a[0],
  },
  bg: {
    cardinal: a[0],
  },
  bh: {
    cardinal: a[1],
  },
  bn: {
    cardinal: a[2],
    ordinal: a[34],
  },
  br: {
    cardinal: a[6],
  },
  brx: {
    cardinal: a[0],
  },
  bs: {
    cardinal: a[7],
  },
  ca: {
    cardinal: a[4],
    ordinal: a[37],
  },
  ce: {
    cardinal: a[0],
  },
  cgg: {
    cardinal: a[0],
  },
  chr: {
    cardinal: a[0],
  },
  ckb: {
    cardinal: a[0],
  },
  cs: {
    cardinal: a[8],
  },
  cy: {
    cardinal: a[9],
    ordinal: a[38],
  },
  da: {
    cardinal: a[10],
  },
  de: {
    cardinal: a[4],
  },
  dsb: {
    cardinal: a[11],
  },
  dv: {
    cardinal: a[0],
  },
  ee: {
    cardinal: a[0],
  },
  el: {
    cardinal: a[0],
  },
  en: {
    cardinal: a[4],
    ordinal: a[39],
  },
  eo: {
    cardinal: a[0],
  },
  es: {
    cardinal: a[0],
  },
  et: {
    cardinal: a[4],
  },
  eu: {
    cardinal: a[0],
  },
  fa: {
    cardinal: a[2],
  },
  ff: {
    cardinal: a[12],
  },
  fi: {
    cardinal: a[4],
  },
  fil: {
    cardinal: a[13],
    ordinal: a[0],
  },
  fo: {
    cardinal: a[0],
  },
  fr: {
    cardinal: a[12],
    ordinal: a[0],
  },
  fur: {
    cardinal: a[0],
  },
  fy: {
    cardinal: a[4],
  },
  ga: {
    cardinal: a[14],
    ordinal: a[0],
  },
  gd: {
    cardinal: a[15],
    ordinal: a[40],
  },
  gl: {
    cardinal: a[4],
  },
  gsw: {
    cardinal: a[0],
  },
  gu: {
    cardinal: a[2],
    ordinal: a[41],
  },
  guw: {
    cardinal: a[1],
  },
  gv: {
    cardinal: a[16],
  },
  ha: {
    cardinal: a[0],
  },
  haw: {
    cardinal: a[0],
  },
  he: {
    cardinal: a[17],
  },
  hi: {
    cardinal: a[2],
    ordinal: a[41],
  },
  hr: {
    cardinal: a[7],
  },
  hsb: {
    cardinal: a[11],
  },
  hu: {
    cardinal: a[0],
    ordinal: a[42],
  },
  hy: {
    cardinal: a[12],
    ordinal: a[0],
  },
  ia: {
    cardinal: a[4],
  },
  io: {
    cardinal: a[4],
  },
  is: {
    cardinal: a[18],
  },
  it: {
    cardinal: a[4],
    ordinal: a[43],
  },
  iu: {
    cardinal: a[19],
  },
  iw: {
    cardinal: a[17],
  },
  jgo: {
    cardinal: a[0],
  },
  ji: {
    cardinal: a[4],
  },
  jmc: {
    cardinal: a[0],
  },
  ka: {
    cardinal: a[0],
    ordinal: a[44],
  },
  kab: {
    cardinal: a[12],
  },
  kaj: {
    cardinal: a[0],
  },
  kcg: {
    cardinal: a[0],
  },
  kk: {
    cardinal: a[0],
    ordinal: a[45],
  },
  kkj: {
    cardinal: a[0],
  },
  kl: {
    cardinal: a[0],
  },
  kn: {
    cardinal: a[2],
  },
  ks: {
    cardinal: a[0],
  },
  ksb: {
    cardinal: a[0],
  },
  ksh: {
    cardinal: a[20],
  },
  ku: {
    cardinal: a[0],
  },
  kw: {
    cardinal: a[19],
  },
  ky: {
    cardinal: a[0],
  },
  lag: {
    cardinal: a[21],
  },
  lb: {
    cardinal: a[0],
  },
  lg: {
    cardinal: a[0],
  },
  ln: {
    cardinal: a[1],
  },
  lt: {
    cardinal: a[22],
  },
  lv: {
    cardinal: a[23],
  },
  mas: {
    cardinal: a[0],
  },
  mg: {
    cardinal: a[1],
  },
  mgo: {
    cardinal: a[0],
  },
  mk: {
    cardinal: a[24],
    ordinal: a[46],
  },
  ml: {
    cardinal: a[0],
  },
  mn: {
    cardinal: a[0],
  },
  mo: {
    cardinal: a[25],
    ordinal: a[0],
  },
  mr: {
    cardinal: a[2],
    ordinal: a[47],
  },
  mt: {
    cardinal: a[26],
  },
  nah: {
    cardinal: a[0],
  },
  naq: {
    cardinal: a[19],
  },
  nb: {
    cardinal: a[0],
  },
  nd: {
    cardinal: a[0],
  },
  ne: {
    cardinal: a[0],
    ordinal: a[48],
  },
  nl: {
    cardinal: a[4],
  },
  nn: {
    cardinal: a[0],
  },
  nnh: {
    cardinal: a[0],
  },
  no: {
    cardinal: a[0],
  },
  nr: {
    cardinal: a[0],
  },
  nso: {
    cardinal: a[1],
  },
  ny: {
    cardinal: a[0],
  },
  nyn: {
    cardinal: a[0],
  },
  om: {
    cardinal: a[0],
  },
  or: {
    cardinal: a[0],
    ordinal: a[49],
  },
  os: {
    cardinal: a[0],
  },
  pa: {
    cardinal: a[1],
  },
  pap: {
    cardinal: a[0],
  },
  pl: {
    cardinal: a[27],
  },
  prg: {
    cardinal: a[23],
  },
  ps: {
    cardinal: a[0],
  },
  pt: {
    cardinal: a[28],
  },
  "pt-PT": {
    cardinal: a[4],
  },
  rm: {
    cardinal: a[0],
  },
  ro: {
    cardinal: a[25],
    ordinal: a[0],
  },
  rof: {
    cardinal: a[0],
  },
  ru: {
    cardinal: a[29],
  },
  rwk: {
    cardinal: a[0],
  },
  saq: {
    cardinal: a[0],
  },
  sc: {
    cardinal: a[4],
    ordinal: a[43],
  },
  scn: {
    cardinal: a[4],
    ordinal: a[43],
  },
  sd: {
    cardinal: a[0],
  },
  sdh: {
    cardinal: a[0],
  },
  se: {
    cardinal: a[19],
  },
  seh: {
    cardinal: a[0],
  },
  sh: {
    cardinal: a[7],
  },
  shi: {
    cardinal: a[30],
  },
  si: {
    cardinal: a[31],
  },
  sk: {
    cardinal: a[8],
  },
  sl: {
    cardinal: a[32],
  },
  sma: {
    cardinal: a[19],
  },
  smi: {
    cardinal: a[19],
  },
  smj: {
    cardinal: a[19],
  },
  smn: {
    cardinal: a[19],
  },
  sms: {
    cardinal: a[19],
  },
  sn: {
    cardinal: a[0],
  },
  so: {
    cardinal: a[0],
  },
  sq: {
    cardinal: a[0],
    ordinal: a[50],
  },
  sr: {
    cardinal: a[7],
  },
  ss: {
    cardinal: a[0],
  },
  ssy: {
    cardinal: a[0],
  },
  st: {
    cardinal: a[0],
  },
  sv: {
    cardinal: a[4],
    ordinal: a[51],
  },
  sw: {
    cardinal: a[4],
  },
  syr: {
    cardinal: a[0],
  },
  ta: {
    cardinal: a[0],
  },
  te: {
    cardinal: a[0],
  },
  teo: {
    cardinal: a[0],
  },
  ti: {
    cardinal: a[1],
  },
  tig: {
    cardinal: a[0],
  },
  tk: {
    cardinal: a[0],
    ordinal: a[52],
  },
  tl: {
    cardinal: a[13],
    ordinal: a[0],
  },
  tn: {
    cardinal: a[0],
  },
  tr: {
    cardinal: a[0],
  },
  ts: {
    cardinal: a[0],
  },
  tzm: {
    cardinal: a[33],
  },
  ug: {
    cardinal: a[0],
  },
  uk: {
    cardinal: a[29],
    ordinal: a[53],
  },
  ur: {
    cardinal: a[4],
  },
  uz: {
    cardinal: a[0],
  },
  ve: {
    cardinal: a[0],
  },
  vo: {
    cardinal: a[0],
  },
  vun: {
    cardinal: a[0],
  },
  wa: {
    cardinal: a[1],
  },
  wae: {
    cardinal: a[0],
  },
  xh: {
    cardinal: a[0],
  },
  xog: {
    cardinal: a[0],
  },
  yi: {
    cardinal: a[4],
  },
  zu: {
    cardinal: a[2],
  },
  lo: {
    ordinal: a[0],
  },
  ms: {
    ordinal: a[0],
  },
  vi: {
    ordinal: a[0],
  },
};
