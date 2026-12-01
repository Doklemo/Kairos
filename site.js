const menu = document.querySelector('.menu-toggle');
const links = document.querySelector('#navigation');

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
}

menu.hidden = false;
menu.addEventListener('click', (event) => {
  const isOpen = menu.getAttribute('aria-expanded') === 'true';
  links.toggleAttribute('data-pointer-open', !isOpen && event.detail > 0);
  menu.setAttribute('aria-expanded', String(!isOpen));
});
links.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});


const blocks = document.querySelector('.approach-art');
if (blocks && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const entrance = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      blocks.classList.add('has-arrived');
      entrance.disconnect();
    }
  }, { threshold: 0.35 });
  entrance.observe(blocks);
}
