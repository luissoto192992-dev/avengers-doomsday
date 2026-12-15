/* ==========================================================================
   EDICIÓN CINEMATOGRÁFICA IMAX — FULL 3D WEBGL + SHADERS GLSL + PBR (CERO LAG)
   - Gradación de color de cine + Cámara 3D con dolly, crane, órbita lenta y recoil
   - Destello anamórfico GLSL en GPU (1 solo quad, 0 lag) + Niebla volumétrica 3D
   - Cortes cinematográficos con fundido a negro y barras anamórficas (Escena 2)
   - 100% compatible con PATY.mp4, POSCREDITOS.mp4, TRAILER.MP4 y todos tus audios
   ========================================================================== */
const CONFIG = {
  remitente: "Luis",
  invitado: "Paty",
  fechaFuncionISO: "2026-12-19T13:00",
  cineLugar: "Sala VIP 03 · Asientos del medio (F-12, F-13)",
  whatsappNumero: "593963731759", // Tu número 0963731759 con código de Ecuador (+593)
  introVideoFuente: "PATY.mp4", // Video cinematográfico que suena al tocar "INICIAR"
  ticketVideoFuente: "POSCREDITOS.mp4", // Video cinematográfico que suena al cortar el boleto
  videoFuente: "TRAILER.MP4", // Nombre de tu video en la carpeta o link de YouTube/TikTok
  videoTitulo: "🎬 TRAILER AVENGER DOOMSDAY",
  tema: "rojo",       // "rojo" (Iron Man MK85 3D), "verde" (Doctor Doom Magia 3D), "azul" (Soldado del Invierno 3D)
  voz: "doom",        // "doom" (Doctor Doom), "stark" (Tony Stark), "cap" (Capitán América)
  musica: "musica1",  // "musica1" (MUSICA.mp3) o "musica2" (MUSICA FONDO 2.mp3)
  musicaVolumen: 0.14,
  vozVolumen: 1.0,
  mensajeHUD:
    "A ver, a ver... ¿qué es esa cara? Tranquila, ya llegué. Hice los cálculos, revisé cada escenario posible... y en todos terminas diciéndome que sí. Así que no lo pienses tanto. Palomitas grandes, asientos del medio, y yo invito. Bueno, tú pones la sonrisa, que es la parte difícil. ¿Quieres ir al cine conmigo?"
};

const TEMAS_INFO = {
  rojo: {
    etiqueta: "IRON MAN 4K",
    nucleo: "MK 85",
    organizacion: "INDUSTRIAS STARK · VISOR IMAX 3D MK 85",
    reactor: "REACTOR ARC 3D",
    coreSymbol: "ARC",
    holoCoreSymbol: "85",
    armasTitulo: "ARMAS STARK",
    armasLinea1: "REPULSOR · 100%",
    armasLinea2: "MICRO MISILES · LISTO",
    armasLinea3: "UNIBEAM · ACTIVO",
    objTitulo: "OBJETIVO",
    objLinea1: "TARJETA STARK",
    objLinea2: "MODO: CITA VIP",
    wirePrimary: "rgba(251, 191, 36, 0.34)",
    wireSecondary: "rgba(220, 38, 38, 0.38)",
    nodeColor: "rgba(254, 240, 138, 0.78)",
    particulaRGB: "253, 224, 71",
    particulaForma: "tech",
    burstHex: "#fbbf24",
    burstHex2: "#dc2626",
    burstHex3: "#fff7ed",
    toast: "Armadura Cinematográfica Iron Man MK 85 activada 🔴🟡"
  },
  verde: {
    etiqueta: "DOOM 4K",
    nucleo: "DOOM",
    organizacion: "LATVERIA · MAGIA ARCANA IMAX 3D",
    reactor: "NÚCLEO ARCANO",
    coreSymbol: "۞",
    holoCoreSymbol: "۞",
    armasTitulo: "HECHIZOS DOOM",
    armasLinea1: "RAYO ARCANO · 100%",
    armasLinea2: "PORTAL MÍSTICO · LISTO",
    armasLinea3: "SELLO DOOM · ACTIVO",
    objTitulo: "PROFECÍA",
    objLinea1: "MULTIVERSO 4K",
    objLinea2: "DESTINO: CITA VIP",
    wirePrimary: "rgba(52, 211, 153, 0.36)",
    wireSecondary: "rgba(234, 179, 8, 0.34)",
    nodeColor: "rgba(167, 243, 208, 0.82)",
    particulaRGB: "110, 231, 183",
    particulaForma: "magic",
    burstHex: "#34d399",
    burstHex2: "#059669",
    burstHex3: "#fde047",
    toast: "Visor Cinematográfico de Doctor Doom activado 💚✨"
  },
  azul: {
    etiqueta: "SOLDADO 4K",
    nucleo: "★ W.S.",
    organizacion: "PROTOCOLO SOLDADO DEL INVIERNO IMAX 3D",
    reactor: "BRAZO BIÓNICO",
    coreSymbol: "★",
    holoCoreSymbol: "★",
    armasTitulo: "ARSENAL W.S.",
    armasLinea1: "BRAZO BIÓNICO · 100%",
    armasLinea2: "ESCUDO VIBRANIUM",
    armasLinea3: "MODO SIGILO · ACTIVO",
    objTitulo: "MISIÓN",
    objLinea1: "ESTRELLA ROJA",
    objLinea2: "OBJETIVO: CITA VIP",
    wirePrimary: "rgba(56, 189, 248, 0.34)",
    wireSecondary: "rgba(220, 38, 38, 0.48)",
    nodeColor: "rgba(224, 242, 254, 0.78)",
    particulaRGB: "186, 230, 253",
    particulaForma: "winter",
    burstHex: "#38bdf8",
    burstHex2: "#dc2626",
    burstHex3: "#e2e8f0",
    toast: "Protocolo Cinematográfico Soldado del Invierno activado ❄️★"
  }
};

const VOCES_INFO = {
  doom: {
    corto: "DOOM",
    nombre: "DOCTOR DOOM",
    tag: "🎭 DOOM",
    transTimings: [180, 2200, 5150, 8600],
    mensaje:
      "Silencio... escucha bien. Doom ha recorrido miles de universos y ha doblado el destino a su voluntad. Y en cada realidad existe una sola verdad absoluta: tienes una cita conmigo. No es una sugerencia, es un decreto de Latveria. Palomitas grandes, los mejores asientos y el multiverso a tus pies. Acepta tu destino... ¿vienes al cine conmigo?",
    toast: "Voz seleccionada: Doctor Doom 🎭"
  },
  stark: {
    corto: "STARK",
    nombre: "TONY STARK",
    tag: "⚡ STARK",
    transTimings: [140, 1250, 2550, 4600],
    mensaje:
      "A ver, a ver... ¿qué es esa cara? Tranquila, ya llegué. Hice los cálculos, revisé cada escenario posible... y en todos terminas diciéndome que sí. Así que no lo pienses tanto. Palomitas grandes, asientos del medio, y yo invito. Bueno, tú pones la sonrisa, que es la parte difícil. ¿Quieres ir al cine conmigo?",
    toast: "Voz seleccionada: Tony Stark ⚡"
  },
  cap: {
    corto: "CAP",
    nombre: "CAPITÁN AMÉRICA",
    tag: "🛡️ CAP",
    transTimings: [160, 1500, 3100, 5400],
    mensaje:
      "Ey, ¿cómo estás? Escucha, he enfrentado ejércitos y salvado el mundo un par de veces, pero invitarte a salir sigue siendo mi misión favorita. No necesito un plan complicado: solo tú, yo, palomitas grandes y los mejores asientos de la sala. Podría esperar tu respuesta todo el día... pero prefiero escucharte decir que sí. ¿Aceptas esta misión conmigo?",
    toast: "Voz seleccionada: Capitán América 🛡️"
  }
};

const MUSICAS_INFO = {
  musica1: {
    corto: "M1",
    nombre: "Música 1 (Épica)",
    toast: "Música activa: Banda sonora 1 🎵"
  },
  musica2: {
    corto: "M2",
    nombre: "Música 2 (Alternativa)",
    toast: "Música activa: Pista alternativa 2 🎧"
  }
};

const state = {
  currentScene: 0,
  typingTimer: null,
  transitionTimers: [],
  countdownTimer: null,
  typedIndex: 0,
  typingDone: false,
  noClickCount: 0,
  stubTorn: false,
  audioEnabled: false
};

const NO_LABELS = [
  "¿SEGUR@? 🤨",
  "PIÉNSALO BIEN...",
  "ÚLTIMA OPORTUNIDAD 👀",
  "EL MULTIVERSO DICE SÍ 💚"
];

/* ==========================================================================
   REFERENCIAS AL DOM
   ========================================================================== */
const phoneStage = document.getElementById("phoneStage");
const cinemaBarTop = document.getElementById("cinemaBarTop");
const cinemaBarBottom = document.getElementById("cinemaBarBottom");
const cinemaCutOverlay = document.getElementById("cinemaCutOverlay");
const preIntroOverlay = document.getElementById("preIntroOverlay");
const btnPreIntroStart = document.getElementById("btnPreIntroStart");
const introVideoOverlay = document.getElementById("introVideoOverlay");
const introCinemaVideo = document.getElementById("introCinemaVideo");
const ticketVideoOverlay = document.getElementById("ticketVideoOverlay");
const ticketCinemaVideo = document.getElementById("ticketCinemaVideo");
const loadingOverlay = document.getElementById("loadingOverlay");
const loadingBarFill = document.getElementById("loadingBarFill");
const loadingPercent = document.getElementById("loadingPercent");
const loadingStatusText = document.getElementById("loadingStatusText");
const introOverlay = document.getElementById("introOverlay");
const setupOverlay = document.getElementById("setupOverlay");
const btnStartTransmission = document.getElementById("btnStartTransmission");
const btnConfirmSetup = document.getElementById("btnConfirmSetup");
const introSenderName = document.getElementById("introSenderName");
const introKicker = document.getElementById("introKicker");
const activeThemePill = document.getElementById("activeThemePill");
const activeThemeLabel = document.getElementById("activeThemeLabel");
const activeVoiceLabel = document.getElementById("activeVoiceLabel");
const activeMusicLabel = document.getElementById("activeMusicLabel");

const sceneHud = document.getElementById("scene-hud");
const scenes = [
  sceneHud,
  document.getElementById("scene-transition"),
  document.getElementById("scene-question"),
  document.getElementById("scene-ticket"),
  document.getElementById("scene-confirm")
];
const progressFills = [
  document.getElementById("prog0"),
  document.getElementById("prog1"),
  document.getElementById("prog2"),
  document.getElementById("prog3")
];

const bgMusic1 = document.getElementById("bgMusic1");
const bgMusic2 = document.getElementById("bgMusic2");
const allBgMusics = [bgMusic1, bgMusic2];

const voiceDoom1 = document.getElementById("voiceDoom1");
const voiceDoom2 = document.getElementById("voiceDoom2");
const voiceStark1 = document.getElementById("voiceStark1");
const voiceStark2 = document.getElementById("voiceStark2");
const voiceCap1 = document.getElementById("voiceCap1");
const voiceCap2 = document.getElementById("voiceCap2");
const voiceDoomPreview = document.getElementById("voiceDoomPreview");
const voiceStarkPreview = document.getElementById("voiceStarkPreview");
const voiceCapPreview = document.getElementById("voiceCapPreview");
const voiceDoomIntro = document.getElementById("voiceDoomIntro");
const allPreviewVoices = [voiceDoomPreview, voiceStarkPreview, voiceCapPreview].filter(Boolean);
const allVoiceAudios = [
  voiceDoom1, voiceDoom2,
  voiceStark1, voiceStark2,
  voiceCap1, voiceCap2,
  ...allPreviewVoices,
  voiceDoomIntro
].filter(Boolean);

const btnSound = document.getElementById("btnSound");
const iconSoundOff = document.getElementById("iconSoundOff");
const iconSoundOn = document.getElementById("iconSoundOn");
const voiceWave = document.getElementById("voiceWave");
const btnPlayVoiceHud = document.getElementById("btnPlayVoiceHud");
const hudAudioCtaLabel = document.getElementById("hudAudioCtaLabel");
const hudVoiceTag = document.getElementById("hudVoiceTag");
const transAudioIndicator = document.getElementById("transAudioIndicator");
const transVoiceCaption = document.getElementById("transVoiceCaption");

const hudReactorTitle = document.getElementById("hudReactorTitle");
const hudOutputVal = document.getElementById("hudOutputVal");
const hudTempVal = document.getElementById("hudTempVal");
const typedTextEl = document.getElementById("typedText");
const typingCursorEl = document.getElementById("typingCursor");
const hudSignatureEl = document.getElementById("hudSignature");
const hudSenderBadgeEl = document.getElementById("hudSenderBadge");
const btnHudContinue = document.getElementById("btnHudContinue");

const transLines = [
  document.getElementById("transLine1"),
  document.getElementById("transLine2"),
  document.getElementById("transLine3")
];
const btnTransContinue = document.getElementById("btnTransContinue");

const arcEmblemCore = document.getElementById("arcEmblemCore");
const questionEyebrow = document.getElementById("questionEyebrow");
const btnYes = document.getElementById("btnYes");
const btnNo = document.getElementById("btnNo");
const questionGuestSub = document.getElementById("questionGuestSub");
const questionDateFooter = document.getElementById("questionDateFooter");

const ticketStage = document.getElementById("ticketStage");
const ticketWrapper = document.getElementById("ticketWrapper");
const ticketHoloGlare = document.getElementById("ticketHoloGlare");
const ticketStub = document.getElementById("ticketStub");
const perforationLine = document.getElementById("perforationLine");
const stubDateText = document.getElementById("stubDateText");
const stubTimeChip = document.getElementById("stubTimeChip");
const stubCodeLabel = document.getElementById("stubCodeLabel");
const btnTearQuick = document.getElementById("btnTearQuick");

