'use strict';

const $ = selector => document.querySelector(selector);
const header = $('header');
const toggle = $('.toggle');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const desktop = matchMedia('(min-width: 800px)');
const stage = $('.opening');
const hero = $('.hero');
const lens = $('.lens');
const manifesto = $('.manifest');
const trigger = window.ScrollTrigger;
if (window.gsap && trigger) gsap.registerPlugin(trigger);

function menu(open) {
  header.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
}
toggle.addEventListener('click', () => {
  const open = !header.classList.contains('open');
  menu(open);
  if (open) $('nav a').focus({preventScroll:true});
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) menu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) menu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    menu(false);
    toggle.focus();
  }
});
matchMedia('(min-width:1040px)').addEventListener('change', () => menu(false));


// Static flecks of light around the engraved ring.
const dust = document.createElement('canvas');
dust.className = 'dust';
dust.setAttribute('aria-hidden','true');
$('.intro').prepend(dust);
function scatter() {
  const ctx = dust.getContext('2d');
  const ratio = Math.min(devicePixelRatio,2);
  const w = dust.clientWidth, h = dust.clientHeight;
  dust.width = w * ratio;
  dust.height = h * ratio;
  ctx.scale(ratio,ratio);
  ctx.fillStyle = getComputedStyle(dust).getPropertyValue('--oro-claro').trim();
  for (let i = 0; i < w*h/3400; i++) {
    const x = Math.random()*w, y = Math.random()*h;
    ctx.globalAlpha = Math.random()*.6;
    ctx.beginPath();
    ctx.arc(x,y,.3+Math.random()**4*1.1,0,2*Math.PI);
    ctx.fill();
  }
}
new ResizeObserver(scatter).observe($('.intro'));

// Keep each phrase intact for screen readers as its words appear.
const words = [];
for (const p of manifesto.querySelectorAll('p')) {
  p.setAttribute('role','group');
  p.setAttribute('aria-label',p.textContent);
  p.replaceChildren(...p.textContent.split(/(\s+)/).map(part => {
    if (!part.trim()) return part;
    const span = document.createElement('span');
    span.textContent = part;
    span.setAttribute('aria-hidden','true');
    words.push(span);
    return span;
  }));
}
const clamp = n => Math.min(1,Math.max(0,n));
const ease = n => 1 - (1-clamp(n))**3;
let radius, center, pin, lastProgress;
function measure() {
  const box = lens.getBoundingClientRect();
  center = box.top + box.height/2 - hero.getBoundingClientRect().top;
  radius = Math.hypot(hero.clientWidth/2, Math.max(center,hero.clientHeight-center)) + 2;
  lastProgress = null;
}
function reveal(progress) {
  if (progress === lastProgress) return;
  lastProgress = progress;
  const t = clamp(progress/.53);
  const r = radius*t*t*(3-2*t);
  manifesto.style.clipPath = 'circle('+r+'px at 50% '+center+'px)';
  $('.intro').inert = progress > .55;
  words.forEach((span,i) => {
    const amount = ease((progress-.25-i*.61/words.length)/.13);
    span.style.opacity = amount;
    span.style.transform = 'translateY('+((1-amount)*.55)+'em)';
  });
}
function setup() {
  pin?.kill();
  pin = null;
  stage.classList.toggle('animated',!motion.matches);
  stage.classList.toggle('native',!motion.matches && !trigger);
  if (motion.matches) {
    manifesto.style.removeProperty('clip-path');
    $('.intro').inert = false;
    words.forEach(span => span.removeAttribute('style'));
  } else {
    measure();
    reveal(0);
    if (trigger) {
      pin = trigger.create({
        trigger:stage, pin:hero, start:'top top', end:()=>'+='+hero.clientHeight*1.9,
        anticipatePin:1, onUpdate:self=>reveal(self.progress),
        onRefresh:self=>{ measure(); reveal(self.progress); }
      });
    }
  }
  schedule();
}

const cycle = $('.cycle');
const steps = [...cycle.querySelectorAll('li')];
const line = $('.draw');
const circumference = 2*Math.PI*line.r.baseVal.value;
line.style.strokeDasharray = circumference;
let previousStep;
function illuminate() {
  const rect = cycle.getBoundingClientRect();
  const large = desktop.matches;
  const start = innerHeight*(large ? .76 : .84);
  const progress = motion.matches ? 1 : clamp((start-rect.top)/(rect.height*(large ? .72 : .84)));
  if (previousStep === progress) return;
  previousStep = progress;
  line.style.strokeDashoffset = (1-progress)*circumference;
  $('.arrow').style.opacity = ease((progress-.96)*25);
  steps.forEach((step,i) => {
    const amount = ease((progress-i/4)/.16);
    step.classList.toggle('pending',amount === 0);
    step.querySelector('h3').style.transform = motion.matches ? '' : 'translateY('+((1-amount)*5)+'px)';
  });
}
let frame;
function update() {
  frame = null;
  if (stage.classList.contains('native')) reveal(clamp(scrollY/(stage.offsetHeight-hero.offsetHeight)));
  illuminate();
}
const ring = document.querySelector('.seal');
function trace() {
  if (!ring) return;
  const total = document.documentElement.scrollHeight - innerHeight;
  const amount = total > 0 ? Math.min(1, Math.max(0, scrollY / total)) : 0;
  ring.style.setProperty('--recorrido', amount.toFixed(4));
  ring.classList.toggle('closed', amount > .995);
}
function schedule() { frame ||= requestAnimationFrame(() => { update(); trace(); }); }
trace();
addEventListener('scroll',schedule,{passive:true});
new ResizeObserver(() => {
  if (!motion.matches) {
    measure();
    if (pin) reveal(pin.progress);
  }
  schedule();
}).observe(hero);
motion.addEventListener('change',()=>{ setup(); });
setup();

