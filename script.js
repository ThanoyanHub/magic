/* ==========================================================
   Rose · Butter · Lavender — Love Proposal
   Vanilla JS only. No frameworks, no build step.
   ========================================================== */

(function () {
  'use strict';

  /* ---------------------------------------------------------
     Elements
  --------------------------------------------------------- */
  const screenName = document.getElementById('screen-name');
  const screenProposal = document.getElementById('screen-proposal');
  const screenFinal = document.getElementById('screen-final');
  const sayHiBtn = document.getElementById('say-hi-btn');

  const nameSlot = document.getElementById('name-slot');
  const dodgeArena = document.getElementById('dodge-arena');
  const proposalCard = document.getElementById('proposal-card');
  const yesBtn = document.getElementById('yes-btn');
  const noBtn = document.getElementById('no-btn');

  const finalName = document.getElementById('final-name');

  const userName = 'Yanomahh';
  let noDodgeCount = 0;
  let lastDodgeTime = 0;
  const NO_BUTTON_SENSITIVITY = 115;
  sayHiBtn.addEventListener('click', () => {
    nameSlot.textContent = userName;
    goToScreen(screenProposal);
    // Arena is now visible, so we can measure real positions.
    requestAnimationFrame(initNoButton);
  });

  /* ---------------------------------------------------------
     Screen transitions
  --------------------------------------------------------- */
  function goToScreen(target) {
    [screenName, screenProposal, screenFinal].forEach((s) => {
      if (s === target) {
        s.classList.remove('hidden');
        s.classList.remove('screen');
        // retrigger animation
        void s.offsetWidth;
        s.classList.add('screen');
      } else {
        s.classList.add('hidden');
      }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------------------------------------------------------
     Screen 2 → The shy "No" button
  --------------------------------------------------------- */
  function initNoButton() {
    const arenaRect = dodgeArena.getBoundingClientRect();
    const cardRect = proposalCard.getBoundingClientRect();
    const yesRect = yesBtn.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    const gap = 20;
    const groupWidth = yesRect.width + gap + btnRect.width;
    const startLeft = Math.max((arenaRect.width - groupWidth) / 2, 4);
    const startTop = Math.max((arenaRect.height - btnRect.height) / 2, 4);

    yesBtn.style.position = 'absolute';
    yesBtn.style.margin = '0';
    yesBtn.style.left = `${startLeft}px`;
    yesBtn.style.top = `${startTop}px`;

    // Move No into the card so its absolute position is constrained by the card.
    if (noBtn.parentElement !== proposalCard) proposalCard.appendChild(noBtn);
    noBtn.style.position = 'absolute';
    noBtn.style.margin = '0';
    noBtn.style.zIndex = '20';
    noBtn.style.left = `${arenaRect.left - cardRect.left + startLeft + yesRect.width + gap}px`;
    noBtn.style.top = `${arenaRect.top - cardRect.top + startTop}px`;
  }

  function dodgeNoButton() {
    const cardRect = proposalCard.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    const padding = 14;

    const minLeft = padding;
    const maxLeft = Math.max(cardRect.width - btnRect.width - padding, minLeft);
    const minTop = padding;
    const maxTop = Math.max(cardRect.height - btnRect.height - padding, minTop);

    const newLeft = minLeft + Math.random() * (maxLeft - minLeft);
    const newTop = minTop + Math.random() * (maxTop - minTop);

    noBtn.style.left = `${newLeft}px`;
    noBtn.style.top = `${newTop}px`;

    noDodgeCount += 1;
    growYesButton();
  }

  function growYesButton() {
    const scale = Math.min(1 + noDodgeCount * 0.04, 1.35);
    yesBtn.style.transform = `scale(${scale})`;
  }

  // Mouse users: the button flees as the cursor approaches.
  noBtn.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') dodgeNoButton();
  });

  // Make the button run before the cursor reaches it.
  proposalCard.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || Date.now() - lastDodgeTime < 180) return;

    const rect = noBtn.getBoundingClientRect();
    const closestX = Math.max(rect.left, Math.min(e.clientX, rect.right));
    const closestY = Math.max(rect.top, Math.min(e.clientY, rect.bottom));
    const distance = Math.hypot(e.clientX - closestX, e.clientY - closestY);

    if (distance <= NO_BUTTON_SENSITIVITY) {
      lastDodgeTime = Date.now();
      dodgeNoButton();
    }
  });

  // Touch users: it flees the instant a finger lands nearby.
  noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    dodgeNoButton();
  }, { passive: false });

  // Keyboard users: focusing it (Tab) sends it running too.
  noBtn.addEventListener('focus', () => {
    dodgeNoButton();
  });

  // Absolute last line of defense: even a successful "click"
  // never confirms "no" — it just dodges again.
  noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    dodgeNoButton();
  });

  window.addEventListener('resize', () => {
    if (!screenProposal.classList.contains('hidden')) {
      initNoButton();
    }
  });

  /* ---------------------------------------------------------
     Screen 2 → "Yes"
  --------------------------------------------------------- */
  yesBtn.addEventListener('click', () => {
    finalName.textContent = `${userName}, you just made me the happiest person alive.`;
    goToScreen(screenFinal);
    launchPetalBurst();
  });

  /* ---------------------------------------------------------
     Ambient petal field (rose / butter / lavender)
  --------------------------------------------------------- */
  const petalField = document.getElementById('petal-field');
  const petalColors = ['petal--rose', 'petal--butter', 'petal--lavender'];
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  function spawnPetal() {
    const petal = document.createElement('div');
    const size = 8 + Math.random() * 10;
    const startLeft = Math.random() * 100;
    const duration = 9 + Math.random() * 8;
    const delay = Math.random() * 6;
    const driftX = (Math.random() - 0.5) * 160;

    petal.className = `petal ${petalColors[Math.floor(Math.random() * petalColors.length)]}`;
    petal.style.left = `${startLeft}vw`;
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${delay}s`;
    petal.style.setProperty('--drift-x', `${driftX}px`);

    petalField.appendChild(petal);
  }

  if (!prefersReducedMotion) {
    const PETAL_COUNT = window.innerWidth < 640 ? 14 : 24;
    for (let i = 0; i < PETAL_COUNT; i += 1) spawnPetal();
  }

  function launchPetalBurst() {
    if (prefersReducedMotion) return;
    for (let i = 0; i < 16; i += 1) {
      setTimeout(spawnPetal, i * 60);
    }
  }
})();