const trophyDateText = document.getElementById("trophyDateText");
const trophyGuestText = document.getElementById("trophyGuestText");
const confirmHeadline = document.getElementById("confirmHeadline");
const summaryDateFull = document.getElementById("summaryDateFull");
const btnReplyWhatsapp = document.getElementById("btnReplyWhatsapp");
const btnDownloadTicket = document.getElementById("btnDownloadTicket");
const btnAddCalendar = document.getElementById("btnAddCalendar");
const btnReplay = document.getElementById("btnReplay");
const legalDisclaimer = document.getElementById("legalDisclaimer");
const cdDays = document.getElementById("cdDays");
const cdHours = document.getElementById("cdHours");
const cdMins = document.getElementById("cdMins");
const cdSecs = document.getElementById("cdSecs");
const countdownCaption = document.getElementById("countdownCaption");

const whatsappModal = document.getElementById("whatsappModal");
const waModalTitle = document.getElementById("waModalTitle");
const btnCloseWaModal = document.getElementById("btnCloseWaModal");
const waMessageInput = document.getElementById("waMessageInput");
const btnSendWaMessage = document.getElementById("btnSendWaMessage");
const quickRepliesRow = document.getElementById("quickRepliesRow");

const customModal = document.getElementById("customModal");
const btnCustomize = document.getElementById("btnCustomize");
const btnCloseModal = document.getElementById("btnCloseModal");
const btnSaveCustom = document.getElementById("btnSaveCustom");
const allThemeCards = document.querySelectorAll("[data-theme-choice]");
const allVoiceCards = document.querySelectorAll("[data-voice-choice]");
const allMusicCards = document.querySelectorAll("[data-music-choice]");
const toastEl = document.getElementById("toastEl");

/* ==========================================================================
   CONTROL DE TRANSICIONES CINEMATOGRÁFICAS (CORTE ANAMÓRFICO + LETTERBOX)
   ========================================================================== */
let cutFlashTimer = null;

function triggerCinemaCut(mode = "flare") {
  if (!cinemaCutOverlay) return;
  cinemaCutOverlay.classList.remove("cut-flare", "cut-black");
  void cinemaCutOverlay.offsetWidth;
  cinemaCutOverlay.classList.add(mode === "black" ? "cut-black" : "cut-flare");
  clearTimeout(cutFlashTimer);
  cutFlashTimer = setTimeout(() => {
    cinemaCutOverlay.classList.remove("cut-flare", "cut-black");
  }, mode === "black" ? 900 : 620);
}

function setCinemaLetterbox(active) {
  if (cinemaBarTop) cinemaBarTop.classList.toggle("active", active);
  if (cinemaBarBottom) cinemaBarBottom.classList.toggle("active", active);
}

/* ==========================================================================
   LIMPIEZA AUTOMÁTICA DEL MODAL DE CONFIGURACIÓN
   ========================================================================== */
function cleanConfigModal() {
  if (!customModal) return;
  const modalCard = customModal.querySelector(".modal-card");
  if (!modalCard) return;

  modalCard.querySelectorAll(".volume-controls-box, .form-group").forEach((el) => el.remove());

  modalCard.querySelectorAll(".config-section-title").forEach((titleEl) => {
    const txt = titleEl.textContent.toUpperCase();
    if (txt.includes("DATOS DE LA INVITACIÓN") || txt.includes("CONTROL DE AUDIO")) {
      titleEl.remove();
    }
  });

  if (btnSaveCustom) {
    btnSaveCustom.textContent = "LISTO ✨";
  }
}

/* ==========================================================================
   INYECCIÓN AUTOMÁTICA DEL ESCENARIO 4K 3D + CASCO + SHUTTER + RADAR + CONSOLA
   ========================================================================== */
let chinWeaponsTitle, chinWeaponsL1, chinWeaponsL2, chinWeaponsL3;
let chinObjTitle, chinObjL1, chinObjL2, chinCoreSymbol, holoCore3D, helmetShutter3D;

function buildHelmet3DUI() {
  if (!document.getElementById("holo3DStage")) {
    const holoStage = document.createElement("div");
    holoStage.id = "holo3DStage";
    holoStage.className = "holo-3d-stage";
    holoStage.innerHTML = `
      <div class="holo-3d-ceiling"></div>
      <div class="holo-3d-floor"></div>
      <div class="visor-glass-glare"></div>
      <div class="holo-3d-rig" aria-hidden="true">
        <div class="gyro-ring r1"></div>
        <div class="gyro-ring r2"></div>
        <div class="gyro-ring r3"></div>
        <div class="gyro-core-3d" id="holoCore3D">85</div>
      </div>
    `;
    phoneStage.insertBefore(holoStage, phoneStage.firstChild);
  }

  if (!document.getElementById("helmetShutter3D")) {
    const shutter = document.createElement("div");
    shutter.id = "helmetShutter3D";
    shutter.className = "helmet-shutter-3d";
    shutter.innerHTML = `
      <div class="shutter-plate top"></div>
      <div class="shutter-plate bottom"></div>
      <div class="shutter-seam-flash"></div>
    `;
    phoneStage.appendChild(shutter);
  }

  if (!document.getElementById("helmetVisorLayer")) {
    const visorLayer = document.createElement("div");
    visorLayer.id = "helmetVisorLayer";
    visorLayer.className = "helmet-visor-layer";
    visorLayer.innerHTML = `
      <svg class="helmet-visor-svg" viewBox="0 0 440 880" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="armorMetalGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="var(--armor-highlight)" stop-opacity="0.72"/>
            <stop offset="45%" stop-color="var(--armor-main)"/>
            <stop offset="100%" stop-color="var(--armor-dark)"/>
          </linearGradient>
        </defs>
        <path d="M0,0 L125,0 L150,22 L290,22 L315,0 L440,0 L440,145 L426,162 L426,718 L440,735 L440,880 L315,880 L285,848 L155,848 L125,880 L0,880 L0,735 L14,718 L14,162 L0,145 Z"
              fill="none" stroke="url(#armorMetalGrad)" stroke-width="10"/>
        <path d="M12,12 L118,12 L144,34 L296,34 L322,12 L428,12 L428,142 L416,158 L416,722 L428,738 L428,868 L322,868 L292,836 L148,836 L118,868 L12,868 L12,738 L24,722 L24,158 L12,142 Z"
              fill="none" stroke="var(--accent-border)" stroke-width="1.2"/>
        <path class="visor-rail-pulse" d="M6,225 L6,355 M434,225 L434,355 M6,515 L6,640 M434,515 L434,640"
              stroke="var(--armor-glow)" stroke-width="3.6" stroke-linecap="round"/>
        <path class="visor-rail-pulse" d="M36,8 L96,8 M344,8 L404,8 M36,872 L96,872 M344,872 L404,872"
              stroke="var(--accent-bright)" stroke-width="2.2" stroke-linecap="round"/>
        <polygon points="220,5 212,18 228,18" fill="var(--armor-glow)"/>
        <circle cx="136" cy="28" r="2.2" fill="var(--accent-bright)"/>
        <circle cx="304" cy="28" r="2.2" fill="var(--accent-bright)"/>
      </svg>
    `;
    phoneStage.appendChild(visorLayer);
  }

  const hudBottom = sceneHud.querySelector(".hud-bottom");
  if (hudBottom && !document.getElementById("hudRadarDish")) {
    const radar = document.createElement("div");
    radar.id = "hudRadarDish";
    radar.className = "hud-radar-dish";
    radar.innerHTML = `<div class="hud-radar-cross"></div><div class="hud-radar-blip"></div><div class="hud-radar-blip b2"></div>`;
    hudBottom.insertBefore(radar, hudBottom.firstChild);
  }

  if (!document.getElementById("hudChinConsole")) {
    const consoleEl = document.createElement("div");
    consoleEl.id = "hudChinConsole";
    consoleEl.className = "hud-chin-console";
    consoleEl.innerHTML = `
      <div class="chin-wing">
        <strong id="chinWeaponsTitle">ARMAS STARK</strong>
        <div id="chinWeaponsL1">REPULSOR · 100%</div>
        <div id="chinWeaponsL2">MICRO MISILES · LISTO</div>
        <div id="chinWeaponsL3">UNIBEAM · ACTIVO</div>
      </div>
      <div class="chin-core-reactor" aria-hidden="true">
        <div class="chin-core-ring"></div>
        <div class="chin-core-ring inner"></div>
        <span class="chin-core-symbol" id="chinCoreSymbol">ARC</span>
      </div>
      <div class="chin-wing right">
        <strong id="chinObjTitle">OBJETIVO</strong>
        <div id="chinObjL1">TARJETA STARK</div>
        <div id="chinObjL2">MODO: CITA VIP</div>
      </div>
    `;
    sceneHud.appendChild(consoleEl);
  }

  holoCore3D = document.getElementById("holoCore3D");
  helmetShutter3D = document.getElementById("helmetShutter3D");
  chinWeaponsTitle = document.getElementById("chinWeaponsTitle");
  chinWeaponsL1 = document.getElementById("chinWeaponsL1");
  chinWeaponsL2 = document.getElementById("chinWeaponsL2");
  chinWeaponsL3 = document.getElementById("chinWeaponsL3");
  chinObjTitle = document.getElementById("chinObjTitle");
  chinObjL1 = document.getElementById("chinObjL1");
  chinObjL2 = document.getElementById("chinObjL2");
  chinCoreSymbol = document.getElementById("chinCoreSymbol");
}

function triggerHelmetShutter() {
  if (webgl3D) {
    webgl3D.triggerCameraPunch(1.45);
    webgl3D.triggerCameraShake(0.14);
  }
  if (!helmetShutter3D) return;
  helmetShutter3D.classList.remove("active");
  void helmetShutter3D.offsetWidth;
  helmetShutter3D.classList.add("active");
  setTimeout(() => helmetShutter3D.classList.remove("active"), 860);
}

/* ==========================================================================
   CÁMARA PARALLAX 3D CINEMATOGRÁFICA (MOVIMIENTO STEADICAM SUAVE EN GPU)
   ========================================================================== */
let targetRX = 0;
let targetRY = 0;
let currentRX = 0;
let currentRY = 0;
let lastPointerTime = 0;

phoneStage.addEventListener("pointermove", (e) => {
  const rect = phoneStage.getBoundingClientRect();
  const nx = (e.clientX - rect.left) / rect.width - 0.5;
  const ny = (e.clientY - rect.top) / rect.height - 0.5;
  targetRY = nx * 13;
  targetRX = -ny * 9.5;
  lastPointerTime = performance.now();
}, { passive: true });

phoneStage.addEventListener("pointerleave", () => {
  targetRX = 0;
  targetRY = 0;
});

window.addEventListener("deviceorientation", (e) => {
  if (e.gamma == null || e.beta == null) return;
  const gx = Math.max(-25, Math.min(25, e.gamma));
  const gy = Math.max(-25, Math.min(25, e.beta - 45));
  targetRY = (gx / 25) * 10;
  targetRX = (-gy / 25) * 8;
  lastPointerTime = performance.now();
}, { passive: true });

function updateParallax3D(now) {
  if (now - lastPointerTime > 2600) {
    // Respiración de cámara Steadicam lenta y cinematográfica
    targetRY = Math.sin(now * 0.00055) * 4.2;
    targetRX = Math.cos(now * 0.00042) * 2.8;
  }
  currentRX += (targetRX - currentRX) * 0.065;
  currentRY += (targetRY - currentRY) * 0.065;
  phoneStage.style.setProperty("--rx", `${currentRX.toFixed(2)}deg`);
  phoneStage.style.setProperty("--ry", `${currentRY.toFixed(2)}deg`);
  phoneStage.style.setProperty("--tx", `${(currentRY * 0.78).toFixed(1)}px`);
  phoneStage.style.setProperty("--ty", `${(-currentRX * 0.78).toFixed(1)}px`);
}

/* ==========================================================================
   TELEMETRÍA EN VIVO LIGERA
   ========================================================================== */
setInterval(() => {
  if (document.hidden || state.currentScene !== 0) return;
  if (hudOutputVal) {
    const v = 98 + Math.floor(Math.random() * 3);
    hudOutputVal.textContent = `${v}%`;
  }
  if (hudTempVal) {
    const t = (36.4 + Math.random() * 0.5).toFixed(1);
    hudTempVal.textContent = `${t}°C`;
  }
}, 2400);

/* ==========================================================================
   SISTEMA DE TEMAS 4K 3D (ROJO, VERDE, AZUL), 3 VOCES Y 2 MÚSICAS
   ========================================================================== */
function getActiveBgMusic() {
  return CONFIG.musica === "musica2" ? bgMusic2 : bgMusic1;
}

function stopAllBgMusics() {
  allBgMusics.forEach((m) => m.pause());
}

function getActiveHudVoice() {
  if (CONFIG.voz === "stark") return voiceStark1;
  if (CONFIG.voz === "cap") return voiceCap1;
  return voiceDoom1;
}

function getActiveTransVoice() {
  if (CONFIG.voz === "stark") return voiceStark2;
  if (CONFIG.voz === "cap") return voiceCap2;
  return voiceDoom2;
}

function getActivePreviewVoice() {
  if (CONFIG.voz === "stark") return voiceStarkPreview;
  if (CONFIG.voz === "cap") return voiceCapPreview;
  return voiceDoomPreview;
}

function getActiveHudMessage() {
  return (VOCES_INFO[CONFIG.voz] && VOCES_INFO[CONFIG.voz].mensaje) || CONFIG.mensajeHUD;
}

let voicePreviewTimer = null;
let voicePreviewRequestId = 0;

function stopAllVoices() {
  voicePreviewRequestId += 1;
  if (voicePreviewTimer) {
    clearTimeout(voicePreviewTimer);
    voicePreviewTimer = null;
  }
  allVoiceAudios.forEach((a) => {
    a.pause();
    try { a.currentTime = 0; } catch (_) {}
  });
}

