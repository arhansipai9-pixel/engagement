/* ═══════════════════════════════════════════════
   RING CEREMONY — script.js
   Arhan & Salomi · June 07, 2026
════════════════════════════════════════════════ */

/* ─────────────────────────────────────
   1. CURSOR SPARKLE TRAIL
───────────────────────────────────── */
(function initCursorTrail() {
  const canvas = document.getElementById('cursor-canvas');
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  const particles = [];

  window.addEventListener('resize', () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });

  const GOLD_COLORS = ['#f0d080', '#c9a84c', '#f7e9b7', '#fff0a0', '#e8c060', '#ffffff'];

  let mouseX = -200, mouseY = -200;
  window.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    for (let i = 0; i < 3; i++) {
      particles.push({
        x: mouseX + (Math.random() - 0.5) * 10,
        y: mouseY + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2 - 1.5,
        r: Math.random() * 4 + 2,
        alpha: 1,
        decay: Math.random() * 0.02 + 0.015,
        color: GOLD_COLORS[Math.floor(Math.random() * GOLD_COLORS.length)],
        shape: Math.random() > 0.5 ? 'star' : 'circle'
      });
    }
  });

  function drawStar(ctx, x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
      const innerAngle = angle + (2 * Math.PI) / 10;
      if (i === 0) ctx.moveTo(x + r * Math.cos(angle), y + r * Math.sin(angle));
      else ctx.lineTo(x + r * Math.cos(angle), y + r * Math.sin(angle));
      ctx.lineTo(x + (r * 0.4) * Math.cos(innerAngle), y + (r * 0.4) * Math.sin(innerAngle));
    }
    ctx.closePath();
    ctx.fill();
  }

  function animateCursor() {
    ctx.clearRect(0, 0, W, H);

    // Custom cursor dot
    ctx.beginPath();
    ctx.arc(mouseX, mouseY, 6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(201,168,76,0.9)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(mouseX, mouseY, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.alpha -= p.decay;
      if (p.alpha <= 0) { particles.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      if (p.shape === 'star') {
        drawStar(ctx, p.x, p.y, p.r);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
})();

/* ─────────────────────────────────────
   2. HERO CANVAS — PARTICLE BURST
───────────────────────────────────── */
(function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas.getContext('2d');
  let W, H;
  const stars = [];
  const GOLD = ['rgba(201,168,76,', 'rgba(240,208,128,', 'rgba(247,233,183,', 'rgba(255,240,160,'];

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 120; i++) {
    stars.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2 + 0.5,
      alpha: Math.random() * 0.7 + 0.1,
      speed: Math.random() * 0.3 + 0.05,
      twinkle: Math.random() * Math.PI * 2
    });
  }

  // Ring burst particles
  const burst = [];
  function triggerBurst() {
    for (let i = 0; i < 60; i++) {
      const angle = (i / 60) * Math.PI * 2;
      const speed = Math.random() * 3 + 1;
      burst.push({
        x: W / 2, y: H / 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: Math.random() * 4 + 2,
        alpha: 1,
        decay: 0.012,
        color: GOLD[Math.floor(Math.random() * GOLD.length)]
      });
    }
  }
  setTimeout(triggerBurst, 800);
  setInterval(triggerBurst, 6000);

  function animateHero() {
    ctx.clearRect(0, 0, W, H);

    // Stars
    stars.forEach(s => {
      s.twinkle += 0.02;
      const a = s.alpha * (0.6 + 0.4 * Math.sin(s.twinkle));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(247,233,183,${a})`;
      ctx.fill();
      s.y -= s.speed;
      if (s.y < -5) { s.y = H + 5; s.x = Math.random() * W; }
    });

    // Burst
    for (let i = burst.length - 1; i >= 0; i--) {
      const p = burst[i];
      p.x += p.vx; p.y += p.vy;
      p.vx *= 0.97; p.vy *= 0.97;
      p.alpha -= p.decay;
      if (p.alpha <= 0) { burst.splice(i, 1); continue; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * p.alpha, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();
    }

    requestAnimationFrame(animateHero);
  }
  animateHero();
})();

/* ─────────────────────────────────────
   3. COUNTDOWN TIMER
───────────────────────────────────── */
(function initCountdown() {
  const target = new Date('2026-06-07T17:00:00');

  function pad(n) { return String(n).padStart(2, '0'); }

  function update() {
    const now = new Date();
    const diff = Math.max(0, target - now);
    const days    = Math.floor(diff / 86400000);
    const hours   = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    const d = pad(days), h = pad(hours), m = pad(minutes), s = pad(seconds);
    document.getElementById('days-tens').textContent  = d[0];
    document.getElementById('days-ones').textContent  = d[1];
    document.getElementById('hours-tens').textContent = h[0];
    document.getElementById('hours-ones').textContent = h[1];
    document.getElementById('mins-tens').textContent  = m[0];
    document.getElementById('mins-ones').textContent  = m[1];
    document.getElementById('secs-tens').textContent  = s[0];
    document.getElementById('secs-ones').textContent  = s[1];

    // Pulse seconds card
    const secCard = document.getElementById('seconds-unit').querySelector('.flip-card');
    secCard.style.transform = 'scale(1.04)';
    setTimeout(() => secCard.style.transform = '', 150);
  }

  update();
  setInterval(update, 1000);
})();

/* ─────────────────────────────────────
   4. SCROLL PROGRESS RING
───────────────────────────────────── */
(function initScrollProgress() {
  const circle = document.getElementById('progress-circle');
  const circumference = 163.4;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;
    const offset = circumference * (1 - progress);
    circle.style.strokeDashoffset = offset;
  });
})();

/* ─────────────────────────────────────
   5. SCROLL REVEAL
───────────────────────────────────── */
(function initReveal() {
  const targets = document.querySelectorAll('.story-card, .detail-card, .polaroid, .rsvp-card, .map-wrap, .countdown-grid, .section-title, .section-label');
  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(el => observer.observe(el));
})();

/* ─────────────────────────────────────
   6. ROSE PETALS
───────────────────────────────────── */
(function initPetals() {
  const container = document.getElementById('petals-container');
  const PETALS = ['🌸', '🌹', '🌺', '✿', '❀'];

  function createPetal() {
    const el = document.createElement('span');
    el.classList.add('petal');
    el.textContent = PETALS[Math.floor(Math.random() * PETALS.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = (Math.random() * 0.8 + 0.6) + 'rem';
    el.style.animationDuration = (Math.random() * 6 + 6) + 's';
    el.style.animationDelay = (Math.random() * 3) + 's';
    el.style.opacity = Math.random() * 0.4 + 0.2;
    container.appendChild(el);
    setTimeout(() => el.remove(), 12000);
  }

  for (let i = 0; i < 8; i++) setTimeout(createPetal, i * 500);
  setInterval(createPetal, 1200);
})();

/* ─────────────────────────────────────
   7. MUSIC TOGGLE
───────────────────────────────────── */
(function initMusic() {
  const btn = document.getElementById('music-btn');
  const audio = document.getElementById('bg-music');
  let playing = false;

  audio.volume = 1;

  function startMusic() {
    audio.play().then(() => {
      playing = true;
      btn.classList.remove('paused');
      btn.title = 'Pause music';
    }).catch(() => {
      btn.classList.add('paused');
      btn.title = 'Play music';
    });
  }

  btn.addEventListener('click', () => {
    if (playing) {
      audio.pause();
      btn.classList.add('paused');
      btn.title = 'Play music';
      playing = false;
    } else {
      startMusic();
    }
  });

  // Entry overlay click — this is the user's first interaction, which
  // satisfies browser autoplay policies. Fade overlay out + start music.
  const overlay = document.getElementById('entry-overlay');
  const ringWrap = document.querySelector('.entry-ring-wrap');

  function enterSite() {
    overlay.classList.add('exiting');
    startMusic();
    setTimeout(() => { overlay.style.display = 'none'; }, 1000);
  }

  if (overlay) {
    ringWrap.addEventListener('click', enterSite);
    ringWrap.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') enterSite(); });
  }

  // Generate twinkling stars in entry overlay
  const starsContainer = document.querySelector('.entry-stars');
  if (starsContainer) {
    for (let i = 0; i < 60; i++) {
      const star = document.createElement('div');
      star.classList.add('entry-star');
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.animationDelay = (Math.random() * 3) + 's';
      star.style.animationDuration = (Math.random() * 2 + 2) + 's';
      starsContainer.appendChild(star);
    }
  }
})();

/* ─────────────────────────────────────
   8. 3D RING — MOUSE DRAG
───────────────────────────────────── */
(function initRingDrag() {
  const ring = document.getElementById('ring3d');
  if (!ring) return;

  let dragging = false;
  let startX = 0, startY = 0;
  let rotY = 0, rotX = 15;

  ring.addEventListener('mousedown', e => {
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    ring.style.animation = 'none';
    e.preventDefault();
  });

  window.addEventListener('mousemove', e => {
    if (!dragging) return;
    rotY += (e.clientX - startX) * 0.8;
    rotX -= (e.clientY - startY) * 0.4;
    rotX = Math.max(-45, Math.min(60, rotX));
    ring.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg)`;
    startX = e.clientX;
    startY = e.clientY;
  });

  window.addEventListener('mouseup', () => {
    if (dragging) {
      dragging = false;
      setTimeout(() => { ring.style.animation = ''; ring.style.transform = ''; }, 200);
    }
  });

  // Touch support
  ring.addEventListener('touchstart', e => {
    dragging = true;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    ring.style.animation = 'none';
  }, { passive: true });

  ring.addEventListener('touchmove', e => {
    if (!dragging) return;
    rotY += (e.touches[0].clientX - startX) * 0.8;
    rotX -= (e.touches[0].clientY - startY) * 0.4;
    rotX = Math.max(-45, Math.min(60, rotX));
    ring.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg)`;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });

  ring.addEventListener('touchend', () => {
    dragging = false;
    setTimeout(() => { ring.style.animation = ''; ring.style.transform = ''; }, 200);
  });
})();

/* ─────────────────────────────────────
   9. ACCEPTANCE RITUAL + CONFETTI
───────────────────────────────────── */
(function initRitual() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  const ringBtn = document.getElementById('ritual-ring-btn');
  const ringWrap = document.getElementById('ritual-ring-wrap');
  const accepted = document.getElementById('ritual-accepted');
  const declinedWrap = document.getElementById('ritual-declined-wrap');
  const declineBtn = document.getElementById('ritual-decline-btn');
  const declinedDiv = document.getElementById('ritual-declined');
  const burstOverlay = document.getElementById('ritual-burst-overlay');
  const shareBtn = document.getElementById('ritual-share-btn');
  const titleEl = document.getElementById('ritual-title');
  const subEl = document.getElementById('ritual-sub');
  let confetti = [];
  let animating = false;

  function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const COLORS = ['#c9a84c', '#f0d080', '#6b1e2e', '#f7e9b7', '#ffffff', '#ff69b4', '#a8d8ea', '#f0a0c0', '#ffd700', '#ff85a1'];

  function launchConfetti(bursts) {
    confetti = [];
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const count = bursts || 250;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 18 + 4;
      confetti.push({
        x: cx + (Math.random() - 0.5) * 100,
        y: cy + (Math.random() - 0.5) * 100,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 12,
        r: Math.random() * 10 + 4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: 1,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.25,
        shape: Math.random() > 0.35 ? 'rect' : Math.random() > 0.5 ? 'circle' : 'diamond'
      });
    }
    if (!animating) animateConfetti();
  }

  function animateConfetti() {
    animating = true;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = 0;
    confetti.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      p.vy += 0.3;
      p.vx *= 0.985;
      p.rotation += p.rotSpeed;
      p.alpha -= 0.007;
      if (p.alpha <= 0) return;
      alive++;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      if (p.shape === 'rect') {
        ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
      } else if (p.shape === 'diamond') {
        ctx.beginPath();
        ctx.moveTo(0, -p.r / 2);
        ctx.lineTo(p.r / 2, 0);
        ctx.lineTo(0, p.r / 2);
        ctx.lineTo(-p.r / 2, 0);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.r / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
    if (alive > 0) requestAnimationFrame(animateConfetti);
    else { animating = false; ctx.clearRect(0, 0, canvas.width, canvas.height); }
  }

  // Read URL params for personalisation
  const params = new URLSearchParams(window.location.search);
  const guestName = params.get('guest') ? decodeURIComponent(params.get('guest')) : null;
  const guestSeats = params.get('seats') ? parseInt(params.get('seats')) : null;

  function acceptInvitation() {
    // Screen flash
    burstOverlay.hidden = false;
    setTimeout(() => { burstOverlay.hidden = true; }, 1200);

    // Vibrate (mobile)
    if (navigator.vibrate) navigator.vibrate([80, 40, 80]);

    // Hide ring, show accepted
    ringWrap.style.transition = 'transform 0.5s ease, opacity 0.5s ease';
    ringWrap.style.transform = 'scale(0) rotate(180deg)';
    ringWrap.style.opacity = '0';
    declinedWrap.style.display = 'none';
    titleEl.textContent = '💍 You\'re In!';
    subEl.style.display = 'none';

    setTimeout(() => {
      ringWrap.style.display = 'none';
      accepted.hidden = false;

      // Personalise if guest name known
      if (guestName) {
        document.getElementById('accepted-heading').textContent = `${guestName}, You're Coming! 🎉`;
        document.getElementById('accepted-msg').textContent =
          `Your ${guestSeats ? guestSeats + (guestSeats === 1 ? ' seat is' : ' seats are') : 'place is'} reserved. See you on June 07, 2026!`;
        const detailsEl = document.getElementById('accepted-details');
        detailsEl.hidden = false;
        document.getElementById('accepted-name-tag').textContent = '👤 ' + guestName;
        if (guestSeats) {
          document.getElementById('accepted-seats-tag').textContent =
            '🪑 ' + guestSeats + (guestSeats === 1 ? ' Seat' : ' Seats');
        }
      }

      launchConfetti(300);
    }, 500);
  }

  ringBtn.addEventListener('click', acceptInvitation);
  ringBtn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') acceptInvitation(); });

  function openWhatsApp(text) {
    const phone = '91 9104413575'; // Arhan's WhatsApp — +91 9104413575
    const url = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(text);
    window.open(url, '_blank');
  }

  declineBtn.addEventListener('click', () => {
    const name = guestName || 'Dear Guest';
    const msg = `Assalamualaikum Arhan!\n\n I regretfully cannot attend your Ring Ceremony on June 07, 2026. Please accept my sincere apologies. Sending you both my best wishes and prayers on this beautiful occasion. May Allah bless your union.\n\nJazakAllah Khair 💛`;
    openWhatsApp(msg);
  });

  shareBtn.addEventListener('click', e => {
    e.preventDefault();
    const name = guestName || 'A guest';
    const msg = `Assalamualaikum Arhan!\n\n I am SO excited to celebrate with you at your Ring Ceremony on June 07, 2026! 💍✨\n\nCannot wait to witness this beautiful moment. May Allah shower your new journey with endless blessings and barakah.\n\nSee you there, in shaa Allah! 🎉`;
    openWhatsApp(msg);
  });
})();

