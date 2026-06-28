module.exports = class {
  constructor() {
    this._username = "";
    this._loggedIn = false;
  }
  postData(A) {
    this._username = A.username;
    this._loggedIn = false;
    if (A.loggedIn === true) {
      this._loggedIn = true;
    }
  }
  getUsername() {
    return this._username;
  }
  getLoggedIn() {
    return this._loggedIn;
  }
};
