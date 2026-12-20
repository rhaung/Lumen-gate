/**
 * Lumen Gate — Manifest V3 Background Service Worker (Borderless Fullscreen)
 *
 * - Supports user-configurable Lock-on-Close toggle (default ON: locks Chrome on
 *   every close/restart; when OFF, stays unlocked across restarts until manually
 *   locked or auto-locked by inactivity).
 * - Supports configurable Inactivity Auto-Lock timer using chrome.alarms + chrome.idle
 *   + Chrome activity tracking, with an extension-bar countdown badge & popup warning
 *   shortly before locking.
 * - Zero-waterfall cold start: launches the dedicated chromeless borderless
 *   fullscreen lock window (type: "popup", state: "fullscreen") with in-memory
 *   session caching and parallel window dismissal.
 * - On manual or idle lock, saves open http(s) tab URLs into session storage and
 *   closes normal web windows so Alt+Tab / taskbar cannot reveal loaded tabs;
 *   restores those tabs automatically on unlock (or opens a New Tab if none).
 */

const DEFAULT_AFTER_LOGIN_URL = "";
const LOCK_PAGE_PATH = "lock.html";
const GUARD_PAGE_PATH = "guard.html";

const SETTINGS_KEY = "lumen_gate_settings";
const PERSISTED_UNLOCK_KEY = "lumen_gate_persisted_unlock";
const USERS_KEY = "lumen_gate_users";
const NATIVE_HOST_NAME = "com.lumengate.guard";

const ALARM_IDLE_WARN = "lumen_idle_warn";
const ALARM_IDLE_LOCK = "lumen_idle_lock";
const ACTIVITY_THROTTLE_MS = 5000;

const SESSION_KEYS = [
  "unlocked",
  "currentUser",
  "lockWindowId",
  "confirmedFullscreen",
  "lockReason",
  "lockMinimized",
  "pendingNaughtyWarning",
  "pendingNextUrl",
  "savedTabsBeforeLock",
  "preservedWindowStates",
  "preservedWindowTabs",
  "preservedWindowActiveTabs",
  "activatedGuardTabId",
  "lastFocusedNormalWinId",
  "idleWarningActive",
  "idleLockAt",
  "idleWarningTotalSec",
  "lastActivityAt",
];

let cachedState = null;
let cachedSettings = null;
let stateVersion = 0;
let pendingSessionWrites = 0;
let sessionWriteChain = Promise.resolve();
let hydratePromise = null;
let openingLockPromise = null;
let idleCountdownInterval = null;
let lastActivityThrottleTs = 0;
let autoLockInFlight = false;
let minimizingGuardUntil = 0;
let survivorGuardTimer = null;
let survivorGuardTicks = 0;
let pendingStartupExit = false;
let nativeGuardPort = null;

function syncNativeGuard(locked, options = {}) {
  const allowExit = Boolean(options && options.allowExit);
  const reason = (options && options.reason) || "startup";
  if (!chrome.runtime || typeof chrome.runtime.connectNative !== "function") {
    return Promise.resolve();
  }

  if (locked && !allowExit) {
    try {
      if (!nativeGuardPort) {
        const port = chrome.runtime.connectNative(NATIVE_HOST_NAME);
        port.onDisconnect.addListener(() => {
          // Reading lastError suppresses Chrome's "Unchecked runtime.lastError" log if host isn't installed
          void chrome.runtime.lastError;
          if (nativeGuardPort === port) {
            nativeGuardPort = null;
          }
        });
        nativeGuardPort = port;
      }
      nativeGuardPort.postMessage({ type: "LOCK_STATE", locked: true, allowExit: false, reason });
    } catch {
      nativeGuardPort = null;
    }
    return Promise.resolve();
  }

  // Disarm & disconnect cleanly so intentional exits / unlocked closes never trigger relaunch or warning
  if (!nativeGuardPort) return Promise.resolve();
  const portToClose = nativeGuardPort;
  nativeGuardPort = null;
  try {
    portToClose.postMessage({ type: "LOCK_STATE", locked: false, allowExit: true });
  } catch {
    // Ignore
  }
  return new Promise((resolve) => {
    setTimeout(() => {
      try {
        portToClose.disconnect();
      } catch {
        // Ignore
      }
      resolve();
    }, 30);
  });
}

function getLockBaseUrl() {
  return chrome.runtime.getURL(LOCK_PAGE_PATH);
}

function getGuardBaseUrl() {
  return chrome.runtime.getURL(GUARD_PAGE_PATH);
}

function isHttpUrl(url) {
  return typeof url === "string" && /^https?:\/\//i.test(url);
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
  if (isHttpUrl(targetUrl)) {
    lockUrl.searchParams.set("next", targetUrl);
  }
  return lockUrl.toString();
}

function normalizeSettings(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const lockOnClose = src.lockOnClose !== false;
  const rawMins = Number(src.idleLockMinutes);
  const idleLockMinutes =
    Number.isFinite(rawMins) && rawMins > 0
      ? Math.min(1440, Math.max(1, Math.round(rawMins)))
      : 0;
  return { lockOnClose, idleLockMinutes };
}

function getWarningLeadSec(idleLockMinutes) {
  return idleLockMinutes <= 1 ? 15 : 30;
}

function normalizeLockReason(reason) {
  return reason === "manual" || reason === "timer" ? reason : "startup";
}

function isSoftLock(state) {
  return Boolean(state && (state.lockReason === "manual" || state.lockReason === "timer"));
}

function normalizeWindowStatesMap(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    if (/^\d+$/.test(k) && (v === "normal" || v === "maximized" || v === "fullscreen")) {
      out[k] = v;
    }
  }
  return out;
}

function normalizeWindowTabsMap(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    if (/^\d+$/.test(k) && Array.isArray(v)) {
      const urls = v.filter((u) => isHttpUrl(u));
      if (urls.length > 0) out[k] = urls;
    }
  }
  return out;
}

function normalizeWindowActiveTabsMap(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    if (/^\d+$/.test(k) && typeof v === "number") {
      out[k] = v;
    }
  }
  return out;
}

function createLockedState(
  pendingNextUrl = DEFAULT_AFTER_LOGIN_URL,
  savedTabsBeforeLock = [],
  lockReason = "startup"
) {
  return {
    unlocked: false,
    currentUser: null,
    lockWindowId: null,
    confirmedFullscreen: false,
    lockReason: normalizeLockReason(lockReason),
    lockMinimized: false,
    pendingNaughtyWarning: false,
    pendingNextUrl: isHttpUrl(pendingNextUrl) ? pendingNextUrl : DEFAULT_AFTER_LOGIN_URL,
    savedTabsBeforeLock: Array.isArray(savedTabsBeforeLock)
      ? savedTabsBeforeLock.filter((u) => isHttpUrl(u))
      : [],
    preservedWindowStates: {},
    preservedWindowTabs: {},
    preservedWindowActiveTabs: {},
    activatedGuardTabId: null,
    lastFocusedNormalWinId: null,
    idleWarningActive: false,
    idleLockAt: 0,
    idleWarningTotalSec: 0,
    lastActivityAt: 0,
  };
}

function normalizeState(data) {
  const src = data && typeof data === "object" ? data : {};
  return {
    unlocked: Boolean(src.unlocked),
    currentUser: src.currentUser || null,
    lockWindowId: typeof src.lockWindowId === "number" ? src.lockWindowId : null,
    confirmedFullscreen: Boolean(src.confirmedFullscreen),
    lockReason: normalizeLockReason(src.lockReason),
    lockMinimized: Boolean(src.lockMinimized),
    pendingNaughtyWarning: Boolean(src.pendingNaughtyWarning),
    pendingNextUrl: isHttpUrl(src.pendingNextUrl) ? src.pendingNextUrl : DEFAULT_AFTER_LOGIN_URL,
    savedTabsBeforeLock: Array.isArray(src.savedTabsBeforeLock)
      ? src.savedTabsBeforeLock.filter((u) => isHttpUrl(u))
      : [],
    preservedWindowStates: normalizeWindowStatesMap(src.preservedWindowStates),
    preservedWindowTabs: normalizeWindowTabsMap(src.preservedWindowTabs),
    preservedWindowActiveTabs: normalizeWindowActiveTabsMap(src.preservedWindowActiveTabs),
    activatedGuardTabId:
      typeof src.activatedGuardTabId === "number" ? src.activatedGuardTabId : null,
    lastFocusedNormalWinId:
      typeof src.lastFocusedNormalWinId === "number" ? src.lastFocusedNormalWinId : null,
    idleWarningActive: Boolean(src.idleWarningActive),
    idleLockAt: Number(src.idleLockAt) || 0,
    idleWarningTotalSec: Number(src.idleWarningTotalSec) || 0,
    lastActivityAt: Number(src.lastActivityAt) || 0,
  };
}

