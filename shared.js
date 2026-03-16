// ═══════════════════════════════════════
//  WEBSTARZER — SHARED JS
// ═══════════════════════════════════════

// ── NAV SCROLL ──
const nav = document.querySelector('.nav');
if(nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('stuck', window.scrollY > 20);
  }, {passive:true});
}

// ── MOBILE MENU ──
function toggleMobile() {
  document.querySelector('.mobile-menu')?.classList.toggle('open');
}

// ── ACTIVE NAV LINK ──
(function() {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if(href === path || (path === '' && href === 'index.html')) a.classList.add('active');
  });
})();

// ── SCROLL REVEAL ──
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('[data-reveal]').forEach(el => revealObs.observe(el));

// ── BOOK CALL → GMAIL ──
function bookCall(e) {
  if(e) e.preventDefault();
  const subject = encodeURIComponent('Project Inquiry — WebStarzer');
  const body = encodeURIComponent(
    'Hi WebStarzer team,\n\nI\'d like to book a free 30-minute strategy call to discuss my project.\n\nHere\'s a quick overview:\n\n- Project type: \n- Timeline: \n- Budget range: \n\nLooking forward to hearing from you!\n\nBest regards,'
  );
  window.location.href = `https://mail.google.com/mail/?view=cm&to=harsukhman5678@gmail.com&su=${subject}&body=${body}`;
}

// Attach to all Book Call buttons
document.querySelectorAll('[data-book-call]').forEach(btn => {
  btn.addEventListener('click', bookCall);
});

// ── SMOOTH ANCHOR SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if(target) {
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// ── COUNTER ANIMATION ──
function animateCounter(el, target, suffix='', duration=1800) {
  let start = 0;
  const step = (timestamp) => {
    if(!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target) + suffix;
    if(progress < 1) requestAnimationFrame(step);
    else el.textContent = target + suffix;
  };
  requestAnimationFrame(step);
}

const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting) {
      const el = e.target;
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      animateCounter(el, target, suffix);
      counterObs.unobserve(el);
    }
  });
}, {threshold: 0.5});
document.querySelectorAll('[data-count]').forEach(el => counterObs.observe(el));

// ── CURSOR (desktop only) ──
if(window.innerWidth > 900) {
  const cursor = document.createElement('div');
  cursor.id = 'ws-cursor';
  cursor.innerHTML = '<div class="c-dot"></div><div class="c-ring"></div>';
  document.body.appendChild(cursor);

  const style = document.createElement('style');
  style.textContent = `
    body { cursor: none; }
    #ws-cursor { position:fixed;top:0;left:0;z-index:99999;pointer-events:none; }
    .c-dot { width:7px;height:7px;border-radius:50%;background:white;
      position:absolute;transform:translate(-50%,-50%);transition:transform 0.1s; }
    .c-ring { width:32px;height:32px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.4);
      position:absolute;transform:translate(-50%,-50%);transition:all 0.14s ease; }
    body.cur-hover .c-ring { width:52px;height:52px;border-color:rgba(201,245,59,0.7); }
    body.cur-hover .c-dot { transform:translate(-50%,-50%) scale(1.8); }
    body.cur-click .c-ring { width:22px;height:22px;border-color:var(--lime); }
  `;
  document.head.appendChild(style);

  let mx=0,my=0,rx=0,ry=0;
  const dot = cursor.querySelector('.c-dot');
  const ring = cursor.querySelector('.c-ring');

  document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; });
  document.addEventListener('mousedown', () => document.body.classList.add('cur-click'));
  document.addEventListener('mouseup', () => document.body.classList.remove('cur-click'));
  document.querySelectorAll('a,button,[data-hover]').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cur-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cur-hover'));
  });

  (function animCursor() {
    rx += (mx-rx)*0.16; ry += (my-ry)*0.16;
    dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
    ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(animCursor);
  })();
}
