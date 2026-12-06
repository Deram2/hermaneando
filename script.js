(() => {
  const wheel = document.querySelector('#wheel');
  const cabinsEl = document.querySelector('#cabins');
  const spokesEl = document.querySelector('#spokes');
  const nextButton = document.querySelector('#nextButton');
  const musicButton = document.querySelector('#musicButton');
  const audio = document.querySelector('#backgroundMusic');
  const modal = document.querySelector('#messageModal');
  const letter = document.querySelector('#letter');
  const closeButton = document.querySelector('#closeButton');
  let current = 0;
  let turns = 0;
  let busy = false;
  let returnFocus = null;

  // Sis rayos, uno por cada cabina.
  for (let i = 0; i < 6; i++) {
    const spoke = document.createElement('i');
    spoke.className = 'spoke';
    spoke.style.transform = `rotate(${i * 60}deg)`;
    spokesEl.appendChild(spoke);
  }

  const memories = window.MEMORIES || [];
  memories.forEach((memory, index) => {
    const cabin = document.createElement('div');
    cabin.className = 'cabin';
    // La primera foto inicia en la cabina inferior; cada clic trae la siguiente allí.
    cabin.style.setProperty('--angle', `${180 + index * 60}deg`);
    cabin.innerHTML = `<button type="button" aria-label="Abrir recuerdo ${index + 1}"><img src="${memory.photo}" alt="Foto ${index + 1}" loading="lazy"><span class="cabin-label">Parada ${index + 1}</span></button>`;
    cabin.querySelector('button').addEventListener('click', () => openMessage(index, cabin.querySelector('button')));
    cabinsEl.appendChild(cabin);
  });

  function positionAt(index, animate = true) {
    current = (index + memories.length) % memories.length;
    turns = -current;
    wheel.style.transitionDuration = animate ? '1.45s' : '0s';
    wheel.style.setProperty('--spin', `${turns * 60}deg`);
    document.querySelectorAll('.cabin').forEach((cabin, i) => {
      cabin.classList.toggle('active', i === current);
      cabin.setAttribute('aria-current', i === current ? 'true' : 'false');
    });
    window.setTimeout(() => { wheel.style.transitionDuration = ''; }, 1500);
  }

  function nextStop() {
    if (busy || modal.classList.contains('open')) return;
    busy = true;
    current = (current + 1) % memories.length;
    turns -= 1;
    wheel.style.setProperty('--spin', `${turns * 60}deg`);
    window.setTimeout(() => { busy = false; }, 1480);
  }

  function openMessage(index, trigger) {
    const memory = memories[index];
    if (!memory) return;
    returnFocus = trigger;
    document.querySelector('#modalPhoto').src = memory.photo;
    document.querySelector('#modalPhoto').alt = `Foto de la parada ${index + 1}`;
    document.querySelector('#stopNumber').textContent = String(index + 1);
    document.querySelector('#letterTitle').textContent = memory.title || `Parada ${index + 1}`;
    document.querySelector('#letterMessage').textContent = memory.message || 'Agrega tu mensaje en assets/mensajes.';
    modal.classList.remove('closing');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    closeButton.focus();
  }
  function closeMessage() {
    if (!modal.classList.contains('open')) return;
    modal.classList.add('closing');
    window.setTimeout(() => {
      modal.classList.remove('open', 'closing');
      modal.setAttribute('aria-hidden', 'true');
      returnFocus?.focus();
    }, 470);
  }

  nextButton.addEventListener('click', nextStop);
  closeButton.addEventListener('click', closeMessage);
  modal.addEventListener('click', e => { if (e.target.dataset.close) closeMessage(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMessage(); });
  musicButton.addEventListener('click', async () => {
    if (!audio.src) { musicButton.querySelector('span').textContent = 'Agrega musica.mp3'; return; }
    try {
      if (audio.paused) { await audio.play(); musicButton.setAttribute('aria-pressed','true'); musicButton.querySelector('span').textContent = 'Pausar música'; }
      else { audio.pause(); musicButton.setAttribute('aria-pressed','false'); musicButton.querySelector('span').textContent = 'Activar música'; }
    } catch { musicButton.querySelector('span').textContent = 'Toca para reproducir'; }
  });

  if (memories.length) {
    audio.src = 'assets/musica/musica.mp3';
    positionAt(0, false);
  } else {
    nextButton.disabled = true;
  }
})();