async function getSettings(forceRefresh = false) {
  if (!forceRefresh && cachedSettings) {
    return cachedSettings;
  }
  try {
    const data = await chrome.storage.local.get([SETTINGS_KEY]);
    cachedSettings = normalizeSettings(data[SETTINGS_KEY]);
  } catch {
    cachedSettings = normalizeSettings({});
  }
  return cachedSettings;
}

async function clearPersistedUnlock() {
  try {
    await chrome.storage.local.remove([PERSISTED_UNLOCK_KEY]);
  } catch {
    // Ignore
  }
}

async function persistUnlockIfAllowed(user) {
  const settings = await getSettings();
  if (!settings.lockOnClose && user) {
    try {
      await chrome.storage.local.set({
        [PERSISTED_UNLOCK_KEY]: {
          unlocked: true,
          user,
          savedAt: Date.now(),
        },
      });
    } catch {
      // Ignore
    }
  } else {
    await clearPersistedUnlock();
  }
}

async function tryRestorePersistedUnlock() {
  try {
    const data = await chrome.storage.local.get([SETTINGS_KEY, PERSISTED_UNLOCK_KEY, USERS_KEY]);
    const settings = normalizeSettings(data[SETTINGS_KEY]);
    cachedSettings = settings;
    if (settings.lockOnClose) return false;

    const persisted = data[PERSISTED_UNLOCK_KEY];
    const users = data[USERS_KEY];
    if (
      !persisted ||
      !persisted.unlocked ||
      !persisted.user ||
      !persisted.user.email ||
      !users ||
      typeof users !== "object" ||
      !users[String(persisted.user.email).toLowerCase()]
    ) {
      return false;
    }

    await updateSessionState({
      unlocked: true,
      currentUser: persisted.user,
      lockWindowId: null,
      confirmedFullscreen: false,
      pendingNextUrl: DEFAULT_AFTER_LOGIN_URL,
      savedTabsBeforeLock: [],
      idleWarningActive: false,
      idleLockAt: 0,
      idleWarningTotalSec: 0,
      lastActivityAt: Date.now(),
    });
    if (settings.idleLockMinutes > 0) {
      await scheduleIdleTimer("startup_restore");
    }
    return true;
  } catch {
    return false;
  }
}

async function getSessionState(forceRefresh = false) {
  if (!forceRefresh && cachedState) {
    return cachedState;
  }
  if (!forceRefresh && hydratePromise) {
    return hydratePromise;
  }
  const startVersion = stateVersion;
  hydratePromise = (async () => {
    try {
      const data = await chrome.storage.session.get(SESSION_KEYS);
      if (stateVersion === startVersion) {
        cachedState = normalizeState(data);
      }
    } catch {
      if (stateVersion === startVersion) {
        cachedState = createLockedState();
      }
    }
    return cachedState || createLockedState();
  })();
  try {
    return await hydratePromise;
  } finally {
    hydratePromise = null;
  }
}

function updateSessionState(patch) {
  stateVersion++;
  const base = cachedState || createLockedState();
  cachedState = normalizeState({ ...base, ...patch });
  pendingSessionWrites++;
  const writeOp = sessionWriteChain.then(() =>
    chrome.storage.session
      .set(patch)
      .catch(() => {})
      .finally(() => {
        pendingSessionWrites = Math.max(0, pendingSessionWrites - 1);
      })
  );
  sessionWriteChain = writeOp;
  return writeOp;
}

// Keep in-memory session & settings caches synchronized across extension contexts
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === "local" && Object.prototype.hasOwnProperty.call(changes, SETTINGS_KEY)) {
    cachedSettings = normalizeSettings(changes[SETTINGS_KEY].newValue);
    return;
  }
  if (areaName !== "session" || !cachedState) return;
  const externalLock =
    Object.prototype.hasOwnProperty.call(changes, "unlocked") &&
    changes.unlocked.newValue === false &&
    cachedState.unlocked === true;
  if (pendingSessionWrites > 0 && !externalLock) return;

  let dirty = false;
  const next = { ...cachedState };
  for (const key of SESSION_KEYS) {
    if (Object.prototype.hasOwnProperty.call(changes, key)) {
      next[key] = changes[key].newValue;
      dirty = true;
    }
  }
  if (dirty) {
    stateVersion++;
    cachedState = normalizeState(next);
  }
});

async function isUnlocked() {
  const state = await getSessionState();
  return state.unlocked;
}

/* ==========================================================================
   Extension Bar Countdown Badge & Inactivity Auto-Lock Engine
   ========================================================================== */
function setActionBadge(secRemaining) {
  if (!chrome.action) return;
  if (secRemaining === null || secRemaining <= 0) {
    chrome.action.setBadgeText({ text: "" }).catch?.(() => {});
    chrome.action.setTitle({ title: "Lumen Gate" }).catch?.(() => {});
    return;
  }
  const sec = Math.max(1, Math.ceil(secRemaining));
  const bgColor = sec <= 10 ? "#ef4444" : "#f59e0b";
  chrome.action.setBadgeBackgroundColor({ color: bgColor }).catch?.(() => {});
  if (typeof chrome.action.setBadgeTextColor === "function") {
    chrome.action.setBadgeTextColor({ color: "#ffffff" }).catch?.(() => {});
  }
  chrome.action.setBadgeText({ text: `${sec}s` }).catch?.(() => {});
  chrome.action.setTitle({ title: `Lumen Gate — Locking in ${sec}s` }).catch?.(() => {});
}

function stopCountdownTicker() {
  if (idleCountdownInterval) {
    clearInterval(idleCountdownInterval);
    idleCountdownInterval = null;
  }
}

async function clearIdleTimersAndBadge(updateSession = true) {
  stopCountdownTicker();
  setActionBadge(null);
  if (chrome.alarms) {
    await Promise.all([
      chrome.alarms.clear(ALARM_IDLE_WARN).catch(() => {}),
      chrome.alarms.clear(ALARM_IDLE_LOCK).catch(() => {}),
    ]);
  }
  if (updateSession) {
    await updateSessionState({
      idleWarningActive: false,
      idleLockAt: 0,
      idleWarningTotalSec: 0,
    });
  }
}

async function scheduleIdleTimer(reason = "activity") {
  const [state, settings] = await Promise.all([getSessionState(), getSettings()]);
  if (!state.unlocked || settings.idleLockMinutes <= 0) {
    await clearIdleTimersAndBadge(true);
    return;
  }

  stopCountdownTicker();
  setActionBadge(null);

  const now = Date.now();
  const totalMs = settings.idleLockMinutes * 60 * 1000;
  const warnSec = getWarningLeadSec(settings.idleLockMinutes);
  const lockAt = now + totalMs;
  const warnAt = Math.max(now + 1000, lockAt - warnSec * 1000);
  lastActivityThrottleTs = now;

  await updateSessionState({
    lastActivityAt: now,
    idleWarningActive: false,
    idleLockAt: lockAt,
    idleWarningTotalSec: warnSec,
  });

  if (chrome.alarms) {
    chrome.alarms.create(ALARM_IDLE_WARN, { when: warnAt });
    chrome.alarms.create(ALARM_IDLE_LOCK, { when: lockAt });
  }
}

function querySystemIdleState(detectionSeconds) {
  return new Promise((resolve) => {
    if (!chrome.idle || typeof chrome.idle.queryState !== "function") {
      resolve("idle");
      return;
    }
    try {
      chrome.idle.queryState(Math.max(15, Math.min(3600, detectionSeconds)), (state) => {
        if (chrome.runtime?.lastError) {
          resolve("idle");
        } else {
          resolve(state || "idle");
        }
      });
    } catch {
      resolve("idle");
    }
  });
}

async function isUserActivelyUsingChrome(checkWindowSec) {
  try {
    const [wins, idleState] = await Promise.all([
      chrome.windows.getAll().catch(() => []),
      querySystemIdleState(checkWindowSec),
    ]);
    const hasFocusedChromeWindow = wins.some((w) => w && w.focused && w.state !== "minimized");
    return hasFocusedChromeWindow && idleState === "active";
  } catch {
    return false;
  }
}

function startCountdownTicker(lockAt) {
  stopCountdownTicker();
  const tick = async () => {
    const state = await getSessionState();
    if (!state.unlocked || !state.idleWarningActive) {
      stopCountdownTicker();
      setActionBadge(null);
      return;
    }
    const remainingSec = Math.ceil((lockAt - Date.now()) / 1000);
    if (remainingSec <= 0) {
      stopCountdownTicker();
      await triggerIdleAutoLock();
      return;
    }
    setActionBadge(remainingSec);
  };
  idleCountdownInterval = setInterval(tick, 1000);
}

