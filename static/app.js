// State management
let currentData = null;
let currentVideoId = null;
let ytPlayer = null;
let ytPlayerReady = false;

// Active Quiz State
let currentQuizData = null;
let quizUserAnswers = {};
let quizScore = { correct: 0, wrong: 0, answeredInRange: 0 };
let quizActiveRange = { start: 1, end: 1 };
let isGlobalHindi = false;

// Library & Folder State
let activeSectionFilter = 'All';
const DEFAULT_SECTIONS = ['All', 'General', 'History', 'History 2', 'History 3', 'English Vocab'];

// PWA Install Prompt Deferred Event
let deferredPrompt = null;

// DOM Elements: Navigation Pages
const navHomeBtn = document.getElementById('nav-home-btn');
const navQuizBtn = document.getElementById('nav-quiz-btn');
const navLibraryBtn = document.getElementById('nav-library-btn');
const activeQuizBadge = document.getElementById('active-quiz-badge');
const savedQuizBadge = document.getElementById('saved-quiz-badge');
const pwaInstallBtn = document.getElementById('pwa-install-btn');

const pageHome = document.getElementById('page-home');
const pageQuiz = document.getElementById('page-quiz');
const pageLibrary = document.getElementById('page-library');

// Home Page DOM Elements
const form = document.getElementById('transcript-form');
const urlInput = document.getElementById('video-url');
const clearBtn = document.getElementById('clear-btn');
const fetchBtn = document.getElementById('fetch-btn');
const loadingState = document.getElementById('loading-state');
const errorState = document.getElementById('error-state');
const errorMessage = document.getElementById('error-message');
const errorRetry = document.getElementById('error-retry');
const errorPasteBtn = document.getElementById('error-paste-btn');
const tabYtLink = document.getElementById('tab-yt-link');
const tabPasteText = document.getElementById('tab-paste-text');
const manualPasteBox = document.getElementById('manual-paste-box');
const manualTitleInput = document.getElementById('manual-title-input');
const manualTranscriptInput = document.getElementById('manual-transcript-input');
const cancelManualPasteBtn = document.getElementById('cancel-manual-paste-btn');
const submitManualPasteBtn = document.getElementById('submit-manual-paste-btn');
const resultSection = document.getElementById('result-section');

// Video Meta DOM
const metaThumb = document.getElementById('meta-thumb');
const metaAuthor = document.getElementById('meta-author');
const metaTitle = document.getElementById('meta-title');
const statDuration = document.getElementById('stat-duration');
const statWords = document.getElementById('stat-words');
const languageSelect = document.getElementById('language-select');
const jumpToQuizBtn = document.getElementById('jump-to-quiz-btn');

// Video Player DOM
const togglePlayerBtn = document.getElementById('toggle-player-btn');
const playerBtnLabel = document.getElementById('player-btn-label');
const playerContainer = document.getElementById('player-container');
const closePlayerBtn = document.getElementById('close-player-btn');

// Transcript DOM
const searchInput = document.getElementById('search-input');
const transcriptBody = document.getElementById('transcript-body');
const copyBtn = document.getElementById('copy-btn');
const exportDropdownBtn = document.getElementById('export-dropdown-btn');
const exportMenu = document.getElementById('export-menu');
const downloadTxt = document.getElementById('download-txt');
const downloadSrt = document.getElementById('download-srt');
const downloadJson = document.getElementById('download-json');

// Quiz Arena Page DOM Elements
const quizConfigCard = document.getElementById('quiz-config-card');
const quizPlayerCard = document.getElementById('quiz-player-card');
const quizCountSelect = document.getElementById('quiz-count-select');
const customCountInput = document.getElementById('custom-count-input');
const quizSectionSelect = document.getElementById('quiz-section-select');
const generateQuizBtn = document.getElementById('generate-quiz-btn');
const quizModeFullBtn = document.getElementById('quiz-mode-full-btn');
const quizModeSectionBtn = document.getElementById('quiz-mode-section-btn');
const quizSectionRangePanel = document.getElementById('quiz-section-range-panel');
const quizVideoMaxDuration = document.getElementById('quiz-video-max-duration');
const quizResetRangeBtn = document.getElementById('quiz-reset-range-btn');
const quizStartTimeInput = document.getElementById('quiz-start-time-input');
const quizEndTimeInput = document.getElementById('quiz-end-time-input');
const quizStartSlider = document.getElementById('quiz-start-slider');
const quizEndSlider = document.getElementById('quiz-end-slider');
const quizUsePlayerStartBtn = document.getElementById('quiz-use-player-start-btn');
const quizUsePlayerEndBtn = document.getElementById('quiz-use-player-end-btn');
const quizStartPlus1mBtn = document.getElementById('quiz-start-plus-1m-btn');
const quizStartMinus1mBtn = document.getElementById('quiz-start-minus-1m-btn');
const quizEndPlus1mBtn = document.getElementById('quiz-end-plus-1m-btn');
const quizEndMinus1mBtn = document.getElementById('quiz-end-minus-1m-btn');
const quizChaptersContainer = document.getElementById('quiz-chapters-container');
const quizChaptersList = document.getElementById('quiz-chapters-list');
const quizChaptersCount = document.getElementById('quiz-chapters-count');
const quizRangeStatus = document.getElementById('quiz-range-status');
const quizRangeStatusText = document.getElementById('quiz-range-status-text');

let quizGenerationMode = 'full'; // 'full' | 'section'
let quizSectionStartSec = 0;
let quizSectionEndSec = 0;
let quizMaxDurationSec = 0;
let quizRangeInputError = null;
let currentVideoChapters = [];
const quizLoadingSpinner = document.getElementById('quiz-loading-spinner');
const quizLoadingMsg = document.getElementById('quiz-loading-msg');
const quizProgressPercent = document.getElementById('quiz-progress-percent');
const quizProgressBar = document.getElementById('quiz-progress-bar');
const quizLoadingStage = document.getElementById('quiz-loading-stage');
const quizCountdownText = document.getElementById('quiz-countdown-text');
const activeQuizTitle = document.getElementById('active-quiz-title');
const editActiveQuizTitleBtn = document.getElementById('edit-active-quiz-title-btn');
const activeQuizSectionBadge = document.getElementById('active-quiz-section-badge');
const customQuizTitleInput = document.getElementById('custom-quiz-title-input');
const editQuizModal = document.getElementById('edit-quiz-modal');
const closeEditModalBtn = document.getElementById('close-edit-modal-btn');
const cancelEditModalBtn = document.getElementById('cancel-edit-modal-btn');
const saveEditModalBtn = document.getElementById('save-edit-modal-btn');
const modalQuizTitleInput = document.getElementById('modal-quiz-title-input');
const modalQuizSectionSelect = document.getElementById('modal-quiz-section-select');
const modalAddSectionBtn = document.getElementById('modal-add-section-btn');
const quizQProgress = document.getElementById('quiz-q-progress');
const quizScoreCorrect = document.getElementById('quiz-score-correct');
const quizScoreWrong = document.getElementById('quiz-score-wrong');
const quizQuestionsList = document.getElementById('quiz-questions-list');
const quizResultsCard = document.getElementById('quiz-results-card');
const quizFinalScoreText = document.getElementById('quiz-final-score-text');
const finishRetakeBtn = document.getElementById('finish-retake-btn');
const finishLibraryBtn = document.getElementById('finish-library-btn');
const quizAutosaveBadge = document.getElementById('quiz-autosave-badge');
const quizAutosaveIcon = document.getElementById('quiz-autosave-icon');
const quizAutosaveLabel = document.getElementById('quiz-autosave-label');
const downloadQuizJsonBtn = document.getElementById('download-quiz-json-btn');
const downloadQuizTextBtn = document.getElementById('download-quiz-text-btn');
const retakeQuizBtn = document.getElementById('retake-quiz-btn');
const toggleAllHindiBtn = document.getElementById('toggle-all-hindi-btn');
const globalLangLabel = document.getElementById('global-lang-label');
const shareQuizCodeBtn = document.getElementById('share-quiz-code-btn');
const pushActiveQuizMongoBtn = document.getElementById('push-active-quiz-mongo-btn');
const pushActiveQuizLabel = document.getElementById('push-active-quiz-label');
const pushAllQuizzesMongoBtn = document.getElementById('push-all-quizzes-mongo-btn');
const pushAllQuizzesLabel = document.getElementById('push-all-quizzes-label');
const emptyImportCodeBtn = document.getElementById('empty-import-code-btn');

// Multi-Set Quiz Custom Test Generator DOM Elements
const openCustomTestModalBtn = document.getElementById('open-custom-test-modal-btn');
const customTestBtnBadge = document.getElementById('custom-test-btn-badge');
const librarySelectionToolbar = document.getElementById('library-selection-toolbar');
const selectAllQuizzesBtn = document.getElementById('select-all-quizzes-btn');
const clearSelectedQuizzesBtn = document.getElementById('clear-selected-quizzes-btn');
const librarySelectionStatus = document.getElementById('library-selection-status');
const quickStartCombinedTestBtn = document.getElementById('quick-start-combined-test-btn');
const quickStartBtnLabel = document.getElementById('quick-start-btn-label');
const quickOpenBuilderBtn = document.getElementById('quick-open-builder-btn');
const customTestModal = document.getElementById('custom-test-modal');
const closeCustomTestModalBtn = document.getElementById('close-custom-test-modal-btn');
const cancelCustomTestBtn = document.getElementById('cancel-custom-test-btn');
const modalSelectAllBtn = document.getElementById('modal-select-all-btn');
const modalDeselectAllBtn = document.getElementById('modal-deselect-all-btn');
const modalQuizSearch = document.getElementById('modal-quiz-search');
const modalQuizzesList = document.getElementById('modal-quizzes-list');
const modalSelectionCountText = document.getElementById('modal-selection-count-text');
const modalTotalQPoolText = document.getElementById('modal-total-q-pool-text');
const modalCustomQInput = document.getElementById('modal-custom-q-input');
const modalShuffleToggle = document.getElementById('modal-shuffle-toggle');
const modalTestSummaryBadge = document.getElementById('modal-test-summary-badge');
const startCustomTestBtn = document.getElementById('start-custom-test-btn');
const startTestBtnLabel = document.getElementById('start-test-btn-label');

let selectedQuizIds = new Set();
let selectedQuestionTarget = 30; // '30', '50', '100', 'all', or custom number

// MongoDB Cloud Catalog & Library Sorting DOM
const openMongoCatalogBtn = document.getElementById('open-mongo-catalog-btn');
const closeMongoCatalogBtn = document.getElementById('close-mongo-catalog-btn');
const mongoCatalogModal = document.getElementById('mongo-catalog-modal');
const mongoCatalogList = document.getElementById('mongo-catalog-list');
const mongoCatalogSearch = document.getElementById('mongo-catalog-search');
const mongoCatalogCount = document.getElementById('mongo-catalog-count');
const refreshMongoCatalogBtn = document.getElementById('refresh-mongo-catalog-btn');
const librarySortSelect = document.getElementById('library-sort-select');

// Quiz Arena View Mode DOM (1-by-1 Focus Mode vs All Questions)
const viewModeSingleBtn = document.getElementById('view-mode-single-btn');
const viewModeAllBtn = document.getElementById('view-mode-all-btn');
const toggleQuizDetailsBtn = document.getElementById('toggle-quiz-details-btn');
const quizDetailsDrawer = document.getElementById('quiz-details-drawer');
const quizDetailsArrowIcon = document.getElementById('quiz-details-arrow-icon');
const quizJumpNavContainer = document.getElementById('quiz-jump-nav-container');
const quizJumpPills = document.getElementById('quiz-jump-pills');
const quizSingleNavContainer = document.getElementById('quiz-single-nav-container');
const quizPrevQBtn = document.getElementById('quiz-prev-q-btn');
const quizNextQBtn = document.getElementById('quiz-next-q-btn');
const quizSingleIndicator = document.getElementById('quiz-single-indicator');

let currentQuizViewMode = localStorage.getItem('quiz_view_mode') || 'single';
let currentQuestionIndex = 0;

// Quiz Parts & Start Question Range Modal DOM
const openQuizRangeBtn = document.getElementById('open-quiz-range-btn');
const activeQuizRangeLabel = document.getElementById('active-quiz-range-label');
const finishNextPartBtn = document.getElementById('finish-next-part-btn');
const finishNextPartLabel = document.getElementById('finish-next-part-label');
const finishChoosePartBtn = document.getElementById('finish-choose-part-btn');
const quizRangeModal = document.getElementById('quiz-range-modal');
const closeQuizRangeModalBtn = document.getElementById('close-quiz-range-modal-btn');
const rangeModalQuizTitle = document.getElementById('range-modal-quiz-title');
const rangeModalQuizSubtitle = document.getElementById('range-modal-quiz-subtitle');
const rangeStartQInput = document.getElementById('range-start-q-input');
const rangeEndQInput = document.getElementById('range-end-q-input');
const rangePartsGrid = document.getElementById('range-parts-grid');
const applyQuizRangeBtn = document.getElementById('apply-quiz-range-btn');

const toggleReorderFoldersBtn = document.getElementById('toggle-reorder-folders-btn');
const toggleReorderFoldersLabel = document.getElementById('toggle-reorder-folders-label');

let rangeModalTargetQuiz = null;
let rangeModalChunkSize = 50;
let isReorderingFolders = false;
let draggedSectionName = null;

// Auth & Cloud User State (MongoDB) - Safely parsed with zero crash on corrupted data
let currentUser = null;
try {
  currentUser = JSON.parse(localStorage.getItem('yt_current_user') || 'null');
} catch (_) {
  currentUser = null;
}
let authMode = 'login'; // 'login' or 'register'

// One-time cleanup for obsolete bloated localStorage keys from older versions
try {
  const legacyHist = localStorage.getItem('yt_transcript_history');
  if (legacyHist && (legacyHist.length > 200000 || legacyHist.includes('"full_data"'))) {
    localStorage.removeItem('yt_transcript_history');
  }
} catch (_) {}

const authModalBtn = document.getElementById('auth-modal-btn');
const userProfilePill = document.getElementById('user-profile-pill');
const userProfileBtn = document.getElementById('user-profile-btn');
const userProfileName = document.getElementById('user-profile-name');
const userProfileMenu = document.getElementById('user-profile-menu');
const userDropdownUsername = document.getElementById('user-dropdown-username');
const userCloudCount = document.getElementById('user-cloud-count');
const userSyncQuizzesBtn = document.getElementById('user-sync-quizzes-btn');
const userLogoutBtn = document.getElementById('user-logout-btn');

const authModal = document.getElementById('auth-modal');
const closeAuthModalBtn = document.getElementById('close-auth-modal-btn');
const authTabLogin = document.getElementById('auth-tab-login');
const authTabRegister = document.getElementById('auth-tab-register');
const authModalTitle = document.getElementById('auth-modal-title');
const authForm = document.getElementById('auth-form');
const authUsernameInput = document.getElementById('auth-username-input');
const authPasswordInput = document.getElementById('auth-password-input');
const authSubmitBtn = document.getElementById('auth-submit-btn');
const authSubmitText = document.getElementById('auth-submit-text');

// Share Modal DOM (Alphanumeric Code & Direct Link)
const exportCodeModal = document.getElementById('export-code-modal');
const exportCodeQuizTitle = document.getElementById('export-code-quiz-title');
const exportCodeBadge = document.getElementById('export-code-badge');
const sharePinDisplay = document.getElementById('share-pin-display');
const copySharePinBtn = document.getElementById('copy-share-pin-btn');
const shareLinkInput = document.getElementById('share-link-input');
const copyShareLinkBtn = document.getElementById('copy-share-link-btn');
const showRawCodeBtn = document.getElementById('show-raw-code-btn');
const rawCodeContainer = document.getElementById('raw-code-container');
const exportCodeTextarea = document.getElementById('export-code-textarea');
const closeExportCodeModalBtn = document.getElementById('close-export-code-modal-btn');
const closeExportCodeBtn = document.getElementById('close-export-code-btn');

// Import Modal DOM (6-Digit PIN, Link or Code)
const importCodeModal = document.getElementById('import-code-modal');
const importCodeInput = document.getElementById('import-code-input');
const importCodeSectionSelect = document.getElementById('import-code-section-select');
const importCodeAddSectionBtn = document.getElementById('import-code-add-section-btn');
const closeImportCodeModalBtn = document.getElementById('close-import-code-modal-btn');
const cancelImportCodeBtn = document.getElementById('cancel-import-code-btn');
const submitImportCodeBtn = document.getElementById('submit-import-code-btn');

// Library Page DOM Elements
const libraryQuizzesGrid = document.getElementById('library-quizzes-grid');
const librarySectionPills = document.getElementById('library-section-pills');
const createSectionBtn = document.getElementById('create-section-btn');
const importQuizFile = document.getElementById('import-quiz-file');
const importCodeModalBtn = document.getElementById('import-code-modal-btn');
const librarySyncBtn = document.getElementById('library-sync-btn');

// Live Server Status Dot DOM Elements
const serverStatusPill = document.getElementById('server-status-pill');
const serverStatusPing = document.getElementById('server-status-ping');
const serverStatusDot = document.getElementById('server-status-dot');

let isServerOnline = true;
let healthCheckInterval = null;

// Toast DOM
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');

// Gemini API Key & Quota DOM
const navApiKeyBtn = document.getElementById('nav-api-key-btn');
const openApiKeyModalBtn = document.getElementById('open-api-key-modal-btn');
const apiKeyModal = document.getElementById('api-key-modal');
const closeApiKeyModalBtn = document.getElementById('close-api-key-modal-btn');
const cancelApiKeyBtn = document.getElementById('cancel-api-key-btn');
const saveApiKeyBtn = document.getElementById('save-api-key-btn');
const saveApiKeyBtnText = document.getElementById('save-api-key-btn-text');
const newGeminiKeyInput = document.getElementById('new-gemini-key-input');
const aiQuotaBanner = document.getElementById('ai-quota-banner');
const aiQuotaText = document.getElementById('ai-quota-text');
const modalQuotaStatusBadge = document.getElementById('modal-quota-status-badge');
const modalQuotaRenewRow = document.getElementById('modal-quota-renew-row');
const modalQuotaRenewTime = document.getElementById('modal-quota-renew-time');

// Delete Password Modal DOM
const deletePasswordModal = document.getElementById('delete-password-modal');
const closeDeleteModalBtn = document.getElementById('close-delete-modal-btn');
const cancelDeleteModalBtn = document.getElementById('cancel-delete-modal-btn');
const confirmDeleteModalBtn = document.getElementById('confirm-delete-modal-btn');
const deletePasswordInput = document.getElementById('delete-password-input');
const deleteTargetLabel = document.getElementById('delete-target-label');
const deletePasswordError = document.getElementById('delete-password-error');
const deletePasswordErrorText = document.getElementById('delete-password-error-text');
const toggleDeletePwdEye = document.getElementById('toggle-delete-pwd-eye');
const deletePwdEyeIcon = document.getElementById('delete-pwd-eye-icon');
let deletePasswordResolve = null;

let latestAiQuotaInfo = null;

async function checkAiQuotaStatus(refresh = false) {
  try {
    const res = await fetch(`/api/ai/status?refresh=${refresh}`);
    if (!res.ok) return;
    const data = await res.json();
    latestAiQuotaInfo = data;

    if (data.quota_exhausted) {
      if (aiQuotaBanner) aiQuotaBanner.classList.remove('hidden');
      if (aiQuotaText) {
        aiQuotaText.textContent = data.retry_in_human ? `Daily limit reached (Renews in ~${data.retry_in_human})` : 'Daily limit reached';
      }
      if (modalQuotaStatusBadge) {
        modalQuotaStatusBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span> <span class="text-rose-400">Quota Exhausted</span>`;
      }
      if (modalQuotaRenewRow) modalQuotaRenewRow.classList.remove('hidden');
      if (modalQuotaRenewTime) modalQuotaRenewTime.textContent = data.retry_in_human ? `~${data.retry_in_human}` : 'Soon';
    } else {
      if (aiQuotaBanner) aiQuotaBanner.classList.add('hidden');
      if (modalQuotaStatusBadge) {
        modalQuotaStatusBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400"></span> <span class="text-emerald-400">Active & Ready</span>`;
      }
      if (modalQuotaRenewRow) modalQuotaRenewRow.classList.add('hidden');
    }
  } catch (err) {
    console.warn('[AI Quota check warning]:', err);
  }
}

function openApiKeyModal() {
  if (apiKeyModal) {
    apiKeyModal.classList.remove('hidden');
    if (newGeminiKeyInput) {
      newGeminiKeyInput.value = '';
      setTimeout(() => newGeminiKeyInput.focus(), 100);
    }
    checkAiQuotaStatus(true);
  }
}

function closeApiKeyModal() {
  if (apiKeyModal) apiKeyModal.classList.add('hidden');
}

async function handleSaveApiKey() {
  if (!newGeminiKeyInput || !saveApiKeyBtn) return;
  const keyVal = newGeminiKeyInput.value.trim();
  if (!keyVal) {
    showToast('Please paste a Gemini API Key!', 'error');
    newGeminiKeyInput.focus();
    return;
  }

  saveApiKeyBtn.disabled = true;
  if (saveApiKeyBtnText) saveApiKeyBtnText.textContent = 'Verifying...';

  try {
    const res = await fetch('/api/ai/update_key', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ api_key: keyVal })
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.detail || 'Failed to verify key');
    }

    showToast('🎉 ' + data.message, 'success');
    closeApiKeyModal();
    checkAiQuotaStatus(true);
  } catch (err) {
    showToast(`❌ ${err.message}`, 'error');
  } finally {
    saveApiKeyBtn.disabled = false;
    if (saveApiKeyBtnText) saveApiKeyBtnText.textContent = 'Verify & Save';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
  updateAuthUI();
  syncQuizzesWithCloud(true);
  updateSavedQuizBadge();
  setupPWA();
  populateSectionDropdown();
  checkPreviousTranscript();
  setupNetworkListeners();
  startServerHealthMonitor();
  checkUrlSharedQuiz();
  checkAiQuotaStatus();
});

// ----------------------------------------------------
// PWA INSTALLATION & SERVICE WORKER
// ----------------------------------------------------

function setupPWA() {
  // Register Service Worker with auto-update mechanism
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').then((reg) => {
      // Force check for fresh worker on load
      reg.update().catch(() => {});

      reg.addEventListener('updatefound', () => {
        const newWorker = reg.installing;
        if (newWorker) {
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              newWorker.postMessage({ action: 'skipWaiting' });
            }
          });
        }
      });
    }).catch(err => {
      console.log('SW registration note:', err);
    });

    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!refreshing) {
        refreshing = true;
        window.location.reload();
      }
    });
  }

  // Listen for native install prompt
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (pwaInstallBtn) {
      pwaInstallBtn.classList.remove('hidden');
    }
  });

  if (pwaInstallBtn) {
    pwaInstallBtn.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          showToast('App installed successfully!', 'success');
          pwaInstallBtn.classList.add('hidden');
        }
        deferredPrompt = null;
      } else {
        showToast('App is ready! On Chrome/Edge click the Install icon in the address bar.', 'success');
      }
    });
  }
}

// ----------------------------------------------------
// OFFLINE & LOCAL STORAGE CACHING
// ----------------------------------------------------

function saveTranscriptToCache(data) {
  try {
    if (!data) return;
    try {
      localStorage.setItem('yt_last_transcript', JSON.stringify(data));
    } catch (quotaErr) {
      console.warn('[Storage Quota Warning] Could not cache entire transcript payload:', quotaErr);
    }

    let history = [];
    try {
      const raw = localStorage.getItem('yt_transcript_history');
      if (raw) history = JSON.parse(raw);
    } catch (e) {}

    const key = data.video_id || data.title;
    history = history.filter(item => (item.video_id || item.title) !== key);
    // Store only lightweight metadata, NEVER heavy full transcripts, to save 90% quota
    history.unshift({
      video_id: data.video_id,
      title: data.title,
      author: data.author,
      thumbnail: data.thumbnail,
      formatted_duration: data.formatted_duration,
      total_words: data.total_words,
      snippets_count: (data.snippets && data.snippets.length) || (data.transcript && data.transcript.length) || 0,
      saved_at: new Date().toISOString()
    });
    if (history.length > 10) history = history.slice(0, 10);
    try {
      localStorage.setItem('yt_transcript_history', JSON.stringify(history));
    } catch (_) {}
  } catch (e) {
    console.warn('Could not cache transcript:', e);
  }
}

function checkPreviousTranscript() {
  const restoreBanner = document.getElementById('restore-banner');
  const restoreTitle = document.getElementById('restore-title');
  const restoreMeta = document.getElementById('restore-meta');
  const restoreLoadBtn = document.getElementById('restore-load-btn');
  const restoreDismissBtn = document.getElementById('restore-dismiss-btn');

  if (!restoreBanner) return;

  try {
    const raw = localStorage.getItem('yt_last_transcript');
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || !saved.title) return;

    restoreTitle.textContent = saved.title;
    const count = (saved.snippets && saved.snippets.length) || (saved.transcript && saved.transcript.length) || 0;
    restoreMeta.textContent = `${count.toLocaleString()} captions • ${saved.formatted_duration || ''} • Saved locally (Ready Offline)`;
    restoreBanner.classList.remove('hidden');

    if (restoreLoadBtn) {
      restoreLoadBtn.onclick = () => {
        currentData = saved;
        currentVideoId = saved.video_id || null;
        displayVideoResults(saved);
        restoreBanner.classList.add('hidden');
        showToast('Restored previous transcript from local browser storage!', 'success');
      };
    }

    if (restoreDismissBtn) {
      restoreDismissBtn.onclick = () => {
        restoreBanner.classList.add('hidden');
      };
    }
  } catch (e) {
    console.warn('Error reading saved transcript:', e);
  }
}

function setupNetworkListeners() {
  window.addEventListener('offline', () => {
    showToast('Offline Mode: Saved transcripts & quizzes are available without internet.', 'info');
  });
  window.addEventListener('online', () => {
    showToast('Internet connected! You are back online.', 'success');
  });
}

// ----------------------------------------------------
// LIVE BACKEND SERVER STATUS & HEALTH MONITOR (ONLINE / OFFLINE)
// ----------------------------------------------------

function updateServerStatusUI(online) {
  isServerOnline = !!online;
  const userDot = document.getElementById('user-status-dot');
  const guestDot = document.getElementById('guest-status-dot');
  const userBtn = document.getElementById('user-profile-btn');
  const authBtn = document.getElementById('auth-modal-btn');

  if (online) {
    if (userDot) userDot.className = 'w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]';
    if (guestDot) guestDot.className = 'w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]';
    if (userBtn) {
      userBtn.classList.remove('border-rose-500/60');
      userBtn.classList.add('border-emerald-500/40');
      userBtn.title = 'Server: Online (Port 8000)';
    }
    if (authBtn) {
      authBtn.classList.remove('border-rose-500/60');
      authBtn.classList.add('border-surface-700');
      authBtn.title = 'Server: Online (Click to Login)';
    }
  } else {
    if (userDot) userDot.className = 'w-2 h-2 rounded-full bg-rose-500 animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.8)]';
    if (guestDot) guestDot.className = 'w-2 h-2 rounded-full bg-rose-500 animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.8)]';
    if (userBtn) {
      userBtn.classList.remove('border-emerald-500/40');
      userBtn.classList.add('border-rose-500/60');
      userBtn.title = 'Server: Offline (Click Desktop status file to start)';
    }
    if (authBtn) {
      authBtn.classList.remove('border-surface-700');
      authBtn.classList.add('border-rose-500/60');
      authBtn.title = 'Server: Offline (Click Desktop status file to start)';
    }
  }
}

async function checkServerHealth(manual = false) {
  try {
    const res = await fetch('/api/health', {
      cache: 'no-store'
    });

    if (res.ok) {
      updateServerStatusUI(true);
      if (manual) {
        showToast('🟢 Server is Online and active!', 'success');
      }
      return true;
    } else {
      throw new Error(`HTTP ${res.status}`);
    }
  } catch (err) {
    updateServerStatusUI(false);
    if (manual) {
      showToast('🔴 Server is Offline! Click Desktop status file to start.', 'error');
    }
    return false;
  }
}

