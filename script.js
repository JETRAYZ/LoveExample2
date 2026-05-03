// ==================== CONFIG ====================
const CORRECT_PASSWORD = "18112023";
const ANNIVERSARY_DATE = new Date(2023, 10, 18); // Nov 18, 2023

// Quiz questions - customize these!
const QUIZ_DATA = [
  {
    q: "วันที่เราเป็นแฟนกันคือวันที่เท่าไหร่?",
    opts: ["14 กุมภาพันธ์ 2023", "18 พฤศจิกายน 2023", "25 ธันวาคม 2023", "1 มกราคม 2024"],
    correct: 1
  },
  {
    q: "เค้าชอบกินอะไรที่สุด?",
    opts: ["ไก่ทอดกระเทียม", "ก๋วยเตี๋ยวเรือ", "ส้มตำ", "หมูกระทะ"],
    correct: 3
  },
  {
    q: "อะไรที่เค้ารักที่สุดเกี่ยวกับเธอ?",
    opts: ["พุง", "รอยยิ้ม", "เสียงหัวเราะ", "ทั้งหมดเลย"],
    correct: 3
  },
  {
    q: "เค้าอยากอยู่กับเธอนานแค่ไหน?",
    opts: ["1 ปี", "10 ปี", "100 ปี", "ตลอดไป"],
    correct: 3
  },
  {
    q: "สิ่งที่ทำให้เค้ามีความสุขที่สุดคืออะไร?",
    opts: ["ได้กินอาหารอร่อย", "ได้เที่ยว", "ได้อยู่กับเธอ", "ได้นอน"],
    correct: 2
  }
];

// ==================== LOCK SCREEN ====================
const lockScreen = document.getElementById('lockScreen');
const lockInput = document.getElementById('lockInput');
const lockBtn = document.getElementById('lockBtn');
const lockError = document.getElementById('lockError');

function unlock() {
  if (lockInput.value === CORRECT_PASSWORD) {
    lockScreen.classList.add('hidden');
    document.getElementById('mainNav').style.display = 'flex';
    const musicToggle = document.getElementById('musicToggle');
    if (musicToggle) musicToggle.style.display = 'flex';
    document.body.style.overflow = 'auto';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    initParticles();
    initScrollReveal();
    startCountdown();
    startQuiz();
  } else {
    lockError.style.display = 'block';
    lockInput.value = '';
    lockInput.focus();
    lockScreen.style.animation = 'shake .4s ease';
    setTimeout(() => lockScreen.style.animation = '', 400);
  }
}

lockBtn.addEventListener('click', unlock);
lockInput.addEventListener('keypress', e => { if (e.key === 'Enter') unlock(); });

