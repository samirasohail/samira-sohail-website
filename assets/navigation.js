const header = document.querySelector('#header');
const menu = document.querySelector('#mobile-menu');
const menuButtons = [...header.querySelectorAll('.header-burger-btn')];

function setMenuOpen(open) {
  document.body.classList.toggle('header--menu-open', open);
  menu.inert = !open;

  for (const button of menuButtons) {
    button.classList.toggle('burger--active', open);
    button.setAttribute('aria-expanded', String(open));
  }
}

for (const button of menuButtons) {
  button.addEventListener('click', () => {
    setMenuOpen(menu.inert);
    if (!menu.inert) menu.querySelector('a[href]').focus();
  });
}

menu.addEventListener('click', (event) => {
  if (event.target.closest('a[href]')) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || menu.inert) return;
  setMenuOpen(false);
  menuButtons.find((button) => button.offsetWidth > 0)?.focus();
});

const desktop = window.matchMedia('(min-width: 768px)');
desktop.addEventListener('change', () => setMenuOpen(false));

new ResizeObserver(() => {
  document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
}).observe(header);

// The original image layouts stack when their block has limited space.
const imageLayoutObserver = new ResizeObserver((entries) => {
  for (const {target, contentRect} of entries) {
    target.classList.toggle('sqs-narrow-width', contentRect.width < 480);
  }
});

for (const layout of document.querySelectorAll('.image-block-v2')) {
  imageLayoutObserver.observe(layout);
}
