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
    // Each note is [frequency, start time, duration, amplitude] from the Glow preview.
    const glow = {
      hover: [[880, 0, .15, .13], [1318.51, .019, .19, .044], [1760, .051, .16, .019]],
      click: [[659.25, 0, .19, .19], [987.77, .024, .23, .09], [1318.51, .062, .20, .041]],
    };

    const showPreference = () => toggle.setAttribute('aria-pressed', String(enabled));
    showPreference();
    toggle.hidden = false;

    const cue = type => {
      if (!enabled || context?.state !== 'running' || document.hidden) return;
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
      hoverTimer = setTimeout(() => cue('hover'), 70);
    }, { passive: true });
    document.addEventListener('pointerout', event => {
      const control = controlFor(event.target);
      if (control?.closest('#contacts') && !control.contains(event.relatedTarget)) clearTimeout(hoverTimer);
    }, { passive: true });
    document.addEventListener('click', event => {
      const control = controlFor(event.target);
      if (!control || !event.isTrusted) return;
      clearTimeout(hoverTimer);
      if (control === toggle) {
        enabled = !enabled;
        showPreference();
        try { localStorage.setItem(preference, enabled ? 'on' : 'off'); } catch {}
      }
      if (!enabled) return;
      try {
        context ||= new Audio();
        if (context.state === 'running') cue('click');
        else context.resume().then(() => cue('click')).catch(() => {});
      } catch {}
    }, true);
  }
}