async function enterIdleWarning() {
  const [state, settings] = await Promise.all([getSessionState(), getSettings()]);
  if (!state.unlocked || settings.idleLockMinutes <= 0) {
    await clearIdleTimersAndBadge(true);
    return;
  }

  // If Chrome has zero open windows (e.g. background tray with lockOnClose=false), skip popup warning
  const openWins = await chrome.windows.getAll().catch(() => []);
  if (openWins.length === 0) {
    await clearIdleTimersAndBadge(true);
    return;
  }

  const warnSec = getWarningLeadSec(settings.idleLockMinutes);
  const activeCheckSec = Math.max(15, Math.min(warnSec, settings.idleLockMinutes * 60 - 15));

  // If the user is actively moving mouse / typing inside a focused Chrome window, reset the timer
  if (await isUserActivelyUsingChrome(activeCheckSec)) {
    await scheduleIdleTimer("active_in_chrome");
    return;
  }

  // Give the user the full warning countdown in the extension bar
  const lockAt = Date.now() + warnSec * 1000;
  await updateSessionState({
    idleWarningActive: true,
    idleLockAt: lockAt,
    idleWarningTotalSec: warnSec,
  });

  if (chrome.alarms) {
    chrome.alarms.create(ALARM_IDLE_LOCK, { when: lockAt });
  }

  setActionBadge(warnSec);
  startCountdownTicker(lockAt);

  // Open the extension bar popup notification automatically (Chrome 127+ supports openPopup from SW)
  if (chrome.action && typeof chrome.action.openPopup === "function") {
    try {
      await chrome.action.openPopup();
    } catch {
      // Fallback: live countdown badge remains active on the toolbar icon
    }
  }
}

async function triggerIdleAutoLock() {
  if (autoLockInFlight) return;
  autoLockInFlight = true;
  try {
    const [state, settings] = await Promise.all([getSessionState(), getSettings()]);
    if (!state.unlocked || settings.idleLockMinutes <= 0) {
      await clearIdleTimersAndBadge(true);
      return;
    }

    // If the user already extended/reset the timer well into the future, abort auto-lock
    if (!state.idleWarningActive && state.idleLockAt > Date.now() + 2000) {
      return;
    }

    await clearIdleTimersAndBadge(false);
    await clearPersistedUnlock();
    await updateSessionState(createLockedState(DEFAULT_AFTER_LOGIN_URL, [], "timer"));
    await ensureBorderlessLockWindow(DEFAULT_AFTER_LOGIN_URL, true, { lockReason: "timer" });
  } finally {
    autoLockInFlight = false;
  }
}

async function noteChromeActivity(forceCancelWarning = true) {
  const [state, settings] = await Promise.all([getSessionState(), getSettings()]);
  if (!state.unlocked || settings.idleLockMinutes <= 0) return;

  if (state.idleWarningActive) {
    if (forceCancelWarning) {
      await scheduleIdleTimer("warning_cancelled_by_activity");
    }
    return;
  }

  const now = Date.now();
  if (now - lastActivityThrottleTs < ACTIVITY_THROTTLE_MS) return;
  await scheduleIdleTimer("chrome_activity");
}

if (chrome.alarms && chrome.alarms.onAlarm) {
  chrome.alarms.onAlarm.addListener((alarm) => {
    if (!alarm || !alarm.name) return;
    if (alarm.name === ALARM_IDLE_WARN) {
      enterIdleWarning();
    } else if (alarm.name === ALARM_IDLE_LOCK) {
      triggerIdleAutoLock();
    }
  });
}

/* ==========================================================================
   Borderless Fullscreen Lock Window Enforcement
   ========================================================================== */
function isExtOnlyWindow(win) {
  const tabs = win?.tabs || [];
  return tabs.length > 0 && tabs.every((t) => isExtensionManagementUrl(t.pendingUrl || t.url || ""));
}

async function notifyLockScreenNaughty() {
  await updateSessionState({ pendingNaughtyWarning: true });
  if (chrome.runtime && typeof chrome.runtime.sendMessage === "function") {
    try {
      const res = chrome.runtime.sendMessage({ type: "SHOW_NAUGHTY_WARNING" });
      if (res && typeof res.catch === "function") res.catch(() => {});
    } catch {
      // Ignore if no receiver is open yet
    }
  }
}

// Attach a temporary beforeunload close-confirmation signal to open http(s) tabs while locked,
// so taskbar "Close window / Close all windows" halts closing and triggers the Lumen Gate warning messagebox.
async function armBeforeUnloadGuards(windowsList) {
  if (!chrome.scripting || typeof chrome.scripting.executeScript !== "function") return;
  const tabIds = [];
  for (const win of windowsList || []) {
    if (!win || win.type !== "normal") continue;
    for (const tab of win.tabs || []) {
      const u = tab.url || tab.pendingUrl || "";
      if (typeof tab.id === "number" && isHttpUrl(u)) {
        tabIds.push(tab.id);
      }
    }
  }
  if (tabIds.length === 0) return;

  await Promise.all(
    tabIds.map((tabId) =>
      chrome.scripting
        .executeScript({
          target: { tabId },
          func: () => {
            if (window.__lumenBeforeUnloadGuard) return;
            // Only attach beforeunload on tabs that already have sticky user activation
            // so Chrome never logs "Blocked attempt to show a 'beforeunload' confirmation panel"
            if (!navigator.userActivation || !navigator.userActivation.hasBeenActive) return;
            window.__lumenBeforeUnloadGuard = (e) => {
              try {
                chrome.runtime.sendMessage({ type: "NAUGHTY_CLOSE_ATTEMPT" }).catch(() => {});
              } catch {}
              e.preventDefault();
              e.returnValue = "";
              return "";
            };
            window.addEventListener("beforeunload", window.__lumenBeforeUnloadGuard);
          },
        })
        .catch(() => {})
    )
  );
}

// Disarm & close blank guard.html tabs (and any preserved user-activated lock shield tab)
// cleanly on unlock or intentional startup exit
async function removeGuardTabs(restoreActiveTabsMap = null, activatedGuardTabId = null) {
  const guardUrl = getGuardBaseUrl();
  if (chrome.runtime && typeof chrome.runtime.sendMessage === "function") {
    try {
      const p = chrome.runtime.sendMessage({ type: "DISARM_GUARD" });
      if (p && typeof p.catch === "function") await p.catch(() => {});
    } catch {
      // Ignore
    }
  }

  const wins = await chrome.windows.getAll({ populate: true, windowTypes: ["normal"] }).catch(() => []);
  const guardTabIds = [];
  const restoreOps = [];

  for (const win of wins) {
    const tabs = win.tabs || [];
    for (const t of tabs) {
      const u = t.pendingUrl || t.url || "";
      const isGuardTab =
        (u.startsWith(guardUrl) || (typeof activatedGuardTabId === "number" && t.id === activatedGuardTabId)) &&
        typeof t.id === "number";
      if (isGuardTab) {
        guardTabIds.push(t.id);
      }
    }
    if (restoreActiveTabsMap && Object.prototype.hasOwnProperty.call(restoreActiveTabsMap, String(win.id))) {
      const origTabId = restoreActiveTabsMap[String(win.id)];
      if (typeof origTabId === "number" && tabs.some((t) => t.id === origTabId)) {
        restoreOps.push(chrome.tabs.update(origTabId, { active: true }).catch(() => {}));
      }
    }
  }

  if (restoreOps.length > 0) {
    await Promise.all(restoreOps);
  }
  if (guardTabIds.length > 0) {
    await Promise.all(guardTabIds.map((id) => chrome.tabs.remove(id).catch(() => {})));
  }
}

// Remove our temporary beforeunload guard from all open tabs upon unlock or intentional startup exit.
async function disarmBeforeUnloadGuards(restoreActiveTabsMap = null, activatedGuardTabId = null) {
  await removeGuardTabs(restoreActiveTabsMap, activatedGuardTabId);
  if (!chrome.scripting || typeof chrome.scripting.executeScript !== "function") return;
  const wins = await chrome.windows.getAll({ populate: true, windowTypes: ["normal"] }).catch(() => []);
  const tabIds = [];
  for (const win of wins) {
    for (const tab of win.tabs || []) {
      const u = tab.url || tab.pendingUrl || "";
      if (typeof tab.id === "number" && isHttpUrl(u)) {
        tabIds.push(tab.id);
      }
    }
  }
  if (tabIds.length === 0) return;

  await Promise.all(
    tabIds.map((tabId) =>
      chrome.scripting
        .executeScript({
          target: { tabId },
          func: () => {
            if (!window.__lumenBeforeUnloadGuard) return;
            window.removeEventListener("beforeunload", window.__lumenBeforeUnloadGuard);
            delete window.__lumenBeforeUnloadGuard;
          },
        })
        .catch(() => {})
    )
  );
}

