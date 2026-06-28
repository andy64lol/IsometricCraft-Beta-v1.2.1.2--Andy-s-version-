const n = require("./22.js");
const i = require("./5.js");
module.exports = class {
  constructor(A) {
    this.provider = null;
    this.runtime = A;
    this.stage = null;
  }
  setProvider(A) {
    this.provider = A;
  }
  setStage(A) {
    this.stage = A;
  }
  postData(A) {
    if (A.varUpdate) {
      this.updateCloudVariable(A.varUpdate);
    }
  }
  requestCreateVariable(A) {
    if (this.runtime.canAddCloudVariable() && this.provider) {
      this.provider.createVariable(A.name, A.value);
    }
  }
  requestUpdateVariable(A, e) {
    if (this.provider) {
      this.provider.updateVariable(A, e);
    }
  }
  requestRenameVariable(A, e) {
    if (this.provider) {
      this.provider.renameVariable(A, e);
    }
  }
  requestDeleteVariable(A) {
    if (this.provider) {
      this.provider.deleteVariable(A);
    }
  }
  updateCloudVariable(A) {
    const e = A.name;
    const t = this.stage.lookupVariableByNameAndType(e, n.SCALAR_TYPE);
    if (t && t.isCloud) {
      t.value = A.value;
    } else {
      i.warn(
        `Received an update for a cloud variable that does not exist: ${e}`,
      );
    }
  }
  clear() {
    if (this.provider) {
      this.provider.requestCloseConnection();
      this.provider = null;
      this.stage = null;
    }
  }
};
