class t {
  static _mergeVarRefObjects(A, e) {
    for (const t in e) {
      if (A[t]) {
        A[t] = A[t].concat(e[t]);
      } else {
        A[t] = e[t];
      }
    }
    return A;
  }
  static getAllVarRefsForTargets(A, e) {
    return A.map((A) =>
      A.blocks.getAllVariableAndListReferences(null, e),
    ).reduce(t._mergeVarRefObjects, {});
  }
  static updateVariableIdentifiers(A, e, t) {
    A.map((A) => {
      A.referencingField.id = e;
      if (t) {
        A.referencingField.value = t;
      }
      return A;
    });
  }
}
module.exports = t;
