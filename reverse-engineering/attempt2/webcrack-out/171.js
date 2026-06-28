module.exports = class {
  getSandboxMode(A) {
    return Promise.resolve("worker");
  }
  canLoadExtensionFromProject(A) {
    return Promise.resolve(false);
  }
  rewriteExtensionURL(A) {
    return Promise.resolve(A);
  }
  canFetch(A) {
    return Promise.resolve(true);
  }
  canOpenWindow(A) {
    return Promise.resolve(true);
  }
  canRedirect(A) {
    return Promise.resolve(true);
  }
  canRecordAudio() {
    return Promise.resolve(true);
  }
  canRecordVideo() {
    return Promise.resolve(true);
  }
  canReadClipboard() {
    return Promise.resolve(true);
  }
  canNotify() {
    return Promise.resolve(true);
  }
  canGeolocate() {
    return Promise.resolve(true);
  }
  canEmbed(A) {
    return Promise.resolve(true);
  }
  canUnsandbox() {
    return Promise.resolve(false);
  }
  canScreenshotCamera() {
    return Promise.resolve(true);
  }
  canDownload(A, e) {
    return Promise.resolve(true);
  }
  shouldUseLocal(A) {
    return Promise.resolve(
      !confirm(
        `it seems that the extension ${A} has been updated, use the up-to-date code?`,
      ),
    );
  }
};