function startServerHealthMonitor() {
  // Check once immediately on load
  checkServerHealth(false);

  // Check when user switches back to this browser tab (No constant 3s polling loop)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      checkServerHealth(false);
    }
  });

  window.addEventListener('focus', () => {
    checkServerHealth(false);
  });

  // Check on network online/offline events
  window.addEventListener('online', () => {
    checkServerHealth(false);
  });
  window.addEventListener('offline', () => {
    updateServerStatusUI(false);
  });

  // Manual click on status dot
  if (serverStatusPill) {
    serverStatusPill.addEventListener('click', () => {
      checkServerHealth(true);
    });
  }
}

function setupEventListeners() {
  // Desktop Navigation
  navHomeBtn.addEventListener('click', () => switchPage('home'));
  navQuizBtn.addEventListener('click', () => switchPage('quiz'));
  navLibraryBtn.addEventListener('click', () => switchPage('library'));

  // Mobile Bottom Bar Navigation
  document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mobile-nav-btn').forEach(b => {
        b.classList.remove('active', 'text-white', 'font-bold');
        b.classList.add('text-slate-400');
      });
      btn.classList.add('active', 'text-white', 'font-bold');
      btn.classList.remove('text-slate-400');
      switchPage(btn.dataset.target);
    });
  });

  if (jumpToQuizBtn) {
    jumpToQuizBtn.addEventListener('click', () => {
      if (currentQuizData) {
        switchPage('quiz');
      } else {
        const configCard = document.getElementById('quiz-config-card');
        if (configCard) {
          configCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    });
  }

  // Input events
  urlInput.addEventListener('input', () => {
    clearBtn.classList.toggle('hidden', !urlInput.value);
  });

  clearBtn.addEventListener('click', () => {
    urlInput.value = '';
    clearBtn.classList.add('hidden');
    urlInput.focus();
  });

  document.querySelectorAll('.sample-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      urlInput.value = btn.dataset.url;
      clearBtn.classList.remove('hidden');
      fetchTranscript(urlInput.value);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const url = urlInput.value.trim();
    if (!url) return;

    if (url.includes('localhost') || url.includes('127.0.0.1')) {
      showToast('Yeh website ka address hai! Yahan YouTube video ka link dalein (jaise https://www.youtube.com/watch?v=...)', 'error');
      urlInput.select();
      return;
    }

    if (!url.includes('youtube.com') && !url.includes('youtu.be') && url.length !== 11) {
      showToast('Please enter a valid YouTube video URL (e.g. https://www.youtube.com/watch?v=...)', 'error');
      urlInput.focus();
      return;
    }

    fetchTranscript(url);
  });

  errorRetry.addEventListener('click', () => {
    errorState.classList.add('hidden');
    urlInput.focus();
  });

  // Mode Tabs (YouTube Link vs Direct Text Paste)
  if (tabYtLink && tabPasteText) {
    tabYtLink.addEventListener('click', () => switchToInputMode('link'));
    tabPasteText.addEventListener('click', () => switchToInputMode('paste'));
  }
  if (cancelManualPasteBtn) {
    cancelManualPasteBtn.addEventListener('click', () => switchToInputMode('link'));
  }
  if (errorPasteBtn) {
    errorPasteBtn.addEventListener('click', () => {
      errorState.classList.add('hidden');
      switchToInputMode('paste');
    });
  }
  if (submitManualPasteBtn) {
    submitManualPasteBtn.addEventListener('click', handleManualPasteSubmit);
  }

  languageSelect.addEventListener('change', () => {
    if (currentVideoId) fetchTranscript(currentVideoId, languageSelect.value);
  });

  searchInput.addEventListener('input', renderTranscript);

  togglePlayerBtn.addEventListener('click', togglePlayer);
  closePlayerBtn.addEventListener('click', togglePlayer);

  copyBtn.addEventListener('click', copyTranscript);

  exportDropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    exportMenu.classList.toggle('hidden');
  });

  document.addEventListener('click', () => {
    exportMenu.classList.add('hidden');
  });

  downloadTxt.addEventListener('click', () => downloadFile('txt'));
  downloadSrt.addEventListener('click', () => downloadFile('srt'));
  downloadJson.addEventListener('click', () => downloadFile('json'));

  const dlHeaderBtn = document.getElementById('download-transcript-header-btn');
  if (dlHeaderBtn) {
    dlHeaderBtn.addEventListener('click', () => downloadFile('txt'));
  }

  // Custom question count toggle
  quizCountSelect.addEventListener('change', () => {
    if (quizCountSelect.value === 'custom') {
      customCountInput.classList.remove('hidden');
      customCountInput.focus();
    } else {
      customCountInput.classList.add('hidden');
    }
  });

  // Quiz Arena Buttons
  generateQuizBtn.addEventListener('click', handleGenerateQuiz);
  if (quizModeFullBtn) {
    quizModeFullBtn.addEventListener('click', () => setQuizGenerationMode('full'));
  }
  if (quizModeSectionBtn) {
    quizModeSectionBtn.addEventListener('click', () => setQuizGenerationMode('section'));
  }
  if (quizResetRangeBtn) {
    quizResetRangeBtn.addEventListener('click', () => initQuizSectionRange(currentData));
  }
  if (quizStartSlider) {
    quizStartSlider.addEventListener('input', () => {
      quizRangeInputError = null;
      const val = parseInt(quizStartSlider.value, 10) || 0;
      quizSectionStartSec = Math.min(val, Math.max(0, quizSectionEndSec - 1));
      quizStartSlider.value = quizSectionStartSec;
      if (quizStartTimeInput) quizStartTimeInput.value = formatTimestamp(quizSectionStartSec);
      updateQuizRangeUI();
    });
  }
  if (quizEndSlider) {
    quizEndSlider.addEventListener('input', () => {
      quizRangeInputError = null;
      const val = parseInt(quizEndSlider.value, 10) || 0;
      quizSectionEndSec = Math.max(val, Math.min(quizMaxDurationSec, quizSectionStartSec + 1));
      quizEndSlider.value = quizSectionEndSec;
      if (quizEndTimeInput) quizEndTimeInput.value = formatTimestamp(quizSectionEndSec);
      updateQuizRangeUI();
    });
  }
  if (quizStartTimeInput) {
    quizStartTimeInput.addEventListener('change', () => applyTimeInputChange('start'));
    quizStartTimeInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyTimeInputChange('start');
      }
    });
  }
  if (quizEndTimeInput) {
    quizEndTimeInput.addEventListener('change', () => applyTimeInputChange('end'));
    quizEndTimeInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyTimeInputChange('end');
      }
    });
  }
  if (quizUsePlayerStartBtn) {
    quizUsePlayerStartBtn.addEventListener('click', () => applyPlayerTimeToRange('start'));
  }
  if (quizUsePlayerEndBtn) {
    quizUsePlayerEndBtn.addEventListener('click', () => applyPlayerTimeToRange('end'));
  }
  if (quizStartPlus1mBtn) {
    quizStartPlus1mBtn.addEventListener('click', () => adjustRangeBySeconds('start', 60));
  }
  if (quizStartMinus1mBtn) {
    quizStartMinus1mBtn.addEventListener('click', () => adjustRangeBySeconds('start', -60));
  }
  if (quizEndPlus1mBtn) {
    quizEndPlus1mBtn.addEventListener('click', () => adjustRangeBySeconds('end', 60));
  }
  if (quizEndMinus1mBtn) {
    quizEndMinus1mBtn.addEventListener('click', () => adjustRangeBySeconds('end', -60));
  }
  retakeQuizBtn.addEventListener('click', resetCurrentQuiz);
  finishRetakeBtn.addEventListener('click', resetCurrentQuiz);
  if (finishLibraryBtn) {
    finishLibraryBtn.addEventListener('click', () => switchPage('library'));
  }
  if (finishChoosePartBtn) {
    finishChoosePartBtn.addEventListener('click', () => {
      if (currentQuizData) openQuizRangeModal(currentQuizData);
    });
  }
  if (finishNextPartBtn) {
    finishNextPartBtn.addEventListener('click', handleStartNextQuizPart);
  }
  if (openQuizRangeBtn) {
    openQuizRangeBtn.addEventListener('click', () => {
      if (currentQuizData) openQuizRangeModal(currentQuizData);
    });
  }
  downloadQuizJsonBtn.addEventListener('click', downloadQuizAsJson);
  downloadQuizTextBtn.addEventListener('click', downloadQuizAsPrintableText);
  toggleAllHindiBtn.addEventListener('click', toggleAllQuestionsLanguage);
  if (shareQuizCodeBtn) {
    shareQuizCodeBtn.addEventListener('click', () => openQuizCodeModal(currentQuizData));
  }
  if (pushActiveQuizMongoBtn) {
    pushActiveQuizMongoBtn.addEventListener('click', handlePushActiveQuizToMongo);
  }
  if (emptyImportCodeBtn) {
    emptyImportCodeBtn.addEventListener('click', openImportCodeModal);
  }

  // Quiz Arena View Mode Controls (1-by-1 Focus Mode vs All Questions)
  if (viewModeSingleBtn) {
    viewModeSingleBtn.addEventListener('click', () => setQuizViewMode('single'));
  }
  if (viewModeAllBtn) {
    viewModeAllBtn.addEventListener('click', () => setQuizViewMode('all'));
  }
  if (toggleQuizDetailsBtn && quizDetailsDrawer) {
    toggleQuizDetailsBtn.addEventListener('click', () => {
      const isHidden = quizDetailsDrawer.classList.toggle('hidden');
      if (quizDetailsArrowIcon) {
        if (isHidden) {
          quizDetailsArrowIcon.classList.remove('rotate-180');
        } else {
          quizDetailsArrowIcon.classList.add('rotate-180');
        }
      }
    });
  }
  if (quizPrevQBtn) {
    quizPrevQBtn.addEventListener('click', () => {
      const { startIdx } = getNormalizedQuizRange();
      if (currentQuestionIndex > startIdx) {
        currentQuestionIndex--;
        updateQuizViewDisplay();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }
  if (quizNextQBtn) {
    quizNextQBtn.addEventListener('click', () => {
      const { endIdx } = getNormalizedQuizRange();
      if (currentQuizData && currentQuestionIndex < endIdx) {
        currentQuestionIndex++;
        updateQuizViewDisplay();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  // Keyboard navigation for 1-by-1 Focus Mode (Left / Right Arrow Keys)
  document.addEventListener('keydown', (e) => {
    if (activePage !== 'quiz' || currentQuizViewMode !== 'single' || !currentQuizData) return;
    if (quizRangeModal && !quizRangeModal.classList.contains('hidden')) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    const { startIdx, endIdx } = getNormalizedQuizRange();
    if (e.key === 'ArrowLeft' && currentQuestionIndex > startIdx) {
      currentQuestionIndex--;
      updateQuizViewDisplay();
    } else if (e.key === 'ArrowRight' && currentQuestionIndex < endIdx) {
      currentQuestionIndex++;
      updateQuizViewDisplay();
    }
  });

  if (toggleReorderFoldersBtn) {
    toggleReorderFoldersBtn.addEventListener('click', () => {
      isReorderingFolders = !isReorderingFolders;
      updateReorderFoldersButtonUI();
      renderLibrarySections();
    });
  }

  // Global listener to close 3-dot kebab dropdown menus when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown-container')) {
      document.querySelectorAll('.card-menu-dropdown').forEach(d => d.classList.add('hidden'));
    }
  });

  // Library Page: Add New Folder & File / Code Import
  createSectionBtn.addEventListener('click', handleCreateNewSection);
  importQuizFile.addEventListener('change', handleImportQuizFile);
  if (importCodeModalBtn) {
    importCodeModalBtn.addEventListener('click', openImportCodeModal);
  }
  if (librarySyncBtn) {
    librarySyncBtn.addEventListener('click', () => syncQuizzesWithCloud(false));
  }
  if (pushAllQuizzesMongoBtn) {
    pushAllQuizzesMongoBtn.addEventListener('click', handlePushAllQuizzesToMongo);
  }

  // Library Sort Select (Sort by Heading / Title A-Z by default)
  if (librarySortSelect) {
    librarySortSelect.addEventListener('change', renderLibraryQuizzesGrid);
  }

  // MongoDB Cloud Directory / Catalog Modal Listeners
  if (openMongoCatalogBtn) {
    openMongoCatalogBtn.addEventListener('click', openMongoCatalogModal);
  }
  if (closeMongoCatalogBtn) {
    closeMongoCatalogBtn.addEventListener('click', closeMongoCatalogModal);
  }
  if (refreshMongoCatalogBtn) {
    refreshMongoCatalogBtn.addEventListener('click', () => fetchAndRenderMongoCatalog(mongoCatalogSearch ? mongoCatalogSearch.value : ''));
  }
  const syncAllCatalogToLibraryBtn = document.getElementById('sync-all-catalog-to-library-btn');
  if (syncAllCatalogToLibraryBtn) {
    syncAllCatalogToLibraryBtn.addEventListener('click', async () => {
      if (!mongoCatalogQuizzes || mongoCatalogQuizzes.length === 0) return;
      syncAllCatalogToLibraryBtn.disabled = true;
      syncAllCatalogToLibraryBtn.innerHTML = '<i class="fa-solid fa-spinner animate-spin text-xs"></i> <span>Importing...</span>';

      const localQuizzes = getSavedQuizzes();
      let merged = [...localQuizzes];
      let addedCount = 0;

      mongoCatalogQuizzes.forEach(item => {
        const exists = merged.findIndex(l => (item.code && l.code === item.code) || (item.id && l.id === item.id));
        if (exists === -1) {
          merged.push({
            id: item.id || ('quiz_' + item.code),
            title: item.title || 'Video Quiz',
            section: item.section || 'General',
            total_questions: item.total_questions || 0,
            savedAt: item.savedAt || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            score: item.score || null,
            code: item.code,
            share_code: item.code,
            video_id: item.video_id || ''
          });
          addedCount++;
        }
      });

      const currentSections = getStoredSections();
      const dynamicSections = new Set(currentSections);
      merged.forEach(q => {
        if (q && q.section && typeof q.section === 'string' && q.section.trim()) {
          dynamicSections.add(q.section.trim());
        }
      });
      saveStoredSections(Array.from(dynamicSections));

      saveSavedQuizzesLocally(merged);
      updateSavedQuizBadge();
      populateSectionDropdown();
      renderLibrarySections();
      renderLibraryQuizzesGrid();
      renderMongoCatalogItems(mongoCatalogSearch ? mongoCatalogSearch.value : '');

      syncAllCatalogToLibraryBtn.disabled = false;
      syncAllCatalogToLibraryBtn.innerHTML = '<i class="fa-solid fa-check text-xs text-emerald-400"></i> <span>All Imported!</span>';
      showToast(`🎉 Imported all ${mongoCatalogQuizzes.length} MongoDB quizzes into your Library!`, 'success');

      setTimeout(() => {
        if (syncAllCatalogToLibraryBtn) {
          syncAllCatalogToLibraryBtn.innerHTML = '<i class="fa-solid fa-cloud-arrow-down text-[11px]"></i> <span>Import All to Library</span>';
        }
      }, 3000);
    });
  }
  if (mongoCatalogSearch) {
    let searchDebounceTimer = null;
    mongoCatalogSearch.addEventListener('input', (e) => {
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(() => {
        renderMongoCatalogItems(e.target.value);
      }, 180);
    });
  }
  if (mongoCatalogModal) {
    mongoCatalogModal.addEventListener('click', (e) => {
      if (e.target === mongoCatalogModal) closeMongoCatalogModal();
    });
  }

  // 6-Digit Share Modal Listeners
  if (closeExportCodeModalBtn) closeExportCodeModalBtn.addEventListener('click', closeQuizCodeModal);
  if (closeExportCodeBtn) closeExportCodeBtn.addEventListener('click', closeQuizCodeModal);

  // Gemini API Key & Quota Modal Listeners
  if (navApiKeyBtn) navApiKeyBtn.addEventListener('click', openApiKeyModal);
  if (openApiKeyModalBtn) openApiKeyModalBtn.addEventListener('click', openApiKeyModal);
  if (closeApiKeyModalBtn) closeApiKeyModalBtn.addEventListener('click', closeApiKeyModal);
  if (cancelApiKeyBtn) cancelApiKeyBtn.addEventListener('click', closeApiKeyModal);
  if (saveApiKeyBtn) saveApiKeyBtn.addEventListener('click', handleSaveApiKey);
  if (apiKeyModal) {
    apiKeyModal.addEventListener('click', (e) => {
      if (e.target === apiKeyModal) closeApiKeyModal();
    });
  }

  // Delete Password Modal Listeners
  if (closeDeleteModalBtn) closeDeleteModalBtn.addEventListener('click', () => closeDeletePasswordModal(false));
  if (cancelDeleteModalBtn) cancelDeleteModalBtn.addEventListener('click', () => closeDeletePasswordModal(false));
  if (confirmDeleteModalBtn) confirmDeleteModalBtn.addEventListener('click', handleConfirmDeleteModal);
  if (deletePasswordModal) {
    deletePasswordModal.addEventListener('click', (e) => {
      if (e.target === deletePasswordModal) closeDeletePasswordModal(false);
    });
  }
  if (deletePasswordInput) {
    deletePasswordInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleConfirmDeleteModal();
      } else if (e.key === 'Escape') {
        closeDeletePasswordModal(false);
      }
    });
  }
  if (toggleDeletePwdEye && deletePasswordInput && deletePwdEyeIcon) {
    toggleDeletePwdEye.addEventListener('click', () => {
      const isMasked = deletePasswordInput.style.webkitTextSecurity !== 'none';
      deletePasswordInput.style.webkitTextSecurity = isMasked ? 'none' : 'disc';
      deletePwdEyeIcon.className = isMasked ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
    });
  }
  if (copySharePinBtn) {
    copySharePinBtn.addEventListener('click', () => {
      const pin = sharePinDisplay ? sharePinDisplay.textContent.trim() : '';
      if (pin && pin !== '------') {
        navigator.clipboard.writeText(pin);
        showToast(`Short Code ${pin} copied!`, 'success');
      }
    });
  }
  if (copyShareLinkBtn) {
    copyShareLinkBtn.addEventListener('click', () => {
      const link = shareLinkInput ? shareLinkInput.value.trim() : '';
      if (link) {
        navigator.clipboard.writeText(link);
        showToast('Direct Quiz Link copied!', 'success');
      }
    });
  }
  if (showRawCodeBtn) {
    showRawCodeBtn.addEventListener('click', () => {
      if (rawCodeContainer) rawCodeContainer.classList.toggle('hidden');
    });
  }
  if (exportCodeModal) {
    exportCodeModal.addEventListener('click', (e) => {
      if (e.target === exportCodeModal) closeQuizCodeModal();
    });
  }

  // 6-Digit Import Modal Listeners
  if (closeImportCodeModalBtn) closeImportCodeModalBtn.addEventListener('click', closeImportCodeModal);
  if (cancelImportCodeBtn) cancelImportCodeBtn.addEventListener('click', closeImportCodeModal);
  if (submitImportCodeBtn) submitImportCodeBtn.addEventListener('click', handleExecuteImportCode);
  if (importCodeAddSectionBtn) importCodeAddSectionBtn.addEventListener('click', handleAddSectionFromImportModal);
  if (importCodeInput) {
    importCodeInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleExecuteImportCode();
      }
    });
  }
  if (importCodeModal) {
    importCodeModal.addEventListener('click', (e) => {
      if (e.target === importCodeModal) closeImportCodeModal();
    });
  }

  // Quiz Title Rename & Customization Modal Listeners
  if (editActiveQuizTitleBtn) {
    editActiveQuizTitleBtn.addEventListener('click', () => openEditQuizModal({ type: 'active' }));
  }
  if (activeQuizTitle) {
    activeQuizTitle.addEventListener('click', () => openEditQuizModal({ type: 'active' }));
  }
  if (closeEditModalBtn) {
    closeEditModalBtn.addEventListener('click', closeEditQuizModal);
  }
  if (cancelEditModalBtn) {
    cancelEditModalBtn.addEventListener('click', closeEditQuizModal);
  }
  if (saveEditModalBtn) {
    saveEditModalBtn.addEventListener('click', saveQuizCustomizationFromModal);
  }
  if (modalAddSectionBtn) {
    modalAddSectionBtn.addEventListener('click', handleAddSectionFromModal);
  }
  if (modalQuizTitleInput) {
    modalQuizTitleInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') saveQuizCustomizationFromModal();
      if (e.key === 'Escape') closeEditQuizModal();
    });
  }
  if (editQuizModal) {
    editQuizModal.addEventListener('click', (e) => {
      if (e.target === editQuizModal) closeEditQuizModal();
    });
  }

  // MongoDB Cloud Auth Listeners
  if (authModalBtn) {
    authModalBtn.addEventListener('click', () => openAuthModal('login'));
  }
  if (closeAuthModalBtn) {
    closeAuthModalBtn.addEventListener('click', closeAuthModal);
  }
  if (authModal) {
    authModal.addEventListener('click', (e) => {
      if (e.target === authModal) closeAuthModal();
    });
  }
  if (authTabLogin) {
    authTabLogin.addEventListener('click', () => switchAuthTab('login'));
  }
  if (authTabRegister) {
    authTabRegister.addEventListener('click', () => switchAuthTab('register'));
  }
  if (authForm) {
    authForm.addEventListener('submit', handleAuthSubmit);
  }
  if (userProfileBtn) {
    userProfileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (userProfileMenu) userProfileMenu.classList.toggle('hidden');
    });
  }
  if (userSyncQuizzesBtn) {
    userSyncQuizzesBtn.addEventListener('click', () => {
      if (userProfileMenu) userProfileMenu.classList.add('hidden');
      syncQuizzesWithCloud(false);
    });
  }
  if (userLogoutBtn) {
    userLogoutBtn.addEventListener('click', () => {
      if (userProfileMenu) userProfileMenu.classList.add('hidden');
      handleLogout();
    });
  }
  document.addEventListener('click', (e) => {
    if (userProfileMenu && !userProfileMenu.contains(e.target) && !userProfileBtn?.contains(e.target)) {
      userProfileMenu.classList.add('hidden');
    }
  });
}

function switchToInputMode(mode) {
  if (mode === 'link') {
    form?.classList.remove('hidden');
    manualPasteBox?.classList.add('hidden');
    tabYtLink?.classList.add('bg-surface-800', 'text-white', 'font-bold', 'border-surface-700', 'shadow-sm');
    tabYtLink?.classList.remove('text-slate-400');
    tabPasteText?.classList.remove('bg-surface-800', 'text-white', 'font-bold', 'border-surface-700', 'shadow-sm');
    tabPasteText?.classList.add('text-slate-400');
    urlInput?.focus();
  } else {
    form?.classList.add('hidden');
    manualPasteBox?.classList.remove('hidden');
    tabPasteText?.classList.add('bg-surface-800', 'text-white', 'font-bold', 'border-surface-700', 'shadow-sm');
    tabPasteText?.classList.remove('text-slate-400');
    tabYtLink?.classList.remove('bg-surface-800', 'text-white', 'font-bold', 'border-surface-700', 'shadow-sm');
    tabYtLink?.classList.add('text-slate-400');
    manualTranscriptInput?.focus();
  }
}

function formatTimestamp(seconds) {
  const s = Math.floor(seconds || 0);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) {
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  }
  return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
}

function handleManualPasteSubmit() {
  const text = manualTranscriptInput?.value.trim();
  if (!text) {
    showToast('Please paste transcript or lecture dialogue text!', 'error');
    manualTranscriptInput?.focus();
    return;
  }

  const title = manualTitleInput?.value.trim() || 'Custom Lecture Notes';
  const words = text.split(/\s+/).filter(Boolean);
  const totalWords = words.length;

  const rawLines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  let parsedItems = [];
  let currentTime = 0;

  for (let line of rawLines) {
    const tsMatch = line.match(/^\[?(\d{1,2}:\d{2}(?::\d{2})?)\]?\s*(.*)$/);
    if (tsMatch) {
      const timeStr = tsMatch[1];
      const content = tsMatch[2].trim();
      const parts = timeStr.split(':').map(Number);
      let sec = 0;
      if (parts.length === 3) sec = parts[0] * 3600 + parts[1] * 60 + parts[2];
      else if (parts.length === 2) sec = parts[0] * 60 + parts[1];
      if (content) {
        parsedItems.push({
          start: sec,
          duration: 3,
          formatted_start: timeStr,
          text: content
        });
      }
    } else {
      parsedItems.push({
        start: currentTime,
        duration: 3,
        formatted_start: formatTimestamp(currentTime),
        text: line
      });
      currentTime += 3;
    }
  }

  if (parsedItems.length === 0) {
    parsedItems = [{
      start: 0,
      duration: 5,
      formatted_start: "00:00",
      text: text
    }];
  }

  const durationSec = parsedItems[parsedItems.length - 1].start + 5;

  currentVideoId = '';
  currentData = {
    video_id: '',
    title: title,
    author: 'Direct Input',
    author_url: '',
    thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=300&q=80',
    total_words: totalWords,
    duration_seconds: durationSec,
    formatted_duration: formatTimestamp(durationSec),
    transcript: parsedItems,
    timestamped_text: parsedItems.map(p => `[${p.formatted_start}] ${p.text}`).join('\n'),
    plain_text: parsedItems.map(p => p.text).join(' '),
    srt_content: '',
    available_languages: [{ language: 'English', language_code: 'en' }]
  };

  saveTranscriptToCache(customData);
  renderCurrentView();
  showToast('Transcript loaded! Ready for Quiz Arena.', 'success');
}

// ----------------------------------------------------
// MULTI-PAGE ROUTER (Home, Quiz Arena, Library)
// ----------------------------------------------------