function playVoicePreview() {
  stopAllVoices();
  const reqId = voicePreviewRequestId;
  const dedicatedPreview = getActivePreviewVoice();
  const fallbackMain = getActiveHudVoice();

  const playFallbackSnippet = () => {
    if (reqId !== voicePreviewRequestId || !fallbackMain) return;
    fallbackMain.currentTime = 0;
    fallbackMain.volume = CONFIG.vozVolumen;
    fallbackMain.play().then(() => {
      if (reqId !== voicePreviewRequestId) {
        fallbackMain.pause();
        fallbackMain.currentTime = 0;
        return;
      }
      voicePreviewTimer = setTimeout(() => {
        if (reqId !== voicePreviewRequestId) return;
        fallbackMain.pause();
        fallbackMain.currentTime = 0;
        voicePreviewTimer = null;
        updateAudioUI();
      }, 4500);
    }).catch(() => {
      showToast("Agrega el audio de esta voz en tu carpeta");
    });
  };

  if (dedicatedPreview && dedicatedPreview.getAttribute("src")) {
    dedicatedPreview.currentTime = 0;
    dedicatedPreview.volume = CONFIG.vozVolumen;
    dedicatedPreview.play().then(() => {
      if (reqId !== voicePreviewRequestId) {
        dedicatedPreview.pause();
        dedicatedPreview.currentTime = 0;
      }
    }).catch(() => {
      playFallbackSnippet();
    });
  } else {
    playFallbackSnippet();
  }
}

function applyTheme(themeKey, showNotice = false) {
  const key = TEMAS_INFO[themeKey] ? themeKey : "rojo";
  CONFIG.tema = key;
  const info = TEMAS_INFO[key];

  phoneStage.setAttribute("data-theme", key);
  phoneStage.classList.remove("theme-rojo", "theme-verde", "theme-azul");
  phoneStage.classList.add(`theme-${key}`);

  activeThemeLabel.textContent = info.etiqueta;
  arcEmblemCore.textContent = info.nucleo;
  questionEyebrow.textContent = info.organizacion;
  hudReactorTitle.textContent = info.reactor;
  if (holoCore3D) holoCore3D.textContent = info.holoCoreSymbol;

  if (chinWeaponsTitle) {
    chinWeaponsTitle.textContent = info.armasTitulo;
    chinWeaponsL1.textContent = info.armasLinea1;
    chinWeaponsL2.textContent = info.armasLinea2;
    chinWeaponsL3.textContent = info.armasLinea3;
    chinObjTitle.textContent = info.objTitulo;
    chinObjL1.textContent = info.objLinea1;
    chinObjL2.textContent = info.objLinea2;
    chinCoreSymbol.textContent = info.coreSymbol;
  }

  allThemeCards.forEach((card) => {
    card.classList.toggle("active", card.dataset.themeChoice === key);
  });

  if (webgl3D) webgl3D.setTheme(key);

  try { localStorage.setItem("doomsday_theme", key); } catch (_) {}

  if (showNotice) {
    playSfx("armor");
    spawnShockwave(key);
    spawnBurst(key, 30);
    showToast(info.toast);
  }
}

function applyVoiceChoice(voiceKey, showNotice = false) {
  const key = VOCES_INFO[voiceKey] ? voiceKey : "doom";
  const wasPlayingHud = !getActiveHudVoice().paused;
  stopAllVoices();

  CONFIG.voz = key;
  const info = VOCES_INFO[key];

  activeVoiceLabel.textContent = info.corto;
  hudVoiceTag.textContent = info.tag;
  transVoiceCaption.textContent = `VOZ ACTIVA · ${info.nombre}`;

  allVoiceCards.forEach((card) => {
    card.classList.toggle("active", card.dataset.voiceChoice === key);
  });

  try { localStorage.setItem("doomsday_voice", key); } catch (_) {}

  if (state.currentScene === 0 && !setupOverlay.classList.contains("open") && introOverlay.classList.contains("hidden")) {
    startHudTyping();
  }

  const inSelector =
    setupOverlay.classList.contains("open") ||
    (customModal && customModal.classList.contains("open"));

  if (showNotice && inSelector) {
    playVoicePreview();
  } else if (wasPlayingHud && state.audioEnabled && state.currentScene === 0 && !setupOverlay.classList.contains("open")) {
    const v = getActiveHudVoice();
    v.currentTime = 0;
    v.play().catch(() => showToast("Agrega el audio de esta voz en tu carpeta"));
  }

  updateAudioUI();
  if (showNotice) {
    playSfx("tap");
    showToast(info.toast);
  }
}

function applyMusicChoice(musicKey, showNotice = false) {
  const key = MUSICAS_INFO[musicKey] ? musicKey : "musica1";
  const wasPlaying = state.audioEnabled && allBgMusics.some((m) => !m.paused);
  stopAllBgMusics();

  CONFIG.musica = key;
  const info = MUSICAS_INFO[key];
  activeMusicLabel.textContent = info.corto;

  allMusicCards.forEach((card) => {
    card.classList.toggle("active", card.dataset.musicChoice === key);
  });

  try { localStorage.setItem("doomsday_music", key); } catch (_) {}

  if (wasPlaying || (state.audioEnabled && setupOverlay.classList.contains("open"))) {
    const m = getActiveBgMusic();
    m.currentTime = 0;
    m.volume = CONFIG.musicaVolumen;
    m.play().catch(() => {
      if (key === "musica2") showToast("Revisa el archivo de Música 2 en tu carpeta");
    });
  }

  updateAudioUI();
  if (showNotice) {
    playSfx("tap");
    showToast(info.toast);
  }
}

allThemeCards.forEach((card) => {
  card.addEventListener("click", () => applyTheme(card.dataset.themeChoice, true));
});

allVoiceCards.forEach((card) => {
  card.addEventListener("click", () => applyVoiceChoice(card.dataset.voiceChoice, true));
});

allMusicCards.forEach((card) => {
  card.addEventListener("click", () => applyMusicChoice(card.dataset.musicChoice, true));
});

activeThemePill.addEventListener("click", (e) => {
  e.stopPropagation();
  openConfigModal();
});

/* ==========================================================================
   EFECTOS DE SONIDO CINEMATOGRÁFICOS (WEB AUDIO API)
   ========================================================================== */
let audioCtx = null;

function ensureAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playSfx(type) {
  try {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === "tap") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.06);
      gain.gain.setValueAtTime(0.075, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === "armor") {
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc2.type = "triangle";
      osc.frequency.setValueAtTime(115, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.3);
      osc2.frequency.setValueAtTime(220, now);
      osc2.frequency.exponentialRampToValueAtTime(840, now + 0.22);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc2.start(now);
      osc.stop(now + 0.32);
      osc2.stop(now + 0.32);
    } else if (type === "yes") {
      [440, 554.37, 659.25, 880].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + i * 0.065);
        gain.gain.setValueAtTime(0.085, now + i * 0.065);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.065 + 0.28);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now + i * 0.065);
        osc.stop(now + i * 0.065 + 0.3);
      });
    } else if (type === "no") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(230, now);
      osc.frequency.exponentialRampToValueAtTime(130, now + 0.14);
      gain.gain.setValueAtTime(0.065, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.16);
    } else if (type === "tear") {
      const bufferSize = ctx.sampleRate * 0.26;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1850, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      noise.connect(filter).connect(gain).connect(ctx.destination);
      noise.start(now);
    } else if (type === "braam") {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc1.type = "sawtooth";
      osc2.type = "triangle";
      osc1.frequency.setValueAtTime(68, now);
      osc1.frequency.exponentialRampToValueAtTime(36, now + 1.05);
      osc2.frequency.setValueAtTime(102, now);
      osc2.frequency.exponentialRampToValueAtTime(51, now + 1.05);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(480, now);
      filter.frequency.exponentialRampToValueAtTime(110, now + 1.05);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.12);
      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain).connect(ctx.destination);
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 1.15);
      osc2.stop(now + 1.15);
    } else if (type === "whoosh") {
      // Barrido cinematográfico de transición entre escenas
      const bufferSize = ctx.sampleRate * 0.38;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        const env = Math.sin((i / bufferSize) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 1.8;
      filter.frequency.setValueAtTime(180, now);
      filter.frequency.exponentialRampToValueAtTime(1400, now + 0.16);
      filter.frequency.exponentialRampToValueAtTime(220, now + 0.36);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      noise.connect(filter).connect(gain).connect(ctx.destination);
      noise.start(now);
    }
  } catch (_) {}
}

/* ==========================================================================
   CONTROL DE AUDIO Y VOLÚMENES
   ========================================================================== */
function applyVolumes() {
  allBgMusics.forEach((m) => { m.volume = CONFIG.musicaVolumen; });
  allVoiceAudios.forEach((a) => { a.volume = CONFIG.vozVolumen; });
}

function updateAudioUI() {
  const activeBg = getActiveBgMusic();
  const hudV = getActiveHudVoice();
  const transV = getActiveTransVoice();
  const voicePlaying = !hudV.paused && !hudV.ended;
  const transPlaying = !transV.paused && !transV.ended;
  const anyVoicePlaying = allVoiceAudios.some((a) => !a.paused && !a.ended);
  const anyPlaying = state.audioEnabled && (!activeBg.paused || anyVoicePlaying);

  const targetBgVol = anyVoicePlaying ? Math.min(CONFIG.musicaVolumen, 0.05) : CONFIG.musicaVolumen;
  allBgMusics.forEach((m) => { m.volume = targetBgVol; });

  iconSoundOn.style.display = anyPlaying ? "block" : "none";
  iconSoundOff.style.display = anyPlaying ? "none" : "block";
  btnSound.classList.toggle("playing", anyPlaying);
  voiceWave.classList.toggle("active", voicePlaying);
  btnPlayVoiceHud.classList.toggle("playing-now", voicePlaying);
  hudAudioCtaLabel.textContent = voicePlaying
    ? "REPRODUCIENDO TRANSMISIÓN..."
    : "ESCUCHAR VOZ Y MÚSICA";

  if (transAudioIndicator) {
    transAudioIndicator.style.opacity = transPlaying ? "1" : "0.45";
  }
}

function toggleAllAudio() {
  if (state.audioEnabled) {
    state.audioEnabled = false;
    stopAllVoices();
    stopAllBgMusics();
    updateAudioUI();
    return;
  }

  state.audioEnabled = true;
  getActiveBgMusic().play().catch(() => {});
  if (state.currentScene === 0) {
    const v = getActiveHudVoice();
    v.currentTime = v.ended ? 0 : v.currentTime;
    v.play().catch(() => showToast("Revisa tus archivos de audio en la carpeta"));
  } else if (state.currentScene === 1) {
    const t = getActiveTransVoice();
    t.currentTime = t.ended ? 0 : t.currentTime;
    t.play().catch(() => {});
  }
  updateAudioUI();
}

[...allVoiceAudios, ...allBgMusics].forEach((aud) => {
  aud.addEventListener("play", updateAudioUI);
  aud.addEventListener("pause", updateAudioUI);
  aud.addEventListener("ended", updateAudioUI);
});

btnSound.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleAllAudio();
});

btnPlayVoiceHud.addEventListener("click", (e) => {
  e.stopPropagation();
  const v = getActiveHudVoice();
  if (!v.paused) {
    v.pause();
    updateAudioUI();
  } else {
    state.audioEnabled = true;
    getActiveBgMusic().play().catch(() => {});
    stopAllVoices();
    v.currentTime = v.ended ? 0 : v.currentTime;
    v.play().catch(() => showToast("Revisa tus archivos de audio en la carpeta"));
    updateAudioUI();
  }
});

/* ==========================================================================
   UTILIDADES DE FECHA, TOAST Y SINCRONIZACIÓN AL DOM
   ========================================================================== */
let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

function getTargetDate() {
  const parsed = new Date(CONFIG.fechaFuncionISO);
  return Number.isNaN(parsed.getTime()) ? new Date("2026-12-19T13:00") : parsed;
}

function formatShortDate(d) {
  return `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function formatTime24(d) {
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function formatSpanishFooterDate(d) {
  const days = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
  const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const diffDays = Math.max(0, Math.ceil((d.getTime() - Date.now()) / (1000 * 60 * 60 * 24)));
  const label = diffDays === 0 ? "¡es hoy!" : diffDays === 1 ? "falta 1 día" : `faltan ${diffDays} días`;
  return `Función: ${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]} · ${formatTime24(d)} (${label})`;
}

function formatSummaryDate(d) {
  const days = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]} · ${formatTime24(d)}`;
}

function applyConfigToDOM() {
  const targetDate = getTargetDate();
  const senderUpper = CONFIG.remitente.toUpperCase();
  const guestUpper = CONFIG.invitado.toUpperCase();
  const shortD = formatShortDate(targetDate);
  const timeStr = formatTime24(targetDate);

  introSenderName.textContent = CONFIG.remitente;
  introKicker.textContent = `LLAMADA ENTRANTE · ${senderUpper}`;
  hudSenderBadgeEl.textContent = `LLAMADA ENTRANTE DE ${senderUpper}`;
  hudSignatureEl.textContent = `— ${senderUpper}`;

  questionGuestSub.textContent = `Te nesesitamos ${CONFIG.invitado} la Vengadora mas fuerte💪`;
  questionDateFooter.textContent = formatSpanishFooterDate(targetDate);

  stubDateText.textContent = shortD;
  stubTimeChip.textContent = `${timeStr} · VIP`;
  stubCodeLabel.textContent = `DOOMSDAY · VIP-85 · ${guestUpper}`;

  trophyDateText.textContent = shortD;
  trophyGuestText.textContent = guestUpper;
  confirmHeadline.textContent = `${CONFIG.remitente} ya sabe que dijiste que sí 💚`;
  summaryDateFull.textContent = formatSummaryDate(targetDate);
  waModalTitle.textContent = `ESCRIBIRLE A ${senderUpper} 💚`;
  btnReplyWhatsapp.textContent = `💬 RESPONDERLE A ${senderUpper}`;
  if (btnAddCalendar) {
    btnAddCalendar.textContent = "🎬 VER TRAILER";
  }
  legalDisclaimer.textContent = `Invitación de regalo hecha por ${CONFIG.remitente}. No es una entrada oficial: las entradas se compran en el cine.`;
}

