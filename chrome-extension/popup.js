(() => {
  const POPUP_I18N = {
    en: {
      unlocked: "Chrome is unlocked for this session",
      locked: "Chrome is locked — sign in required",
      openNewTab: "Open New Tab",
      addUser: "Add New User",
      manage: "Manage Account",
      settings: "Settings",
      lockNow: "Lock Chrome Now",
      lockingSoon: "Auto-locking soon",
      stayUnlocked: "Stay Unlocked",
      autoLockChip: (m) => `Auto-lock: ${m}m`,
    },
    "zh-TW": {
      unlocked: "本次瀏覽階段已解鎖 Chrome",
      locked: "Chrome 已鎖定 — 需要登入解鎖",
      openNewTab: "開啟新分頁",
      addUser: "新增使用者",
      manage: "管理帳號",
      settings: "安全設定",
      lockNow: "立即鎖定 Chrome",
      lockingSoon: "即將自動鎖定",
      stayUnlocked: "維持解鎖",
      autoLockChip: (m) => `閒置鎖定 ${m}分`,
    },
    ja: {
      unlocked: "このセッション中はロック解除済み",
      locked: "Chrome はロック中 — ログインが必要です",
      openNewTab: "新しいタブを開く",
      addUser: "新しいユーザーを追加",
      manage: "アカウント管理",
      settings: "設定",
      lockNow: "今すぐ Chrome をロック",
      lockingSoon: "まもなく自動ロック",
      stayUnlocked: "ロックを延長",
      autoLockChip: (m) => `自動ロック ${m}分`,
    },
  };

  const statusDot = document.getElementById("statusDot");
  const statusText = document.getElementById("statusText");
  const userEmail = document.getElementById("userEmail");
  const idleChip = document.getElementById("idleChip");
  const countdownBanner = document.getElementById("countdownBanner");
  const countdownTitle = document.getElementById("countdownTitle");
  const countdownClock = document.getElementById("countdownClock");
  const countdownBarFill = document.getElementById("countdownBarFill");
  const stayUnlockedBtn = document.getElementById("stayUnlockedBtn");
  const openGoogleBtn = document.getElementById("openGoogleBtn");
  const addUserBtn = document.getElementById("addUserBtn");
  const manageBtn = document.getElementById("manageBtn");
  const settingsBtn = document.getElementById("settingsBtn");
  const lockNowBtn = document.getElementById("lockNowBtn");

  let countdownTimer = null;

  function formatClock(totalSec) {
    const clamped = Math.max(0, Math.ceil(totalSec));
    const mins = Math.floor(clamped / 60);
    const secs = clamped % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function stopCountdownUI() {
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
    if (countdownBanner) {
      countdownBanner.hidden = true;
      countdownBanner.classList.remove("is-urgent");
    }
  }

  function startCountdownUI(lockAt, totalSec) {
    stopCountdownUI();
    if (!countdownBanner || !lockAt || lockAt <= Date.now()) return;

    const totalMs = Math.max(1000, (totalSec || 30) * 1000);
    countdownBanner.hidden = false;

    const updateFrame = () => {
      const remMs = Math.max(0, lockAt - Date.now());
      const remSec = Math.ceil(remMs / 1000);
      if (countdownClock) countdownClock.textContent = formatClock(remSec);
      const ratio = Math.max(0, Math.min(1, remMs / totalMs));
      if (countdownBarFill) countdownBarFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
      countdownBanner.classList.toggle("is-urgent", remSec <= 10);
      if (remMs <= 0) {
        stopCountdownUI();
        window.close();
      }
    };

    updateFrame();
    countdownTimer = setInterval(updateFrame, 250);
  }

  async function render() {
    const [sessionData, prefs, idleStatus] = await Promise.all([
      chrome.storage.session.get(["unlocked", "currentUser"]).catch(() => ({})),
      chrome.storage.local.get(["lumen_lang", "lumen_theme"]).catch(() => ({})),
      chrome.runtime.sendMessage({ type: "GET_IDLE_STATUS" }).catch(() => null),
    ]);

    const lang = POPUP_I18N[prefs.lumen_lang] ? prefs.lumen_lang : "en";
    const dict = POPUP_I18N[lang];
    const theme = prefs.lumen_theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);

    openGoogleBtn.textContent = dict.openNewTab;
    addUserBtn.textContent = dict.addUser;
    manageBtn.textContent = dict.manage;
    settingsBtn.textContent = dict.settings;
    lockNowBtn.textContent = dict.lockNow;
    countdownTitle.textContent = dict.lockingSoon;
    stayUnlockedBtn.textContent = dict.stayUnlocked;

    const unlocked = Boolean(sessionData.unlocked);
    statusDot.classList.toggle("is-unlocked", unlocked);

    if (unlocked) {
      statusText.textContent = dict.unlocked;
      userEmail.textContent = sessionData.currentUser ? sessionData.currentUser.email : "";
      lockNowBtn.style.display = "block";
      openGoogleBtn.style.display = "block";
      addUserBtn.style.display = "block";
      manageBtn.style.display = "block";
      settingsBtn.style.display = "block";

      if (idleStatus && idleStatus.idleLockMinutes > 0) {
        idleChip.textContent = dict.autoLockChip(idleStatus.idleLockMinutes);
        idleChip.hidden = false;
      } else {
        idleChip.hidden = true;
      }

      if (idleStatus && idleStatus.idleWarningActive && idleStatus.idleLockAt > Date.now()) {
        startCountdownUI(idleStatus.idleLockAt, idleStatus.idleWarningTotalSec);
      } else {
        stopCountdownUI();
      }
    } else {
      statusText.textContent = dict.locked;
      userEmail.textContent = "";
      idleChip.hidden = true;
      stopCountdownUI();
      lockNowBtn.style.display = "none";
      openGoogleBtn.style.display = "none";
      addUserBtn.style.display = "none";
      manageBtn.style.display = "none";
      settingsBtn.style.display = "none";
    }
  }

  stayUnlockedBtn.addEventListener("click", async () => {
    stopCountdownUI();
    await chrome.runtime.sendMessage({ type: "RESET_IDLE_TIMER" }).catch(() => {});
    window.close();
  });

  openGoogleBtn.addEventListener("click", async () => {
    await chrome.tabs.create({ active: true });
    window.close();
  });

  addUserBtn.addEventListener("click", async () => {
    const url = chrome.runtime.getURL("lock.html#register");
    await chrome.tabs.create({ url });
    window.close();
  });

  manageBtn.addEventListener("click", async () => {
    const url = chrome.runtime.getURL("lock.html#manage");
    await chrome.tabs.create({ url });
    window.close();
  });

  settingsBtn.addEventListener("click", async () => {
    const url = chrome.runtime.getURL("lock.html#settings");
    await chrome.tabs.create({ url });
    window.close();
  });

  lockNowBtn.addEventListener("click", async () => {
    await chrome.runtime.sendMessage({ type: "LOCK_NOW" });
    window.close();
  });

  render();
})();
