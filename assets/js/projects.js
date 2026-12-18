// Shared by the five project pages.
document.querySelectorAll('.navbar-burger').forEach(button => {
  button.tabIndex = 0;
  button.addEventListener('click', () => {
    const open = button.classList.toggle('is-active');
    button.setAttribute('aria-expanded', String(open));
    button.closest('nav').querySelector('.navbar-menu').classList.toggle('is-active', open);
  });
  button.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      button.click();
    }
  });
});

document.querySelectorAll('.bal-container-small').forEach(box => {
  const inset = box.querySelector('.bal-before-inset');
  const before = box.querySelector('.bal-before');
  const handle = box.querySelector('.bal-handle');
  const resize = () => { inset.style.width = box.clientWidth + 'px'; };
  resize();
  new ResizeObserver(resize).observe(box);
  box.style.touchAction = 'pan-y';
  function move(percent) {
    const position = Math.max(0, Math.min(100, percent)) + '%';
    before.style.width = position;
    handle.style.left = position;
  }
  move(50);
  function follow(event) {
    const rect = box.getBoundingClientRect();
    move(100 * (event.clientX - rect.left) / rect.width);
  }
  box.addEventListener('pointerdown', follow);
  box.addEventListener('pointermove', follow);
});
