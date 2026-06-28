var n = window.URL || window.webkitURL;
module.exports = function (A, e) {
  try {
    try {
      var t;
      try {
        (t = new (
          window.BlobBuilder ||
          window.WebKitBlobBuilder ||
          window.MozBlobBuilder ||
          window.MSBlobBuilder
        )()).append(A);
        t = t.getBlob();
      } catch (e) {
        t = new Blob([A]);
      }
      return new Worker(n.createObjectURL(t));
    } catch (e) {
      return new Worker("data:application/javascript," + encodeURIComponent(A));
    }
  } catch (A) {
    if (!e) {
      throw Error("Inline worker is not supported");
    }
    return new Worker(e);
  }
};