function stopSurvivorGuard() {
  if (survivorGuardTimer) {
    clearInterval(survivorGuardTimer);
    survivorGuardTimer = null;
  }
  survivorGuardTicks = 0;
}

// Returns true when all survivors are safely minimized behind a focused fullscreen lock screen
// (or Chrome is unlocked / exited), signaling the survivor guard loop can stop.
async function enforceLockIfSurvivorsExist() {
  if (openingLockPromise) return false;
  const state = await getSessionState();
  if (state.unlocked) {
    pendingStartupExit = false;
    return true;
  }

  const wins = await chrome.windows.getAll({ populate: true }).catch(() => []);
  const nonExtWins = wins.filter((w) => w && w.id !== state.lockWindowId && !isExtOnlyWindow(w));

  if (nonExtWins.length === 0) {
    if (pendingStartupExit && !isSoftLock(state) && !state.pendingNaughtyWarning) {
      pendingStartupExit = false;
      await syncNativeGuard(false, { allowExit: true });
      const lockWin = wins.find((w) => w.id === state.lockWindowId);
      await updateSessionState({
        lockWindowId: null,
        confirmedFullscreen: false,
        lockMinimized: false,
      });
      if (lockWin) {
        await chrome.windows.remove(lockWin.id).catch(() => {});
      }
      return true;
    }

    // If the user clicked "Leave" on the unsaved-changes messagebox, snap straight back to Lumen Gate fullscreen!
    if (state.pendingNaughtyWarning) {
      const lockWin = wins.find((w) => w.id === state.lockWindowId);
      if (lockWin) {
        if (state.lockMinimized) {
          await updateSessionState({ lockMinimized: false });
        }
        if (lockWin.state !== "fullscreen" || !lockWin.focused) {
          await chrome.windows
            .update(lockWin.id, { state: "fullscreen", focused: true })
            .catch(() => {});
          return false;
        }
      }
    }
    return true;
  }

  const lockWin =
    typeof state.lockWindowId === "number"
      ? wins.find((w) => w.id === state.lockWindowId)
      : null;

  // If lock window is gone (e.g. closed before user hit Cancel on a beforeunload dialog),
  // immediately slam the borderless fullscreen lock gate back down.
  if (!lockWin) {
    pendingStartupExit = false;
    await ensureBorderlessLockWindow(DEFAULT_AFTER_LOGIN_URL, false, {
      lockReason: state.lockReason,
    });
    return false;
  }

  // If any preserved normal window is visible (e.g. beforeunload prompt / user clicked Cancel),
  // keep trying to re-minimize it and pull Lumen Gate back to focused fullscreen until it succeeds.
  const visibleSurvivors = nonExtWins.filter((w) => w.state !== "minimized");
  if (visibleSurvivors.length > 0) {
    await Promise.all(
      visibleSurvivors.map((w) =>
        chrome.windows.update(w.id, { state: "minimized" }).catch(() => {})
      )
    );
    if (state.lockMinimized) {
      await updateSessionState({ lockMinimized: false });
    }
    await chrome.windows
      .update(lockWin.id, { state: "fullscreen", focused: true })
      .catch(() => {});
    if (!state.confirmedFullscreen) {
      await updateSessionState({ confirmedFullscreen: true });
    }

    // Verify whether minimization actually took effect (fails while a beforeunload dialog is still open)
    const afterWins = await chrome.windows.getAll({ populate: true }).catch(() => []);
    const stillVisible = afterWins.some(
      (w) => w && w.id !== lockWin.id && !isExtOnlyWindow(w) && w.state !== "minimized"
    );
    if (!stillVisible) {
      pendingStartupExit = false;
      return true;
    }
    return false;
  }

  // All normal windows are minimized; ensure active (non-minimized) lock window is fullscreen & focused
  if (!state.lockMinimized && (lockWin.state !== "fullscreen" || !lockWin.focused)) {
    await chrome.windows
      .update(lockWin.id, { state: "fullscreen", focused: true })
      .catch(() => {});
    return false;
  }

  pendingStartupExit = false;
  return true;
}

function startSurvivorGuard() {
  if (survivorGuardTimer) return;
  survivorGuardTicks = 0;
  survivorGuardTimer = setInterval(async () => {
    survivorGuardTicks++;
    if (survivorGuardTicks > 900) {
      stopSurvivorGuard();
      return;
    }
    try {
      const done = await enforceLockIfSurvivorsExist();
      if (done) {
        stopSurvivorGuard();
      }
    } catch {
      // Retry next tick
    }
  }, 320);
}

function scheduleSurvivorWatchdog() {
  startSurvivorGuard();
}

async function closeAllChromeWindows(allowNativeExit = false) {
  try {
    const state = await getSessionState();
    const lockWinId = state.lockWindowId;
    if (allowNativeExit) {
      await syncNativeGuard(false, { allowExit: true });
    }
    await disarmBeforeUnloadGuards(null, state.activatedGuardTabId ?? null);
    const wins = await chrome.windows.getAll({ populate: true });

    // Close non-lock windows FIRST so a webpage's beforeunload ("Leave site? / Cancel")
    // prompt can never leave the user inside Chrome after the lock window is already gone.
    const otherWins = wins.filter((w) => w.id !== lockWinId);
    if (!isSoftLock(state) && otherWins.length > 0) {
      pendingStartupExit = true;
    }
    await Promise.all(otherWins.map((w) => chrome.windows.remove(w.id).catch(() => {})));

    // Verify whether any non-lock window survived (e.g. beforeunload dialog is open or user clicked Cancel)
    const remainingAfterOthers = await chrome.windows.getAll({ populate: true }).catch(() => []);
    const survivingNormal = remainingAfterOthers.filter(
      (w) => w.id !== lockWinId && !isExtOnlyWindow(w)
    );

    if (survivingNormal.length > 0) {
      // Keep Chrome LOCKED and poll continuously until Cancel jumps back to Lumen Gate (or Leave exits Chrome)
      startSurvivorGuard();
      await enforceLockIfSurvivorsExist();
      return;
    }

    pendingStartupExit = false;
    stopSurvivorGuard();
    if (allowNativeExit) {
      await syncNativeGuard(false, { allowExit: true });
    }
    await updateSessionState({
      lockWindowId: null,
      confirmedFullscreen: false,
      lockMinimized: false,
    });

    const finalWins = await chrome.windows.getAll().catch(() => []);
    await Promise.all(finalWins.map((w) => chrome.windows.remove(w.id).catch(() => {})));

    // Safety guard in case a window survived asynchronously
    const stragglers = await chrome.windows.getAll({ populate: true }).catch(() => []);
    if (stragglers.some((w) => !isExtOnlyWindow(w))) {
      startSurvivorGuard();
    }
  } catch {
    startSurvivorGuard();
  }
}

// Minimize all Chrome windows instead of terminating when locked manually or by the inactivity timer
async function minimizeLockedWindows() {
  try {
    minimizingGuardUntil = Date.now() + 650;
    await updateSessionState({
      confirmedFullscreen: false,
      lockMinimized: true,
    });
    const wins = await chrome.windows.getAll();
    await Promise.all(
      wins.map((w) =>
        w.state === "minimized"
          ? Promise.resolve()
          : chrome.windows.update(w.id, { state: "minimized" }).catch(() => {})
      )
    );
  } catch {
    // Ignore errors while minimizing
  }
}

async function respawnLockWindowFullscreen(prevState) {
  if (openingLockPromise) return openingLockPromise;
  openingLockPromise = (async () => {
    try {
      const remaining = await chrome.windows.getAll({ populate: true });
      if (remaining.length === 0) {
        await updateSessionState({
          lockWindowId: null,
          confirmedFullscreen: false,
          lockMinimized: false,
        });
        return;
      }

      // Re-minimize any visible normal window first
      const visibleSurvivors = remaining.filter(
        (w) => !isExtOnlyWindow(w) && w.state !== "minimized"
      );
      if (visibleSurvivors.length > 0) {
        await Promise.all(
          visibleSurvivors.map((w) =>
            chrome.windows.update(w.id, { state: "minimized" }).catch(() => {})
          )
        );
      }

      // Respawn Lumen Gate directly in borderless fullscreen so clicking "Leave"
      // on the unsaved-changes dialog redirects straight back to Lumen Gate!
      const replacement = await chrome.windows.create({
        url: buildLockUrl(prevState.pendingNextUrl || DEFAULT_AFTER_LOGIN_URL),
        type: "popup",
        state: "fullscreen",
        focused: true,
      });
      if (!replacement || typeof replacement.id !== "number") return;
      const isFs = replacement.state === "fullscreen";
      await updateSessionState({
        lockWindowId: replacement.id,
        confirmedFullscreen: isFs,
        lockMinimized: false,
      });
      if (!isFs) {
        await forceWindowFullscreen(replacement.id, replacement.state);
      }
      scheduleSurvivorWatchdog();
    } catch {
      // Ignore if Chrome is shutting down
    }
  })();

  try {
    await openingLockPromise;
  } finally {
    openingLockPromise = null;
  }
}