function switchPage(pageKey) {
  pageHome.classList.add('hidden');
  pageQuiz.classList.add('hidden');
  pageLibrary.classList.add('hidden');

  [navHomeBtn, navQuizBtn, navLibraryBtn].forEach(btn => {
    btn.classList.remove('active', 'text-white', 'bg-surface-800', 'shadow-md');
    btn.classList.add('text-slate-400');
  });

  if (pageKey === 'home') {
    pageHome.classList.remove('hidden');
    navHomeBtn.classList.add('active', 'text-white', 'bg-surface-800', 'shadow-md');
    navHomeBtn.classList.remove('text-slate-400');
  } else if (pageKey === 'quiz') {
    pageQuiz.classList.remove('hidden');
    navQuizBtn.classList.add('active', 'text-white', 'bg-surface-800', 'shadow-md');
    navQuizBtn.classList.remove('text-slate-400');

    const emptyCard = document.getElementById('quiz-empty-card');
    if (currentQuizData) {
      if (emptyCard) emptyCard.classList.add('hidden');
      quizPlayerCard.classList.remove('hidden');
    } else {
      if (emptyCard) emptyCard.classList.remove('hidden');
      quizPlayerCard.classList.add('hidden');
    }
  } else if (pageKey === 'library') {
    pageLibrary.classList.remove('hidden');
    navLibraryBtn.classList.add('active', 'text-white', 'bg-surface-800', 'shadow-md');
    navLibraryBtn.classList.remove('text-slate-400');
    renderLibrarySections();
    renderLibraryQuizzesGrid();
    if (currentUser && currentUser.username) {
      syncQuizzesWithCloud(true);
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ----------------------------------------------------
// FETCH TRANSCRIPT
// ----------------------------------------------------

async function fetchTranscript(urlOrId, selectedLang = null) {
  setLoading(true);
  errorState.classList.add('hidden');
  const startTime = Date.now();

  try {
    let apiUrl = `/api/transcript?url=${encodeURIComponent(urlOrId)}`;
    if (selectedLang) apiUrl += `&lang=${encodeURIComponent(selectedLang)}`;

    const res = await fetch(apiUrl);
    const data = await res.json();

    const elapsed = Date.now() - startTime;
    if (elapsed < 500) {
      await new Promise(r => setTimeout(r, 500 - elapsed));
    }

    if (!res.ok) throw new Error(data.detail || 'Failed to fetch transcript.');

    currentData = data;
    currentVideoId = data.video_id;

    saveTranscriptToCache(data);
    displayVideoResults(data);
    showToast('Transcript loaded successfully!', 'success');
  } catch (err) {
    const elapsed = Date.now() - startTime;
    if (elapsed < 500) {
      await new Promise(r => setTimeout(r, 500 - elapsed));
    }
    showError(err.message);
  } finally {
    setLoading(false);
  }
}

function setLoading(isLoading) {
  const restoreBanner = document.getElementById('restore-banner');
  if (isLoading) {
    loadingState.classList.remove('hidden');
    resultSection.classList.add('hidden');
    errorState.classList.add('hidden');
    if (restoreBanner) restoreBanner.classList.add('hidden');
    fetchBtn.disabled = true;
    fetchBtn.innerHTML = `<svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg><span>Extracting...</span>`;
  } else {
    loadingState.classList.add('hidden');
    fetchBtn.disabled = false;
    fetchBtn.innerHTML = `<span>Extract</span> <i class="fa-solid fa-arrow-right text-xs ml-1"></i>`;
  }
}

function showError(msg) {
  errorMessage.textContent = msg;
  errorState.classList.remove('hidden');
  resultSection.classList.add('hidden');
}

function displayVideoResults(data) {
  metaThumb.src = data.thumbnail;
  metaAuthor.textContent = data.author;
  metaTitle.textContent = data.title;
  statDuration.textContent = data.formatted_duration;
  statWords.textContent = Number(data.total_words).toLocaleString();

  languageSelect.innerHTML = '';
  if (data.available_languages && data.available_languages.length > 0) {
    data.available_languages.forEach(lang => {
      const opt = document.createElement('option');
      opt.value = lang.language_code;
      opt.textContent = `${lang.language}${lang.is_generated ? ' (Auto)' : ''}`;
      if (lang.language_code === data.language_code) opt.selected = true;
      languageSelect.appendChild(opt);
    });
  }

  if (!playerContainer.classList.contains('hidden')) {
    initOrUpdatePlayer(data.video_id);
  }

  const heroContainer = document.getElementById('home-hero-container');
  if (heroContainer) {
    heroContainer.classList.remove('my-auto', 'py-6', 'sm:py-16');
    heroContainer.classList.add('py-2', 'sm:py-4');
  }

  renderTranscript();
  initQuizSectionRange(data);
  resultSection.classList.remove('hidden');
  resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderTranscript() {
  if (!currentData) return;
  const query = searchInput.value.trim().toLowerCase();
  transcriptBody.innerHTML = '';

  currentData.snippets.forEach((snippet) => {
    const item = document.createElement('div');
    item.className = 'snippet-item flex items-start gap-2.5 p-2 rounded-xl hover:bg-surface-850 cursor-pointer transition-colors';

    item.addEventListener('click', () => {
      document.querySelectorAll('.snippet-item').forEach(el => el.classList.remove('active-playing'));
      item.classList.add('active-playing');
      seekToTime(snippet.start);
    });

    const highlightedText = highlightText(snippet.text, query);
    item.innerHTML = `
      <span class="shrink-0 font-mono text-[11px] text-red-400 bg-surface-950 px-2 py-0.5 rounded-lg border border-surface-800">${snippet.formatted_time}</span>
      <span class="flex-1 text-slate-300 text-xs sm:text-sm leading-relaxed">${highlightedText}</span>
    `;
    transcriptBody.appendChild(item);
  });
}

// ----------------------------------------------------
// AI QUIZ GENERATOR ENGINE & REAL-TIME PROGRESS TRACKER
// ----------------------------------------------------

let quizProgressInterval = null;

function startQuizProgressController(numQuestions) {
  if (quizProgressInterval) clearInterval(quizProgressInterval);

  // Realistic dynamic estimate based on question volume:
  // Base transcript analysis ~10s + ~0.35s per requested MCQ
  const estTotalSec = Math.max(12, Math.round(10 + numQuestions * 0.35));
  const startTime = Date.now();
  let currentPercent = 5;

  if (quizProgressBar) quizProgressBar.style.width = '5%';
  if (quizProgressPercent) quizProgressPercent.textContent = '5%';
  if (quizCountdownText) quizCountdownText.innerHTML = `<i class="fa-regular fa-clock text-amber-400 mr-1"></i>0s elapsed <span class="text-slate-500 mx-1">|</span> Est. ~${estTotalSec}s left`;

  const updateUI = () => {
    const elapsedSec = (Date.now() - startTime) / 1000;
    const elapsedInt = Math.floor(elapsedSec);

    // Dynamic, honest remaining or elapsed time display
    if (elapsedSec < estTotalSec) {
      const remainingSec = Math.max(1, Math.round(estTotalSec - elapsedSec));
      if (quizCountdownText) {
        quizCountdownText.innerHTML = `<i class="fa-regular fa-clock text-amber-400 mr-1"></i>${elapsedInt}s elapsed <span class="text-slate-500 mx-1">|</span> Est. ~${remainingSec}s left`;
      }
      // Smooth curve towards ~86% during estimated window
      const ratio = elapsedSec / estTotalSec;
      currentPercent = Math.min(86, Math.max(currentPercent, Math.round(5 + ratio * 81)));
    } else {
      // If taking longer than estimated, NEVER freeze at 1s!
      // Actively show real-time elapsed seconds so user sees AI is actively fact-checking!
      const overtime = elapsedSec - estTotalSec;
      if (quizCountdownText) {
        quizCountdownText.innerHTML = `<i class="fa-solid fa-spinner animate-spin text-rose-400 mr-1"></i>Deep Fact-Checking underway... <span class="font-bold text-amber-300 ml-1">(${elapsedInt}s)</span>`;
      }
      // Asymptotically advance from 86% towards 98% smoothly without stalling
      currentPercent = Math.min(98, Math.round(86 + (1 - Math.exp(-overtime / 20)) * 12));
    }

    if (quizProgressBar) quizProgressBar.style.width = `${currentPercent}%`;
    if (quizProgressPercent) quizProgressPercent.textContent = `${Math.floor(currentPercent)}%`;

    if (quizLoadingMsg && quizLoadingStage) {
      if (currentPercent < 22) {
        quizLoadingMsg.textContent = 'Analyzing lecture transcript & timestamps...';
        quizLoadingStage.innerHTML = '<i class="fa-solid fa-file-lines text-slate-400 text-[10px]"></i> <span>Stage 1/4: Analyzing lecture</span>';
      } else if (currentPercent < 55) {
        quizLoadingMsg.textContent = `Extracting key facts & formulating ${numQuestions} MCQs...`;
        quizLoadingStage.innerHTML = '<i class="fa-solid fa-brain text-indigo-400 text-[10px]"></i> <span>Stage 2/4: Formulating MCQs</span>';
      } else if (currentPercent < 82) {
        quizLoadingMsg.textContent = 'Dual-pass AI fact-checking & auditing answer keys...';
        quizLoadingStage.innerHTML = '<i class="fa-solid fa-shield-halved text-emerald-400 text-[10px]"></i> <span>Stage 3/4: Dual-Pass Fact-Checking</span>';
      } else {
        quizLoadingMsg.textContent = `Verifying question accuracy & explanation proofs (${elapsedInt}s)...`;
        quizLoadingStage.innerHTML = '<i class="fa-solid fa-check-double text-rose-400 text-[10px]"></i> <span>Stage 4/4: Final verification</span>';
      }
    }
  };

  updateUI();
  quizProgressInterval = setInterval(updateUI, 120);

  return {
    finish: () => {
      if (quizProgressInterval) clearInterval(quizProgressInterval);
      if (quizProgressBar) quizProgressBar.style.width = '100%';
      if (quizProgressPercent) quizProgressPercent.textContent = '100%';
      if (quizLoadingMsg) quizLoadingMsg.textContent = '✅ 100% Fact-Checked! Launching Quiz Arena...';
      if (quizCountdownText) quizCountdownText.innerHTML = '<i class="fa-solid fa-check text-emerald-400 mr-1"></i>Ready!';
    },
    stop: () => {
      if (quizProgressInterval) clearInterval(quizProgressInterval);
    }
  };
}

function parseTimestampInput(raw) {
  if (raw === null || raw === undefined) return null;
  const cleaned = String(raw).trim();
  if (!cleaned) return null;

  if (/^\d+$/.test(cleaned)) {
    const secs = parseInt(cleaned, 10);
    return Number.isFinite(secs) && secs >= 0 ? secs : null;
  }

  const parts = cleaned.split(':');
  if (parts.length !== 2 && parts.length !== 3) return null;
  if (!parts.every(p => /^\d+$/.test(p))) return null;

  const nums = parts.map(p => parseInt(p, 10));
  if (parts.length === 2) {
    const [m, s] = nums;
    if (s >= 60) return null;
    return m * 60 + s;
  } else {
    const [h, m, s] = nums;
    if (m >= 60 || s >= 60) return null;
    return h * 3600 + m * 60 + s;
  }
}

function getTranscriptDurationSeconds(data) {
  if (!data) return 60;
  if (typeof data.duration_seconds === 'number' && data.duration_seconds > 0) {
    return Math.max(1, Math.ceil(data.duration_seconds));
  }
  if (Array.isArray(data.snippets) && data.snippets.length > 0) {
    const last = data.snippets[data.snippets.length - 1];
    return Math.max(1, Math.ceil((last.start || 0) + (last.duration || 5)));
  }
  return 60;
}

function getFilteredSectionTranscript(data, startSec, endSec) {
  if (!data) return { text: '', lineCount: 0, wordCount: 0 };

  if (Array.isArray(data.snippets) && data.snippets.length > 0) {
    const matched = data.snippets.filter(s => {
      const st = Number(s.start || 0);
      return st >= startSec && st <= endSec;
    });
    const text = matched.map(s => `[${s.formatted_time || formatTimestamp(s.start)}] ${s.text}`).join('\n');
    const wordCount = matched.reduce((acc, s) => acc + (s.text ? s.text.trim().split(/\s+/).filter(Boolean).length : 0), 0);
    return { text, lineCount: matched.length, wordCount };
  }

  if (data.timestamped_text) {
    const lines = data.timestamped_text.split(/\r?\n/);
    const matchedLines = [];
    let wordCount = 0;
    for (const line of lines) {
      const m = line.trim().match(/^\[(\d{1,2}:\d{2}(?::\d{2})?)\]\s*(.*)$/);
      if (m) {
        const sec = parseTimestampInput(m[1]);
        if (sec !== null && sec >= startSec && sec <= endSec) {
          matchedLines.push(line.trim());
          wordCount += m[2].trim().split(/\s+/).filter(Boolean).length;
        }
      }
    }
    return { text: matchedLines.join('\n'), lineCount: matchedLines.length, wordCount };
  }

  return { text: '', lineCount: 0, wordCount: 0 };
}

function setQuizGenerationMode(mode) {
  quizGenerationMode = mode === 'section' ? 'section' : 'full';
  const isSection = quizGenerationMode === 'section';

  if (quizModeFullBtn && quizModeSectionBtn) {
    if (isSection) {
      quizModeFullBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 text-slate-400 hover:text-white cursor-pointer';
      quizModeSectionBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 bg-rose-600 text-white shadow-sm cursor-pointer';
    } else {
      quizModeFullBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 bg-rose-600 text-white shadow-sm cursor-pointer';
      quizModeSectionBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 text-slate-400 hover:text-white cursor-pointer';
    }
  }

  if (quizSectionRangePanel) {
    if (isSection) {
      quizSectionRangePanel.classList.remove('hidden');
      if (currentData && quizMaxDurationSec <= 0) {
        initQuizSectionRange(currentData);
      } else {
        updateQuizRangeUI();
      }
    } else {
      quizSectionRangePanel.classList.add('hidden');
    }
  }
}

function initQuizSectionRange(data) {
  quizMaxDurationSec = getTranscriptDurationSeconds(data);
  quizSectionStartSec = 0;
  quizSectionEndSec = quizMaxDurationSec;
  quizRangeInputError = null;

  if (quizVideoMaxDuration) {
    quizVideoMaxDuration.textContent = `Max: ${formatTimestamp(quizMaxDurationSec)}`;
  }
  if (quizStartSlider) {
    quizStartSlider.min = 0;
    quizStartSlider.max = quizMaxDurationSec;
    quizStartSlider.value = 0;
  }
  if (quizEndSlider) {
    quizEndSlider.min = 0;
    quizEndSlider.max = quizMaxDurationSec;
    quizEndSlider.value = quizMaxDurationSec;
  }
  if (quizStartTimeInput) {
    quizStartTimeInput.value = formatTimestamp(0);
  }
  if (quizEndTimeInput) {
    quizEndTimeInput.value = formatTimestamp(quizMaxDurationSec);
  }
  updateQuizRangeUI();
  fetchVideoChapters(data?.video_id);
}

function adjustRangeBySeconds(which, deltaSec) {
  quizRangeInputError = null;
  if (which === 'start') {
    const next = Math.max(0, Math.min(quizMaxDurationSec, quizSectionStartSec + deltaSec));
    quizSectionStartSec = next;
    if (quizStartTimeInput) quizStartTimeInput.value = formatTimestamp(next);
    if (quizStartSlider) quizStartSlider.value = next;
  } else {
    const next = Math.max(0, Math.min(quizMaxDurationSec, quizSectionEndSec + deltaSec));
    quizSectionEndSec = next;
    if (quizEndTimeInput) quizEndTimeInput.value = formatTimestamp(next);
    if (quizEndSlider) quizEndSlider.value = next;
  }
  updateQuizRangeUI();
}

async function fetchVideoChapters(videoId) {
  currentVideoChapters = [];
  renderQuizChapters([]);
  if (!videoId) return;

  try {
    const res = await fetch(`/api/chapters?url=${encodeURIComponent(videoId)}`);
    if (!res.ok) return;
    const payload = await res.json();
    // Ensure user hasn't switched to a different video while loading
    if (currentVideoId && currentVideoId !== videoId) return;
    currentVideoChapters = Array.isArray(payload.chapters) ? payload.chapters : [];
    renderQuizChapters(currentVideoChapters);
  } catch (e) {
    // Silently ignore if chapters unavailable
  }
}

function renderQuizChapters(chapters) {
  if (!quizChaptersContainer || !quizChaptersList) return;
  quizChaptersList.innerHTML = '';

  if (!chapters || chapters.length < 2) {
    quizChaptersContainer.classList.add('hidden');
    if (quizChaptersCount) quizChaptersCount.textContent = '';
    return;
  }

  quizChaptersContainer.classList.remove('hidden');
  if (quizChaptersCount) quizChaptersCount.textContent = `${chapters.length} sections`;

  chapters.forEach((ch) => {
    const endSec = ch.end_time !== null && ch.end_time !== undefined ? ch.end_time : quizMaxDurationSec;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-chapter-pill px-2.5 py-1 rounded-lg bg-surface-900 hover:bg-rose-500/20 border border-surface-700 hover:border-rose-500/50 text-[11px] text-slate-300 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer text-left';
    btn.innerHTML = `<span class="font-mono text-rose-400 font-bold">${ch.formatted_start}</span><span class="truncate max-w-[180px]">${escapeHtml(ch.title)}</span>`;
    btn.title = `${ch.formatted_start} - ${formatTimestamp(endSec)}: ${ch.title}`;

    btn.addEventListener('click', () => {
      quizRangeInputError = null;
      quizSectionStartSec = Math.max(0, Math.min(quizMaxDurationSec, ch.start_time));
      quizSectionEndSec = Math.max(quizSectionStartSec + 1, Math.min(quizMaxDurationSec, endSec));
      if (quizStartTimeInput) quizStartTimeInput.value = formatTimestamp(quizSectionStartSec);
      if (quizEndTimeInput) quizEndTimeInput.value = formatTimestamp(quizSectionEndSec);
      if (quizStartSlider) quizStartSlider.value = quizSectionStartSec;
      if (quizEndSlider) quizEndSlider.value = quizSectionEndSec;

      document.querySelectorAll('.quiz-chapter-pill').forEach(el => {
        el.classList.remove('border-rose-500', 'bg-rose-500/20', 'text-white');
      });
      btn.classList.add('border-rose-500', 'bg-rose-500/20', 'text-white');

      updateQuizRangeUI();
    });

    quizChaptersList.appendChild(btn);
  });
}

function applyTimeInputChange(which, silent = false) {
  const inputEl = which === 'start' ? quizStartTimeInput : quizEndTimeInput;
  const sliderEl = which === 'start' ? quizStartSlider : quizEndSlider;
  if (!inputEl) return;

  const parsed = parseTimestampInput(inputEl.value);
  if (parsed === null) {
    quizRangeInputError = `Invalid ${which === 'start' ? 'Start' : 'End'} time format. Use MM:SS or HH:MM:SS (e.g., 05:30).`;
    if (!silent) showToast(quizRangeInputError, 'error');
    updateQuizRangeUI();
    return;
  }

  quizRangeInputError = null;
  const clamped = Math.max(0, Math.min(quizMaxDurationSec, parsed));
  if (which === 'start') {
    quizSectionStartSec = clamped;
  } else {
    quizSectionEndSec = clamped;
  }
  inputEl.value = formatTimestamp(clamped);
  if (sliderEl) sliderEl.value = clamped;
  updateQuizRangeUI();
}

function applyPlayerTimeToRange(which) {
  if (!ytPlayer || !ytPlayerReady || typeof ytPlayer.getCurrentTime !== 'function') {
    showToast('Open and play the video player first to grab its current timestamp.', 'info');
    return;
  }
  const currentSec = Math.max(0, Math.min(quizMaxDurationSec, Math.floor(ytPlayer.getCurrentTime() || 0)));
  quizRangeInputError = null;
  if (which === 'start') {
    quizSectionStartSec = currentSec;
    if (quizStartTimeInput) quizStartTimeInput.value = formatTimestamp(currentSec);
    if (quizStartSlider) quizStartSlider.value = currentSec;
  } else {
    quizSectionEndSec = currentSec;
    if (quizEndTimeInput) quizEndTimeInput.value = formatTimestamp(currentSec);
    if (quizEndSlider) quizEndSlider.value = currentSec;
  }
  updateQuizRangeUI();
  showToast(`Set ${which === 'start' ? 'Start' : 'End'} Time to ${formatTimestamp(currentSec)}`, 'success');
}

function updateQuizRangeUI() {
  if (!quizRangeStatus || !quizRangeStatusText) return;

  const setStatusStyle = (isError) => {
    if (isError) {
      quizRangeStatus.className = 'text-xs rounded-xl px-3 py-2 bg-rose-500/10 border border-rose-500/30 text-rose-300 flex items-center justify-between gap-2 flex-wrap';
    } else {
      quizRangeStatus.className = 'text-xs rounded-xl px-3 py-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center justify-between gap-2 flex-wrap';
    }
  };

  if (quizRangeInputError) {
    setStatusStyle(true);
    quizRangeStatusText.innerHTML = `<i class="fa-solid fa-triangle-exclamation mr-1.5"></i>${quizRangeInputError}`;
    return;
  }

  if (quizSectionStartSec >= quizSectionEndSec) {
    setStatusStyle(true);
    quizRangeStatusText.innerHTML = `<i class="fa-solid fa-triangle-exclamation mr-1.5"></i>Start time (${formatTimestamp(quizSectionStartSec)}) must be before End time (${formatTimestamp(quizSectionEndSec)}).`;
    return;
  }

  const filtered = getFilteredSectionTranscript(currentData, quizSectionStartSec, quizSectionEndSec);
  if (filtered.lineCount === 0 || !filtered.text.trim()) {
    setStatusStyle(true);
    quizRangeStatusText.innerHTML = `<i class="fa-solid fa-triangle-exclamation mr-1.5"></i>No transcript captions found between ${formatTimestamp(quizSectionStartSec)} and ${formatTimestamp(quizSectionEndSec)}.`;
    return;
  }

  setStatusStyle(false);
  const sectionDur = quizSectionEndSec - quizSectionStartSec;
  quizRangeStatusText.innerHTML = `<i class="fa-solid fa-circle-check mr-1.5"></i>Selected: <strong>${formatTimestamp(quizSectionStartSec)} → ${formatTimestamp(quizSectionEndSec)}</strong> (Duration: ${formatTimestamp(sectionDur)}) • ${filtered.lineCount.toLocaleString()} captions (~${filtered.wordCount.toLocaleString()} words)`;
}

async function handleGenerateQuiz() {
  if (!currentData) {
    showToast('Please load a video transcript first on the Home page!', 'error');
    switchPage('home');
    return;
  }

  let transcriptToSend = currentData.timestamped_text;
  let sectionStartPayload = null;
  let sectionEndPayload = null;

  if (quizGenerationMode === 'section') {
    applyTimeInputChange('start', true);
    if (quizRangeInputError) {
      showToast(quizRangeInputError, 'error');
      return;
    }
    applyTimeInputChange('end', true);
    if (quizRangeInputError) {
      showToast(quizRangeInputError, 'error');
      return;
    }
    if (quizSectionStartSec >= quizSectionEndSec) {
      showToast('Start time must be before End time!', 'error');
      return;
    }
    const filtered = getFilteredSectionTranscript(currentData, quizSectionStartSec, quizSectionEndSec);
    if (filtered.lineCount === 0 || !filtered.text.trim()) {
      showToast('No transcript content found in the selected time range. Please widen the section.', 'error');
      return;
    }
    transcriptToSend = filtered.text;
    sectionStartPayload = quizSectionStartSec;
    sectionEndPayload = quizSectionEndSec;
  }

  let numQuestions = 25;
  if (quizCountSelect.value === 'custom') {
    numQuestions = parseInt(customCountInput.value, 10) || 25;
  } else {
    numQuestions = parseInt(quizCountSelect.value, 10) || 25;
  }

  numQuestions = Math.max(3, Math.min(500, numQuestions));
  const chosenSection = quizSectionSelect.value || 'General';

  generateQuizBtn.disabled = true;
  generateQuizBtn.innerHTML = `<i class="fa-solid fa-spinner animate-spin mr-1.5"></i> <span>Generating Fact-Checked MCQs...</span>`;
  quizLoadingSpinner.classList.remove('hidden');

  const progressTracker = startQuizProgressController(numQuestions);

  try {
    const defaultTitle = quizGenerationMode === 'section'
      ? `${currentData?.title || 'Video Quiz'} (${formatTimestamp(sectionStartPayload)} - ${formatTimestamp(sectionEndPayload)})`
      : (currentData?.title || 'Video Quiz');
    const customTitle = customQuizTitleInput && customQuizTitleInput.value.trim() ? customQuizTitleInput.value.trim() : defaultTitle;

    const requestBody = {
      video_id: currentVideoId,
      transcript_text: transcriptToSend,
      title: customTitle,
      num_questions: numQuestions,
      difficulty: 'all'
    };
    if (quizGenerationMode === 'section') {
      requestBody.start_time = sectionStartPayload;
      requestBody.end_time = sectionEndPayload;
    }

    const res = await fetch('/api/generate-quiz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody)
    });

    const quizData = await res.json();
    if (!res.ok) throw new Error(quizData.detail || 'Quiz generation failed.');

    progressTracker.finish();
    await new Promise(r => setTimeout(r, 400));

    currentQuizData = quizData;
    currentQuizData.title = customTitle || quizData.title || 'Video Quiz';
    currentQuizData.section = chosenSection;
    activeQuizBadge.classList.remove('hidden');

    // 1. Instantly switch to Quiz Arena & Render questions (0ms UI latency)
    switchPage('quiz');
    startQuizSession({
      rangeStart: 1,
      rangeEnd: quizData.questions.length,
      keepAnswers: false,
      startAtIdx: 0,
      saveProgress: false
    });
    showToast(`✨ Generated ${quizData.total_questions} pure concept MCQs! Ready to practice.`, 'success');

    // 2. Non-blocking Background Auto-Save to MongoDB & Local Cache
    autoSaveQuiz(currentQuizData, { section: chosenSection, title: currentQuizData.title }).catch(e => {
      console.warn('Background auto-save notice:', e);
    });
  } catch (err) {
    progressTracker.stop();
    const errMsg = err.message || '';
    if (errMsg.toLowerCase().includes('quota') || errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED')) {
      showToast(`⚠️ Gemini AI Daily Quota Limit Reached! Renews in ${latestAiQuotaInfo?.retry_in_human || 'a while'}. Add a free key to bypass.`, 'error');
      openApiKeyModal();
    } else {
      showToast(`Error: ${errMsg}`, 'error');
    }
  } finally {
    progressTracker.stop();
    generateQuizBtn.disabled = false;
    generateQuizBtn.innerHTML = `<i class="fa-solid fa-shield-halved mr-1.5"></i> <span>Generate Fact-Checked Concept MCQs</span>`;
    quizLoadingSpinner.classList.add('hidden');
  }
}

// ----------------------------------------------------
// QUIZ RANGE / PART ENGINE & COMPACT SOLVED TRACKER
// ----------------------------------------------------
try { localStorage.removeItem('yt_quiz_progress_map_v1'); } catch (_) {}
const QUIZ_SOLVED_STORAGE_KEY = 'yt_quiz_solved_v1';

function getQuizSolvedKey(quiz) {
  if (!quiz) return null;
  const k = quiz.storageId || quiz.id || quiz.code || quiz.share_code;
  return k ? String(k) : null;
}

function getAllSolvedMap() {
  try {
    const raw = localStorage.getItem(QUIZ_SOLVED_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
  } catch (_) {
    return {};
  }
}

function saveAllSolvedMap(map) {
  try {
    localStorage.setItem(QUIZ_SOLVED_STORAGE_KEY, JSON.stringify(map));
  } catch (_) {}
}

function getQuizSolvedSet(quiz) {
  const key = getQuizSolvedKey(quiz);
  if (!key) return new Set();
  const map = getAllSolvedMap();
  const arr = map[key] || (quiz?.code ? map[String(quiz.code)] : null) || [];
  return new Set(Array.isArray(arr) ? arr.map(String) : []);
}

function recordSolvedQuestion(quiz, qid) {
  const key = getQuizSolvedKey(quiz);
  if (!key || qid == null) return;
  const map = getAllSolvedMap();
  const set = new Set(Array.isArray(map[key]) ? map[key].map(String) : []);
  set.add(String(qid));
  map[key] = Array.from(set);
  saveAllSolvedMap(map);
}

function shiftQuizSolvedOnDelete(quiz, deletedQid) {
  const key = getQuizSolvedKey(quiz);
  if (!key) return;
  const map = getAllSolvedMap();
  const arr = Array.isArray(map[key]) ? map[key] : [];
  const next = [];
  arr.forEach(raw => {
    const n = parseInt(raw, 10);
    if (!isNaN(n)) {
      if (n < deletedQid) next.push(String(n));
      else if (n > deletedQid) next.push(String(n - 1));
    }
  });
  map[key] = next;
  saveAllSolvedMap(map);
}

function clearQuizSolved(quiz) {
  const key = getQuizSolvedKey(quiz);
  if (!key) return;
  const map = getAllSolvedMap();
  delete map[key];
  if (quiz?.code) delete map[String(quiz.code)];
  saveAllSolvedMap(map);
}

function getNormalizedQuizRange(quiz = currentQuizData, rangeObj = quizActiveRange) {
  const total = quiz && quiz.questions ? quiz.questions.length : 0;
  if (total === 0) {
    return { start: 1, end: 0, startIdx: 0, endIdx: -1, total: 0, count: 0, isSubRange: false };
  }
  const rawStart = rangeObj ? parseInt(rangeObj.start, 10) : 1;
  const rawEnd = rangeObj ? parseInt(rangeObj.end, 10) : total;
  const start = Math.max(1, Math.min(total, isNaN(rawStart) ? 1 : rawStart));
  const end = Math.max(start, Math.min(total, isNaN(rawEnd) ? total : rawEnd));
  return {
    start,
    end,
    startIdx: start - 1,
    endIdx: end - 1,
    total,
    count: end - start + 1,
    isSubRange: start > 1 || end < total
  };
}

function recalculateQuizScoreForRange() {
  const { startIdx, endIdx } = getNormalizedQuizRange();
  let correct = 0;
  let wrong = 0;
  let answeredInRange = 0;
  if (currentQuizData && currentQuizData.questions) {
    for (let idx = startIdx; idx <= endIdx; idx++) {
      const q = currentQuizData.questions[idx];
      if (!q) continue;
      const qid = q.id || idx + 1;
      const ans = quizUserAnswers[qid];
      if (ans) {
        answeredInRange++;
        const corr = (q.correct_answer || '').trim().charAt(0).toUpperCase();
        if (ans === corr) correct++;
        else wrong++;
      }
    }
  }
  quizScore = { correct, wrong, answeredInRange };
}

function updateActiveQuizRangeBadge() {
  if (!activeQuizRangeLabel || !openQuizRangeBtn) return;
  const { start, end, total, isSubRange } = getNormalizedQuizRange();
  if (total === 0) {
    activeQuizRangeLabel.textContent = 'Parts';
    return;
  }
  if (isSubRange) {
    activeQuizRangeLabel.textContent = `Q${start}–${end}`;
    openQuizRangeBtn.className = 'px-2 py-1 bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/35 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-all shadow-sm';
  } else {
    activeQuizRangeLabel.textContent = 'Parts';
    openQuizRangeBtn.className = 'px-2 py-1 bg-surface-800 hover:bg-surface-750 text-slate-300 hover:text-white border border-surface-700 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-all shadow-sm';
  }
}

function startQuizSession(options = {}) {
  if (!currentQuizData || !currentQuizData.questions) return;
  const total = currentQuizData.questions.length;

  if (options.rangeStart != null || options.rangeEnd != null) {
    quizActiveRange = {
      start: options.rangeStart ?? 1,
      end: options.rangeEnd ?? total
    };
  } else {
    quizActiveRange = { start: 1, end: total };
  }

  quizUserAnswers = {};
  const { startIdx, endIdx } = getNormalizedQuizRange();

  if (options.startAtIdx != null) {
    currentQuestionIndex = Math.max(startIdx, Math.min(endIdx, options.startAtIdx));
  } else {
    currentQuestionIndex = startIdx;
  }

  isGlobalHindi = false;
  globalLangLabel.textContent = 'All in Hindi';

  recalculateQuizScoreForRange();

  activeQuizTitle.textContent = currentQuizData.title || 'Video Quiz';
  if (activeQuizSectionBadge) {
    activeQuizSectionBadge.textContent = currentQuizData.section || 'General';
  }

  updateActiveQuizRangeBadge();
  updateQuizScoreUI();
  if (currentQuizData.code) {
    updateAutoSaveUI(currentUser ? 'saved_cloud' : 'saved_local', currentQuizData.code);
  } else {
    updateAutoSaveUI('saved_local');
  }
  renderQuizPlayer();
  quizResultsCard.classList.add('hidden');

  const emptyCard = document.getElementById('quiz-empty-card');
  if (emptyCard) emptyCard.classList.add('hidden');
  quizPlayerCard.classList.remove('hidden');
}

function resetCurrentQuiz() {
  if (!currentQuizData || !currentQuizData.questions) return;
  const { start, end, startIdx, isSubRange } = getNormalizedQuizRange();

  startQuizSession({
    rangeStart: start,
    rangeEnd: end,
    startAtIdx: startIdx
  });
  if (isSubRange) {
    showToast(`Restarted Q${start}–Q${end}.`, 'info');
  }
}

function renderQuizPlayer() {
  quizQuestionsList.innerHTML = '';
  const { startIdx, endIdx } = getNormalizedQuizRange();

  for (let idx = startIdx; idx <= endIdx; idx++) {
    const q = currentQuizData.questions[idx];
    if (!q) continue;
    const qCard = document.createElement('div');
    const qid = q.id || idx + 1;
    qCard.id = `q-card-${qid}`;
    qCard.className = 'bg-surface-950 border border-surface-800 rounded-3xl p-4 sm:p-6 shadow-xl space-y-3.5';

    const timestampSec = parseTimestampToSeconds(q.timestamp || '00:00');
    const isHindi = q.isHindi || false;
    const qText = isHindi && q.hindi ? q.hindi.question : q.question;
    const qOptions = isHindi && q.hindi ? q.hindi.options : q.options;
    const qExplanation = isHindi && q.hindi ? q.hindi.explanation : q.explanation;

    qCard.innerHTML = `
      <div class="flex items-center justify-between text-xs pb-1 border-b border-surface-850">
        <div class="flex items-center gap-2">
          <span class="min-w-6 h-6 px-1.5 rounded-lg bg-surface-850 font-mono font-bold text-slate-300 flex items-center justify-center text-xs shadow-inner">
            ${idx + 1}
          </span>
          <span class="text-[11px] text-slate-400 font-medium">${q.difficulty || 'Concept'}</span>
          ${q.origin_quiz_title ? `
            <span class="text-[10px] text-rose-300 bg-rose-950/40 border border-rose-800/40 px-2 py-0.5 rounded-lg truncate max-w-[150px] hidden sm:inline-flex items-center gap-1" title="From: ${escapeHtml(q.origin_quiz_title)}">
              <i class="fa-solid fa-layer-group text-[8px] text-rose-400"></i>
              <span class="truncate">${escapeHtml(q.origin_quiz_title)}</span>
            </span>
          ` : ''}
        </div>

        <div class="flex items-center gap-1.5 sm:gap-2">
          <!-- 1-Click Hindi / English Translate Button -->
          <button 
            class="translate-q-btn flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-surface-900 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 transition-all cursor-pointer"
            data-qid="${qid}"
            title="Translate question between English and Hindi"
          >
            <i class="fa-solid fa-language text-xs"></i>
            <span class="translate-q-label">${isHindi ? 'English' : 'हिंदी'}</span>
          </button>

          <!-- Timestamp Open on YouTube Button -->
          <button 
            type="button"
            class="flex items-center gap-1.5 font-mono text-[11px] text-rose-400 bg-surface-900 hover:bg-rose-600 hover:text-white px-2 py-0.5 rounded-lg border border-surface-800 cursor-pointer transition-colors group" 
            onclick="openYouTubeAtTimestamp(${timestampSec}, '${escapeHtml(currentQuizData.video_id || currentVideoId || '')}')" 
            title="Open YouTube video at ${q.timestamp}"
          >
            <i class="fa-brands fa-youtube text-[11px] text-rose-500 group-hover:text-white"></i>
            <span>${q.timestamp || '00:00'}</span>
            <i class="fa-solid fa-arrow-up-right-from-square text-[8px] opacity-70 group-hover:opacity-100"></i>
          </button>

          <!-- NEW: Delete Individual Question Button -->
          <button 
            class="delete-single-q-btn p-1.5 text-slate-500 hover:text-red-400 hover:bg-surface-850 rounded-lg cursor-pointer transition-colors"
            data-qid="${qid}"
            title="Delete this question from quiz"
          >
            <i class="fa-solid fa-trash-can text-xs"></i>
          </button>
        </div>
      </div>

      <!-- Question Title -->
      <h4 class="font-bold text-white text-xs sm:text-base leading-snug" id="q-text-${qid}">
        ${escapeHtml(qText)}
      </h4>

      <!-- 4 Options Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3" id="options-group-${qid}">
        ${qOptions.map((opt) => {
          const letter = opt.trim().charAt(0).toUpperCase();
          const cleanOptText = opt.replace(/^[A-D]\)\s*/, '');
          const answeredLetter = quizUserAnswers[qid];
          const correctLetter = (q.correct_answer || '').trim().charAt(0).toUpperCase();
          
          let btnClass = 'quiz-option-btn text-left p-3 rounded-2xl border text-xs sm:text-sm text-slate-200 transition-all flex items-start gap-2.5 group ';
          let iconHtml = '<i class="option-icon hidden text-sm mt-0.5 shrink-0"></i>';
          let disabledAttr = '';

          if (answeredLetter) {
            disabledAttr = 'disabled';
            if (letter === correctLetter) {
              btnClass += 'bg-emerald-950/70 border-emerald-500 text-emerald-300';
              iconHtml = '<i class="option-icon fa-solid fa-circle-check text-emerald-400 text-sm mt-0.5 shrink-0"></i>';
            } else if (letter === answeredLetter) {
              btnClass += 'bg-rose-950/70 border-rose-500 text-rose-300';
              iconHtml = '<i class="option-icon fa-solid fa-circle-xmark text-rose-400 text-sm mt-0.5 shrink-0"></i>';
            } else {
              btnClass += 'bg-surface-900 border-surface-800 opacity-40';
            }
          } else {
            btnClass += 'bg-surface-900 hover:bg-surface-800 border-surface-800 cursor-pointer';
          }

          return `
            <button 
              class="${btnClass}"
              data-qid="${qid}"
              data-letter="${letter}"
              ${disabledAttr}
            >
              <span class="shrink-0 w-5 h-5 rounded-md bg-surface-950 text-slate-300 font-mono font-bold text-xs flex items-center justify-center group-hover:bg-amber-500 group-hover:text-black transition-colors">
                ${letter}
              </span>
              <span class="flex-1 mt-0.5">${escapeHtml(cleanOptText)}</span>
              ${iconHtml}
            </button>
          `;
        }).join('')}
      </div>

      <!-- Explanation Box -->
      <div id="explanation-${qid}" class="${quizUserAnswers[qid] ? '' : 'hidden'} p-3.5 rounded-2xl bg-surface-900 border border-surface-800 text-xs text-slate-300 animate-fadeIn space-y-2">
        <div class="flex items-center justify-between text-xs pb-1 border-b border-surface-850">
          <strong class="text-white flex items-center gap-1.5">
            <i class="fa-solid fa-lightbulb text-amber-400"></i> Explanation & Solution
          </strong>
        </div>
        <p class="text-slate-300 leading-relaxed text-xs" id="exp-text-${qid}">
          ${escapeHtml(qExplanation || 'Refer to the video timestamp for detailed concept.')}
        </p>
        ${q.verified_fact ? `
          <div class="mt-2 pt-2 border-t border-surface-850 flex items-start gap-2 text-[11px] text-emerald-300 bg-emerald-950/20 p-2 rounded-xl border border-emerald-900/30">
            <i class="fa-solid fa-check-double text-emerald-400 mt-0.5 shrink-0"></i>
            <div class="leading-relaxed">
              <strong class="text-emerald-200">Verified Evidence:</strong> ${escapeHtml(q.verified_fact)}
            </div>
          </div>
        ` : ''}
      </div>
    `;

    quizQuestionsList.appendChild(qCard);
  }

  // Attach option clicks
  document.querySelectorAll('.quiz-option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      handleAnswerSelect(btn.dataset.qid, btn.dataset.letter);
    });
  });

  // Attach individual question translate clicks
  document.querySelectorAll('.translate-q-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const qid = btn.dataset.qid;
      toggleQuestionLanguage(qid);
    });
  });

  // Attach individual question delete clicks
  document.querySelectorAll('.delete-single-q-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const qid = btn.dataset.qid;
      handleDeleteSingleQuestion(qid);
    });
  });

  // Apply current View Mode (1-by-1 Focus Mode vs All Questions)
  updateQuizViewDisplay();
}

