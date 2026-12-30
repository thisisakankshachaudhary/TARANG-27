const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

// A small, optional sound toggle: no audio plays until the visitor opts in.
let audioContext = null;
let soundOn = false;
const soundToggle = document.getElementById('soundToggle');
const soundLabel = document.getElementById('soundLabel');
function playChime() {
  if (!soundOn) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(660, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(880, audioContext.currentTime + 0.12);
    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.045, audioContext.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.28);
    oscillator.connect(gain); gain.connect(audioContext.destination);
    oscillator.start(); oscillator.stop(audioContext.currentTime + 0.3);
  } catch (error) { console.info('Audio unavailable in this browser.', error); }
}
soundToggle.addEventListener('click', async () => {
  soundOn = !soundOn;
  soundToggle.setAttribute('aria-pressed', String(soundOn));
  soundLabel.textContent = soundOn ? 'Sound on' : 'Sound off';
  if (soundOn && audioContext?.state === 'suspended') await audioContext.resume();
  playChime();
});
document.querySelectorAll('.btn, .event-card, .help-links a').forEach(el => {
  el.addEventListener('click', () => playChime());
});
/* Scroll reveals, gentle tilt and celebratory cursor spark */
const revealTargets = document.querySelectorAll('.section-kicker, .about-grid, .values, .event-card, .register-content, .schedule-placeholder, .gallery-tile, .help-links a, .team-row');
revealTargets.forEach((el, index) => {
  el.classList.add('reveal');
  el.style.transitionDelay = (index % 4) * 75 + 'ms';
});
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
revealTargets.forEach(el => revealObserver.observe(el));

const sparkCursor = document.querySelector('.cursor-spark');
let cursorFrame = 0;
window.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch' || !sparkCursor) return;
  cancelAnimationFrame(cursorFrame);
  cursorFrame = requestAnimationFrame(() => {
    sparkCursor.style.left = event.clientX + 'px';
    sparkCursor.style.top = event.clientY + 'px';
    sparkCursor.style.opacity = '0.9';
  });
});
document.addEventListener('pointerout', event => {
  if (!event.relatedTarget && sparkCursor) sparkCursor.style.opacity = '0';
});

document.querySelectorAll('.event-card, .gallery-tile, .hero-sticker').forEach(card => {
  card.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = 'perspective(700px) rotateX(' + (-y * 7) + 'deg) rotateY(' + (x * 7) + 'deg) translateY(-4px)';
  });
  card.addEventListener('pointerleave', () => { card.style.transform = ''; });
});

const floatLayer = document.querySelector('.festive-floaters');
if (floatLayer && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const symbols = ['✦','✧','✺','✿','❋'];
  for (let i = 0; i < 18; i++) {
    const mote = document.createElement('span');
    mote.className = 'float generated-spark';
    mote.textContent = symbols[i % symbols.length];
    mote.style.left = (3 + (i * 37) % 94) + '%';
    mote.style.top = (8 + (i * 23) % 84) + '%';
    mote.style.animationDelay = (-i * 0.7) + 's';
    mote.style.animationDuration = (7 + (i % 5)) + 's';
    floatLayer.appendChild(mote);
  }
}

/* Neon India: scroll progress + tiny pointer sparkle bursts */
const progressBar = document.getElementById('scrollProgress');
function updateScrollProgress(){
  if(!progressBar)return;
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progressBar.style.width=(max>0?(window.scrollY/max)*100:0)+'%';
}
window.addEventListener('scroll',updateScrollProgress,{passive:true});
updateScrollProgress();
document.addEventListener('pointerdown',event=>{
  if(event.pointerType==='touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const burst=document.createElement('span');
  burst.className='click-spark';
  burst.textContent='✦';
  burst.style.left=event.clientX+'px';burst.style.top=event.clientY+'px';
  document.body.appendChild(burst);
  window.setTimeout(()=>burst.remove(),650);
});

/* One-shot full-screen festival entrance; skip remains available. */
const festivalIntro=document.getElementById('festivalIntro');
const introSkip=document.getElementById('introSkip');
if(festivalIntro){
  const closeFestivalIntro=()=>festivalIntro.classList.add('is-leaving');
  introSkip?.addEventListener('click',closeFestivalIntro);
  // Keep the entrance visible until the visitor explicitly enters the site.
  window.addEventListener('keydown',event=>{if(event.key==='Escape')closeFestivalIntro();},{once:true});
}
