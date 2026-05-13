/* ═══════════════════════════════════════════════════════════
   CHIIKAWA WORLD — main.js
   Intro animation · Sidebar · Modals · Scroll · Reveals
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────────────────────────
   📦 CHARACTER DATA
   ────────────────────────────────────────────────────────── */
const CHARACTERS = [
  {
    id: 'chiikawa',
    name: 'Chiikawa',
    gif: 'chiikawa.gif',
    shortDesc: 'Tiny, adorable, and deeply emotional. The cutest protagonist ever.',
    badge: 'Main Character',
    cardAccent: '#ffb3c6',
    cardAccent2: '#ffd6c0',
    bgGrad: 'linear-gradient(135deg,#ffe0ea,#ffd6c0)',
    tags: [
      { text: 'Main Character', color: '#ffe0ea', text_color: '#d45a7a' },
      { text: 'Sensitive', color: '#ffd6c0', text_color: '#b0561a' },
      { text: 'Hardworking', color: '#e3faf0', text_color: '#2a7a5a' },
    ],
    personality: 'Chiikawa is incredibly sensitive and sweet. He cries easily from both happiness and sadness. He works hard even when things do not go well. He deeply loves his friends.',
    food: '🍡 Dango (sweet rice dumplings). Loves Japanese sweets.',
    facts: [
      'His name comes from "chiisai kawaii" (small and cute).',
      'He works many different jobs to survive.',
      'He has hilariously dramatic reactions when scared.',
      'He became extremely popular in Japan as a mascot.',
    ],
    debut: 'January 2020 on Twitter/X, created by Nagano.',
    quotes: [
      'うわあああん！ (Bwaaaah!)',
      'がんばる！ (I’ll do my best!)',
    ],
  },

  {
    id: 'hachiware',
    name: 'Hachiware',
    gif: 'hachiware.gif',
    shortDesc: 'Striped cat with a forehead mark. Brave and loyal.',
    badge: 'Best Friend',
    cardAccent: '#b8dcf0',
    cardAccent2: '#d4b8f0',
    bgGrad: 'linear-gradient(135deg,#e0f2fc,#ede3fa)',
    tags: [
      { text: 'Loyal', color: '#e0f2fc', text_color: '#1a5a8a' },
      { text: 'Brave', color: '#ede3fa', text_color: '#6a2a9a' },
      { text: 'Curious', color: '#e3faf0', text_color: '#2a7a5a' },
    ],
    personality: 'Hachiware is brave, loyal, and always ready to help Chiikawa. He is very curious about the world and sometimes acts before thinking. He is the type of friend who always stays by your side.',
    food: '🍜 Ramen. Loves warm and hearty meals.',
    facts: [
      'The stripe on his forehead (八割れ) gives him his name.',
      'He is physically stronger than Chiikawa.',
      'He loves exploring new places.',
      'His accidental humor is incredibly funny.',
    ],
    debut: 'January 2020, appearing alongside Chiikawa from the start.',
    quotes: [
      'やった！ (I did it!)',
      'いくよ！ (Let’s go!)',
    ],
  },

  {
    id: 'usagi',
    name: 'Usagi',
    gif: 'usagi.gif',
    shortDesc: 'Mysterious rabbit. Unpredictable and absurdly charismatic.',
    badge: 'GOAT',
    cardAccent: '#fffeb0',
    cardAccent2: '#ff9be4',
    bgGrad: 'linear-gradient(135deg,#ffe0ea,#ede3fa)',
    tags: [
      { text: 'Mysterious', color: '#d5f3c6', text_color: '#8fb37e' },
      { text: 'Charismatic', color: '#ffe0ea', text_color: '#d45a7a' },
      { text: 'Unpredictable', color: '#fff0a0', text_color: '#8a7a00' },
    ],
    personality: 'Usagi is the most enigmatic character. Nobody truly knows what he is thinking. He can be adorable and terrifying at the same time. His chaotic energy somehow feels charming. He even surpassed the protagonist in popularity.',
    food: '🍰 Cakes and sweets. Has elite dessert taste.',
    facts: [
      'Became the most popular character in the series.',
      'His facial expression almost never changes.',
      'Appears when least expected.',
      'Has mysterious abilities nobody fully understands.',
    ],
    debut: 'Appeared early in the manga and instantly became a fan favorite.',
    quotes: [
      '…',
      '(UNA)',
    ],
  },

  {
    id: 'kurimanju',
    name: 'Kurimanjuu',
    gif: 'Kurimanjuu.gif',
    shortDesc: 'Tiny chestnut mochi creature. Soft and lovable.',
    badge: 'Alcohol Lover',
    cardAccent: '#ffd6c0',
    cardAccent2: '#fff0a0',
    bgGrad: 'linear-gradient(135deg,#ffd6c0,#fff0a0)',
    tags: [
      { text: 'Alcohol Lover', color: '#ffd6c0', text_color: '#b0561a' },
      { text: 'Quiet', color: '#e3faf0', text_color: '#2a7a5a' },
    ],
    personality: 'Kurimanjuu is calm, soft, and almost always eating. Whenever he likes a meal, he makes the exact same face. Everybody enjoys eating with him.',
    food: '🌰 Chestnuts. His body is literally chestnut mochi.',
    facts: [
      'His name comes from "kuri manjuu" (chestnut mochi).',
    ],
    debut: 'Appears in early manga chapters.',
    quotes: [
      '……あーっ！ (AAAH!)',
    ],
  },

  {
    id: 'momonga',
    name: 'Momonga',
    gif: 'momonga.gif',
    shortDesc: 'Tiny flying squirrel who loves attention.',
    badge: 'Annoying',
    cardAccent: '#b8f0d4',
    cardAccent2: '#b8dcf0',
    bgGrad: 'linear-gradient(135deg,#e3faf0,#e0f2fc)',
    tags: [
      { text: 'Pick Me', color: '#e3faf0', text_color: '#2a7a5a' },
      { text: 'Free Spirit', color: '#e0f2fc', text_color: '#1a5a8a' },
    ],
    personality: 'Momonga is an extremely clingy flying squirrel. At one point, she even made Chiikawa cry.',
    food: '🌰 Acorns and nuts. Certified squirrel cuisine.',
    facts: [
      'Can glide long distances using her membrane.',
      'Absolutely loves attention.',
      'Secretly admires Hachiware’s bravery.',
    ],
    debut: 'Appears during adventure arcs in the manga.',
    quotes: [
      'あ、あの… (U-um...)',
    ],
  },

  {
    id: 'rakko',
    name: 'Rakko-san',
    gif: 'rakko.gif',
    shortDesc: 'Adorable and mysterious otter. Loves combat.',
    badge: '+1000 Aura',
    cardAccent: '#ffd6c0',
    cardAccent2: '#292121',
    bgGrad: 'linear-gradient(135deg,#ffd6c0,#e0f2fc)',
    tags: [
      { text: 'Sleepy', color: '#e0f2fc', text_color: '#1a5a8a' },
      { text: 'Adorable', color: '#ffe0ea', text_color: '#d45a7a' },
    ],
    personality: 'Rakko-san feels like an ancient warrior. He is unbelievably soft and adorable. His calm and mysterious presence gives him legendary aura.',
    food: '🐟 Fish and seafood. Loves eating while floating in water.',
    facts: [
      'Always floats on his back in the water.',
      'His eyes are almost always half-closed.',
      'Appears in calm moments to train the protagonists.',
    ],
    debut: 'Summer and ocean-themed manga episodes.',
    quotes: [
      'すやすや… (Zzzz...)',
    ],
  },

  {
    id: 'shisa',
    name: 'Shisa',
    gif: 'shisa.gif',
    shortDesc: 'Mythical lion-dog creature. A natural guardian.',
    badge: 'Guardian',
    cardAccent: '#fff0a0',
    cardAccent2: '#ffd6c0',
    bgGrad: 'linear-gradient(135deg,#fff0a0,#ffd6c0)',
    tags: [
      { text: 'Guardian', color: '#fff0a0', text_color: '#8a7a00' },
      { text: 'Strong', color: '#ffd6c0', text_color: '#b0561a' },
    ],
    personality: 'Shisa is inspired by Okinawan guardian spirits. Protective by nature and serious about his role, though he still has adorable moments.',
    food: '🍖 Meat. Needs tons of energy to protect everyone.',
    facts: [
      'Shisa are protective creatures from Japanese mythology.',
      'One of the most visually intimidating characters.',
      'Has unwavering loyalty.',
    ],
    debut: 'Special mythology-themed manga arcs.',
    quotes: [
      '守る！ (I will protect you!)',
    ],
  },

  {
    id: 'kani',
    name: 'Kani-chan',
    emoji: '🦀',
    shortDesc: '(Still not animated yet) Tiny expressive crab constantly moving around.',
    badge: 'Energetic',
    cardAccent: '#ffb3c6',
    cardAccent2: '#fff0a0',
    bgGrad: 'linear-gradient(135deg,#ffe0ea,#fff0a0)',
    tags: [
      { text: 'Energetic', color: '#ffe0ea', text_color: '#d45a7a' },
      { text: 'Expressive', color: '#fff0a0', text_color: '#8a7a00' },
    ],
    personality: 'Kani-chan is always moving sideways with endless energy. Her emotions are incredibly expressive through her claws. Being around her is never boring.',
    food: '🌊 Seaweed and ocean snacks. Eats while walking sideways.',
    facts: [
      'Walks sideways like every crab.',
      'Her claws reflect her emotions.',
      'She gave claw-themed hats to the protagonists.',
    ],
    debut: 'Coming soon.',
    quotes: [
      'ガシガシ！ (Snip snip!)',
    ],
  },
];

