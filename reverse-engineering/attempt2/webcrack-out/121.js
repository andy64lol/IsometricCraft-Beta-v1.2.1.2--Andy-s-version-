module.exports = function (A) {
  const e = A.match(/<svg [^>]*>/);
  if (e && e[0].indexOf("xmlns=") === -1) {
    A = A.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
  }
  if (e && e[0].indexOf("&ns_") !== -1 && A.indexOf("<!DOCTYPE") === -1) {
    A = A.replace(
      e[0],
      e[0].replace(/&ns_[^;]+;/g, "http://ns.adobe.com/Extensibility/1.0/"),
    );
  }
  if (A.includes("data:img/png")) {
    A = A.replace(
      /(<image[^>]+?xlink:href=["'])data:img\/png/g,
      (A, e) => `${e}data:image/png`,
    );
  }
  const t =
    /(<[^>]+?xmlns:(?!xml=)[^ ]+=)"http:\/\/www.w3.org\/XML\/1998\/namespace"/g;
  if (A.match(t) !== null) {
    A = A.replace(t, (A, e) => `${e}"http://dummy.namespace"`);
  }
  return (A = (A = (A = A.replace(/<(\/?)\s*svg:/g, "<$1")).replace(
    /<metadata>[\s\S]*<\/metadata>/,
    "<metadata></metadata>",
  )).replace(/<script[\s\S]*>[\s\S]*<\/script>/, "<script></script>"));
};