function setQuizViewMode(mode) {
  currentQuizViewMode = mode;
  localStorage.setItem('quiz_view_mode', mode);
  updateQuizViewDisplay();
}

function updateQuizViewDisplay() {
  if (!currentQuizData || !currentQuizData.questions || currentQuizData.questions.length === 0) {
    if (quizJumpNavContainer) quizJumpNavContainer.classList.add('hidden');
    if (quizSingleNavContainer) quizSingleNavContainer.classList.add('hidden');
    return;
  }

  const { startIdx, endIdx, total } = getNormalizedQuizRange();
  if (currentQuestionIndex < startIdx || currentQuestionIndex > endIdx) {
    currentQuestionIndex = startIdx;
  }

  // Update mode toggle buttons
  if (viewModeSingleBtn && viewModeAllBtn) {
    if (currentQuizViewMode === 'single') {
      viewModeSingleBtn.className = 'px-2.5 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer text-white bg-rose-600 shadow-sm';
      viewModeAllBtn.className = 'px-2.5 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer text-slate-400 hover:text-white hover:bg-surface-850';
    } else {
      viewModeAllBtn.className = 'px-2.5 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer text-white bg-rose-600 shadow-sm';
      viewModeSingleBtn.className = 'px-2.5 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer text-slate-400 hover:text-white hover:bg-surface-850';
    }
  }

  if (currentQuizViewMode === 'single') {
    // Show navigator containers
    if (quizJumpNavContainer) quizJumpNavContainer.classList.remove('hidden');
    if (quizSingleNavContainer) quizSingleNavContainer.classList.remove('hidden');

    // Show ONLY active question card within active range
    for (let idx = startIdx; idx <= endIdx; idx++) {
      const q = currentQuizData.questions[idx];
      if (!q) continue;
      const qid = q.id || idx + 1;
      const card = document.getElementById(`q-card-${qid}`);
      if (card) {
        card.style.display = (idx === currentQuestionIndex) ? 'block' : 'none';
      }
    }

    // Render Jump Pills for active range
    let activePillEl = null;
    if (quizJumpPills) {
      quizJumpPills.innerHTML = '';
      for (let idx = startIdx; idx <= endIdx; idx++) {
        const q = currentQuizData.questions[idx];
        if (!q) continue;
        const qid = q.id || idx + 1;
        const pill = document.createElement('button');
        const isCurrent = (idx === currentQuestionIndex);
        const answeredLetter = quizUserAnswers[qid];
        const correctLetter = (q.correct_answer || '').trim().charAt(0).toUpperCase();

        let baseClasses = 'shrink-0 min-w-7 h-7 px-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center ';
        if (isCurrent) {
          baseClasses += 'ring-2 ring-rose-500 bg-rose-600 text-white shadow-md shadow-rose-600/30 ';
          activePillEl = pill;
        } else if (answeredLetter) {
          if (answeredLetter === correctLetter) {
            baseClasses += 'bg-emerald-950/80 border border-emerald-500/50 text-emerald-400 ';
          } else {
            baseClasses += 'bg-rose-950/80 border border-rose-500/50 text-rose-400 ';
          }
        } else {
          baseClasses += 'bg-surface-850 text-slate-400 hover:text-slate-200 hover:bg-surface-800 border border-surface-750 ';
        }

        pill.className = baseClasses;
        pill.innerHTML = `<span>${idx + 1}</span>`;
        pill.title = `Jump to Question ${idx + 1}`;
        pill.addEventListener('click', () => {
          currentQuestionIndex = idx;
          updateQuizViewDisplay();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        quizJumpPills.appendChild(pill);
      }

      // Smoothly center the active pill inside the horizontal strip without scrolling the whole page
      if (activePillEl) {
        quizJumpPills.scrollLeft = Math.max(
          0,
          activePillEl.offsetLeft - (quizJumpPills.clientWidth / 2) + (activePillEl.clientWidth / 2)
        );
      }
    }

    // Update bottom pagination indicator and buttons
    if (quizSingleIndicator) {
      quizSingleIndicator.textContent = `Question ${currentQuestionIndex + 1} of ${total}`;
    }
    if (quizPrevQBtn) {
      quizPrevQBtn.disabled = (currentQuestionIndex <= startIdx);
    }
    if (quizNextQBtn) {
      quizNextQBtn.disabled = (currentQuestionIndex >= endIdx);
    }

  } else {
    // All Questions Mode: Show all cards in active range
    if (quizJumpNavContainer) quizJumpNavContainer.classList.add('hidden');
    if (quizSingleNavContainer) quizSingleNavContainer.classList.add('hidden');

    for (let idx = startIdx; idx <= endIdx; idx++) {
      const q = currentQuizData.questions[idx];
      if (!q) continue;
      const qid = q.id || idx + 1;
      const card = document.getElementById(`q-card-${qid}`);
      if (card) {
        card.style.display = 'block';
      }
    }
  }
}

function handleAnswerSelect(questionId, selectedLetter) {
  if (quizUserAnswers[questionId]) return;

  const question = currentQuizData.questions.find((q, idx) => (q.id || idx + 1) == questionId);
  if (!question) return;

  const correctLetter = (question.correct_answer || '').trim().charAt(0).toUpperCase();
  quizUserAnswers[questionId] = selectedLetter;

  const container = document.getElementById(`options-group-${questionId}`);
  const btns = container.querySelectorAll('.quiz-option-btn');
  const isCorrect = selectedLetter === correctLetter;

  btns.forEach(btn => {
    btn.disabled = true;
    btn.classList.remove('hover:bg-surface-800', 'cursor-pointer');
    const bLetter = btn.dataset.letter;
    const icon = btn.querySelector('.option-icon');

    if (bLetter === correctLetter) {
      btn.classList.add('bg-emerald-950/70', 'border-emerald-500', 'text-emerald-300');
      if (icon) {
        icon.className = 'option-icon fa-solid fa-circle-check text-emerald-400';
        icon.classList.remove('hidden');
      }
    } else if (bLetter === selectedLetter && !isCorrect) {
      btn.classList.add('bg-rose-950/70', 'border-rose-500', 'text-rose-300');
      if (icon) {
        icon.className = 'option-icon fa-solid fa-circle-xmark text-rose-400';
        icon.classList.remove('hidden');
      }
    } else {
      btn.classList.add('opacity-40');
    }
  });

  const expBox = document.getElementById(`explanation-${questionId}`);
  if (expBox) expBox.classList.remove('hidden');

  recalculateQuizScoreForRange();
  recordSolvedQuestion(currentQuizData, questionId);
  updateQuizScoreUI();
  updateQuizViewDisplay();

  const { count } = getNormalizedQuizRange();
  if (count > 0 && quizScore.answeredInRange === count) {
    showQuizResults();
  }
}

function updateQuizScoreUI() {
  const { count } = getNormalizedQuizRange();
  const answered = quizScore.answeredInRange || 0;

  quizQProgress.textContent = `${answered}/${count}`;
  quizScoreCorrect.textContent = quizScore.correct;
  quizScoreWrong.textContent = quizScore.wrong;
}

function showQuizResults(silent = false) {
  const { start, end, total, count, isSubRange } = getNormalizedQuizRange();
  if (count <= 0) return;
  const percent = Math.round((quizScore.correct / count) * 100);

  if (isSubRange) {
    quizFinalScoreText.innerHTML = `Part <strong class="text-amber-300">Q${start}–Q${end}</strong> completed! You scored <strong class="text-white text-lg font-bold">${quizScore.correct} out of ${count}</strong> (${percent}%)`;
  } else {
    quizFinalScoreText.innerHTML = `You scored <strong class="text-white text-lg font-bold">${quizScore.correct} out of ${count}</strong> (${percent}%)`;
  }

  if (finishNextPartBtn && finishNextPartLabel) {
    if (end < total) {
      const spanSize = Math.max(1, Math.min(count, total - end));
      const nextStart = end + 1;
      const nextEnd = Math.min(total, end + spanSize);
      finishNextPartLabel.textContent = `Next Part (Q${nextStart}–${nextEnd})`;
      finishNextPartBtn.classList.remove('hidden');
    } else {
      finishNextPartBtn.classList.add('hidden');
    }
  }

  quizResultsCard.classList.remove('hidden');
  if (!silent) {
    quizResultsCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    showToast(isSubRange ? `Part Q${start}–${end} completed: ${percent}%!` : `Quiz completed: ${percent}%!`, 'success');
    const scoreBadgeText = isSubRange ? `${quizScore.correct}/${count} (Q${start}-${end})` : `${quizScore.correct}/${total}`;
    autoSaveQuiz(currentQuizData, { score: scoreBadgeText });
  }
}

function handleStartNextQuizPart() {
  if (!currentQuizData || !currentQuizData.questions) return;
  const { end, total, count } = getNormalizedQuizRange();
  if (end >= total) return;
  const partLen = Math.max(1, count);
  const nextStart = end + 1;
  const nextEnd = Math.min(total, end + partLen);
  startQuizSession({
    rangeStart: nextStart,
    rangeEnd: nextEnd,
    startAtIdx: nextStart - 1
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  showToast(`Started Q${nextStart}–Q${nextEnd}!`, 'success');
}

// ----------------------------------------------------
// DELETE INDIVIDUAL QUESTION FROM QUIZ (PASSWORD PROTECTED)
// ----------------------------------------------------

async function handleDeleteSingleQuestion(questionId) {
  if (!currentQuizData || !currentQuizData.questions) return;

  const targetIndex = currentQuizData.questions.findIndex((q, idx) => (q.id || idx + 1) == questionId);
  if (targetIndex === -1) return;

  const auth = await promptDeletePassword(`Question #${targetIndex + 1}: "${(currentQuizData.questions[targetIndex].question || '').slice(0, 45)}..."`);
  if (!auth || !auth.success) return;

  // 1. Shift user answers so keys strictly match re-indexed questions (1-based)
  const deletedQid = targetIndex + 1;
  const shiftedAnswers = {};
  Object.keys(quizUserAnswers).forEach(key => {
    const numKey = parseInt(key, 10);
    if (!isNaN(numKey)) {
      if (numKey < deletedQid) {
        shiftedAnswers[numKey] = quizUserAnswers[key];
      } else if (numKey > deletedQid) {
        shiftedAnswers[numKey - 1] = quizUserAnswers[key];
      }
      // deleted question answer is discarded
    }
  });
  quizUserAnswers = shiftedAnswers;

  // 2. Remove question from array
  currentQuizData.questions.splice(targetIndex, 1);

  // 3. Re-index remaining questions strictly 1..N
  currentQuizData.questions.forEach((q, idx) => {
    q.id = idx + 1;
  });
  currentQuizData.total_questions = currentQuizData.questions.length;

  // Adjust active range if end exceeds new total
  const newTotal = currentQuizData.questions.length;
  if (newTotal === 0) {
    quizActiveRange = { start: 1, end: 0 };
    currentQuestionIndex = 0;
  } else {
    if (quizActiveRange.end > newTotal) quizActiveRange.end = newTotal;
    if (quizActiveRange.start > newTotal) quizActiveRange.start = newTotal;
    if (quizActiveRange.end < quizActiveRange.start) quizActiveRange.end = quizActiveRange.start;
    const { startIdx, endIdx } = getNormalizedQuizRange();
    if (currentQuestionIndex > endIdx) currentQuestionIndex = endIdx;
    if (currentQuestionIndex < startIdx) currentQuestionIndex = startIdx;
  }

  // 4. Recalculate quiz scores & shift solved tracker
  shiftQuizSolvedOnDelete(currentQuizData, deletedQid);
  recalculateQuizScoreForRange();
  updateActiveQuizRangeBadge();

  // 5. Auto-save the updated questions list to both localStorage and MongoDB in background
  autoSaveQuiz(currentQuizData).catch(() => {});

  showToast(`Question #${targetIndex + 1} deleted successfully.`, 'success');
  renderQuizPlayer();
  updateQuizViewDisplay();
  updateQuizScoreUI();
}

// ----------------------------------------------------
// FREE 1-CLICK HINDI TRANSLATION ENGINE
// ----------------------------------------------------

async function toggleQuestionLanguage(questionId) {
  const question = currentQuizData.questions.find((q, idx) => (q.id || idx + 1) == questionId);
  if (!question) return;

  const btn = document.querySelector(`.translate-q-btn[data-qid="${questionId}"]`);
  const label = btn ? btn.querySelector('.translate-q-label') : null;

  if (question.hindi) {
    question.isHindi = !question.isHindi;
    updateQuestionCardDOM(question);
    if (label) label.textContent = question.isHindi ? 'English' : 'हिंदी';
    return;
  }

  if (btn) btn.disabled = true;
  if (label) label.innerHTML = '<i class="fa-solid fa-spinner animate-spin text-[10px] mr-1"></i> Translating...';

  try {
    const res = await fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: question.question,
        options: question.options,
        explanation: question.explanation,
        target_lang: 'hi'
      })
    });

    const data = await res.json();
    if (data.question) {
      question.hindi = data;
      question.isHindi = true;
      updateQuestionCardDOM(question);
      if (label) label.textContent = 'English';
      showToast('Question translated to Hindi!', 'success');
    } else {
      throw new Error('Empty translation received');
    }
  } catch (err) {
    console.error('Translation failed:', err);
    showToast('Translation error: Could not connect to translation service.', 'error');
    if (label) label.textContent = 'हिंदी';
  } finally {
    if (btn) btn.disabled = false;
  }
}

function updateQuestionCardDOM(q) {
  const qid = q.id;
  const isHindi = q.isHindi;
  const qText = isHindi && q.hindi ? q.hindi.question : q.question;
  const qOptions = isHindi && q.hindi ? q.hindi.options : q.options;
  const qExplanation = isHindi && q.hindi ? q.hindi.explanation : q.explanation;

  const qTitleEl = document.getElementById(`q-text-${qid}`);
  if (qTitleEl) qTitleEl.textContent = qText;

  const expEl = document.getElementById(`exp-text-${qid}`);
  if (expEl) expEl.textContent = qExplanation;

  const group = document.getElementById(`options-group-${qid}`);
  if (group) {
    const btns = group.querySelectorAll('.quiz-option-btn');
    btns.forEach((btn, i) => {
      const opt = qOptions[i] || '';
      // Strip any letter prefixes (A, B, C, D, ए, बी, सी, डी, क, ख, ग, घ)
      const cleanOpt = opt.replace(/^[A-Da-d\u0915-\u0928\u090f\u092c\u0938\u0921][\)\.\:\-]\s*|^\([A-Da-d\u0915-\u0928\u090f\u092c\u0938\u0921]\)\s*/, '');
      const span = btn.querySelector('span.flex-1');
      if (span) span.textContent = cleanOpt;
    });
  }
}

async function toggleAllQuestionsLanguage() {
  if (!currentQuizData || !currentQuizData.questions || currentQuizData.questions.length === 0) return;

  const { startIdx, endIdx } = getNormalizedQuizRange();
  const activeQuestions = currentQuizData.questions.slice(startIdx, endIdx + 1);
  if (activeQuestions.length === 0) return;

  isGlobalHindi = !isGlobalHindi;
  toggleAllHindiBtn.disabled = true;

  if (!isGlobalHindi) {
    // Switch active range questions back to English immediately
    for (const q of activeQuestions) {
      q.isHindi = false;
      updateQuestionCardDOM(q);
      const btn = document.querySelector(`.translate-q-btn[data-qid="${q.id}"]`);
      if (btn) {
        const label = btn.querySelector('.translate-q-label');
        if (label) label.textContent = 'हिंदी';
      }
    }
    toggleAllHindiBtn.disabled = false;
    globalLangLabel.textContent = 'All in Hindi';
    showToast('Switched back to English', 'info');
    return;
  }

  // Find questions needing translation in active range
  const needed = activeQuestions.filter(q => !q.hindi);
  if (needed.length === 0) {
    for (const q of activeQuestions) {
      q.isHindi = true;
      updateQuestionCardDOM(q);
      const btn = document.querySelector(`.translate-q-btn[data-qid="${q.id}"]`);
      if (btn) {
        const label = btn.querySelector('.translate-q-label');
        if (label) label.textContent = 'English';
      }
    }
    toggleAllHindiBtn.disabled = false;
    globalLangLabel.textContent = 'View in English';
    showToast('Switched to Hindi', 'success');
    return;
  }

  globalLangLabel.innerHTML = '<i class="fa-solid fa-spinner animate-spin text-xs mr-1"></i> Translating...';
  showToast(`Translating ${needed.length} questions to Hindi...`, 'info');

  try {
    // Fast parallel batch translation in chunks of 10
    const batchSize = 10;
    for (let i = 0; i < needed.length; i += batchSize) {
      const slice = needed.slice(i, i + batchSize);
      try {
        const res = await fetch('/api/translate/batch', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            questions: slice.map(q => ({
              id: q.id,
              question: q.question,
              options: q.options,
              explanation: q.explanation
            })),
            target_lang: 'hi'
          })
        });

        if (res.ok) {
          const data = await res.json();
          const translations = data.translations || {};
          for (const q of slice) {
            if (translations[String(q.id)]) {
              q.hindi = translations[String(q.id)];
            }
            q.isHindi = true;
            updateQuestionCardDOM(q);
            const btn = document.querySelector(`.translate-q-btn[data-qid="${q.id}"]`);
            if (btn) {
              const label = btn.querySelector('.translate-q-label');
              if (label) label.textContent = 'English';
            }
          }
        }
      } catch (e) {
        console.warn('Batch translate failed for slice:', e);
      }
    }

    // Apply isHindi = true across active range questions
    for (const q of activeQuestions) {
      q.isHindi = true;
      updateQuestionCardDOM(q);
      const btn = document.querySelector(`.translate-q-btn[data-qid="${q.id}"]`);
      if (btn) {
        const label = btn.querySelector('.translate-q-label');
        if (label) label.textContent = 'English';
      }
    }

    showToast('Quiz translated to Hindi successfully!', 'success');
  } finally {
    toggleAllHindiBtn.disabled = false;
    globalLangLabel.textContent = 'View in English';
  }
}