/* ──────────────────────────────────────────────────────────
   🎬 INTRO ANIMATION
   ────────────────────────────────────────────────────────── */
(function initIntro() {
  const intro = document.getElementById('intro-screen');
  if (!intro) return;

  document.body.style.overflow = 'hidden';

  setTimeout(() => {
    intro.classList.add('hide');
    document.body.style.overflow = '';

    intro.addEventListener('transitionend', () => {
      intro.remove();
      observeReveal();
    }, { once: true });
  }, 3200);
})();

/* ──────────────────────────────────────────────────────────
   🍔 SIDEBAR
   ────────────────────────────────────────────────────────── */
const hamburgerBtn = document.getElementById('hamburger-btn');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebar-overlay');
const sidebarClose = document.getElementById('sidebar-close');
const sidebarNav = document.getElementById('sidebar-nav');

function openSidebar() {
  sidebar.classList.add('open');
  sidebarOverlay.classList.add('active');
  sidebarOverlay.removeAttribute('aria-hidden');
  hamburgerBtn.classList.add('open');
  hamburgerBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  sidebar.focus();
}

function closeSidebar() {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('active');
  sidebarOverlay.setAttribute('aria-hidden', 'true');
  hamburgerBtn.classList.remove('open');
  hamburgerBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

hamburgerBtn.addEventListener('click', () => {
  if (sidebar.classList.contains('open')) closeSidebar();
  else openSidebar();
});

sidebarClose.addEventListener('click', closeSidebar);
sidebarOverlay.addEventListener('click', closeSidebar);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (sidebar.classList.contains('open')) closeSidebar();
    if (modalOverlay.classList.contains('active')) closeModal();
  }
});

