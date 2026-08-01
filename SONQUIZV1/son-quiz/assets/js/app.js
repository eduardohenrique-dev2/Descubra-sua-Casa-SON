/* =========================================================
   APP.JS
   Orquestra as telas: landing → quiz → captura → carregamento → resultado.
   Depende de: config.js, quiz-data.js, local-store.js (carregados antes).
   ========================================================= */

/* ---------------------------------------------------------
   ESTADO
--------------------------------------------------------- */
const state = {
  index: 0,
  answers: [],                 // { questionIndex, optionIndex, weights }
  traitScores: Object.fromEntries(TRAITS.map(t => [t, 0])),
  result: null,
  lead: { nome: '', telefone: '', instagram: '' }
};

const screens = {
  landing: document.getElementById('screen-landing'),
  quiz: document.getElementById('screen-quiz'),
  capture: document.getElementById('screen-capture'),
  loading: document.getElementById('screen-loading'),
  result: document.getElementById('screen-result')
};

function goTo(name){
  const current = document.querySelector('.screen.active');
  const next = screens[name];
  if(current === next) return;
  if(current){
    current.classList.add('leaving');
    current.classList.remove('active');
    setTimeout(() => current.classList.remove('leaving'), 460);
  }
  next.classList.add('active');
  next.scrollIntoView({ block: 'start' });
}

function resetState(){
  state.index = 0;
  state.answers = [];
  state.traitScores = Object.fromEntries(TRAITS.map(t => [t, 0]));
  state.result = null;
}

/* ---------------------------------------------------------
   LANDING
--------------------------------------------------------- */
document.getElementById('btn-start').addEventListener('click', () => {
  resetState();
  SonDB.logEvent('inicio');
  renderQuestion();
  goTo('quiz');
});

/* ---------------------------------------------------------
   QUIZ
--------------------------------------------------------- */
function progressMessageFor(ratio){
  const found = PROGRESS_MESSAGES.find(m => ratio <= m.until);
  return found ? found.text : '';
}

function renderQuestion(){
  const q = QUESTIONS[state.index];
  const ratio = state.index / QUESTIONS.length;

  document.getElementById('question-text').textContent = q.text;
  document.getElementById('q-current').textContent = state.index + 1;
  document.getElementById('q-total').textContent = QUESTIONS.length;
  const pct = Math.round(ratio * 100);
  document.getElementById('q-percent').textContent = pct + '%';
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-message').textContent = progressMessageFor(ratio);
  document.getElementById('btn-back').disabled = state.index === 0;

  const wrap = document.getElementById('options-wrap');
  wrap.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.type = 'button';
    btn.textContent = opt.text;
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', 'false');
    btn.addEventListener('click', () => selectOption(opt, i, btn));
    wrap.appendChild(btn);
  });
}

document.getElementById('btn-back').addEventListener('click', () => {
  if(state.index === 0) return;
  state.index--;
  const last = state.answers.pop();
  if(last){
    TRAITS.forEach(t => { state.traitScores[t] -= (last.weights[t] || 0); });
  }
  renderQuestion();
});

function selectOption(opt, optionIndex, btn){
  document.querySelectorAll('#options-wrap .option').forEach(b => {
    b.classList.remove('selected');
    b.setAttribute('aria-checked', 'false');
    b.disabled = true;
  });
  btn.classList.add('selected');
  btn.setAttribute('aria-checked', 'true');

  TRAITS.forEach(t => { state.traitScores[t] += (opt.weights[t] || 0); });
  state.answers.push({ questionIndex: state.index, optionIndex, weights: opt.weights });

  setTimeout(() => {
    if(state.index < QUESTIONS.length - 1){
      state.index++;
      renderQuestion();
    } else {
      document.getElementById('progress-fill').style.width = '100%';
      document.getElementById('q-percent').textContent = '100%';
      document.getElementById('progress-message').textContent = 'Sua jornada de discernimento terminou.';
      goTo('capture');
    }
  }, 300);
}