// ==================== PARTICLES (FLOATING HEADS) ====================
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const particleCount = 15; // จำนวนหน้าแฟนที่ลอย

  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement('img');
    p.src = 'images/head.png'; // ชื่อไฟล์รูปหน้าแฟน
    p.classList.add('particle-head');

    // สุ่มขนาด, ตำแหน่ง, และความเร็ว
    const size = Math.random() * 40 + 50; // ขนาด 50px ถึง 90px
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 15; // 15s ถึง 30s
    const delay = Math.random() * 10;

    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${left}vw`;
    p.style.bottom = `-100px`;
    p.style.animationDuration = `${duration}s`;
    p.style.animationDelay = `${delay}s`;

    // สุ่มทิศทางการหมุนซ้ายขวา
    const rotateDir = Math.random() > 0.5 ? 1 : -1;
    p.style.setProperty('--rot', `${rotateDir * (Math.random() * 45 + 15)}deg`);

    // จัดการกรณีหารูปไม่เจอ ให้ใช้รูปหัวใจแทนชั่วคราว
    p.onerror = function () {
      this.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23ff4081" stroke="%23ff4081"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>';
      this.style.opacity = '0.5';
    };

    container.appendChild(p);
  }
}

// ==================== COUNTDOWN ====================
function startCountdown() {
  function update() {
    const now = new Date();
    const diff = now - ANNIVERSARY_DATE;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('cDays').textContent = days;
    document.getElementById('cHours').textContent = hours;
    document.getElementById('cMins').textContent = mins;
    document.getElementById('cSecs').textContent = secs;

    const mini = document.getElementById('countdownMini');
    if (mini) mini.textContent = `${days} วัน ${hours} ชั่วโมง ที่เราอยู่ด้วยกัน 💕`;
  }
  update();
  setInterval(update, 1000);
}

// ==================== SCROLL REVEAL ====================
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Polaroid items
  const polaroidObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        polaroidObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.polaroid').forEach((el, i) => {
    el.style.animationDelay = (i * 0.7) + 's';
    polaroidObserver.observe(el);
  });
}

// ==================== LIGHTBOX ====================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

function openLightbox(card) {
  const img = card.querySelector('img');
  if (img && img.style.display !== 'none') {
    lightboxImg.src = img.src;
    lightbox.classList.add('show');
  }
}

lightbox.addEventListener('click', () => lightbox.classList.remove('show'));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') lightbox.classList.remove('show');
});

// ==================== NAV HIGHLIGHT ====================
const navLinks = document.querySelectorAll('.nav a');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 150;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
});

// ==================== QUIZ ====================
let quizIndex = 0;
let quizScore = 0;

function startQuiz() {
  quizIndex = 0;
  quizScore = 0;
  document.getElementById('quizResult').style.display = 'none';
  document.getElementById('quizRestart').style.display = 'none';
  showQuestion();
}

function showQuestion() {
  const q = QUIZ_DATA[quizIndex];
  const progress = document.getElementById('quizProgress');
  const question = document.getElementById('quizQuestion');
  const options = document.getElementById('quizOptions');

  // Progress dots
  progress.innerHTML = '';
  QUIZ_DATA.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('quiz-dot');
    if (i < quizIndex) dot.classList.add('done');
    if (i === quizIndex) dot.classList.add('current');
    progress.appendChild(dot);
  });

  question.textContent = q.q;
  options.innerHTML = '';

  q.opts.forEach((opt, i) => {
    const btn = document.createElement('div');
    btn.classList.add('quiz-opt');
    btn.textContent = opt;
    btn.addEventListener('click', () => selectAnswer(i, btn));
    options.appendChild(btn);
  });
}

function selectAnswer(idx, btn) {
  const q = QUIZ_DATA[quizIndex];
  const allOpts = document.querySelectorAll('.quiz-opt');

  // Disable all
  allOpts.forEach(o => o.style.pointerEvents = 'none');

  if (idx === q.correct) {
    btn.classList.add('correct');
    quizScore++;
  } else {
    btn.classList.add('wrong');
    allOpts[q.correct].classList.add('correct');
  }

  setTimeout(() => {
    quizIndex++;
    if (quizIndex < QUIZ_DATA.length) {
      showQuestion();
    } else {
      showResult();
    }
  }, 1200);
}

function showResult() {
  document.getElementById('quizQuestion').textContent = '';
  document.getElementById('quizOptions').innerHTML = '';
  document.getElementById('quizProgress').innerHTML = '';

  const result = document.getElementById('quizResult');
  const pct = Math.round((quizScore / QUIZ_DATA.length) * 100);
  let msg = '';

  if (pct === 100) msg = `ได้ ${quizScore}/${QUIZ_DATA.length} คะแนนเต็ม! เธอรู้จักเราดีที่สุดเลย!`;
  else if (pct >= 60) msg = `ได้ ${quizScore}/${QUIZ_DATA.length} คะแนน! เก่งมากเลย~`;
  else msg = `ได้ ${quizScore}/${QUIZ_DATA.length} คะแนน... ต้องจำเค้าให้มากกว่านี้นะ!`;

  result.textContent = msg;
  result.style.display = 'block';
  document.getElementById('quizRestart').style.display = 'inline-block';
}

// ==================== MEGA HEART ====================
const megaHeart = document.getElementById('megaHeart');
let heartFilled = false;

megaHeart.addEventListener('click', () => {
  const icon = megaHeart.querySelector('svg');
  if (!heartFilled) {
    if (icon) {
      icon.classList.add('filled');
      icon.style.fill = 'var(--accent-light)';
      icon.style.stroke = 'var(--accent-light)';
    }
    heartFilled = true;

    const container = document.getElementById('particles');
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const p = document.createElement('div');
        p.classList.add('particle-orb');
        p.style.left = (40 + Math.random() * 20) + 'vw';
        p.style.bottom = '-20px';
        const size = (Math.random() * 12 + 6) + 'px';
        p.style.width = size;
        p.style.height = size;
        const dur = Math.random() * 4 + 4;
        p.style.animationDuration = dur + 's';
        container.appendChild(p);
        setTimeout(() => p.remove(), dur * 1000);
      }, Math.random() * 800);
    }
  } else {
    if (icon) {
      icon.classList.remove('filled');
      icon.style.fill = 'none';
      icon.style.stroke = 'currentColor';
    }
    heartFilled = false;
  }
});

// ==================== ENVELOPE & LETTER ====================
const envContainer = document.getElementById('envContainer');
const letterBody = document.getElementById('letterBody');
const signOff = document.getElementById('signOff');

const rawText = "เค้าอยากให้เธออยู่กับเค้าไปนานๆ|ขอบคุณที่เธอเป็นเธอนะ แล้วก็ขอบคุณที่ให้เค้าเป็นส่วนหนึ่งของการเดินทางที่สวยงามของเธอ|รักเธอนะมากกว่าคำพูดใดๆ และมากกว่าที่หน้านี้จะแสดงได้อีก รักเธอที่สุดในโลกกกก";
let typeWriterTriggered = false;

if (envContainer) {
  envContainer.addEventListener('click', function () {
    this.classList.toggle('open');
    if (this.classList.contains('open') && !typeWriterTriggered) {
      typeWriterTriggered = true;
      letterBody.innerHTML = '';

      setTimeout(() => {
        let i = 0;
        function type() {
          if (i < rawText.length) {
            if (rawText.charAt(i) === '|') {
              letterBody.innerHTML += '<br><br>';
            } else {
              letterBody.innerHTML += rawText.charAt(i);
            }
            i++;
            const envLetter = document.querySelector('.env-letter');
            envLetter.scrollTop = envLetter.scrollHeight;
            setTimeout(type, 50); // Typing speed
          } else {
            signOff.style.opacity = '1';
          }
        }
        type();
      }, 1300); // Wait 1.3s for envelope to slide out
    }
  });

  // 3D Hover Tilt
  envContainer.addEventListener('mousemove', (e) => {
    if (envContainer.classList.contains('open')) {
      envContainer.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
      return;
    }
    const rect = envContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xRotation = ((y - rect.height / 2) / rect.height) * -20;
    const yRotation = ((x - rect.width / 2) / rect.width) * 20;
    envContainer.style.transform = `perspective(1000px) rotateX(${xRotation}deg) rotateY(${yRotation}deg) scale(1.02)`;
  });

  envContainer.addEventListener('mouseleave', () => {
    if (!envContainer.classList.contains('open')) {
      envContainer.style.transform = '';
    }
  });
}
// ==================== MUSIC TOGGLE (visual only) ====================
const musicToggle = document.getElementById('musicToggle');
let musicPlaying = false;

musicToggle.addEventListener('click', () => {
  musicPlaying = !musicPlaying;
  musicToggle.classList.toggle('playing', musicPlaying);
});

// ==================== SMOOTH NAV ====================
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ==================== CSS SHAKE KEYFRAME (injected) ====================
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-10px); }
  40% { transform: translateX(10px); }
  60% { transform: translateX(-6px); }
  80% { transform: translateX(6px); }
}`;
document.head.appendChild(shakeStyle);

