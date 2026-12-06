{
  const Audio = window.AudioContext || window.webkitAudioContext;
  const toggle = document.querySelector('.sound-toggle');
  if (Audio && toggle) {
    const preference = 'portfolio-ui-sound';
    const controls = 'a[href], button, summary, [role="button"]';
    let enabled = true;
    try { enabled = localStorage.getItem(preference) !== 'off'; } catch {}
    let context, hoverTimer, lastCue = -Infinity;
    const buffers = new Map();
    // Each note is [frequency, start time, duration, amplitude].
    const glow = {
      intro: [[880, 0, .105, .055], [1318.51, .014, .12, .016]],
      hover: [[880, 0, .15, .13], [1318.51, .019, .19, .044], [1760, .051, .16, .019]],
      open: [[659.25, 0, .19, .19], [987.77, .024, .23, .09], [1318.51, .062, .20, .041]],
      locked: [[370, 0, .105, .14], [220, .09, .16, .16]],
      turn: [[987.77, 0, .15, .115], [659.25, .026, .17, .145]],
    };

    const soundReady = () => enabled && context?.state === 'running';
    const showPreference = () => {
      const playing = soundReady();
      toggle.setAttribute('aria-pressed', String(playing));
      toggle.title = playing ? 'Выключить звуки' : 'Включить звуки';
    };
    showPreference();
    toggle.hidden = false;

    const cue = type => {
      if (!soundReady() || document.hidden) return;
      const now = context.currentTime;
      if (type === 'hover' && now - lastCue < .15) return;
      if (!buffers.has(type)) {
        const rate = context.sampleRate;
        const notes = glow[type];
        const duration = Math.max(...notes.map(([, start, length]) => start + length));
        const buffer = context.createBuffer(1, Math.ceil(rate * duration), rate);
        const samples = buffer.getChannelData(0);
        for (const [frequency, start, length, amplitude] of notes) {
          const offset = Math.round(start * rate);
          for (let i = 0; i < Math.round(length * rate) && offset + i < samples.length; i++) {
            const time = i / rate;
            const attack = Math.sin(Math.min(time / .022, 1) * Math.PI / 2) ** 2;
            const tail = (1 - time / length) ** 2;
            samples[offset + i] += amplitude * attack * tail * Math.sin(2 * Math.PI * frequency * time);
          }
        }
        buffers.set(type, buffer);
      }
      const source = context.createBufferSource();
      source.buffer = buffers.get(type);
      source.connect(context.destination);
      source.start();
      lastCue = now;
    };

    const controlFor = target => {
      const control = target instanceof Element ? target.closest(controls) : null;
      return control && !control.closest(':disabled, [aria-disabled="true"], [inert]') ? control : null;
    };
    document.addEventListener('pointerover', event => {
      const control = controlFor(event.target);
      if (event.pointerType !== 'mouse' || !control?.closest('#contacts') || control.contains(event.relatedTarget)) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => playIfReady('hover'), 70);
    }, { passive: true });
    document.addEventListener('pointerout', event => {
      const control = controlFor(event.target);
      if (control?.closest('#contacts') && !control.contains(event.relatedTarget)) clearTimeout(hoverTimer);
    }, { passive: true });
    const getContext = () => {
      if (!context) {
        context = new Audio();
        context.addEventListener('statechange', showPreference);
        showPreference();
      }
      return context;
    };

    const playIfReady = type => {
      if (!enabled) return;
      try {
        getContext();
        cue(type);
      } catch {}
    };

    const play = type => {
      clearTimeout(hoverTimer);
      if (!enabled) return;
      try {
        const audio = getContext();
        if (audio.state === 'running') {
          if (type) cue(type);
        } else {
          audio.resume().then(() => {
            showPreference();
            if (type) cue(type);
          }).catch(() => {});
        }
      } catch {}
    };

    const unlock = event => {
      if (!event.isTrusted || !enabled || soundReady() || controlFor(event.target) === toggle) return;
      if (navigator.userActivation?.isActive === false) return;
      play();
    };
    document.addEventListener('pointerdown', event => {
      if (event.pointerType === 'mouse') unlock(event);
    }, { capture: true, passive: true });
    document.addEventListener('pointerup', event => {
      if (event.pointerType !== 'mouse') unlock(event);
    }, { capture: true, passive: true });
    document.addEventListener('keydown', event => {
      if (!event.repeat && event.key !== 'Escape') unlock(event);
    }, true);

    document.addEventListener('portfolio:intro-pair', () => playIfReady('intro'));
    document.addEventListener('portfolio:turn', () => play('turn'));
    document.addEventListener('click', event => {
      const control = controlFor(event.target);
      if (!control || !event.isTrusted || control.matches('.case-modal__x, [data-gallery-step]')) return;
      if (control === toggle) {
        enabled = !soundReady();
        showPreference();
        try { localStorage.setItem(preference, enabled ? 'on' : 'off'); } catch {}
      }
      if (control.matches('[data-locked]')) { play('locked'); return; }
      play(control.matches('.cm__nav a, .cm__next a, .pile__tidy, .dc__again') ? 'turn' : 'open');
    }, true);
  }
}