async function handleLockDismissRequest() {
  const state = await getSessionState();
  if (state.unlocked) return;
  if (isSoftLock(state)) {
    await minimizeLockedWindows();
  } else {
    await closeAllChromeWindows(true);
  }
}

async function forceWindowFullscreen(windowId, knownState = null) {
  if (typeof windowId !== "number" || windowId < 0) return false;
  try {
    if (knownState === "fullscreen") {
      if (!cachedState?.confirmedFullscreen) {
        await updateSessionState({ confirmedFullscreen: true });
      }
      return true;
    }
    if (knownState === null) {
      const win = await chrome.windows.get(windowId);
      if (!win) return false;
      if (win.state === "fullscreen") {
        if (!cachedState?.confirmedFullscreen) {
          await updateSessionState({ confirmedFullscreen: true });
        }
        return true;
      }
    }
    const updated = await chrome.windows.update(windowId, {
      state: "fullscreen",
      focused: true,
    });
    if (updated && updated.state === "fullscreen") {
      await updateSessionState({ confirmedFullscreen: true });
    }
    return true;
  } catch {
    // Lock window no longer exists
    return false;
  }
}

// Minimize all existing Chrome windows in place (preserving every webpage without refreshing on unlock).
// Opens a blank guard.html shield tab inside each preserved normal window (hiding taskbar title/preview
// and emitting the beforeunload close-prevention signal) and snapshots http(s) URLs for recovery.
async function preserveOtherWindows(
  windowsList,
  lockWinId,
  existingStates = {},
  existingTabs = {},
  existingActiveTabs = {},
  existingFocusedId = null,
  spawnBlankGuard = true,
  keepActivatedTabId = null
) {
  const windowStates = { ...existingStates };
  const windowTabs = { ...existingTabs };
  const windowActiveTabs = { ...existingActiveTabs };
  let lastFocusedId = typeof existingFocusedId === "number" ? existingFocusedId : null;
  let keptGuardTabId = null;
  if (!Array.isArray(windowsList) || windowsList.length === 0) {
    return { windowStates, windowTabs, windowActiveTabs, lastFocusedId, keptGuardTabId };
  }
  const lockBaseUrl = getLockBaseUrl();
  const guardBaseUrl = getGuardBaseUrl();
  const ownPrefix = chrome.runtime.getURL("");

  await Promise.all(
    windowsList.map(async (win) => {
      if (!win || win.id === lockWinId) return;
      const tabs = win.tabs || [];
      const keptActivatedTab =
        typeof keepActivatedTabId === "number"
          ? tabs.find((t) => t.id === keepActivatedTabId)
          : null;
      const ownLockTabs = tabs.filter(
        (t) =>
          (t.pendingUrl || t.url || "").startsWith(lockBaseUrl) &&
          (!keptActivatedTab || t.id !== keptActivatedTab.id)
      );
      const existingGuardTabs = tabs.filter((t) =>
        (t.pendingUrl || t.url || "").startsWith(guardBaseUrl)
      );
      const nonOwnTabs = tabs.filter((t) => !(t.pendingUrl || t.url || "").startsWith(ownPrefix));
      try {
        if (
          ownLockTabs.length > 0 &&
          nonOwnTabs.length === 0 &&
          existingGuardTabs.length === 0 &&
          !keptActivatedTab
        ) {
          await chrome.windows.remove(win.id);
          delete windowStates[String(win.id)];
          delete windowTabs[String(win.id)];
          delete windowActiveTabs[String(win.id)];
          if (lastFocusedId === win.id) lastFocusedId = null;
          return;
        }
        if (ownLockTabs.length > 0) {
          await Promise.all(ownLockTabs.map((t) => chrome.tabs.remove(t.id).catch(() => {})));
        }

        const isExtOnly =
          nonOwnTabs.length > 0 &&
          nonOwnTabs.every((t) => isExtensionManagementUrl(t.pendingUrl || t.url || ""));
        if (win.type === "normal" && !isExtOnly) {
          if (!windowStates[String(win.id)]) {
            windowStates[String(win.id)] =
              win.state === "minimized" ? "maximized" : win.state || "maximized";
          }
          const httpUrls = nonOwnTabs
            .map((t) => t.pendingUrl || t.url || "")
            .filter((u) => isHttpUrl(u));
          if (httpUrls.length > 0) {
            windowTabs[String(win.id)] = httpUrls;
          }
          if (!windowActiveTabs[String(win.id)]) {
            const origActive = nonOwnTabs.find((t) => t.active) || nonOwnTabs[0];
            if (origActive && typeof origActive.id === "number") {
              windowActiveTabs[String(win.id)] = origActive.id;
            }
          }
          if (keptActivatedTab) {
            // Keep the user-clicked Lock Chrome Now tab alive as the window's active beforeunload guard!
            keptGuardTabId = keptActivatedTab.id;
          } else if (spawnBlankGuard && existingGuardTabs.length === 0) {
            await chrome.tabs
              .create({ windowId: win.id, url: guardBaseUrl, active: true })
              .catch(() => {});
          }
          if (win.focused || lastFocusedId === null) {
            lastFocusedId = win.id;
          }
        }

        if (win.state !== "minimized") {
          await chrome.windows.update(win.id, { state: "minimized" });
        }
      } catch {
        // Ignore already-closed window
      }
    })
  );

  return { windowStates, windowTabs, windowActiveTabs, lastFocusedId, keptGuardTabId };
}