/* ==========================================================================
   NAVEGACIÓN CINEMATOGRÁFICA ENTRE ESCENAS
   ========================================================================== */
function setProgress(sceneIdx, partialFirst = 100) {
  const mapIdx = Math.min(sceneIdx, 3);
  progressFills.forEach((fill, idx) => {
    if (idx < mapIdx) fill.style.width = "100%";
    else if (idx === mapIdx) fill.style.width = `${idx === 0 ? partialFirst : 100}%`;
    else fill.style.width = "0%";
  });
}

function goToScene(index, cutMode = "flare") {
  state.transitionTimers.forEach((t) => clearTimeout(t));
  state.transitionTimers = [];
  const prevScene = state.currentScene;
  state.currentScene = index;

  if (prevScene !== index && cutMode) {
    triggerCinemaCut(cutMode);
    if (cutMode === "flare") playSfx("whoosh");
  }

  // Barras anamórficas de cine activas en la escena de títulos dramáticos (Escena 2)
  setCinemaLetterbox(index === 1);

  if (index !== 0 && index !== 1) stopAllVoices();
  if (index === 1) {
    voiceDoom1.pause();
    voiceStark1.pause();
    voiceCap1.pause();
  }
  if (index === 0) {
    voiceDoom2.pause();
    voiceStark2.pause();
    voiceCap2.pause();
  }

  scenes.forEach((sec, i) => sec.classList.toggle("active", i === index));
  if (webgl3D) webgl3D.setScene(index);

  if (index === 0) {
    startHudTyping();
  } else if (index === 1) {
    setProgress(1);
    runTransitionScene();
  } else if (index === 2) {
    setProgress(2);
  } else if (index === 3) {
    setProgress(3);
    ticketWrapper.classList.remove("printed");
    ticketStub.classList.remove("torn", "dragging");
    ticketStub.style.transform = "";
    state.stubTorn = false;
    state.transitionTimers.push(setTimeout(() => ticketWrapper.classList.add("printed"), 220));
  } else if (index === 4) {
    setProgress(3);
    startCountdown();
  }
}

/* ==========================================================================
   ESCENA 1: EFECTO MÁQUINA DE ESCRIBIR
   ========================================================================== */
function startHudTyping() {
  clearInterval(state.typingTimer);
  state.typedIndex = 0;
  state.typingDone = false;
  typedTextEl.textContent = "";
  typingCursorEl.style.display = "inline-block";
  hudSignatureEl.classList.remove("visible");
  setProgress(0, 12);

  const fullText = getActiveHudMessage();
  state.typingTimer = setInterval(() => {
    state.typedIndex += 1;
    typedTextEl.textContent = fullText.slice(0, state.typedIndex);
    const pct = Math.min(100, Math.round((state.typedIndex / Math.max(1, fullText.length)) * 100));
    setProgress(0, pct);

    if (state.typedIndex >= fullText.length) {
      finishHudTyping();
    }
  }, 45);
}

function finishHudTyping() {
  clearInterval(state.typingTimer);
  state.typingDone = true;
  typedTextEl.textContent = getActiveHudMessage();
  typingCursorEl.style.display = "none";
  hudSignatureEl.classList.add("visible");
  setProgress(0, 100);
}

sceneHud.addEventListener("click", (e) => {
  if (e.target.closest("button")) return;
  playSfx("tap");
  if (!state.typingDone) finishHudTyping();
  else goToScene(1);
});

btnHudContinue.addEventListener("click", (e) => {
  e.stopPropagation();
  playSfx("tap");
  if (!state.typingDone) finishHudTyping();
  else goToScene(1);
});

/* ==========================================================================
   ESCENA 2: TRANSICIÓN CINEMÁTICA TIPO TRÁILER MARVEL CON VOZ SINCRONIZADA
   ========================================================================== */
function runTransitionScene() {
  transLines.forEach((l) => l.classList.remove("show"));
  const info = VOCES_INFO[CONFIG.voz] || VOCES_INFO.doom;
  const [t1, t2, t3, tEnd] = info.transTimings;

  if (state.audioEnabled) {
    const transV = getActiveTransVoice();
    transV.currentTime = 0;
    transV.play().catch(() => {});
  }

  state.transitionTimers.push(setTimeout(() => {
    transLines[0].classList.add("show");
    if (webgl3D) webgl3D.triggerCameraPunch(0.55);
  }, t1));
  state.transitionTimers.push(setTimeout(() => {
    transLines[1].classList.add("show");
    if (webgl3D) webgl3D.triggerCameraPunch(0.65);
  }, t2));
  state.transitionTimers.push(setTimeout(() => {
    transLines[2].classList.add("show");
    spawnShockwave(CONFIG.tema);
    if (webgl3D) {
      webgl3D.triggerCameraPunch(1.1);
      webgl3D.triggerCameraShake(0.11);
    }
  }, t3));
  state.transitionTimers.push(setTimeout(() => {
    if (state.currentScene === 1) goToScene(2);
  }, tEnd));
}

document.getElementById("scene-transition").addEventListener("click", () => {
  playSfx("tap");
  goToScene(2);
});

btnTransContinue.addEventListener("click", (e) => {
  e.stopPropagation();
  playSfx("tap");
  goToScene(2);
});

/* ==========================================================================
   ESCENA 3: BOTÓN NEGATIVO DINÁMICO + SÍ CRECIENTE
   ========================================================================== */
function resetQuestionButtons() {
  state.noClickCount = 0;
  btnYes.style.transform = "scale(1)";
  btnNo.classList.remove("vanished");
  btnNo.style.transform = "scale(1)";
  btnNo.style.opacity = "1";
  btnNo.textContent = NO_LABELS[0];
}

btnNo.addEventListener("click", () => {
  playSfx("no");
  state.noClickCount += 1;

  const yesScale = Math.min(1.24, 1 + state.noClickCount * 0.08);
  btnYes.style.transform = `scale(${yesScale})`;

  if (state.noClickCount < NO_LABELS.length) {
    btnNo.textContent = NO_LABELS[state.noClickCount];
    const noScale = Math.max(0.68, 1 - state.noClickCount * 0.12);
    btnNo.style.transform = `scale(${noScale})`;
    btnNo.style.opacity = String(Math.max(0.55, 1 - state.noClickCount * 0.14));
  } else {
    btnNo.classList.add("vanished");
    btnYes.style.transform = "scale(1.16)";
    showToast("El destino ya decidió 🍿💚");
  }
});

btnYes.addEventListener("click", () => {
  playSfx("yes");
  spawnShockwave(CONFIG.tema);
  spawnBurst(CONFIG.tema, 34);
  if (webgl3D) webgl3D.triggerCameraPunch(1.0);
  goToScene(3);
});

/* ==========================================================================
   ESCENA 4: INCLINACIÓN HOLOGRÁFICA 3D + CORTE DEL TALÓN
   ========================================================================== */
ticketStage.addEventListener("pointermove", (e) => {
  if (isDraggingStub || state.stubTorn) return;
  const rect = ticketStage.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width;
  const py = (e.clientY - rect.top) / rect.height;
  const rotY = (px - 0.5) * 16;
  const rotX = (0.5 - py) * 13;
  ticketWrapper.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  ticketHoloGlare.style.setProperty("--mx", `${Math.round(px * 100)}%`);
  ticketHoloGlare.style.setProperty("--my", `${Math.round(py * 100)}%`);
});

ticketStage.addEventListener("pointerleave", () => {
  if (!state.stubTorn) {
    ticketWrapper.style.transform = "rotateX(0deg) rotateY(0deg)";
  }
});

let dragStartY = 0;
let isDraggingStub = false;
let currentDragY = 0;

function completeTear() {
  if (state.stubTorn) return;
  state.stubTorn = true;
  playSfx("tear");
  ticketWrapper.style.transform = "rotateX(0deg) rotateY(0deg)";
  ticketStub.classList.remove("dragging");
  ticketStub.classList.add("torn");
  spawnShockwave(CONFIG.tema);
  spawnBurst(CONFIG.tema, 40);
  if (webgl3D) {
    webgl3D.triggerCameraPunch(1.2);
    webgl3D.triggerCameraShake(0.12);
  }
  state.transitionTimers.push(setTimeout(() => {
    triggerCinemaCut("black");
    setTimeout(() => playTicketCinematic(), 260);
  }, 560));
}

ticketStub.addEventListener("pointerdown", (e) => {
  if (state.stubTorn) return;
  isDraggingStub = true;
  dragStartY = e.clientY;
  currentDragY = 0;
  ticketStub.classList.add("dragging");
  ticketStub.setPointerCapture(e.pointerId);
});

ticketStub.addEventListener("pointermove", (e) => {
  if (!isDraggingStub || state.stubTorn) return;
  const dy = Math.max(0, Math.min(140, e.clientY - dragStartY));
  currentDragY = dy;
  const rot = (dy / 140) * 11;
  ticketStub.style.transform = `translate3d(0, ${dy}px, 0) rotate(${rot}deg)`;
  perforationLine.style.borderColor = dy > 40 ? "#ffffff" : "";

  if (dy >= 76) {
    isDraggingStub = false;
    completeTear();
  }
});

function releaseStub() {
  if (!isDraggingStub || state.stubTorn) return;
  isDraggingStub = false;
  ticketStub.classList.remove("dragging");
  if (currentDragY >= 64) completeTear();
  else ticketStub.style.transform = "";
}

ticketStub.addEventListener("pointerup", releaseStub);
ticketStub.addEventListener("pointercancel", releaseStub);
btnTearQuick.addEventListener("click", () => completeTear());

/* ==========================================================================
   ESCENA 5: CUENTA REGRESIVA EN VIVO + ACCIONES (BOLETO, WHATSAPP, VIDEO)
   ========================================================================== */
function updateCountdown() {
  const target = getTargetDate().getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    cdDays.textContent = "00";
    cdHours.textContent = "00";
    cdMins.textContent = "00";
    cdSecs.textContent = "00";
    countdownCaption.textContent = "¡Hoy es la función! 🍿";
    return;
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  cdDays.textContent = String(days).padStart(2, "0");
  cdHours.textContent = String(hours).padStart(2, "0");
  cdMins.textContent = String(mins).padStart(2, "0");
  cdSecs.textContent = String(secs).padStart(2, "0");
  countdownCaption.textContent = "para la función";
}

function startCountdown() {
  clearInterval(state.countdownTimer);
  updateCountdown();
  state.countdownTimer = setInterval(updateCountdown, 1000);
}

btnDownloadTicket.addEventListener("click", () => {
  playSfx("tap");
  const link = document.createElement("a");
  link.href = "IMAGEN.png";
  link.download = `boleto_vengadores_doomsday_4k_${CONFIG.invitado.toLowerCase()}.png`;
  link.click();
  showToast("Boleto 4K descargado listo para imprimir 🎟️");
});

btnReplyWhatsapp.addEventListener("click", () => {
  playSfx("tap");
  waMessageInput.value = `¡Sí quiero ir a ver Avengers: Doomsday contigo, ${CONFIG.remitente}! 🍿💚 Ya corté mi boleto 🎟️`;
  whatsappModal.classList.add("open");
  setTimeout(() => waMessageInput.focus(), 120);
});

quickRepliesRow.addEventListener("click", (e) => {
  const chip = e.target.closest(".quick-chip");
  if (!chip) return;
  playSfx("tap");
  waMessageInput.value = chip.dataset.msg.replace(/Luis/g, CONFIG.remitente);
  waMessageInput.focus();
});

btnCloseWaModal.addEventListener("click", () => whatsappModal.classList.remove("open"));
whatsappModal.addEventListener("click", (e) => {
  if (e.target === whatsappModal) whatsappModal.classList.remove("open");
});

