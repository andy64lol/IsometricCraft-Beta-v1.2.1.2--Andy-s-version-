const n = require("./9.js");
const i = [
  "jgPrism_evaluate",
  "jgPrism_evaluate2",
  "jgPrism_evaluate3",
  "jgFiles_downloadFile",
  "videoSensing_videoToggle",
  "jgPrism_screenshotStage",
];
module.exports = (A, e) => {
  if (
    ((A, e) => {
      for (const t of e) {
        for (const e of Object.keys(t.blocks._blocks)) {
          if (A.includes(e.opcode)) {
            return true;
          }
        }
      }
      return false;
    })(i, e)
  ) {
    const e = n();
    return (
      prompt(
        `${A}
to confirm type "${e}"`,
        "to confirm type the text above",
      ) === e
    );
  }
  const t = prompt(A, "i decline");
  return t === "yes" || t === "i accept";
};