/* ──────────────────────────────────────────────────────────
   📋 BUILD SIDEBAR NAV ITEMS
   ────────────────────────────────────────────────────────── */
function buildSidebarNav() {
  sidebarNav.innerHTML = '';

  CHARACTERS.forEach(char => {
    const a = document.createElement('a');

    a.href = `#${char.id}`;
    a.className = 'sidebar-item scroll-link';
    a.setAttribute('aria-label', `Go to ${char.name}`);

    a.innerHTML = `
      <div class="sidebar-avatar">
        ${
          char.gif
            ? `<img src="${char.gif}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" alt="${char.name}"/>`
            : char.emoji
        }
      </div>
      <span class="sidebar-name">${char.name}</span>
    `;

    a.addEventListener('click', () => {
      closeSidebar();
    });

    sidebarNav.appendChild(a);
  });
}

/* ──────────────────────────────────────────────────────────
   🐾 BUILD CHARACTER CARDS
   ────────────────────────────────────────────────────────── */
function buildCharacterCards() {
  const grid = document.getElementById('characters-grid');
  if (!grid) return;

  CHARACTERS.forEach((char, i) => {
    const section = document.createElement('section');

    section.id = char.id;
    section.className = 'char-card reveal';

    section.style.setProperty('--card-accent', char.cardAccent);
    section.style.setProperty('--card-accent2', char.cardAccent2);
    section.style.transitionDelay = `${(i % 4) * 0.08}s`;

    section.setAttribute('role', 'button');
    section.setAttribute('tabindex', '0');
    section.setAttribute('aria-label', `View details for ${char.name}`);

    section.innerHTML = `
      ${
        char.gif
          ? `<img src="${char.gif}" class="char-emoji" alt="${char.name}"/>`
          : `<span class="char-emoji">${char.emoji}</span>`
      }

      <h3 class="char-name">${char.name}</h3>
      <p class="char-desc">${char.shortDesc}</p>
      <span class="char-badge">${char.badge}</span>
    `;

    section.addEventListener('click', () => openModal(char));

    section.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(char);
      }
    });

    grid.appendChild(section);
  });
}