async function ensureBorderlessLockWindow(
  targetUrl = DEFAULT_AFTER_LOGIN_URL,
  saveOpenTabs = false,
  options = {}
) {
  const freshStartup = Boolean(options && options.freshStartup);
  const requestedReason = options && options.lockReason ? normalizeLockReason(options.lockReason) : null;
  const keepActivatedTabId =
    options && typeof options.keepActivatedTabId === "number" ? options.keepActivatedTabId : null;

  if (openingLockPromise) {
    if (isHttpUrl(targetUrl) && cachedState && !cachedState.pendingNextUrl) {
      updateSessionState({ pendingNextUrl: targetUrl });
    }
    return openingLockPromise;
  }

  openingLockPromise = (async () => {
    let nextTarget = isHttpUrl(targetUrl) ? targetUrl : DEFAULT_AFTER_LOGIN_URL;
    let savedUrls = [];
    let preWinsPromise = null;
    let effectiveReason = requestedReason || "startup";

    if (freshStartup) {
      stateVersion++;
      cachedState = createLockedState(nextTarget, [], effectiveReason);
      preWinsPromise = chrome.windows.getAll({ populate: true }).catch(() => []);
    } else {
      const state = await getSessionState();
      if (state.unlocked) return;

      effectiveReason = requestedReason || state.lockReason || "startup";
      nextTarget = isHttpUrl(targetUrl) ? targetUrl : state.pendingNextUrl || DEFAULT_AFTER_LOGIN_URL;
      savedUrls = saveOpenTabs ? [] : state.savedTabsBeforeLock;

      if (typeof state.lockWindowId === "number") {
        try {
          const existing = await chrome.windows.get(state.lockWindowId);
          if (existing) {
            if (isHttpUrl(targetUrl) && state.pendingNextUrl !== nextTarget) {
              updateSessionState({ pendingNextUrl: nextTarget });
            }
            if (state.lockMinimized) {
              await updateSessionState({ lockMinimized: false });
            }
            await forceWindowFullscreen(existing.id, existing.state);
            return;
          }
        } catch {
          // Lock window no longer exists; recreate below
        }
      }

      if (saveOpenTabs) {
        // Keep open windows alive in place (zero page refresh on unlock),
        // while also fetching preWins snapshot in parallel with lock window creation.
        preWinsPromise = chrome.windows.getAll({ populate: true }).catch(() => []);
      } else {
        preWinsPromise = chrome.windows.getAll({ populate: true }).catch(() => []);
      }
    }

    await clearIdleTimersAndBadge(false);

    const lockWin = await chrome.windows.create({
      url: buildLockUrl(nextTarget),
      type: "popup",
      state: "fullscreen",
      focused: true,
    });

    if (!lockWin || typeof lockWin.id !== "number") return;

    const alreadyFullscreen = lockWin.state === "fullscreen";
    const latestPending =
      cachedState && isHttpUrl(cachedState.pendingNextUrl)
        ? cachedState.pendingNextUrl
        : nextTarget;

    const fullscreenPromise = alreadyFullscreen
      ? Promise.resolve()
      : forceWindowFullscreen(lockWin.id, lockWin.state);

    const preWins = await preWinsPromise;
    // Arm beforeunload guards on all open http(s) tabs BEFORE minimizing so Chromium never throttles injection
    await armBeforeUnloadGuards(preWins);
    const preserved = await preserveOtherWindows(
      preWins,
      lockWin.id,
      cachedState?.preservedWindowStates || {},
      cachedState?.preservedWindowTabs || {},
      cachedState?.preservedWindowActiveTabs || {},
      cachedState?.lastFocusedNormalWinId ?? null,
      true,
      keepActivatedTabId
    );

    const sessionWritePromise = updateSessionState({
      unlocked: false,
      currentUser: null,
      lockWindowId: lockWin.id,
      confirmedFullscreen: alreadyFullscreen,
      lockReason: effectiveReason,
      lockMinimized: false,
      pendingNextUrl: latestPending,
      savedTabsBeforeLock: savedUrls,
      preservedWindowStates: preserved.windowStates,
      preservedWindowTabs: preserved.windowTabs,
      preservedWindowActiveTabs: preserved.windowActiveTabs,
      activatedGuardTabId: preserved.keptGuardTabId ?? cachedState?.activatedGuardTabId ?? null,
      lastFocusedNormalWinId: preserved.lastFocusedId,
      idleWarningActive: false,
      idleLockAt: 0,
      idleWarningTotalSec: 0,
    });

    await Promise.all([sessionWritePromise, fullscreenPromise]);
    await syncNativeGuard(true, { reason: effectiveReason });

    const postWins = await chrome.windows.getAll({ populate: true }).catch(() => []);
    const stragglers = postWins.filter((w) => w.id !== lockWin.id && w.state !== "minimized");
    if (stragglers.length > 0) {
      const extra = await preserveOtherWindows(
        stragglers,
        lockWin.id,
        cachedState?.preservedWindowStates || {},
        cachedState?.preservedWindowTabs || {},
        cachedState?.preservedWindowActiveTabs || {},
        cachedState?.lastFocusedNormalWinId ?? null,
        true
      );
      await updateSessionState({
        preservedWindowStates: extra.windowStates,
        preservedWindowTabs: extra.windowTabs,
        preservedWindowActiveTabs: extra.windowActiveTabs,
        lastFocusedNormalWinId: extra.lastFocusedId,
      });
    }

    if (!cachedState?.confirmedFullscreen) {
      setTimeout(async () => {
        const latest = await getSessionState();
        if (!latest.unlocked && latest.lockWindowId === lockWin.id && !latest.confirmedFullscreen) {
          await forceWindowFullscreen(lockWin.id);
        }
      }, 220);
    }
  })();

  try {
    await openingLockPromise;
  } finally {
    openingLockPromise = null;
  }
}

async function checkFullscreenIntegrity(windowId, knownState = null) {
  const state = await getSessionState();
  if (state.unlocked) return;

  const targetWinId = typeof windowId === "number" ? windowId : state.lockWindowId;
  if (typeof targetWinId !== "number" || targetWinId !== state.lockWindowId) return;

  // Ignore transient bounds events while Windows is actively minimizing the soft-locked window
  if (Date.now() < minimizingGuardUntil && isSoftLock(state)) {
    return;
  }

  try {
    let winState = knownState;
    if (winState === null) {
      const win = await chrome.windows.get(targetWinId);
      if (!win) {
        await closeAllChromeWindows();
        return;
      }
      winState = win.state;
    }

    if (winState === "fullscreen") {
      if (!state.confirmedFullscreen || state.lockMinimized) {
        await updateSessionState({ confirmedFullscreen: true, lockMinimized: false });
      }
      // Also verify no normal window un-minimized on top of Lumen Gate (e.g. beforeunload Cancel)
      if (!openingLockPromise) {
        const allWins = await chrome.windows.getAll({ populate: true }).catch(() => []);
        const hasVisibleNormal = allWins.some(
          (w) => w && w.id !== targetWinId && !isExtOnlyWindow(w) && w.state !== "minimized"
        );
        if (hasVisibleNormal) {
          startSurvivorGuard();
          await enforceLockIfSurvivorsExist();
        }
      }
      return;
    }

    if (winState === "minimized") {
      if (isSoftLock(state)) {
        if (!state.lockMinimized || state.confirmedFullscreen) {
          await updateSessionState({ lockMinimized: true, confirmedFullscreen: false });
        }
        return;
      }
      if (state.confirmedFullscreen) {
        await closeAllChromeWindows();
      }
      return;
    }

    // User restored a minimized manual/timer lock window from the taskbar -> snap back to fullscreen
    if (isSoftLock(state) && state.lockMinimized) {
      await updateSessionState({ lockMinimized: false });
      await forceWindowFullscreen(targetWinId, winState);
      return;
    }

    // Active fullscreen was exited (F11 / Exit Fullscreen / restore):
    // minimize on manual/timer lock, terminate Chrome on startup lock.
    if (state.confirmedFullscreen && winState !== "fullscreen") {
      if (isSoftLock(state)) {
        await minimizeLockedWindows();
      } else {
        await closeAllChromeWindows();
      }
    }
  } catch {
    await closeAllChromeWindows();
  }
}

/* ==========================================================================
   Startup, Window, Tab, and Navigation Listeners
   ========================================================================== */
chrome.runtime.onStartup.addListener(async () => {
  if (await tryRestorePersistedUnlock()) return;
  ensureBorderlessLockWindow(DEFAULT_AFTER_LOGIN_URL, false, { freshStartup: true });
});

chrome.runtime.onInstalled.addListener(async () => {
  if (await tryRestorePersistedUnlock()) return;
  ensureBorderlessLockWindow(DEFAULT_AFTER_LOGIN_URL, false, { freshStartup: true });
});

// Cold-boot fast trigger: hydrate session + settings in parallel on SW startup
(async function coldBootCheck() {
  if (openingLockPromise) return;
  const [state, openWins, settings] = await Promise.all([
    getSessionState(),
    chrome.windows.getAll().catch(() => []),
    getSettings(),
  ]);
  if (openingLockPromise) return;

  if (state.unlocked) {
    // Resume countdown ticker if SW woke up mid-countdown
    if (state.idleWarningActive && state.idleLockAt > Date.now()) {
      setActionBadge(Math.ceil((state.idleLockAt - Date.now()) / 1000));
      startCountdownTicker(state.idleLockAt);
    } else if (settings.idleLockMinutes > 0 && state.idleLockAt === 0 && openWins.length > 0) {
      await scheduleIdleTimer("sw_wake");
    }
    return;
  }

  if (openWins.length === 0) return;

  // Respect user's Lock-on-Close OFF setting if a valid persisted unlock exists
  if (await tryRestorePersistedUnlock()) return;
  if (openingLockPromise) return;

  if (typeof state.lockWindowId === "number") {
    const existing = openWins.find((w) => w.id === state.lockWindowId);
    if (existing) {
      await syncNativeGuard(true, { reason: state.lockReason });
      if (isSoftLock(state) && (state.lockMinimized || existing.state === "minimized")) {
        return;
      }
      if (existing.state !== "fullscreen") {
        await forceWindowFullscreen(existing.id, existing.state);
      }
      return;
    }
  }
  await ensureBorderlessLockWindow(DEFAULT_AFTER_LOGIN_URL, false);
})();

chrome.windows.onBoundsChanged.addListener(async (win) => {
  if (!win || typeof win.id !== "number") return;
  const state = await getSessionState();
  if (state.unlocked) return;

  if (win.id === state.lockWindowId) {
    await checkFullscreenIntegrity(win.id, typeof win.state === "string" ? win.state : null);
    return;
  }

  // Prevent peeking at or bypassing via a window kept alive by beforeunload Cancel while locked
  if (!openingLockPromise && win.state !== "minimized") {
    try {
      const fullWin = await chrome.windows.get(win.id, { populate: true });
      if (!isExtOnlyWindow(fullWin)) {
        if (typeof state.lockWindowId !== "number") {
          await ensureBorderlessLockWindow(DEFAULT_AFTER_LOGIN_URL, false, {
            lockReason: state.lockReason,
          });
          return;
        }
        await chrome.windows.update(win.id, { state: "minimized" }).catch(() => {});
        if (state.lockMinimized) {
          await updateSessionState({ lockMinimized: false });
        }
        const ok = await forceWindowFullscreen(state.lockWindowId);
        if (!ok) {
          await ensureBorderlessLockWindow(DEFAULT_AFTER_LOGIN_URL, false, {
            lockReason: state.lockReason,
          });
        }
        // Keep watching in case a native beforeunload modal temporarily blocked minimizing
        startSurvivorGuard();
      }
    } catch {
      // Ignore
    }
  }
});

