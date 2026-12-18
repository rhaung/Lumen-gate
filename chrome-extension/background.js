/**
 * Lumen Chrome Gate — Manifest V3 Background Service Worker (Borderless Fullscreen)
 *
 * - Automatically locks Chrome on every startup (chrome.storage.session).
 * - Opens a dedicated chromeless borderless fullscreen window (type: "popup",
 *   state: "fullscreen") — zero tabs, zero address bar, zero borders.
 * - On manual lock, saves open http(s) tab URLs into session storage and closes
 *   normal web windows so Alt+Tab / taskbar cannot reveal loaded tabs while locked;
 *   restores those tabs automatically on unlock (or opens a New Tab if none).
 * - Cannot exit fullscreen while locked: pressing Esc, F11, any function key (F1-F12),
 *   exiting fullscreen, or closing the lock window immediately exits Google Chrome.
 */

const DEFAULT_AFTER_LOGIN_URL = "";
const LOCK_PAGE_PATH = "lock.html";

let openingLockPromise = null;

function getLockBaseUrl() {
  return chrome.runtime.getURL(LOCK_PAGE_PATH);
}

function isExtensionManagementUrl(url) {
  if (!url) return false;
  return url.startsWith("chrome://extensions") || url.startsWith("edge://extensions");
}

function isAllowedWhileLocked(url) {
  if (!url) return false;
  const ownPrefix = chrome.runtime.getURL("");
  if (url.startsWith(ownPrefix)) return true;
  if (isExtensionManagementUrl(url)) return true;
  return false;
}

function buildLockUrl(targetUrl) {
  const lockUrl = new URL(getLockBaseUrl());
  if (targetUrl && /^https?:\/\//i.test(targetUrl)) {
    lockUrl.searchParams.set("next", targetUrl);
  }
  return lockUrl.toString();
}