// ----------------------------------------------------
// DEDICATED SAVED QUIZZES LIBRARY PAGE & FOLDERS
// ----------------------------------------------------

function getStoredSections() {
  let sections = DEFAULT_SECTIONS;
  try {
    const raw = localStorage.getItem('yt_quiz_sections');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) sections = parsed;
    }
  } catch (e) {
    sections = DEFAULT_SECTIONS;
  }

  // Dynamically include any section present in saved quizzes
  const dynamicSet = new Set(sections);
  getSavedQuizzes().forEach(q => {
    if (q && q.section && typeof q.section === 'string' && q.section.trim()) {
      dynamicSet.add(q.section.trim());
    }
  });
  return Array.from(dynamicSet);
}

function saveStoredSections(sections) {
  localStorage.setItem('yt_quiz_sections', JSON.stringify(sections));
}

function populateSectionDropdown() {
  if (!quizSectionSelect) return;
  const sections = getStoredSections().filter(s => s !== 'All');
  quizSectionSelect.innerHTML = '';
  sections.forEach(sec => {
    const opt = document.createElement('option');
    opt.value = sec;
    opt.textContent = sec;
    quizSectionSelect.appendChild(opt);
  });
}

function handleCreateNewSection() {
  const name = prompt('Enter new Section / Folder name (e.g. "Biology", "World History", "UPSC Paper 1"):');
  if (!name || !name.trim()) return;

  const clean = name.trim();
  const sections = getStoredSections();
  if (!sections.includes(clean)) {
    sections.push(clean);
    saveStoredSections(sections);
    populateSectionDropdown();
    renderLibrarySections();
    showToast(`Created folder "${clean}"!`, 'success');
  }
}

function updateReorderFoldersButtonUI() {
  if (librarySectionPills) {
    librarySectionPills.className = isReorderingFolders
      ? 'flex flex-wrap items-center gap-2 text-xs py-1 w-full select-none'
      : 'flex items-center gap-2 overflow-x-auto no-scrollbar text-xs py-1 w-full select-none';
  }
  if (!toggleReorderFoldersBtn || !toggleReorderFoldersLabel) return;
  if (isReorderingFolders) {
    toggleReorderFoldersBtn.className = 'px-2.5 py-1.5 bg-rose-600 hover:bg-rose-500 text-white border border-rose-500 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-sm';
    toggleReorderFoldersLabel.textContent = 'Done';
  } else {
    toggleReorderFoldersBtn.className = 'px-2.5 py-1.5 bg-surface-900 hover:bg-surface-800 text-slate-300 hover:text-white border border-surface-800 hover:border-surface-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors shadow-sm';
    toggleReorderFoldersLabel.textContent = 'Reorder';
  }
}

function reorderSectionByName(fromSection, toSection) {
  if (!fromSection || !toSection || fromSection === toSection) return;
  if (fromSection === 'All' || toSection === 'All') return;
  const movable = getStoredSections().filter(s => s !== 'All');
  const fromIdx = movable.indexOf(fromSection);
  const toIdx = movable.indexOf(toSection);
  if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return;

  movable.splice(fromIdx, 1);
  movable.splice(toIdx, 0, fromSection);
  saveStoredSections(['All', ...movable]);
  populateSectionDropdown();
  renderLibrarySections();
}

function shiftSectionOrder(sectionName, delta) {
  if (!sectionName || sectionName === 'All') return;
  const movable = getStoredSections().filter(s => s !== 'All');
  const idx = movable.indexOf(sectionName);
  if (idx === -1) return;
  const nextIdx = idx + delta;
  if (nextIdx < 0 || nextIdx >= movable.length) return;

  movable.splice(idx, 1);
  movable.splice(nextIdx, 0, sectionName);
  saveStoredSections(['All', ...movable]);
  populateSectionDropdown();
  renderLibrarySections();
}

function findClosestDropFolderPill(container, draggedPill, clientX, clientY) {
  if (!container) return null;
  const candidates = Array.from(container.querySelectorAll('.folder-pill')).filter(
    el => el !== draggedPill && el.dataset.section && el.dataset.section !== 'All'
  );
  if (candidates.length === 0) return null;

  let best = null;
  let bestDist = Infinity;
  for (const el of candidates) {
    const r = el.getBoundingClientRect();
    // Skip pills on far-away rows unless no closer pill exists
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const dist = Math.hypot(dx, dy * 1.6);
    if (dist < bestDist) {
      bestDist = dist;
      best = el;
    }
  }
  return bestDist <= 140 ? best : null;
}

function renderLibrarySections() {
  if (!librarySectionPills) return;
  librarySectionPills.className = isReorderingFolders
    ? 'flex flex-wrap items-center gap-2 text-xs py-1 w-full select-none'
    : 'flex items-center gap-2 overflow-x-auto no-scrollbar text-xs py-1 w-full select-none';

  const rawSections = getStoredSections();
  // Always keep 'All' pinned first
  const movableSections = rawSections.filter(s => s !== 'All');
  const sections = ['All', ...movableSections];
  const allQuizzes = getSavedQuizzes();
  const isDesktopPointer = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  librarySectionPills.innerHTML = '';

  sections.forEach(sec => {
    const count = sec === 'All' ? allQuizzes.length : allQuizzes.filter(q => (q.section || 'General') === sec).length;
    const isActive = activeSectionFilter === sec;
    const isAll = sec === 'All';
    const canDelete = !isAll && sec !== 'General';
    const movableIdx = movableSections.indexOf(sec);
    const canMoveLeft = !isAll && movableIdx > 0;
    const canMoveRight = !isAll && movableIdx < movableSections.length - 1;

    const pill = document.createElement('div');
    pill.dataset.section = sec;
    if (!isAll && isDesktopPointer) {
      pill.draggable = true;
    }
    pill.style.webkitUserSelect = 'none';
    pill.style.webkitTouchCallout = 'none';
    if (!isAll && isReorderingFolders) {
      pill.style.touchAction = 'none';
    }
    pill.className = `folder-pill px-3.5 py-1.5 rounded-xl font-bold transition-all whitespace-nowrap flex items-center gap-1.5 text-xs select-none ${
      isAll ? 'cursor-pointer' : (isReorderingFolders ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer')
    } ${
      isActive
        ? 'bg-rose-600 text-white shadow-md'
        : 'bg-surface-850 hover:bg-surface-800 text-slate-300 hover:text-white border border-surface-700/80'
    }`;

    pill.innerHTML = `
      ${isReorderingFolders && !isAll ? `
        <button type="button" class="move-sec-left-btn w-5 h-5 rounded-md bg-black/25 hover:bg-black/45 flex items-center justify-center text-[10px] ${canMoveLeft ? 'cursor-pointer text-white' : 'opacity-25 cursor-not-allowed'}" ${canMoveLeft ? '' : 'disabled'} title="Move left">
          <i class="fa-solid fa-chevron-left"></i>
        </button>
      ` : ''}
      <span>${escapeHtml(sec)}</span>
      <span class="text-[10px] opacity-75 font-mono">(${count})</span>
      ${isReorderingFolders && !isAll ? `
        <button type="button" class="move-sec-right-btn w-5 h-5 rounded-md bg-black/25 hover:bg-black/45 flex items-center justify-center text-[10px] ${canMoveRight ? 'cursor-pointer text-white' : 'opacity-25 cursor-not-allowed'}" ${canMoveRight ? '' : 'disabled'} title="Move right">
          <i class="fa-solid fa-chevron-right"></i>
        </button>
      ` : (canDelete ? `
        <span class="delete-sec-btn ml-1 hover:text-red-400 p-0.5 rounded cursor-pointer" title="Delete folder ${escapeHtml(sec)}">
          <i class="fa-solid fa-xmark text-[10px]"></i>
        </span>
      ` : '')}
    `;

    let lastTouchDragEndedAt = 0;

    pill.addEventListener('click', (e) => {
      if (Date.now() - lastTouchDragEndedAt < 350) return;
      if (e.target.closest('.delete-sec-btn') || e.target.closest('.move-sec-left-btn') || e.target.closest('.move-sec-right-btn')) return;
      activeSectionFilter = sec;
      renderLibrarySections();
      renderLibraryQuizzesGrid();
    });

    if (isReorderingFolders && !isAll) {
      const leftBtn = pill.querySelector('.move-sec-left-btn');
      const rightBtn = pill.querySelector('.move-sec-right-btn');
      if (leftBtn) {
        leftBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          shiftSectionOrder(sec, -1);
        });
      }
      if (rightBtn) {
        rightBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          shiftSectionOrder(sec, 1);
        });
      }
    }

    if (canDelete && !isReorderingFolders) {
      const delBtn = pill.querySelector('.delete-sec-btn');
      if (delBtn) {
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          handleDeleteSection(sec);
        });
      }
    }

    // Desktop Mouse Drag & Drop + Mobile Touch Drag & Drop
    if (!isAll) {
      pill.addEventListener('contextmenu', (e) => {
        if (!isDesktopPointer) e.preventDefault();
      });

      pill.addEventListener('dragstart', (e) => {
        draggedSectionName = sec;
        pill.classList.add('opacity-50', 'scale-95');
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', sec);
        }
      });

      pill.addEventListener('dragend', () => {
        draggedSectionName = null;
        pill.classList.remove('opacity-50', 'scale-95');
        librarySectionPills.querySelectorAll('.folder-pill').forEach(el => {
          el.classList.remove('ring-2', 'ring-rose-400');
        });
      });

      pill.addEventListener('dragover', (e) => {
        if (!draggedSectionName || draggedSectionName === sec) return;
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        pill.classList.add('ring-2', 'ring-rose-400');
      });

      pill.addEventListener('dragleave', () => {
        pill.classList.remove('ring-2', 'ring-rose-400');
      });

      pill.addEventListener('drop', (e) => {
        e.preventDefault();
        pill.classList.remove('ring-2', 'ring-rose-400');
        const from = draggedSectionName || (e.dataTransfer ? e.dataTransfer.getData('text/plain') : null);
        if (from && from !== sec) {
          reorderSectionByName(from, sec);
        }
        draggedSectionName = null;
      });

      // Mobile Touch Drag & Drop (Instant drag in Reorder mode; 220ms long-press in Normal mode)
      let touchHoldTimer = null;
      let isTouchDragging = false;
      let touchStartX = 0;
      let touchStartY = 0;
      let touchTargetSec = null;
      let ghostEl = null;

      const createGhost = (x, y) => {
        const r = pill.getBoundingClientRect();
        const g = pill.cloneNode(true);
        g.style.position = 'fixed';
        g.style.left = `${x - r.width / 2}px`;
        g.style.top = `${y - r.height / 2}px`;
        g.style.width = `${r.width}px`;
        g.style.zIndex = '9999';
        g.style.pointerEvents = 'none';
        g.style.opacity = '0.92';
        g.style.transform = 'scale(1.06)';
        g.style.boxShadow = '0 10px 25px rgba(0,0,0,0.45)';
        g.classList.add('ring-2', 'ring-rose-400');
        document.body.appendChild(g);
        return g;
      };

      const startTouchDrag = (x, y) => {
        isTouchDragging = true;
        draggedSectionName = sec;
        pill.classList.add('opacity-35');
        ghostEl = createGhost(x, y);
        if (navigator.vibrate) {
          try { navigator.vibrate(12); } catch (_) {}
        }
      };

      pill.addEventListener('touchstart', (e) => {
        if (e.target.closest('button, .delete-sec-btn') || e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchTargetSec = null;

        if (isReorderingFolders) {
          // In Reorder mode, touch-action:none is set and drag starts immediately on finger move
          return;
        }

        touchHoldTimer = setTimeout(() => {
          startTouchDrag(touchStartX, touchStartY);
        }, 220);
      }, { passive: true });

      pill.addEventListener('touchmove', (e) => {
        if (!e.touches.length) return;
        const t = e.touches[0];

        if (!isTouchDragging) {
          const moved = Math.hypot(t.clientX - touchStartX, t.clientY - touchStartY);
          if (isReorderingFolders) {
            if (moved > 5) {
              startTouchDrag(t.clientX, t.clientY);
            } else {
              return;
            }
          } else {
            if (moved > 10) {
              clearTimeout(touchHoldTimer);
              touchHoldTimer = null;
            }
            return;
          }
        }

        e.preventDefault();
        if (ghostEl) {
          const w = ghostEl.offsetWidth || 80;
          const h = ghostEl.offsetHeight || 30;
          ghostEl.style.left = `${t.clientX - w / 2}px`;
          ghostEl.style.top = `${t.clientY - h / 2}px`;
        }

        // Auto-scroll horizontal strip when dragging near edges in normal mode
        if (!isReorderingFolders) {
          const cr = librarySectionPills.getBoundingClientRect();
          if (t.clientX < cr.left + 36) librarySectionPills.scrollLeft -= 12;
          else if (t.clientX > cr.right - 36) librarySectionPills.scrollLeft += 12;
        }

        const targetEl = findClosestDropFolderPill(librarySectionPills, pill, t.clientX, t.clientY);
        librarySectionPills.querySelectorAll('.folder-pill').forEach(el => {
          if (el !== pill) el.classList.remove('ring-2', 'ring-amber-400', 'scale-105');
        });
        if (targetEl) {
          touchTargetSec = targetEl.dataset.section;
          targetEl.classList.add('ring-2', 'ring-amber-400', 'scale-105');
        } else {
          touchTargetSec = null;
        }
      }, { passive: false });

      const finishTouchDrag = () => {
        clearTimeout(touchHoldTimer);
        touchHoldTimer = null;
        if (ghostEl) {
          ghostEl.remove();
          ghostEl = null;
        }
        if (isTouchDragging) {
          isTouchDragging = false;
          lastTouchDragEndedAt = Date.now();
          pill.classList.remove('opacity-35');
          librarySectionPills.querySelectorAll('.folder-pill').forEach(el => {
            el.classList.remove('ring-2', 'ring-amber-400', 'scale-105');
          });
          const target = touchTargetSec;
          draggedSectionName = null;
          touchTargetSec = null;
          if (target && target !== sec) {
            reorderSectionByName(sec, target);
          }
        }
      };

      pill.addEventListener('touchend', finishTouchDrag);
      pill.addEventListener('touchcancel', finishTouchDrag);
    }

    librarySectionPills.appendChild(pill);
  });
}

async function handleDeleteSection(sectionName) {
  const auth = await promptDeletePassword(`Folder: "${sectionName}" (Quizzes will move to "General")`);
  if (!auth || !auth.success) return;

  const quizzes = getSavedQuizzes();
  let updatedAny = false;
  quizzes.forEach(q => {
    if (q.section === sectionName) {
      q.section = 'General';
      updatedAny = true;
    }
  });
  if (updatedAny) {
    saveSavedQuizzesLocally(quizzes);
  }

  const sections = getStoredSections().filter(s => s !== sectionName);
  saveStoredSections(sections);

  if (activeSectionFilter === sectionName) {
    activeSectionFilter = 'All';
  }

  renderLibrarySections();
  renderLibraryQuizzesGrid();
  populateSectionSelects();
  showToast(`Folder "${sectionName}" deleted. Quizzes moved to "General".`, 'success');
}

function renderLibraryQuizzesGrid() {
  const allQuizzes = getSavedQuizzes();
  let quizzes = allQuizzes;

  if (activeSectionFilter !== 'All') {
    quizzes = allQuizzes.filter(q => (q.section || 'General') === activeSectionFilter);
  }

  // SORT BY HEADING / TITLE (A-Z by default as requested, or user chosen sort)
  const sortMode = librarySortSelect ? librarySortSelect.value : 'title_asc';
  quizzes.sort((a, b) => {
    const titleA = (a.title || '').trim();
    const titleB = (b.title || '').trim();
    if (sortMode === 'title_asc') {
      return titleA.localeCompare(titleB, undefined, { numeric: true, sensitivity: 'base' });
    } else if (sortMode === 'title_desc') {
      return titleB.localeCompare(titleA, undefined, { numeric: true, sensitivity: 'base' });
    } else if (sortMode === 'newest') {
      return (b.updated_at || b.id || 0) - (a.updated_at || a.id || 0);
    } else if (sortMode === 'questions') {
      const qA = a.total_questions || (a.questions ? a.questions.length : 0);
      const qB = b.total_questions || (b.questions ? b.questions.length : 0);
      return qB - qA;
    }
    return titleA.localeCompare(titleB, undefined, { numeric: true, sensitivity: 'base' });
  });

  libraryQuizzesGrid.innerHTML = '';

  if (quizzes.length === 0) {
    libraryQuizzesGrid.innerHTML = `
      <div class="col-span-full text-center py-12 bg-surface-900 border border-surface-800 rounded-3xl p-6">
        <div class="w-12 h-12 rounded-2xl bg-surface-800 text-rose-400 flex items-center justify-center mx-auto mb-2 text-xl">
          <i class="fa-solid fa-folder-open"></i>
        </div>
        <h4 class="font-bold text-white text-sm">No quizzes in "${escapeHtml(activeSectionFilter)}" folder</h4>
        <p class="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
          Extract a video, generate MCQs, and save them to this section.
        </p>
      </div>
    `;
    return;
  }

  quizzes.forEach((quiz) => {
    const isSelected = selectedQuizIds.has(quiz.id);
    const totalQCount = quiz.total_questions || (quiz.questions ? quiz.questions.length : 0);
    const solvedSet = getQuizSolvedSet(quiz);
    const solvedCount = totalQCount > 0 ? Math.min(solvedSet.size, totalQCount) : solvedSet.size;

    const card = document.createElement('div');
    card.id = `lib-card-${quiz.id}`;
    card.className = `p-4 sm:p-5 rounded-3xl bg-surface-900 border ${
      isSelected 
        ? 'border-rose-500 ring-2 ring-rose-500/30 bg-rose-950/15' 
        : 'border-surface-800 hover:border-surface-750'
    } transition-all shadow-xl flex flex-col justify-between gap-3.5 relative`;

    card.innerHTML = `
      <div>
        <div class="flex items-center justify-between text-xs text-slate-400 mb-2.5 gap-1.5">
          <div class="flex items-center gap-1.5 min-w-0">
            <label class="flex items-center gap-2 cursor-pointer select-none group" title="Select for combined test">
              <!-- Hidden native input to avoid white native Android checkbox -->
              <input type="checkbox" class="quiz-card-select-cb sr-only" data-id="${quiz.id}" ${isSelected ? 'checked' : ''}>
              <!-- Custom Black Checkbox Box -->
              <div class="custom-card-cb w-4 h-4 rounded-md bg-surface-950 border ${isSelected ? 'bg-rose-600 border-rose-500 text-white' : 'border-surface-600 text-transparent group-hover:border-rose-400'} flex items-center justify-center transition-all shrink-0 shadow-inner">
                <i class="fa-solid fa-check text-[10px] ${isSelected ? 'opacity-100' : 'opacity-0'}"></i>
              </div>
              <span class="text-slate-300 font-semibold bg-surface-800 border border-surface-700 px-2.5 py-0.5 rounded-full text-[10px] group-hover:border-rose-500/50 transition-colors whitespace-nowrap">
                ${totalQCount} MCQs
              </span>
            </label>
            ${solvedCount > 0 ? `
              <span class="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-full whitespace-nowrap" title="${solvedCount} of ${totalQCount} solved">
                ${solvedCount}/${totalQCount}
              </span>
            ` : ''}
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            ${quiz.section && quiz.section !== 'General' ? `
              <span class="text-[9px] text-cyan-400 font-mono bg-cyan-950/40 border border-cyan-800/40 px-1.5 py-0.2 rounded">${escapeHtml(quiz.section)}</span>
            ` : ''}
            <span class="text-[10px] text-slate-500">${quiz.savedAt || ''}</span>
          </div>
        </div>

        <h4 class="font-bold text-white text-sm line-clamp-2 leading-relaxed" id="lib-title-${quiz.id}">
          ${escapeHtml(quiz.title)}
        </h4>
      </div>

      <div class="flex items-center justify-between pt-3 border-t border-surface-800 gap-2">
        <div class="flex items-center gap-1.5 min-w-0">
          <button class="px-3 py-1.5 bg-rose-950/50 hover:bg-rose-900/60 text-rose-300 hover:text-white border border-rose-500/30 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 play-saved-btn shadow-sm" data-id="${quiz.id}">
            <i class="fa-solid fa-play text-[9px] text-rose-400"></i>
            <span>Start</span>
          </button>

          <button class="px-2.5 py-1.5 bg-surface-800 hover:bg-surface-750 text-slate-300 hover:text-white border border-surface-700 rounded-xl text-[11px] font-semibold transition-all cursor-pointer flex items-center gap-1 pick-parts-saved-btn" data-id="${quiz.id}" title="Select Part or Range">
            <i class="fa-solid fa-sliders text-[9px] text-rose-400"></i>
            <span>Parts</span>
          </button>
        </div>

        <div class="flex items-center gap-1.5 shrink-0">
          ${quiz.score ? `
            <span class="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-1 rounded-xl font-bold text-[10px] font-mono whitespace-nowrap" title="Score">
              <i class="fa-solid fa-trophy text-[9px]"></i>
              <span>${escapeHtml(String(quiz.score))}</span>
            </span>
          ` : ''}

          <!-- 3-Dot Kebab Menu Container -->
          <div class="relative dropdown-container">
          <button class="w-8 h-8 rounded-xl bg-surface-800 hover:bg-surface-750 text-slate-300 hover:text-white border border-surface-700 flex items-center justify-center transition-all cursor-pointer card-menu-btn" data-id="${quiz.id}" title="Quiz Options">
            <i class="fa-solid fa-ellipsis-vertical text-xs"></i>
          </button>

          <!-- Floating Dropdown Menu -->
          <div id="card-menu-dropdown-${quiz.id}" class="hidden card-menu-dropdown absolute right-0 bottom-full mb-2 w-52 bg-surface-950 border border-surface-750 rounded-2xl shadow-2xl p-1.5 z-30 space-y-1 backdrop-blur-xl">
            ${(quiz.code || quiz.share_code) ? `
              <div class="px-2.5 py-1.5 text-[11px] font-mono text-amber-300 bg-amber-500/10 rounded-xl flex items-center justify-between border border-amber-500/20">
                <span class="text-slate-400 font-sans text-[10px]">Code:</span>
                <span class="font-bold tracking-wider">${quiz.code || quiz.share_code}</span>
              </div>
              <div class="w-full text-left px-2.5 py-1.5 text-[11px] font-semibold text-emerald-400/90 bg-emerald-500/10 rounded-xl flex items-center gap-2 cursor-default border border-emerald-500/20">
                <i class="fa-solid fa-cloud-check text-emerald-400 text-xs"></i>
                <span>Already on MongoDB</span>
              </div>
            ` : `
              <button class="w-full text-left px-2.5 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-950/40 rounded-xl flex items-center gap-2 cursor-pointer push-single-mongo-btn" data-id="${quiz.id}">
                <i class="fa-solid fa-cloud-arrow-up text-emerald-400 text-xs"></i>
                <span>Push to MongoDB</span>
              </button>
            `}
            <button class="w-full text-left px-2.5 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-950/40 rounded-xl flex items-center gap-2 cursor-pointer copy-quiz-code-btn" data-id="${quiz.id}">
              <i class="fa-solid fa-key text-amber-400 text-xs"></i>
              <span>Copy Quiz Code</span>
            </button>
            <button class="w-full text-left px-2.5 py-1.5 text-xs font-semibold text-slate-300 hover:text-white hover:bg-surface-850 rounded-xl flex items-center gap-2 cursor-pointer edit-quiz-btn" data-id="${quiz.id}">
              <i class="fa-solid fa-pen-to-square text-rose-400 text-xs"></i>
              <span>Rename / Folder</span>
            </button>
            <button class="w-full text-left px-2.5 py-1.5 text-xs font-semibold text-slate-300 hover:text-white hover:bg-surface-850 rounded-xl flex items-center gap-2 cursor-pointer download-worksheet-btn" data-id="${quiz.id}">
              <i class="fa-solid fa-file-lines text-cyan-400 text-xs"></i>
              <span>Worksheet (Text)</span>
            </button>
            <button class="w-full text-left px-2.5 py-1.5 text-xs font-semibold text-slate-300 hover:text-white hover:bg-surface-850 rounded-xl flex items-center gap-2 cursor-pointer download-saved-btn" data-id="${quiz.id}">
              <i class="fa-solid fa-code text-indigo-400 text-xs"></i>
              <span>Download JSON</span>
            </button>
            <div class="h-px bg-surface-800 my-0.5"></div>
            <button class="w-full text-left px-2.5 py-1.5 text-xs font-semibold text-red-400 hover:bg-red-950/40 rounded-xl flex items-center gap-2 cursor-pointer delete-saved-btn" data-id="${quiz.id}">
              <i class="fa-solid fa-trash-can text-red-400 text-xs"></i>
              <span>Delete Quiz</span>
            </button>
          </div>
          </div>
        </div>
      </div>
    `;

    libraryQuizzesGrid.appendChild(card);
  });

  // Attach 3-dot dropdown menu toggles
  document.querySelectorAll('.card-menu-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const menu = document.getElementById(`card-menu-dropdown-${btn.dataset.id}`);
      const isCurrentlyOpen = menu && !menu.classList.contains('hidden');
      document.querySelectorAll('.card-menu-dropdown').forEach(d => d.classList.add('hidden'));
      if (menu && !isCurrentlyOpen) {
        menu.classList.remove('hidden');
      }
    });
  });

  // Attach actions
  document.querySelectorAll('.play-saved-btn').forEach(btn => {
    btn.addEventListener('click', () => loadSavedQuiz(btn.dataset.id));
  });

  document.querySelectorAll('.pick-parts-saved-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openPartsModalForSavedQuiz(btn.dataset.id);
    });
  });

  document.querySelectorAll('.push-single-mongo-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.card-menu-dropdown').forEach(d => d.classList.add('hidden'));
      handlePushSingleQuizToMongo(btn.dataset.id);
    });
  });

  document.querySelectorAll('.copy-quiz-code-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.card-menu-dropdown').forEach(d => d.classList.add('hidden'));
      const q = getSavedQuizzes().find(item => item.id === btn.dataset.id);
      if (q) openQuizCodeModal(q);
    });
  });

  document.querySelectorAll('.edit-quiz-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.card-menu-dropdown').forEach(d => d.classList.add('hidden'));
      openEditQuizModal({ type: 'library', quizId: btn.dataset.id });
    });
  });

  document.querySelectorAll('.download-worksheet-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.card-menu-dropdown').forEach(d => d.classList.add('hidden'));
      const q = getSavedQuizzes().find(item => item.id === btn.dataset.id);
      if (q) downloadQuizWorksheet(q);
    });
  });

  document.querySelectorAll('.download-saved-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.card-menu-dropdown').forEach(d => d.classList.add('hidden'));
      const q = getSavedQuizzes().find(item => item.id === btn.dataset.id);
      if (q) downloadBlob(JSON.stringify(q, null, 2), `${sanitizeFilename(q.title)}_quiz.json`, 'application/json');
    });
  });

  document.querySelectorAll('.delete-saved-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.card-menu-dropdown').forEach(d => d.classList.add('hidden'));
      deleteSavedQuiz(btn.dataset.id);
    });
  });

  // Attach card checkbox select for multi-quiz test builder
  document.querySelectorAll('.quiz-card-select-cb').forEach(cb => {
    cb.addEventListener('change', () => {
      const qid = cb.dataset.id;
      if (cb.checked) {
        selectedQuizIds.add(qid);
      } else {
        selectedQuizIds.delete(qid);
      }
      updateMultiSelectUI();
    });
  });

  updateMultiSelectUI();
}

