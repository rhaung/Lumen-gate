(() => {
  // Match user's Light/Dark theme for the blank shield tab
  const theme = localStorage.getItem("lumen_theme") === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", theme);

  let allowClose = false;
  let beforeUnloadArmed = false;

  function armBeforeUnloadOnce() {
    if (beforeUnloadArmed || allowClose) return;
    beforeUnloadArmed = true;
    window.addEventListener("beforeunload", (e) => {
      if (allowClose) return;
      try {
        chrome.runtime.sendMessage({ type: "NAUGHTY_CLOSE_ATTEMPT" }).catch(() => {});
      } catch {
        // Ignore
      }
      e.preventDefault();
      e.returnValue = "";
      return "";
    });
  }

  // Only register beforeunload after a real user gesture so Chrome never logs "Blocked attempt"
  window.addEventListener("pointerdown", armBeforeUnloadOnce, { once: true, capture: true });
  window.addEventListener("keydown", armBeforeUnloadOnce, { once: true, capture: true });

  // Allow clean silent removal on unlock or intentional startup exit
  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message && message.type === "DISARM_GUARD") {
      allowClose = true;
      sendResponse({ ok: true });
      return false;
    }
    return false;
  });

  // If this blank shield tab is ever focused/clicked while locked, bounce back to Lumen Gate fullscreen
  const bounceToLock = () => {
    if (allowClose) return;
    try {
      chrome.runtime.sendMessage({ type: "ENSURE_LOCK_FULLSCREEN" }).catch(() => {});
    } catch {
      // Ignore
    }
  };
  window.addEventListener("focus", bounceToLock);
  window.addEventListener("pointerdown", bounceToLock);
})();
