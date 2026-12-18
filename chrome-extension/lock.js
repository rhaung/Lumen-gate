(() => {
  const SVG_W = 960;
  const SVG_H = 620;
  const ROWS = 72;

  /* ========================================================================
     Internationalization (English / Traditional Chinese / Japanese)
     ======================================================================== */
  const I18N = {
    en: {
      pageTitle: "Lumen — Chrome Gate",
      themeLight: "Light",
      themeDark: "Dark",
      loginTitle: "Unlock Chrome",
      loginSubtitle: "Sign in with your saved Gmail or username and password to continue.",
      signupTitle: "Save account",
      signupSubtitle: "Save your username, Gmail, and password to protect Chrome.",
      fullNameLabel: "Username",
      loginIdentifierLabel: "Gmail or username",
      emailLabel: "Gmail address",
      passwordLabel: "Password",
      createPasswordPlaceholder: "Create password (min 6 chars)",
      confirmPasswordLabel: "Confirm password",
      show: "Show",
      hide: "Hide",
      locksOnRestart: "Re-locks automatically on Chrome restart",
      forgotPassword: "Forgot password?",
      signInBtn: "Sign In & Unlock",
      signInBtnShort: "Sign In",
      signingInBtn: "Unlocking...",
      signUpBtn: "Add Account",
      createAccountBtn: "Save & Unlock Chrome",
      creatingAccountBtn: "Saving...",
      mobileNewHere: "First time here?",
      mobileCreateLink: "Save a Gmail account",
      mobileHaveAccount: "Already saved an account?",
      mobileSignInLink: "Sign in",
      panelNewTitle: "Need to register?",
      panelNewDesc: "Save your Gmail and password locally (PBKDF2 hashed) so Chrome requires your login every time it opens.",
      panelLockedTitle: "Chrome Protected",
      panelLockedDesc: "This browser is locked by Lumen Gate. Sign in with your saved Gmail and password to continue.",
      panelUnlockedTitle: "Session Active",
      panelUnlockedDesc: "Chrome is unlocked. Manage your saved accounts, add a new user, or lock the browser anytime.",
      panelBackTitle: "Already saved?",
      panelBackDesc: "Sign in with your saved Gmail and password to unlock Chrome.",
      panelFirstTitle: "Welcome to Lumen",
      panelFirstDesc: "First-time setup: create your username, Gmail, and password to protect Google Chrome.",
      panelAddUserTitle: "Add Another User",
      panelAddUserDesc: "Save an additional username, Gmail, and password that can unlock Chrome.",
      sessionBadge: "Chrome Unlocked",
      sessionWelcome: (name) => `Welcome, ${name}`,
      sessionMeta: "Chrome is unlocked for this browser session and will re-lock when closed.",
      continueGoogleBtn: "Open New Tab",
      addUserBtn: "Add New User",
      backToSessionBtn: "Back to Session",
      saveNewUserBtn: "Save New User",
      signOutBtn: "Lock Chrome Now",
      deleteAccountBtn: "Delete Saved Account",
      confirmDeleteBtn: "Click Again to Delete",
      toastAccountDeleted: "Saved account deleted — Chrome locked",
      toastDeleteFailed: "Could not delete account.",
      forgotStep1Title: "Authenticator code",
      forgotStep1Desc: "Open Google Authenticator on your phone and enter the current 6-digit code.",
      forgotStep1Btn: "Verify Code",
      forgotStep2Title: "Set new password",
      forgotStep2Desc: (who) => `Verified! Enter a new password for ${who || "your account"}.`,
      forgotStep2Btn: "Reset Password",
      forgotNewPassPh: "New password (min 6 chars)",
      forgotConfirmPassPh: "Confirm new password",
      forgotCodePlaceholder: "6-digit code",
      toastPasswordResetOk: "Password updated! Sign in with your new password.",
      forgotNotConfiguredTitle: "Authenticator not set up",
      forgotNotConfiguredDesc: "For security, Forgot Password requires Google Authenticator. Sign in and open Manage Account → Authenticator Setup to scan the QR code once.",
      totpSetupBtn: "Authenticator Setup",
      totpSetupActiveBtn: "Authenticator Active ✓",
      totpModalTitle: "Google Authenticator Setup",
      totpModalDesc: "Scan this offline QR code with Google Authenticator on your phone, then enter the 6-digit code below to activate.",
      totpActiveBadge: "Active",
      copyKeyBtn: "Copy key",
      totpVerifyPh: "Enter 6-digit code from app",
      totpActivateBtn: "Verify & Activate",
      toastTotpActivated: "Google Authenticator activated!",
      toastTotpNotConfigured: "Set up Google Authenticator in Manage Account first.",
      toastTotpSetupMismatch: "Code did not match — check your phone's clock and try the latest 6-digit code.",
      toastKeyCopied: "Setup key copied to clipboard",
      toastSetupRequiresUnlock: "Unlock Chrome before changing Authenticator settings.",
      toastOtpInvalidFormat: "Please enter the 6-digit numeric code.",
      toastOtpExpired: "Verification expired — please enter a fresh 6-digit code.",
      toastOtpWrong: (left) => `Wrong code — ${left} attempt${left === 1 ? "" : "s"} left.`,
      toastOtpRequired: "Authenticator verification code is required to reset.",
      cancelBtn: "Cancel",
      toastForgotReset: "Account logged out — please save a new account",
      strength: ["Weak", "Fair", "Good", "Strong"],
      toastFirstSetup: "First-time setup: save your Gmail & password to lock Chrome",
      toastMissingLogin: "Please enter your Gmail or username and password.",
      toastSignedIn: (name) => `Unlocked as ${name}`,
      toastSignInFailed: "Invalid Gmail, username, or password.",
      toastSignInFailedAttempts: (left) => `Invalid credentials — ${left} attempt${left === 1 ? "" : "s"} left.`,
      toastTooManyAttempts: (sec) => `Too many failed attempts — locked for ${sec}s. Closing Chrome...`,
      toastLockedOut: (sec) => `Too many attempts — wait ${sec}s before trying again.`,
      lockedBtnLabel: (sec) => `Locked (${sec}s)`,
      toastInvalidSignup: "Please enter your name and a valid Gmail address.",
      toastAccountExists: "This Gmail is already saved — sign in instead.",
      toastShortPass: "Password must be at least 6 characters.",
      toastMismatchPass: "Passwords do not match.",
      toastCreated: "Gmail saved — unlocking Chrome...",
      toastUserAdded: (name) => `New user "${name}" added!`,
      toastCreateFailed: "Could not save account.",
      toastRegisterLocked: "Registration is disabled while Chrome is locked.",
      toastSignedOut: "Chrome has been locked",
    },
    "zh-TW": {
      pageTitle: "Lumen — Chrome 登入鎖",
      themeLight: "淺色",
      themeDark: "深色",
      loginTitle: "解鎖 Chrome",
      loginSubtitle: "請輸入已儲存的 Gmail 或使用者名稱與密碼以解鎖瀏覽器。",
      signupTitle: "儲存帳號",
      signupSubtitle: "先儲存你的使用者名稱、Gmail 與密碼，之後每次開啟 Chrome 都需要登入。",
      fullNameLabel: "使用者名稱",
      loginIdentifierLabel: "Gmail 或使用者名稱",
      emailLabel: "Gmail 地址",
      passwordLabel: "密碼",
      createPasswordPlaceholder: "建立密碼（至少 6 個字元）",
      confirmPasswordLabel: "確認密碼",
      show: "顯示",
      hide: "隱藏",
      locksOnRestart: "關閉 Chrome 後會自動重新鎖定",
      forgotPassword: "忘記密碼？",
      signInBtn: "登入並解鎖",
      signInBtnShort: "立即登入",
      signingInBtn: "解鎖中...",
      signUpBtn: "新增帳號",
      createAccountBtn: "儲存並解鎖 Chrome",
      creatingAccountBtn: "儲存中...",
      mobileNewHere: "第一次使用？",
      mobileCreateLink: "先儲存 Gmail 帳號",
      mobileHaveAccount: "已經儲存帳號了？",
      mobileSignInLink: "前往登入",
      panelNewTitle: "還沒設定帳號？",
      panelNewDesc: "將你的 Gmail 與密碼以 PBKDF2 雜湊儲存於本機，讓每次開啟 Chrome 都需要登入驗證。",
      panelLockedTitle: "Chrome 已受保護",
      panelLockedDesc: "此瀏覽器已由 Lumen Gate 鎖定，請使用已儲存的 Gmail 與密碼登入。",
      panelUnlockedTitle: "工作階段已啟用",
      panelUnlockedDesc: "Chrome 目前已解鎖。你可以管理已儲存帳號、新增使用者，或隨時重新鎖定瀏覽器。",
      panelBackTitle: "已設定好帳號？",
      panelBackDesc: "輸入已儲存的 Gmail 與密碼即可解鎖 Chrome。",
      panelFirstTitle: "歡迎使用 Lumen",
      panelFirstDesc: "首次使用設定：請建立你的使用者名稱、Gmail 與密碼來保護 Google Chrome。",
      panelAddUserTitle: "新增其他使用者",
      panelAddUserDesc: "再儲存一組可用來解鎖 Google Chrome 的使用者名稱、Gmail 與密碼。",
      sessionBadge: "Chrome 已解鎖",
      sessionWelcome: (name) => `歡迎回來，${name}`,
      sessionMeta: "本次瀏覽工作階段已解鎖，關閉 Chrome 後將自動重新鎖定。",
      continueGoogleBtn: "開啟新分頁",
      addUserBtn: "新增使用者",
      backToSessionBtn: "返回帳號管理",
      saveNewUserBtn: "儲存新使用者",
      signOutBtn: "立即鎖定 Chrome",
      deleteAccountBtn: "刪除已儲存帳號",
      confirmDeleteBtn: "再次點擊以確認刪除",
      toastAccountDeleted: "已刪除帳號並鎖定 Chrome",
      toastDeleteFailed: "無法刪除帳號。",
      forgotStep1Title: "驗證器 6 位數驗證碼",
      forgotStep1Desc: "請開啟手機上的 Google Authenticator，並輸入目前的 6 位數驗證碼。",
      forgotStep1Btn: "驗證",
      forgotStep2Title: "重設新密碼",
      forgotStep2Desc: (who) => `驗證成功！請為 ${who || "你的帳號"} 設定新密碼。`,
      forgotStep2Btn: "重設密碼",
      forgotNewPassPh: "輸入新密碼（至少 6 個字元）",
      forgotConfirmPassPh: "再次確認新密碼",
      forgotCodePlaceholder: "6 位數驗證碼",
      toastPasswordResetOk: "密碼已更新！請使用新密碼登入。",
      forgotNotConfiguredTitle: "尚未設定 Google 驗證器",
      forgotNotConfiguredDesc: "為了安全起見，忘記密碼需要先綁定 Google Authenticator。請登入後至「管理帳號 → 驗證器設定」掃描 QR Code 一次即可。",
      totpSetupBtn: "驗證器設定",
      totpSetupActiveBtn: "驗證器已啟用 ✓",
      totpModalTitle: "Google Authenticator 設定",
      totpModalDesc: "用手機上的 Google Authenticator 掃描此離線 QR Code，接著輸入顯示的 6 位數驗證碼即可啟用。",
      totpActiveBadge: "已啟用",
      copyKeyBtn: "複製金鑰",
      totpVerifyPh: "輸入 App 顯示的 6 位數驗證碼",
      totpActivateBtn: "驗證並啟用",
      toastTotpActivated: "已成功啟用 Google Authenticator！",
      toastTotpNotConfigured: "請先於管理帳號中設定 Google 驗證器。",
      toastTotpSetupMismatch: "驗證碼不符，請確認手機時間正確並輸入最新 6 位數驗證碼。",
      toastKeyCopied: "已複製設定金鑰",
      toastSetupRequiresUnlock: "請先解鎖 Chrome 再修改驗證器設定。",
      toastOtpInvalidFormat: "請輸入 6 位數數字驗證碼。",
      toastOtpExpired: "驗證已逾時，請重新輸入最新的 6 位數驗證碼。",
      toastOtpWrong: (left) => `驗證碼錯誤，還剩 ${left} 次機會。`,
      toastOtpRequired: "重設帳號前必須完成 Google 驗證器驗證。",
      cancelBtn: "取消",
      toastForgotReset: "已登出帳號，請重新建立新帳號",
      strength: ["弱", "普通", "良好", "強"],
      toastFirstSetup: "首次使用：請先儲存你的 Gmail 與密碼",
      toastMissingLogin: "請輸入 Gmail 或使用者名稱與密碼。",
      toastSignedIn: (name) => `已解鎖（${name}）`,
      toastSignInFailed: "Gmail、使用者名稱或密碼錯誤。",
      toastSignInFailedAttempts: (left) => `帳號或密碼錯誤，還剩 ${left} 次機會。`,
      toastTooManyAttempts: (sec) => `錯誤次數過多，已鎖定 ${sec} 秒並關閉 Chrome...`,
      toastLockedOut: (sec) => `錯誤次數過多，請等待 ${sec} 秒後再試。`,
      lockedBtnLabel: (sec) => `已鎖定（${sec} 秒）`,
      toastInvalidSignup: "請輸入姓名與有效的 Gmail 地址。",
      toastAccountExists: "此 Gmail 已儲存，請直接登入。",
      toastShortPass: "密碼長度至少需要 6 個字元。",
      toastMismatchPass: "兩次輸入的密碼不一致。",
      toastCreated: "已儲存 Gmail 並解鎖 Chrome...",
      toastUserAdded: (name) => `已新增使用者「${name}」！`,
      toastCreateFailed: "無法儲存帳號。",
      toastRegisterLocked: "鎖定狀態下已停用註冊功能。",
      toastSignedOut: "已鎖定 Chrome",
    },
    ja: {
      pageTitle: "Lumen — Chrome ゲート",
      themeLight: "ライト",
      themeDark: "ダーク",
      loginTitle: "Chrome のロック解除",
      loginSubtitle: "保存済みの Gmail またはユーザー名とパスワードでログインして続行します。",
      signupTitle: "アカウント保存",
      signupSubtitle: "Chrome を保護するためにユーザー名・Gmail・パスワードを保存します。",
      fullNameLabel: "ユーザー名",
      loginIdentifierLabel: "Gmail またはユーザー名",
      emailLabel: "Gmail アドレス",
      passwordLabel: "パスワード",
      createPasswordPlaceholder: "パスワード作成（6文字以上）",
      confirmPasswordLabel: "パスワード確認",
      show: "表示",
      hide: "非表示",
      locksOnRestart: "Chrome 再起動時に自動で再ロック",
      forgotPassword: "パスワードをお忘れですか？",
      signInBtn: "ログインして解除",
      signInBtnShort: "ログイン",
      signingInBtn: "解除中...",
      signUpBtn: "アカウント追加",
      createAccountBtn: "保存してロック解除",
      creatingAccountBtn: "保存中...",
      mobileNewHere: "初めての方はこちら",
      mobileCreateLink: "Gmail アカウントを保存",
      mobileHaveAccount: "すでに保存済みですか？",
      mobileSignInLink: "ログイン",
      panelNewTitle: "未登録ですか？",
      panelNewDesc: "Gmail とパスワードをローカルに PBKDF2 ハッシュ保存し、Chrome 起動ごとにログインを要求します。",
      panelLockedTitle: "Chrome 保護中",
      panelLockedDesc: "このブラウザは Lumen Gate でロックされています。保存済みの Gmail とパスワードでログインしてください。",
      panelUnlockedTitle: "セッション有効",
      panelUnlockedDesc: "Chrome のロックは解除されています。アカウント管理、ユーザー追加、または再ロックを行えます。",
      panelBackTitle: "保存済みの方",
      panelBackDesc: "保存済みの Gmail とパスワードで Chrome のロックを解除します。",
      panelFirstTitle: "Lumen へようこそ",
      panelFirstDesc: "初回設定：Chrome を保護するためのユーザー名・Gmail・パスワードを作成してください。",
      panelAddUserTitle: "ユーザーを追加",
      panelAddUserDesc: "Chrome のロックを解除できる新しいユーザー名・Gmail・パスワードを保存します。",
      sessionBadge: "Chrome ロック解除済み",
      sessionWelcome: (name) => `ようこそ、${name} さん`,
      sessionMeta: "このセッション中はロック解除されています。Chrome を閉じると再ロックされます。",
      continueGoogleBtn: "新しいタブを開く",
      addUserBtn: "新しいユーザーを追加",
      backToSessionBtn: "セッションへ戻る",
      saveNewUserBtn: "新しいユーザーを保存",
      signOutBtn: "今すぐ Chrome をロック",
      deleteAccountBtn: "保存済みアカウントを削除",
      confirmDeleteBtn: "もう一度押して削除",
      toastAccountDeleted: "アカウントを削除し Chrome をロックしました",
      toastDeleteFailed: "アカウントを削除できませんでした。",
      forgotStep1Title: "認証アプリコード",
      forgotStep1Desc: "スマホの Google Authenticator を開き、現在の6桁コードを入力してください。",
      forgotStep1Btn: "認証する",
      forgotStep2Title: "新しいパスワードを設定",
      forgotStep2Desc: (who) => `認証完了！${who || "アカウント"} の新しいパスワードを入力してください。`,
      forgotStep2Btn: "パスワードを更新",
      forgotNewPassPh: "新しいパスワード（6文字以上）",
      forgotConfirmPassPh: "新しいパスワードを確認",
      forgotCodePlaceholder: "6桁の認証コード",
      toastPasswordResetOk: "パスワードを更新しました。新しいパスワードでログインしてください。",
      forgotNotConfiguredTitle: "認証アプリが未設定です",
      forgotNotConfiguredDesc: "セキュリティのため、パスワードリセットには Google Authenticator が必要です。ログイン後「アカウント管理 → 認証アプリ設定」で QR コードを読み取ってください。",
      totpSetupBtn: "認証アプリ設定",
      totpSetupActiveBtn: "認証アプリ有効 ✓",
      totpModalTitle: "Google Authenticator 設定",
      totpModalDesc: "スマホの Google Authenticator でこのオフライン QR コードを読み取り、表示された6桁コードを入力して有効化してください。",
      totpActiveBadge: "有効",
      copyKeyBtn: "キーをコピー",
      totpVerifyPh: "アプリの6桁コードを入力",
      totpActivateBtn: "認証して有効化",
      toastTotpActivated: "Google Authenticator を有効化しました！",
      toastTotpNotConfigured: "先にアカウント管理で Google 認証アプリを設定してください。",
      toastTotpSetupMismatch: "コードが一致しません。最新の6桁コードを確認してください。",
      toastKeyCopied: "セットアップキーをコピーしました",
      toastSetupRequiresUnlock: "設定を変更するには先に Chrome のロックを解除してください。",
      toastOtpInvalidFormat: "6桁の数字コードを入力してください。",
      toastOtpExpired: "認証の有効期限が切れました。最新の6桁コードを入力してください。",
      toastOtpWrong: (left) => `コードが違います（残り ${left} 回）。`,
      toastOtpRequired: "リセットには認証アプリのコードが必要です。",
      cancelBtn: "キャンセル",
      toastForgotReset: "ログアウトしました。新しいアカウントを保存してください",
      strength: ["弱い", "普通", "良好", "強力"],
      toastFirstSetup: "初回設定：Gmail とパスワードを保存してください",
      toastMissingLogin: "Gmail またはユーザー名とパスワードを入力してください。",
      toastSignedIn: (name) => `${name} として解除しました`,
      toastSignInFailed: "Gmail・ユーザー名またはパスワードが正しくありません。",
      toastSignInFailedAttempts: (left) => `認証情報が正しくありません（残り ${left} 回）。`,
      toastTooManyAttempts: (sec) => `失敗回数が上限に達しました。${sec}秒ロックして Chrome を閉じます...`,
      toastLockedOut: (sec) => `試行回数上限です。${sec}秒後にもう一度お試しください。`,
      lockedBtnLabel: (sec) => `ロック中（${sec}秒）`,
      toastInvalidSignup: "お名前と有効な Gmail アドレスを入力してください。",
      toastAccountExists: "この Gmail はすでに保存されています。",
      toastShortPass: "パスワードは6文字以上で入力してください。",
      toastMismatchPass: "パスワードが一致しません。",
      toastCreated: "Gmail を保存しロック解除しました...",
      toastUserAdded: (name) => `新しいユーザー「${name}」を追加しました`,
      toastCreateFailed: "アカウントを保存できませんでした。",
      toastRegisterLocked: "ロック中は新規登録できません。",
      toastSignedOut: "Chrome をロックしました",
    },
  };

  /* ========================================================================
     DOM References
     ======================================================================== */
  const authCard = document.getElementById("authCard");
  const wavePath = document.getElementById("wavePath");
  const brandDecor = document.getElementById("brandDecor");
  const loginSlot = document.getElementById("loginSlot");
  const signupSlot = document.getElementById("signupSlot");
  const brandOverlayRight = document.getElementById("brandOverlayRight");
  const brandOverlayLeft = document.getElementById("brandOverlayLeft");

  const langSwitcher = document.getElementById("langSwitcher");
  const langPillIndicator = document.getElementById("langPillIndicator");
  const themeSwitcher = document.getElementById("themeSwitcher");
  const themePillIndicator = document.getElementById("themePillIndicator");

  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const forgotPanelBtn = document.getElementById("forgotPanelBtn");
  const forgotCodeWrap = document.getElementById("forgotCodeWrap");
  const forgotCodeInput = document.getElementById("forgotCodeInput");
  const forgotResetWrap = document.getElementById("forgotResetWrap");
  const forgotAccountSelect = document.getElementById("forgotAccountSelect");
  const forgotNewPassInput = document.getElementById("forgotNewPassInput");
  const forgotConfirmPassInput = document.getElementById("forgotConfirmPassInput");
  const forgotConfirmRow = document.getElementById("forgotConfirmRow");
  const cancelForgotBtn = document.getElementById("cancelForgotBtn");
  const confirmForgotBtn = document.getElementById("confirmForgotBtn");
  const forgotMobileBtn = document.getElementById("forgotMobileBtn");
  const unlockedSetupActions = document.getElementById("unlockedSetupActions");
  const openTotpSetupBtn = document.getElementById("openTotpSetupBtn");
  const totpModal = document.getElementById("totpModal");
  const totpStatusBadge = document.getElementById("totpStatusBadge");
  const totpQrContainer = document.getElementById("totpQrContainer");
  const totpSecretText = document.getElementById("totpSecretText");
  const copyTotpSecretBtn = document.getElementById("copyTotpSecretBtn");
  const totpForm = document.getElementById("totpForm");
  const totpSetupCode = document.getElementById("totpSetupCode");
  const closeTotpBtn = document.getElementById("closeTotpBtn");

  const sessionView = document.getElementById("sessionView");
  const sessionAvatar = document.getElementById("sessionAvatar");
  const sessionName = document.getElementById("sessionName");
  const sessionEmail = document.getElementById("sessionEmail");
  const continueGoogleBtn = document.getElementById("continueGoogleBtn");
  const addAccountBtn = document.getElementById("addAccountBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const deleteAccountBtn = document.getElementById("deleteAccountBtn");
  const toastStack = document.getElementById("toastStack");
  const strengthMeter = document.getElementById("strengthMeter");
  const strengthFill = document.getElementById("strengthFill");
  const strengthLabel = document.getElementById("strengthLabel");

  const urlParams = new URLSearchParams(window.location.search);
  const rawNext = urlParams.get("next");
  const nextUrl = rawNext && /^https?:\/\//i.test(rawNext) ? rawNext : "";
  const isManageView = window.location.hash === "#manage";
  const isRegisterView = window.location.hash === "#register";

  let mode = "login";
  let isAnimating = false;
  let isCurrentlyUnlocked = false;
  let registrationDisabled = false;
  let isFirstTimeSetup = false;
  let forgotConfirmStep = 0; // 0: idle, -1: not configured, 1: enter 6-digit TOTP, 2: set new password
  let forgotResetAccounts = [];
  let totpConfigured = false;
  let pendingTotpSecret = "";
  let fullscreenWatchTimer = null;
  let currentLang = localStorage.getItem("lumen_lang") || "en";
  if (!I18N[currentLang]) currentLang = "en";
  let currentTheme = localStorage.getItem("lumen_theme") || "dark";
  if (currentTheme !== "light" && currentTheme !== "dark") currentTheme = "dark";
  let currentUser = null;

  const t = (key, ...args) => {
    const val = (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key];
    return typeof val === "function" ? val(...args) : val;
  };

  /* ========================================================================
     Liquid Glass Name Pill Switcher Controller
     ======================================================================== */
  function createNamePillController(barEl, indicatorEl) {
    let settleTimer = null;
    let rafTrack = null;

    function getMetrics(itemEl) {
      const barRect = barEl.getBoundingClientRect();
      const itemRect = itemEl.getBoundingClientRect();
      return { left: itemRect.left - barRect.left, width: itemRect.width };
    }

    function snapToActive(animate = false) {
      const active = barEl.querySelector(".pill-item.is-active");
      if (!active) return;
      const { left, width } = getMetrics(active);
      if (!animate) {
        const prevTransition = indicatorEl.style.transition;
        indicatorEl.style.transition = "none";
        indicatorEl.style.transform = `translateX(${(left - 5).toFixed(1)}px)`;
        indicatorEl.style.width = `${width.toFixed(1)}px`;
        void indicatorEl.offsetWidth;
        indicatorEl.style.transition = prevTransition;
      } else {
        indicatorEl.style.transform = `translateX(${(left - 5).toFixed(1)}px)`;
        indicatorEl.style.width = `${width.toFixed(1)}px`;
      }
    }

    function selectItem(nextItem) {
      const prevActive = barEl.querySelector(".pill-item.is-active");
      if (!nextItem || prevActive === nextItem) {
        snapToActive(true);
        return;
      }
      clearTimeout(settleTimer);
      cancelAnimationFrame(rafTrack);

      const oldM = prevActive ? getMetrics(prevActive) : getMetrics(nextItem);
      const preNewM = getMetrics(nextItem);

      barEl.querySelectorAll(".pill-item").forEach((btn) => {
        const isTarget = btn === nextItem;
        btn.classList.toggle("is-active", isTarget);
        btn.setAttribute("aria-checked", String(isTarget));
      });

      const spanLeft = Math.min(oldM.left, preNewM.left);
      const spanRight = Math.max(oldM.left + oldM.width, preNewM.left + preNewM.width);
      const stretchedWidth = Math.max(spanRight - spanLeft, oldM.width + 18);

      indicatorEl.classList.add("is-stretching");
      indicatorEl.style.transform = `translateX(${(spanLeft - 5).toFixed(1)}px)`;
      indicatorEl.style.width = `${stretchedWidth.toFixed(1)}px`;

      settleTimer = setTimeout(() => {
        indicatorEl.classList.remove("is-stretching");
        const startTrack = performance.now();
        function track(now) {
          snapToActive(true);
          if (now - startTrack < 440) {
            rafTrack = requestAnimationFrame(track);
          }
        }
        rafTrack = requestAnimationFrame(track);
      }, 135);
    }

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => snapToActive(false));
      ro.observe(barEl);
    }
    window.addEventListener("resize", () => snapToActive(false));

    return { selectItem, snapToActive };
  }

  const langPillCtrl = createNamePillController(langSwitcher, langPillIndicator);
  const themePillCtrl = createNamePillController(themeSwitcher, themePillIndicator);

  /* ========================================================================
     Theme & Language Switching
     ======================================================================== */
  function applyTheme(nextTheme, sourceEl, withTransition = true) {
    currentTheme = nextTheme;
    localStorage.setItem("lumen_theme", currentTheme);
    chrome.storage.local.set({ lumen_theme: currentTheme }).catch(() => {});

    const targetBtn = themeSwitcher.querySelector(`[data-theme-value="${currentTheme}"]`);
    if (withTransition && targetBtn) {
      themePillCtrl.selectItem(targetBtn);
    } else if (targetBtn) {
      themeSwitcher.querySelectorAll(".pill-item").forEach((b) => {
        const active = b === targetBtn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-checked", String(active));
      });
      themePillCtrl.snapToActive(false);
    }

    const commit = () => {
      document.documentElement.setAttribute("data-theme", currentTheme);
    };

    if (withTransition && typeof document.startViewTransition === "function" && sourceEl) {
      const rect = sourceEl.getBoundingClientRect();
      document.documentElement.style.setProperty("--wipe-x", `${(rect.left + rect.width / 2).toFixed(1)}px`);
      document.documentElement.style.setProperty("--wipe-y", `${(rect.top + rect.height / 2).toFixed(1)}px`);
      document.startViewTransition(commit);
    } else {
      commit();
    }
  }

  themeSwitcher.querySelectorAll(".pill-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.themeValue;
      if (next !== currentTheme) applyTheme(next, btn, true);
    });
  });

  function syncPasswordToggleLabels() {
    document.querySelectorAll(".toggle-password").forEach((btn) => {
      const target = document.getElementById(btn.dataset.target);
      const revealed = target && target.type === "text";
      btn.textContent = revealed ? t("hide") : t("show");
    });
  }

  function applyLanguage(lang, animate = true) {
    if (!I18N[lang]) return;
    currentLang = lang;
    localStorage.setItem("lumen_lang", currentLang);
    chrome.storage.local.set({ lumen_lang: currentLang }).catch(() => {});
    document.documentElement.lang = currentLang;
    document.title = t("pageTitle");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (el._labelTimer) {
        clearTimeout(el._labelTimer);
        el._labelTimer = null;
      }
      el.classList.remove("is-exiting", "is-entering");
      el.textContent = t(el.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    document.querySelectorAll("[data-i18n-masked]").forEach((el) => {
      splitMaskedHeading(el, t(el.dataset.i18nMasked));
    });

    syncRegisterLockCopy();

    syncPasswordToggleLabels();

    const signupPass = document.getElementById("signupPassword");
    if (signupPass && signupPass.value) updatePasswordStrength(signupPass.value);
    if (currentUser) splitMaskedHeading(sessionName, t("sessionWelcome", currentUser.name));

    const targetLangBtn = langSwitcher.querySelector(`[data-lang="${currentLang}"]`);
    if (animate && targetLangBtn) {
      langPillCtrl.selectItem(targetLangBtn);
    } else if (targetLangBtn) {
      langSwitcher.querySelectorAll(".pill-item").forEach((b) => {
        const active = b === targetLangBtn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-checked", String(active));
      });
      langPillCtrl.snapToActive(false);
    }

    requestAnimationFrame(() => themePillCtrl.snapToActive(true));

    if (animate) {
      playPanelTextReveal(mode);
      if (currentUser) {
        sessionView.classList.remove("is-text-visible");
        void sessionView.offsetWidth;
        requestAnimationFrame(() => sessionView.classList.add("is-text-visible"));
      }
    }
  }

  langSwitcher.querySelectorAll(".pill-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.dataset.lang;
      if (nextLang !== currentLang) applyLanguage(nextLang, true);
    });
  });

  /* ========================================================================
     Masked Headings, Stagger & Race-Free Button Labels
     ======================================================================== */
  function splitMaskedHeading(el, text) {
    const content = text !== undefined ? text : el.textContent;
    el.setAttribute("aria-label", content);
    el.textContent = "";
    const frag = document.createDocumentFragment();
    [...content].forEach((ch, idx) => {
      if (ch === " ") {
        frag.appendChild(document.createTextNode(" "));
        return;
      }
      const clip = document.createElement("span");
      clip.className = "mask-char-clip";
      clip.setAttribute("aria-hidden", "true");
      const span = document.createElement("span");
      span.className = "mask-char";
      span.style.setProperty("--ci", String(idx));
      span.textContent = ch;
      clip.appendChild(span);
      frag.appendChild(clip);
    });
    el.appendChild(frag);
  }

  function initMaskedAndStagger() {
    document.querySelectorAll(".js-masked-text").forEach((el) => splitMaskedHeading(el));
    [loginSlot, signupSlot, brandOverlayRight, brandOverlayLeft].forEach((container) => {
      container.querySelectorAll(".js-stagger-item").forEach((el, idx) => {
        el.style.setProperty("--si", String(idx));
      });
    });
  }

  function playPanelTextReveal(currentMode) {
    const activeContainers =
      currentMode === "login"
        ? [loginSlot, brandOverlayRight]
        : [signupSlot, brandOverlayLeft];
    const inactiveContainers =
      currentMode === "login"
        ? [signupSlot, brandOverlayLeft]
        : [loginSlot, brandOverlayRight];

    inactiveContainers.forEach((c) => c.classList.remove("is-text-visible"));
    activeContainers.forEach((c) => c.classList.remove("is-text-visible"));

    void authCard.offsetWidth;
    requestAnimationFrame(() => {
      activeContainers.forEach((c) => c.classList.add("is-text-visible"));
    });
  }

  function setButtonLabel(btn, nextText, immediate = false) {
    const textEl = btn.querySelector(".btn-label-text");
    if (!textEl) {
      btn.textContent = nextText;
      return;
    }
    if (textEl._labelTimer) {
      clearTimeout(textEl._labelTimer);
      textEl._labelTimer = null;
    }
    if (immediate || textEl.textContent === nextText) {
      textEl.textContent = nextText;
      textEl.classList.remove("is-exiting", "is-entering");
      return;
    }
    textEl.classList.add("is-exiting");
    textEl._labelTimer = setTimeout(() => {
      textEl._labelTimer = null;
      textEl.textContent = nextText;
      textEl.classList.remove("is-exiting");
      textEl.classList.add("is-entering");
      void textEl.offsetWidth;
      textEl.classList.remove("is-entering");
    }, 140);
  }

  /* ========================================================================
     Kinetic Textbox Typing & Mirror Animations
     ======================================================================== */
  function syncFieldValue(field, input) {
    field.classList.toggle("has-value", input.value.length > 0);
  }

  function initFieldAnimations() {
    document.querySelectorAll(".field").forEach((field) => {
      const input = field.querySelector("input");
      const mirror = field.querySelector(".field-text-mirror");
      if (!input) return;

      let energy = 0;
      let targetEnergy = 0;
      let flowPos = 50;
      let caretX = 18;
      let targetCaretX = 18;
      let rafId = null;
      let lastTs = 0;
      let decayTimer = null;
      let prevDisplay = "";
      let isComposing = false;

      syncFieldValue(field, input);

      function getDisplayChars() {
        const val = input.value || "";
        return input.type === "password" ? Array.from({ length: val.length }, () => "•") : [...val];
      }

      function syncMirrorVisibility() {
        if (!mirror) return;
        const hasSelection =
          document.activeElement === input &&
          typeof input.selectionStart === "number" &&
          typeof input.selectionEnd === "number" &&
          input.selectionStart !== input.selectionEnd;
        const shouldMirror = !isComposing && !hasSelection && input.value.length > 0;
        field.classList.toggle("has-mirror", shouldMirror);
      }

      function syncMirrorScroll() {
        if (mirror) mirror.scrollLeft = input.scrollLeft;
      }

      function renderTextMirror(animateAll = false) {
        if (!mirror) return;
        const chars = getDisplayChars();
        const prevChars = [...prevDisplay];
        const isPassDots = input.type === "password";

        let prefix = 0;
        while (prefix < prevChars.length && prefix < chars.length && prevChars[prefix] === chars[prefix]) {
          prefix++;
        }
        let suffix = 0;
        while (
          suffix < prevChars.length - prefix &&
          suffix < chars.length - prefix &&
          prevChars[prevChars.length - 1 - suffix] === chars[chars.length - 1 - suffix]
        ) {
          suffix++;
        }

        const insertStart = animateAll ? 0 : prefix;
        const insertEnd = animateAll ? chars.length : chars.length - suffix;
        const insertedCount = Math.max(0, insertEnd - insertStart);

        const frag = document.createDocumentFragment();
        chars.forEach((ch, idx) => {
          const span = document.createElement("span");
          const isNew = idx >= insertStart && idx < insertEnd;
          span.className = "typed-char" + (isPassDots ? " is-dot" : "") + (isNew ? " is-new" : "");
          if (isNew && insertedCount > 1) {
            span.style.setProperty("--cd", `${Math.min((idx - insertStart) * 16, 180)}ms`);
          }
          span.textContent = ch;
          frag.appendChild(span);
        });

        mirror.textContent = "";
        mirror.appendChild(frag);
        prevDisplay = chars.join("");
        syncMirrorVisibility();
        syncMirrorScroll();
      }

      field._refreshMirror = (animateAll = false) => renderTextMirror(animateAll);

      function estimateCaretPercent() {
        const len = input.value.length;
        const pos = typeof input.selectionStart === "number" ? input.selectionStart : len;
        return Math.min(84, 16 + pos * 2.6);
      }

      function tick(ts) {
        const dt = lastTs ? Math.min(0.033, (ts - lastTs) / 1000) : 0.016;
        lastTs = ts;
        const riseRate = targetEnergy > energy ? 9.5 : 4.2;
        energy += (targetEnergy - energy) * (1 - Math.exp(-riseRate * dt));
        caretX += (targetCaretX - caretX) * (1 - Math.exp(-10 * dt));
        flowPos = (flowPos + (24 + energy * 72) * dt) % 200;

        field.style.setProperty("--type-energy", energy.toFixed(4));
        field.style.setProperty("--caret-x", `${caretX.toFixed(1)}%`);
        field.style.setProperty("--type-flow", `${(flowPos - 50).toFixed(1)}%`);

        if (energy > 0.003 || targetEnergy > 0 || Math.abs(targetCaretX - caretX) > 0.2) {
          rafId = requestAnimationFrame(tick);
        } else {
          energy = 0;
          field.style.setProperty("--type-energy", "0");
          rafId = null;
          lastTs = 0;
        }
      }

      function ensureTick() {
        if (!rafId) {
          lastTs = 0;
          rafId = requestAnimationFrame(tick);
        }
      }

      field.addEventListener("pointerdown", (e) => {
        const rect = field.getBoundingClientRect();
        field.style.setProperty("--rx", `${(e.clientX - rect.left).toFixed(1)}px`);
        field.style.setProperty("--ry", `${(e.clientY - rect.top).toFixed(1)}px`);
        field.classList.remove("is-rippling");
        void field.offsetWidth;
        field.classList.add("is-rippling");
      });

      input.addEventListener("compositionstart", () => {
        isComposing = true;
        syncMirrorVisibility();
      });
      input.addEventListener("compositionend", () => {
        isComposing = false;
        renderTextMirror(false);
      });
      input.addEventListener("focus", () => {
        field.classList.add("is-focused");
        targetCaretX = estimateCaretPercent();
        targetEnergy = Math.max(targetEnergy, 0.28);
        clearTimeout(decayTimer);
        decayTimer = setTimeout(() => { targetEnergy = 0; }, 420);
        syncMirrorVisibility();
        ensureTick();
      });
      input.addEventListener("blur", () => {
        field.classList.remove("is-focused");
        clearTimeout(decayTimer);
        targetEnergy = 0;
        syncFieldValue(field, input);
        syncMirrorVisibility();
        ensureTick();
      });
      input.addEventListener("input", () => {
        markInvalid(input, false);
        syncFieldValue(field, input);
        if (!isComposing) renderTextMirror(false);
        targetEnergy = Math.min(1, Math.max(targetEnergy + 0.32, 0.65));
        targetCaretX = estimateCaretPercent();
        clearTimeout(decayTimer);
        decayTimer = setTimeout(() => { targetEnergy = 0; }, 520);
        ensureTick();
      });
      input.addEventListener("scroll", syncMirrorScroll);
      input.addEventListener("select", syncMirrorVisibility);
      input.addEventListener("mouseup", () => {
        syncMirrorVisibility();
        syncMirrorScroll();
      });
      input.addEventListener("keyup", () => {
        if (document.activeElement === input) {
          targetCaretX = estimateCaretPercent();
          syncMirrorVisibility();
          syncMirrorScroll();
          ensureTick();
        }
      });

      renderTextMirror(false);
    });

    const signupPass = document.getElementById("signupPassword");
    if (signupPass && strengthMeter) {
      signupPass.addEventListener("input", () => updatePasswordStrength(signupPass.value));
    }
  }

  function updatePasswordStrength(val) {
    if (!val) {
      strengthMeter.classList.remove("is-active");
      strengthFill.style.width = "0%";
      strengthLabel.textContent = "";
      return;
    }
    strengthMeter.classList.add("is-active");
    let score = 0;
    if (val.length >= 6) score++;
    if (val.length >= 10) score++;
    if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
    if (/\d/.test(val) || /[^A-Za-z0-9]/.test(val)) score++;

    const labels = t("strength");
    const levels = [
      { w: "25%", color: "#f87171", label: labels[0] },
      { w: "50%", color: "#fbbf24", label: labels[1] },
      { w: "78%", color: "#38bdf8", label: labels[2] },
      { w: "100%", color: "#34d399", label: labels[3] },
    ];
    const lvl = levels[Math.max(0, Math.min(3, score - 1))];
    strengthFill.style.width = lvl.w;
    strengthFill.style.backgroundColor = lvl.color;
    strengthLabel.textContent = lvl.label;
    strengthLabel.style.color = lvl.color;
  }

  /* ========================================================================
     Liquid Wave Panel Switch
     ======================================================================== */
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeInOutCubic = (tVal) =>
    tVal < 0.5 ? 4 * tVal * tVal * tVal : 1 - Math.pow(-2 * tVal + 2, 3) / 2;

  function rowOffset(normY, phase) {
    const shifted = normY * Math.PI + phase;
    const raw = (Math.sin(shifted) + 1) * 0.5;
    const centerArch = Math.sin(normY * Math.PI);
    return clamp01(0.62 * centerArch + 0.38 * raw);
  }

  function buildWavePath(side, progress, phase) {
    const restEdgeRight = SVG_W * 0.49;
    const restEdgeLeft = SVG_W * 0.51;
    const restBulge = 34;
    const waveLead = 0.28;

    const pts = [];
    for (let i = 0; i <= ROWS; i++) {
      const ny = i / ROWS;
      const y = ny * SVG_H;
      const offset = rowOffset(ny, phase);
      const localP = clamp01(progress * (1 + waveLead) - (1 - offset) * waveLead);
      const eased = easeInOutCubic(localP);
      const dynamicBulge = restBulge * (1 - eased) + Math.sin(eased * Math.PI) * 95 * offset;

      let x;
      if (side === "right") {
        const restX = restEdgeRight - Math.sin(ny * Math.PI) * restBulge;
        x = Math.max(-4, Math.min(SVG_W + 4, restX * (1 - eased) - dynamicBulge * eased));
      } else {
        const restX = restEdgeLeft + Math.sin(ny * Math.PI) * restBulge;
        x = Math.max(-4, Math.min(SVG_W + 4, restX + (SVG_W - restX) * eased + dynamicBulge * eased));
      }
      pts.push([x, y]);
    }

    if (side === "right") {
      let d = `M ${SVG_W} 0 L ${pts[0][0].toFixed(1)} 0`;
      for (let i = 1; i < pts.length; i++) d += ` L ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}`;
      return d + ` L ${SVG_W} ${SVG_H} Z`;
    }
    let d = `M 0 0 L ${pts[0][0].toFixed(1)} 0`;
    for (let i = 1; i < pts.length; i++) d += ` L ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}`;
    return d + ` L 0 ${SVG_H} Z`;
  }

  function setRestingWave(currentMode) {
    const side = currentMode === "login" ? "right" : "left";
    wavePath.setAttribute("d", buildWavePath(side, 0, 0));
    brandDecor.setAttribute("transform", side === "right" ? "translate(0 0)" : "translate(-460 0)");
  }

  function syncAria(currentMode) {
    const isLogin = currentMode === "login";
    loginSlot.setAttribute("aria-hidden", String(!isLogin));
    signupSlot.setAttribute("aria-hidden", String(isLogin));
    brandOverlayRight.setAttribute("aria-hidden", String(!isLogin));
    brandOverlayLeft.setAttribute("aria-hidden", String(isLogin));
  }

  function syncRegisterLockCopy(animateRightPanel = false) {
    authCard.classList.toggle("is-register-disabled", registrationDisabled);
    authCard.classList.toggle("is-first-setup", isFirstTimeSetup);
    const titleEl = brandOverlayRight.querySelector("h2");
    const descEl = brandOverlayRight.querySelector("p");
    const isSessionOpen = authCard.classList.contains("is-session-open");

    // Sync left-side Liquid Wave panel (First-time setup vs Add New User vs Back to Login)
    const leftTitleEl = brandOverlayLeft.querySelector("h2");
    const leftDescEl = brandOverlayLeft.querySelector("p");
    const leftSwitchBtn = brandOverlayLeft.querySelector(".js-switch-mode");
    if (leftTitleEl && leftDescEl) {
      const lTitleKey = isFirstTimeSetup
        ? "panelFirstTitle"
        : isCurrentlyUnlocked
        ? "panelAddUserTitle"
        : "panelBackTitle";
      const lDescKey = isFirstTimeSetup
        ? "panelFirstDesc"
        : isCurrentlyUnlocked
        ? "panelAddUserDesc"
        : "panelBackDesc";
      leftTitleEl.dataset.i18nMasked = lTitleKey;
      splitMaskedHeading(leftTitleEl, t(lTitleKey));
      leftDescEl.dataset.i18n = lDescKey;
      leftDescEl.textContent = t(lDescKey);
    }
    if (leftSwitchBtn) {
      const btnKey = isCurrentlyUnlocked ? "backToSessionBtn" : "signInBtnShort";
      leftSwitchBtn.dataset.i18n = btnKey;
      leftSwitchBtn.textContent = t(btnKey);
      leftSwitchBtn.hidden = isFirstTimeSetup;
    }

    let titleKey;
    let descKey;
    let descText = null;
    if (isSessionOpen) {
      titleKey = "panelUnlockedTitle";
      descKey = "panelUnlockedDesc";
    } else if (registrationDisabled && forgotConfirmStep === -1) {
      titleKey = "forgotNotConfiguredTitle";
      descKey = "forgotNotConfiguredDesc";
    } else if (registrationDisabled && forgotConfirmStep === 1) {
      titleKey = "forgotStep1Title";
      descKey = "forgotStep1Desc";
    } else if (registrationDisabled && forgotConfirmStep === 2) {
      titleKey = "forgotStep2Title";
      descKey = "forgotStep2Desc";
      const targetAcc = forgotResetAccounts[0];
      const who =
        forgotResetAccounts.length === 1 && targetAcc
          ? targetAcc.name || targetAcc.email
          : "";
      descText = t("forgotStep2Desc", who);
    } else if (registrationDisabled) {
      titleKey = "panelLockedTitle";
      descKey = "panelLockedDesc";
    } else {
      titleKey = "panelNewTitle";
      descKey = "panelNewDesc";
    }

    if (titleEl) {
      titleEl.dataset.i18nMasked = titleKey;
      splitMaskedHeading(titleEl, t(titleKey));
    }
    if (descEl) {
      descEl.dataset.i18n = descKey;
      descEl.textContent = descText !== null ? descText : t(descKey);
    }

    // Show Authenticator Setup button on right panel only in unlocked Manage Account view
    if (unlockedSetupActions) {
      unlockedSetupActions.hidden = !isSessionOpen;
    }
    if (openTotpSetupBtn) {
      const btnKey = totpConfigured ? "totpSetupActiveBtn" : "totpSetupBtn";
      openTotpSetupBtn.dataset.i18n = btnKey;
      openTotpSetupBtn.textContent = t(btnKey);
    }

    // Track whether Forgot Password flow is open (allows narrow mobile view to display it cleanly)
    const inForgotFlow = registrationDisabled && !isSessionOpen && forgotConfirmStep !== 0;
    authCard.classList.toggle("is-forgot-open", inForgotFlow);

    // Update right-panel Forgot Password inline Google Authenticator TOTP controls
    if (forgotPanelBtn && forgotConfirmRow && confirmForgotBtn) {
      const inFlow = registrationDisabled && !isSessionOpen && forgotConfirmStep !== 0;
      forgotPanelBtn.hidden = inFlow;
      forgotConfirmRow.hidden = !inFlow;

      if (forgotCodeWrap) forgotCodeWrap.hidden = !(inFlow && forgotConfirmStep === 1);
      if (forgotResetWrap) forgotResetWrap.hidden = !(inFlow && forgotConfirmStep === 2);
      if (forgotAccountSelect) {
        forgotAccountSelect.hidden = !(inFlow && forgotConfirmStep === 2 && forgotResetAccounts.length > 1);
      }

      if (forgotConfirmStep === -1) {
        confirmForgotBtn.hidden = true;
      } else if (forgotConfirmStep === 1) {
        confirmForgotBtn.hidden = false;
        confirmForgotBtn.textContent = t("forgotStep1Btn");
        confirmForgotBtn.classList.remove("btn-panel-danger");
        confirmForgotBtn.classList.add("btn-panel", "liquid-btn-panel");
      } else if (forgotConfirmStep === 2) {
        confirmForgotBtn.hidden = false;
        confirmForgotBtn.textContent = t("forgotStep2Btn");
        confirmForgotBtn.classList.remove("btn-panel-danger");
        confirmForgotBtn.classList.add("btn-panel", "liquid-btn-panel");
      }
    }

    if (forgotMobileBtn) {
      forgotMobileBtn.textContent = t("forgotPassword");
    }

    if (animateRightPanel) {
      brandOverlayRight.classList.remove("is-text-visible");
      void brandOverlayRight.offsetWidth;
      requestAnimationFrame(() => brandOverlayRight.classList.add("is-text-visible"));
    }
  }

  function animateWaveTransition(targetMode, options = {}) {
    if (isAnimating) return;
    const { openSession = false, openUnlockedRegister = false } = options;
    const prevMode = mode;

    const applyMidpointSwap = () => {
      mode = targetMode;
      authCard.dataset.mode = mode;

      if (openSession && currentUser) {
        forgotConfirmStep = 0;
        authCard.classList.add("is-session-open");
        const initial = (currentUser.name || currentUser.email || "U").trim().charAt(0).toUpperCase();
        sessionAvatar.textContent = initial;
        splitMaskedHeading(sessionName, t("sessionWelcome", currentUser.name));
        sessionEmail.textContent = currentUser.email;
        sessionView.classList.add("is-visible");
        sessionView.setAttribute("aria-hidden", "false");
        syncRegisterLockCopy(false);
      } else {
        authCard.classList.remove("is-session-open");
        sessionView.classList.remove("is-visible", "is-text-visible");
        sessionView.setAttribute("aria-hidden", "true");
        if (openUnlockedRegister) {
          registrationDisabled = false;
          const signupBtn = document.getElementById("signupSubmit");
          if (signupBtn) {
            signupBtn.disabled = false;
            const labelEl = signupBtn.querySelector(".btn-label-text");
            if (labelEl) labelEl.dataset.i18n = "saveNewUserBtn";
            setButtonLabel(signupBtn, t("saveNewUserBtn"), true);
          }
          const leftSwitchBtn = brandOverlayLeft.querySelector(".js-switch-mode");
          if (leftSwitchBtn) {
            leftSwitchBtn.dataset.i18n = "backToSessionBtn";
            leftSwitchBtn.textContent = t("backToSessionBtn");
          }
        } else if (targetMode === "signup") {
          const signupBtn = document.getElementById("signupSubmit");
          const labelEl = signupBtn && signupBtn.querySelector(".btn-label-text");
          if (labelEl) labelEl.dataset.i18n = "createAccountBtn";
          if (signupBtn) setButtonLabel(signupBtn, t("createAccountBtn"), true);
        }
        syncRegisterLockCopy(false);
      }

      syncAria(mode);
    };

    const revealAfterWave = () => {
      if (openSession) {
        sessionView.classList.remove("is-text-visible");
        brandOverlayRight.classList.remove("is-text-visible");
        void authCard.offsetWidth;
        requestAnimationFrame(() => {
          sessionView.classList.add("is-text-visible");
          brandOverlayRight.classList.add("is-text-visible");
        });
      } else {
        playPanelTextReveal(mode);
      }
    };

    if (window.matchMedia("(max-width: 780px)").matches) {
      applyMidpointSwap();
      revealAfterWave();
      return;
    }

    isAnimating = true;
    authCard.classList.add("is-waving");
    [loginSlot, signupSlot, brandOverlayRight, brandOverlayLeft, sessionView].forEach((c) =>
      c.classList.remove("is-text-visible")
    );

    const fromSide = prevMode === "login" ? "right" : "left";
    const toSide = targetMode === "login" ? "right" : "left";
    const expandPhase = (Math.random() - 0.5) * 1.1;
    const retreatPhase = (Math.random() - 0.5) * 1.1;
    const expandMs = 460;
    const retreatMs = 480;
    const totalMs = expandMs + retreatMs;
    const startTime = performance.now();
    let swapped = false;
    let textRevealed = false;

    function frame(now) {
      const elapsed = now - startTime;
      if (elapsed < expandMs) {
        const p = clamp01(elapsed / expandMs);
        wavePath.setAttribute("d", buildWavePath(fromSide, p, expandPhase));
        const decorX = fromSide === "right" ? -230 * easeInOutCubic(p) : -460 + 230 * easeInOutCubic(p);
        brandDecor.setAttribute("transform", `translate(${decorX.toFixed(1)} 0)`);
        requestAnimationFrame(frame);
        return;
      }
      if (!swapped) {
        swapped = true;
        applyMidpointSwap();
      }
      const retreatP = clamp01((elapsed - expandMs) / retreatMs);
      wavePath.setAttribute("d", buildWavePath(toSide, 1 - retreatP, retreatPhase));
      const decorX = toSide === "right" ? -230 * (1 - easeInOutCubic(retreatP)) : -230 - 230 * easeInOutCubic(retreatP);
      brandDecor.setAttribute("transform", `translate(${decorX.toFixed(1)} 0)`);

      if (!textRevealed && retreatP >= 0.45) {
        textRevealed = true;
        authCard.classList.remove("is-waving");
        revealAfterWave();
      }
      if (elapsed < totalMs) {
        requestAnimationFrame(frame);
      } else {
        setRestingWave(mode);
        authCard.classList.remove("is-waving");
        if (!textRevealed) revealAfterWave();
        isAnimating = false;
      }
    }
    requestAnimationFrame(frame);
  }

  function switchMode() {
    if (isAnimating) return;
    // During first-time setup (0 saved accounts), stay on Register — no empty Login screen
    if (isFirstTimeSetup && mode === "signup") return;
    // When already unlocked and in Add New User view, Liquid-Wave smoothly back to Manage Account
    if (isCurrentlyUnlocked && mode === "signup" && currentUser) {
      animateWaveTransition("login", { openSession: true });
      return;
    }
    if (registrationDisabled && mode === "login") return;
    const nextMode = mode === "login" ? "signup" : "login";
    animateWaveTransition(nextMode);
  }

  /* ========================================================================
     Toasts (Strictly Max 2 Messages), Session View & Gate Actions
     ======================================================================== */
  const MAX_TOASTS = 2;

  function dismissToast(toast, fast = false) {
    if (!toast || toast.dataset.leaving === "true") return;
    toast.dataset.leaving = "true";
    clearTimeout(toast._dismissTimer);
    clearTimeout(toast._removeTimer);
    toast.classList.remove("is-visible");
    if (fast) {
      toast.classList.add("is-evicted");
      toast._removeTimer = setTimeout(() => toast.remove(), 160);
    } else {
      toast._removeTimer = setTimeout(() => toast.remove(), 260);
    }
  }

  function showToast(message, type = "success") {
    toastStack.querySelectorAll('.toast[data-leaving="true"]').forEach((el) => {
      clearTimeout(el._removeTimer);
      el.remove();
    });
    const activeToasts = Array.from(toastStack.querySelectorAll('.toast:not([data-leaving="true"])'));
    while (activeToasts.length >= MAX_TOASTS) {
      dismissToast(activeToasts.shift(), true);
    }

    const toast = document.createElement("div");
    toast.className = `toast ${type === "error" ? "toast--error" : ""}`;
    toast.innerHTML = `<span class="toast-dot"></span><span></span>`;
    toast.querySelector("span:last-child").textContent = message;
    toastStack.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("is-visible"));

    toast._dismissTimer = setTimeout(() => dismissToast(toast, false), 3200);
  }

  function showSession(user) {
    currentUser = user;
    mode = "login";
    authCard.dataset.mode = "login";
    authCard.classList.add("is-session-open");
    setRestingWave("login");
    syncAria("login");
    syncRegisterLockCopy();

    const initial = (user.name || user.email || "U").trim().charAt(0).toUpperCase();
    sessionAvatar.textContent = initial;
    splitMaskedHeading(sessionName, t("sessionWelcome", user.name));
    sessionEmail.textContent = user.email;
    sessionView.classList.remove("is-text-visible");
    sessionView.classList.add("is-visible");
    sessionView.setAttribute("aria-hidden", "false");
    brandOverlayRight.classList.remove("is-text-visible");
    void sessionView.offsetWidth;
    requestAnimationFrame(() => {
      sessionView.classList.add("is-text-visible");
      brandOverlayRight.classList.add("is-text-visible");
    });
  }

  function hideSession() {
    currentUser = null;
    authCard.classList.remove("is-session-open");
    sessionView.classList.remove("is-visible", "is-text-visible");
    sessionView.setAttribute("aria-hidden", "true");
    syncRegisterLockCopy();
    const loginBtn = document.getElementById("loginSubmit");
    const signupBtn = document.getElementById("signupSubmit");
    if (loginBtn) {
      loginBtn.disabled = false;
      setButtonLabel(loginBtn, t("signInBtn"), true);
    }
    if (signupBtn) {
      signupBtn.disabled = false;
      setButtonLabel(signupBtn, t("createAccountBtn"), true);
    }
    playPanelTextReveal(mode);
  }

  function markInvalid(input, bad) {
    input.classList.toggle("is-invalid", bad);
  }

  document.querySelectorAll(".js-switch-mode").forEach((btn) => {
    btn.addEventListener("click", switchMode);
  });

  document.querySelectorAll(".toggle-password").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.target);
      const revealing = target.type === "password";
      target.type = revealing ? "text" : "password";
      btn.textContent = revealing ? t("hide") : t("show");
      btn.setAttribute("aria-pressed", String(revealing));
      const field = target.closest(".field");
      if (field && field._refreshMirror) field._refreshMirror(true);
    });
  });

  async function unlockAndNavigate(user) {
    isCurrentlyUnlocked = true;
    stopFullscreenWatch();
    currentUser = user;
    setTimeout(async () => {
      try {
        await window.LumenGateAuth.unlockChrome(user, nextUrl);
      } catch {
        // Popup window was closed by background.js upon opening normal Chrome window
      }
    }, 320);
  }

  let lockoutCountdownTimer = null;

  function applyLockoutCountdown(seconds) {
    clearInterval(lockoutCountdownTimer);
    const submitBtn = document.getElementById("loginSubmit");
    if (!submitBtn) return;

    let remaining = Math.max(0, Math.ceil(seconds));
    if (remaining <= 0) {
      submitBtn.disabled = false;
      setButtonLabel(submitBtn, t("signInBtn"), true);
      return;
    }

    submitBtn.disabled = true;
    setButtonLabel(submitBtn, t("lockedBtnLabel", remaining), true);

    lockoutCountdownTimer = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        clearInterval(lockoutCountdownTimer);
        lockoutCountdownTimer = null;
        submitBtn.disabled = false;
        setButtonLabel(submitBtn, t("signInBtn"), true);
      } else {
        setButtonLabel(submitBtn, t("lockedBtnLabel", remaining), true);
      }
    }, 1000);
  }

  // Login submit -> verify local PBKDF2 hash (with 5-attempt brute-force lockout) -> unlock Chrome
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const emailEl = document.getElementById("loginEmail");
    const passEl = document.getElementById("loginPassword");
    const submitBtn = document.getElementById("loginSubmit");

    const lockStatus = await window.LumenGateAuth.getLockoutState();
    if (lockStatus.lockedOut) {
      applyLockoutCountdown(lockStatus.remainingSec);
      showToast(t("toastLockedOut", lockStatus.remainingSec), "error");
      return;
    }

    const email = emailEl.value.trim();
    const password = passEl.value;

    markInvalid(emailEl, !email);
    markInvalid(passEl, !password);
    if (!email || !password) {
      showToast(t("toastMissingLogin"), "error");
      return;
    }

    submitBtn.disabled = true;
    setButtonLabel(submitBtn, t("signingInBtn"));

    let succeeded = false;
    let lockedOutNow = false;
    try {
      const result = await window.LumenGateAuth.login(email, password);
      if (!result.ok) {
        if (result.lockedOut) {
          lockedOutNow = true;
          applyLockoutCountdown(result.remainingSec);
          showToast(t(result.errorKey, result.remainingSec), "error");
          if (result.shouldCloseChrome) {
            setTimeout(() => window.LumenGateAuth.closeChrome(), 900);
          }
          return;
        }
        if (typeof result.remainingAttempts === "number") {
          showToast(t("toastSignInFailedAttempts", result.remainingAttempts), "error");
        } else {
          showToast(t(result.errorKey || "toastSignInFailed"), "error");
        }
        return;
      }
      succeeded = true;
      clearInterval(lockoutCountdownTimer);
      showToast(t("toastSignedIn", result.user.name));
      await unlockAndNavigate(result.user);
    } finally {
      if (!succeeded && !lockedOutNow) {
        submitBtn.disabled = false;
        setButtonLabel(submitBtn, t("signInBtn"));
      }
    }
  });

  // Save Gmail account -> hash locally -> unlock Chrome & open Google
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nameEl = document.getElementById("signupName");
    const emailEl = document.getElementById("signupEmail");
    const passEl = document.getElementById("signupPassword");
    const confirmEl = document.getElementById("signupConfirm");
    const submitBtn = document.getElementById("signupSubmit");

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const password = passEl.value;
    const confirm = confirmEl.value;

    markInvalid(nameEl, !name);
    markInvalid(emailEl, !email || !email.includes("@"));
    markInvalid(passEl, password.length < 6);
    markInvalid(confirmEl, password !== confirm || !confirm);

    if (!name || !email || !email.includes("@")) {
      showToast(t("toastInvalidSignup"), "error");
      return;
    }
    if (password.length < 6) {
      showToast(t("toastShortPass"), "error");
      return;
    }
    if (password !== confirm) {
      showToast(t("toastMismatchPass"), "error");
      return;
    }

    submitBtn.disabled = true;
    setButtonLabel(submitBtn, t("creatingAccountBtn"));

    let succeeded = false;
    try {
      const result = await window.LumenGateAuth.signup(name, email, password);
      if (!result.ok) {
        showToast(t(result.errorKey || "toastCreateFailed"), "error");
        return;
      }

      if (isCurrentlyUnlocked) {
        // Adding a new user while already unlocked: reset form and Liquid-Wave back to session view
        signupForm.reset();
        signupForm.querySelectorAll(".field").forEach((f) => {
          f.classList.remove("has-value");
          if (f._refreshMirror) f._refreshMirror(false);
        });
        updatePasswordStrength("");
        showToast(t("toastUserAdded", result.user.name));
        if (currentUser) {
          animateWaveTransition("login", { openSession: true });
        }
        return;
      }

      succeeded = true;
      showToast(t("toastCreated"));
      await unlockAndNavigate(result.user);
    } finally {
      if (!succeeded) {
        submitBtn.disabled = false;
        setButtonLabel(
          submitBtn,
          isCurrentlyUnlocked ? t("saveNewUserBtn") : t("createAccountBtn")
        );
      }
    }
  });

  // Manage Account actions
  function openUnlockedRegisterForm(animate = false) {
    if (!isCurrentlyUnlocked) return;
    if (animate) {
      animateWaveTransition("signup", { openUnlockedRegister: true });
      return;
    }
    registrationDisabled = false;
    authCard.classList.remove("is-session-open");
    mode = "signup";
    authCard.dataset.mode = "signup";
    setRestingWave(mode);
    syncAria(mode);
    sessionView.classList.remove("is-visible", "is-text-visible");
    sessionView.setAttribute("aria-hidden", "true");
    const signupBtn = document.getElementById("signupSubmit");
    if (signupBtn) {
      signupBtn.disabled = false;
      const labelEl = signupBtn.querySelector(".btn-label-text");
      if (labelEl) labelEl.dataset.i18n = "saveNewUserBtn";
      setButtonLabel(signupBtn, t("saveNewUserBtn"), true);
    }
    const leftSwitchBtn = brandOverlayLeft.querySelector(".js-switch-mode");
    if (leftSwitchBtn) {
      leftSwitchBtn.dataset.i18n = "backToSessionBtn";
      leftSwitchBtn.textContent = t("backToSessionBtn");
    }
    playPanelTextReveal(mode);
  }

  if (continueGoogleBtn) {
    continueGoogleBtn.addEventListener("click", () => {
      chrome.tabs.create({ active: true });
    });
  }

  if (addAccountBtn) {
    addAccountBtn.addEventListener("click", () => openUnlockedRegisterForm(true));
  }

  logoutBtn.addEventListener("click", async () => {
    disarmDeleteBtn();
    isCurrentlyUnlocked = false;
    await window.LumenGateAuth.lockChrome();
    registrationDisabled = await window.LumenGateAuth.hasAnyUser();
    syncRegisterLockCopy();
    hideSession();
    showToast(t("toastSignedOut"));
  });

  let deleteArmed = false;
  let deleteArmTimer = null;

  function disarmDeleteBtn() {
    deleteArmed = false;
    clearTimeout(deleteArmTimer);
    if (deleteAccountBtn) {
      deleteAccountBtn.classList.remove("is-armed");
      deleteAccountBtn.textContent = t("deleteAccountBtn");
    }
  }

  if (deleteAccountBtn) {
    deleteAccountBtn.addEventListener("click", async () => {
      if (!deleteArmed) {
        deleteArmed = true;
        deleteAccountBtn.classList.add("is-armed");
        deleteAccountBtn.textContent = t("confirmDeleteBtn");
        clearTimeout(deleteArmTimer);
        deleteArmTimer = setTimeout(disarmDeleteBtn, 4000);
        return;
      }
      disarmDeleteBtn();
      if (!currentUser) return;
      deleteAccountBtn.disabled = true;
      try {
        const res = await window.LumenGateAuth.deleteAccount(currentUser.email);
        if (!res.ok) {
          showToast(t("toastDeleteFailed"), "error");
          return;
        }
        isCurrentlyUnlocked = false;
        await window.LumenGateAuth.lockChrome();
        const stillHasUsers = await window.LumenGateAuth.hasAnyUser();
        registrationDisabled = stillHasUsers;
        isFirstTimeSetup = !stillHasUsers;
        syncRegisterLockCopy();
        hideSession();
        showToast(t("toastAccountDeleted"));
        if (!stillHasUsers && mode === "login") {
          animateWaveTransition("signup");
        }
      } finally {
        deleteAccountBtn.disabled = false;
      }
    });
  }

  // Subtle organic SVG wave pulse when stepping through Forgot Password on the right panel
  function pulseRightWave() {
    if (isAnimating || mode !== "login" || window.matchMedia("(max-width: 780px)").matches) return;
    const start = performance.now();
    const dur = 420;
    const phase = (Math.random() - 0.5) * 1.4;
    function step(now) {
      if (isAnimating || mode !== "login") return;
      const p = clamp01((now - start) / dur);
      const bump = Math.sin(p * Math.PI) * 0.11;
      wavePath.setAttribute("d", buildWavePath("right", bump, phase));
      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        setRestingWave("login");
      }
    }
    requestAnimationFrame(step);
  }

  let forgotStepTimer = null;

  function transitionForgotStep(nextStep) {
    clearTimeout(forgotStepTimer);
    const copyEl = brandOverlayRight.querySelector(".brand-copy");
    if (!copyEl) {
      forgotConfirmStep = nextStep;
      syncRegisterLockCopy(true);
      return;
    }

    pulseRightWave();
    copyEl.classList.add("is-step-exiting");

    forgotStepTimer = setTimeout(() => {
      forgotConfirmStep = nextStep;
      syncRegisterLockCopy(false);
      copyEl.classList.remove("is-step-exiting");
      copyEl.classList.add("is-step-entering");
      brandOverlayRight.classList.remove("is-text-visible");
      void copyEl.offsetWidth;
      requestAnimationFrame(() => {
        copyEl.classList.remove("is-step-entering");
        brandOverlayRight.classList.add("is-text-visible");
      });
    }, 185);
  }

  // Forgot Password Offline Google Authenticator (TOTP) -> Reset Password Flow on #brandOverlayRight
  async function executeForgotPasswordUpdate() {
    const newPass = forgotNewPassInput ? forgotNewPassInput.value : "";
    const confirmPass = forgotConfirmPassInput ? forgotConfirmPassInput.value : "";

    if (newPass.length < 6) {
      showToast(t("toastShortPass"), "error");
      if (forgotNewPassInput) forgotNewPassInput.focus();
      return;
    }
    if (newPass !== confirmPass) {
      showToast(t("toastMismatchPass"), "error");
      if (forgotConfirmPassInput) forgotConfirmPassInput.focus();
      return;
    }

    const selectedEmail =
      forgotAccountSelect && !forgotAccountSelect.hidden
        ? forgotAccountSelect.value
        : forgotResetAccounts[0]?.email || "";

    if (confirmForgotBtn) confirmForgotBtn.disabled = true;
    try {
      const res = await window.LumenGateAuth.resetVerifiedPassword(selectedEmail, newPass);
      if (!res.ok) {
        showToast(t(res.errorKey || "toastOtpExpired"), "error");
        if (res.errorKey === "toastOtpExpired") {
          transitionForgotStep(1);
        }
        return;
      }

      // Clear brute-force countdown if active, pre-fill account identifier, and return to Login
      clearInterval(lockoutCountdownTimer);
      lockoutCountdownTimer = null;
      const loginBtn = document.getElementById("loginSubmit");
      if (loginBtn) {
        loginBtn.disabled = false;
        setButtonLabel(loginBtn, t("signInBtn"), true);
      }

      const loginIdEl = document.getElementById("loginEmail");
      const loginPassEl = document.getElementById("loginPassword");
      if (loginIdEl && res.user) {
        loginIdEl.value = res.user.email || res.user.name || "";
        loginIdEl.dispatchEvent(new Event("input", { bubbles: true }));
      }
      if (loginPassEl) {
        loginPassEl.value = "";
        loginPassEl.dispatchEvent(new Event("input", { bubbles: true }));
      }

      forgotResetAccounts = [];
      if (forgotCodeInput) forgotCodeInput.value = "";
      if (forgotNewPassInput) forgotNewPassInput.value = "";
      if (forgotConfirmPassInput) forgotConfirmPassInput.value = "";

      showToast(t("toastPasswordResetOk"));
      transitionForgotStep(0);
      setTimeout(() => loginPassEl && loginPassEl.focus(), 240);
    } finally {
      if (confirmForgotBtn) confirmForgotBtn.disabled = false;
    }
  }

  async function startForgotPasswordFlow() {
    const authState = await window.LumenGateAuth.getAuthenticatorState();
    if (!authState.configured) {
      transitionForgotStep(-1);
      showToast(t("toastTotpNotConfigured"), "error");
      return;
    }
    if (forgotCodeInput) forgotCodeInput.value = "";
    if (forgotNewPassInput) forgotNewPassInput.value = "";
    if (forgotConfirmPassInput) forgotConfirmPassInput.value = "";
    forgotResetAccounts = [];
    transitionForgotStep(1);
    setTimeout(() => forgotCodeInput && forgotCodeInput.focus(), 230);
  }

  if (forgotPanelBtn) {
    forgotPanelBtn.addEventListener("click", startForgotPasswordFlow);
  }

  if (cancelForgotBtn) {
    cancelForgotBtn.addEventListener("click", async () => {
      await window.LumenGateAuth.clearPendingResetCode();
      forgotResetAccounts = [];
      if (forgotCodeInput) forgotCodeInput.value = "";
      if (forgotNewPassInput) forgotNewPassInput.value = "";
      if (forgotConfirmPassInput) forgotConfirmPassInput.value = "";
      transitionForgotStep(0);
    });
  }

  if (confirmForgotBtn) {
    confirmForgotBtn.addEventListener("click", async () => {
      if (forgotConfirmStep === 1) {
        const codeVal = forgotCodeInput ? forgotCodeInput.value.trim() : "";
        confirmForgotBtn.disabled = true;
        try {
          const check = await window.LumenGateAuth.verifyResetCode(codeVal);
          if (!check.ok) {
            if (check.lockedOut) {
              applyLockoutCountdown(check.remainingSec);
              showToast(t(check.errorKey, check.remainingSec), "error");
              if (check.shouldCloseChrome) {
                setTimeout(() => window.LumenGateAuth.closeChrome(), 900);
              }
              return;
            }
            const msg =
              typeof check.attemptsLeft === "number"
                ? t(check.errorKey, check.attemptsLeft)
                : t(check.errorKey || "toastOtpInvalidFormat");
            showToast(msg, "error");
            return;
          }

          // Fetch saved accounts ONLY after Google Authenticator verification passes
          const accRes = await window.LumenGateAuth.getVerifiedResetAccounts();
          forgotResetAccounts = accRes.ok ? accRes.accounts : [];
          if (forgotAccountSelect) {
            forgotAccountSelect.textContent = "";
            forgotResetAccounts.forEach((acc) => {
              const opt = document.createElement("option");
              opt.value = acc.email;
              opt.textContent = acc.name ? `${acc.name} (${acc.email})` : acc.email;
              forgotAccountSelect.appendChild(opt);
            });
          }
          if (forgotNewPassInput) forgotNewPassInput.value = "";
          if (forgotConfirmPassInput) forgotConfirmPassInput.value = "";
          transitionForgotStep(2);
          setTimeout(() => forgotNewPassInput && forgotNewPassInput.focus(), 230);
        } finally {
          confirmForgotBtn.disabled = false;
        }
        return;
      }

      if (forgotConfirmStep === 2) {
        await executeForgotPasswordUpdate();
      }
    });
  }

  if (forgotNewPassInput) {
    forgotNewPassInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && forgotConfirmPassInput) {
        e.preventDefault();
        forgotConfirmPassInput.focus();
      }
    });
  }

  if (forgotConfirmPassInput) {
    forgotConfirmPassInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && confirmForgotBtn && !confirmForgotBtn.disabled) {
        e.preventDefault();
        confirmForgotBtn.click();
      }
    });
  }

  if (forgotCodeInput) {
    forgotCodeInput.addEventListener("input", () => {
      forgotCodeInput.value = forgotCodeInput.value.replace(/\D/g, "").slice(0, 6);
    });
    forgotCodeInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && confirmForgotBtn && !confirmForgotBtn.disabled) {
        e.preventDefault();
        confirmForgotBtn.click();
      }
    });
  }

  if (forgotMobileBtn) {
    forgotMobileBtn.addEventListener("click", startForgotPasswordFlow);
  }

  // Unlocked-Only Google Authenticator Offline QR Setup Modal
  async function openTotpModal() {
    if (!isCurrentlyUnlocked || !totpModal) return;
    const state = await window.LumenGateAuth.getAuthenticatorState();
    if (totpStatusBadge) totpStatusBadge.hidden = !state.configured;

    const setup = await window.LumenGateAuth.beginAuthenticatorSetup(
      currentUser?.email || currentUser?.name || "Chrome"
    );
    if (!setup.ok) {
      showToast(t(setup.errorKey || "toastSetupRequiresUnlock"), "error");
      return;
    }

    pendingTotpSecret = setup.secret;
    if (totpQrContainer) totpQrContainer.innerHTML = setup.qrSvg;
    if (totpSecretText) totpSecretText.textContent = setup.formattedSecret;
    if (totpSetupCode) totpSetupCode.value = "";

    totpModal.classList.add("is-open");
    totpModal.setAttribute("aria-hidden", "false");
    setTimeout(() => totpSetupCode && totpSetupCode.focus(), 100);
  }

  function closeTotpModal() {
    if (!totpModal) return;
    pendingTotpSecret = "";
    totpModal.classList.remove("is-open");
    totpModal.setAttribute("aria-hidden", "true");
  }

  if (openTotpSetupBtn) openTotpSetupBtn.addEventListener("click", openTotpModal);
  if (closeTotpBtn) closeTotpBtn.addEventListener("click", closeTotpModal);
  if (totpModal) {
    totpModal.addEventListener("click", (e) => {
      if (e.target === totpModal) closeTotpModal();
    });
  }

  if (copyTotpSecretBtn) {
    copyTotpSecretBtn.addEventListener("click", async () => {
      if (!pendingTotpSecret) return;
      try {
        await navigator.clipboard.writeText(pendingTotpSecret);
        showToast(t("toastKeyCopied"));
      } catch {
        // Fallback ignored
      }
    });
  }

  if (totpSetupCode) {
    totpSetupCode.addEventListener("input", () => {
      totpSetupCode.value = totpSetupCode.value.replace(/\D/g, "").slice(0, 6);
    });
  }

  if (totpForm) {
    totpForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!isCurrentlyUnlocked || !pendingTotpSecret) return;
      const code = totpSetupCode ? totpSetupCode.value.trim() : "";
      const res = await window.LumenGateAuth.confirmAuthenticatorSetup(pendingTotpSecret, code);
      if (!res.ok) {
        showToast(t(res.errorKey || "toastTotpSetupMismatch"), "error");
        return;
      }
      totpConfigured = true;
      syncRegisterLockCopy(false);
      showToast(t("toastTotpActivated"));
      closeTotpModal();
    });
  }

  // While Chrome is locked:
  // - Escape, F11, or ANY function key (F1-F12) immediately exits Google Chrome
  // - Any attempt to exit fullscreen (resize / fullscreenchange) immediately exits Google Chrome
  // - Right-click & Alt/Ctrl browser shortcuts are blocked (keeping Ctrl+A/C/V/X/Z inside inputs)
  const ALLOWED_INPUT_CTRL_KEYS = new Set(["a", "c", "v", "x", "z", "y"]);

  function startFullscreenWatch() {
    clearInterval(fullscreenWatchTimer);
    fullscreenWatchTimer = setInterval(() => {
      if (!isCurrentlyUnlocked) {
        window.LumenGateAuth.checkFullscreenExit();
      } else {
        clearInterval(fullscreenWatchTimer);
        fullscreenWatchTimer = null;
      }
    }, 450);
  }

  function stopFullscreenWatch() {
    clearInterval(fullscreenWatchTimer);
    fullscreenWatchTimer = null;
  }

  window.addEventListener("resize", () => {
    if (!isCurrentlyUnlocked) {
      window.LumenGateAuth.checkFullscreenExit();
    }
  });

  document.addEventListener("fullscreenchange", () => {
    if (!isCurrentlyUnlocked && !document.fullscreenElement) {
      window.LumenGateAuth.checkFullscreenExit();
    }
  });

  document.addEventListener(
    "contextmenu",
    (e) => {
      if (!isCurrentlyUnlocked) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true
  );

  document.addEventListener(
    "keydown",
    (e) => {
      if (!isCurrentlyUnlocked) {
        // Escape or ANY function button (F1-F12, including F11) -> exit Google Chrome immediately
        if (e.key === "Escape" || /^F([1-9]|1[0-2])$/i.test(e.key)) {
          e.preventDefault();
          e.stopPropagation();
          window.LumenGateAuth.closeChrome();
          return;
        }

        // Block Alt-based browser shortcuts (Alt+Left/Right/Home/D/F/E)
        if (e.altKey) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }

        // Block Ctrl/Meta browser function shortcuts (keep copy/paste/select-all in inputs)
        if (e.ctrlKey || e.metaKey) {
          const lower = (e.key || "").toLowerCase();
          const inEditable =
            e.target &&
            (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA");
          if (!(inEditable && !e.shiftKey && ALLOWED_INPUT_CTRL_KEYS.has(lower))) {
            e.preventDefault();
            e.stopPropagation();
            return;
          }
        }
        return;
      }

      if (e.key === "Escape" && totpModal && totpModal.classList.contains("is-open")) {
        closeTotpModal();
      } else if (e.key === "Escape" && forgotConfirmStep !== 0) {
        forgotConfirmStep = 0;
        syncRegisterLockCopy(true);
      }
    },
    true
  );

  /* ========================================================================
     Bootstrap
     ======================================================================== */
  (async function bootstrap() {
    initMaskedAndStagger();
    initFieldAnimations();
    applyTheme(currentTheme, null, false);
    applyLanguage(currentLang, false);

    const session = await window.LumenGateAuth.getSession();
    const hasUsers = await window.LumenGateAuth.hasAnyUser();
    const totpState = await window.LumenGateAuth.getAuthenticatorState();
    totpConfigured = Boolean(totpState.configured);

    if (session.unlocked && session.user) {
      isCurrentlyUnlocked = true;
      currentUser = session.user;
      registrationDisabled = false;
      isFirstTimeSetup = false;
      syncRegisterLockCopy();
      if (isRegisterView) {
        openUnlockedRegisterForm();
      } else if (isManageView) {
        setRestingWave(mode);
        syncAria(mode);
        showSession(session.user);
      } else {
        if (nextUrl) {
          window.location.replace(nextUrl);
        } else {
          chrome.tabs.update({ url: "chrome://newtab/" });
        }
        return;
      }
    } else {
      isCurrentlyUnlocked = false;
      registrationDisabled = hasUsers;
      isFirstTimeSetup = !hasUsers;
      if (!hasUsers) {
        mode = "signup";
        authCard.dataset.mode = "signup";
      }
      syncRegisterLockCopy();
      setRestingWave(mode);
      syncAria(mode);
      playPanelTextReveal(mode);
      window.LumenGateAuth.ensureLockedFullscreen();
      startFullscreenWatch();
      const lockState = await window.LumenGateAuth.getLockoutState();
      if (lockState.lockedOut) {
        applyLockoutCountdown(lockState.remainingSec);
      }
      if (!hasUsers) {
        setTimeout(() => showToast(t("toastFirstSetup")), 350);
      }
    }

    requestAnimationFrame(() => {
      langPillCtrl.snapToActive(false);
      themePillCtrl.snapToActive(false);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        langPillCtrl.snapToActive(false);
        themePillCtrl.snapToActive(false);
      });
    }
  })();
})();
