module.exports = {
  IntermediateScript: class {
    constructor() {
      this.topBlockId = null;
      this.stack = null;
      this.isProcedure = false;
      this.procedureCode = "";
      this.arguments = [];
      this.isWarp = false;
      this.isOptimized = false;
      this.optimizationUtil = {};
      this.yields = true;
      this.warpTimer = false;
      this.dependedProcedures = [];
      this.cachedCompileResult = null;
      this.executableHat = false;
    }
  },
  IntermediateRepresentation: class {
    constructor() {
      this.entry = null;
      this.procedures = {};
    }
  },
};
