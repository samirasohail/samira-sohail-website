const header = document.querySelector('#header');
const menu = document.querySelector('#mobile-menu');
const menuButtons = [...header.querySelectorAll('.header-burger-btn')];
const menuLinks = [...menu.querySelectorAll('a[href]')];
const pageContent = document.querySelectorAll('main, footer');
const mobileNavigation = window.matchMedia('(max-width: 799px), (pointer: coarse) and (max-width: 1024px)');

function visibleMenuButton() {
  return menuButtons.find((button) => button.offsetWidth > 0);
}

function setMenuOpen(open) {
  document.body.classList.toggle('header--menu-open', open);
  menu.inert = !open;

  for (const element of pageContent) {
    element.inert = open;
  }

  for (const button of menuButtons) {
    button.classList.toggle('burger--active', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (open) menuLinks[0]?.focus();
}

for (const button of menuButtons) {
  button.addEventListener('click', () => {
    setMenuOpen(menu.inert);
    if (menu.inert) visibleMenuButton()?.focus();
  });
}

menu.addEventListener('click', (event) => {
  if (!event.target.closest('a[href]')) return;
  setMenuOpen(false);
  visibleMenuButton()?.focus();
});

document.addEventListener('keydown', (event) => {
  if (menu.inert) return;

  const button = visibleMenuButton();
  if (event.key === 'Escape') {
    setMenuOpen(false);
    button?.focus();
    return;
  }
  if (event.key !== 'Tab') return;

  const focusOrder = [button, ...menuLinks].filter(Boolean);
  const current = focusOrder.indexOf(document.activeElement);
  const offset = event.shiftKey ? -1 : 1;
  const next = (current + offset + focusOrder.length) % focusOrder.length;
  event.preventDefault();
  focusOrder[next]?.focus();
});

mobileNavigation.addEventListener('change', () => {
  if (mobileNavigation.matches || menu.inert) return;
  const currentPageFocused = menu.contains(document.activeElement) || menuButtons.includes(document.activeElement);
  setMenuOpen(false);
  if (currentPageFocused) {
    const nav = header.querySelector('.header-display-desktop .header-nav');
    (nav?.querySelector('[aria-current="page"]') || nav?.querySelector('a[href]'))?.focus();
  }
});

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
