(() => {
  "use strict";

  const I18N = {
    en: {
      pageTitle: "Lumen Gate — Liquid Glass Firewall for Google Chrome",
      skipToContent: "Skip to content",
      navOverview: "Overview",
      navFeatures: "Features",
      navSecurity: "Security",
      navSetup: "Setup",
      themeLight: "Light",
      themeDark: "Dark",
      heroBadge: "Manifest V3 • 100% Offline Privacy",
      heroTitle: "Borderless Liquid Glass Firewall for Chrome.",
      heroSubtitle:
        "Lumen Gate locks Google Chrome behind a silky Liquid Glass gate with PBKDF2-HMAC-SHA256 authentication, offline Google Authenticator TOTP recovery, zero-refresh tab preservation, and smart inactivity countdowns.",
      heroCtaInstall: "Get Started",
      heroCtaDemo: "Try Live Demo",
      heroCtaExplore: "Explore Features",
      metricPbkdf: "PBKDF2-SHA256",
      metricZeroRefresh: "Tab Refresh on Unlock",
      metricOffline: "Offline TOTP & QR",
      previewLocked: "CHROME LOCKED",
      previewUnlocked: "CHROME UNLOCKED",
      previewTryUnlock: "Simulate Unlock",
      previewTryLock: "Lock Preview",
      previewCardTitle: "Unlock Chrome",
      previewCardBtn: "Sign In & Unlock",
      previewPanelTitle: "Chrome Protected",
      previewPanelDesc: "Borderless fullscreen • Alt+Tab & Ctrl+N blocked",
      previewCountdownTitle: "Auto-locking soon",
      previewZeroRefreshNote: "Original tabs stay alive — zero refresh on unlock",
      floatTitle: "Zero Cloud Needed",
      floatSub: "Local salted vault + offline QR",
      scrollExplore: "Scroll to explore",
      featKicker: "CORE CAPABILITIES",
      featTitle: "Crafted like glass. Built like a vault.",
      featDesc:
        "Every interaction blends tactile Liquid Glass aesthetics with hardened browser firewall engineering.",
      bento1Title: "Borderless Fullscreen Gate",
      bento1Desc:
        "Launches a dedicated chromeless popup window on tick 0 with zero address bar, zero tabs, and instant blocking of Ctrl+N, Ctrl+T, Alt+Tab peeking, and right-click menus.",
      bento2Title: "Zero-Refresh Unlock",
      bento2Desc:
        "Minimizes your open Chrome windows in place behind a blank Lumen Gate shield tab — videos, drafts, and scroll positions resume instantly without reloading.",
      bento3Title: "100% Offline Authenticator",
      bento3Desc:
        "Built-in RFC 6238 TOTP verifier and ISO/IEC 18004 QR SVG encoder. Reset forgotten passwords securely via Google Authenticator with zero cloud servers.",
      bento4Title: "Inactivity Auto-Lock & Countdown",
      bento4Desc:
        "Set any idle timer (1m–1440m). Shortly before locking, a live ticking badge and Liquid Glass popup countdown appear in the extension bar with a Stay Unlocked button.",
      bento5Title: "Smart Soft-Lock & Windows Guard",
      bento5Desc:
        "Choose whether Chrome locks on every close. On manual or timer locks, Esc/F1–F12 minimize safely instead of terminating, and the optional per-user Windows Native Messaging Guard protects even the Home Page from taskbar closes.",
      secKicker: "SECURITY ARCHITECTURE",
      secTitle: "Defense in depth, all on your device.",
      secDesc: "Scroll through the four security layers protecting your browser session.",
      layer1Name: "PBKDF2-HMAC-SHA256",
      layer1Sub: "120,000 iterations • 16-byte random salt",
      layer2Name: "5-Attempt Brute-Force Lockout",
      layer2Sub: "Persistent 30s timer • constant-time compare",
      layer3Name: "Offline RFC 6238 TOTP",
      layer3Sub: "Single-use 2-min reset token • local QR SVG",
      layer4Name: "Multi-Layer Firewall & Guard",
      layer4Sub: "Survivor guard • beforeunload • HKCU native host",
      story1Title: "Passwords never stored in plaintext",
      story1Desc:
        "Every account password is derived via Web Crypto PBKDF2-HMAC-SHA256 with 120,000 iterations and a unique cryptographic 16-byte salt, compared in constant time so credentials never leave your local Chrome profile.",
      story2Title: "Persistent lockout across restarts",
      story2Desc:
        "Both password login and Authenticator verification share a persistent 5-attempt counter stored in local storage. Hitting 5 failures triggers a 30-second cooldown that survives browser restarts.",
      story3Title: "Zero-cloud Google Authenticator recovery",
      story3Desc:
        "Scan an offline SVG QR code generated locally in your browser. When you forget your password, verify a 6-digit TOTP code right inside the Liquid Glass panel to reset your password safely—no EmailJS, no OAuth, no third-party servers.",
      story4Title: "Hardened against sneaky exits & peeking",
      story4Desc:
        "Blocks unauthorized new windows and tabs, snaps back automatically if a beforeunload dialog is cancelled, preserves your real tabs behind a blank shield page, and pairs with an optional Windows Native Messaging host to guard even the Home Page.",
      setupKicker: "QUICK INSTALL",
      setupTitle: "Up and locked in under a minute.",
      setupDesc: "Zero build tools, zero cloud setup — load straight into Google Chrome.",
      step1Title: "Clone Lumen Gate",
      step1Desc:
        "Download the repository containing the Manifest V3 extension and optional Windows Guard helper.",
      step2Title: "Load Unpacked in Chrome",
      step2Desc:
        "Open chrome://extensions, enable Developer mode, click Load unpacked, and select the chrome-extension/ folder.",
      step3Title: "Save Account & Configure Settings",
      step3Desc:
        "Create your first username, Gmail, and password. Open Manage Account to bind offline Google Authenticator and tune Lock-on-Close or your Inactivity Auto-Lock timer.",
      step4Title: "Optional: Enable Windows Taskbar Guard",
      step4Desc:
        "Register the per-user Native Messaging host (no admin rights needed) to protect Chrome from taskbar closing even on the Home Page.",
      copyBtn: "Copy",
      copiedBtn: "Copied",
      downloadZipBtn: "Download ZIP",
      copiedToast: "Copied to clipboard",
      copyFailedToast: "Unable to copy — please copy manually",
      ctaTitle: "Ready to protect your browser?",
      ctaDesc:
        "Experience the Liquid Glass login demo or grab the Chrome extension source directly from GitHub.",
      ctaDemo: "Open Live Login Demo",
      ctaDownload: "Download Extension ZIP",
      ctaGithub: "View on GitHub",
      backToTopLabel: "Back to top",
      footerNote:
        "100% Offline Liquid Glass Chrome Firewall • Built with zero external dependencies",
    },

    "zh-TW": {
      pageTitle: "Lumen Gate — Google Chrome 液態玻璃防火牆",
      skipToContent: "跳至主要內容",
      navOverview: "總覽",
      navFeatures: "核心功能",
      navSecurity: "安全架構",
      navSetup: "快速安裝",
      themeLight: "淺色",
      themeDark: "深色",
      heroBadge: "Manifest V3 • 100% 離線隱私保護",
      heroTitle: "為 Chrome 打造的無邊框液態玻璃防火牆。",
      heroSubtitle:
        "Lumen Gate 以流暢的液態玻璃介面守護 Google Chrome，結合 PBKDF2-HMAC-SHA256 加密驗證、離線 Google Authenticator TOTP 密碼重設、解鎖零重整分頁保留與智慧閒置倒數鎖定。",
      heroCtaInstall: "立即開始",
      heroCtaDemo: "體驗線上示範",
      heroCtaExplore: "探索功能",
      metricPbkdf: "PBKDF2-SHA256 迭代",
      metricZeroRefresh: "解鎖免重整分頁",
      metricOffline: "完全離線 TOTP 與 QR",
      previewLocked: "CHROME 已鎖定",
      previewUnlocked: "CHROME 已解鎖",
      previewTryUnlock: "模擬解鎖",
      previewTryLock: "重新鎖定",
      previewCardTitle: "解鎖 Chrome",
      previewCardBtn: "登入並解鎖",
      previewPanelTitle: "Chrome 防護中",
      previewPanelDesc: "無邊框全螢幕 • 封鎖 Alt+Tab 與 Ctrl+N",
      previewCountdownTitle: "即將自動鎖定",
      previewZeroRefreshNote: "原本分頁完整保留，解鎖後無需重新整理",
      floatTitle: "無需任何雲端服務",
      floatSub: "本機加鹽保險庫 + 離線 QR 產生",
      scrollExplore: "向下捲動探索",
      featKicker: "核心功能",
      featTitle: "玻璃般清透，金庫般堅固。",
      featDesc: "每一處互動都將細膩的液態玻璃美學與嚴謹的瀏覽器防火牆機制融為一體。",
      bento1Title: "無邊框全螢幕鎖定閘門",
      bento1Desc:
        "啟動瞬間零延遲彈出專屬無框視窗，無網址列、無分頁列，即時攔截 Ctrl+N、Ctrl+T、切窗窺視與右鍵選單。",
      bento2Title: "解鎖零重整保留現場",
      bento2Desc:
        "鎖定時將原本 Chrome 視窗原地最小化並以空白 Lumen Gate 防護頁遮罩，解鎖後影片進度、表單草稿與捲動位置立即恢復。",
      bento3Title: "100% 離線驗證器救援",
      bento3Desc:
        "內建 RFC 6238 TOTP 驗證與 ISO/IEC 18004 QR SVG 編碼器，不需任何雲端伺服器即可透過 Google Authenticator 安全重設忘記的密碼。",
      bento4Title: "閒置自動鎖定與擴充列倒數",
      bento4Desc:
        "自由設定閒置時間（1–1440 分鐘）。即將鎖定前，擴充功能列會亮起即時倒數徽章並彈出液態玻璃提醒視窗，可一鍵延長解鎖。",
      bento5Title: "智慧軟鎖定與 Windows 防護",
      bento5Desc:
        "可自訂關閉 Chrome 時是否自動鎖定；手動或計時鎖定時按 Esc / F1–F12 只會安全最小化，搭配選配的 Windows 原生防護主機，連首頁也能抵擋工作列關閉。",
      secKicker: "安全架構",
      secTitle: "四層縱深防禦，全程留在你的裝置。",
      secDesc: "向下捲動，逐層檢視守護瀏覽器連線的四道安全防線。",
      layer1Name: "PBKDF2-HMAC-SHA256",
      layer1Sub: "120,000 次迭代 • 16-byte 隨機鹽值",
      layer2Name: "5 次暴力破解鎖定",
      layer2Sub: "重啟仍生效的 30 秒冷卻 • 恆定時間比對",
      layer3Name: "離線 RFC 6238 TOTP",
      layer3Sub: "單次 2 分鐘重設權杖 • 本機 QR SVG",
      layer4Name: "多層防火牆與防護主機",
      layer4Sub: "存活守護 • beforeunload • HKCU 原生主機",
      story1Title: "密碼絕不以明文儲存",
      story1Desc:
        "每組密碼皆使用 Web Crypto PBKDF2-HMAC-SHA256 搭配 120,000 次迭代與 16-byte 隨機鹽值衍生雜湊，並以恆定時間比對，憑證永不離開本機 Chrome 設定檔。",
      story2Title: "跨重啟持續生效的暴力破解防禦",
      story2Desc:
        "密碼登入與驗證器驗證共用本機持久化的 5 次失敗計數器。連續錯誤 5 次即觸發 30 秒鎖定冷卻，即使重新啟動瀏覽器也無法繞過。",
      story3Title: "零雲端 Google Authenticator 密碼重設",
      story3Desc:
        "直接掃描瀏覽器本機生成的離線 SVG QR Code。忘記密碼時在液態玻璃介面中輸入 6 位數動態驗證碼即可重設密碼，無需 EmailJS、OAuth 或任何第三方伺服器。",
      story4Title: "嚴防繞過、偷關閉與偷窺視窗",
      story4Desc:
        "封鎖未授權的新視窗與分頁，在使用者取消離頁確認對話框時自動跳回鎖定畫面，透過空白防護分頁保全原始分頁，並可搭配 Windows 原生主機保護首頁不被工作列強關。",
      setupKicker: "快速安裝",
      setupTitle: "不到一分鐘完成部署與鎖定。",
      setupDesc: "無需建置工具、無需雲端設定，直接載入 Google Chrome 即可啟用。",
      step1Title: "下載 Lumen Gate 專案",
      step1Desc: "取得包含 Manifest V3 擴充功能與選配 Windows 防護工具的完整原始碼。",
      step2Title: "在 Chrome 載入未封裝擴充功能",
      step2Desc:
        "開啟 chrome://extensions，啟用「開發人員模式」，點擊「載入未封裝項目」並選取 chrome-extension/ 資料夾。",
      step3Title: "建立帳號並調整設定",
      step3Desc:
        "設定你的使用者名稱、Gmail 與密碼。接著開啟「管理帳號」綁定離線 Google Authenticator，並自訂關閉鎖定開關與閒置自動鎖定計時器。",
      step4Title: "選配：啟用 Windows 工作列防護",
      step4Desc:
        "註冊目前使用者的原生訊息主機（不需系統管理員權限），讓 Chrome 即使停留在首頁也能抵禦工作列右鍵關閉。",
      copyBtn: "複製",
      copiedBtn: "已複製",
      downloadZipBtn: "下載 ZIP",
      copiedToast: "已複製到剪貼簿",
      copyFailedToast: "無法自動複製，請手動選取複製",
      ctaTitle: "準備好守護你的瀏覽器了嗎？",
      ctaDesc: "立即體驗液態玻璃登入示範頁面，或直接前往 GitHub 取得 Chrome 擴充功能原始碼。",
      ctaDemo: "開啟互動登入示範",
      ctaDownload: "下載擴充功能 ZIP",
      ctaGithub: "前往 GitHub 檢視",
      backToTopLabel: "回到頂部",
      footerNote: "100% 離線液態玻璃 Chrome 防火牆 • 零外部相依套件打造",
    },

    ja: {
      pageTitle: "Lumen Gate — Google Chrome 用リキッドグラス・ファイアウォール",
      skipToContent: "メインコンテンツへ移動",
      navOverview: "概要",
      navFeatures: "機能",
      navSecurity: "セキュリティ",
      navSetup: "導入手順",
      themeLight: "ライト",
      themeDark: "ダーク",
      heroBadge: "Manifest V3 • 100% オフライン設計",
      heroTitle: "Chrome のためのボーダレス・リキッドグラス防火壁。",
      heroSubtitle:
        "Lumen Gate は PBKDF2-HMAC-SHA256 認証、オフライン Google Authenticator TOTP 復旧、リロードなしのタブ保持、スマート自動ロック通知を融合したリキッドグラス製 Chrome ロック拡張機能です。",
      heroCtaInstall: "はじめる",
      heroCtaDemo: "ライブデモを試す",
      heroCtaExplore: "機能を見る",
      metricPbkdf: "PBKDF2-SHA256 反復",
      metricZeroRefresh: "解除時のタブ再読込ゼロ",
      metricOffline: "完全オフライン TOTP & QR",
      previewLocked: "CHROME ロック中",
      previewUnlocked: "CHROME 解除済み",
      previewTryUnlock: "解除をシミュレート",
      previewTryLock: "ロック画面に戻す",
      previewCardTitle: "Chrome のロック解除",
      previewCardBtn: "サインインして解除",
      previewPanelTitle: "Chrome を保護中",
      previewPanelDesc: "ボーダレス全画面 • Alt+Tab・Ctrl+N を遮断",
      previewCountdownTitle: "まもなく自動ロック",
      previewZeroRefreshNote: "開いていたタブはそのまま保持 — 解除時の再読み込みなし",
      floatTitle: "クラウド設定一切不要",
      floatSub: "ローカル保護庫 + オフライン QR 生成",
      scrollExplore: "スクロールして探索",
      featKicker: "主な機能",
      featTitle: "ガラスのように繊細。金庫のように堅牢。",
      featDesc: "心地よいリキッドグラスの質感と、実戦的なブラウザ防火壁設計を融合しました。",
      bento1Title: "ボーダレス全画面ロックゲート",
      bento1Desc:
        "起動直後のティック 0 でアドレスバー・タブなしの専用ウィンドウを展開。Ctrl+N、Ctrl+T、ウィンドウ切り替え、右クリックメニューを即座に遮断します。",
      bento2Title: "リロードなしの即時復帰",
      bento2Desc:
        "既存の Chrome ウィンドウを空白の Lumen Gate シールドタブ裏に最小化保持。解除後は動画の再生位置や入力中のフォームがそのまま戻ります。",
      bento3Title: "100% オフライン認証アプリ復旧",
      bento3Desc:
        "RFC 6238 TOTP 検証と ISO/IEC 18004 QR SVG 生成を内蔵。クラウドサーバーなしで Google Authenticator による安全なパスワード再設定が可能です。",
      bento4Title: "無操作自動ロックとカウントダウン",
      bento4Desc:
        "1分〜1440分で自由にタイマー設定。ロック直前には拡張機能バーに残り秒数バッジとリキッドグラス通知が表示され、ワンクリックで延長できます。",
      bento5Title: "スマートソフトロック & Windows ガード",
      bento5Desc:
        "終了時ロックのオン／オフを切り替え可能。手動・タイマーロック中は Esc / F1–F12 で安全に最小化し、任意の Windows ネイティブガードでホームページ終了も防ぎます。",
      secKicker: "セキュリティ設計",
      secTitle: "4層の多層防御を、すべて端末内で完結。",
      secDesc: "スクロールしてブラウザセッションを守る4つの防御レイヤーを確認してください。",
      layer1Name: "PBKDF2-HMAC-SHA256",
      layer1Sub: "120,000 回反復 • 16バイト乱数ソルト",
      layer2Name: "5回試行ブルートフォース防御",
      layer2Sub: "再起動後も維持される30秒ロック • 定数時間比較",
      layer3Name: "オフライン RFC 6238 TOTP",
      layer3Sub: "1回限り2分リセットトークン • ローカル QR SVG",
      layer4Name: "多層ファイアウォール & ガード",
      layer4Sub: "サバイバー監視 • beforeunload • HKCU ネイティブホスト",
      story1Title: "パスワードを平文で保存しない",
      story1Desc:
        "すべてのパスワードは Web Crypto の PBKDF2-HMAC-SHA256（120,000 回反復・16バイト固有ソルト）でハッシュ化し定数時間で検証。認証情報は端末外へ一切送信されません。",
      story2Title: "再起動しても解除されない試行制限",
      story2Desc:
        "パスワード認証と TOTP 認証は永続化された 5 回失敗カウンターを共有。5 回連続で失敗すると 30 秒のクールダウンが発動し、ブラウザを再起動しても回避できません。",
      story3Title: "クラウド不要の Google Authenticator 復旧",
      story3Desc:
        "ブラウザ内で直接生成されるオフライン SVG QR コードを読み取るだけ。パスワード忘れ時もリキッドグラス画面内で 6 桁コードを入力して安全に再設定できます。",
      story4Title: "抜け道終了や覗き見を徹底防御",
      story4Desc:
        "未許可の新規ウィンドウ・タブを遮断し、離脱確認ダイアログのキャンセル時も自動でロック画面へ復帰。空白シールドと任意の Windows ネイティブホストでホームページまで保護します。",
      setupKicker: "クイック導入",
      setupTitle: "1分足らずでロック開始。",
      setupDesc: "ビルドツール不要・クラウド設定不要。そのまま Google Chrome に読み込めます。",
      step1Title: "Lumen Gate をクローン",
      step1Desc:
        "Manifest V3 拡張機能と任意の Windows ガード補助スクリプトを含むリポジトリを取得します。",
      step2Title: "Chrome にパッケージ化されていない拡張機能を読み込む",
      step2Desc:
        "chrome://extensions を開き「デベロッパー モード」を有効化。「パッケージ化されていない拡張機能を読み込む」から chrome-extension/ フォルダを選択します。",
      step3Title: "アカウント登録と設定調整",
      step3Desc:
        "ユーザー名・Gmail・パスワードを登録し、アカウント管理画面からオフライン Google Authenticator 連携や終了時ロック・無操作タイマーを設定します。",
      step4Title: "任意：Windows タスクバーガードを有効化",
      step4Desc:
        "管理者権限不要のユーザー単位ネイティブホストを登録すると、ホームページ表示中でもタスクバーからの強制終了を防御できます。",
      copyBtn: "コピー",
      copiedBtn: "完了",
      downloadZipBtn: "ZIP をダウンロード",
      copiedToast: "クリップボードにコピーしました",
      copyFailedToast: "コピーできませんでした。手動でコピーしてください",
      ctaTitle: "ブラウザを守る準備はできましたか？",
      ctaDesc:
        "リキッドグラスのログインデモを体験するか、GitHub から Chrome 拡張機能のソースを取得してください。",
      ctaDemo: "ライブログインデモを開く",
      ctaDownload: "拡張機能 ZIP をダウンロード",
      ctaGithub: "GitHub で見る",
      backToTopLabel: "ページ上部へ戻る",
      footerNote: "100% オフライン・リキッドグラス Chrome ファイアウォール • 外部依存ゼロ",
    },
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const state = {
    lang: "en",
    theme: "dark",
    previewLocked: true,
    previewSeconds: 28,
    previewTimerId: null,
    activeSection: "hero",
    activeStoryLayer: 0,
  };

  const dom = {
    scrollProgress: document.getElementById("scrollProgress"),
    navPillBar: document.getElementById("navPillBar"),
    navPillIndicator: document.getElementById("navPillIndicator"),
    langSwitcher: document.getElementById("langSwitcher"),
    langPillIndicator: document.getElementById("langPillIndicator"),
    themeSwitcher: document.getElementById("themeSwitcher"),
    themePillIndicator: document.getElementById("themePillIndicator"),
    heroPreviewCard: document.getElementById("heroPreviewCard"),
    previewStatusPill: document.getElementById("previewStatusPill"),
    previewToggleBtn: document.getElementById("previewToggleBtn"),
    previewBody: document.getElementById("previewBody"),
    previewBadge: document.getElementById("previewBadge"),
    previewClock: document.getElementById("previewClock"),
    previewBarFill: document.getElementById("previewBarFill"),
    storyVault: document.getElementById("storyVault"),
    setupTimeline: document.getElementById("setupTimeline"),
    timelineRailFill: document.getElementById("timelineRailFill"),
    backToTop: document.getElementById("backToTop"),
    metaThemeColor: document.getElementById("metaThemeColor"),
    toastStack: document.getElementById("toastStack"),
  };

  const t = (key) => {
    const dict = I18N[state.lang] || I18N.en;
    return dict[key] ?? I18N.en[key] ?? key;
  };

  /* ========================================================================
     1. NAME PILL CONTROLLER (Zero-Thrash Elastic Liquid Indicator)
     ======================================================================== */
  function createNamePillController(bar, indicator) {
    if (!bar || !indicator) {
      return { moveTo: () => {}, snap: () => {}, refreshMetrics: () => {} };
    }

    let currentItem = bar.querySelector(".pill-item.is-active");
    let stretchTimeout = null;
    let settleTimeout = null;
    let resizeRaf = null;
    const itemDeltaMap = new WeakMap();

    const getMetrics = (item) => {
      if (!item) return null;
      const barRect = bar.getBoundingClientRect();
      const itemRect = item.getBoundingClientRect();
      const left = itemRect.left - barRect.left - bar.clientLeft;
      return { left, width: itemRect.width };
    };

    const refreshMetrics = () => {
      const items = Array.from(bar.querySelectorAll(".pill-item"));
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
        // Active item adds labelW + gap + horizontal padding delta vs idle state
        const isSmallMobile = window.matchMedia("(max-width: 520px)").matches;
        const padDelta = isSmallMobile ? 4 : 6;
        const gapDelta = isSmallMobile ? 5 : 6;
        itemDeltaMap.set(item, labelW > 0 ? labelW + padDelta + gapDelta : 0);
      });
    };

    const setIndicator = (left, width, instant = false) => {
      if (instant) {
        const prevTransition = indicator.style.transition;
        indicator.style.transition = "none";
        indicator.style.transform = `translate3d(${left.toFixed(1)}px, 0, 0)`;
        indicator.style.width = `${width.toFixed(1)}px`;
        void indicator.offsetWidth;
        indicator.style.transition = prevTransition;
      } else {
        indicator.style.transform = `translate3d(${left.toFixed(1)}px, 0, 0)`;
        indicator.style.width = `${width.toFixed(1)}px`;
      }
    };

    const snap = () => {
      if (stretchTimeout) clearTimeout(stretchTimeout);
      if (settleTimeout) clearTimeout(settleTimeout);
      refreshMetrics();
      currentItem = bar.querySelector(".pill-item.is-active");
      const m = getMetrics(currentItem);
      if (m) {
        indicator.classList.remove("is-stretching");
        setIndicator(m.left, m.width, true);
      }
    };

    const moveTo = (targetItem, { animate = true } = {}) => {
      if (!targetItem) return;
      const items = Array.from(bar.querySelectorAll(".pill-item"));
      const prevItem = currentItem;
      const prevIdx = prevItem ? items.indexOf(prevItem) : -1;
      const targetIdx = items.indexOf(targetItem);

      const prevMetrics = prevItem ? getMetrics(prevItem) : null;
      const preTargetMetrics = getMetrics(targetItem);

      if (stretchTimeout) clearTimeout(stretchTimeout);
      if (settleTimeout) clearTimeout(settleTimeout);

      items.forEach((el) => {
        const isTarget = el === targetItem;
        el.classList.toggle("is-active", isTarget);
        if (el.getAttribute("role") === "radio") {
          el.setAttribute("aria-checked", isTarget ? "true" : "false");
        }
      });

      currentItem = targetItem;

      if (
        !animate ||
        !prevMetrics ||
        !preTargetMetrics ||
        prefersReducedMotion.matches ||
        prevItem === targetItem
      ) {
        const m = getMetrics(targetItem);
        if (m) {
          indicator.classList.remove("is-stretching");
          setIndicator(m.left, m.width, true);
        }
        return;
      }

      // Predict exact final position & width with zero layout thrash
      const prevDelta = itemDeltaMap.get(prevItem) || 0;
      const targetDelta = itemDeltaMap.get(targetItem) || 0;
      const finalLeft =
        targetIdx > prevIdx
          ? Math.max(0, preTargetMetrics.left - prevDelta)
          : preTargetMetrics.left;
      const finalWidth = preTargetMetrics.width + targetDelta;

      // Phase 1: Brief elastic stretch bridging previous & final bounds
      const minLeft = Math.min(prevMetrics.left, finalLeft);
      const maxRight = Math.max(
        prevMetrics.left + prevMetrics.width,
        finalLeft + finalWidth
      );
      const bridgeWidth = Math.max(finalWidth, maxRight - minLeft);

      indicator.classList.add("is-stretching");
      setIndicator(minLeft, bridgeWidth, false);

      // Phase 2: Single smooth spring contraction straight onto exact target
      stretchTimeout = setTimeout(() => {
        indicator.classList.remove("is-stretching");
        setIndicator(finalLeft, finalWidth, false);
      }, 95);

      // Silent sub-pixel verification once transitions finish (no visual jump if accurate)
      settleTimeout = setTimeout(() => {
        if (currentItem !== targetItem) return;
        const actual = getMetrics(targetItem);
        if (!actual) return;
        if (
          Math.abs(actual.left - finalLeft) > 0.8 ||
          Math.abs(actual.width - finalWidth) > 0.8
        ) {
          setIndicator(actual.left, actual.width, false);
        }
      }, 310);
    };

    const scheduleSnap = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = null;
        snap();
      });
    };

    window.addEventListener("resize", scheduleSnap, { passive: true });
    window.addEventListener("orientationchange", () => {
      setTimeout(snap, 140);
    }, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => snap());
    }

    refreshMetrics();
    return { moveTo, snap, refreshMetrics };
  }

  const navPill = createNamePillController(dom.navPillBar, dom.navPillIndicator);
  const langPill = createNamePillController(dom.langSwitcher, dom.langPillIndicator);
  const themePill = createNamePillController(dom.themeSwitcher, dom.themePillIndicator);

  /* ========================================================================
     2. MASKED-RISE HEADINGS (Kinetic Word/Clause Reveal)
     ======================================================================== */
  function splitMaskedHeading(el, text) {
    const isCjk = /[\u3040-\u30ff\u3400-\u9fff]/.test(text);
    const tokens = isCjk
      ? text.match(/[^\s、。，・]+(?:[、。，・])?|\s+/g) || [text]
      : text.split(/(\s+)/);

    const frag = document.createDocumentFragment();
    let wordIndex = 0;

    tokens.forEach((token) => {
      if (!token) return;
      if (/^\s+$/.test(token)) {
        frag.appendChild(document.createTextNode(token));
        return;
      }

      if (isCjk && token.length > 6) {
        // Chunk longer CJK clauses into smooth 3–4 char kinetic bursts
        const chunks = token.match(/.{1,4}/g) || [token];
        chunks.forEach((chunk) => {
          const clip = document.createElement("span");
          clip.className = "mask-word-clip";
          const word = document.createElement("span");
          word.className = "mask-word";
          word.style.setProperty("--wi", String(wordIndex++));
          word.textContent = chunk;
          clip.appendChild(word);
          frag.appendChild(clip);
        });
      } else {
        const clip = document.createElement("span");
        clip.className = "mask-word-clip";
        const word = document.createElement("span");
        word.className = "mask-word";
        word.style.setProperty("--wi", String(wordIndex++));
        word.textContent = token;
        clip.appendChild(word);
        frag.appendChild(clip);
      }
    });

    el.textContent = "";
    el.appendChild(frag);
  }

  function setupMaskedHeadingsObserver() {
    const headings = document.querySelectorAll(".js-masked-heading");
    if (!headings.length) return;

    if (prefersReducedMotion.matches || typeof IntersectionObserver === "undefined") {
      headings.forEach((h) => h.classList.add("is-heading-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-heading-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );

    headings.forEach((h, idx) => {
      if (idx === 0) {
        requestAnimationFrame(() => h.classList.add("is-heading-visible"));
      } else {
        observer.observe(h);
      }
    });
  }

  /* ========================================================================
     3. INTERNATIONALIZATION (EN / 繁體中文 / 日本語)
     ======================================================================== */
  function applyLanguage(lang, { animatePill = false } = {}) {
    state.lang = I18N[lang] ? lang : "en";
    document.documentElement.lang = state.lang;
    document.title = t("pageTitle");

    try {
      localStorage.setItem("lumen_site_lang", state.lang);
      localStorage.setItem("lumen_lang", state.lang);
    } catch {
      // ignore storage failures in private/file contexts
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-masked]").forEach((el) => {
      const key = el.getAttribute("data-i18n-masked");
      if (!key) return;
      const alreadyVisible = el.classList.contains("is-heading-visible");
      splitMaskedHeading(el, t(key));
      if (alreadyVisible) {
        el.classList.add("is-heading-visible");
      }
    });

    // Re-sync dynamic preview labels & aria labels for current language
    updatePreviewLabels();
    if (dom.backToTop) {
      dom.backToTop.setAttribute("aria-label", t("backToTopLabel"));
    }

    // Update language Name Pill
    langPill.refreshMetrics();
    if (dom.langSwitcher) {
      const targetBtn = dom.langSwitcher.querySelector(`.pill-item[data-lang="${state.lang}"]`);
      if (targetBtn) langPill.moveTo(targetBtn, { animate: animatePill });
    }

    // Re-measure nav & theme pills because localized label widths change
    requestAnimationFrame(() => {
      navPill.snap();
      themePill.snap();
    });
  }

  /* ========================================================================
     4. LIGHT / DARK THEME WITH CIRCULAR VIEW TRANSITION WIPE
     ======================================================================== */
  function applyTheme(nextTheme, triggerEvent = null) {
    const resolved = nextTheme === "light" ? "light" : "dark";
    const changed = resolved !== state.theme;
    state.theme = resolved;

    const commitTheme = () => {
      document.documentElement.setAttribute("data-theme", resolved);
      if (dom.metaThemeColor) {
        dom.metaThemeColor.setAttribute("content", resolved === "light" ? "#e9effb" : "#070b16");
      }
      try {
        localStorage.setItem("lumen_theme", resolved);
      } catch {
        // ignore storage errors
      }
      if (dom.themeSwitcher) {
        const btn = dom.themeSwitcher.querySelector(
          `.pill-item[data-theme-value="${resolved}"]`
        );
        if (btn) themePill.moveTo(btn, { animate: changed });
      }
    };

    if (
      changed &&
      typeof document.startViewTransition === "function" &&
      !prefersReducedMotion.matches
    ) {
      let x = window.innerWidth * 0.85;
      let y = 36;
      if (triggerEvent && typeof triggerEvent.clientX === "number" && triggerEvent.clientX > 0) {
        x = triggerEvent.clientX;
        y = triggerEvent.clientY;
      } else if (triggerEvent && triggerEvent.currentTarget) {
        const r = triggerEvent.currentTarget.getBoundingClientRect();
        x = r.left + r.width / 2;
        y = r.top + r.height / 2;
      }
      document.documentElement.style.setProperty("--wipe-x", `${x}px`);
      document.documentElement.style.setProperty("--wipe-y", `${y}px`);
      document.startViewTransition(commitTheme);
    } else {
      commitTheme();
    }
  }

  /* ========================================================================
     5. INTERACTIVE HERO PREVIEW (Lock / Unlock + Live Auto-Lock Countdown)
     ======================================================================== */
  function updatePreviewLabels() {
    if (!dom.previewStatusPill || !dom.previewToggleBtn) return;
    if (state.previewLocked) {
      dom.previewStatusPill.textContent = t("previewLocked");
      dom.previewStatusPill.classList.remove("is-unlocked");
      dom.previewToggleBtn.textContent = t("previewTryUnlock");
    } else {
      dom.previewStatusPill.textContent = t("previewUnlocked");
      dom.previewStatusPill.classList.add("is-unlocked");
      dom.previewToggleBtn.textContent = t("previewTryLock");
    }
  }

  function renderPreviewCountdown() {
    const total = 30;
    const sec = Math.max(0, state.previewSeconds);
    const ratio = Math.max(0, Math.min(1, sec / total));
    if (dom.previewBadge) dom.previewBadge.textContent = `${sec}s`;
    if (dom.previewClock) dom.previewClock.textContent = `00:${String(sec).padStart(2, "0")}`;
    if (dom.previewBarFill) dom.previewBarFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }

  function stopPreviewTimer() {
    if (state.previewTimerId) {
      clearInterval(state.previewTimerId);
      state.previewTimerId = null;
    }
  }

  function setPreviewLocked(locked) {
    state.previewLocked = Boolean(locked);
    if (dom.previewBody) {
      dom.previewBody.setAttribute("data-state", state.previewLocked ? "locked" : "unlocked");
      const lockedSplit = dom.previewBody.querySelector(".preview-split--locked");
      const unlockedSplit = dom.previewBody.querySelector(".preview-split--unlocked");
      if (lockedSplit) lockedSplit.setAttribute("aria-hidden", state.previewLocked ? "false" : "true");
      if (unlockedSplit) unlockedSplit.setAttribute("aria-hidden", state.previewLocked ? "true" : "false");
    }

    updatePreviewLabels();
    stopPreviewTimer();

    if (!state.previewLocked) {
      state.previewSeconds = 30;
      renderPreviewCountdown();
      state.previewTimerId = setInterval(() => {
        state.previewSeconds -= 1;
        renderPreviewCountdown();
        if (state.previewSeconds <= 0) {
          // Auto-relock to demonstrate the inactivity countdown end
          setPreviewLocked(true);
        }
      }, 1000);
    }
  }

  /* ========================================================================
     6. SCROLL CHOREOGRAPHY: SPY, STICKY STORYTELLING & FALLBACKS
     ======================================================================== */
  function setupScrollSpy() {
    if (!dom.navPillBar) return;
    const sectionIds = ["hero", "features", "security", "setup"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    let scrollSpyHoldUntil = 0;

    const activateNav = (id) => {
      if (state.activeSection === id) return;
      state.activeSection = id;
      const link = dom.navPillBar.querySelector(`.pill-item[data-section="${id}"]`);
      if (link) navPill.moveTo(link, { animate: true });
    };

    // Clicking nav links glides straight to target without intermediate spy jitter
    dom.navPillBar.querySelectorAll(".pill-item[data-section]").forEach((link) => {
      link.addEventListener("click", () => {
        const sec = link.getAttribute("data-section");
        if (sec) {
          scrollSpyHoldUntil = performance.now() + 750;
          activateNav(sec);
        }
      });
    });

    const releaseSpyHold = () => {
      scrollSpyHoldUntil = 0;
    };
    window.addEventListener("wheel", releaseSpyHold, { passive: true });
    window.addEventListener("touchstart", releaseSpyHold, { passive: true });

    if (typeof IntersectionObserver !== "undefined") {
      const ratios = new Map();
      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
          });
          if (performance.now() < scrollSpyHoldUntil) return;
          let bestId = state.activeSection;
          let bestScore = 0;
          ratios.forEach((ratio, id) => {
            if (ratio > bestScore) {
              bestScore = ratio;
              bestId = id;
            }
          });
          if (bestScore > 0) activateNav(bestId);
        },
        {
          rootMargin: "-20% 0px -48% 0px",
          threshold: [0, 0.15, 0.35, 0.6, 0.9],
        }
      );

      sections.forEach((sec) => spyObserver.observe(sec));
    }
  }

  function setupStickyStorytelling() {
    if (!dom.storyVault) return;
    const steps = Array.from(document.querySelectorAll(".story-step[data-story-step]"));
    const layers = Array.from(dom.storyVault.querySelectorAll(".vault-layer[data-layer-idx]"));
    if (!steps.length || !layers.length) return;

    const setActiveLayer = (idx) => {
      const clamped = Math.max(0, Math.min(layers.length - 1, idx));
      if (state.activeStoryLayer === clamped) return;
      state.activeStoryLayer = clamped;
      dom.storyVault.setAttribute("data-active-layer", String(clamped));

      layers.forEach((layer) => {
        const layerIdx = Number(layer.getAttribute("data-layer-idx"));
        layer.classList.toggle("is-active", layerIdx === clamped);
      });

      steps.forEach((step) => {
        const stepIdx = Number(step.getAttribute("data-story-step"));
        step.classList.toggle("is-active", stepIdx === clamped);
      });
    };

    // Allow clicking or pressing Enter/Space on any vault layer to jump to its story chapter
    layers.forEach((layer) => {
      layer.style.cursor = "pointer";
      layer.setAttribute("role", "button");
      layer.setAttribute("tabindex", "0");
      const jumpToLayer = () => {
        const idx = Number(layer.getAttribute("data-layer-idx"));
        setActiveLayer(idx);
        const targetStep = steps[idx];
        if (targetStep) {
          targetStep.scrollIntoView({
            behavior: prefersReducedMotion.matches ? "auto" : "smooth",
            block: "center",
          });
        }
      };
      layer.addEventListener("click", jumpToLayer);
      layer.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          jumpToLayer();
        }
      });
    });

    if (typeof IntersectionObserver !== "undefined") {
      const storyObserver = new IntersectionObserver(
        (entries) => {
          let bestEntry = null;
          entries.forEach((entry) => {
            if (
              entry.isIntersecting &&
              (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio)
            ) {
              bestEntry = entry;
            }
          });
          if (bestEntry) {
            const idx = Number(bestEntry.target.getAttribute("data-story-step"));
            if (!Number.isNaN(idx)) setActiveLayer(idx);
          }
        },
        {
          rootMargin: "-32% 0px -36% 0px",
          threshold: [0.15, 0.4, 0.7],
        }
      );

      steps.forEach((step) => storyObserver.observe(step));
    }
  }

  function setupScrollFallbacks() {
    const supportsScrollTimeline =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline", "scroll()");
    const supportsViewTimeline =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline", "view()");

    if (!supportsScrollTimeline || !supportsViewTimeline) {
      let ticking = false;
      const updateScrollVars = () => {
        ticking = false;
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        if (!supportsScrollTimeline && dom.scrollProgress) {
          const p = Math.max(0, Math.min(1, window.scrollY / maxScroll));
          dom.scrollProgress.style.setProperty("--scroll-p", p.toFixed(4));
        }
        if (!supportsViewTimeline && dom.setupTimeline && dom.timelineRailFill) {
          const rect = dom.setupTimeline.getBoundingClientRect();
          const vh = window.innerHeight || 1;
          const progress = (vh * 0.75 - rect.top) / Math.max(1, rect.height);
          const clamped = Math.max(0, Math.min(1, progress));
          dom.timelineRailFill.style.setProperty("--timeline-p", clamped.toFixed(4));
        }
      };

      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateScrollVars);
        }
      };

      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      updateScrollVars();
    }

    if (!supportsViewTimeline) {
      const revealItems = document.querySelectorAll(".reveal-item");
      if (prefersReducedMotion.matches || typeof IntersectionObserver === "undefined") {
        revealItems.forEach((el) => el.classList.add("is-revealed"));
      } else {
        const revealObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");
                revealObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
        );
        revealItems.forEach((el) => revealObserver.observe(el));
      }
    }
  }

  /* ========================================================================
     7. GLASS LENS CURSOR GLOW
     ======================================================================== */
  function setupGlassLensHover() {
    if (
      prefersReducedMotion.matches ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const cards = document.querySelectorAll(".glass-lens-card");
    cards.forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
        const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
        card.style.setProperty("--mx", `${x.toFixed(1)}%`);
        card.style.setProperty("--my", `${y.toFixed(1)}%`);
      });
    });
  }

  /* ========================================================================
     8. TOAST NOTIFICATIONS & COPY BUTTONS
     ======================================================================== */
  function showToast(message) {
    if (!dom.toastStack) return;

    // Keep at most 2 visible toasts at once
    while (dom.toastStack.children.length >= 2) {
      dom.toastStack.firstElementChild.remove();
    }

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    dom.toastStack.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("is-visible"));

    setTimeout(() => {
      toast.classList.remove("is-visible");
      setTimeout(() => toast.remove(), 260);
    }, 2200);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } finally {
      ta.remove();
    }
    return ok;
  }

  function setupCopyButtons() {
    document.querySelectorAll(".copy-btn[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const text = btn.getAttribute("data-copy") || "";
        try {
          const ok = await copyText(text);
          if (!ok) throw new Error("Copy failed");
          btn.textContent = t("copiedBtn");
          showToast(t("copiedToast"));
          setTimeout(() => {
            btn.textContent = t("copyBtn");
          }, 1500);
        } catch {
          showToast(t("copyFailedToast"));
        }
      });
    });
  }

  /* ========================================================================
     9. INITIALIZATION
     ======================================================================== */
  function init() {
    // Load saved theme or honor OS preference
    let savedTheme = null;
    try {
      savedTheme = localStorage.getItem("lumen_theme");
    } catch {
      savedTheme = null;
    }
    const initialTheme =
      savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark";

    // Load saved language (shared across landing page & demo)
    let savedLang = null;
    try {
      savedLang = localStorage.getItem("lumen_site_lang") || localStorage.getItem("lumen_lang");
    } catch {
      savedLang = null;
    }
    const initialLang = savedLang && I18N[savedLang] ? savedLang : "en";

    applyTheme(initialTheme);
    applyLanguage(initialLang, { animatePill: false });

    // Language switcher events
    if (dom.langSwitcher) {
      dom.langSwitcher.querySelectorAll(".pill-item[data-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const lang = btn.getAttribute("data-lang");
          if (lang) applyLanguage(lang, { animatePill: true });
        });
      });
    }

    // Theme switcher events
    if (dom.themeSwitcher) {
      dom.themeSwitcher.querySelectorAll(".pill-item[data-theme-value]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const themeVal = btn.getAttribute("data-theme-value");
          if (themeVal) applyTheme(themeVal, e);
        });
      });
    }

    // Interactive Hero Preview events
    if (dom.previewToggleBtn) {
      dom.previewToggleBtn.addEventListener("click", () => {
        setPreviewLocked(!state.previewLocked);
      });
    }
    const mockSignInBtn = dom.heroPreviewCard?.querySelector(".mock-btn");
    if (mockSignInBtn) {
      mockSignInBtn.style.cursor = "pointer";
      mockSignInBtn.setAttribute("role", "button");
      mockSignInBtn.setAttribute("tabindex", "0");
      mockSignInBtn.addEventListener("click", () => setPreviewLocked(false));
      mockSignInBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setPreviewLocked(false);
        }
      });
    }
    setPreviewLocked(true);

    // Initialize motion, observers, hover glass lens, back-to-top, and copy buttons
    setupMaskedHeadingsObserver();
    setupScrollSpy();
    setupStickyStorytelling();
    setupScrollFallbacks();
    setupGlassLensHover();
    setupCopyButtons();

    if (dom.backToTop) {
      let topTicking = false;
      const syncBackToTop = () => {
        topTicking = false;
        dom.backToTop.classList.toggle("is-visible", window.scrollY > 420);
      };
      window.addEventListener(
        "scroll",
        () => {
          if (!topTicking) {
            topTicking = true;
            requestAnimationFrame(syncBackToTop);
          }
        },
        { passive: true }
      );
      dom.backToTop.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion.matches ? "auto" : "smooth",
        });
      });
      syncBackToTop();
    }

    document.addEventListener("visibilitychange", () => {
      document.documentElement.classList.toggle("is-page-hidden", document.hidden);
    });

    // Final snap of all three Name Pills once layout settles
    requestAnimationFrame(() => {
      navPill.snap();
      langPill.snap();
      themePill.snap();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