/* ---------------------------------------------------------
   ALGORITMO DE PESOS — similaridade de cosseno entre o vetor
   de traits do jovem e o perfil ideal de cada casa.
--------------------------------------------------------- */
function cosineSimilarity(vecA, vecB){
  let dot = 0, magA = 0, magB = 0;
  TRAITS.forEach(t => {
    dot += vecA[t] * vecB[t];
    magA += vecA[t] * vecA[t];
    magB += vecB[t] * vecB[t];
  });
  if(magA === 0 || magB === 0) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

function computeResult(){
  const scores = {};
  Object.keys(HOUSE_PROFILES).forEach(house => {
    scores[house] = cosineSimilarity(state.traitScores, HOUSE_PROFILES[house]);
  });
  const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  return { winner, scores };
}

/* ---------------------------------------------------------
   CAPTURA DE DADOS
--------------------------------------------------------- */
const captureForm = document.getElementById('capture-form');
const fieldNome = document.getElementById('field-nome');
const fieldTelefone = document.getElementById('field-telefone');
const fieldInstagram = document.getElementById('field-instagram');

fieldTelefone.addEventListener('input', () => {
  let v = fieldTelefone.value.replace(/\D/g, '').slice(0, 11);
  if(v.length > 6) v = v.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
  else if(v.length > 2) v = v.replace(/(\d{2})(\d{0,5})/, '($1) $2');
  else if(v.length > 0) v = v.replace(/(\d{0,2})/, '($1');
  fieldTelefone.value = v;
});

function validateField(input, condition){
  const wrap = input.closest('.field');
  const valid = condition;
  wrap.classList.toggle('invalid', !valid);
  return valid;
}

captureForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const nomeOk = validateField(fieldNome, fieldNome.value.trim().length >= 3);
  const telOk = validateField(fieldTelefone, fieldTelefone.value.replace(/\D/g, '').length >= 10);
  if(!nomeOk || !telOk) return;

  state.lead = {
    nome: fieldNome.value.trim(),
    telefone: fieldTelefone.value.trim(),
    instagram: fieldInstagram.value.trim().replace(/^@/, '')
  };

  const submitBtn = document.getElementById('btn-capture-submit');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Enviando…';

  startLoadingAndReveal();
});

/* ---------------------------------------------------------
   TELA DE CARREGAMENTO — feixe de luz revela o escudo vencedor
--------------------------------------------------------- */
function startLoadingAndReveal(){
  goTo('loading');
  const { winner, scores } = computeResult();
  state.result = winner;

  const order = ['aguia', 'arvore', 'grao'];
  document.querySelectorAll('.shield-slot').forEach(s => s.classList.remove('lit'));
  document.querySelectorAll('.beam').forEach(b => b.classList.remove('on'));

  const tag = document.querySelector('#screen-loading .tag');
  let msgIndex = 0;
  tag.textContent = LOADING_MESSAGES[0];
  const msgInterval = setInterval(() => {
    msgIndex = (msgIndex + 1) % LOADING_MESSAGES.length;
    tag.style.opacity = 0;
    setTimeout(() => { tag.textContent = LOADING_MESSAGES[msgIndex]; tag.style.opacity = 1; }, 250);
  }, 900);

  order.forEach((house, i) => {
    setTimeout(() => {
      const slot = document.querySelector(`.shield-slot[data-house="${house}"]`);
      slot.querySelector('.beam').classList.add('on');
      if(house === winner) slot.classList.add('lit');
    }, 350 + i * 280);
  });

  // Salva localmente em paralelo, sem travar a experiência visual
  const respostasResumo = state.answers.map(a => ({ pergunta: a.questionIndex, opcao: a.optionIndex }));
  SonDB.saveResult({
    nome: state.lead.nome,
    telefone: state.lead.telefone,
    instagram: state.lead.instagram,
    resultado: HOUSES[winner].name,
    respostas: respostasResumo,
    pontuacao: scores
  });
  SonDB.logEvent('conclusao');

  setTimeout(() => {
    clearInterval(msgInterval);
    showResult(winner);
  }, 2600);
}

