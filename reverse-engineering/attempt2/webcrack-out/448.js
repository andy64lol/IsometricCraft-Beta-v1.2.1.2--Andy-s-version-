let t = null;
module.exports = () => {
  if (!t) {
    t = document.createElement("iframe");
    t.className = "scratch-svg-renderer-sandbox";
    t.sandbox = "allow-same-origin";
    t.style.position = "absolute";
    t.style.top = "-10000px";
    t.style.left = "-10000px";
    t.style.width = "0";
    t.style.height = "0";
    t.style.opacity = "0";
    t.style.visibility = "hidden";
    t.style.pointerEvents = "none";
    t.tabIndex = -1;
    t.ariaHidden = true;
    document.body.appendChild(t);
    t.contentDocument.open();
    t.contentDocument.write(
      '\n        <!DOCTYPE html>\n        <html>\n            <head>\n                <meta charset="utf-8">\n                <meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\' data:; font-src data:; img-src data:">\n            </head>\n            <body></body>\n        </html>\n        ',
    );
    t.contentDocument.close();
  }
  return t.contentDocument.body;
};