btnSendWaMessage.addEventListener("click", () => {
  playSfx("yes");
  const customText = waMessageInput.value.trim();
  if (!customText) {
    showToast("Escribe un mensaje antes de enviar 💬");
    return;
  }
  const phone = CONFIG.whatsappNumero.replace(/\D/g, "") || "593963731759";
  const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(customText)}`;
  whatsappModal.classList.remove("open");
  window.open(waUrl, "_blank", "noopener,noreferrer");
  showToast(`Enviando mensaje a ${CONFIG.remitente} 💚`);
});

// Reproductor de Video integrado (soporta archivo local .mp4 o enlace web)
let videoModalEl = null;
let videoPlayerEl = null;
let videoErrorEl = null;

function ensureVideoModal() {
  if (videoModalEl) return;
  videoModalEl = document.createElement("div");
  videoModalEl.id = "videoModal";
  videoModalEl.className = "modal-backdrop";
  videoModalEl.style.zIndex = "160";
  videoModalEl.innerHTML = `
    <div class="modal-card" style="max-width: 420px; width: 94%; padding: 16px;">
      <div class="modal-header">
        <h2 id="videoModalTitle" style="margin:0; font-size:12.5px; letter-spacing:1px;">${CONFIG.videoTitulo}</h2>
        <button id="btnCloseVideoModal" class="modal-close" type="button" aria-label="Cerrar video">✕</button>
      </div>
      <div style="position:relative; width:100%; border-radius:12px; overflow:hidden; background:#000; border:1.5px solid var(--accent-border, rgba(255,255,255,0.25));">
        <video id="customVideoPlayer" controls playsinline preload="metadata" style="width:100%; max-height:64vh; display:block; background:#000; object-fit:contain;"></video>
        <p id="videoErrorMsg" style="display:none; padding:18px 14px; margin:0; text-align:center; font-size:13px; color:#fca5a5; line-height:1.45;"></p>
      </div>
    </div>
  `;
  document.body.appendChild(videoModalEl);

  videoPlayerEl = videoModalEl.querySelector("#customVideoPlayer");
  videoErrorEl = videoModalEl.querySelector("#videoErrorMsg");
  const btnCloseVideo = videoModalEl.querySelector("#btnCloseVideoModal");

  function closeVideoModal() {
    if (videoPlayerEl) {
      videoPlayerEl.pause();
    }
    videoModalEl.classList.remove("open");
  }

  btnCloseVideo.addEventListener("click", () => {
    playSfx("tap");
    closeVideoModal();
  });

  videoModalEl.addEventListener("click", (e) => {
    if (e.target === videoModalEl) closeVideoModal();
  });

  videoPlayerEl.addEventListener("error", () => {
    videoPlayerEl.style.display = "none";
    videoErrorEl.style.display = "block";
    videoErrorEl.textContent = `No se encontró "${CONFIG.videoFuente}" en tu carpeta. Coloca tu archivo de video junto al index.html o pega un enlace en CONFIG.videoFuente.`;
  });
}

btnAddCalendar.addEventListener("click", () => {
  playSfx("tap");
  stopAllBgMusics();
  stopAllVoices();
  state.audioEnabled = false;
  updateAudioUI();

  const src = (CONFIG.videoFuente || "").trim();
  if (!src) {
    showToast("Configura tu video en CONFIG.videoFuente 🎬");
    return;
  }

  if (/^https?:\/\//i.test(src)) {
    window.open(src, "_blank", "noopener,noreferrer");
    showToast("Abriendo video 🎬");
    return;
  }

  ensureVideoModal();
  const titleEl = videoModalEl.querySelector("#videoModalTitle");
  if (titleEl) titleEl.textContent = CONFIG.videoTitulo || "🎬 VIDEO ESPECIAL";

  videoErrorEl.style.display = "none";
  videoPlayerEl.style.display = "block";
  if (videoPlayerEl.getAttribute("src") !== src) {
    videoPlayerEl.setAttribute("src", src);
    videoPlayerEl.load();
  }
  videoModalEl.classList.add("open");
  videoPlayerEl.play().catch(() => {});
  showToast("Reproduciendo video 🎬");
});

btnReplay.addEventListener("click", () => {
  playSfx("tap");
  resetQuestionButtons();
  stopAllVoices();
  setCinemaLetterbox(false);
  setupOverlay.classList.add("open");
});

/* ==========================================================================
   MODAL DE CONFIGURACIÓN
   ========================================================================== */
function openConfigModal() {
  if (customModal) customModal.classList.add("open");
}

function closeConfigModal() {
  if (customModal) customModal.classList.remove("open");
  const previewPlaying = allPreviewVoices.some((a) => !a.paused && !a.ended);
  if (previewPlaying || voicePreviewTimer) {
    stopAllVoices();
    updateAudioUI();
  }
}

btnCustomize.addEventListener("click", (e) => {
  e.stopPropagation();
  playSfx("tap");
  openConfigModal();
});

if (btnCloseModal) {
  btnCloseModal.addEventListener("click", () => closeConfigModal());
}

if (customModal) {
  customModal.addEventListener("click", (e) => {
    if (e.target === customModal) closeConfigModal();
  });
}

if (btnSaveCustom) {
  btnSaveCustom.addEventListener("click", () => {
    playSfx("yes");
    closeConfigModal();
    showToast("Estilo, voz y música listos ✨");
  });
}

/* ==========================================================================
   MOTOR 3D WEBGL CINEMATOGRÁFICO EN GPU (THREE.JS + SHADERS GLSL + PBR)
   - Niebla volumétrica FogExp2 (profundidad de cine sin post-procesado pesado)
   - Destello anamórfico GLSL horizontal (1 quad, 0 lag)
   - Cámara Steadicam + Dolly por escena + Impact recoil
   - 220 partículas GPU en 1 solo draw call (brasas, polvo cósmico, nieve)
   ========================================================================== */
let webgl3D = null;

function createGlowTexture(innerHex, midHex, outerHex) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(128, 128, 6, 128, 128, 126);
  g.addColorStop(0, innerHex);
  g.addColorStop(0.32, midHex);
  g.addColorStop(0.68, outerHex);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createRunicMandalaTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  const cx = 256;
  const cy = 256;

  ctx.clearRect(0, 0, 512, 512);

  ctx.strokeStyle = "rgba(110, 231, 183, 0.92)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 240, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(250, 204, 21, 0.82)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 206, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(16, 185, 129, 0.78)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 186, 0, Math.PI * 2);
  ctx.stroke();

  const runes = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ";
  ctx.font = "bold 22px serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * 223, cy + Math.sin(a) * 223);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillStyle = i % 2 === 0 ? "#a7f3d0" : "#fde047";
    ctx.fillText(runes[i % runes.length], 0, 0);
    ctx.restore();
  }

  for (let t = 0; t < 2; t++) {
    ctx.strokeStyle = t === 0 ? "rgba(110, 231, 183, 0.65)" : "rgba(250, 204, 21, 0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 3; i++) {
      const a = (i * 2 * Math.PI) / 3 + (t * Math.PI) / 3;
      const x = cx + Math.cos(a) * 184;
      const y = cy + Math.sin(a) * 184;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const r0 = i % 4 === 0 ? 186 : 194;
    const r1 = 205;
    ctx.strokeStyle = i % 4 === 0 ? "#fde047" : "rgba(110, 231, 183, 0.7)";
    ctx.lineWidth = i % 4 === 0 ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createVibraniumShieldTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  const cx = 256;
  const cy = 256;

  const rings = [
    { r: 256, color: "#881313" },
    { r: 244, color: "#a91818" },
    { r: 204, color: "#cbd5e1" },
    { r: 196, color: "#94a3b8" },
    { r: 162, color: "#881313" },
    { r: 154, color: "#a91818" },
    { r: 118, color: "#0b223d" },
    { r: 112, color: "#133257" }
  ];

  rings.forEach((ring) => {
    ctx.beginPath();
    ctx.arc(cx, cy, ring.r, 0, Math.PI * 2);
    ctx.fillStyle = ring.color;
    ctx.fill();
  });

  for (let r = 10; r < 254; r += 2.2) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = r % 4 < 2 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.09)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  const sheen = ctx.createLinearGradient(0, 0, 512, 512);
  sheen.addColorStop(0, "rgba(255,255,255,0.18)");
  sheen.addColorStop(0.45, "rgba(255,255,255,0.0)");
  sheen.addColorStop(0.55, "rgba(0,0,0,0.16)");
  sheen.addColorStop(1, "rgba(255,255,255,0.14)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function initWebGL3DEngine() {
  if (typeof window.THREE === "undefined") return null;
  const canvas = document.getElementById("webgl3DCanvas");
  if (!canvas) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
  } catch (_) {
    return null;
  }

  // Cap óptimo de pixelRatio para mantener 60 FPS fluidos incluso en móviles
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.4));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  if (THREE.SRGBColorSpace) {
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  }

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x040508, 0.085);

  const camera = new THREE.PerspectiveCamera(40, 440 / 880, 0.1, 60);
  camera.position.set(0, 0, 5.8);

  // Entorno PBR metálico sintético (PMREM) de iluminación cinematográfica
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x06080d);

    const panels = [
      { pos: [0, 6, 4], scale: [10, 3.5, 1], color: 0xfff7ed },
      { pos: [-7, 2, 3], scale: [4, 8, 1], color: 0xf59e0b },
      { pos: [7, -2, 3], scale: [4, 8, 1], color: 0x38bdf8 },
      { pos: [0, -6, 2], scale: [8, 3, 1], color: 0xb91c1c },
      { pos: [0, 2, -7], scale: [10, 6, 1], color: 0x10b981 }
    ];
    panels.forEach((p) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1),
        new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide })
      );
      m.position.set(p.pos[0], p.pos[1], p.pos[2]);
      m.scale.set(p.scale[0], p.scale[1], p.scale[2]);
      m.lookAt(0, 0, 0);
      envScene.add(m);
    });
    const envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();
  } catch (_) {}

  // Iluminación de cine de 3 puntos (Key cálida + Rim dramática + Core reactiva)
  const hemiLight = new THREE.HemisphereLight(0xfff5e0, 0x070a12, 0.72);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffedd5, 2.35);
  keyLight.position.set(3.8, 4.8, 5.2);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xdc2626, 4.6, 18);
  rimLight.position.set(-3.4, -1.8, -2.2);
  scene.add(rimLight);

  const coreLight = new THREE.PointLight(0xfbbf24, 3.4, 12);
  coreLight.position.set(0, 0, 2.2);
  scene.add(coreLight);

  const masterRig = new THREE.Group();
  scene.add(masterRig);

  /* ------------------------------------------------------------------------
     DESTELLO ANAMÓRFICO GLSL DE CINE (1 SOLO QUAD, 0 LAG)
     ------------------------------------------------------------------------ */
  const flareUniforms = {
    uColor: { value: new THREE.Color(0xfbbf24) },
    uIntensity: { value: 0.45 },
    uTime: { value: 0 }
  };
  const flareMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: flareUniforms,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv - 0.5;
        float horiz = exp(-abs(p.y) * 34.0) * exp(-abs(p.x) * 2.6);
        float core = exp(-length(p * vec2(1.4, 5.0)) * 5.2);
        float shimmer = 0.88 + 0.12 * sin(uTime * 2.4 + p.x * 12.0);
        float alpha = (horiz * 0.78 + core * 0.55) * uIntensity * shimmer;
        vec3 col = mix(uColor, vec3(1.0, 0.99, 0.96), core * 0.65);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.85));
      }
    `
  });
  const anamorphicFlareMesh = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 1.9), flareMat);
  anamorphicFlareMesh.position.set(0, 0, -0.55);
  scene.add(anamorphicFlareMesh);

  /* ------------------------------------------------------------------------
     ESCULTURA 1: IRON MAN MK 85 — REACTOR ARC 3D PBR + SHADER GLSL DE PLASMA
     ------------------------------------------------------------------------ */
  const ironGroup = new THREE.Group();
  masterRig.add(ironGroup);

  const matTitaniumCrimson = new THREE.MeshStandardMaterial({
    color: 0x881317,
    metalness: 0.92,
    roughness: 0.2
  });
  const matGoldStark = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    metalness: 0.95,
    roughness: 0.15
  });
  const matDarkGunmetal = new THREE.MeshStandardMaterial({
    color: 0x161b24,
    metalness: 0.9,
    roughness: 0.3
  });
  const matArcEnergy = new THREE.MeshBasicMaterial({
    color: 0xfff8dc,
    transparent: true,
    opacity: 0.92
  });

  const arcOuterChassis = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.14, 18, 64), matTitaniumCrimson);
  ironGroup.add(arcOuterChassis);

  const arcGoldRim = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.055, 16, 64), matGoldStark);
  arcGoldRim.position.z = 0.08;
  ironGroup.add(arcGoldRim);

  const arcBackPlate = new THREE.Mesh(new THREE.CylinderGeometry(1.32, 1.4, 0.24, 48), matDarkGunmetal);
  arcBackPlate.rotation.x = Math.PI / 2;
  arcBackPlate.position.z = -0.14;
  ironGroup.add(arcBackPlate);

  const coilGroup = new THREE.Group();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const coil = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 0.22), matGoldStark);
    coil.position.set(Math.cos(a) * 1.02, Math.sin(a) * 1.02, 0.06);
    coil.rotation.z = a + Math.PI / 2;
    coilGroup.add(coil);

    const vent = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 0.08), matArcEnergy);
    const av = a + Math.PI / 12;
    vent.position.set(Math.cos(av) * 1.0, Math.sin(av) * 1.0, 0.11);
    vent.rotation.z = av + Math.PI / 2;
    coilGroup.add(vent);
  }
  ironGroup.add(coilGroup);

  const arcInnerRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.045, 14, 48), matGoldStark);
  arcInnerRing1.position.z = 0.14;
  ironGroup.add(arcInnerRing1);

  const arcInnerRing2 = new THREE.Mesh(
    new THREE.TorusGeometry(0.62, 0.025, 12, 36),
    new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.85 })
  );
  arcInnerRing2.position.z = 0.18;
  ironGroup.add(arcInnerRing2);

  const arcPlasmaUniforms = {
    uTime: { value: 0 },
    uPulse: { value: 0 }
  };
  const arcPlasmaMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: arcPlasmaUniforms,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uPulse;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float ang = atan(p.y, p.x);

        float swirl1 = sin(ang * 6.0 - uTime * 2.2 + r * 8.0) * 0.5 + 0.5;
        float swirl2 = cos(ang * 10.0 + uTime * 1.6 - r * 11.0) * 0.5 + 0.5;
        float energy = mix(swirl1, swirl2, 0.45);

        float core = exp(-r * 3.0);
        float ring = smoothstep(0.88, 0.55, r) * smoothstep(0.18, 0.58, r);
        float intensity = core * (1.18 + uPulse * 0.5) + ring * energy * 0.9;

        vec3 colCore = vec3(1.0, 0.98, 0.9);
        vec3 colMid  = vec3(0.98, 0.65, 0.14);
        vec3 colRim  = vec3(0.85, 0.16, 0.1);

        vec3 col = mix(colRim, colMid, smoothstep(0.85, 0.3, r));
        col = mix(col, colCore, smoothstep(0.45, 0.05, r));

        float alpha = smoothstep(1.0, 0.15, r) * clamp(intensity, 0.0, 1.0);
        gl_FragColor = vec4(col * (1.05 + uPulse * 0.35), alpha);
      }
    `
  });
  const arcPlasmaDisc = new THREE.Mesh(new THREE.CircleGeometry(0.96, 48), arcPlasmaMat);
  arcPlasmaDisc.position.z = 0.12;
  ironGroup.add(arcPlasmaDisc);

  const arcHudRing = new THREE.Group();
  const tickMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.62 });
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const isMajor = i % 3 === 0;
    const tick = new THREE.Mesh(
      new THREE.BoxGeometry(isMajor ? 0.03 : 0.014, isMajor ? 0.13 : 0.065, 0.01),
      tickMat
    );
    tick.position.set(Math.cos(a) * 1.72, Math.sin(a) * 1.72, 0.04);
    tick.rotation.z = a + Math.PI / 2;
    arcHudRing.add(tick);
  }
  ironGroup.add(arcHudRing);

  const ironGlowSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowTexture("rgba(255,248,220,0.88)", "rgba(217,119,6,0.46)", "rgba(185,28,28,0.16)"),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  ironGlowSprite.scale.set(4.8, 4.8, 1);
  ironGlowSprite.position.z = -0.35;
  ironGroup.add(ironGlowSprite);

  /* ------------------------------------------------------------------------
     ESCULTURA 2: DOCTOR DOOM — PORTAL DIMENSIONAL GLSL + MANDALA + 8 CRISTALES
     ------------------------------------------------------------------------ */
  const doomGroup = new THREE.Group();
  doomGroup.visible = false;
  masterRig.add(doomGroup);

  const doomVortexUniforms = {
    uTime: { value: 0 },
    uPulse: { value: 0 }
  };
  const doomVortexMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: doomVortexUniforms,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uPulse;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float a = atan(p.y, p.x);

        float spiral1 = sin(a * 5.0 - r * 11.0 + uTime * 1.9) * 0.5 + 0.5;
        float spiral2 = cos(a * 8.0 + r * 14.0 - uTime * 2.4) * 0.5 + 0.5;
        float web = pow(spiral1 * 0.65 + spiral2 * 0.35, 1.45);

        float core = exp(-r * 2.7) * (1.15 + uPulse * 0.48);
        float outerFade = smoothstep(1.0, 0.2, r);

        vec3 cWhite = vec3(0.84, 1.0, 0.91);
        vec3 cEmerald = vec3(0.06, 0.74, 0.46);
        vec3 cGold = vec3(0.92, 0.74, 0.16);

        vec3 col = mix(cEmerald, cGold, spiral2 * 0.35 * smoothstep(0.15, 0.85, r));
        col = mix(col, cWhite, smoothstep(0.36, 0.02, r));

        float alpha = outerFade * clamp(core + web * 0.82, 0.0, 1.0);
        gl_FragColor = vec4(col * (1.02 + uPulse * 0.32), alpha);
      }
    `
  });
  const doomVortexPlane = new THREE.Mesh(new THREE.CircleGeometry(1.42, 48), doomVortexMat);
  doomGroup.add(doomVortexPlane);

  const matLatveriaMetal = new THREE.MeshStandardMaterial({
    color: 0x064e3b,
    metalness: 0.92,
    roughness: 0.22
  });
  const doomMetalRing = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.07, 16, 64), matLatveriaMetal);
  doomGroup.add(doomMetalRing);

  const runicTex = createRunicMandalaTexture();
  const doomMandalaMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(3.45, 3.45),
    new THREE.MeshBasicMaterial({
      map: runicTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  doomMandalaMesh.position.z = 0.08;
  doomGroup.add(doomMandalaMesh);

  const doomSacredRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.18, 0.026, 12, 48),
    new THREE.MeshStandardMaterial({
      color: 0xeab308,
      emissive: 0x059669,
      emissiveIntensity: 0.5,
      metalness: 0.92,
      roughness: 0.2
    })
  );
  doomSacredRing.rotation.x = 0.55;
  doomGroup.add(doomSacredRing);

  const doomCrystals = [];
  const crystalGeom = new THREE.OctahedronGeometry(0.18, 0);
  const crystalMat = new THREE.MeshPhysicalMaterial({
    color: 0x10b981,
    emissive: 0x047857,
    emissiveIntensity: 0.6,
    metalness: 0.25,
    roughness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    transparent: true,
    opacity: 0.92
  });

  for (let i = 0; i < 8; i++) {
    const mesh = new THREE.Mesh(crystalGeom, crystalMat);
    const scaleY = 1.5 + (i % 3) * 0.35;
    mesh.scale.set(0.75, scaleY, 0.75);
    const radius = 1.65 + (i % 3) * 0.24;
    const angle = (i / 8) * Math.PI * 2;
    const yOffset = ((i % 4) - 1.5) * 0.38;
    const speed = 0.3 + (i % 3) * 0.11;
    doomGroup.add(mesh);
    doomCrystals.push({ mesh, radius, angle, yOffset, speed, phase: i * 1.1 });
  }

  const doomGlowSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowTexture("rgba(210,255,230,0.85)", "rgba(16,185,129,0.46)", "rgba(6,78,59,0.16)"),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  doomGlowSprite.scale.set(5.2, 5.2, 1);
  doomGlowSprite.position.z = -0.35;
  doomGroup.add(doomGlowSprite);

  /* ------------------------------------------------------------------------
     ESCULTURA 3: SOLDADO DEL INVIERNO — ESCUDO VIBRANIUM 3D + ★ CROMADA
     ------------------------------------------------------------------------ */
  const capGroup = new THREE.Group();
  capGroup.visible = false;
  masterRig.add(capGroup);

  const domePoints = [];
  const shieldRadius = 1.48;
  const domeSegs = 20;
  for (let i = 0; i <= domeSegs; i++) {
    const t = i / domeSegs;
    const r = t * shieldRadius;
    const z = Math.cos(t * Math.PI * 0.5) * 0.36;
    domePoints.push(new THREE.Vector2(r, z));
  }
  const shieldGeom = new THREE.LatheGeometry(domePoints, 56);
  shieldGeom.rotateX(Math.PI / 2);

  const posAttr = shieldGeom.attributes.position;
  const uvArr = new Float32Array(posAttr.count * 2);
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    uvArr[i * 2] = x / (shieldRadius * 2) + 0.5;
    uvArr[i * 2 + 1] = y / (shieldRadius * 2) + 0.5;
  }
  shieldGeom.setAttribute("uv", new THREE.BufferAttribute(uvArr, 2));
  shieldGeom.computeVertexNormals();

  const shieldMat = new THREE.MeshStandardMaterial({
    map: createVibraniumShieldTexture(),
    metalness: 0.9,
    roughness: 0.18
  });
  const shieldMesh = new THREE.Mesh(shieldGeom, shieldMat);
  capGroup.add(shieldMesh);

  const shieldBack = new THREE.Mesh(
    new THREE.CircleGeometry(shieldRadius, 48),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.9, roughness: 0.35, side: THREE.BackSide })
  );
  capGroup.add(shieldBack);

  const shieldEdgeRim = new THREE.Mesh(
    new THREE.TorusGeometry(shieldRadius, 0.036, 14, 56),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.96, roughness: 0.14 })
  );
  capGroup.add(shieldEdgeRim);

  const starShape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 + Math.PI / 2;
    const rad = i % 2 === 0 ? 0.52 : 0.21;
    const sx = Math.cos(a) * rad;
    const sy = Math.sin(a) * rad;
    if (i === 0) starShape.moveTo(sx, sy);
    else starShape.lineTo(sx, sy);
  }
  starShape.closePath();

  const starGeom = new THREE.ExtrudeGeometry(starShape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.025,
    bevelSegments: 3
  });
  starGeom.center();

  const starMesh = new THREE.Mesh(
    starGeom,
    new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      metalness: 0.96,
      roughness: 0.12
    })
  );
  starMesh.position.z = 0.35;
  capGroup.add(starMesh);

  const wsRimRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.58, 0.03, 12, 56),
    new THREE.MeshBasicMaterial({ color: 0xdc2626, transparent: true, opacity: 0.72 })
  );
  wsRimRing.position.z = -0.14;
  capGroup.add(wsRimRing);

  const capReticleGroup = new THREE.Group();
  const retArcMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.58 });
  const retRedMat = new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.8 });
  for (let i = 0; i < 4; i++) {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(1.82, 0.016, 8, 24, Math.PI * 0.32), retArcMat);
    arc.rotation.z = (i * Math.PI) / 2 + 0.2;
    capReticleGroup.add(arc);

    const notch = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.02), retRedMat);
    const a = (i * Math.PI) / 2;
    notch.position.set(Math.cos(a) * 1.82, Math.sin(a) * 1.82, 0);
    notch.rotation.z = a + Math.PI / 2;
    capReticleGroup.add(notch);
  }
  capGroup.add(capReticleGroup);

  const capGlowSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowTexture("rgba(224,242,254,0.68)", "rgba(220,38,38,0.42)", "rgba(30,58,138,0.16)"),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  capGlowSprite.scale.set(5.0, 5.0, 1);
  capGlowSprite.position.z = -0.35;
  capGroup.add(capGlowSprite);

  /* ------------------------------------------------------------------------
     ONDA EXPANSIVA 3D (SHOCKWAVE RING MESH EN GPU)
     ------------------------------------------------------------------------ */
  const shockRingMat = new THREE.MeshBasicMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const shockRingMesh = new THREE.Mesh(new THREE.RingGeometry(0.88, 1.0, 48), shockRingMat);
  shockRingMesh.position.z = 0.6;
  scene.add(shockRingMesh);
  let shockProgress = 1.0;

  /* ------------------------------------------------------------------------
     CAMPO DE 220 PARTÍCULAS CINEMATOGRÁFICAS EN GPU (1 SOLO DRAW CALL)
     ------------------------------------------------------------------------ */
  const P_COUNT = 220;
  const pPositions = new Float32Array(P_COUNT * 3);
  const pSeeds = new Float32Array(P_COUNT);
  const pSpeeds = new Float32Array(P_COUNT);

  for (let i = 0; i < P_COUNT; i++) {
    pPositions[i * 3] = (Math.random() - 0.5) * 9.5;
    pPositions[i * 3 + 1] = (Math.random() - 0.5) * 12.5;
    pPositions[i * 3 + 2] = (Math.random() - 0.5) * 10.5 - 1.5;
    pSeeds[i] = Math.random();
    pSpeeds[i] = 0.35 + Math.random() * 0.95;
  }

  const pGeom = new THREE.BufferGeometry();
  pGeom.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
  pGeom.setAttribute("aSeed", new THREE.BufferAttribute(pSeeds, 1));

  const pUniforms = {
    uColor1: { value: new THREE.Color(0xfef08a) },
    uColor2: { value: new THREE.Color(0xdc2626) },
    uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.4) },
    uWarp: { value: 0 }
  };

  const pMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: pUniforms,
    vertexShader: `
      attribute float aSeed;
      uniform float uPixelRatio;
      uniform float uWarp;
      varying float vSeed;
      varying float vAlpha;
      void main() {
        vSeed = aSeed;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        float dist = max(1.2, -mvPosition.z);
        gl_PointSize = (16.0 + aSeed * 18.0 + uWarp * 16.0) * uPixelRatio / dist;
        vAlpha = smoothstep(13.0, 2.2, dist);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor1;
      uniform vec3 uColor2;
      varying float vSeed;
      varying float vAlpha;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        if (d > 0.5) discard;
        float glow = pow(1.0 - d * 2.0, 2.2);
        vec3 col = mix(uColor1, uColor2, vSeed);
        gl_FragColor = vec4(col, glow * vAlpha * 0.8);
      }
    `
  });

  const particleSystem = new THREE.Points(pGeom, pMat);
  scene.add(particleSystem);

  /* ------------------------------------------------------------------------
     ESTADO DEL MOTOR 3D, COREOGRAFÍA DE CÁMARA Y CONTROL DE TEMAS
     ------------------------------------------------------------------------ */
  const THEME_LIGHTS = {
    rojo: {
      key: new THREE.Color(0xffedd5),
      rim: new THREE.Color(0xdc2626),
      core: new THREE.Color(0xf59e0b),
      p1: new THREE.Color(0xfef08a),
      p2: new THREE.Color(0xdc2626),
      shock: new THREE.Color(0xfbbf24),
      flare: new THREE.Color(0xf59e0b),
      fog: new THREE.Color(0x060203)
    },
    verde: {
      key: new THREE.Color(0xd1fae5),
      rim: new THREE.Color(0xeab308),
      core: new THREE.Color(0x10b981),
      p1: new THREE.Color(0x6ee7b7),
      p2: new THREE.Color(0xeab308),
      shock: new THREE.Color(0x6ee7b7),
      flare: new THREE.Color(0x10b981),
      fog: new THREE.Color(0x020805)
    },
    azul: {
      key: new THREE.Color(0xe0f2fe),
      rim: new THREE.Color(0xdc2626),
      core: new THREE.Color(0x38bdf8),
      p1: new THREE.Color(0xe0f2fe),
      p2: new THREE.Color(0x38bdf8),
      shock: new THREE.Color(0x38bdf8),
      flare: new THREE.Color(0x38bdf8),
      fog: new THREE.Color(0x03060d)
    }
  };

  let activeTheme = "rojo";
  let activeSceneIdx = 0;
  let camTargetZ = 5.75;
  let camTargetY = 0.04;
  let camPunchZ = 0;
  let camShake = 0;
  let warpLevel = 0;
  let pulseEnergy = 0;
  let lastFrameMs = performance.now();

  function resize() {
    const rect = phoneStage.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  function setTheme(key) {
    activeTheme = THEME_LIGHTS[key] ? key : "rojo";
    ironGroup.visible = activeTheme === "rojo";
    doomGroup.visible = activeTheme === "verde";
    capGroup.visible = activeTheme === "azul";
    const pal = THEME_LIGHTS[activeTheme];
    pUniforms.uColor1.value.copy(pal.p1);
    pUniforms.uColor2.value.copy(pal.p2);
    shockRingMat.color.copy(pal.shock);
    pulseEnergy = 1.05;
  }

  function setScene(sceneIdx) {
    activeSceneIdx = sceneIdx;
    if (sceneIdx === 0) {
      camTargetZ = 5.65;
      camTargetY = 0.05;
    } else if (sceneIdx === 1) {
      // Acercamiento dramático tipo tráiler
      camTargetZ = 4.45;
      camTargetY = 0;
    } else if (sceneIdx === 2) {
      // Plano heroico contrapicado
      camTargetZ = 5.35;
      camTargetY = -0.28;
    } else {
      // Plano amplio cinematográfico para boleto y confirmación
      camTargetZ = 6.45;
      camTargetY = 0.14;
    }
  }

  function triggerShockwave(themeKey) {
    const pal = THEME_LIGHTS[themeKey] || THEME_LIGHTS[activeTheme];
    shockRingMat.color.copy(pal.shock);
    shockProgress = 0;
    pulseEnergy = 1.25;
  }

  function triggerCameraPunch(amount = 1.0) {
    camPunchZ = Math.max(camPunchZ, amount);
    pulseEnergy = Math.max(pulseEnergy, 1.1);
  }

  function triggerCameraShake(amount = 0.12) {
    camShake = Math.max(camShake, amount);
  }

  function render(now) {
    const dt = Math.min(0.05, (now - lastFrameMs) * 0.001);
    lastFrameMs = now;
    const t = now * 0.001;

    const pal = THEME_LIGHTS[activeTheme];
    keyLight.color.lerp(pal.key, 0.06);
    rimLight.color.lerp(pal.rim, 0.06);
    coreLight.color.lerp(pal.core, 0.06);
    flareUniforms.uColor.value.lerp(pal.flare, 0.06);
    if (scene.fog) scene.fog.color.lerp(pal.fog, 0.06);

    const hudV = getActiveHudVoice();
    const transV = getActiveTransVoice();
    const voiceActive = (!hudV.paused && !hudV.ended) || (!transV.paused && !transV.ended);
    const basePulse = voiceActive ? (Math.sin(t * 11.0) * 0.22 + 0.32) : 0;
    pulseEnergy *= 0.93;
    const totalPulse = Math.min(1.45, pulseEnergy + basePulse);

    flareUniforms.uTime.value = t;
    flareUniforms.uIntensity.value = (activeSceneIdx === 1 ? 0.65 : 0.38) + totalPulse * 0.26;

    // Coreografía de cámara cinematográfica (Steadicam + Dolly + Impact Shake)
    camPunchZ *= 0.9;
    camShake *= 0.86;
    const shakeX = camShake > 0.003 ? (Math.random() - 0.5) * camShake : 0;
    const shakeY = camShake > 0.003 ? (Math.random() - 0.5) * camShake : 0;

    const dollyDrift = Math.sin(t * 0.32) * 0.18;
    const targetX = currentRY * 0.042 + Math.sin(t * 0.28) * 0.16;
    const targetYPos = camTargetY - currentRX * 0.034 + Math.cos(t * 0.24) * 0.08;
    const targetZPos = camTargetZ - camPunchZ + dollyDrift;

    camera.position.x += (targetX - camera.position.x) * 0.055;
    camera.position.y += (targetYPos - camera.position.y) * 0.055;
    camera.position.z += (targetZPos - camera.position.z) * 0.055;
    camera.position.x += shakeX;
    camera.position.y += shakeY;
    camera.lookAt(0, 0, 0);

    // Peso cinematográfico en la escultura 3D (más lenta, más majestuosa)
    masterRig.rotation.y = currentRY * 0.028 + Math.sin(t * 0.42) * 0.16;
    masterRig.rotation.x = currentRX * 0.022 + Math.cos(t * 0.34) * 0.08;
    masterRig.position.y = Math.sin(t * 0.82) * 0.07;

    const speedBoost = activeSceneIdx === 1 ? 2.1 : 1.0;

    if (ironGroup.visible) {
      arcPlasmaUniforms.uTime.value = t * speedBoost;
      arcPlasmaUniforms.uPulse.value = totalPulse;
      coilGroup.rotation.z = t * 0.22 * speedBoost;
      arcInnerRing1.rotation.z = -t * 0.58 * speedBoost;
      arcInnerRing2.rotation.z = t * 0.95 * speedBoost;
      arcHudRing.rotation.z = -t * 0.14 * speedBoost;
      coreLight.intensity = 3.2 + totalPulse * 1.5;
    } else if (doomGroup.visible) {
      doomVortexUniforms.uTime.value = t * speedBoost;
      doomVortexUniforms.uPulse.value = totalPulse;
      doomMandalaMesh.rotation.z = t * 0.2 * speedBoost;
      doomSacredRing.rotation.z = -t * 0.48 * speedBoost;
      doomSacredRing.rotation.y = Math.sin(t * 0.55) * 0.48;
      for (let i = 0; i < doomCrystals.length; i++) {
        const c = doomCrystals[i];
        const a = c.angle + t * c.speed * speedBoost;
        c.mesh.position.set(
          Math.cos(a) * c.radius,
          c.yOffset + Math.sin(t * 1.15 + c.phase) * 0.2,
          Math.sin(a) * 0.65
        );
        c.mesh.rotation.y = t * 0.95 + c.phase;
        c.mesh.rotation.x = Math.sin(t * 0.7 + c.phase) * 0.4;
      }
      coreLight.intensity = 3.0 + totalPulse * 1.6;
    } else if (capGroup.visible) {
      capGroup.rotation.y = Math.sin(t * 0.48 * speedBoost) * 0.34;
      capGroup.rotation.x = Math.cos(t * 0.36 * speedBoost) * 0.14;
      starMesh.rotation.z = Math.sin(t * 0.38) * 0.05;
      capReticleGroup.rotation.z = t * 0.28 * speedBoost;
      wsRimRing.rotation.z = -t * 0.2;
      coreLight.intensity = 2.7 + totalPulse * 1.3;
    }

    if (shockProgress < 1.0) {
      shockProgress = Math.min(1.0, shockProgress + dt * 1.45);
      const ease = 1 - Math.pow(1 - shockProgress, 3);
      const sc = 0.4 + ease * 5.6;
      shockRingMesh.scale.set(sc, sc, 1);
      shockRingMat.opacity = (1 - shockProgress) * 0.68;
    } else {
      shockRingMat.opacity = 0;
    }

    const targetWarp = activeSceneIdx === 1 ? 1.0 : 0.0;
    warpLevel += (targetWarp - warpLevel) * 0.055;
    pUniforms.uWarp.value = warpLevel;

    const pos = pGeom.attributes.position.array;
    for (let i = 0; i < P_COUNT; i++) {
      const i3 = i * 3;
      const spd = pSpeeds[i];
      if (warpLevel > 0.15) {
        pos[i3 + 2] += dt * (4.2 + spd * 7.2) * warpLevel;
        if (pos[i3 + 2] > 5.0) {
          pos[i3 + 2] = -7.8;
          pos[i3] = (Math.random() - 0.5) * 8.8;
          pos[i3 + 1] = (Math.random() - 0.5) * 11.2;
        }
      } else if (activeTheme === "azul") {
        pos[i3 + 1] -= dt * (0.48 + spd * 0.65);
        pos[i3] += dt * (0.22 + Math.sin(t + pSeeds[i] * 10) * 0.15);
        if (pos[i3 + 1] < -6.2) {
          pos[i3 + 1] = 6.2;
          pos[i3] = (Math.random() - 0.5) * 9.0;
        }
      } else if (activeTheme === "verde") {
        pos[i3 + 1] += dt * (0.42 + spd * 0.55);
        pos[i3] += Math.sin(t * 1.1 + pSeeds[i] * 12) * dt * 0.36;
        if (pos[i3 + 1] > 6.2) {
          pos[i3 + 1] = -6.2;
          pos[i3] = (Math.random() - 0.5) * 8.5;
        }
      } else {
        pos[i3 + 1] += dt * (0.55 + spd * 0.72);
        pos[i3] += Math.cos(t * 0.95 + pSeeds[i] * 8) * dt * 0.18;
        if (pos[i3 + 1] > 6.2) {
          pos[i3 + 1] = -6.2;
          pos[i3] = (Math.random() - 0.5) * 8.5;
        }
      }
    }
    pGeom.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }

  resize();
  phoneStage.classList.add("webgl-ready");
  return { resize, setTheme, setScene, triggerShockwave, triggerCameraPunch, triggerCameraShake, render };
}