async function getSessionState() {
  try {
    const data = await chrome.storage.session.get([
      "unlocked",
      "currentUser",
      "lockWindowId",
      "confirmedFullscreen",
      "pendingNextUrl",
      "savedTabsBeforeLock",
    ]);
    return {
      unlocked: Boolean(data.unlocked),
      currentUser: data.currentUser || null,
      lockWindowId: typeof data.lockWindowId === "number" ? data.lockWindowId : null,
      confirmedFullscreen: Boolean(data.confirmedFullscreen),
      pendingNextUrl:
        typeof data.pendingNextUrl === "string" && /^https?:\/\//i.test(data.pendingNextUrl)
          ? data.pendingNextUrl
          : DEFAULT_AFTER_LOGIN_URL,
      savedTabsBeforeLock: Array.isArray(data.savedTabsBeforeLock)
        ? data.savedTabsBeforeLock.filter((u) => typeof u === "string" && /^https?:\/\//i.test(u))
        : [],
    };
  } catch {
    return {
      unlocked: false,
      currentUser: null,
      lockWindowId: null,
      confirmedFullscreen: false,
      pendingNextUrl: DEFAULT_AFTER_LOGIN_URL,
      savedTabsBeforeLock: [],
    };
  }
}

async function isUnlocked() {
  const state = await getSessionState();
  return state.unlocked;
}

async function closeAllChromeWindows() {
  try {
    await chrome.storage.session.set({
      lockWindowId: null,
      confirmedFullscreen: false,
    });
    const wins = await chrome.windows.getAll();
    await Promise.all(wins.map((w) => chrome.windows.remove(w.id).catch(() => {})));
  } catch {
    // Ignore errors while closing
  }
}

async function forceWindowFullscreen(windowId) {
  if (typeof windowId !== "number" || windowId < 0) return;
  try {
    const win = await chrome.windows.get(windowId);
    if (!win) return;
    if (win.state === "fullscreen") {
      await chrome.storage.session.set({ confirmedFullscreen: true });
      return;
    }
    const updated = await chrome.windows.update(windowId, {
      state: "fullscreen",
      focused: true,
    });
    if (updated && updated.state === "fullscreen") {
      await chrome.storage.session.set({ confirmedFullscreen: true });
    }
  } catch {
    // Window may have closed
  }
}

async function ensureBorderlessLockWindow(targetUrl = DEFAULT_AFTER_LOGIN_URL, saveOpenTabs = false) {
  if (openingLockPromise) return openingLockPromise;

  openingLockPromise = (async () => {
    const state = await getSessionState();
    if (state.unlocked) return;

    const nextTarget =
      targetUrl && /^https?:\/\//i.test(targetUrl) ? targetUrl : state.pendingNextUrl || DEFAULT_AFTER_LOGIN_URL;

    // If a borderless fullscreen lock window already exists, focus & ensure fullscreen
    if (typeof state.lockWindowId === "number") {
      try {
        const existing = await chrome.windows.get(state.lockWindowId, { populate: true });
        if (existing) {
          await forceWindowFullscreen(existing.id);
          return;
        }
      } catch {
        // Lock window no longer exists; recreate below
      }
    }

    // Snapshot open http(s) tab URLs before closing normal windows (when locking manually)
    const savedUrls = saveOpenTabs ? [] : state.savedTabsBeforeLock;
    const preWins = await chrome.windows.getAll({ populate: true });
    if (saveOpenTabs) {
      for (const win of preWins) {
        if (win.type !== "normal") continue;
        for (const tab of win.tabs || []) {
          const u = tab.pendingUrl || tab.url || "";
          if (/^https?:\/\//i.test(u)) {
            savedUrls.push(u);
          }
        }
      }
    }

    // Create a dedicated chromeless borderless fullscreen popup window
    const lockWin = await chrome.windows.create({
      url: buildLockUrl(nextTarget),
      type: "popup",
      state: "fullscreen",
      focused: true,
    });

    if (!lockWin || typeof lockWin.id !== "number") return;

    await chrome.storage.session.set({
      lockWindowId: lockWin.id,
      confirmedFullscreen: lockWin.state === "fullscreen",
      pendingNextUrl: nextTarget,
      savedTabsBeforeLock: savedUrls,
    });

    // Guarantee fullscreen even if Chrome initially created it maximized/normal
    await forceWindowFullscreen(lockWin.id);
    setTimeout(async () => {
      const latest = await getSessionState();
      if (!latest.unlocked && latest.lockWindowId === lockWin.id) {
        await forceWindowFullscreen(lockWin.id);
      }
    }, 220);

    // Close all other normal web windows so Alt+Tab / taskbar cannot leak loaded tabs while locked.
    // Only minimize a window if it strictly contains chrome://extensions (for dev/reload safety),
    // closing any non-extensions tabs inside that window first.
    const allWins = await chrome.windows.getAll({ populate: true });
    for (const win of allWins) {
      if (win.id === lockWin.id) continue;
      const tabs = win.tabs || [];
      const extTabs = tabs.filter((t) => isExtensionManagementUrl(t.pendingUrl || t.url || ""));
      try {
        if (extTabs.length > 0) {
          const nonExtTabs = tabs.filter((t) => !isExtensionManagementUrl(t.pendingUrl || t.url || ""));
          for (const t of nonExtTabs) {
            await chrome.tabs.remove(t.id).catch(() => {});
          }
          await chrome.windows.update(win.id, { state: "minimized" });
        } else {
          await chrome.windows.remove(win.id);
        }
      } catch {
        // Ignore
      }
    }
  })();

  try {
    await openingLockPromise;
  } finally {
    openingLockPromise = null;
  }
}

async function checkFullscreenIntegrity(windowId) {
  const state = await getSessionState();
  if (state.unlocked) return;

  const targetWinId = typeof windowId === "number" ? windowId : state.lockWindowId;
  if (typeof targetWinId !== "number" || targetWinId !== state.lockWindowId) return;

  try {
    const win = await chrome.windows.get(targetWinId);
    if (!win) {
      await closeAllChromeWindows();
      return;
    }

    if (win.state === "fullscreen") {
      if (!state.confirmedFullscreen) {
        await chrome.storage.session.set({ confirmedFullscreen: true });
      }
      return;
    }

    // Once fullscreen was active, any attempt to leave fullscreen (F11 / Exit button / restore)
    // immediately closes Google Chrome.
    if (state.confirmedFullscreen && win.state !== "fullscreen") {
      await closeAllChromeWindows();
    }
  } catch {
    await closeAllChromeWindows();
  }
}

// Reset session to locked & open borderless fullscreen gate on Chrome startup
chrome.runtime.onStartup.addListener(async () => {
  await chrome.storage.session.set({
    unlocked: false,
    currentUser: null,
    lockWindowId: null,
    confirmedFullscreen: false,
    pendingNextUrl: DEFAULT_AFTER_LOGIN_URL,
    savedTabsBeforeLock: [],
  });
  await ensureBorderlessLockWindow(DEFAULT_AFTER_LOGIN_URL, false);
});

// Lock immediately upon install/reload and open the borderless fullscreen gate
chrome.runtime.onInstalled.addListener(async () => {
  await chrome.storage.session.set({
    unlocked: false,
    currentUser: null,
    lockWindowId: null,
    confirmedFullscreen: false,
    pendingNextUrl: DEFAULT_AFTER_LOGIN_URL,
    savedTabsBeforeLock: [],
  });
  await ensureBorderlessLockWindow(DEFAULT_AFTER_LOGIN_URL, false);
});

// Detect F11 or Exit Fullscreen on the borderless lock window -> close Chrome
chrome.windows.onBoundsChanged.addListener(async (win) => {
  if (!win || typeof win.id !== "number") return;
  await checkFullscreenIntegrity(win.id);
});

// Prevent Alt+Tab / taskbar from un-minimizing or focusing non-lock windows while locked
chrome.windows.onFocusChanged.addListener(async (windowId) => {
  if (windowId === chrome.windows.WINDOW_ID_NONE) return;
  if (openingLockPromise) return;
  const state = await getSessionState();
  if (state.unlocked) return;
  if (typeof state.lockWindowId !== "number" || windowId === state.lockWindowId) return;

  try {
    const win = await chrome.windows.get(windowId, { populate: true });
    const tabs = win?.tabs || [];
    const onlyExt =
      tabs.length > 0 && tabs.every((t) => isExtensionManagementUrl(t.pendingUrl || t.url || ""));
    if (!onlyExt) {
      await chrome.windows.remove(windowId).catch(() => {});
      await forceWindowFullscreen(state.lockWindowId);
    }
  } catch {
    // Ignore
  }
});

// If the borderless lock window is closed while still locked -> close all remaining Chrome windows
chrome.windows.onRemoved.addListener(async (windowId) => {
  const state = await getSessionState();
  if (state.unlocked) return;
  if (state.lockWindowId === windowId) {
    await closeAllChromeWindows();
  }
});

// Block any extra window opened while locked (Ctrl+N / Ctrl+Shift+N)
chrome.windows.onCreated.addListener(async (win) => {
  if (!win || typeof win.id !== "number") return;
  if (await isUnlocked()) return;
  if (openingLockPromise) return;
  const state = await getSessionState();
  if (typeof state.lockWindowId === "number" && win.id !== state.lockWindowId) {
    try {
      await chrome.windows.remove(win.id);
      await forceWindowFullscreen(state.lockWindowId);
    } catch {
      // Ignore
    }
  }
});

// Intercept navigations while locked
chrome.webNavigation.onBeforeNavigate.addListener(async (details) => {
  if (details.frameId !== 0) return;
  if (await isUnlocked()) return;
  if (isAllowedWhileLocked(details.url)) return;
  await ensureBorderlessLockWindow(details.url, false);
});

// Intercept new tabs while locked
chrome.tabs.onCreated.addListener(async (tab) => {
  if (await isUnlocked()) return;
  if (openingLockPromise) return;
  const url = tab.pendingUrl || tab.url || "";
  if (isAllowedWhileLocked(url)) return;
  const state = await getSessionState();
  if (typeof state.lockWindowId === "number") {
    try {
      await chrome.tabs.remove(tab.id);
      await forceWindowFullscreen(state.lockWindowId);
      return;
    } catch {
      // Fall through
    }
  }
  await ensureBorderlessLockWindow(url, false);
});

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (await isUnlocked()) return;
  if (openingLockPromise) return;
  const url = changeInfo.url || tab.pendingUrl || tab.url || "";
  if (!changeInfo.url && changeInfo.status !== "loading") return;
  if (isAllowedWhileLocked(url)) return;
  await ensureBorderlessLockWindow(url, false);
});

