const folder = document.querySelector('.intro-folder');
const cases = document.querySelector('#cases');
const thread = document.createElement('div');
thread.className = 'intro-thread';
thread.setAttribute('aria-hidden', 'true');
document.body.append(thread);

function alignThread() {
  const button = folder.getBoundingClientRect();
  const start = button.bottom + scrollY;
  const firstCase = cases.querySelector('.nc__big--1') ?? cases.querySelector('.case') ?? cases;
  const end = firstCase.getBoundingClientRect().top + scrollY;
  thread.style.left = `${button.left + button.width / 2 + scrollX}px`;
  thread.style.top = `${start}px`;
  thread.style.height = `${Math.max(0, end - start)}px`;
}

new ResizeObserver(alignThread).observe(document.body);
addEventListener('resize', alignThread);
addEventListener('load', alignThread);
alignThread();
