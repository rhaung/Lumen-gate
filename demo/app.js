(() => {
  const SVG_W = 960;
  const SVG_H = 620;
  const ROWS = 72;

  /* ========================================================================
     Internationalization (English / Traditional Chinese / Japanese)
     ======================================================================== */
  const I18N = {
    en: {
      pageTitle: "Lumen Gate — Sign In",
      themeLight: "Light",
      themeDark: "Dark",
      loginTitle: "Welcome back",
      loginSubtitle: "Sign in to continue to your workspace.",
      signupTitle: "Create account",
      signupSubtitle: "Start your workspace in seconds.",
      fullNameLabel: "Full name",
      emailLabel: "Email address",
      passwordLabel: "Password",
      createPasswordPlaceholder: "Create password (min 6 chars)",
      confirmPasswordLabel: "Confirm password",
      show: "Show",
      hide: "Hide",
      keepSignedIn: "Keep me signed in",
      forgotPassword: "Forgot password?",
      signInBtn: "Sign In",
      signingInBtn: "Signing in...",
      signUpBtn: "Sign Up",
      createAccountBtn: "Create Account",
      creatingAccountBtn: "Creating account...",
      fillDemoBtn: "Fill Demo Account",
      mobileNewHere: "New here?",
      mobileCreateLink: "Create an account",
      mobileHaveAccount: "Already have an account?",
      mobileSignInLink: "Sign in",
      panelNewTitle: "New to Lumen?",
      panelNewDesc: "Create your account to sync projects, manage sessions, and pick up right where you left off.",
      panelBackTitle: "One of us?",
      panelBackDesc: "Sign in with your credentials to jump straight back into your active workspace.",
      sessionBadge: "Authenticated Session",
      sessionWelcome: (name) => `Welcome, ${name}`,
      sessionMeta: "Signed in securely with HTTP-only session cookie.",
      signOutBtn: "Sign Out",
      deleteAccountBtn: "Delete Account",
      confirmDeleteBtn: "Click Again to Delete",
      toastAccountDeleted: "Account deleted permanently",
      toastDeleteFailed: "Could not delete account.",
      forgotTitle: "Reset your password",
      forgotDesc: "Enter the email associated with your account and we will send a reset link.",
      cancelBtn: "Cancel",
      sendResetBtn: "Send Reset Link",
      strength: ["Weak", "Fair", "Good", "Strong"],
      toastDemoFilled: "Demo credentials filled — click Sign In",
      toastMissingLogin: "Please enter both email and password.",
      toastSignedIn: (name) => `Signed in as ${name}`,
      toastSignInFailed: "Sign in failed.",
      toastInvalidSignup: "Please enter your name and a valid email.",
      toastShortPass: "Password must be at least 6 characters.",
      toastMismatchPass: "Passwords do not match.",
      toastCreated: "Account created and signed in",
      toastCreateFailed: "Could not create account.",
      toastSignedOut: "You have been signed out",
      toastInvalidEmail: "Enter a valid email address.",
      toastResetSent: "Password reset instructions sent",
      toastNetworkErr: "Unable to reach server.",
    },
    "zh-TW": {
      pageTitle: "Lumen Gate — 登入",
      themeLight: "淺色",
      themeDark: "深色",
      loginTitle: "歡迎回來",
      loginSubtitle: "登入以繼續使用你的工作區。",
      signupTitle: "建立帳號",
      signupSubtitle: "幾秒鐘即可啟用你的專屬空間。",
      fullNameLabel: "姓名",
      emailLabel: "電子郵件",
      passwordLabel: "密碼",
      createPasswordPlaceholder: "建立密碼（至少 6 個字元）",
      confirmPasswordLabel: "確認密碼",
      show: "顯示",
      hide: "隱藏",
      keepSignedIn: "保持登入狀態",
      forgotPassword: "忘記密碼？",
      signInBtn: "立即登入",
      signingInBtn: "登入中...",
      signUpBtn: "立即註冊",
      createAccountBtn: "建立帳號",
      creatingAccountBtn: "建立中...",
      fillDemoBtn: "填入測試帳號",
      mobileNewHere: "還沒有帳號？",
      mobileCreateLink: "建立新帳號",
      mobileHaveAccount: "已經有帳號了？",
      mobileSignInLink: "前往登入",
      panelNewTitle: "初次來到 Lumen？",
      panelNewDesc: "建立帳號即可同步專案、管理工作階段，隨時無縫接續你的工作。",
      panelBackTitle: "已經是成員？",
      panelBackDesc: "使用既有帳號登入，立即回到你目前的工作區。",
      sessionBadge: "已通過驗證",
      sessionWelcome: (name) => `歡迎回來，${name}`,
      sessionMeta: "已透過 HTTP-only Cookie 安全建立工作階段。",
      signOutBtn: "登出",
      deleteAccountBtn: "刪除帳號",
      confirmDeleteBtn: "再次點擊以確認刪除",
      toastAccountDeleted: "帳號已永久刪除",
      toastDeleteFailed: "無法刪除帳號。",
      forgotTitle: "重設你的密碼",
      forgotDesc: "請輸入與帳號關聯的電子郵件，我們將寄送重設連結給你。",
      cancelBtn: "取消",
      sendResetBtn: "寄送重設連結",
      strength: ["弱", "普通", "良好", "強"],
      toastDemoFilled: "已填入測試帳號，請點擊立即登入",
      toastMissingLogin: "請輸入電子郵件與密碼。",
      toastSignedIn: (name) => `已登入為 ${name}`,
      toastSignInFailed: "登入失敗，請檢查帳號密碼。",
      toastInvalidSignup: "請輸入姓名與有效的電子郵件。",
      toastShortPass: "密碼長度至少需要 6 個字元。",
      toastMismatchPass: "兩次輸入的密碼不一致。",
      toastCreated: "帳號建立成功並已登入",
      toastCreateFailed: "無法建立帳號。",
      toastSignedOut: "你已安全登出",
      toastInvalidEmail: "請輸入有效的電子郵件地址。",
      toastResetSent: "重設密碼指示已寄出",
      toastNetworkErr: "無法連線至伺服器。",
    },
    ja: {
      pageTitle: "Lumen Gate — ログイン",
      themeLight: "ライト",
      themeDark: "ダーク",
      loginTitle: "おかえりなさい",
      loginSubtitle: "ログインしてワークスペースを続けましょう。",
      signupTitle: "アカウント作成",
      signupSubtitle: "数秒でワークスペースを始められます。",
      fullNameLabel: "お名前",
      emailLabel: "メールアドレス",
      passwordLabel: "パスワード",
      createPasswordPlaceholder: "パスワード作成（6文字以上）",
      confirmPasswordLabel: "パスワード確認",
      show: "表示",
      hide: "非表示",
      keepSignedIn: "ログイン状態を保持",
      forgotPassword: "パスワードをお忘れですか？",
      signInBtn: "ログイン",
      signingInBtn: "ログイン中...",
      signUpBtn: "新規登録",
      createAccountBtn: "アカウント作成",
      creatingAccountBtn: "作成中...",
      fillDemoBtn: "デモアカウントを入力",
      mobileNewHere: "初めての方はこちら",
      mobileCreateLink: "アカウントを作成",
      mobileHaveAccount: "すでにアカウントをお持ちですか？",
      mobileSignInLink: "ログイン",
      panelNewTitle: "Lumenは初めてですか？",
      panelNewDesc: "アカウントを作成してプロジェクトを同期し、続きからすぐに再開できます。",
      panelBackTitle: "アカウントをお持ちの方",
      panelBackDesc: "認証情報でログインして、アクティブなワークスペースへ戻りましょう。",
      sessionBadge: "認証済みセッション",
      sessionWelcome: (name) => `ようこそ、${name} さん`,
      sessionMeta: "HTTP-only セッション Cookie で安全にログインしています。",
      signOutBtn: "ログアウト",
      deleteAccountBtn: "アカウント削除",
      confirmDeleteBtn: "もう一度押して削除",
      toastAccountDeleted: "アカウントを削除しました",
      toastDeleteFailed: "アカウントを削除できませんでした。",
      forgotTitle: "パスワードをリセット",
      forgotDesc: "アカウントに紐づくメールアドレスを入力するとリセットリンクを送信します。",
      cancelBtn: "キャンセル",
      sendResetBtn: "リセットリンクを送信",
      strength: ["弱い", "普通", "良好", "強力"],
      toastDemoFilled: "デモ情報を入力しました。ログインを押してください",
      toastMissingLogin: "メールアドレスとパスワードを入力してください。",
      toastSignedIn: (name) => `${name} としてログインしました`,
      toastSignInFailed: "ログインに失敗しました。",
      toastInvalidSignup: "お名前と有効なメールアドレスを入力してください。",
      toastShortPass: "パスワードは6文字以上で入力してください。",
      toastMismatchPass: "パスワードが一致しません。",
      toastCreated: "アカウントを作成しログインしました",
      toastCreateFailed: "アカウントを作成できませんでした。",
      toastSignedOut: "ログアウトしました",
      toastInvalidEmail: "有効なメールアドレスを入力してください。",
      toastResetSent: "パスワード再設定メールを送信しました",
      toastNetworkErr: "サーバーに接続できません。",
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
  const forgotForm = document.getElementById("forgotForm");
  const forgotModal = document.getElementById("forgotModal");
  const openForgotBtn = document.getElementById("openForgotBtn");
  const closeForgotBtn = document.getElementById("closeForgotBtn");
  const fillDemoBtn = document.getElementById("fillDemoBtn");

  const sessionView = document.getElementById("sessionView");
  const sessionAvatar = document.getElementById("sessionAvatar");
  const sessionName = document.getElementById("sessionName");
  const sessionEmail = document.getElementById("sessionEmail");
  const logoutBtn = document.getElementById("logoutBtn");
  const deleteAccountBtn = document.getElementById("deleteAccountBtn");
  const toastStack = document.getElementById("toastStack");
  const strengthMeter = document.getElementById("strengthMeter");
  const strengthFill = document.getElementById("strengthFill");
  const strengthLabel = document.getElementById("strengthLabel");
  const metaThemeColor = document.getElementById("metaThemeColor");
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

  let mode = "login"; // "login" => brand panel on right; "signup" => brand panel on left
  let isAnimating = false;
  let currentLang = localStorage.getItem("lumen_lang") || localStorage.getItem("lumen_site_lang") || "en";
  if (!I18N[currentLang]) currentLang = "en";
  let currentTheme = localStorage.getItem("lumen_theme") || "dark";
  if (currentTheme !== "light" && currentTheme !== "dark") currentTheme = "dark";
  let currentUser = null;

  const t = (key, ...args) => {
    const val = (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key];
    return typeof val === "function" ? val(...args) : val;
  };

  /* ========================================================================
     Liquid Glass Name Pill Switcher Controller (Zero-Thrash Elastic Glide)
     ======================================================================== */
  function createNamePillController(barEl, indicatorEl) {
    let stretchTimer = null;
    let settleTimer = null;
    let resizeRaf = null;
    const itemDeltaMap = new WeakMap();

    function getMetrics(itemEl) {
      const barRect = barEl.getBoundingClientRect();
      const itemRect = itemEl.getBoundingClientRect();
      return {
        left: itemRect.left - barRect.left - barEl.clientLeft,
        width: itemRect.width,
      };
    }

    function refreshMetrics() {
      const items = Array.from(barEl.querySelectorAll(".pill-item"));
      items.forEach((item) => {
        const label = item.querySelector(".pill-label");
        if (!label) {
          itemDeltaMap.set(item, 0);
          return;
        }
        const labelStyle = getComputedStyle(label);
        if (labelStyle.display === "none") {
          itemDeltaMap.set(item, 0);
          return;
        }
        const labelW = Math.ceil(label.scrollWidth);
        label.style.setProperty("--label-w", `${labelW}px`);
        // Active item adds labelW + gap(7px) + horizontal padding delta(6px)
        itemDeltaMap.set(item, labelW > 0 ? labelW + 13 : 0);
      });
    }

    function setIndicator(left, width, instant = false) {
      if (instant) {
        const prevTransition = indicatorEl.style.transition;
        indicatorEl.style.transition = "none";
        indicatorEl.style.transform = `translate3d(${left.toFixed(1)}px, 0, 0)`;
        indicatorEl.style.width = `${width.toFixed(1)}px`;
        void indicatorEl.offsetWidth;
        indicatorEl.style.transition = prevTransition;
      } else {
        indicatorEl.style.transform = `translate3d(${left.toFixed(1)}px, 0, 0)`;
        indicatorEl.style.width = `${width.toFixed(1)}px`;
      }
    }

    function snapToActive(animate = false) {
      clearTimeout(stretchTimer);
      clearTimeout(settleTimer);
      refreshMetrics();
      const active = barEl.querySelector(".pill-item.is-active");
      if (!active) return;
      const { left, width } = getMetrics(active);
      indicatorEl.classList.remove("is-stretching");
      setIndicator(left, width, !animate);
    }

    function selectItem(nextItem) {
      const items = Array.from(barEl.querySelectorAll(".pill-item"));
      const prevActive = barEl.querySelector(".pill-item.is-active");
      if (!nextItem || prevActive === nextItem) {
        snapToActive(true);
        return;
      }

      clearTimeout(stretchTimer);
      clearTimeout(settleTimer);

      const prevIdx = prevActive ? items.indexOf(prevActive) : -1;
      const targetIdx = items.indexOf(nextItem);
      const oldM = prevActive ? getMetrics(prevActive) : getMetrics(nextItem);
      const preNewM = getMetrics(nextItem);

      items.forEach((btn) => {
        const isTarget = btn === nextItem;
        btn.classList.toggle("is-active", isTarget);
        btn.setAttribute("aria-checked", String(isTarget));
      });

      const prevDelta = itemDeltaMap.get(prevActive) || 0;
      const targetDelta = itemDeltaMap.get(nextItem) || 0;
      const finalLeft =
        targetIdx > prevIdx
          ? Math.max(0, preNewM.left - prevDelta)
          : preNewM.left;
      const finalWidth = preNewM.width + targetDelta;

      // Phase 1: Brief elastic stretch bridging old -> final bounds
      const spanLeft = Math.min(oldM.left, finalLeft);
      const spanRight = Math.max(oldM.left + oldM.width, finalLeft + finalWidth);
      const stretchedWidth = Math.max(finalWidth, spanRight - spanLeft);

      indicatorEl.classList.add("is-stretching");
      setIndicator(spanLeft, stretchedWidth, false);

      // Phase 2: Single smooth spring contraction onto exact target
      stretchTimer = setTimeout(() => {
        indicatorEl.classList.remove("is-stretching");
        setIndicator(finalLeft, finalWidth, false);
      }, 95);

      // Silent sub-pixel verification once transitions settle
      settleTimer = setTimeout(() => {
        const actual = getMetrics(nextItem);
        if (
          Math.abs(actual.left - finalLeft) > 0.8 ||
          Math.abs(actual.width - finalWidth) > 0.8
        ) {
          setIndicator(actual.left, actual.width, false);
        }
      }, 310);
    }

    const scheduleSnap = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = null;
        snapToActive(false);
      });
    };

    window.addEventListener("resize", scheduleSnap, { passive: true });
    window.addEventListener("orientationchange", () => {
      setTimeout(() => snapToActive(false), 140);
    }, { passive: true });

    refreshMetrics();
    return { selectItem, snapToActive, refreshMetrics };
  }

  const langPillCtrl = createNamePillController(langSwitcher, langPillIndicator);
  const themePillCtrl = createNamePillController(themeSwitcher, themePillIndicator);

  /* ========================================================================
     Theme Switching (Name Pill + Source 4 Circular View Transition Wipe)
     ======================================================================== */
  function applyTheme(nextTheme, sourceEl, withTransition = true) {
    currentTheme = nextTheme;
    localStorage.setItem("lumen_theme", currentTheme);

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
      if (metaThemeColor) {
        metaThemeColor.setAttribute("content", currentTheme === "light" ? "#e9effb" : "#070b16");
      }
    };

    if (withTransition && typeof document.startViewTransition === "function" && sourceEl) {
      const rect = sourceEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      document.documentElement.style.setProperty("--wipe-x", `${cx.toFixed(1)}px`);
      document.documentElement.style.setProperty("--wipe-y", `${cy.toFixed(1)}px`);
      document.startViewTransition(commit);
    } else {
      commit();
    }
  }

  themeSwitcher.querySelectorAll(".pill-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.themeValue;
      if (next !== currentTheme) {
        applyTheme(next, btn, true);
      }
    });
  });

  /* ========================================================================
     Language Switching (EN / 繁體中文 / 日本語)
     ======================================================================== */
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
    localStorage.setItem("lumen_site_lang", currentLang);
    document.documentElement.lang = currentLang;
    document.title = t("pageTitle");

    // Standard text nodes
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (el._labelTimer) {
        clearTimeout(el._labelTimer);
        el._labelTimer = null;
      }
      el.classList.remove("is-exiting", "is-entering");
      el.textContent = t(el.dataset.i18n);
    });

    // Placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    // Masked headings (re-split for Source 9 masked rise)
    document.querySelectorAll("[data-i18n-masked]").forEach((el) => {
      splitMaskedHeading(el, t(el.dataset.i18nMasked));
    });

    syncPasswordToggleLabels();

    // Update live password strength label if non-empty
    const signupPass = document.getElementById("signupPassword");
    if (signupPass && signupPass.value) {
      updatePasswordStrength(signupPass.value);
    }

    // Update authenticated session heading if visible
    if (currentUser) {
      splitMaskedHeading(sessionName, t("sessionWelcome", currentUser.name));
    }

    // Update Language Name Pill indicator
    langPillCtrl.refreshMetrics();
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

    // Re-fit Theme Name Pill since Light/Dark label width changed
    requestAnimationFrame(() => themePillCtrl.snapToActive(false));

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
      if (nextLang !== currentLang) {
        applyLanguage(nextLang, true);
      }
    });
  });

  /* ========================================================================
     Login Text Masked-Rise & Stagger Transition (Source 9)
     ======================================================================== */
  function splitMaskedHeading(el, text) {
    const content = text !== undefined ? text : el.textContent;
    if (el.dataset.maskedRendered === content && el.querySelector(".mask-char")) {
      return;
    }
    el.dataset.maskedRendered = content;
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

    // Cancel any in-flight label swap so fast responses never get overwritten by a stale timer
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
     Selecting Textbox & Smooth Liquid Typing Motion
     Uses damped rAF interpolation (clamped dt <= 0.033s) — zero keyframe stutter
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
        if (input.type === "password") {
          return Array.from({ length: val.length }, () => "•");
        }
        return [...val];
      }

      function syncMirrorVisibility() {
        if (!mirror || isTouchDevice) {
          field.classList.remove("has-mirror");
          return;
        }
        const hasSelection =
          document.activeElement === input &&
          typeof input.selectionStart === "number" &&
          typeof input.selectionEnd === "number" &&
          input.selectionStart !== input.selectionEnd;
        const shouldMirror = !isComposing && !hasSelection && input.value.length > 0;
        field.classList.toggle("has-mirror", shouldMirror);
      }

      function syncMirrorScroll() {
        if (mirror) {
          mirror.scrollLeft = input.scrollLeft;
        }
      }

      function renderTextMirror(animateAll = false) {
        if (!mirror) return;
        const chars = getDisplayChars();
        const isPassDots = input.type === "password";

        if (chars.length === 0) {
          if (mirror.firstChild) mirror.textContent = "";
          prevDisplay = "";
          syncMirrorVisibility();
          syncMirrorScroll();
          return;
        }

        const prevChars = [...prevDisplay];
        // Find common prefix and suffix to identify newly inserted characters cleanly
        let prefix = 0;
        while (
          prefix < prevChars.length &&
          prefix < chars.length &&
          prevChars[prefix] === chars[prefix]
        ) {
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

        const canPatchInPlace = !animateAll && mirror.childElementCount === prevChars.length;
        if (canPatchInPlace) {
          const removeCount = prevChars.length - prefix - suffix;
          const insertStart = prefix;
          const insertEnd = chars.length - suffix;
          const insertedCount = Math.max(0, insertEnd - insertStart);

          if (removeCount === 0 && insertedCount === 0) {
            syncMirrorVisibility();
            syncMirrorScroll();
            return;
          }

          for (let r = 0; r < removeCount; r++) {
            const node = mirror.children[prefix];
            if (node) node.remove();
          }

          if (insertedCount > 0) {
            const frag = document.createDocumentFragment();
            const baseClass = "typed-char" + (isPassDots ? " is-dot" : "") + " is-new";
            for (let idx = insertStart; idx < insertEnd; idx++) {
              const span = document.createElement("span");
              span.className = baseClass;
              if (insertedCount > 1) {
                span.style.setProperty("--cd", `${Math.min((idx - insertStart) * 16, 180)}ms`);
              }
              span.textContent = chars[idx];
              frag.appendChild(span);
            }
            mirror.insertBefore(frag, mirror.children[prefix] || null);
          }
        } else {
          const frag = document.createDocumentFragment();
          const insertedCount = chars.length;
          const baseClass = "typed-char" + (isPassDots ? " is-dot" : "") + " is-new";
          for (let idx = 0; idx < chars.length; idx++) {
            const span = document.createElement("span");
            span.className = baseClass;
            if (insertedCount > 1) {
              span.style.setProperty("--cd", `${Math.min(idx * 16, 180)}ms`);
            }
            span.textContent = chars[idx];
            frag.appendChild(span);
          }
          mirror.textContent = "";
          mirror.appendChild(frag);
        }

        prevDisplay = chars.join("");
        syncMirrorVisibility();
        syncMirrorScroll();
      }

      // Expose mirror refresh hook for password Show/Hide and form reset
      field._refreshMirror = (animateAll = false) => {
        renderTextMirror(animateAll);
      };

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
        decayTimer = setTimeout(() => {
          targetEnergy = 0;
        }, 420);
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
        if (!isComposing) {
          renderTextMirror(false);
        }

        targetEnergy = Math.min(1, Math.max(targetEnergy + 0.32, 0.65));
        targetCaretX = estimateCaretPercent();

        clearTimeout(decayTimer);
        decayTimer = setTimeout(() => {
          targetEnergy = 0;
        }, 520);

        ensureTick();
      });

      input.addEventListener("scroll", syncMirrorScroll);
      input.addEventListener("select", syncMirrorVisibility);
      input.addEventListener("pointerup", () => {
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
     Source 6 Liquid Wave Panel Switch (Precomputed LUTs + Zero-Alloc Hot Path)
     ======================================================================== */
  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const easeInOutCubic = (tVal) =>
    tVal < 0.5 ? 4 * tVal * tVal * tVal : 1 - Math.pow(-2 * tVal + 2, 3) / 2;

  const WAVE_REST_EDGE_RIGHT = SVG_W * 0.49;
  const WAVE_REST_EDGE_LEFT = SVG_W * 0.51;
  const WAVE_REST_BULGE = 34;
  const WAVE_LEAD = 0.28;
  const WAVE_NY_PI = new Float64Array(ROWS + 1);
  const WAVE_CENTER_ARCH = new Float64Array(ROWS + 1);
  const WAVE_REST_X_RIGHT = new Float64Array(ROWS + 1);
  const WAVE_REST_X_LEFT = new Float64Array(ROWS + 1);
  const WAVE_Y_STR = new Array(ROWS + 1);
  const WAVE_PARTS = new Array(ROWS + 2);

  for (let i = 0; i <= ROWS; i++) {
    const ny = i / ROWS;
    const nyPi = ny * Math.PI;
    const arch = Math.sin(nyPi);
    WAVE_NY_PI[i] = nyPi;
    WAVE_CENTER_ARCH[i] = arch;
    WAVE_REST_X_RIGHT[i] = WAVE_REST_EDGE_RIGHT - arch * WAVE_REST_BULGE;
    WAVE_REST_X_LEFT[i] = WAVE_REST_EDGE_LEFT + arch * WAVE_REST_BULGE;
    WAVE_Y_STR[i] = (ny * SVG_H).toFixed(1);
  }

  function buildWavePath(side, progress, phase) {
    const isRight = side === "right";
    const restXs = isRight ? WAVE_REST_X_RIGHT : WAVE_REST_X_LEFT;
    const leadScale = 1 + WAVE_LEAD;

    for (let i = 0; i <= ROWS; i++) {
      const raw = (Math.sin(WAVE_NY_PI[i] + phase) + 1) * 0.5;
      const offset = clamp01(0.62 * WAVE_CENTER_ARCH[i] + 0.38 * raw);
      const localP = clamp01(progress * leadScale - (1 - offset) * WAVE_LEAD);
      const eased = easeInOutCubic(localP);
      const dynamicBulge = WAVE_REST_BULGE * (1 - eased) + Math.sin(eased * Math.PI) * 95 * offset;
      const restX = restXs[i];

      let x = isRight
        ? restX * (1 - eased) - dynamicBulge * eased
        : restX + (SVG_W - restX) * eased + dynamicBulge * eased;
      if (x < -4) x = -4;
      else if (x > SVG_W + 4) x = SVG_W + 4;

      if (i === 0) {
        WAVE_PARTS[0] = isRight
          ? `M ${SVG_W} 0 L ${x.toFixed(1)} 0`
          : `M 0 0 L ${x.toFixed(1)} 0`;
      } else {
        WAVE_PARTS[i] = ` L ${x.toFixed(1)} ${WAVE_Y_STR[i]}`;
      }
    }

    WAVE_PARTS[ROWS + 1] = isRight ? ` L ${SVG_W} ${SVG_H} Z` : ` L 0 ${SVG_H} Z`;
    return WAVE_PARTS.join("");
  }

  const RESTING_WAVE_RIGHT = buildWavePath("right", 0, 0);
  const RESTING_WAVE_LEFT = buildWavePath("left", 0, 0);

  function setRestingWave(currentMode) {
    const isRight = currentMode === "login";
    wavePath.setAttribute("d", isRight ? RESTING_WAVE_RIGHT : RESTING_WAVE_LEFT);
    brandDecor.setAttribute("transform", isRight ? "translate(0 0)" : "translate(-460 0)");
  }

  function syncAria(currentMode) {
    const isLogin = currentMode === "login";
    loginSlot.setAttribute("aria-hidden", String(!isLogin));
    signupSlot.setAttribute("aria-hidden", String(isLogin));
    brandOverlayRight.setAttribute("aria-hidden", String(!isLogin));
    brandOverlayLeft.setAttribute("aria-hidden", String(isLogin));
  }

  function switchMode() {
    if (isAnimating) return;

    const nextMode = mode === "login" ? "signup" : "login";

    if (window.matchMedia("(max-width: 860px)").matches) {
      mode = nextMode;
      authCard.dataset.mode = mode;
      syncAria(mode);
      playPanelTextReveal(mode);
      return;
    }

    isAnimating = true;
    authCard.classList.add("is-waving");
    [loginSlot, signupSlot, brandOverlayRight, brandOverlayLeft].forEach((c) =>
      c.classList.remove("is-text-visible")
    );

    const fromSide = mode === "login" ? "right" : "left";
    const toSide = nextMode === "login" ? "right" : "left";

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
        mode = nextMode;
        authCard.dataset.mode = mode;
        syncAria(mode);
      }

      const retreatP = clamp01((elapsed - expandMs) / retreatMs);
      const remainingCover = 1 - retreatP;
      wavePath.setAttribute("d", buildWavePath(toSide, remainingCover, retreatPhase));
      const decorX = toSide === "right" ? -230 * (1 - easeInOutCubic(retreatP)) : -230 - 230 * easeInOutCubic(retreatP);
      brandDecor.setAttribute("transform", `translate(${decorX.toFixed(1)} 0)`);

      if (!textRevealed && retreatP >= 0.45) {
        textRevealed = true;
        authCard.classList.remove("is-waving");
        playPanelTextReveal(mode);
      }

      if (elapsed < totalMs) {
        requestAnimationFrame(frame);
      } else {
        setRestingWave(mode);
        authCard.classList.remove("is-waving");
        if (!textRevealed) playPanelTextReveal(mode);
        isAnimating = false;
      }
    }

    requestAnimationFrame(frame);
  }

  /* ========================================================================
     Toasts, Session View, Forms & Modal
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
    // Immediately purge any already-leaving toasts so no more than 2 ever appear
    toastStack.querySelectorAll('.toast[data-leaving="true"]').forEach((el) => {
      clearTimeout(el._removeTimer);
      el.remove();
    });

    // If 2 active messages are already shown, dismiss the oldest as the new one appears
    const activeToasts = Array.from(toastStack.querySelectorAll('.toast:not([data-leaving="true"])'));
    while (activeToasts.length >= MAX_TOASTS) {
      const oldest = activeToasts.shift();
      dismissToast(oldest, true);
    }

    const toast = document.createElement("div");
    toast.className = `toast ${type === "error" ? "toast--error" : ""}`;
    toast.innerHTML = `<span class="toast-dot"></span><span></span>`;
    toast.querySelector("span:last-child").textContent = message;
    toastStack.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("is-visible"));

    toast._dismissTimer = setTimeout(() => {
      dismissToast(toast, false);
    }, 3200);
  }

  function showSession(user) {
    currentUser = user;
    const initial = (user.name || user.email || "U").trim().charAt(0).toUpperCase();
    sessionAvatar.textContent = initial;
    splitMaskedHeading(sessionName, t("sessionWelcome", user.name));
    sessionEmail.textContent = user.email;
    sessionView.classList.remove("is-text-visible");
    sessionView.classList.add("is-visible");
    sessionView.setAttribute("aria-hidden", "false");
    void sessionView.offsetWidth;
    requestAnimationFrame(() => sessionView.classList.add("is-text-visible"));
  }

  function hideSession() {
    currentUser = null;
    sessionView.classList.remove("is-visible", "is-text-visible");
    sessionView.setAttribute("aria-hidden", "true");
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

  // Password text Show/Hide toggles (Source 6) with smooth wave text reveal
  document.querySelectorAll(".toggle-password").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.target);
      const revealing = target.type === "password";
      target.type = revealing ? "text" : "password";
      btn.textContent = revealing ? t("hide") : t("show");
      btn.setAttribute("aria-pressed", String(revealing));
      const field = target.closest(".field");
      if (field && field._refreshMirror) {
        field._refreshMirror(true);
      }
    });
  });

  // Animated Demo Autofill
  let demoTypingToken = 0;
  function typeIntoInput(input, text, token, speedMs = 28) {
    return new Promise((resolve) => {
      input.value = "";
      input.focus();
      let i = 0;
      function step() {
        if (token !== demoTypingToken) return resolve(false);
        if (i < text.length) {
          input.value += text[i++];
          input.dispatchEvent(new Event("input", { bubbles: true }));
          setTimeout(step, speedMs);
        } else {
          input.blur();
          resolve(true);
        }
      }
      step();
    });
  }

  fillDemoBtn.addEventListener("click", async () => {
    const token = ++demoTypingToken;
    const emailInput = document.getElementById("loginEmail");
    const passInput = document.getElementById("loginPassword");
    const ok = await typeIntoInput(emailInput, "demo@lumen.io", token, 36);
    if (!ok) return;
    const ok2 = await typeIntoInput(passInput, "demo1234", token, 40);
    if (!ok2) return;
    showToast(t("toastDemoFilled"));
  });

  // Login submit
  /* ========================================================================
     Smart API Client with Static-Host (GitHub Pages) Sandbox Fallback
     ======================================================================== */
  const DEMO_USERS_KEY = "lumen_demo_users_v1";
  const DEMO_SESSION_KEY = "lumen_demo_session_v1";

  function loadDemoUsers() {
    try {
      const raw = localStorage.getItem(DEMO_USERS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") return parsed;
      }
    } catch {}
    const seeded = {
      "demo@lumen.io": {
        name: "Demo User",
        email: "demo@lumen.io",
        password: "demo1234",
      },
    };
    saveDemoUsers(seeded);
    return seeded;
  }

  function saveDemoUsers(users) {
    try {
      localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users));
    } catch {}
  }

  function getDemoSessionEmail() {
    try {
      return localStorage.getItem(DEMO_SESSION_KEY) || "";
    } catch {
      return "";
    }
  }

  function setDemoSessionEmail(email) {
    try {
      if (email) localStorage.setItem(DEMO_SESSION_KEY, email);
      else localStorage.removeItem(DEMO_SESSION_KEY);
    } catch {}
  }

  function runStaticDemoApi(endpoint, body = {}) {
    const users = loadDemoUsers();
    if (endpoint === "/api/me") {
      const email = getDemoSessionEmail();
      const user = email ? users[email] : null;
      if (!user) return { ok: false, status: 401, data: { error: "Not authenticated" } };
      return { ok: true, status: 200, data: { user: { name: user.name, email: user.email } } };
    }

    if (endpoint === "/api/login") {
      const email = String(body.email || "").trim().toLowerCase();
      const password = String(body.password || "");
      const user = users[email];
      if (!user || user.password !== password) {
        return { ok: false, status: 401, data: { error: "Invalid email or password." } };
      }
      setDemoSessionEmail(email);
      return { ok: true, status: 200, data: { user: { name: user.name, email: user.email } } };
    }

    if (endpoint === "/api/signup") {
      const name = String(body.name || "").trim();
      const email = String(body.email || "").trim().toLowerCase();
      const password = String(body.password || "");
      if (!name || !email || !email.includes("@")) {
        return { ok: false, status: 400, data: { error: "Valid name and email are required." } };
      }
      if (password.length < 6) {
        return { ok: false, status: 400, data: { error: "Password must be at least 6 characters." } };
      }
      if (users[email]) {
        return { ok: false, status: 409, data: { error: "An account with this email already exists." } };
      }
      users[email] = { name, email, password };
      saveDemoUsers(users);
      setDemoSessionEmail(email);
      return { ok: true, status: 201, data: { user: { name, email } } };
    }

    if (endpoint === "/api/logout") {
      setDemoSessionEmail("");
      return { ok: true, status: 200, data: { ok: true } };
    }

    if (endpoint === "/api/delete-account") {
      const email = getDemoSessionEmail();
      if (!email || !users[email]) {
        return { ok: false, status: 401, data: { error: "Not authenticated" } };
      }
      delete users[email];
      saveDemoUsers(users);
      setDemoSessionEmail("");
      return { ok: true, status: 200, data: { ok: true, deleted: email } };
    }

    if (endpoint === "/api/forgot-password") {
      return { ok: true, status: 200, data: { ok: true } };
    }

    return { ok: false, status: 404, data: { error: "Not found" } };
  }

  async function apiRequest(endpoint, { method = "GET", body = null } = {}) {
    const isStaticHost =
      window.location.protocol === "file:" ||
      /github\.io$|netlify\.app$|pages\.dev$|vercel\.app$/i.test(window.location.hostname);

    if (isStaticHost) {
      return runStaticDemoApi(endpoint, body || {});
    }

    try {
      const init = { method };
      if (body !== null) {
        init.headers = { "Content-Type": "application/json" };
        init.body = JSON.stringify(body);
      }
      const res = await fetch(endpoint, init);
      const ct = res.headers.get("content-type") || "";
      if (!ct.includes("application/json")) {
        // Static server returned HTML 404/405 -> seamlessly use browser demo sandbox
        return runStaticDemoApi(endpoint, body || {});
      }
      const data = await res.json();
      return { ok: res.ok, status: res.status, data };
    } catch {
      return runStaticDemoApi(endpoint, body || {});
    }
  }

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const emailEl = document.getElementById("loginEmail");
    const passEl = document.getElementById("loginPassword");
    const submitBtn = document.getElementById("loginSubmit");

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

    try {
      const { ok, data } = await apiRequest("/api/login", {
        method: "POST",
        body: { email, password },
      });
      if (!ok) {
        showToast(data.error || t("toastSignInFailed"), "error");
        return;
      }
      showToast(t("toastSignedIn", data.user.name));
      showSession(data.user);
    } catch {
      showToast(t("toastNetworkErr"), "error");
    } finally {
      submitBtn.disabled = false;
      setButtonLabel(submitBtn, t("signInBtn"));
    }
  });

  // Signup submit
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

    try {
      const { ok, data } = await apiRequest("/api/signup", {
        method: "POST",
        body: { name, email, password },
      });
      if (!ok) {
        showToast(data.error || t("toastCreateFailed"), "error");
        return;
      }
      signupForm.reset();
      signupForm.querySelectorAll(".field").forEach((f) => {
        f.classList.remove("has-value");
        if (f._refreshMirror) f._refreshMirror(false);
      });
      updatePasswordStrength("");
      showToast(t("toastCreated"));
      showSession(data.user);
    } catch {
      showToast(t("toastNetworkErr"), "error");
    } finally {
      submitBtn.disabled = false;
      setButtonLabel(submitBtn, t("createAccountBtn"));
    }
  });

  // Logout
  logoutBtn.addEventListener("click", async () => {
    disarmDeleteBtn();
    try {
      await apiRequest("/api/logout", { method: "POST" });
    } finally {
      hideSession();
      showToast(t("toastSignedOut"));
    }
  });

  // Two-click liquid Delete Account button (no ugly browser alert dialog)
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
      deleteAccountBtn.disabled = true;
      try {
        const { ok, data } = await apiRequest("/api/delete-account", { method: "POST" });
        if (!ok) {
          showToast(data.error || t("toastDeleteFailed"), "error");
          return;
        }
        hideSession();
        showToast(t("toastAccountDeleted"));
      } catch {
        showToast(t("toastNetworkErr"), "error");
      } finally {
        deleteAccountBtn.disabled = false;
      }
    });
  }

  // Forgot Password Modal
  function openForgotModal() {
    forgotModal.classList.add("is-open");
    forgotModal.setAttribute("aria-hidden", "false");
    setTimeout(() => document.getElementById("forgotEmail").focus(), 60);
  }

  function closeForgotModal() {
    forgotModal.classList.remove("is-open");
    forgotModal.setAttribute("aria-hidden", "true");
  }

  openForgotBtn.addEventListener("click", openForgotModal);
  closeForgotBtn.addEventListener("click", closeForgotModal);
  forgotModal.addEventListener("click", (e) => {
    if (e.target === forgotModal) closeForgotModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && forgotModal.classList.contains("is-open")) {
      closeForgotModal();
    }
  });

  forgotForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const emailEl = document.getElementById("forgotEmail");
    const email = emailEl.value.trim();
    markInvalid(emailEl, !email || !email.includes("@"));
    if (!email || !email.includes("@")) {
      showToast(t("toastInvalidEmail"), "error");
      return;
    }

    try {
      await apiRequest("/api/forgot-password", {
        method: "POST",
        body: { email },
      });
      closeForgotModal();
      forgotForm.reset();
      forgotForm.querySelectorAll(".field").forEach((f) => {
        f.classList.remove("has-value");
        if (f._refreshMirror) f._refreshMirror(false);
      });
      showToast(t("toastResetSent"));
    } catch {
      showToast(t("toastNetworkErr"), "error");
    }
  });

  /* ========================================================================
     Bootstrap
     ======================================================================== */
  initMaskedAndStagger();
  initFieldAnimations();
  applyTheme(currentTheme, null, false);
  applyLanguage(currentLang, false);
  setRestingWave(mode);
  syncAria(mode);
  playPanelTextReveal(mode);

  // Snap Name Pill indicators after layout & fonts settle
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

  apiRequest("/api/me")
    .then(({ ok, data }) => {
      if (ok && data && data.user) showSession(data.user);
    })
    .catch(() => {});
})();
