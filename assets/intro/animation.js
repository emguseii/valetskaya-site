window.playFigmaIntro = async function (hero, eyes) {
  const stage = hero.querySelector('.stage') ?? hero;
  const frame = stage.querySelector('.win');
  const name = stage.querySelector('.intro-name');
  const offer = stage.querySelector('.intro-offer');
  const labels = [...stage.querySelectorAll('.intro-labels li')];
  const storyboard = document.documentElement.classList.contains('intro-motion-preview')
    && !hero.classList.contains('intro-figma-mobile');
  const storyboardCopy = [
    ['Статистика', 'NEW · единый раздел'],
    ['Продуктовый дизайнер', ''],
    ['Онбординг автора', '+16% к\u00a0оформлению'],
    ['2,5 года ВКонтакте', ''],
    ['Медиастена', 'Сетка вместо ленты'],
    ['Команда опыта автора', '']
  ];
  const folderPreviews = {
    '#case-stat': ['assets/in-stat.webp', 'assets/case1-cover.webp'],
    '#case-path': ['assets/in-path.webp', 'assets/in-car.webp'],
    '#case-mediawall': [
      'assets/cases/mediawall/cover-main-dec10.webp',
      'assets/cases/mediawall/figma-before-dec10.webp',
      'assets/cases/mediawall/figma-card-types-formats-dec09.webp'
    ]
  };
  function addFolderPreviews(folder, sources) {
    const canAnimate = matchMedia('(any-hover: hover) and (prefers-reduced-motion: no-preference)');
    const directions = [[-58, -51, -12], [24, -77, 9], [67, -39, 15]];
    const flightLayer = document.createElement('span');
    flightLayer.className = 'intro-folder-flight';
    folder.append(flightLayer);
    let timer;
    let index = 0;
    const emit = () => {
      const [x, y, angle] = directions[index % directions.length];
      const preview = new Image();
      preview.className = 'intro-folder-preview';
      preview.alt = '';
      preview.src = sources[index % sources.length];
      index += 1;
      flightLayer.append(preview);
      const flight = preview.animate([
        { transform: 'translate(-50%, 0) rotate(0deg) scale(.5)' },
        { transform: `translate(calc(-50% + ${x}px), ${y}px) rotate(${angle}deg) scale(1)` }
      ], { duration: 800, easing: 'linear' });
      preview.animate([
        { opacity: 0 },
        { opacity: 1, offset: .24 },
        { opacity: 1, offset: .6 },
        { opacity: 0 }
      ], { duration: 800 });
      flight.finished.then(() => preview.remove(), () => preview.remove());
    };
    const stop = () => {
      clearInterval(timer);
      timer = undefined;
    };
    folder.addEventListener('pointerenter', event => {
      if (!canAnimate.matches || event.pointerType === 'touch' || timer !== undefined) return;
      emit();
      timer = setInterval(emit, 240);
    });
    folder.addEventListener('pointerleave', stop);
    folder.addEventListener('pointercancel', stop);
    window.addEventListener('blur', stop);
  }
  const setStoryboardCopy = () => labels.forEach((label, index) => {
    const [titleText, detailText] = storyboardCopy[index];
    const folder = document.createElement('span');
    folder.className = 'intro-label__folder';
    folder.setAttribute('aria-hidden', 'true');
    const back = document.createElement('span');
    back.className = 'intro-label__folder-back';
    const imageFrame = document.createElement('span');
    imageFrame.className = 'intro-label__folder-image';
    const image = document.createElement('img');
    image.src = 'assets/intro/folder-storyboard.svg?v=intro-motion-storyboard-dec11';
    image.alt = '';
    imageFrame.append(image);
    back.append(imageFrame);
    const front = document.createElement('span');
    front.className = 'intro-label__folder-front';
    folder.append(back, front);
    const title = document.createElement('span');
    title.textContent = titleText;
    const detail = detailText && document.createElement('span');
    if (detail) { detail.className = 'intro-label__detail'; detail.textContent = detailText; }
    const caption = document.createElement('span');
    caption.className = 'intro-label__caption';
    caption.append(title);
    if (detail) caption.append(detail);
    const link = label.querySelector('a');
    if (link) {
      link.replaceChildren(folder, caption);
      label.replaceChildren(link);
      const previews = folderPreviews[link.getAttribute('href')];
      if (previews) addFolderPreviews(folder, previews);
    }
    else label.replaceChildren(folder, caption);
  });
  if (!storyboard) frame.classList.add('shown');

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
    if (storyboard) {
      setStoryboardCopy();
      if (name) name.style.opacity = '1';
      frame.style.opacity = '1';
      stage.querySelectorAll('.intro-motion-ropes path').forEach(path => { path.style.strokeDasharray = 'none'; path.style.strokeDashoffset = '0'; });
      labels.forEach(label => { label.style.opacity = '1'; });
      offer.style.opacity = '1';
      stage.querySelector('.intro-offer-detail').style.opacity = '.5';
    }
    eyes.sleep(false);
    return;
  }
  if (storyboard) eyes.pauseBlinking();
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
    eyes.holdCenter({ allowBlink: storyboard });
    const lid = frame.querySelector('.eyes__lid');
    lid.style.transitionDuration = '0ms';
    eyes.sleep(false);
    if (storyboard) return;
    setTimeout(() => {
      lid.style.transitionDuration = '';
      eyes.free({ waitForMouseMove: hero.classList.contains('intro-figma') });
    }, 1200);
  }

  if (storyboard) {
    const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
    setStoryboardCopy();
    const play = (element, frames, options) => {
      element.style.opacity = '1';
      return element.animate(frames, options).finished;
    };
    const calmRise = [
      { opacity: 0, transform: 'translateY(8px)', filter: 'blur(3px)' },
      { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' }
    ];
    const easing = 'cubic-bezier(.22,.61,.36,1)';
    if (name) {
      await play(name, calmRise, { duration: 320, easing, fill: 'both' });
      await wait(125);
    }
    await play(frame, calmRise, { duration: 340, easing, fill: 'both' });
    await wait(90);

    const ropes = [...stage.querySelectorAll('.intro-motion-ropes path')];
    const lineStarts = [110, 0, 70, 180, 260, 230];
    const lengths = ropes.map(path => path.getTotalLength());
    const together = new URLSearchParams(location.search).get('folders') === 'together';
    const rowsByPath = [1, 0, 0, 1, 2, 2];
    const rowEndTimes = [960, 1105, 1250];
    const drawing = ropes.map((path, index) => {
      const length = lengths[index];
      const reversed = path.dataset.reverse === 'true';
      const hiddenOffset = reversed ? -length : length;
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${hiddenOffset}`;
      path.style.opacity = '1';
      const delay = lineStarts[index];
      const duration = rowEndTimes[rowsByPath[index]] - delay;
      return path.animate(
        [{ strokeDashoffset: hiddenOffset }, { strokeDashoffset: 0 }],
        { delay, duration, easing: 'cubic-bezier(.22,.56,.52,.86)', fill: 'forwards' }
      ).finished;
    });
    const allDrawn = Promise.all(drawing);
    const rowsDrawn = rowEndTimes.map((_, row) =>
      Promise.all(drawing.filter((_, index) => rowsByPath[index] === row))
    );
    const svg = ropes[0].ownerSVGElement;
    const mask = svg.querySelector('mask');
    const folderFade = { duration: 315, easing: 'ease-in-out' };
    const addFolderCutout = folder => {
      const front = folder.querySelector('.intro-label__folder-front').getBoundingClientRect();
      const bounds = svg.getBoundingClientRect();
      const { width, height } = svg.viewBox.baseVal;
      const cutout = document.createElementNS(svg.namespaceURI, 'rect');
      cutout.setAttribute('x', (front.left - bounds.left) * width / bounds.width);
      cutout.setAttribute('y', (front.top - bounds.top) * height / bounds.height);
      cutout.setAttribute('width', front.width * width / bounds.width);
      cutout.setAttribute('height', front.height * height / bounds.height);
      cutout.setAttribute('rx', '9.4');
      cutout.setAttribute('fill', 'black');
      mask.append(cutout);
      cutout.animate([{ opacity: 0 }, { opacity: 1 }], folderFade);
    };
    await Promise.all(labels.map(async (label, index) => {
      await (together ? allDrawn : rowsDrawn[Math.floor(index / 2)]);
      if (together ? index === 0 : index % 2 === 0) document.dispatchEvent(new Event('portfolio:intro-pair'));
      addFolderCutout(label);
      await play(label, [{ opacity: 0 }, { opacity: 1 }], { ...folderFade, fill: 'both' });
    }));
    await Promise.all(ropes.map((path, index) => {
      const length = lengths[index];
      const hiddenOffset = path.dataset.reverse === 'true' ? length : -length;
      return path.animate(
        [{ strokeDashoffset: 0 }, { strokeDashoffset: hiddenOffset }],
        { duration: 760, easing: 'cubic-bezier(.4,0,.8,.4)', fill: 'forwards' }
      ).finished;
    }));
    ropes.forEach(path => { path.style.opacity = '0'; });
    openEyes();
    await play(offer, appear, { duration: 450, easing, fill: 'both' });
    frame.querySelector('.eyes__lid').style.transitionDuration = '';
    eyes.free({ waitForMouseMove: true });
    const detail = stage.querySelector('.intro-offer-detail');
    eyes.resumeBlinking(0);
    await play(detail, [{ opacity: 0 }, { opacity: .5 }], { duration: 500, easing, fill: 'both' });
    document.dispatchEvent(new Event('portfolio:intro-line'));
    return;
  }
  await Promise.all([name, frame, folder].filter(Boolean).map(element => reveal(element, 0, 300)));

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