/* ==========================================================================
   CANVAS 2D DE EFECTOS (ESTALLIDOS, ONDAS Y FALLBACK 3D SIN CONEXIÓN)
   ========================================================================== */
const pCanvas = document.getElementById("particlesCanvas");
const pCtx = pCanvas.getContext("2d", { alpha: true });
let canvasW = 440;
let canvasH = 880;
let particles = [];
let bursts = [];
let shockwaves = [];

const PHI = (1 + Math.sqrt(5)) / 2;
const ICO_VERTS = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1]
].map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return [x / len, y / len, z / len];
});

const ICO_EDGES = [
  [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
  [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
  [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
  [4, 9], [2, 4], [6, 2], [8, 6], [9, 8],
  [1, 9], [5, 4], [11, 2], [10, 6], [7, 8],
  [5, 9], [11, 4], [10, 2], [7, 6], [1, 8]
];

const DOOM_VERTS = [
  [0, 1.05, 0], [0, -1.05, 0],
  [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]
];
const DOOM_EDGES = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2]
];

const STAR_VERTS = [];
const STAR_EDGES = [];
for (let i = 0; i < 10; i++) {
  const ang = (i * Math.PI) / 5 - Math.PI / 2;
  const r = i % 2 === 0 ? 0.82 : 0.34;
  STAR_VERTS.push([Math.cos(ang) * r, Math.sin(ang) * r, i % 2 === 0 ? 0.14 : -0.14]);
  STAR_EDGES.push([i, (i + 1) % 10]);
}
STAR_VERTS.push([0, 0, 0.32], [0, 0, -0.32]);
for (let i = 0; i < 10; i += 2) {
  STAR_EDGES.push([10, i], [11, i]);
}

function resizeParticles() {
  const rect = phoneStage.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  canvasW = Math.max(1, Math.round(rect.width));
  canvasH = Math.max(1, Math.round(rect.height));
  pCanvas.width = Math.round(canvasW * dpr);
  pCanvas.height = Math.round(canvasH * dpr);
  pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (webgl3D) webgl3D.resize();
}

function project3D(vx, vy, vz, sinX, cosX, sinY, cosY, scale, cx, cy) {
  const x1 = vx * cosY - vz * sinY;
  const z1 = vx * sinY + vz * cosY;
  const y2 = vy * cosX - z1 * sinX;
  const z2 = vy * sinX + z1 * cosX;
  const fov = 420;
  const factor = fov / (fov + z2 * scale + 220);
  return {
    x: cx + x1 * scale * factor,
    y: cy + y2 * scale * factor,
    z: z2,
    f: factor
  };
}

function drawWireframe3D(now, info) {
  const cx = canvasW * 0.5 + currentRY * 1.1;
  const cy = canvasH * 0.48 - currentRX * 1.1;
  const baseScale = Math.min(canvasW, canvasH) * 0.27;
  const rotY = now * 0.00042 + currentRY * 0.022;
  const rotX = now * 0.00028 + currentRX * 0.022;
  const sinX = Math.sin(rotX), cosX = Math.cos(rotX);
  const sinY = Math.sin(rotY), cosY = Math.cos(rotY);

  let verts = ICO_VERTS;
  let edges = ICO_EDGES;
  if (CONFIG.tema === "verde") {
    verts = DOOM_VERTS;
    edges = DOOM_EDGES;
  } else if (CONFIG.tema === "azul") {
    verts = STAR_VERTS;
    edges = STAR_EDGES;
  }

  const projected = new Array(verts.length);
  for (let i = 0; i < verts.length; i++) {
    const v = verts[i];
    projected[i] = project3D(v[0], v[1], v[2], sinX, cosX, sinY, cosY, baseScale, cx, cy);
  }

  pCtx.lineWidth = 1.25;
  pCtx.strokeStyle = info.wirePrimary;
  pCtx.beginPath();
  for (let i = 0; i < edges.length; i++) {
    const a = projected[edges[i][0]];
    const b = projected[edges[i][1]];
    pCtx.moveTo(a.x, a.y);
    pCtx.lineTo(b.x, b.y);
  }
  pCtx.stroke();

  pCtx.lineWidth = 1.3;
  pCtx.strokeStyle = info.wireSecondary;
  pCtx.beginPath();
  const ringR = CONFIG.tema === "azul" ? 1.16 : 1.28;
  const segs = 24;
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2 + now * 0.0005;
    const rx = Math.cos(a) * ringR;
    const ry = Math.sin(a) * ringR * 0.32;
    const rz = Math.sin(a) * ringR;
    const pt = project3D(rx, ry, rz, sinX, cosX, sinY, cosY, baseScale, cx, cy);
    if (i === 0) pCtx.moveTo(pt.x, pt.y);
    else pCtx.lineTo(pt.x, pt.y);
  }
  pCtx.stroke();

  pCtx.fillStyle = info.nodeColor;
  for (let i = 0; i < projected.length; i++) {
    const pt = projected[i];
    const r = Math.max(1.2, 2.3 * pt.f);
    pCtx.beginPath();
    pCtx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
    pCtx.fill();
  }
}

