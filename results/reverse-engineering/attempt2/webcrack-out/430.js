function t(A) {
  if (A == null) {
    A = new Date().getTime();
  }
  this.N = 624;
  this.M = 397;
  this.MATRIX_A = 2567483615;
  this.UPPER_MASK = 2147483648;
  this.LOWER_MASK = 2147483647;
  this.mt = new Array(this.N);
  this.mti = this.N + 1;
  if (A.constructor == Array) {
    this.init_by_array(A, A.length);
  } else {
    this.init_seed(A);
  }
}
t.prototype.init_seed = function (A) {
  this.mt[0] = A >>> 0;
  this.mti = 1;
  for (; this.mti < this.N; this.mti++) {
    A = this.mt[this.mti - 1] ^ (this.mt[this.mti - 1] >>> 30);
    this.mt[this.mti] =
      ((((A & 4294901760) >>> 16) * 1812433253) << 16) +
      (A & 65535) * 1812433253 +
      this.mti;
    this.mt[this.mti] >>>= 0;
  }
};
t.prototype.init_by_array = function (A, e) {
  var t;
  var n;
  var i;
  this.init_seed(19650218);
  t = 1;
  n = 0;
  i = this.N > e ? this.N : e;
  for (; i; i--) {
    var r = this.mt[t - 1] ^ (this.mt[t - 1] >>> 30);
    this.mt[t] =
      (this.mt[t] ^
        (((((r & 4294901760) >>> 16) * 1664525) << 16) +
          (r & 65535) * 1664525)) +
      A[n] +
      n;
    this.mt[t] >>>= 0;
    n++;
    if (++t >= this.N) {
      this.mt[0] = this.mt[this.N - 1];
      t = 1;
    }
    if (n >= e) {
      n = 0;
    }
  }
  for (i = this.N - 1; i; i--) {
    r = this.mt[t - 1] ^ (this.mt[t - 1] >>> 30);
    this.mt[t] =
      (this.mt[t] ^
        (((((r & 4294901760) >>> 16) * 1566083941) << 16) +
          (r & 65535) * 1566083941)) -
      t;
    this.mt[t] >>>= 0;
    if (++t >= this.N) {
      this.mt[0] = this.mt[this.N - 1];
      t = 1;
    }
  }
  this.mt[0] = 2147483648;
};
t.prototype.random_int = function () {
  var A;
  var e = new Array(0, this.MATRIX_A);
  if (this.mti >= this.N) {
    var t;
    if (this.mti == this.N + 1) {
      this.init_seed(5489);
    }
    t = 0;
    for (; t < this.N - this.M; t++) {
      A = (this.mt[t] & this.UPPER_MASK) | (this.mt[t + 1] & this.LOWER_MASK);
      this.mt[t] = this.mt[t + this.M] ^ (A >>> 1) ^ e[A & 1];
    }
    for (; t < this.N - 1; t++) {
      A = (this.mt[t] & this.UPPER_MASK) | (this.mt[t + 1] & this.LOWER_MASK);
      this.mt[t] = this.mt[t + (this.M - this.N)] ^ (A >>> 1) ^ e[A & 1];
    }
    A =
      (this.mt[this.N - 1] & this.UPPER_MASK) | (this.mt[0] & this.LOWER_MASK);
    this.mt[this.N - 1] = this.mt[this.M - 1] ^ (A >>> 1) ^ e[A & 1];
    this.mti = 0;
  }
  A = this.mt[this.mti++];
  A ^= A >>> 11;
  A ^= (A << 7) & 2636928640;
  A ^= (A << 15) & 4022730752;
  return (A ^= A >>> 18) >>> 0;
};
t.prototype.random_int31 = function () {
  return this.random_int() >>> 1;
};
t.prototype.random_incl = function () {
  return this.random_int() * (1 / 4294967295);
};
t.prototype.random = function () {
  return this.random_int() * (1 / 4294967296);
};
t.prototype.random_excl = function () {
  return (this.random_int() + 0.5) * (1 / 4294967296);
};
t.prototype.random_long = function () {
  return (
    ((this.random_int() >>> 5) * 67108864 + (this.random_int() >>> 6)) *
    (1 / 9007199254740992)
  );
};
module.exports = t;
