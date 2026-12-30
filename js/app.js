import { categories } from './words.js';
import { parseCard } from './card.js';
import { createDeck, parseUsed } from './deck.js';
import { createRound } from './round.js';
import { upVector, isOnForehead, contentAngle, createTiltDetector } from './tilt.js';
import { icon } from './icons.js';
import { unlockSound, play } from './sound.js';

const $ = id => document.getElementById(id);
const store = {
  get(k) { try { return localStorage.getItem('charadas.' + k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem('charadas.' + k, v); } catch { /* sem armazenamento, só não lembra */ } },
};
const HOLD = 800, FEEDBACK = 600, SENSOR_WAIT = 2000;

let seconds = [60, 90, 120].includes(+store.get('seconds')) ? +store.get('seconds') : 60;
let soundOn = store.get('sound') !== 'off';
let category, round, detector, manual, view = 'home';
let up = null, heldSince = 0, feedbackAt = 0, neutralSeen = false, lastFrame = 0, wakeLock = null, wakeFailed = false;
let sensorTimer, countTimer;

/* ---------- Telas ---------- */
function show(name) {
  view = name;
  $('home').hidden = name !== 'home';
  $('result').hidden = name !== 'result';
  $('stage').hidden = name === 'home' || name === 'result';
  $('stage').dataset.view = name;
  if (name === 'home' || name === 'result') scrollTo(0, 0);
}
function layout() {
  const screenAngle = window.orientation ?? screen.orientation?.angle ?? 0;
  const angle = !manual && up && (view === 'count' || view === 'play') ? contentAngle(up, screenAngle) : 0;
  const side = Math.abs(angle) === 90;
  const s = $('content').style;
  s.setProperty('--angle', angle + 'deg');
  s.setProperty('--w', side ? '100dvh' : '100dvw');
  s.setProperty('--h', side ? '100dvw' : '100dvh');
  if (view === 'play') fitWord();
}
function fitWord() {
  const box = $('wordbox'), word = $('word'), hint = $('hint');
  let size = Math.min(170, box.clientHeight);
  do { word.style.fontSize = size + 'px'; size -= 4; }
  while (size > 20 && (word.scrollWidth > box.clientWidth || word.offsetHeight + hint.offsetHeight > box.clientHeight));
}
function renderHome() {
  $('sound').innerHTML = icon(soundOn ? 'speaker-high' : 'speaker-slash');
  $('sound').setAttribute('aria-label', soundOn ? 'Desligar som' : 'Ligar som');
  $('times').replaceChildren(...[60, 90, 120].map(s => {
    const b = document.createElement('button');
    b.textContent = s + ' s';
    b.setAttribute('aria-pressed', s === seconds);
    b.onclick = () => { seconds = s; store.set('seconds', s); renderHome(); };
    return b;
  }));
}
function renderResult() {
  $('deckname').textContent = category.name;
  $('score').textContent = round.score;
  $('scorelabel').textContent = round.score === 1 ? 'acerto' : 'acertos';
  const labels = { correct: 'Acertou', pass: 'Passou', timeout: 'Tempo acabou' };
  $('list').replaceChildren(...round.results.map(({ word, status }) => {
    const li = document.createElement('li'), name = document.createElement('div'), small = document.createElement('small');
    const card = parseCard(word);
    li.className = status;
    name.append(card.word);
    if (card.hint) {
      const hint = document.createElement('p');
      hint.textContent = card.hint;
      name.append(hint);
    }
    li.append(name, small);
    small.textContent = labels[status];
    return li;
  }));
}
function renderWord() {
  delete document.body.dataset.color;
  $('verdict').textContent = '';
  const card = parseCard(round.current);
  $('word').textContent = card.word;
  $('hint').textContent = card.hint;
  renderTime();
  fitWord();
}
function renderTime() {
  const s = Math.ceil(round.remaining / 1000);
  $('time').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/* ---------- Rodada ---------- */
async function keepAwake() {
  try {
    if (wakeLock && !wakeLock.released) return;
    wakeLock = await navigator.wakeLock.request('screen');
    wakeFailed = false;
  } catch {
    wakeFailed = true;
  }
  if (view === 'ready') renderNotice();
}
function renderNotice(sensorProblem) {
  if (sensorProblem) $('notice').textContent = sensorProblem;
  else if (wakeFailed && $('manual').hidden) $('notice').textContent = 'Se a tela apagar durante o jogo, aumente o tempo em Ajustes > Tela e Brilho > Bloqueio Automático.';
  $('notice').hidden = !$('notice').textContent;
}
function offerButtons(text) {
  if (view !== 'ready') return;
  $('manual').hidden = false;
  renderNotice(text);
}
function start(c) {
  category = c;
  round = null;
  prepare();
}
// Chamado sempre dentro de um toque: som, sensor e tela acesa dependem disso.
function prepare() {
  unlockSound();
  up = null;
  heldSince = 0;
  $('manual').hidden = true;
  $('notice').textContent = '';
  $('notice').hidden = true;
  $('stage').classList.remove('manual');
  if (round && manual) { keepAwake(); countdown(); return; }
  manual = false;
  show('ready');
  layout();
  clearTimeout(sensorTimer);
  const wait = () => {
    clearTimeout(sensorTimer);
    sensorTimer = setTimeout(() => { if (!up) offerButtons('Não consegui ler a inclinação deste aparelho. Dá para jogar com botões.'); }, SENSOR_WAIT);
  };
  const ask = window.DeviceOrientationEvent?.requestPermission;
  if (ask) {
    ask.call(DeviceOrientationEvent).then(
      r => r === 'granted' ? wait() : offerButtons('O acesso ao movimento foi negado. Feche o app por completo, abra de novo e toque em Permitir.'),
      () => offerButtons('Não consegui pedir acesso ao movimento. Dá para jogar com botões.'));
  } else wait();
  keepAwake();
}
function countdown() {
  clearTimeout(sensorTimer);
  let n = 3;
  $('count').textContent = n;
  show('count');
  layout();
  countTimer = setInterval(() => {
    if (--n) { $('count').textContent = n; return; }
    clearInterval(countTimer);
    if (!round) {
      const key = 'used.' + category.id;
      const deck = createDeck(category.words, parseUsed(store.get(key)), { onChange: u => store.set(key, JSON.stringify(u)) });
      round = createRound(() => deck.draw(), seconds);
    } else round.resume();
    detector = createTiltDetector();
    lastFrame = performance.now();
    $('stage').classList.toggle('manual', manual);
    show('play');
    layout();
    renderWord();
    requestAnimationFrame(frame);
  }, 1000);
}
function answer(correct) {
  if (view !== 'play' || round.phase !== 'playing') return;
  round.answer(correct);
  feedbackAt = performance.now();
  neutralSeen = manual;
  const kind = correct ? 'correct' : 'pass';
  document.body.dataset.color = kind;
  $('verdict').textContent = correct ? 'Acertou!' : 'Passou';
  if (soundOn) play(kind);
}
function frame(now) {
  if (view !== 'play') return;
  round.tick(Math.max(0, now - lastFrame));
  lastFrame = now;
  if (round.phase === 'over') return finish(true);
  if (round.phase === 'feedback' && neutralSeen && now - feedbackAt >= FEEDBACK) {
    round.next();
    renderWord();
  }
  renderTime();
  requestAnimationFrame(frame);
}
function pause() {
  if (view === 'count') {
    clearInterval(countTimer);
    if (!round) return goHome();
  } else if (view === 'play') round.pause();
  else return;
  delete document.body.dataset.color;
  show('paused');
  layout();
}
function finish(timeUp) {
  round.finish();
  delete document.body.dataset.color;
  if (timeUp && soundOn) play('end');
  wakeLock?.release?.().catch(() => {});
  renderResult();
  show('result');
}
function goHome() {
  clearTimeout(sensorTimer);
  wakeLock?.release?.().catch(() => {});
  show('home');
}

/* ---------- Sensor ---------- */
addEventListener('deviceorientation', e => {
  if (e.beta === null || e.gamma === null) return;
  const first = !up;
  up = upVector(e.beta, e.gamma);
  if (view === 'ready') {
    if (first && !$('manual').hidden) { $('manual').hidden = true; $('notice').textContent = ''; renderNotice(); }
    if (!isOnForehead(up)) { heldSince = 0; return; }
    const now = performance.now();
    heldSince ||= now;
    if (now - heldSince >= HOLD) countdown();
  } else if (view === 'play' && !manual) {
    const move = detector.update(up.z);
    if (move === 'neutral') neutralSeen = true;
    else if (move) {
      if (round.phase === 'playing') answer(move === 'correct');
      else neutralSeen = false;
    }
  }
});

/* ---------- Toques ---------- */
$('cards').append(...categories.map(c => {
  const b = document.createElement('button'), name = document.createElement('span');
  b.className = 'card';
  b.innerHTML = icon(c.icon);
  name.textContent = c.name;
  b.append(name);
  b.onclick = () => start(c);
  return b;
}));
$('sound').onclick = () => {
  soundOn = !soundOn;
  store.set('sound', soundOn ? 'on' : 'off');
  renderHome();
  if (soundOn) { unlockSound(); play('correct'); }
};
$('manual').onclick = () => { manual = true; countdown(); };
$('cancel').onclick = goHome;
$('play').onclick = pause;
$('yes').onclick = e => { e.stopPropagation(); answer(true); };
$('no').onclick = e => { e.stopPropagation(); answer(false); };
$('resume').onclick = prepare;
$('end').onclick = () => finish(false);
$('again').onclick = () => start(category);
$('home-button').onclick = goHome;
addEventListener('resize', layout);
addEventListener('orientationchange', layout);
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

renderHome();
layout();

// Versão nova baixada: recarrega sozinho, mas só na tela inicial, nunca no meio do jogo.
const updating = !!navigator.serviceWorker?.controller;
navigator.serviceWorker?.addEventListener('controllerchange', () => { if (updating && view === 'home') location.reload(); });
navigator.serviceWorker?.register('sw.js').catch(() => {});