chrome.windows.onFocusChanged.addListener(async (windowId) => {
  if (windowId === chrome.windows.WINDOW_ID_NONE) return;
  if (openingLockPromise) return;
  const state = await getSessionState();
  if (state.unlocked) {
    // Normal focus activity resets timer when not in countdown (so openPopup doesn't self-cancel)
    await noteChromeActivity(false);
    return;
  }

  // If lock window is missing (e.g. closed before user clicked Cancel on a beforeunload dialog),
  // immediately slam the fullscreen lock gate back down on any focused non-extension window!
  if (typeof state.lockWindowId !== "number") {
    try {
      const win = await chrome.windows.get(windowId, { populate: true });
      if (!isExtOnlyWindow(win)) {
        await ensureBorderlessLockWindow(DEFAULT_AFTER_LOGIN_URL, false, {
          lockReason: state.lockReason,
        });
      }
    } catch {
      // Ignore
    }
    return;
  }

  if (windowId === state.lockWindowId) {
    if (state.lockMinimized && Date.now() >= minimizingGuardUntil) {
      await updateSessionState({ lockMinimized: false });
      await forceWindowFullscreen(state.lockWindowId);
    }
    return;
  }

  try {
    const win = await chrome.windows.get(windowId, { populate: true });
    if (!isExtOnlyWindow(win)) {
      const isPreserved = Boolean(
        state.preservedWindowStates &&
          Object.prototype.hasOwnProperty.call(state.preservedWindowStates, String(windowId))
      );
      if (isPreserved) {
        // Re-minimize preserved window (never close/refresh the user's open pages!)
        await chrome.windows.update(windowId, { state: "minimized" }).catch(() => {});
      } else {
        await chrome.windows.remove(windowId).catch(() => {});
      }
      if (state.lockMinimized) {
        await updateSessionState({ lockMinimized: false });
      }
      const ok = await forceWindowFullscreen(state.lockWindowId);
      if (!ok) {
        await ensureBorderlessLockWindow(DEFAULT_AFTER_LOGIN_URL, false, {
          lockReason: state.lockReason,
        });
      }
      // Keep watching in case a native beforeunload modal temporarily blocked minimizing
      startSurvivorGuard();
    }
  } catch {
    // Ignore
  }
});

chrome.windows.onRemoved.addListener(async (windowId) => {
  const state = await getSessionState();
  if (state.unlocked) {
    try {
      const remaining = await chrome.windows.getAll();
      if (remaining.length === 0) {
        await clearIdleTimersAndBadge(true);
        const settings = await getSettings();
        if (settings.lockOnClose) {
          await clearPersistedUnlock();
          await updateSessionState(createLockedState());
        }
      }
    } catch {
      // Ignore
    }
    return;
  }

  if (state.lockWindowId === windowId) {
    // On manual / timer lock, closing the lock window from the taskbar must NOT terminate Chrome:
    // keep preserved user windows alive, flag the warning messagebox, and respawn the lock window.
    if (isSoftLock(state)) {
      await notifyLockScreenNaughty();
      await respawnLockWindowFullscreen(state);
      startSurvivorGuard();
    } else {
      await closeAllChromeWindows();
    }
    return;
  }

  // If a preserved main Chrome window was closed from the taskbar while locked,
  // move its snapshotted URLs into savedTabsBeforeLock so unlock automatically recovers them!
  const key = String(windowId);
  const hadState =
    state.preservedWindowStates &&
    Object.prototype.hasOwnProperty.call(state.preservedWindowStates, key);
  const hadTabs =
    state.preservedWindowTabs &&
    Object.prototype.hasOwnProperty.call(state.preservedWindowTabs, key);

  if (hadState || hadTabs) {
    const nextStates = { ...(state.preservedWindowStates || {}) };
    const nextTabs = { ...(state.preservedWindowTabs || {}) };
    const lostUrls = Array.isArray(nextTabs[key]) ? nextTabs[key] : [];
    delete nextStates[key];
    delete nextTabs[key];

    const recovered = [...(state.savedTabsBeforeLock || [])];
    for (const u of lostUrls) {
      if (isHttpUrl(u) && !recovered.includes(u)) {
        recovered.push(u);
      }
    }

    const nextFocused = state.lastFocusedNormalWinId === windowId ? null : state.lastFocusedNormalWinId;
    pendingStartupExit = false;
    await updateSessionState({
      preservedWindowStates: nextStates,
      preservedWindowTabs: nextTabs,
      savedTabsBeforeLock: recovered,
      lastFocusedNormalWinId: nextFocused,
      lockMinimized: false,
      pendingNaughtyWarning: true,
    });

    // User clicked "Leave" on the unsaved-changes messagebox (or closed main window from taskbar):
    // redirect straight back to Lumen Gate fullscreen with the warning messagebox!
    await notifyLockScreenNaughty();
    const lockOk =
      typeof state.lockWindowId === "number" &&
      (await forceWindowFullscreen(state.lockWindowId));
    if (!lockOk && !openingLockPromise) {
      await ensureBorderlessLockWindow(DEFAULT_AFTER_LOGIN_URL, false, {
        lockReason: state.lockReason,
      });
    }
    startSurvivorGuard();
  }
});

chrome.windows.onCreated.addListener(async (win) => {
  if (!win || typeof win.id !== "number") return;
  if (openingLockPromise) return;
  const state = await getSessionState();
  if (state.unlocked) {
    await noteChromeActivity(true);
    return;
  }
  if (typeof state.lockWindowId === "number") {
    if (win.id !== state.lockWindowId) {
      try {
        await chrome.windows.remove(win.id);
        if (state.lockMinimized) {
          await updateSessionState({ lockMinimized: false });
        }
        await forceWindowFullscreen(state.lockWindowId);
      } catch {
        // Ignore
      }
    }
    return;
  }
  if (win.type === "normal") {
    if (await tryRestorePersistedUnlock()) return;
    await ensureBorderlessLockWindow(DEFAULT_AFTER_LOGIN_URL, false);
  }
});

chrome.webNavigation.onBeforeNavigate.addListener(async (details) => {
  if (details.frameId !== 0) return;
  if (isAllowedWhileLocked(details.url)) return;
  if (openingLockPromise) {
    if (isHttpUrl(details.url) && cachedState && !cachedState.pendingNextUrl) {
      updateSessionState({ pendingNextUrl: details.url });
    }
    return;
  }
  const state = await getSessionState();
  if (state.unlocked) {
    await noteChromeActivity(true);
    return;
  }
  await ensureBorderlessLockWindow(details.url, false);
});

chrome.tabs.onCreated.addListener(async (tab) => {
  const url = tab.pendingUrl || tab.url || "";
  if (openingLockPromise) {
    if (!isAllowedWhileLocked(url) && isHttpUrl(url) && cachedState && !cachedState.pendingNextUrl) {
      updateSessionState({ pendingNextUrl: url });
    }
    return;
  }
  const state = await getSessionState();
  if (state.unlocked) {
    await noteChromeActivity(true);
    return;
  }
  if (isAllowedWhileLocked(url)) return;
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
  if (!changeInfo.url && changeInfo.status !== "loading") return;
  const url = changeInfo.url || tab.pendingUrl || tab.url || "";
  if (openingLockPromise) {
    if (!isAllowedWhileLocked(url) && isHttpUrl(url) && cachedState && !cachedState.pendingNextUrl) {
      updateSessionState({ pendingNextUrl: url });
    }
    return;
  }
  const state = await getSessionState();
  if (state.unlocked) {
    if (changeInfo.url) await noteChromeActivity(true);
    return;
  }
  if (isAllowedWhileLocked(url)) return;
  await ensureBorderlessLockWindow(url, false);
});

if (chrome.tabs.onActivated) {
  chrome.tabs.onActivated.addListener(async (activeInfo) => {
    const state = await getSessionState();
    if (state.unlocked) {
      await noteChromeActivity(true);
      return;
    }
    if (!openingLockPromise && activeInfo && activeInfo.windowId !== state.lockWindowId) {
      await enforceLockIfSurvivorsExist();
    }
  });
}

