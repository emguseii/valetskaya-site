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
        const duration = click ? .19 : .14;
        const frequency = click ? 587.33 : 783.99;
        const volume = click ? .085 : .052;
        const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
        const samples = buffer.getChannelData(0);
        for (let i = 0; i < samples.length; i++) {
          const time = i / context.sampleRate;
          const progress = time / duration;
          const attack = Math.sin(Math.PI / 2 * Math.min(time / .018, 1)) ** 2;
          const decay = (1 - progress) ** 2.7;
          const phase = 2 * Math.PI * frequency * time;
          const overtoneTime = Math.max(0, time - .022);
          const shimmer = Math.min(overtoneTime / .027, 1);
          const overtone = Math.sin(2 * Math.PI * frequency * 1.5 * overtoneTime);
          samples[i] = volume * attack * decay * (.78 * Math.sin(phase) + .22 * shimmer * overtone);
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
      if (event.pointerType !== 'mouse' || !control?.closest('#contacts') || control.contains(event.relatedTarget)) return;
      clearTimeout(hoverTimer);
      if (enabled && context?.state === 'running') {
        hoverTimer = setTimeout(() => cue('hover'), 70);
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