function createSpark(randomY = false) {
  const z = 0.45 + Math.random() * 1.2;
  return {
    x: Math.random() * canvasW,
    y: randomY ? Math.random() * canvasH : canvasH + 10,
    z,
    s: (Math.random() * 1.6 + 1.0) * z,
    vy: (Math.random() * 0.55 + 0.2) * z,
    vx: (Math.random() - 0.5) * 0.25 * z,
    alpha: Math.min(0.8, (Math.random() * 0.4 + 0.18) * z)
  };
}

function spawnShockwave(themeKey) {
  const info = TEMAS_INFO[themeKey] || TEMAS_INFO.rojo;
  if (webgl3D) webgl3D.triggerShockwave(themeKey);
  shockwaves.push({
    x: canvasW * 0.5,
    y: canvasH * 0.5,
    radius: 16,
    maxRadius: Math.max(canvasW, canvasH) * 0.68,
    alpha: 0.78,
    color: info.burstHex
  });
}

function spawnBurst(themeKey, count = 28) {
  const info = TEMAS_INFO[themeKey] || TEMAS_INFO.rojo;
  const palette = [info.burstHex, info.burstHex2, info.burstHex3];
  const cx = canvasW * 0.5;
  const cy = canvasH * 0.5;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5.2 + 1.4;
    bursts.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.7,
      s: Math.random() * 3.0 + 1.6,
      life: 1,
      decay: 0.022 + Math.random() * 0.014,
      color: palette[i % palette.length]
    });
  }
}

