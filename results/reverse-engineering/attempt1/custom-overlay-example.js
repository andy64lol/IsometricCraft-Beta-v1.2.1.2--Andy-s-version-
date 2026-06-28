/**
 * custom-overlay-example.js
 * ─────────────────────────────────────────────────────────────
 * Drop this <script> tag AFTER script.js in index.html:
 *
 *   <script src="custom-overlay-example.js"></script>
 *
 * It runs after the bundle loads but BEFORE the project starts,
 * so it is safe to patch vm / scaffolding here.
 * ─────────────────────────────────────────────────────────────
 */

(function () {
  "use strict";

  // ── 1. Wait for the project to fully load before doing DOM work ──────────
  window.addEventListener("load", () => {
    // vm and scaffolding are exposed by index.html before this script runs
    const vm = window.vm;
    const scaffolding = window.scaffolding;

    if (!vm || !scaffolding) {
      console.warn("[overlay] vm/scaffolding not ready — did you load after script.js?");
      return;
    }

    // ── 2. Create the HUD root ──────────────────────────────────────────────
    const hud = document.createElement("div");
    hud.id = "custom-hud";
    Object.assign(hud.style, {
      position: "absolute",
      top: "0",
      left: "0",
      width: "100%",
      height: "100%",
      pointerEvents: "none",   // pass clicks through to the game canvas
      zIndex: "9999",
      fontFamily: "sans-serif",
      color: "#ffffff",
      boxSizing: "border-box",
    });
    document.getElementById("app").appendChild(hud);

    // ── 3. Example: top-right info badge ────────────────────────────────────
    const badge = document.createElement("div");
    badge.id = "hud-badge";
    Object.assign(badge.style, {
      position: "absolute",
      top: "8px",
      right: "8px",
      background: "rgba(0,0,0,0.55)",
      padding: "4px 10px",
      borderRadius: "6px",
      fontSize: "13px",
      lineHeight: "1.5",
      pointerEvents: "none",
      userSelect: "none",
    });
    hud.appendChild(badge);

    // ── 4. Update badge every second with cloud room id ─────────────────────
    function getCloudVar(name) {
      try {
        // Cloud variables live on the stage target
        const stage = vm.runtime.getTargetForStage();
        if (!stage) return null;
        for (const v of Object.values(stage.variables)) {
          if (v.name === name) return v.value;
        }
      } catch (_) {}
      return null;
    }

    function updateBadge() {
      const roomId = getCloudVar("☁ room id") ?? "—";
      const username = getCloudVar("☁ username") ?? scaffolding._username ?? "—";
      badge.textContent = `room: ${roomId}  |  user: ${username}`;
    }

    updateBadge();
    setInterval(updateBadge, 1000);

    // ── 5. Prevent the game from closing the window on stop ─────────────────
    vm.runtime.removeAllListeners("PROJECT_RUN_STOP");
    vm.runtime.on("PROJECT_RUN_STOP", () => {
      console.log("[overlay] project stopped (window.close intercepted)");
    });

    // ── 6. Example: log every cloud variable change ─────────────────────────
    vm.runtime.on("CLOUD_VAR_UPDATE", (name, value) => {
      console.log(`[cloud] ${name} = ${value}`);
    });

    // ── 7. Example: hide Scratch-style monitor overlays ──────────────────────
    // (variable monitors shown on stage — uncomment to hide)
    // document.querySelectorAll('.sc-monitor-root').forEach(el => el.style.display = 'none');

    console.log("[overlay] HUD injected successfully.");
  });
})();