let currentEditModalContext = null; // { type: 'active' } or { type: 'library', quizId: '...' }

function openEditQuizModal(context) {
  currentEditModalContext = context;
  if (!editQuizModal || !modalQuizTitleInput || !modalQuizSectionSelect) return;

  const sections = getStoredSections().filter(s => s !== 'All');
  modalQuizSectionSelect.innerHTML = '';
  sections.forEach(sec => {
    const opt = document.createElement('option');
    opt.value = sec;
    opt.textContent = sec;
    modalQuizSectionSelect.appendChild(opt);
  });

  let currentTitle = '';
  let currentSection = 'General';

  if (context.type === 'active') {
    if (!currentQuizData) {
      showToast('No active quiz to rename!', 'error');
      return;
    }
    currentTitle = currentQuizData.title || currentData?.title || 'Video Quiz';
    currentSection = currentQuizData.section || (quizSectionSelect ? quizSectionSelect.value : 'General');
  } else if (context.type === 'library') {
    const quizzes = getSavedQuizzes();
    const quiz = quizzes.find(q => q.id === context.quizId);
    if (!quiz) return;
    currentTitle = quiz.title || 'Video Quiz';
    currentSection = quiz.section || 'General';
  }

  if (!sections.includes(currentSection)) {
    const opt = document.createElement('option');
    opt.value = currentSection;
    opt.textContent = currentSection;
    modalQuizSectionSelect.appendChild(opt);
  }

  modalQuizTitleInput.value = currentTitle;
  modalQuizSectionSelect.value = currentSection;

  editQuizModal.classList.remove('hidden');
  editQuizModal.classList.add('flex');
  setTimeout(() => {
    modalQuizTitleInput.focus();
    modalQuizTitleInput.select();
  }, 60);
}

function closeEditQuizModal() {
  if (editQuizModal) {
    editQuizModal.classList.add('hidden');
    editQuizModal.classList.remove('flex');
  }
  currentEditModalContext = null;
}

function handleAddSectionFromModal() {
  const newName = prompt('Enter new folder/section name (e.g. Modern History, Python, Chemistry):');
  if (!newName || !newName.trim()) return;
  const cleanName = newName.trim();
  const currentSections = getStoredSections();
  if (!currentSections.includes(cleanName)) {
    currentSections.push(cleanName);
    saveStoredSections(currentSections);
  }

  const sections = currentSections.filter(s => s !== 'All');
  modalQuizSectionSelect.innerHTML = '';
  sections.forEach(sec => {
    const opt = document.createElement('option');
    opt.value = sec;
    opt.textContent = sec;
    modalQuizSectionSelect.appendChild(opt);
  });
  modalQuizSectionSelect.value = cleanName;

  populateSectionDropdown();
  renderLibrarySections();
  showToast(`Created folder "${cleanName}"!`, 'success');
}

function saveQuizCustomizationFromModal() {
  if (!currentEditModalContext) return;
  if (!modalQuizTitleInput || !modalQuizSectionSelect) return;

  const newTitle = modalQuizTitleInput.value.trim();
  const newSection = modalQuizSectionSelect.value.trim() || 'General';

  if (!newTitle) {
    showToast('Quiz heading/title cannot be empty!', 'error');
    modalQuizTitleInput.focus();
    return;
  }

  if (currentEditModalContext.type === 'active') {
    if (!currentQuizData) return;
    currentQuizData.title = newTitle;
    currentQuizData.section = newSection;

    if (activeQuizTitle) activeQuizTitle.textContent = newTitle;
    if (activeQuizSectionBadge) activeQuizSectionBadge.textContent = newSection;

    const quizzes = getSavedQuizzes();
    const existingIdx = quizzes.findIndex(q => q.id === currentQuizData.id || (currentQuizData.storageId && q.id === currentQuizData.storageId) || (currentQuizData.code && q.code === currentQuizData.code));
    if (existingIdx !== -1) {
      quizzes[existingIdx].title = newTitle;
      quizzes[existingIdx].section = newSection;
      saveSavedQuizzesLocally(quizzes);
      renderLibrarySections();
      renderLibraryQuizzesGrid();
    }

    const quizCode = currentQuizData.code || currentQuizData.share_code || (existingIdx !== -1 ? (quizzes[existingIdx].code || quizzes[existingIdx].share_code) : null);
    const quizId = currentQuizData.storageId || currentQuizData.id || (existingIdx !== -1 ? quizzes[existingIdx].id : null);

    // Sync rename to MongoDB Cloud (both for logged in users & guests)
    fetch('/api/quiz/update', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: quizId,
        code: quizCode,
        username: currentUser ? currentUser.username : null,
        title: newTitle,
        section: newSection
      })
    }).then(async (res) => {
      const data = await res.json().catch(() => null);
      if (!res.ok || (data && data.matched === 0)) {
        // If not matched in MongoDB yet, push full quiz document
        await autoSaveQuiz(currentQuizData, { title: newTitle, section: newSection });
      }
    }).catch(async () => {
      await autoSaveQuiz(currentQuizData, { title: newTitle, section: newSection });
    });

    showToast(`Quiz renamed to "${newTitle}"!`, 'success');
  } else if (currentEditModalContext.type === 'library') {
    const quizzes = getSavedQuizzes();
    const quiz = quizzes.find(q => q.id === currentEditModalContext.quizId);
    if (quiz) {
      quiz.title = newTitle;
      quiz.section = newSection;
      saveSavedQuizzesLocally(quizzes);

      if (currentQuizData && (currentQuizData.id === quiz.id || currentQuizData.storageId === quiz.id || (quiz.code && currentQuizData.code === quiz.code))) {
        currentQuizData.title = newTitle;
        currentQuizData.section = newSection;
        if (activeQuizTitle) activeQuizTitle.textContent = newTitle;
        if (activeQuizSectionBadge) activeQuizSectionBadge.textContent = newSection;
      }

      // Sync rename to MongoDB Cloud (both for logged in users & guests)
      fetch('/api/quiz/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: quiz.id || quiz.storageId,
          code: quiz.code || quiz.share_code,
          username: currentUser ? currentUser.username : null,
          title: newTitle,
          section: newSection
        })
      }).then(async (res) => {
        const data = await res.json().catch(() => null);
        if (!res.ok || (data && data.matched === 0)) {
          // If not matched in MongoDB yet, push full quiz document
          await autoSaveQuiz(quiz, { title: newTitle, section: newSection });
        }
      }).catch(async () => {
        await autoSaveQuiz(quiz, { title: newTitle, section: newSection });
      });

      renderLibrarySections();
      renderLibraryQuizzesGrid();
      showToast(`Quiz updated to "${newTitle}"!`, 'success');
    }
  }

  closeEditQuizModal();
}

async function autoSaveQuiz(quizData, options = {}) {
  if (!quizData) return;

  const storageId = quizData.storageId || quizData.id || ('quiz_' + Date.now());
  const chosenSection = options.section || quizData.section || (quizSectionSelect ? quizSectionSelect.value : 'General');
  const chosenTitle = options.title || quizData.title || currentData?.title || 'Video Quiz';

  const quizRecord = {
    id: storageId,
    video_id: currentVideoId || quizData.video_id || '',
    title: chosenTitle,
    section: chosenSection,
    total_questions: quizData.questions ? quizData.questions.length : 0,
    questions: quizData.questions || [],
    savedAt: quizData.savedAt || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    score: options.score || quizData.score || (quizScore.correct > 0 ? `${quizScore.correct}/${quizData.questions.length}` : null),
    code: quizData.code || quizData.share_code || null
  };

  quizData.id = storageId;
  quizData.storageId = storageId;
  quizData.section = chosenSection;
  quizData.title = chosenTitle;
  if (quizRecord.score) quizData.score = quizRecord.score;

  // 1. Instant Offline Storage (saved in browser memory for 100% offline access)
  const savedList = getSavedQuizzes();
  const existingIndex = savedList.findIndex(s => s.id === storageId || (quizRecord.code && s.code === quizRecord.code));
  if (existingIndex !== -1) {
    savedList[existingIndex] = { ...savedList[existingIndex], ...quizRecord };
  } else {
    savedList.unshift(quizRecord);
  }

  saveSavedQuizzesLocally(savedList);
  updateSavedQuizBadge();
  renderLibrarySections();
  renderLibraryQuizzesGrid();

  updateAutoSaveUI('saved_local', quizRecord.code);

  // 2. Instant Cloud Sync (MongoDB) - automatic for both logged-in users & guests
  updateAutoSaveUI('saving_cloud');
  try {
    const res = await fetch('/api/quiz/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: currentUser ? currentUser.username : null,
        quiz: quizRecord
      })
    });
    if (res.ok) {
      const data = await res.json();
      quizRecord.code = data.code;
      quizData.code = data.code;
      quizData.share_code = data.code;

      // Persist code back into local cache
      const idx = savedList.findIndex(s => s.id === storageId);
      if (idx !== -1) {
        savedList[idx].code = data.code;
        savedList[idx].share_code = data.code;
        saveSavedQuizzesLocally(savedList);
      }

      renderLibraryQuizzesGrid();
      updateCloudCount();
      updateAutoSaveUI('saved_cloud', data.code);
      return;
    }
  } catch (e) {
    console.warn('[AutoSave] Cloud sync offline, cached locally:', e);
    updateAutoSaveUI('saved_offline');
  }
}

function updateAutoSaveUI(state, code = null) {
  if (!quizAutosaveLabel || !quizAutosaveIcon) return;
  if (state === 'saving_cloud') {
    quizAutosaveIcon.className = 'fa-solid fa-spinner animate-spin text-[11px] text-amber-400';
    quizAutosaveLabel.textContent = 'Saving...';
  } else if (state === 'saved_cloud') {
    quizAutosaveIcon.className = 'fa-solid fa-cloud-check text-[11px] text-emerald-400';
    quizAutosaveLabel.textContent = code ? `Saved · PIN ${code}` : 'Cloud Saved';
  } else if (state === 'saved_offline') {
    quizAutosaveIcon.className = 'fa-solid fa-hard-drive text-[11px] text-amber-400';
    quizAutosaveLabel.textContent = 'Saved Offline';
  } else {
    quizAutosaveIcon.className = 'fa-solid fa-circle-check text-[11px] text-emerald-400';
    quizAutosaveLabel.textContent = code ? `Saved · PIN ${code}` : 'Auto-Saved';
  }
}

async function saveCurrentQuizLocally() {
  if (!currentQuizData) return;
  await autoSaveQuiz(currentQuizData);
  showToast('Quiz auto-saved to library & offline storage!', 'success');
}

// ----------------------------------------------------
// DEDICATED MONGODB CLOUD PUSH & SYNC CONTROLLERS
// ----------------------------------------------------

async function handlePushActiveQuizToMongo() {
  if (!currentQuizData || !currentQuizData.questions || currentQuizData.questions.length === 0) {
    showToast('No active quiz loaded to push to MongoDB!', 'error');
    return;
  }

  if (pushActiveQuizMongoBtn) pushActiveQuizMongoBtn.disabled = true;
  if (pushActiveQuizLabel) pushActiveQuizLabel.innerHTML = '<i class="fa-solid fa-spinner animate-spin text-xs mr-1"></i> Pushing...';

  try {
    const storageId = currentQuizData.storageId || currentQuizData.id || ('quiz_' + Date.now());
    const chosenSection = currentQuizData.section || (quizSectionSelect ? quizSectionSelect.value : 'General');
    const chosenTitle = currentQuizData.title || currentData?.title || 'Video Quiz';

    const quizRecord = {
      id: storageId,
      storageId: storageId,
      video_id: currentVideoId || currentQuizData.video_id || '',
      title: chosenTitle,
      section: chosenSection,
      total_questions: currentQuizData.questions.length,
      questions: currentQuizData.questions,
      savedAt: currentQuizData.savedAt || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      score: currentQuizData.score || (quizScore.correct > 0 ? `${quizScore.correct}/${currentQuizData.questions.length}` : null),
      code: currentQuizData.code || currentQuizData.share_code || null
    };

    const res = await fetch('/api/quiz/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: currentUser ? currentUser.username : null,
        quiz: quizRecord
      })
    });

    const data = await res.json();
    if (!res.ok || !data.saved_to_mongo) {
      throw new Error(data.detail || data.error || 'Server did not confirm MongoDB save');
    }

    const code = data.code;
    const dbTarget = data.database || 'yt_transcript';
    currentQuizData.code = code;
    currentQuizData.share_code = code;
    quizRecord.code = code;
    quizRecord.share_code = code;

    // Safely persist into localStorage without letting browser quota errors abort the cloud success
    try {
      const savedList = getSavedQuizzes();
      const existingIndex = savedList.findIndex(s => s.id === storageId || s.code === code);
      if (existingIndex !== -1) {
        savedList[existingIndex] = { ...savedList[existingIndex], ...quizRecord };
      } else {
        savedList.unshift(quizRecord);
      }
      saveSavedQuizzesLocally(savedList);
    } catch (storageErr) {
      console.warn('[LocalStorage update warning]:', storageErr);
    }

    try {
      renderLibrarySections();
      renderLibraryQuizzesGrid();
      updateSavedQuizBadge();
      updateCloudCount();
      updateAutoSaveUI('saved_cloud', code);
      updatePushActiveQuizButtonState();
    } catch (uiErr) {
      console.warn('[UI update warning]:', uiErr);
    }

    // Auto-copy short code
    try {
      await navigator.clipboard.writeText(code);
    } catch (_) {}

    showToast(`🎉 Quiz saved to MongoDB [DB: ${dbTarget}]! Code: [${code}] copied to clipboard!`, 'success');
  } catch (err) {
    console.error('Push to MongoDB failed:', err);
    showToast(`❌ MongoDB Save Failed: ${err.message}`, 'error');
    updatePushActiveQuizButtonState();
  } finally {
    if (pushActiveQuizMongoBtn && (!currentQuizData?.code && !currentQuizData?.share_code)) {
      pushActiveQuizMongoBtn.disabled = false;
    }
  }
}

async function handlePushAllQuizzesToMongo() {
  const allQuizzes = getSavedQuizzes();
  if (!allQuizzes || allQuizzes.length === 0) {
    showToast('No saved quizzes found in Library to push! Generate a quiz first.', 'info');
    return;
  }

  if (pushAllQuizzesMongoBtn) pushAllQuizzesMongoBtn.disabled = true;
  if (pushAllQuizzesLabel) pushAllQuizzesLabel.innerHTML = '<i class="fa-solid fa-spinner animate-spin text-xs mr-1"></i> Pushing All...';

  showToast(`☁️ Pushing all ${allQuizzes.length} quizzes to MongoDB Cloud database...`, 'info');

  try {
    const res = await fetch('/api/quiz/save_all', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: currentUser ? currentUser.username : null,
        quizzes: allQuizzes
      })
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.detail || 'Batch push to MongoDB failed');
    }
    if (data.saved_count === 0 && data.total > 0) {
      throw new Error(data.detail || (data.errors ? data.errors.join(', ') : 'No quizzes could be written to MongoDB.'));
    }

    const results = data.results || {};
    let updatedCount = 0;

    allQuizzes.forEach(q => {
      const info = results[q.id];
      if (info && info.code) {
        q.code = info.code;
        q.share_code = info.code;
        updatedCount++;
      }
    });

    try {
      saveSavedQuizzesLocally(allQuizzes);
    } catch (e) {
      console.warn('Quota safe save fallback:', e);
    }
    renderLibrarySections();
    renderLibraryQuizzesGrid();
    updateSavedQuizBadge();
    updateCloudCount();
    updatePushActiveQuizButtonState();

    const dbTarget = data.database || 'yt_transcript';
    showToast(`🎉 Successfully pushed ${data.saved_count} quizzes to MongoDB [DB: ${dbTarget}]! All codes are live.`, 'success');
  } catch (err) {
    console.error('Push all to MongoDB failed:', err);
    showToast(`❌ MongoDB Bulk Save Failed: ${err.message}`, 'error');
  } finally {
    if (pushAllQuizzesMongoBtn) pushAllQuizzesMongoBtn.disabled = false;
    if (pushAllQuizzesLabel) pushAllQuizzesLabel.textContent = 'Push All to MongoDB';
  }
}

async function handlePushSingleQuizToMongo(quizId) {
  const allQuizzes = getSavedQuizzes();
  const quiz = allQuizzes.find(q => q.id === quizId);
  if (!quiz) return;

  showToast(`☁️ Pushing "${quiz.title}" to MongoDB...`, 'info');

  try {
    const res = await fetch('/api/quiz/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: currentUser ? currentUser.username : null,
        quiz: quiz
      })
    });

    const data = await res.json();
    if (!res.ok || !data.saved_to_mongo) {
      throw new Error(data.detail || data.error || 'Server did not confirm MongoDB save');
    }

    quiz.code = data.code;
    quiz.share_code = data.code;
    try {
      saveSavedQuizzesLocally(allQuizzes);
    } catch (_) {}
    renderLibraryQuizzesGrid();
    updateCloudCount();
    if (currentQuizData && currentQuizData.id === quizId) {
      currentQuizData.code = data.code;
      currentQuizData.share_code = data.code;
      updatePushActiveQuizButtonState();
    }

    try {
      await navigator.clipboard.writeText(data.code);
    } catch (_) {}

    const dbTarget = data.database || 'yt_transcript';
    showToast(`🎉 "${quiz.title}" pushed to MongoDB [DB: ${dbTarget}]! Code: [${data.code}] copied!`, 'success');
  } catch (err) {
    showToast(`❌ Push Failed: ${err.message}`, 'error');
  }
}