/* ==========================================================================
   Runtime Message Handler
   ========================================================================== */
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!sender || sender.id !== chrome.runtime.id) return false;
  if (!message || !message.type) return false;

  if (message.type === "ENSURE_LOCK_FULLSCREEN") {
    (async () => {
      const state = await getSessionState();
      if (!state.unlocked) {
        if (Date.now() < minimizingGuardUntil && isSoftLock(state)) {
          sendResponse({ ok: true });
          return;
        }
        const winId = state.lockWindowId ?? sender.tab?.windowId;
        if (typeof winId === "number") {
          const patch = {};
          if (state.lockWindowId === null) patch.lockWindowId = winId;
          if (state.lockMinimized) patch.lockMinimized = false;
          if (Object.keys(patch).length > 0) {
            await updateSessionState(patch);
          }
          if (!(state.confirmedFullscreen && !state.lockMinimized && state.lockWindowId === winId)) {
            await forceWindowFullscreen(winId);
          }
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

  if (message.type === "NAUGHTY_CLOSE_ATTEMPT") {
    (async () => {
      const state = await getSessionState();
      if (!state.unlocked) {
        pendingStartupExit = false;
        await notifyLockScreenNaughty();
        // Ensure a live lock window exists immediately while the beforeunload dialog holds Chrome open,
        // so clicking EITHER "Leave" OR "Cancel" redirects straight back to Lumen Gate fullscreen!
        const wins = await chrome.windows.getAll().catch(() => []);
        const lockAlive =
          typeof state.lockWindowId === "number" &&
          wins.some((w) => w.id === state.lockWindowId);
        if (!lockAlive && !openingLockPromise) {
          await ensureBorderlessLockWindow(DEFAULT_AFTER_LOGIN_URL, false, {
            lockReason: state.lockReason,
          });
        } else if (lockAlive && state.lockMinimized) {
          await updateSessionState({ lockMinimized: false });
        }
        startSurvivorGuard();
      }
      sendResponse({ ok: true });
    })();
    return true;
  }

  if (message.type === "CLEAR_NAUGHTY_WARNING") {
    (async () => {
      await updateSessionState({ pendingNaughtyWarning: false });
      sendResponse({ ok: true });
    })();
    return true;
  }

  if (message.type === "CLOSE_CHROME") {
    (async () => {
      await handleLockDismissRequest();
      sendResponse({ ok: true });
    })();
    return true;
  }

  if (message.type === "SETTINGS_UPDATED") {
    (async () => {
      const state = await getSessionState();
      if (!state.unlocked) {
        sendResponse({ ok: false });
        return;
      }
      const settings = normalizeSettings(message.settings || (await getSettings(true)));
      cachedSettings = settings;
      if (settings.lockOnClose) {
        await clearPersistedUnlock();
      } else if (state.currentUser) {
        await persistUnlockIfAllowed(state.currentUser);
      }
      if (settings.idleLockMinutes > 0) {
        await scheduleIdleTimer("settings_updated");
      } else {
        await clearIdleTimersAndBadge(true);
      }
      sendResponse({ ok: true, settings });
    })();
    return true;
  }

  if (message.type === "RESET_IDLE_TIMER") {
    (async () => {
      const state = await getSessionState();
      if (state.unlocked) {
        await scheduleIdleTimer("user_stay_unlocked");
      }
      sendResponse({ ok: true });
    })();
    return true;
  }

  if (message.type === "GET_IDLE_STATUS") {
    (async () => {
      const [state, settings] = await Promise.all([getSessionState(), getSettings()]);
      const remainingSec =
        state.unlocked && state.idleLockAt > Date.now()
          ? Math.max(0, Math.ceil((state.idleLockAt - Date.now()) / 1000))
          : 0;
      sendResponse({
        ok: true,
        idleLockMinutes: settings.idleLockMinutes,
        lockOnClose: settings.lockOnClose,
        idleWarningActive: Boolean(state.unlocked && state.idleWarningActive && remainingSec > 0),
        idleLockAt: state.idleLockAt || 0,
        idleWarningTotalSec: state.idleWarningTotalSec || getWarningLeadSec(settings.idleLockMinutes || 1),
        remainingSec,
      });
    })();
    return true;
  }

  if (message.type === "UNLOCK_SESSION") {
    (async () => {
      pendingStartupExit = false;
      stopSurvivorGuard();
      const prev = await getSessionState();
      const lockWinId = prev.lockWindowId ?? sender.tab?.windowId ?? null;
      const savedTabs = prev.savedTabsBeforeLock || [];
      const preservedStates = prev.preservedWindowStates || {};
      const preservedActiveTabs = prev.preservedWindowActiveTabs || {};
      const activatedGuardTabId = prev.activatedGuardTabId ?? null;
      const preferredWinId = prev.lastFocusedNormalWinId;

      await updateSessionState({
        unlocked: true,
        currentUser: message.user || null,
        lockWindowId: null,
        confirmedFullscreen: false,
        lockReason: "startup",
        lockMinimized: false,
        pendingNaughtyWarning: false,
        pendingNextUrl: DEFAULT_AFTER_LOGIN_URL,
        savedTabsBeforeLock: [],
        preservedWindowStates: {},
        preservedWindowTabs: {},
        preservedWindowActiveTabs: {},
        activatedGuardTabId: null,
        lastFocusedNormalWinId: null,
        idleWarningActive: false,
        idleLockAt: 0,
        idleWarningTotalSec: 0,
        lastActivityAt: Date.now(),
      });

      await Promise.all([
        syncNativeGuard(false, { allowExit: true }),
        disarmBeforeUnloadGuards(preservedActiveTabs, activatedGuardTabId),
        persistUnlockIfAllowed(message.user || null),
        scheduleIdleTimer("unlock"),
      ]);

      const nextUrl = isHttpUrl(message.nextUrl)
        ? message.nextUrl
        : prev.pendingNextUrl || DEFAULT_AFTER_LOGIN_URL;

      const hasRedirectSite = isHttpUrl(nextUrl);
      const normalWins = await chrome.windows.getAll({ populate: true, windowTypes: ["normal"] });
      const candidateWins = normalWins.filter((w) => w.id !== lockWinId);

      // Identify preserved normal windows that already contain user webpages / tabs
      const preservedWins = candidateWins.filter((w) => {
        const tabs = w.tabs || [];
        const hasNonExtTab = tabs.some(
          (t) => !isExtensionManagementUrl(t.pendingUrl || t.url || "")
        );
        return hasNonExtTab;
      });

      const urlsToOpen = [...savedTabs];
      if (hasRedirectSite && !urlsToOpen.includes(nextUrl)) {
        urlsToOpen.push(nextUrl);
      }

      if (preservedWins.length > 0) {
        // Restore existing windows IN PLACE — ZERO page reloads / refreshes!
        const primaryWin =
          preservedWins.find((w) => w.id === preferredWinId) || preservedWins[0];

        await Promise.all(
          preservedWins.map((w) => {
            const restoreState = preservedStates[String(w.id)] || "maximized";
            return chrome.windows
              .update(w.id, { state: restoreState, focused: w.id === primaryWin.id })
              .catch(() => {});
          })
        );

        // Only open extra tabs if there is a pending external redirect URL
        if (urlsToOpen.length > 0) {
          await Promise.all(
            urlsToOpen.map((u, i) =>
              chrome.tabs
                .create({
                  windowId: primaryWin.id,
                  url: u,
                  active: i === urlsToOpen.length - 1,
                })
                .catch(() => {})
            )
          );
        }
      } else if (candidateWins.length > 0) {
        // Only chrome://extensions window existed -> restore it and open New Tab (or redirect URL)
        const reusableWin = candidateWins[0];
        try {
          await chrome.windows.update(reusableWin.id, { state: "maximized", focused: true });
          if (urlsToOpen.length > 0) {
            await Promise.all(
              urlsToOpen.map((u, i) =>
                chrome.tabs.create({
                  windowId: reusableWin.id,
                  url: u,
                  active: i === urlsToOpen.length - 1,
                })
              )
            );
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
      const senderTabId = typeof sender.tab?.id === "number" ? sender.tab.id : null;
      await clearIdleTimersAndBadge(false);
      await clearPersistedUnlock();
      await updateSessionState(createLockedState(DEFAULT_AFTER_LOGIN_URL, [], "manual"));
      await ensureBorderlessLockWindow(DEFAULT_AFTER_LOGIN_URL, true, {
        lockReason: "manual",
        keepActivatedTabId: senderTabId,
      });
      sendResponse({ ok: true });
    })();
    return true;
  }

  return false;
});