// Handle Unlock, Manual Lock, Fullscreen enforcement/checks, and Close Chrome requests
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  // Only accept messages from this extension itself
  if (!sender || sender.id !== chrome.runtime.id) return false;
  if (!message || !message.type) return false;

  if (message.type === "ENSURE_LOCK_FULLSCREEN") {
    (async () => {
      const state = await getSessionState();
      if (!state.unlocked) {
        const winId = state.lockWindowId ?? sender.tab?.windowId;
        if (typeof winId === "number") {
          if (state.lockWindowId === null) {
            await chrome.storage.session.set({ lockWindowId: winId });
          }
          await forceWindowFullscreen(winId);
        }
      }
      sendResponse({ ok: true });
    })();
    return true;
  }

  if (message.type === "CHECK_FULLSCREEN_EXIT") {
    (async () => {
      const winId = sender.tab?.windowId;
      await checkFullscreenIntegrity(winId);
      sendResponse({ ok: true });
    })();
    return true;
  }

  if (message.type === "CLOSE_CHROME") {
    (async () => {
      if (!(await isUnlocked())) {
        await closeAllChromeWindows();
      }
      sendResponse({ ok: true });
    })();
    return true;
  }

  if (message.type === "UNLOCK_SESSION") {
    (async () => {
      const prev = await getSessionState();
      const lockWinId = prev.lockWindowId ?? sender.tab?.windowId ?? null;
      const savedTabs = prev.savedTabsBeforeLock || [];

      // Mark unlocked & clear lock state BEFORE opening/closing windows
      // so onRemoved / onBoundsChanged never treat unlocking as a breach.
      await chrome.storage.session.set({
        unlocked: true,
        currentUser: message.user || null,
        lockWindowId: null,
        confirmedFullscreen: false,
        savedTabsBeforeLock: [],
      });

      const nextUrl =
        message.nextUrl && /^https?:\/\//i.test(message.nextUrl)
          ? message.nextUrl
          : prev.pendingNextUrl || DEFAULT_AFTER_LOGIN_URL;

      const hasRedirectSite = Boolean(nextUrl && /^https?:\/\//i.test(nextUrl));
      const normalWins = await chrome.windows.getAll({ populate: true, windowTypes: ["normal"] });
      const reusableWin = normalWins.find((w) => w.id !== lockWinId);

      // Build list of tabs to restore/open:
      // 1) Any saved tabs from before manual lock, plus nextUrl if present
      // 2) Otherwise just nextUrl if present, or native New Tab page
      const urlsToOpen = [...savedTabs];
      if (hasRedirectSite && !urlsToOpen.includes(nextUrl)) {
        urlsToOpen.push(nextUrl);
      }

      if (reusableWin) {
        try {
          await chrome.windows.update(reusableWin.id, { state: "maximized", focused: true });
          if (urlsToOpen.length > 0) {
            for (let i = 0; i < urlsToOpen.length; i++) {
              await chrome.tabs.create({
                windowId: reusableWin.id,
                url: urlsToOpen[i],
                active: i === urlsToOpen.length - 1,
              });
            }
          } else {
            await chrome.tabs.create({ windowId: reusableWin.id, active: true });
          }
        } catch {
          const createOpts = { type: "normal", state: "maximized", focused: true };
          if (urlsToOpen.length > 0) createOpts.url = urlsToOpen;
          await chrome.windows.create(createOpts);
        }
      } else {
        const createOpts = { type: "normal", state: "maximized", focused: true };
        if (urlsToOpen.length > 0) createOpts.url = urlsToOpen;
        await chrome.windows.create(createOpts);
      }

      // Close the borderless fullscreen popup lock window
      if (typeof lockWinId === "number") {
        try {
          await chrome.windows.remove(lockWinId);
        } catch {
          // Already closed
        }
      }

      sendResponse({ ok: true, nextUrl });
    })();
    return true;
  }

  if (message.type === "LOCK_NOW") {
    (async () => {
      await chrome.storage.session.set({
        unlocked: false,
        currentUser: null,
        lockWindowId: null,
        confirmedFullscreen: false,
        pendingNextUrl: DEFAULT_AFTER_LOGIN_URL,
      });
      await ensureBorderlessLockWindow(DEFAULT_AFTER_LOGIN_URL, true);
      sendResponse({ ok: true });
    })();
    return true;
  }

  return false;
});
