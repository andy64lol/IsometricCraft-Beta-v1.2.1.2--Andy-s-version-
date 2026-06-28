module.exports = function (A, e, t) {
  if ("objName" in e) {
    e.projectVersion = 2;
    return t(null, e);
  }
  if (A) {
    if ("name" in e) {
      e.projectVersion = 3;
      return t(null, e);
    }
  } else if ("targets" in e) {
    e.projectVersion = 3;
    return t(null, e);
  }
  t(new Error("Could not parse as a valid SB2 or SB3 project."));
};
