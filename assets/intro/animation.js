window.playFigmaIntro = async function (hero, eyes) {
  const stage = hero.querySelector('.stage') ?? hero;
  const frame = stage.querySelector('.win');
  const offer = stage.querySelector('.intro-offer');
  const labels = [...stage.querySelectorAll('.intro-labels li')];
  frame.classList.add('shown');

  function fitOffer() {
    offer.style.fontSize = '';
    const sample = document.createRange();
    sample.selectNodeContents(offer.firstChild);
    const target = frame.getBoundingClientRect().width;
    const current = sample.getBoundingClientRect().width;
    if (target && current > target) offer.style.fontSize = `${parseFloat(getComputedStyle(offer).fontSize) * target / current}px`;
  }
  fitOffer();
  document.fonts.ready.then(fitOffer);
  new ResizeObserver(fitOffer).observe(frame);

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    eyes.sleep(false);
    return;
  }
  eyes.sleep(true);
  const appear = [{ opacity: 0 }, { opacity: 1 }];
  const easing = 'cubic-bezier(.22,.61,.36,1)';
  const folder = stage.querySelector('.intro-folder');
  const drawLine = hero.classList.contains('intro-figma') && document.documentElement.classList.contains('case-folderless-preview');
  const offerFromStart = drawLine;
  const captions = offerFromStart ? [...labels, folder] : [offer, ...labels, folder];
  for (const element of captions) element.style.opacity = '0';

  const reveal = (element, delay = 0, duration = 240) => {
    element.style.opacity = '1';
    return element.animate(appear, { delay, duration, easing, fill: 'backwards' }).finished;
  };
  function openEyes() {
    eyes.holdCenter();
    const lid = frame.querySelector('.eyes__lid');
    lid.style.transitionDuration = '0ms';
    eyes.sleep(false);
    setTimeout(() => {
      lid.style.transitionDuration = '';
      eyes.free({ waitForMouseMove: hero.classList.contains('intro-figma') });
    }, 1200);
  }

  const name = stage.querySelector('.intro-name');
  await Promise.all([name, frame, folder].map(element => reveal(element, 0, 300)));

  const pop = [
    { opacity: 0, transform: 'translateY(3px) scale(.97)' },
    { opacity: 1, transform: 'translateY(0) scale(1)' }
  ];
  const eyesPairStart = Math.min(4, Math.max(0, labels.length - (labels.length % 2 || 2)));
  for (let i = 0; i < labels.length; i += 2) {
    if (i === eyesPairStart) {
      openEyes();
      if (drawLine) document.dispatchEvent(new Event('portfolio:intro-line'));
    }
    document.dispatchEvent(new Event('portfolio:intro-pair'));
    await Promise.all(labels.slice(i, i + 2).map(label => {
      label.style.opacity = '1';
      return label.animate(pop, { duration: drawLine ? 250 : 170, easing }).finished;
    }));
  }
  if (!labels.length) openEyes();
  if (!offerFromStart) await reveal(offer);
};