// ==================== ENVELOPE BURST ====================
document.addEventListener('DOMContentLoaded', () => {
  const envContainer = document.querySelector('.env-container');
  if (envContainer) {
    envContainer.addEventListener('click', function (e) {
      if (this.classList.contains('open')) {
        for (let i = 0; i < 20; i++) {
          setTimeout(() => {
            const p = document.createElement('div');
            p.innerHTML = '<i data-lucide="heart" style="fill: #e53935; stroke: #e53935;"></i>';
            p.style.position = 'fixed';

            // Get envelope rect to spawn from its center
            const rect = this.getBoundingClientRect();
            const startX = rect.left + rect.width / 2;
            const startY = rect.top + rect.height / 2;

            p.style.left = startX + 'px';
            p.style.top = startY + 'px';
            p.style.fontSize = (Math.random() * 15 + 15) + 'px';
            p.style.pointerEvents = 'none';
            p.style.zIndex = '9999';

            const angle = Math.random() * Math.PI * 2;
            const velocity = 80 + Math.random() * 120;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity - 150; // Bias upwards

            p.style.transition = 'transform 1.5s cubic-bezier(0.1, 0.8, 0.2, 1), opacity 1.5s';
            p.style.transform = `translate(-50%, -50%) scale(0)`;
            p.style.opacity = '1';

            document.body.appendChild(p);
            lucide.createIcons({ root: p });

            // Reflow
            p.getBoundingClientRect();
            p.style.transform = `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(${Math.random() + 0.8}) rotate(${Math.random() * 60 - 30}deg)`;
            p.style.opacity = '0';

            setTimeout(() => p.remove(), 1500);
          }, i * 30);
        }
      }
    });
  }
});