// ----------------------------------------------------
// RESILIENT INDEXEDDB STORAGE FOR LARGE QUIZ DATASETS
// Prevents 5MB localStorage QuotaExceededError
// ----------------------------------------------------
const QuizStorageDB = {
  dbName: 'yt_transcript_quiz_db',
  dbVersion: 1,
  storeName: 'quizzes',
  _db: null,

  async getDB() {
    if (this._db) return this._db;
    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !window.indexedDB) {
        return resolve(null);
      }
      try {
        const req = window.indexedDB.open(this.dbName, this.dbVersion);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(this.storeName)) {
            db.createObjectStore(this.storeName, { keyPath: 'id' });
          }
        };
        req.onsuccess = (e) => {
          this._db = e.target.result;
          resolve(this._db);
        };
        req.onerror = () => resolve(null);
        req.onblocked = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  },

  async putQuiz(quiz) {
    if (!quiz || !quiz.id) return false;
    try {
      const db = await this.getDB();
      if (!db) return false;
      return new Promise((resolve) => {
        const tx = db.transaction([this.storeName], 'readwrite');
        const store = tx.objectStore(this.storeName);
        store.put(quiz);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    } catch (_) {
      return false;
    }
  },

  async getQuiz(id) {
    if (!id) return null;
    try {
      const db = await this.getDB();
      if (!db) return null;
      return new Promise((resolve) => {
        const tx = db.transaction([this.storeName], 'readonly');
        const store = tx.objectStore(this.storeName);
        const req = store.get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch (_) {
      return null;
    }
  },

  async deleteQuiz(id) {
    if (!id) return false;
    try {
      const db = await this.getDB();
      if (!db) return false;
      return new Promise((resolve) => {
        const tx = db.transaction([this.storeName], 'readwrite');
        const store = tx.objectStore(this.storeName);
        store.delete(id);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    } catch (_) {
      return false;
    }
  }
};

// ----------------------------------------------------
// MASTER DELETE PASSWORD VERIFICATION MODAL HANDLERS
// Validates against DELETE_PASSWORD in .env (siya)
// ----------------------------------------------------
function promptDeletePassword(itemDescription) {
  return new Promise((resolve) => {
    deletePasswordResolve = resolve;
    if (!deletePasswordModal) return resolve({ success: true, password: '' });

    if (deleteTargetLabel) deleteTargetLabel.textContent = itemDescription || 'Selected Item';
    if (deletePasswordInput) {
      deletePasswordInput.value = '';
      deletePasswordInput.style.webkitTextSecurity = 'disc';
      if (deletePwdEyeIcon) deletePwdEyeIcon.className = 'fa-solid fa-eye';
    }
    if (deletePasswordError) deletePasswordError.classList.add('hidden');

    deletePasswordModal.classList.remove('hidden');
    if (deletePasswordInput) setTimeout(() => deletePasswordInput.focus(), 50);
  });
}

function closeDeletePasswordModal(confirmed, password = null) {
  if (deletePasswordModal) deletePasswordModal.classList.add('hidden');
  if (deletePasswordResolve) {
    deletePasswordResolve(confirmed ? { success: true, password: password } : null);
    deletePasswordResolve = null;
  }
}

async function handleConfirmDeleteModal() {
  const entered = (deletePasswordInput?.value || '').trim();
  if (!entered) {
    if (deletePasswordError && deletePasswordErrorText) {
      deletePasswordErrorText.textContent = 'Kripya delete password dalein (.env me DELETE_PASSWORD)';
      deletePasswordError.classList.remove('hidden');
    }
    deletePasswordInput?.focus();
    return;
  }

  if (confirmDeleteModalBtn) {
    confirmDeleteModalBtn.disabled = true;
    confirmDeleteModalBtn.innerHTML = '<i class="fa-solid fa-spinner animate-spin text-xs"></i> <span>Verifying...</span>';
  }

  try {
    const res = await fetch('/api/verify-delete-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: entered })
    });
    if (res.ok) {
      closeDeletePasswordModal(true, entered);
      return;
    }
    const data = await res.json().catch(() => ({}));
    if (deletePasswordError && deletePasswordErrorText) {
      deletePasswordErrorText.textContent = data.detail || 'Galat password! Sahi password dalein.';
      deletePasswordError.classList.remove('hidden');
    }
    deletePasswordInput?.select();
  } catch (e) {
    if (deletePasswordError && deletePasswordErrorText) {
      deletePasswordErrorText.textContent = 'Server verification error: ' + e.message;
      deletePasswordError.classList.remove('hidden');
    }
  } finally {
    if (confirmDeleteModalBtn) {
      confirmDeleteModalBtn.disabled = false;
      confirmDeleteModalBtn.innerHTML = '<i class="fa-solid fa-trash-can text-xs"></i> <span>Delete Confirm</span>';
    }
  }
}

function getSavedQuizzes() {
  try {
    const raw = localStorage.getItem('yt_saved_quizzes');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveSavedQuizzesLocally(quizzesList) {
  if (!Array.isArray(quizzesList)) return false;

  // 1. Asynchronously persist full quizzes (with questions) into IndexedDB
  quizzesList.forEach(q => {
    if (q && q.id && q.questions && q.questions.length > 0) {
      QuizStorageDB.putQuiz(q);
    }
  });

  // 2. In localStorage, persist only lightweight metadata stubs to completely avoid 5MB quota exhaustion
  try {
    const metaOnly = quizzesList.map(q => {
      const stub = { ...q };
      delete stub.questions; // Keep localStorage metadata under 50KB total
      return stub;
    });
    localStorage.setItem('yt_saved_quizzes', JSON.stringify(metaOnly));
    return true;
  } catch (err) {
    console.warn('[LocalStorage Quota] Storage write suppressed:', err);
    return true;
  }
}

function updatePushActiveQuizButtonState() {
  if (!pushActiveQuizMongoBtn || !pushActiveQuizLabel) return;
  const code = currentQuizData?.code || currentQuizData?.share_code;
  if (code && String(code).length >= 4) {
    pushActiveQuizMongoBtn.disabled = true;
    pushActiveQuizMongoBtn.className = "px-3 py-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-default shadow-sm";
    pushActiveQuizLabel.innerHTML = `<i class="fa-solid fa-cloud-check text-xs"></i> Synced to MongoDB [PIN: ${code}]`;
    pushActiveQuizMongoBtn.title = `This quiz is already stored in MongoDB with PIN: ${code}`;
  } else {
    pushActiveQuizMongoBtn.disabled = false;
    pushActiveQuizMongoBtn.className = "px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer";
    pushActiveQuizLabel.innerHTML = `<i class="fa-solid fa-cloud-arrow-up text-xs mr-1"></i> Push to MongoDB`;
    pushActiveQuizMongoBtn.title = "Directly push and save this quiz to MongoDB";
  }
}

function updateSavedQuizBadge() {
  const count = getSavedQuizzes().length;
  if (savedQuizBadge) savedQuizBadge.textContent = count;
}

async function hydrateSavedQuiz(quizId) {
  const quizzes = getSavedQuizzes();
  const quiz = quizzes.find(q => q.id === quizId);
  if (!quiz) return null;

  // 1. Try to load full questions from IndexedDB
  if (!quiz.questions || quiz.questions.length === 0) {
    try {
      const full = await QuizStorageDB.getQuiz(quizId);
      if (full && full.questions && full.questions.length > 0) {
        quiz.questions = full.questions;
        if (full.score && !quiz.score) quiz.score = full.score;
      }
    } catch (_) {}
  }

  // 2. If still missing and has cloud code, fetch full questions from MongoDB
  if ((!quiz.questions || quiz.questions.length === 0) && (quiz.code || quiz.share_code)) {
    const code = quiz.code || quiz.share_code;
    showToast(`Loading complete quiz [${code}] from MongoDB...`, 'info');
    try {
      const res = await fetch(`/api/quiz/shared/${code}`);
      if (res.ok) {
        const fullQuiz = await res.json();
        Object.assign(quiz, fullQuiz);
        QuizStorageDB.putQuiz(quiz);
      }
    } catch (e) {
      console.warn('Failed to fetch full cloud quiz for stub:', e);
    }
  }

  if (!quiz.questions || quiz.questions.length === 0) {
    showToast('Quiz questions could not be loaded. Please sync from MongoDB or re-import.', 'error');
    return null;
  }

  quiz.storageId = quiz.id;
  return quiz;
}

async function loadSavedQuiz(quizId, rangeOptions = null) {
  const quiz = await hydrateSavedQuiz(quizId);
  if (!quiz) return;

  currentQuizData = quiz;
  currentQuizData.storageId = quiz.id;
  activeQuizBadge.classList.remove('hidden');

  if (quiz.video_id) {
    currentVideoId = quiz.video_id;
    initOrUpdatePlayer(quiz.video_id);
  }

  // Switch to Quiz Arena Page and launch
  switchPage('quiz');
  startQuizSession(rangeOptions || {});
  updatePushActiveQuizButtonState();

  if (rangeOptions && rangeOptions.rangeStart != null) {
    showToast(`Started "${quiz.title}" (Q${rangeOptions.rangeStart}–Q${rangeOptions.rangeEnd})`, 'success');
  } else {
    showToast(`Loaded "${quiz.title}"! Ready to practice.`, 'success');
  }
}

async function openPartsModalForSavedQuiz(quizId) {
  const quiz = await hydrateSavedQuiz(quizId);
  if (!quiz) return;
  openQuizRangeModal(quiz);
}

// ----------------------------------------------------
// QUIZ PARTS & START QUESTION RANGE MODAL ENGINE
// ----------------------------------------------------

function openQuizRangeModal(quiz) {
  if (!quizRangeModal || !quiz || !quiz.questions || quiz.questions.length === 0) return;
  rangeModalTargetQuiz = quiz;

  const total = quiz.questions.length;
  const solvedCount = Math.min(getQuizSolvedSet(quiz).size, total);

  // Pick a clean default chunk size (10, 25, 50, or 100)
  if (![10, 25, 50, 100].includes(rangeModalChunkSize)) {
    rangeModalChunkSize = 50;
  }
  if (total <= 30) {
    rangeModalChunkSize = 10;
  } else if (total <= 80 && rangeModalChunkSize === 100) {
    rangeModalChunkSize = 25;
  }

  if (rangeModalQuizTitle) rangeModalQuizTitle.textContent = quiz.title || 'Select Range or Part';
  if (rangeModalQuizSubtitle) {
    rangeModalQuizSubtitle.textContent = solvedCount > 0
      ? `${total} Questions • ${solvedCount}/${total} Done`
      : `${total} Questions`;
  }

  // Default From/To inputs
  let initStart = 1;
  let initEnd = total;
  const activeKey = currentQuizData ? (currentQuizData.storageId || currentQuizData.id || currentQuizData.code) : null;
  const targetKey = quiz.storageId || quiz.id || quiz.code;
  if (activeKey && targetKey && String(activeKey) === String(targetKey)) {
    const active = getNormalizedQuizRange();
    initStart = active.start;
    initEnd = active.end;
  }

  if (rangeStartQInput) {
    rangeStartQInput.min = 1;
    rangeStartQInput.max = total;
    rangeStartQInput.value = initStart;
  }
  if (rangeEndQInput) {
    rangeEndQInput.min = 1;
    rangeEndQInput.max = total;
    rangeEndQInput.value = initEnd;
  }

  updateRangeChunkSizeButtonsUI();
  renderQuizRangePartsGrid();

  quizRangeModal.classList.remove('hidden');
  quizRangeModal.classList.add('flex');
}

function closeQuizRangeModal() {
  if (quizRangeModal) {
    quizRangeModal.classList.add('hidden');
    quizRangeModal.classList.remove('flex');
  }
  rangeModalTargetQuiz = null;
}

function getValidatedModalRange() {
  const total = rangeModalTargetQuiz?.questions?.length || 1;
  let s = parseInt(rangeStartQInput?.value, 10);
  let e = parseInt(rangeEndQInput?.value, 10);
  if (isNaN(s) || s < 1) s = 1;
  if (s > total) s = total;
  if (isNaN(e) || e < s) e = total;
  if (e > total) e = total;
  return { start: s, end: e, total, count: e - s + 1 };
}

function updateRangeChunkSizeButtonsUI() {
  document.querySelectorAll('.range-chunk-size-btn').forEach(btn => {
    const size = parseInt(btn.dataset.size, 10);
    if (size === rangeModalChunkSize) {
      btn.className = 'range-chunk-size-btn px-2.5 py-1 rounded-lg bg-rose-600 text-white cursor-pointer';
    } else {
      btn.className = 'range-chunk-size-btn px-2.5 py-1 rounded-lg text-slate-400 hover:text-white cursor-pointer';
    }
  });
}

function renderQuizRangePartsGrid() {
  if (!rangePartsGrid || !rangeModalTargetQuiz || !rangeModalTargetQuiz.questions) return;
  const quiz = rangeModalTargetQuiz;
  const total = quiz.questions.length;

  const chunkSize = Math.max(1, rangeModalChunkSize || 50);
  const totalParts = Math.ceil(total / chunkSize);
  const { start: selStart, end: selEnd } = getValidatedModalRange();
  const solvedSet = getQuizSolvedSet(quiz);

  rangePartsGrid.innerHTML = '';

  for (let p = 0; p < totalParts; p++) {
    const partStart = p * chunkSize + 1;
    const partEnd = Math.min(total, (p + 1) * chunkSize);
    const partTotal = partEnd - partStart + 1;
    let partSolved = 0;
    for (let idx = partStart - 1; idx < partEnd; idx++) {
      const q = quiz.questions[idx];
      const qid = q ? String(q.id || idx + 1) : String(idx + 1);
      if (solvedSet.has(qid)) partSolved++;
    }
    const isCurrentSelection = (selStart === partStart && selEnd === partEnd);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `text-left p-2.5 rounded-2xl border transition-all cursor-pointer space-y-0.5 ${
      isCurrentSelection
        ? 'bg-rose-500/15 border-rose-500/60 ring-1 ring-rose-500/40'
        : 'bg-surface-950/80 border-surface-800 hover:border-rose-500/50 hover:bg-surface-850'
    }`;

    btn.innerHTML = `
      <div class="flex items-center justify-between gap-1">
        <span class="text-[11px] font-extrabold ${isCurrentSelection ? 'text-rose-300' : 'text-white'}">
          Part ${p + 1}
        </span>
        ${partSolved > 0 ? `
          <span class="text-[10px] font-mono text-emerald-400">${partSolved}/${partTotal}</span>
        ` : ''}
      </div>
      <div class="text-xs font-mono font-bold text-slate-300">
        ${partStart} – ${partEnd}
      </div>
    `;

    btn.addEventListener('click', () => {
      applySelectedQuizRange(partStart, partEnd);
    });

    rangePartsGrid.appendChild(btn);
  }
}

function applySelectedQuizRange(startQ, endQ) {
  if (!rangeModalTargetQuiz) return;
  const quiz = rangeModalTargetQuiz;
  const total = quiz.questions.length;
  const s = Math.max(1, Math.min(total, parseInt(startQ, 10) || 1));
  const e = Math.max(s, Math.min(total, parseInt(endQ, 10) || total));

  // Ensure quiz is active in Quiz Arena
  currentQuizData = quiz;
  currentQuizData.storageId = quiz.id || quiz.storageId;
  activeQuizBadge.classList.remove('hidden');
  if (quiz.video_id) {
    currentVideoId = quiz.video_id;
    initOrUpdatePlayer(quiz.video_id);
  }

  closeQuizRangeModal();
  switchPage('quiz');

  startQuizSession({
    rangeStart: s,
    rangeEnd: e,
    startAtIdx: s - 1
  });
  updatePushActiveQuizButtonState();

  showToast(`Started Q${s}–Q${e} (${e - s + 1} Questions)`, 'success');
}

// Wire up Quiz Range Modal listeners
if (closeQuizRangeModalBtn) closeQuizRangeModalBtn.addEventListener('click', closeQuizRangeModal);
if (quizRangeModal) {
  quizRangeModal.addEventListener('click', (e) => {
    if (e.target === quizRangeModal) closeQuizRangeModal();
  });
}
if (rangeStartQInput) {
  rangeStartQInput.addEventListener('input', () => {
    renderQuizRangePartsGrid();
  });
}
if (rangeEndQInput) {
  rangeEndQInput.addEventListener('input', () => {
    renderQuizRangePartsGrid();
  });
}
document.querySelectorAll('.range-chunk-size-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    rangeModalChunkSize = parseInt(btn.dataset.size, 10) || 50;
    updateRangeChunkSizeButtonsUI();
    renderQuizRangePartsGrid();
  });
});
if (applyQuizRangeBtn) {
  applyQuizRangeBtn.addEventListener('click', () => {
    const { start, end } = getValidatedModalRange();
    applySelectedQuizRange(start, end);
  });
}

async function deleteSavedQuiz(quizId) {
  const quizzes = getSavedQuizzes();
  const targetQuiz = quizzes.find(q => q.id === quizId);
  const quizTitle = targetQuiz ? targetQuiz.title : 'Saved Quiz';

  const auth = await promptDeletePassword(`Quiz: "${quizTitle}"`);
  if (!auth || !auth.success) return;

  const deletedIds = JSON.parse(localStorage.getItem('yt_deleted_quizzes') || '[]');
  if (!deletedIds.includes(quizId)) {
    deletedIds.push(quizId);
    try {
      localStorage.setItem('yt_deleted_quizzes', JSON.stringify(deletedIds));
    } catch (_) {}
  }

  let remaining = quizzes.filter(q => q.id !== quizId);
  saveSavedQuizzesLocally(remaining);
  QuizStorageDB.deleteQuiz(quizId);
  clearQuizSolved(targetQuiz || { id: quizId });
  selectedQuizIds.delete(quizId);
  updateMultiSelectUI();
  updateSavedQuizBadge();
  renderLibrarySections();
  renderLibraryQuizzesGrid();

  // Also delete from cloud MongoDB if applicable
  try {
    fetch('/api/quiz/delete', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: quizId,
        username: currentUser ? currentUser.username : null,
        password: auth.password
      })
    }).then(() => updateCloudCount()).catch(() => {});
  } catch (_) {}

  showToast('Quiz deleted from library.', 'success');
}

function handleImportQuizFile(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = async (event) => {
    try {
      const imported = JSON.parse(event.target.result);
      if (!imported.questions || !Array.isArray(imported.questions)) throw new Error('Invalid format');
      
      const storageId = imported.id || ('quiz_' + Date.now());
      imported.id = storageId;
      imported.storageId = storageId;
      imported.section = imported.section || 'General';

      currentQuizData = imported;
      activeQuizBadge.classList.remove('hidden');
      switchPage('quiz');
      startQuizSession();
      await autoSaveQuiz(imported, { section: imported.section });
      showToast(`🎉 Imported ${imported.questions.length} questions & Auto-Saved!`, 'success');
    } catch (err) {
      showToast('Could not load quiz JSON file.', 'error');
    }
  };
  reader.readAsText(file);
}

// ----------------------------------------------------
// PORTABLE QUIZ CODE ENGINE (Import & Export via Long Text Code)
// ----------------------------------------------------

function encodeQuizToCode(quizData) {
  if (!quizData) return '';
  const payload = {
    format: 'YTQUIZ_PORTABLE_V1',
    title: quizData.title || 'Video Quiz',
    section: quizData.section || 'General',
    difficulty: quizData.difficulty || 'Medium',
    total_questions: quizData.questions ? quizData.questions.length : 0,
    fact_checked_by_ai: quizData.fact_checked_by_ai !== false,
    questions: quizData.questions || [],
    exported_at: new Date().toISOString()
  };
  const jsonStr = JSON.stringify(payload);
  const base64Str = btoa(encodeURIComponent(jsonStr).replace(/%([0-9A-F]{2})/g, (match, p1) => {
    return String.fromCharCode('0x' + p1);
  }));
  return `YTQUIZ-v1-${base64Str}`;
}

function decodeQuizFromCode(codeStr) {
  if (!codeStr || typeof codeStr !== 'string') {
    throw new Error('Please paste a valid Quiz Code.');
  }

  let cleaned = codeStr.trim();

  // Strip prefixes
  if (cleaned.startsWith('YTQUIZ-v1-')) {
    cleaned = cleaned.substring('YTQUIZ-v1-'.length).trim();
  } else if (cleaned.startsWith('YTQUIZ:')) {
    cleaned = cleaned.substring('YTQUIZ:'.length).trim();
  }

  // Case 1: Raw JSON
  if (cleaned.startsWith('{') && cleaned.endsWith('}')) {
    try {
      const parsed = JSON.parse(cleaned);
      if (parsed.questions && Array.isArray(parsed.questions) && parsed.questions.length > 0) {
        return parsed;
      }
    } catch (e) {}
  }

  // Case 2: Base64 UTF-8
  try {
    const rawBinary = atob(cleaned);
    const jsonStr = decodeURIComponent(Array.prototype.map.call(rawBinary, (c) => {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    const parsed = JSON.parse(jsonStr);
    if (!parsed.questions || !Array.isArray(parsed.questions) || parsed.questions.length === 0) {
      throw new Error('Quiz Code contains no questions.');
    }
    return parsed;
  } catch (err) {
    throw new Error('Invalid or corrupted Quiz Code. Please verify that you copied the complete code.');
  }
}

async function openQuizCodeModal(quizData) {
  if (!quizData) {
    showToast('No quiz available to share!', 'error');
    return;
  }

  if (exportCodeQuizTitle) exportCodeQuizTitle.textContent = quizData.title || 'Video Quiz';
  if (exportCodeBadge) exportCodeBadge.textContent = `${quizData.questions ? quizData.questions.length : 0} Questions`;
  if (sharePinDisplay) sharePinDisplay.textContent = '...';
  if (shareLinkInput) shareLinkInput.value = 'Generating share code...';
  if (rawCodeContainer) rawCodeContainer.classList.add('hidden');

  const rawCode = encodeQuizToCode(quizData);
  if (exportCodeTextarea) exportCodeTextarea.value = rawCode;

  if (exportCodeModal) {
    exportCodeModal.classList.remove('hidden');
    exportCodeModal.classList.add('flex');
  }

  try {
    const res = await fetch('/api/quiz/share', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(quizData)
    });

    if (res.ok) {
      const data = await res.json();
      if (sharePinDisplay) sharePinDisplay.textContent = data.code;
      if (shareLinkInput) shareLinkInput.value = data.share_url;

      // Auto-copy alphanumeric code to clipboard
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(data.code).catch(() => {});
      }
      showToast(`Quiz Code: ${data.code} generated & copied!`, 'success');
      return;
    }
  } catch (err) {
    console.warn('Backend share offline, using text fallback:', err);
  }

  // Fallback if backend server unreachable
  if (sharePinDisplay) sharePinDisplay.textContent = 'OFFLINE';
  if (rawCodeContainer) rawCodeContainer.classList.remove('hidden');
  showToast('Offline: Copy the text code below to share.', 'info');
}

function closeQuizCodeModal() {
  if (exportCodeModal) {
    exportCodeModal.classList.add('hidden');
    exportCodeModal.classList.remove('flex');
  }
}

function openImportCodeModal(prefillCode = '') {
  if (importCodeInput) {
    importCodeInput.value = prefillCode;
  }

  // Populate folder dropdown
  if (importCodeSectionSelect) {
    importCodeSectionSelect.innerHTML = '';
    const sections = getStoredSections().filter(s => s !== 'All');
    sections.forEach(s => {
      const opt = document.createElement('option');
      opt.value = s;
      opt.textContent = `📁 ${s}`;
      importCodeSectionSelect.appendChild(opt);
    });
  }

  if (importCodeModal) {
    importCodeModal.classList.remove('hidden');
    importCodeModal.classList.add('flex');
    if (importCodeInput) {
      setTimeout(() => {
        importCodeInput.focus();
        if (prefillCode) importCodeInput.select();
      }, 60);
    }
  }
}

function closeImportCodeModal() {
  if (importCodeModal) {
    importCodeModal.classList.add('hidden');
    importCodeModal.classList.remove('flex');
  }
}

function handleAddSectionFromImportModal() {
  const name = prompt('Enter new folder/section name (e.g. Modern History, Physics, Biology):');
  if (!name || !name.trim()) return;
  const cleanName = name.trim();
  const sections = getStoredSections();
  if (!sections.includes(cleanName)) {
    sections.push(cleanName);
    saveStoredSections(sections);
    populateSectionDropdown();
    renderLibrarySections();

    if (importCodeSectionSelect) {
      const opt = document.createElement('option');
      opt.value = cleanName;
      opt.textContent = `📁 ${cleanName}`;
      opt.selected = true;
      importCodeSectionSelect.appendChild(opt);
    }
    showToast(`Folder "${cleanName}" created!`, 'success');
  }
}

async function handleExecuteImportCode() {
  const rawInput = importCodeInput ? importCodeInput.value.trim() : '';
  if (!rawInput) {
    showToast('Please enter the 6-digit code or paste quiz link!', 'error');
    if (importCodeInput) importCodeInput.focus();
    return;
  }

  if (submitImportCodeBtn) {
    submitImportCodeBtn.disabled = true;
    submitImportCodeBtn.innerHTML = '<i class="fa-solid fa-spinner animate-spin text-xs"></i> <span>Loading Quiz...</span>';
  }

  try {
    let quizData = null;
    let savedToCloud = false;

    // Check if input is a URL containing ?quiz=XXXXXX
    let potentialCode = rawInput;
    if (rawInput.includes('?quiz=')) {
      const m = rawInput.match(/[\?&]quiz=([a-zA-Z0-9]+)/);
      if (m) potentialCode = m[1];
    } else if (rawInput.includes('/') && !rawInput.startsWith('{') && !rawInput.startsWith('YTQUIZ-')) {
      const parts = rawInput.split('/');
      potentialCode = parts[parts.length - 1];
    }

    const cleanCode = potentialCode.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
    const chosenFolder = (importCodeSectionSelect && importCodeSectionSelect.value) ? importCodeSectionSelect.value : 'General';

    // 1. If alphanumeric code (letters + digits): fetch from backend server & link to user cloud account
    if (cleanCode.length >= 4 && cleanCode.length <= 16 && !rawInput.startsWith('YTQUIZ-') && !rawInput.startsWith('{')) {
      try {
        const payload = {
          code: cleanCode,
          username: currentUser ? currentUser.username : null,
          section: chosenFolder
        };
        const res = await fetch('/api/quiz/import_code', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const resData = await res.json();
          quizData = resData.quiz;
          savedToCloud = resData.saved_to_cloud;
        } else {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.detail || `Quiz code '${cleanCode}' not found.`);
        }
      } catch (netErr) {
        throw new Error(netErr.message || 'Could not fetch quiz from server. Check your connection.');
      }
    } else {
      // 2. Fallback: Parse raw JSON or legacy Base64 code
      quizData = decodeQuizFromCode(rawInput);
    }

    if (!quizData || !quizData.questions || quizData.questions.length === 0) {
      throw new Error('Invalid quiz data received.');
    }

    currentQuizData = quizData;
    activeQuizBadge.classList.remove('hidden');
    closeImportCodeModal();

    await autoSaveQuiz(currentQuizData, { section: chosenFolder });
    switchPage('quiz');
    startQuizSession();

    if (currentUser) {
      showToast(`🎉 Imported "${quizData.title}" into Cloud ID (${currentUser.username}) & Library!`, 'success');
    } else {
      showToast(`🎉 Imported "${quizData.title}" (${quizData.questions.length} Qs) into "${chosenFolder}"!`, 'success');
    }
  } catch (err) {
    showToast(err.message || 'Could not import quiz.', 'error');
  } finally {
    if (submitImportCodeBtn) {
      submitImportCodeBtn.disabled = false;
      submitImportCodeBtn.innerHTML = '<i class="fa-solid fa-cloud-arrow-down text-xs"></i> <span>Import & Start Quiz</span>';
    }
  }
}

let mongoCatalogQuizzes = [];

async function fetchAndRenderMongoCatalog(searchFilter = '') {
  if (!mongoCatalogList) return;
  mongoCatalogList.innerHTML = `
    <div class="text-center py-16 text-slate-400 text-xs">
      <i class="fa-solid fa-spinner animate-spin text-xl mb-2 text-cyan-400 block"></i>
      Fetching quizzes from MongoDB Cloud (yt_transcript)...
    </div>
  `;

  try {
    const res = await fetch(`/api/quiz/cloud_catalog?_t=${Date.now()}`);
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.detail || 'Failed to load MongoDB directory');
    }
    const data = await res.json();
    mongoCatalogQuizzes = data.quizzes || [];

    renderMongoCatalogItems(searchFilter);
  } catch (err) {
    mongoCatalogList.innerHTML = `
      <div class="text-center py-12 bg-surface-950 border border-surface-800 rounded-2xl p-6">
        <div class="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto mb-2 text-lg">
          <i class="fa-solid fa-triangle-exclamation"></i>
        </div>
        <h4 class="font-bold text-white text-xs">Failed to connect to MongoDB Directory</h4>
        <p class="text-[11px] text-slate-400 mt-1 max-w-sm mx-auto">${escapeHtml(err.message)}</p>
        <button id="retry-mongo-catalog-btn" class="mt-3 px-3 py-1 bg-surface-800 hover:bg-surface-750 text-cyan-300 rounded-lg text-xs font-semibold">
          Try Again
        </button>
      </div>
    `;
    const retryBtn = document.getElementById('retry-mongo-catalog-btn');
    if (retryBtn) retryBtn.addEventListener('click', () => fetchAndRenderMongoCatalog(searchFilter));
    if (mongoCatalogCount) mongoCatalogCount.textContent = 'Connection error';
  }
}

function renderMongoCatalogItems(searchFilter = '') {
  if (!mongoCatalogList) return;
  const q = (searchFilter || '').trim().toLowerCase();
  let filtered = mongoCatalogQuizzes;

  if (q) {
    filtered = mongoCatalogQuizzes.filter(item => {
      const title = (item.title || '').toLowerCase();
      const code = (item.code || '').toLowerCase();
      const section = (item.section || '').toLowerCase();
      return title.includes(q) || code.includes(q) || section.includes(q);
    });
  }

  // Sort catalog alphabetically by Heading / Title by default!
  filtered.sort((a, b) => (a.title || '').trim().localeCompare((b.title || '').trim(), undefined, { numeric: true, sensitivity: 'base' }));

  if (mongoCatalogCount) {
    mongoCatalogCount.textContent = `Showing ${filtered.length} of ${mongoCatalogQuizzes.length} MongoDB quizzes (yt_transcript)`;
  }

  if (filtered.length === 0) {
    mongoCatalogList.innerHTML = `
      <div class="text-center py-12 bg-surface-950 border border-surface-800 rounded-2xl p-6">
        <i class="fa-solid fa-magnifying-glass text-slate-500 text-lg mb-2 block"></i>
        <p class="text-xs text-slate-300 font-semibold">No quizzes found matching "${escapeHtml(searchFilter)}"</p>
        <p class="text-[11px] text-slate-500 mt-1">Try another search term or refresh the catalog.</p>
      </div>
    `;
    return;
  }

  const savedQuizzes = getSavedQuizzes();
  mongoCatalogList.innerHTML = '';
  filtered.forEach(item => {
    const isAlreadySaved = savedQuizzes.some(sq => (item.code && sq.code === item.code) || (item.id && sq.id === item.id));
    const card = document.createElement('div');
    card.className = 'p-3.5 rounded-2xl bg-surface-950/80 border border-surface-800 hover:border-surface-700 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3';
    
    card.innerHTML = `
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 mb-1 flex-wrap">
          <span class="px-2 py-0.5 rounded-full bg-surface-800 border border-surface-700 text-slate-300 text-[10px] font-semibold">
            ${item.total_questions || 0} MCQs
          </span>
          <span class="px-2 py-0.5 rounded-full bg-surface-800/60 border border-surface-700/60 text-slate-400 text-[10px]">
            ${escapeHtml(item.section || 'General')}
          </span>
          ${item.score ? `
            <span class="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold">
              Score: ${item.score}
            </span>
          ` : ''}
        </div>
        <h4 class="font-bold text-white text-xs sm:text-sm line-clamp-1 leading-snug">
          ${escapeHtml(item.title || 'Untitled Quiz')}
        </h4>
      </div>

      <div class="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 border-surface-850 pt-2 sm:pt-0">
        <!-- 6-Digit Code Badge with 1-click Copy -->
        <button class="px-2.5 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 font-mono font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer copy-catalog-code-btn" data-code="${item.code}" title="Click to copy 6-digit code">
          <i class="fa-solid fa-key text-[10px] text-amber-400"></i>
          <span>${item.code}</span>
          <i class="fa-regular fa-copy text-[10px] text-amber-400/70 ml-0.5"></i>
        </button>

        <!-- Add to Library / In Library Status -->
        ${isAlreadySaved ? `
          <span class="px-2.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-1" title="Already added to your Library">
            <i class="fa-solid fa-circle-check text-[10px]"></i>
            <span>In Library</span>
          </span>
        ` : `
          <button class="px-2.5 py-1.5 rounded-xl bg-surface-800 hover:bg-surface-750 text-cyan-300 border border-cyan-500/30 text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer add-single-catalog-btn" data-code="${item.code}" title="Add this quiz to your Library">
            <i class="fa-solid fa-cloud-arrow-down text-[10px]"></i>
            <span>Add</span>
          </button>
        `}

        <!-- 1-Click Launch in Arena -->
        <button class="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-all cursor-pointer open-catalog-quiz-btn" data-code="${item.code}" title="Open this quiz directly in Quiz Arena">
          <i class="fa-solid fa-play text-[10px]"></i>
          <span>Play Arena</span>
        </button>
      </div>
    `;

    mongoCatalogList.appendChild(card);
  });

  // Attach event handlers
  mongoCatalogList.querySelectorAll('.copy-catalog-code-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const code = btn.dataset.code;
      try {
        await navigator.clipboard.writeText(code);
        showToast(`PIN Code [${code}] copied to clipboard!`, 'success');
      } catch (_) {
        showToast(`Code: ${code}`, 'info');
      }
    });
  });

  mongoCatalogList.querySelectorAll('.add-single-catalog-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const code = btn.dataset.code;
      const targetItem = mongoCatalogQuizzes.find(m => m.code === code);
      if (!targetItem) return;

      const list = getSavedQuizzes();
      const existing = list.findIndex(l => l.code === code);
      if (existing === -1) {
        list.unshift({
          id: targetItem.id || ('quiz_' + code),
          title: targetItem.title || 'Video Quiz',
          section: targetItem.section || 'General',
          total_questions: targetItem.total_questions || 0,
          savedAt: targetItem.savedAt || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          score: targetItem.score || null,
          code: code,
          share_code: code,
          video_id: targetItem.video_id || ''
        });
      }

      saveSavedQuizzesLocally(list);
      updateSavedQuizBadge();
      populateSectionDropdown();
      renderLibrarySections();
      renderLibraryQuizzesGrid();
      renderMongoCatalogItems(mongoCatalogSearch ? mongoCatalogSearch.value : '');
      showToast(`🎉 "${targetItem.title}" added to your Library!`, 'success');
    });
  });

  mongoCatalogList.querySelectorAll('.open-catalog-quiz-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const code = btn.dataset.code;
      closeMongoCatalogModal();
      showToast(`Loading quiz [${code}] from MongoDB...`, 'info');
      try {
        const res = await fetch(`/api/quiz/shared/${code}`);
        if (!res.ok) throw new Error('Could not fetch quiz from cloud');
        const quiz = await res.json();
        currentQuizData = quiz;
        currentQuizData.storageId = quiz.id || ('quiz_' + Date.now());
        currentQuizData.code = code;
        currentQuizData.share_code = code;
        
        // Also cache locally
        const list = getSavedQuizzes();
        const existingIdx = list.findIndex(s => s.code === code || s.id === currentQuizData.storageId);
        if (existingIdx !== -1) {
          list[existingIdx] = { ...list[existingIdx], ...currentQuizData };
        } else {
          list.unshift(currentQuizData);
        }
        saveSavedQuizzesLocally(list);
        renderLibrarySections();
        renderLibraryQuizzesGrid();
        updateSavedQuizBadge();
        updateCloudCount();

        switchPage('quiz');
        startQuizSession();
        updatePushActiveQuizButtonState();
        showToast(`🎉 Opened "${quiz.title}" in Quiz Arena!`, 'success');
      } catch (err) {
        showToast(`Failed to open quiz: ${err.message}`, 'error');
      }
    });
  });
}

function openMongoCatalogModal() {
  if (!mongoCatalogModal) return;
  mongoCatalogModal.classList.remove('hidden');
  mongoCatalogModal.classList.add('flex');
  if (mongoCatalogSearch) mongoCatalogSearch.value = '';
  fetchAndRenderMongoCatalog();
}

function closeMongoCatalogModal() {
  if (!mongoCatalogModal) return;
  mongoCatalogModal.classList.add('hidden');
  mongoCatalogModal.classList.remove('flex');
}

function checkUrlSharedQuiz() {
  const urlParams = new URLSearchParams(window.location.search);
  const quizCode = urlParams.get('quiz');
  if (quizCode) {
    window.history.replaceState({}, document.title, window.location.pathname);
    openImportCodeModal(quizCode);
    showToast(`📥 Quiz code ${quizCode} detected! Click Import to load.`, 'info');
  }
}

function downloadQuizAsJson() {
  if (!currentQuizData) return;
  downloadBlob(JSON.stringify(currentQuizData, null, 2), `${sanitizeFilename(currentQuizData.title)}_quiz.json`, 'application/json');
}

