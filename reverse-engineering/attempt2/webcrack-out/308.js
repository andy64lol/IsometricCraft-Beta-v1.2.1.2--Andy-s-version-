module.exports = {
  authenticate: (A, e) => {
    if (!A.keepAllowingAuthBlock) {
      if (A.disableConfirmationShown) {
        return "The user has declined the ability to authenticate.";
      }
      if (!true) {
        A.disableConfirmationShown = true;
        return "The user has declined the ability to authenticate.";
      }
    }
    return new Promise((t) => {
      const n = encodeURIComponent(
        String(e.NAME)
          .substring(0, 256)
          .replace(/[^a-zA-Z0-9 _-]+/gim, "_"),
      );
      const i = `${window.location.origin}/wait.html`;
      const r = window.open(
        `https://auth.itinerary.eu.org/auth/?redirect=${btoa(i)}&name=${n.length > 0 ? n : "PenguinMod"}`,
        "Scratch Authentication",
        "scrollbars=yes,resizable=yes,status=no,location=yes,toolbar=no,menubar=no,width=768,height=512,left=200,top=200",
      );
      if (!r) {
        t("Authentication failed to appear.");
      }
      let o = false;
      let s = false;
      let a = null;
      a = setInterval(() => {
        if (r != null && r.closed && !s) {
          A.keepAllowingAuthBlock = false;
          clearInterval(a);
          try {
            r.close();
          } catch (A) {}
          t("");
        }
        try {
          const A = r.location.search;
          if (!o) {
            return;
          }
          const e = new URLSearchParams(A).get("privateCode");
          if (!e) {
            s = true;
            clearInterval(a);
            r.close();
            t("");
          }
          clearInterval(a);
          fetch(`https://pm-bapi.vercel.app/api/verifyToken?privateCode=${e}`)
            .then((A) =>
              A.json()
                .then((A) => {
                  s = true;
                  r.close();
                  if (A.valid != 1) {
                    t("");
                  }
                  t(String(A.username));
                })
                .catch(() => {
                  s = true;
                  r.close();
                  t("");
                }),
            )
            .catch(() => {
              s = true;
              r.close();
              t("");
            });
        } catch (A) {
          o = true;
        }
      }, 10);
    });
  },
};