/* ──────────────────────────────────────────────────────────
   🪟 MODAL
   ────────────────────────────────────────────────────────── */
const modalOverlay = document.getElementById('modal-overlay');
const modalBox = document.getElementById('modal-box');
const modalClose = document.getElementById('modal-close');
const modalImgChar = document.getElementById('modal-img-char');
const modalName = document.getElementById('modal-name');
const modalTags = document.getElementById('modal-tags');
const modalPersonality = document.getElementById('modal-personality');
const modalFood = document.getElementById('modal-food');
const modalFacts = document.getElementById('modal-facts');
const modalDebut = document.getElementById('modal-debut');
const modalQuotes = document.getElementById('modal-quotes');
const modalImgWrap = document.getElementById('modal-img-wrap');

let isModalOpen = false;

function openModal(char) {
  if (isModalOpen) return;

  isModalOpen = true;

  modalImgChar.textContent = char.emoji;
  modalImgWrap.style.background = char.bgGrad;
  modalName.textContent = char.name;

  modalTags.innerHTML = char.tags.map(tag =>
    `<span class="modal-tag" style="background:${tag.color};color:${tag.text_color}">
      ${tag.text}
    </span>`
  ).join('');

  document.querySelectorAll('.modal-section').forEach(section => {
    section.style.borderLeftColor = char.cardAccent;
  });

  modalPersonality.textContent = char.personality;
  modalFood.textContent = char.food;
  modalDebut.textContent = char.debut;

  modalFacts.innerHTML = char.facts
    .map(fact => `<li>${fact}</li>`)
    .join('');

  modalQuotes.innerHTML = char.quotes
    .map(quote => `<div class="modal-quote">${quote}</div>`)
    .join('');

  modalOverlay.classList.add('active');
  modalOverlay.removeAttribute('aria-hidden');

  document.body.style.overflow = 'hidden';

  modalBox.scrollTop = 0;

  setTimeout(() => modalClose.focus(), 100);
}

function closeModal() {
  if (!isModalOpen) return;

  isModalOpen = false;

  modalOverlay.classList.remove('active');
  modalOverlay.setAttribute('aria-hidden', 'true');

  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

/* ──────────────────────────────────────────────────────────
   🌿 SCROLL REVEAL
   ────────────────────────────────────────────────────────── */
let revealObserver;

function observeReveal() {
  const elements = document.querySelectorAll('.reveal');

  if (!elements.length) return;

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => revealObserver.observe(el));
}

/* ──────────────────────────────────────────────────────────
   🔗 SMOOTH SCROLL
   ────────────────────────────────────────────────────────── */
function initSmoothScroll() {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('.scroll-link');

    if (!link) return;

    const href = link.getAttribute('href');

    if (!href || !href.startsWith('#')) return;

    const target = document.querySelector(href);

    if (!target) return;

    e.preventDefault();

    const top =
      target.getBoundingClientRect().top +
      window.scrollY -
      80;

    window.scrollTo({
      top,
      behavior: 'smooth'
    });
  });
}

/* ──────────────────────────────────────────────────────────
   🚀 INIT
   ────────────────────────────────────────────────────────── */
function init() {
  buildSidebarNav();
  buildCharacterCards();
  initSmoothScroll();

  const intro = document.getElementById('intro-screen');

  if (!intro) observeReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}