(() => {
  const POPUP_I18N = {
    en: {
      unlocked: "Chrome is unlocked for this session",
      locked: "Chrome is locked — sign in required",
      openNewTab: "Open New Tab",
      addUser: "Add New User",
      manage: "Manage Account",
      lockNow: "Lock Chrome Now",
    },
    "zh-TW": {
      unlocked: "本次瀏覽階段已解鎖 Chrome",
      locked: "Chrome 已鎖定 — 需要登入解鎖",
      openNewTab: "開啟新分頁",
      addUser: "新增使用者",
      manage: "管理帳號",
      lockNow: "立即鎖定 Chrome",
    },
    ja: {
      unlocked: "このセッション中はロック解除済み",
      locked: "Chrome はロック中 — ログインが必要です",
      openNewTab: "新しいタブを開く",
      addUser: "新しいユーザーを追加",
      manage: "アカウント管理",
      lockNow: "今すぐ Chrome をロック",
    },
  };

  const statusDot = document.getElementById("statusDot");
  const statusText = document.getElementById("statusText");
  const userEmail = document.getElementById("userEmail");
  const openGoogleBtn = document.getElementById("openGoogleBtn");
  const addUserBtn = document.getElementById("addUserBtn");
  const manageBtn = document.getElementById("manageBtn");
  const lockNowBtn = document.getElementById("lockNowBtn");

  async function render() {
    const [sessionData, prefs] = await Promise.all([
      chrome.storage.session.get(["unlocked", "currentUser"]),
      chrome.storage.local.get(["lumen_lang", "lumen_theme"]),
    ]);

    const lang = POPUP_I18N[prefs.lumen_lang] ? prefs.lumen_lang : "en";
    const dict = POPUP_I18N[lang];
    const theme = prefs.lumen_theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);

    openGoogleBtn.textContent = dict.openNewTab;
    addUserBtn.textContent = dict.addUser;
    manageBtn.textContent = dict.manage;
    lockNowBtn.textContent = dict.lockNow;

    const unlocked = Boolean(sessionData.unlocked);
    statusDot.classList.toggle("is-unlocked", unlocked);

    if (unlocked) {
      statusText.textContent = dict.unlocked;
      userEmail.textContent = sessionData.currentUser ? sessionData.currentUser.email : "";
      lockNowBtn.style.display = "block";
      openGoogleBtn.style.display = "block";
      addUserBtn.style.display = "block";
      manageBtn.style.display = "block";
    } else {
      statusText.textContent = dict.locked;
      userEmail.textContent = "";
      lockNowBtn.style.display = "none";
      openGoogleBtn.style.display = "none";
      addUserBtn.style.display = "none";
      manageBtn.style.display = "none";
    }
  }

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

  lockNowBtn.addEventListener("click", async () => {
    await chrome.runtime.sendMessage({ type: "LOCK_NOW" });
    window.close();
  });

  render();
})();
