{
  const Audio = window.AudioContext || window.webkitAudioContext;
  const toggle = document.querySelector('.sound-toggle');
  if (Audio && toggle) {
    const preference = 'portfolio-ui-sound';
    const controls = 'a[href], button, summary, [role="button"]';
    let enabled = true;
    try { enabled = localStorage.getItem(preference) !== 'off'; } catch {}
    let context, hoverTimer, lastSound = -Infinity;
    const buffers = new Map();

    const showPreference = () => toggle.setAttribute('aria-pressed', String(enabled));
    showPreference();
    toggle.hidden = false;

    const cue = (type) => {
      if (!enabled || context?.state !== 'running' || document.hidden) return;
      const now = context.currentTime;
      if (type === 'hover' && now - lastSound < .12) return;
      if (!buffers.has(type)) {
        const click = type === 'click';
        const duration = click ? .064 : .036;
        const frequency = click ? 530 : 1040;
        const volume = click ? .105 : .048;
        const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
        const samples = buffer.getChannelData(0);
        for (let i = 0; i < samples.length; i++) {
          const time = i / context.sampleRate;
          const attack = Math.min(time / .0015, 1);
          const decay = Math.exp(-6 * time / duration);
          const phase = 2 * Math.PI * frequency * time;
          const tap = (Math.random() * 2 - 1) * Math.exp(-time / .003);
          samples[i] = volume * attack * decay * (.7 * Math.sin(phase) + .2 * Math.sin(phase * 2.4) + .1 * tap);
        }
        buffers.set(type, buffer);
      }
      const source = context.createBufferSource();
      source.buffer = buffers.get(type);
      source.connect(context.destination);
      source.start();
      lastSound = now;
    };

    const controlFor = target => {
      const control = target instanceof Element ? target.closest(controls) : null;
      return control && !control.closest(':disabled, [aria-disabled="true"], [inert]') ? control : null;
    };
    document.addEventListener('pointerover', event => {
      const control = controlFor(event.target);
      if (event.pointerType !== 'mouse' || !control || control.contains(event.relatedTarget)) return;
      clearTimeout(hoverTimer);
      if (enabled && context?.state === 'running') {
        hoverTimer = setTimeout(() => cue('hover'), control.matches('.folder') ? 200 : 70);
      }
    }, {passive:true});
    document.addEventListener('pointerout', event => {
      const control = controlFor(event.target);
      if (control && !control.contains(event.relatedTarget)) clearTimeout(hoverTimer);
    }, {passive:true});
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