function animateFrame(now) {
  const preIntroVisible = preIntroOverlay && !preIntroOverlay.classList.contains("hidden");
  const introVideoPlaying = introVideoOverlay && introVideoOverlay.classList.contains("open");
  const loadingVisible = loadingOverlay && loadingOverlay.classList.contains("open");
  const ticketVideoPlaying = ticketVideoOverlay && ticketVideoOverlay.classList.contains("open");
  const videoOpen = (videoModalEl && videoModalEl.classList.contains("open")) || preIntroVisible || introVideoPlaying || loadingVisible || ticketVideoPlaying;
  if (document.hidden || videoOpen) {
    requestAnimationFrame(animateFrame);
    return;
  }

  updateParallax3D(now);

  if (webgl3D) {
    webgl3D.render(now);
  }

  // Solo limpiamos/dibujamos Canvas 2D cuando hay efectos activos o modo fallback
  if (!webgl3D || shockwaves.length > 0 || bursts.length > 0) {
    pCtx.clearRect(0, 0, canvasW, canvasH);
    const info = TEMAS_INFO[CONFIG.tema] || TEMAS_INFO.rojo;

    if (!webgl3D) {
      drawWireframe3D(now, info);

      const rgb = info.particulaRGB;
      const mode = info.particulaForma;
      const pxShift = currentRY * 0.14;
      const pyShift = currentRX * 0.14;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (mode === "winter") {
          p.y += p.vy * 1.1;
          p.x += p.vx + 0.16;
          if (p.y > canvasH + 10) {
            p.y = -8;
            p.x = Math.random() * canvasW;
          }
          pCtx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
          pCtx.fillRect(p.x + pxShift * p.z, p.y + pyShift * p.z, p.s, p.s);
        } else if (mode === "magic") {
          p.y -= p.vy;
          p.x += p.vx + Math.sin(now * 0.0016 + i) * 0.16;
          if (p.y < -10) {
            p.y = canvasH + 8;
            p.x = Math.random() * canvasW;
          }
          const dx = p.x + pxShift * p.z;
          const dy = p.y + pyShift * p.z;
          pCtx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
          pCtx.beginPath();
          pCtx.moveTo(dx, dy - p.s * 1.35);
          pCtx.lineTo(dx + p.s, dy);
          pCtx.lineTo(dx, dy + p.s * 1.35);
          pCtx.lineTo(dx - p.s, dy);
          pCtx.closePath();
          pCtx.fill();
        } else {
          p.y -= p.vy;
          p.x += p.vx;
          if (p.y < -10) {
            p.y = canvasH + 8;
            p.x = Math.random() * canvasW;
          }
          const dx = p.x + pxShift * p.z;
          const dy = p.y + pyShift * p.z;
          pCtx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
          pCtx.fillRect(dx - p.s, dy - 0.5, p.s * 2, 1);
          pCtx.fillRect(dx - 0.5, dy - p.s, 1, p.s * 2);
        }
      }
    }

    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const s = shockwaves[i];
      s.radius += (s.maxRadius - s.radius) * 0.085 + 3.5;
      s.alpha -= 0.028;
      if (s.alpha <= 0) {
        shockwaves.splice(i, 1);
        continue;
      }
      pCtx.globalAlpha = s.alpha;
      pCtx.strokeStyle = s.color;
      pCtx.lineWidth = 1.8;
      pCtx.beginPath();
      pCtx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      pCtx.stroke();
    }

    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vx *= 0.97;
      b.vy += 0.09;
      b.life -= b.decay;
      if (b.life <= 0) {
        bursts.splice(i, 1);
        continue;
      }
      pCtx.globalAlpha = b.life;
      pCtx.fillStyle = b.color;
      pCtx.fillRect(b.x, b.y, b.s, b.s);
    }
    pCtx.globalAlpha = 1;
  }

  requestAnimationFrame(animateFrame);
}

/* ==========================================================================
   INICIALIZACIÓN + FLUJO CINEMATOGRÁFICO COMPLETO
   ========================================================================== */
cleanConfigModal();
buildHelmet3DUI();
webgl3D = initWebGL3DEngine();
window.addEventListener("resize", resizeParticles);
resizeParticles();
particles = Array.from({ length: 24 }, () => createSpark(true));
requestAnimationFrame(animateFrame);

try {
  const savedTheme = localStorage.getItem("doomsday_theme");
  const savedVoice = localStorage.getItem("doomsday_voice");
  const savedMusic = localStorage.getItem("doomsday_music");
  if (savedTheme && TEMAS_INFO[savedTheme]) CONFIG.tema = savedTheme;
  if (savedVoice && VOCES_INFO[savedVoice]) CONFIG.voz = savedVoice;
  if (savedMusic && MUSICAS_INFO[savedMusic]) CONFIG.musica = savedMusic;
} catch (_) {}

applyTheme(CONFIG.tema, false);
applyVoiceChoice(CONFIG.voz, false);
applyMusicChoice(CONFIG.musica, false);
applyVolumes();
applyConfigToDOM();
resetQuestionButtons();

let introVideoFinished = false;
let introVideoLocked = false;
let lastVideoTime = 0;

function startLoadingSequence() {
  if (!loadingOverlay) {
    if (introOverlay) introOverlay.classList.remove("intro-standby");
    return;
  }

  loadingOverlay.classList.add("open");
  loadingOverlay.setAttribute("aria-hidden", "false");

  const duration = 2700;
  const startTime = performance.now();

  function stepLoad(now) {
    const elapsed = now - startTime;
    const rawProgress = Math.min(1, elapsed / duration);
    const eased = rawProgress < 0.85
      ? (rawProgress / 0.85) * 0.88
      : 0.88 + ((rawProgress - 0.85) / 0.15) * 0.12;
    const pct = Math.min(100, Math.round(eased * 100));

    if (loadingBarFill) loadingBarFill.style.transform = `scaleX(${eased.toFixed(4)})`;
    if (loadingPercent) loadingPercent.textContent = `${pct}%`;

    if (loadingStatusText) {
      if (pct < 35) loadingStatusText.textContent = "DESCIFRANDO SEÑAL MULTIVERSAL...";
      else if (pct < 72) loadingStatusText.textContent = "ESTABILIZANDO PORTAL CUÁNTICO...";
      else if (pct < 98) loadingStatusText.textContent = "SINCRONIZANDO TRANSMISIÓN...";
      else loadingStatusText.textContent = "TRANSMISIÓN LISTA";
    }

    if (rawProgress < 1) {
      requestAnimationFrame(stepLoad);
    } else {
      playSfx("whoosh");
      triggerCinemaCut("flare");
      setTimeout(() => {
        loadingOverlay.classList.remove("open");
        loadingOverlay.setAttribute("aria-hidden", "true");
        if (introOverlay) introOverlay.classList.remove("intro-standby");
      }, 240);
    }
  }

  requestAnimationFrame(stepLoad);
}

function finishIntroVideo() {
  if (introVideoFinished) return;
  introVideoFinished = true;
  introVideoLocked = false;
  if (introCinemaVideo) {
    introCinemaVideo.pause();
    try { introCinemaVideo.currentTime = 0; } catch (_) {}
  }
  if (introVideoOverlay) {
    introVideoOverlay.classList.remove("open");
    introVideoOverlay.setAttribute("aria-hidden", "true");
  }
  triggerCinemaCut("black");
  startLoadingSequence();
}

if (btnPreIntroStart) {
  btnPreIntroStart.addEventListener("click", () => {
    ensureAudioCtx();
    playSfx("tap");
    if (preIntroOverlay) preIntroOverlay.classList.add("hidden");

    if (introCinemaVideo && introVideoOverlay && CONFIG.introVideoFuente) {
      introVideoFinished = false;
      introVideoLocked = true;
      lastVideoTime = 0;
      introCinemaVideo.src = CONFIG.introVideoFuente;
      introCinemaVideo.currentTime = 0;
      introCinemaVideo.muted = false;
      introCinemaVideo.volume = 1.0;
      introVideoOverlay.classList.add("open");
      introVideoOverlay.setAttribute("aria-hidden", "false");

      const playPromise = introCinemaVideo.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          finishIntroVideo();
        });
      }
    } else {
      finishIntroVideo();
    }
  });
}

if (introCinemaVideo) {
  introCinemaVideo.addEventListener("timeupdate", () => {
    if (introVideoLocked && !introCinemaVideo.seeking) {
      lastVideoTime = Math.max(lastVideoTime, introCinemaVideo.currentTime);
    }
  });

  introCinemaVideo.addEventListener("seeking", () => {
    if (introVideoLocked && Math.abs(introCinemaVideo.currentTime - lastVideoTime) > 0.35) {
      introCinemaVideo.currentTime = lastVideoTime;
    }
  });

  introCinemaVideo.addEventListener("pause", () => {
    if (introVideoLocked && !introVideoFinished && !introCinemaVideo.ended) {
      introCinemaVideo.play().catch(() => {});
    }
  });

  introCinemaVideo.addEventListener("contextmenu", (e) => e.preventDefault());
  introCinemaVideo.addEventListener("ended", finishIntroVideo);
  introCinemaVideo.addEventListener("error", finishIntroVideo);
}

if (introVideoOverlay) {
  introVideoOverlay.addEventListener("contextmenu", (e) => e.preventDefault());
}

window.addEventListener("keydown", (e) => {
  if (!introVideoLocked) return;
  if (["Space", " ", "ArrowLeft", "ArrowRight", "MediaPlayPause", "k", "K", "j", "J", "l", "L"].includes(e.key)) {
    e.preventDefault();
  }
});

let ticketVideoFinished = false;
let ticketVideoLocked = false;
let lastTicketVideoTime = 0;
let resumeBgAfterTicketVideo = false;

function finishTicketCinematic() {
  if (ticketVideoFinished) return;
  ticketVideoFinished = true;
  ticketVideoLocked = false;
  if (ticketCinemaVideo) {
    ticketCinemaVideo.pause();
    try { ticketCinemaVideo.currentTime = 0; } catch (_) {}
  }
  if (ticketVideoOverlay) {
    ticketVideoOverlay.classList.remove("open");
    ticketVideoOverlay.setAttribute("aria-hidden", "true");
  }
  if (resumeBgAfterTicketVideo && state.audioEnabled) {
    const bg = getActiveBgMusic();
    bg.volume = CONFIG.musicaVolumen;
    bg.play().catch(() => {});
  }
  resumeBgAfterTicketVideo = false;
  updateAudioUI();
  goToScene(4, "black");
}

function playTicketCinematic() {
  if (!ticketCinemaVideo || !ticketVideoOverlay || !CONFIG.ticketVideoFuente) {
    goToScene(4, "black");
    return;
  }

  ticketVideoFinished = false;
  ticketVideoLocked = true;
  lastTicketVideoTime = 0;

  resumeBgAfterTicketVideo = state.audioEnabled && allBgMusics.some((m) => !m.paused);
  stopAllBgMusics();
  stopAllVoices();

  ticketCinemaVideo.src = CONFIG.ticketVideoFuente;
  ticketCinemaVideo.currentTime = 0;
  ticketCinemaVideo.muted = false;
  ticketCinemaVideo.volume = 1.0;
  ticketVideoOverlay.classList.add("open");
  ticketVideoOverlay.setAttribute("aria-hidden", "false");

  const playPromise = ticketCinemaVideo.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {
      finishTicketCinematic();
    });
  }
}

if (ticketCinemaVideo) {
  ticketCinemaVideo.addEventListener("timeupdate", () => {
    if (ticketVideoLocked && !ticketCinemaVideo.seeking) {
      lastTicketVideoTime = Math.max(lastTicketVideoTime, ticketCinemaVideo.currentTime);
    }
  });

  ticketCinemaVideo.addEventListener("seeking", () => {
    if (ticketVideoLocked && Math.abs(ticketCinemaVideo.currentTime - lastTicketVideoTime) > 0.35) {
      ticketCinemaVideo.currentTime = lastTicketVideoTime;
    }
  });

  ticketCinemaVideo.addEventListener("pause", () => {
    if (ticketVideoLocked && !ticketVideoFinished && !ticketCinemaVideo.ended) {
      ticketCinemaVideo.play().catch(() => {});
    }
  });

  ticketCinemaVideo.addEventListener("contextmenu", (e) => e.preventDefault());
  ticketCinemaVideo.addEventListener("ended", finishTicketCinematic);
  ticketCinemaVideo.addEventListener("error", finishTicketCinematic);
}

if (ticketVideoOverlay) {
  ticketVideoOverlay.addEventListener("contextmenu", (e) => e.preventDefault());
}

window.addEventListener("keydown", (e) => {
  if (!ticketVideoLocked) return;
  if (["Space", " ", "ArrowLeft", "ArrowRight", "MediaPlayPause", "k", "K", "j", "J", "l", "L"].includes(e.key)) {
    e.preventDefault();
  }
});

btnStartTransmission.addEventListener("click", () => {
  playSfx("braam");
  triggerCinemaCut("flare");
  spawnShockwave("verde");
  spawnBurst("verde", 28);
  introOverlay.classList.add("hidden");
  setupOverlay.classList.add("open");

  state.audioEnabled = true;
  const activeBg = getActiveBgMusic();
  activeBg.currentTime = 0;
  activeBg.volume = CONFIG.musicaVolumen;
  activeBg.play().catch(() => {});

  if (voiceDoomIntro && voiceDoomIntro.getAttribute("src")) {
    stopAllVoices();
    voiceDoomIntro.currentTime = 0;
    voiceDoomIntro.volume = CONFIG.vozVolumen;
    voiceDoomIntro.play().catch(() => {});
  }
  updateAudioUI();
});

btnConfirmSetup.addEventListener("click", () => {
  playSfx("armor");
  triggerHelmetShutter();
  spawnShockwave(CONFIG.tema);
  spawnBurst(CONFIG.tema, 32);
  setupOverlay.classList.remove("open");

  state.audioEnabled = true;
  const activeBg = getActiveBgMusic();
  if (activeBg.paused) activeBg.play().catch(() => {});

  stopAllVoices();
  const hudVoice = getActiveHudVoice();
  hudVoice.currentTime = 0;
  hudVoice.play().catch(() => {
    showToast("Revisa que los audios estén en la misma carpeta");
  });

  updateAudioUI();
  goToScene(0, null);
});