$('.discover').addEventListener('click',event=>{
  if (motion.matches) return;
  event.preventDefault();
  window.scrollTo({top:pin?.end ?? stage.offsetHeight-hero.offsetHeight, behavior:'smooth'});
});
document.querySelectorAll('a[href="#inicio"]').forEach(link=>link.addEventListener('click',event=>{
  event.preventDefault();
  history.replaceState(null,'',location.pathname+location.search);
  window.scrollTo({top:0,behavior:motion.matches?'instant':'smooth'});
  $('.brand').focus({preventScroll:true});
}));

const range = $('.viewer input');
function compare() {
  $('.viewer').style.setProperty('--split', range.value+'%');
  range.setAttribute('aria-valuetext', range.value+'% antes, '+(100-range.value)+'% después');
}
range.addEventListener('input',compare);
compare();
const tabs = [...document.querySelectorAll('[role=tab]')];
function activate(tab) {
  tabs.forEach(item=>{
    const selected = item === tab;
    item.setAttribute('aria-selected',selected);
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  });
  range.value = 50;
  compare();
}
tabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>activate(tab));
  tab.addEventListener('keydown',event=>{
    const next = {ArrowRight:1-index,ArrowLeft:1-index,Home:0,End:1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    activate(tabs[next]);
    tabs[next].focus();
  });
});

const form = $('form');
const today = new Date();
today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
form.elements.fecha.min = today.toISOString().slice(0,10);
form.addEventListener('submit',event=>{
  event.preventDefault();
  const {nombre,servicio,fecha} = Object.fromEntries(new FormData(form));
  const date = new Date(fecha+'T12:00:00').toLocaleDateString('es-MX',{dateStyle:'long'});
  const message = 'Hola, Estudio Ouroboros. Soy '+nombre.trim()+'. Me interesa el servicio de '+servicio+' para el '+date+'. ¿Me pueden cotizar?';
  const whatsapp = new URL($('.pill').href);
  whatsapp.searchParams.set('text',message);
  // A plain link the person taps works everywhere (also inside sandboxed previews), unlike a scripted redirect.
  const send = $('.send');
  send.href = whatsapp.href;
  send.hidden = false;
  send.focus();
});

// The flat emblem already has the serpent's head at the top.
const seal = $('footer img');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    if (!motion.matches) seal.classList.add('turn-once');
  });
  observer.observe(seal);
}
motion.addEventListener('change', () => seal.classList.remove('turn-once'));

// Intro film: the user's lens clip plays once per visit, then the site emerges from the open aperture.
(() => {
  const root = document.documentElement;
  const film = $('.film');
  const video = $('.film-video');
  const sound = $('.film-sound');
  const skip = $('.film-skip');
  const intro = $('.intro');
  let done = false, safety;

  function arrive() {
    intro.classList.remove('arrive');
    void intro.offsetWidth;
    intro.classList.add('arrive');
  }
  function end() {
    if (done) return;
    done = true;
    clearTimeout(safety);
    try { sessionStorage.setItem('ouroboros-intro', '1'); } catch (e) {}
    film.classList.add('out');
    arrive();
    setTimeout(() => {
      root.classList.remove('with-film');
      film.classList.remove('out');
      video.pause();
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    }, 900);
  }
  function start() {
    done = false;
    root.classList.add('with-film');
    video.currentTime = 0;
    safety = setTimeout(end, 11000);
    const p = video.play();
    if (p) p.catch(end);
    skip.focus({ preventScroll: true });
  }

  video.addEventListener('ended', end);
  video.addEventListener('error', end, true);
  skip.addEventListener('click', end);
  sound.addEventListener('click', () => {
    video.muted = !video.muted;
    sound.setAttribute('aria-pressed', String(!video.muted));
    sound.textContent = video.muted ? 'Activar sonido' : 'Silenciar';
  });
  film.addEventListener('keydown', e => { if (e.key === 'Escape') end(); });
  $('.replay').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    start();
  });

  if (root.classList.contains('with-film')) start();
})();