/* ─────────────────────────────────────
   10. NAMES SHIMMER / GLITCH REVEAL
───────────────────────────────────── */
(function initGlitchReveal() {
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function scramble(el, finalText, duration) {
    let start = null;
    const steps = Math.floor(duration / 50);
    let frame = 0;
    function animate(ts) {
      if (!start) start = ts;
      const progress = Math.min(1, (ts - start) / duration);
      const revealed = Math.floor(progress * finalText.length);
      let display = '';
      for (let i = 0; i < finalText.length; i++) {
        if (i < revealed) display += finalText[i];
        else display += CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      el.textContent = display;
      if (progress < 1) requestAnimationFrame(animate);
      else el.textContent = finalText;
    }
    requestAnimationFrame(animate);
  }

  setTimeout(() => {
    scramble(document.getElementById('name-left'), 'Arhan', 1200);
  }, 400);
  setTimeout(() => {
    scramble(document.getElementById('name-right'), 'Salomi', 1400);
  }, 900);
})();

/* ─────────────────────────────────────
   11. VANILLA TILT — init after DOM
───────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  if (window.VanillaTilt) {
    VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
      max: 12,
      speed: 400,
      glare: false
    });
  }
});

/* ─────────────────────────────────────
   12. GUEST PERSONALISATION (URL params)
   Usage: yoursite.com/?guest=Riya&seats=2
───────────────────────────────────── */
(function initGuestPersonalisation() {
  const params = new URLSearchParams(window.location.search);
  const guest = params.get('guest') ? decodeURIComponent(params.get('guest')) : null;
  const seats = params.get('seats') ? parseInt(params.get('seats')) : null;

  if (!guest) return;

  // ── Banner ──────────────────────────────
  const banner = document.getElementById('guest-banner');
  const greetingEl = document.getElementById('guest-greeting');
  const seatsEl = document.getElementById('guest-seats');

  greetingEl.innerHTML = `Dear <strong>${guest}</strong>, you are personally invited \u2728`;

  if (seats) {
    seatsEl.textContent = seats === 1
      ? '\ud83e\ude91 1 Seat Reserved'
      : `\ud83e\ude91 ${seats} Seats Reserved`;
  } else {
    seatsEl.style.display = 'none';
  }

  banner.hidden = false;

  // Offset hero so banner doesn't overlap
  document.getElementById('hero').style.paddingTop = '60px';

  document.getElementById('guest-banner-close').addEventListener('click', () => {
    banner.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
    banner.style.transform = 'translateY(-100%)';
    banner.style.opacity = '0';
    setTimeout(() => {
      banner.hidden = true;
      document.getElementById('hero').style.paddingTop = '';
    }, 400);
  });

  // ── Hero pre-title ───────────────────────
  const preTitle = document.getElementById('hero-pre-title');
  if (preTitle) {
    preTitle.textContent = `${guest}, you are cordially invited to celebrate the`;
  }
})();