function downloadQuizWorksheet(quizObj) {
  if (!quizObj || !quizObj.questions) return;

  let text = `QUIZ: ${quizObj.title}\n`;
  text += `Folder: ${quizObj.section || 'General'} | Total Questions: ${quizObj.questions.length}\n\n`;

  quizObj.questions.forEach((q, idx) => {
    text += `Q${idx + 1}. [${q.timestamp || '00:00'}] ${q.question}\n`;
    if (q.options) {
      q.options.forEach(opt => text += `   ${opt}\n`);
    }
    text += `\n`;
  });

  text += `\n--- ANSWER KEY & EXPLANATIONS ---\n\n`;
  quizObj.questions.forEach((q, idx) => {
    text += `Q${idx + 1}: ${q.correct_answer} (At ${q.timestamp || '00:00'}) - ${q.explanation || ''}\n`;
    if (q.verified_fact) {
      text += `    [Evidence]: ${q.verified_fact}\n`;
    }
  });

  downloadBlob(text, `${sanitizeFilename(quizObj.title)}_worksheet.txt`, 'text/plain');
}

function downloadQuizAsPrintableText() {
  if (!currentQuizData) return;
  downloadQuizWorksheet(currentQuizData);
}

function downloadBlob(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function parseTimestampToSeconds(ts) {
  if (!ts) return 0;
  const parts = ts.split(':').map(Number);
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return 0;
}

function highlightText(text, query) {
  if (!query) return escapeHtml(text);
  const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
  return escapeHtml(text).replace(regex, '<mark class="search-highlight">$1</mark>');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function escapeRegex(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// YouTube Player
function initOrUpdatePlayer(videoId) {
  if (typeof YT === 'undefined' || !YT.Player) {
    window.onYouTubeIframeAPIReady = () => initOrUpdatePlayer(videoId);
    return;
  }

  if (ytPlayer && ytPlayerReady) {
    ytPlayer.loadVideoById(videoId);
  } else {
    ytPlayer = new YT.Player('yt-player-target', {
      videoId: videoId,
      playerVars: { autoplay: 0, controls: 1, rel: 0 },
      events: { onReady: () => { ytPlayerReady = true; } }
    });
  }
}

function togglePlayer() {
  const isHidden = playerContainer.classList.contains('hidden');
  if (isHidden) {
    playerContainer.classList.remove('hidden');
    playerBtnLabel.textContent = 'Hide';
    if (currentVideoId) initOrUpdatePlayer(currentVideoId);
  } else {
    playerContainer.classList.add('hidden');
    playerBtnLabel.textContent = 'Video';
    if (ytPlayer && ytPlayerReady && typeof ytPlayer.pauseVideo === 'function') {
      ytPlayer.pauseVideo();
    }
  }
}

window.openYouTubeAtTimestamp = function(seconds, videoId) {
  const vid = videoId || currentQuizData?.video_id || currentVideoId || '';
  const sec = Math.max(0, Math.floor(seconds || 0));
  if (vid) {
    const url = `https://www.youtube.com/watch?v=${encodeURIComponent(vid)}&t=${sec}s`;
    window.open(url, '_blank', 'noopener,noreferrer');
  } else {
    seekToTime(seconds);
  }
};

window.seekToTime = function(seconds) {
  if (playerContainer.classList.contains('hidden')) togglePlayer();
  if (ytPlayer && ytPlayerReady && typeof ytPlayer.seekTo === 'function') {
    ytPlayer.seekTo(seconds, true);
    ytPlayer.playVideo();
  }
};

function copyTranscript() {
  if (!currentData) return;
  navigator.clipboard.writeText(currentData.timestamped_text).then(() => {
    showToast('Transcript copied!', 'success');
  });
}

function downloadFile(format) {
  if (!currentData) return;
  let content = currentData.timestamped_text;
  let filename = `${sanitizeFilename(currentData.title)}.${format}`;
  let mimeType = 'text/plain';

  if (format === 'srt') {
    content = currentData.srt_content;
    mimeType = 'application/x-subrip';
  } else if (format === 'json') {
    content = JSON.stringify(currentData, null, 2);
    mimeType = 'application/json';
  }

  downloadBlob(content, filename, mimeType);
}

function sanitizeFilename(name) {
  return name.replace(/[^a-z0-9_\-\s]/gi, '').trim().substring(0, 40) || 'transcript';
}

let toastTimeout = null;
function showToast(msg, type = 'success') {
  clearTimeout(toastTimeout);
  toastMessage.textContent = msg;
  toast.classList.remove('translate-y-20', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');
  toastTimeout = setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-20', 'opacity-0');
  }, 2500);
}

// ==============================================================================
// MONGODB CLOUD AUTH & SYNC FUNCTIONS (Simple Login & Logout)
// ==============================================================================

function updateAuthUI() {
  if (currentUser && currentUser.username) {
    if (authModalBtn) authModalBtn.classList.add('hidden');
    if (userProfilePill) {
      userProfilePill.classList.remove('hidden');
      userProfilePill.classList.add('inline-flex');
    }
    if (userProfileName) userProfileName.textContent = currentUser.username;
    if (userDropdownUsername) userDropdownUsername.textContent = currentUser.username;
    updateCloudCount();
  } else {
    if (authModalBtn) authModalBtn.classList.remove('hidden');
    if (userProfilePill) {
      userProfilePill.classList.add('hidden');
      userProfilePill.classList.remove('inline-flex');
    }
    if (userProfileMenu) userProfileMenu.classList.add('hidden');
  }
}

function openAuthModal(mode = 'login') {
  switchAuthTab(mode);
  if (authModal) {
    authModal.classList.remove('hidden');
    authModal.classList.add('flex');
    setTimeout(() => {
      if (authUsernameInput) authUsernameInput.focus();
    }, 60);
  }
}

function closeAuthModal() {
  if (authModal) {
    authModal.classList.add('hidden');
    authModal.classList.remove('flex');
  }
}

function switchAuthTab(mode) {
  authMode = mode;
  if (mode === 'login') {
    if (authTabLogin) {
      authTabLogin.className = 'flex-1 py-1.5 rounded-xl bg-surface-800 text-white shadow-sm transition-all cursor-pointer';
    }
    if (authTabRegister) {
      authTabRegister.className = 'flex-1 py-1.5 rounded-xl text-slate-400 hover:text-white transition-all cursor-pointer';
    }
    if (authSubmitText) authSubmitText.textContent = 'Login to Cloud';
    if (authModalTitle) authModalTitle.textContent = 'Cloud Login';
  } else {
    if (authTabRegister) {
      authTabRegister.className = 'flex-1 py-1.5 rounded-xl bg-surface-800 text-white shadow-sm transition-all cursor-pointer';
    }
    if (authTabLogin) {
      authTabLogin.className = 'flex-1 py-1.5 rounded-xl text-slate-400 hover:text-white transition-all cursor-pointer';
    }
    if (authSubmitText) authSubmitText.textContent = 'Create New ID';
    if (authModalTitle) authModalTitle.textContent = 'Create Cloud ID';
  }
}

async function handleAuthSubmit(e) {
  e.preventDefault();
  const username = authUsernameInput ? authUsernameInput.value.trim().toLowerCase() : '';
  const password = authPasswordInput ? authPasswordInput.value.trim() : '';

  if (!username || username.length < 3) {
    showToast('Username must be at least 3 characters!', 'error');
    if (authUsernameInput) authUsernameInput.focus();
    return;
  }
  if (!password || password.length < 3) {
    showToast('Password must be at least 3 characters!', 'error');
    if (authPasswordInput) authPasswordInput.focus();
    return;
  }

  if (authSubmitBtn) {
    authSubmitBtn.disabled = true;
    authSubmitBtn.innerHTML = '<i class="fa-solid fa-spinner animate-spin text-xs"></i> <span>Connecting...</span>';
  }

  const endpoint = authMode === 'register' ? '/api/auth/register' : '/api/auth/login';

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.detail || 'Authentication failed');
    }

    currentUser = {
      username: data.username,
      token: data.token
    };
    localStorage.setItem('yt_current_user', JSON.stringify(currentUser));

    updateAuthUI();
    closeAuthModal();
    showToast(`Welcome, ${data.username}! MongoDB Cloud active.`, 'success');

    // Auto-sync cloud quizzes immediately
    syncQuizzesWithCloud(false);
  } catch (err) {
    showToast(err.message || 'Login error. Check connection.', 'error');
  } finally {
    if (authSubmitBtn) {
      authSubmitBtn.disabled = false;
      authSubmitBtn.innerHTML = `<i class="fa-solid fa-right-to-bracket text-xs"></i> <span>${authMode === 'register' ? 'Create New ID' : 'Login to Cloud'}</span>`;
    }
  }
}

function handleLogout() {
  if (!confirm(`Logout from user ID "${currentUser?.username || ''}"?`)) return;
  currentUser = null;
  localStorage.removeItem('yt_current_user');
  updateAuthUI();
  showToast('Logged out of Cloud. Local library is still accessible.', 'info');
}

async function updateCloudCount() {
  if (!currentUser || !currentUser.username || !userCloudCount) return;
  try {
    const res = await fetch(`/api/auth/me?username=${encodeURIComponent(currentUser.username)}`);
    if (res.ok) {
      const data = await res.json();
      userCloudCount.textContent = `${data.cloud_quizzes} Quizzes Synced`;
    }
  } catch (e) {}
}

async function syncQuizzesWithCloud(silent = false) {
  if (!currentUser || !currentUser.username) return;

  try {
    const res = await fetch(`/api/user/quizzes?username=${encodeURIComponent(currentUser.username)}&_t=${Date.now()}`);
    if (!res.ok) return;
    const data = await res.json();
    const cloudQuizzes = data.quizzes || [];

    const localQuizzes = getSavedQuizzes();
    let merged = [...localQuizzes];
    let newImported = 0;

    // 1. Merge cloud quizzes into local library
    cloudQuizzes.forEach(cq => {
      const idx = merged.findIndex(lq => (cq.code && lq.code === cq.code) || (cq.id && lq.id === cq.id));
      if (idx !== -1) {
        merged[idx] = { ...cq, ...merged[idx] };
      } else {
        merged.push(cq);
        newImported++;
      }
    });

    // 2. Dynamically extract and register all folders/sections present across all quizzes
    const currentSections = getStoredSections();
    const dynamicSections = new Set(currentSections);
    merged.forEach(q => {
      if (q && q.section && typeof q.section === 'string' && q.section.trim()) {
        dynamicSections.add(q.section.trim());
      }
    });
    saveStoredSections(Array.from(dynamicSections));

    // 3. Persist and render
    saveSavedQuizzesLocally(merged);
    updateSavedQuizBadge();
    populateSectionDropdown();
    renderLibrarySections();
    renderLibraryQuizzesGrid();
    updateCloudCount();

    if (!silent) {
      showToast(`☁️ Cloud Sync: ${merged.length} quizzes loaded for "${currentUser.username}"!`, 'success');
    }
  } catch (err) {
    console.error('[Cloud Sync Error]:', err);
    if (!silent) showToast('Could not sync with MongoDB Cloud. Offline quizzes available.', 'error');
  }
}


// ----------------------------------------------------
// MULTI-SET QUIZ COMBINER & CUSTOM TEST GENERATOR
// ----------------------------------------------------

async function fetchFullQuizQuestions(quizStub) {
  if (!quizStub) return [];
  if (Array.isArray(quizStub.questions) && quizStub.questions.length > 0) {
    return quizStub.questions;
  }
  try {
    const full = await QuizStorageDB.getQuiz(quizStub.id);
    if (full && Array.isArray(full.questions) && full.questions.length > 0) {
      quizStub.questions = full.questions;
      return full.questions;
    }
  } catch (e) {
    console.warn('IndexedDB load error for quiz:', quizStub.id, e);
  }
  const code = quizStub.code || quizStub.share_code;
  if (code) {
    try {
      const res = await fetch(`/api/quiz/shared/${code}`);
      if (res.ok) {
        const fullQuiz = await res.json();
        if (fullQuiz && Array.isArray(fullQuiz.questions) && fullQuiz.questions.length > 0) {
          quizStub.questions = fullQuiz.questions;
          QuizStorageDB.putQuiz(fullQuiz);
          return fullQuiz.questions;
        }
      }
    } catch (e) {
      console.warn('Cloud fetch error for quiz code:', code, e);
    }
  }
  return [];
}

function updateMultiSelectUI() {
  const allQuizzes = getSavedQuizzes();
  const selectedList = allQuizzes.filter(q => selectedQuizIds.has(q.id));
  const totalPool = selectedList.reduce((sum, q) => sum + (q.total_questions || (q.questions ? q.questions.length : 0)), 0);

  // 1. Update Header Button Badge
  if (customTestBtnBadge) {
    if (selectedQuizIds.size > 0) {
      customTestBtnBadge.textContent = selectedQuizIds.size;
      customTestBtnBadge.classList.remove('hidden');
    } else {
      customTestBtnBadge.classList.add('hidden');
    }
  }

  // 2. Update Toolbar
  if (librarySelectionToolbar && librarySelectionStatus) {
    if (selectedQuizIds.size > 0) {
      librarySelectionToolbar.classList.remove('hidden');
      librarySelectionStatus.textContent = `${selectedQuizIds.size} ${selectedQuizIds.size === 1 ? 'set' : 'sets'} (${totalPool} Qs)`;
    } else {
      librarySelectionToolbar.classList.add('hidden');
    }
  }

  // Calculate actual test questions count
  let actualTestCount = totalPool;
  if (selectedQuestionTarget !== 'all') {
    const targetNum = parseInt(selectedQuestionTarget, 10);
    if (!isNaN(targetNum) && targetNum > 0) {
      actualTestCount = Math.min(targetNum, totalPool || targetNum);
    }
  }

  // Update Toolbar Quick Question Buttons style
  document.querySelectorAll('.quick-q-btn').forEach(btn => {
    const count = btn.dataset.count;
    if (String(count) === String(selectedQuestionTarget)) {
      btn.className = 'quick-q-btn px-2.5 py-1 rounded-lg text-[11px] font-bold bg-rose-600 text-white shadow-sm cursor-pointer';
    } else {
      btn.className = 'quick-q-btn px-2.5 py-1 rounded-lg text-[11px] font-bold bg-surface-800 hover:bg-surface-750 text-slate-300 border border-surface-700 cursor-pointer';
    }
  });

  if (quickStartBtnLabel) {
    quickStartBtnLabel.textContent = `Start Test (${actualTestCount} Qs)`;
  }

  // 3. Update Modal Controls if open
  if (modalSelectionCountText) {
    modalSelectionCountText.textContent = `${selectedQuizIds.size} of ${allQuizzes.length} sets selected`;
  }
  if (modalTotalQPoolText) {
    modalTotalQPoolText.textContent = `${totalPool} Questions Available`;
  }
  if (modalTestSummaryBadge) {
    modalTestSummaryBadge.textContent = `Test: ${actualTestCount} Questions (${selectedQuizIds.size} Sets)`;
  }
  if (startTestBtnLabel) {
    startTestBtnLabel.textContent = `Start Custom Test (${actualTestCount} Questions)`;
  }

  // Highlight active preset button in modal
  document.querySelectorAll('.modal-q-preset-btn').forEach(btn => {
    const count = btn.dataset.count;
    if (String(count) === String(selectedQuestionTarget)) {
      btn.className = 'modal-q-preset-btn py-2 px-1 rounded-xl border text-xs font-bold transition-all text-center cursor-pointer border-rose-500 bg-rose-600 text-white ring-1 ring-rose-500';
    } else {
      btn.className = 'modal-q-preset-btn py-2 px-1 rounded-xl border border-surface-800 bg-surface-950 hover:bg-surface-800 text-slate-300 hover:text-white text-xs font-bold transition-all text-center cursor-pointer';
    }
  });

  // 4. Update Card borders and custom black checkbox in the active grid
  document.querySelectorAll('.quiz-card-select-cb').forEach(cb => {
    const isChecked = selectedQuizIds.has(cb.dataset.id);
    cb.checked = isChecked;
    const card = cb.closest('#lib-card-' + cb.dataset.id) || cb.closest('.p-4');
    if (card) {
      if (isChecked) {
        card.classList.add('border-rose-500', 'ring-2', 'ring-rose-500/30', 'bg-rose-950/15');
        card.classList.remove('border-surface-800');
      } else {
        card.classList.remove('border-rose-500', 'ring-2', 'ring-rose-500/30', 'bg-rose-950/15');
        card.classList.add('border-surface-800');
      }
      const customBox = card.querySelector('.custom-card-cb');
      if (customBox) {
        const icon = customBox.querySelector('i');
        if (isChecked) {
          customBox.className = 'custom-card-cb w-4 h-4 rounded-md bg-rose-600 border border-rose-500 text-white flex items-center justify-center transition-all shrink-0 shadow-inner';
          if (icon) icon.className = 'fa-solid fa-check text-[10px] opacity-100';
        } else {
          customBox.className = 'custom-card-cb w-4 h-4 rounded-md bg-surface-950 border border-surface-600 text-transparent group-hover:border-rose-400 flex items-center justify-center transition-all shrink-0 shadow-inner';
          if (icon) icon.className = 'fa-solid fa-check text-[10px] opacity-0';
        }
      }
    }
  });
}

function openCustomTestModal() {
  if (!customTestModal) return;
  customTestModal.classList.remove('hidden');
  customTestModal.classList.add('flex');
  if (modalQuizSearch) modalQuizSearch.value = '';
  renderModalQuizzesList();
  updateMultiSelectUI();
}

function closeCustomTestModal() {
  if (!customTestModal) return;
  customTestModal.classList.add('hidden');
  customTestModal.classList.remove('flex');
}

function renderModalQuizzesList(filterQuery = '') {
  if (!modalQuizzesList) return;
  const allQuizzes = getSavedQuizzes();
  const query = (filterQuery || '').toLowerCase().trim();

  const filtered = allQuizzes.filter(q => {
    if (!query) return true;
    const titleMatch = (q.title || '').toLowerCase().includes(query);
    const secMatch = (q.section || '').toLowerCase().includes(query);
    return titleMatch || secMatch;
  });

  modalQuizzesList.innerHTML = '';

  if (filtered.length === 0) {
    modalQuizzesList.innerHTML = `
      <div class="text-center py-8 text-slate-400 text-xs">
        <i class="fa-solid fa-folder-open text-base mb-1 block text-slate-500"></i>
        ${allQuizzes.length === 0 ? 'No quizzes saved in your library yet.' : 'No quizzes match your search.'}
      </div>
    `;
    return;
  }

  filtered.forEach(q => {
    const isSelected = selectedQuizIds.has(q.id);
    const count = q.total_questions || (q.questions ? q.questions.length : 0);
    const row = document.createElement('div');
    row.className = `p-2.5 rounded-xl border transition-all flex items-center justify-between gap-2.5 cursor-pointer select-none ${
      isSelected 
        ? 'bg-rose-950/25 border-rose-500/50 text-white' 
        : 'bg-surface-900 border-surface-800/80 hover:bg-surface-850 text-slate-300'
    }`;

    row.innerHTML = `
      <div class="flex items-center gap-2.5 min-w-0 flex-1">
        <input type="checkbox" class="modal-row-cb sr-only" ${isSelected ? 'checked' : ''}>
        <div class="w-4 h-4 rounded-md bg-surface-950 border ${isSelected ? 'bg-rose-600 border-rose-500 text-white' : 'border-surface-600 text-transparent'} flex items-center justify-center transition-all shrink-0 shadow-inner">
          <i class="fa-solid fa-check text-[10px] ${isSelected ? 'opacity-100' : 'opacity-0'}"></i>
        </div>
        <div class="min-w-0 flex-1">
          <h5 class="text-xs font-bold truncate leading-tight">${escapeHtml(q.title || 'Untitled Quiz')}</h5>
          <div class="flex items-center gap-1.5 mt-0.5 text-[10px] text-slate-400">
            <span class="bg-surface-800 border border-surface-700/60 px-1.5 py-0.2 rounded font-mono">${count} MCQs</span>
            ${q.section ? `<span class="text-cyan-400 font-medium">${escapeHtml(q.section)}</span>` : ''}
            ${q.score ? `<span class="text-emerald-400 font-bold"><i class="fa-solid fa-trophy text-[8px]"></i> ${q.score}</span>` : ''}
            <span class="text-slate-500">${q.savedAt || ''}</span>
          </div>
        </div>
      </div>
    `;

    row.addEventListener('click', () => {
      if (selectedQuizIds.has(q.id)) {
        selectedQuizIds.delete(q.id);
      } else {
        selectedQuizIds.add(q.id);
      }
      renderModalQuizzesList(modalQuizSearch ? modalQuizSearch.value : '');
      updateMultiSelectUI();
    });

    modalQuizzesList.appendChild(row);
  });
}

async function startCustomTest(selectedIds, targetCount, shuffle = true) {
  if (!selectedIds || selectedIds.length === 0) {
    showToast('Kripya kam se kam 1 quiz set select karein test banane ke liye!', 'warning');
    return;
  }

  showToast(`Assembling questions from ${selectedIds.length} quiz sets...`, 'info');

  const allQuizzes = getSavedQuizzes();
  const selectedQuizzes = allQuizzes.filter(q => selectedIds.includes(q.id));

  let pool = [];
  const setTitles = [];

  for (const stub of selectedQuizzes) {
    setTitles.push(stub.title || 'Untitled');
    const questions = await fetchFullQuizQuestions(stub);
    if (questions && questions.length > 0) {
      questions.forEach(q => {
        const cloned = JSON.parse(JSON.stringify(q));
        cloned.origin_quiz_id = stub.id;
        cloned.origin_quiz_title = stub.title || 'Quiz Set';
        cloned.video_id = q.video_id || stub.video_id || null;
        pool.push(cloned);
      });
    }
  }

  if (pool.length === 0) {
    showToast('Selected quiz sets me koi questions nahi mile. Kripya sync ya re-import karein.', 'error');
    return;
  }

  // Randomize / Shuffle questions
  if (shuffle) {
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
  }

  // Calculate slice count
  let count = pool.length;
  if (targetCount !== 'all') {
    const parsed = parseInt(targetCount, 10);
    if (!isNaN(parsed) && parsed > 0) {
      count = Math.min(parsed, pool.length);
    }
  }

  const selectedQuestions = pool.slice(0, count);

  // Re-index questions strictly 1..N
  selectedQuestions.forEach((q, idx) => {
    q.id = idx + 1;
    q.isHindi = false;
  });

  const testTitle = `Practice Test (${selectedQuestions.length} Qs from ${selectedQuizzes.length} Sets)`;
  const customTestId = `custom_test_${Date.now()}`;

  const customTestObj = {
    id: customTestId,
    storageId: customTestId,
    title: testTitle,
    section: 'Custom Test',
    questions: selectedQuestions,
    total_questions: selectedQuestions.length,
    created_at: Date.now(),
    updated_at: Date.now(),
    savedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    is_custom_test: true,
    source_sets: setTitles,
    video_id: selectedQuestions[0]?.video_id || null
  };

  // Add 'Custom Test' section to folders if missing
  const sections = getStoredSections();
  if (!sections.includes('Custom Test')) {
    sections.push('Custom Test');
    saveStoredSections(sections);
    populateSectionDropdown();
    renderLibrarySections();
  }

  // Save full quiz in IndexedDB so it's fully persistent
  await QuizStorageDB.putQuiz(customTestObj);

  // Add stub to saved list
  const savedList = getSavedQuizzes();
  savedList.unshift(customTestObj);
  saveSavedQuizzesLocally(savedList);
  updateSavedQuizBadge();
  renderLibrarySections();
  renderLibraryQuizzesGrid();

  // Load into Quiz Arena
  currentQuizData = customTestObj;
  currentQuizData.storageId = customTestId;
  activeQuizBadge.classList.remove('hidden');

  closeCustomTestModal();
  switchPage('quiz');
  startQuizSession({
    rangeStart: 1,
    rangeEnd: customTestObj.questions.length,
    keepAnswers: false,
    startAtIdx: 0,
    saveProgress: false
  });
  updatePushActiveQuizButtonState();

  showToast(`Test Ready! ${selectedQuestions.length} Questions (${selectedQuizzes.length} sets combined). Shuru kijiye!`, 'success');
}

// Multi-Set Quiz Combiner Event Listeners
if (openCustomTestModalBtn) {
  openCustomTestModalBtn.addEventListener('click', openCustomTestModal);
}
if (closeCustomTestModalBtn) {
  closeCustomTestModalBtn.addEventListener('click', closeCustomTestModal);
}
if (cancelCustomTestBtn) {
  cancelCustomTestBtn.addEventListener('click', closeCustomTestModal);
}
if (customTestModal) {
  customTestModal.addEventListener('click', (e) => {
    if (e.target === customTestModal) closeCustomTestModal();
  });
}
if (quickOpenBuilderBtn) {
  quickOpenBuilderBtn.addEventListener('click', openCustomTestModal);
}

if (selectAllQuizzesBtn) {
  selectAllQuizzesBtn.addEventListener('click', () => {
    const allQuizzes = getSavedQuizzes();
    allQuizzes.forEach(q => selectedQuizIds.add(q.id));
    updateMultiSelectUI();
    renderLibraryQuizzesGrid();
  });
}
if (clearSelectedQuizzesBtn) {
  clearSelectedQuizzesBtn.addEventListener('click', () => {
    selectedQuizIds.clear();
    updateMultiSelectUI();
    renderLibraryQuizzesGrid();
  });
}
if (modalSelectAllBtn) {
  modalSelectAllBtn.addEventListener('click', () => {
    const allQuizzes = getSavedQuizzes();
    allQuizzes.forEach(q => selectedQuizIds.add(q.id));
    renderModalQuizzesList(modalQuizSearch ? modalQuizSearch.value : '');
    updateMultiSelectUI();
  });
}
if (modalDeselectAllBtn) {
  modalDeselectAllBtn.addEventListener('click', () => {
    selectedQuizIds.clear();
    renderModalQuizzesList(modalQuizSearch ? modalQuizSearch.value : '');
    updateMultiSelectUI();
  });
}
if (modalQuizSearch) {
  modalQuizSearch.addEventListener('input', (e) => {
    renderModalQuizzesList(e.target.value);
  });
}

// Preset question count buttons in Toolbar
document.querySelectorAll('.quick-q-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedQuestionTarget = btn.dataset.count;
    updateMultiSelectUI();
  });
});

// Preset question count buttons in Modal
document.querySelectorAll('.modal-q-preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedQuestionTarget = btn.dataset.count;
    if (modalCustomQInput) modalCustomQInput.value = '';
    updateMultiSelectUI();
  });
});

// Custom question input in Modal
if (modalCustomQInput) {
  modalCustomQInput.addEventListener('input', (e) => {
    const val = parseInt(e.target.value, 10);
    if (!isNaN(val) && val > 0) {
      selectedQuestionTarget = val;
    } else {
      selectedQuestionTarget = 30;
    }
    updateMultiSelectUI();
  });
}

// Start Test from Toolbar
if (quickStartCombinedTestBtn) {
  quickStartCombinedTestBtn.addEventListener('click', () => {
    const shuffle = modalShuffleToggle ? modalShuffleToggle.checked : true;
    startCustomTest(Array.from(selectedQuizIds), selectedQuestionTarget, shuffle);
  });
}

// Start Test from Modal
if (startCustomTestBtn) {
  startCustomTestBtn.addEventListener('click', () => {
    const shuffle = modalShuffleToggle ? modalShuffleToggle.checked : true;
    startCustomTest(Array.from(selectedQuizIds), selectedQuestionTarget, shuffle);
  });
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && customTestModal && !customTestModal.classList.contains('hidden')) {
    closeCustomTestModal();
  }
});

// Toggle Library Actions Drawer (Minimize / Expand)
const toggleLibraryActionsBtn = document.getElementById('toggle-library-actions-btn');
const libraryActionsDrawer = document.getElementById('library-actions-drawer');
const libraryActionsChevron = document.getElementById('library-actions-chevron');

if (toggleLibraryActionsBtn && libraryActionsDrawer) {
  toggleLibraryActionsBtn.addEventListener('click', () => {
    const isHidden = libraryActionsDrawer.classList.contains('hidden');
    if (isHidden) {
      libraryActionsDrawer.classList.remove('hidden');
      if (libraryActionsChevron) libraryActionsChevron.classList.add('rotate-180');
    } else {
      libraryActionsDrawer.classList.add('hidden');
      if (libraryActionsChevron) libraryActionsChevron.classList.remove('rotate-180');
    }
  });
}