/* ---------------------------------------------------------
   RESULTADO
--------------------------------------------------------- */
function showResult(key){
  const house = HOUSES[key];

  document.getElementById('result-name').textContent = house.name;
  document.getElementById('result-tagline').textContent = house.tagline;
  document.getElementById('result-desc').textContent = house.description;
  document.getElementById('result-verse').textContent = house.verse;
  document.getElementById('result-verse-ref').textContent = house.verseRef;
  document.getElementById('result-whyfit').textContent = house.whyFit;

  const liveList = document.getElementById('result-live-list');
  liveList.innerHTML = house.whatYouWillLive.map(i => `<li>${i}</li>`).join('');

  const stepsList = document.getElementById('result-steps-list');
  stepsList.innerHTML = house.nextSteps.map(i => `<li>${i}</li>`).join('');

  const img = document.getElementById('result-image');
  const url = HOUSE_IMAGES[key];
  const svgFallback = 'data:image/svg+xml;utf8,' + encodeURIComponent(house.placeholderSvg());
  img.alt = `Escudo da ${house.name}`;
  img.onerror = () => { img.onerror = null; img.src = svgFallback; };
  img.src = url;

  document.getElementById('btn-join').onclick = () => window.open(HOUSE_LINKS[key], '_blank');
  document.getElementById('btn-share').onclick = () => shareResult(house);

  goTo('result');
  launchConfetti();
}

document.getElementById('btn-restart').addEventListener('click', () => {
  resetState();
  captureForm.reset();
  document.getElementById('btn-capture-submit').disabled = false;
  document.getElementById('btn-capture-submit').textContent = 'Ver meu resultado';
  goTo('landing');
});

async function shareResult(house){
  const text = `Descobri minha Casa no SON: ${house.name} — ${house.tagline}. Faça o teste também!`;
  const shareData = { title: 'Descubra sua Casa | SON', text, url: window.location.href };
  if(navigator.share){
    try { await navigator.share(shareData); } catch(_){ /* usuário cancelou */ }
  } else {
    try {
      await navigator.clipboard.writeText(`${text} ${window.location.href}`);
      showToast('Link copiado! Cole para compartilhar.');
    } catch(_){
      showToast('Não foi possível copiar automaticamente.');
    }
  }
}

/* ---------------------------------------------------------
   TOAST simples
--------------------------------------------------------- */
function showToast(msg){
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), 2600);
}

/* ---------------------------------------------------------
   PARTÍCULAS DE FUNDO (canvas leve)
--------------------------------------------------------- */
(function particles(){
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let w, h, dots;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(50, Math.floor((w * h) / 26000));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.4 + 0.4, s: Math.random() * 0.25 + 0.05,
      o: Math.random() * 0.5 + 0.15
    }));
  }

  function tick(){
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#C9A24B';
    dots.forEach(d => {
      ctx.globalAlpha = d.o;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
      d.y -= d.s;
      if(d.y < -5) d.y = h + 5;
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resize);
  resize();
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) tick();
})();

/* ---------------------------------------------------------
   CONFETE DOURADO DISCRETO (ao revelar resultado)
--------------------------------------------------------- */
function launchConfetti(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#C9A24B', '#E4C878', '#F3EFE6'];
  const pieces = Array.from({ length: 60 }, () => ({
    x: Math.random() * canvas.width, y: -20 - Math.random() * canvas.height * 0.3,
    r: Math.random() * 4 + 2, speedY: Math.random() * 2 + 1.5, speedX: (Math.random() - 0.5) * 1.2,
    rot: Math.random() * Math.PI, rotSpeed: (Math.random() - 0.5) * 0.15,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frame = 0;
  const maxFrames = 180;

  function draw(){
    frame++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.speedX; p.y += p.speedY; p.rot += p.rotSpeed;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, 1 - frame / maxFrames);
      ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.8);
      ctx.restore();
    });
    if(frame < maxFrames) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

window.addEventListener('resize', () => {
  const c = document.getElementById('confetti-canvas');
  c.width = window.innerWidth; c.height = window.innerHeight;
});

/* ---------------------------------------------------------
   PRELOADER — remove após primeiro paint
--------------------------------------------------------- */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('preloader').classList.add('hidden'), 350);
});
