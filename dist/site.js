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

const motion = matchMedia('(prefers-reduced-motion: reduce)');
const scenes = document.querySelectorAll('.approach-art, [data-motion-scene]');
if ('IntersectionObserver' in window && !motion.matches) {
  const entrance = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('has-arrived');
      entrance.unobserve(entry.target);
    }
  }, { threshold: 0.25 });
  scenes.forEach((scene) => entrance.observe(scene));
}

const photos = [...document.querySelectorAll('.gallery-tile')];
const dialog = document.querySelector('.photo-dialog');
if (dialog && typeof dialog.showModal === 'function') {
  const fullPhoto = dialog.querySelector('.photo-full');
  const title = dialog.querySelector('#photo-title');
  const count = dialog.querySelector('.photo-count');
  let current = 0;
  let opener;
  let photoTransition;

  function showPhoto(index, animate = false) {
    current = (index + photos.length) % photos.length;
    const tile = photos[current];
    fullPhoto.src = tile.href;
    fullPhoto.alt = tile.querySelector('img').alt;
    title.textContent = tile.querySelector('.gallery-label').firstChild.textContent.trim();
    count.textContent = `${current + 1} / ${photos.length}`;
    photoTransition?.cancel();
    if (animate && !motion.matches) {
      photoTransition = fullPhoto.animate([{ opacity: .45, scale: .985 }, { opacity: 1, scale: 1 }], {
        duration: 220, easing: 'cubic-bezier(.23, 1, .32, 1)'
      });
    }
  }

  photos.forEach((tile, index) => tile.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = tile;
    dialog.toggleAttribute('data-pointer-open', event.detail > 0);
    showPhoto(index);
    dialog.showModal();
  }));
  dialog.querySelectorAll('[data-photo-step]').forEach((button) => button.addEventListener('click', (event) => {
    showPhoto(current + Number(button.dataset.photoStep), event.detail > 0);
  }));
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));
}

const intro = document.querySelector('.meadow-intro');
const hero = document.querySelector('.hero[data-enter]');

function revealHero() {
  hero?.classList.add('hero-arriving');
}

if (intro && typeof intro.showModal === 'function' && !motion.matches && !location.hash) {
  const doors = intro.querySelector('.meadow-door--right');
  const meadow = new Image();
  let startTimer;
  let closeTimer;

  function finishIntro() {
    clearTimeout(startTimer);
    clearTimeout(closeTimer);
    if (intro.open) intro.close();
    revealHero();
  }

  function openDoors() {
    if (!intro.open || intro.classList.contains('is-opening')) return;
    intro.classList.add('is-opening');
    revealHero();
    closeTimer = setTimeout(finishIntro, 2500);
  }

  intro.addEventListener('cancel', (event) => {
    event.preventDefault();
    finishIntro();
  });
  motion.addEventListener('change', (event) => {
    if (event.matches && intro.open) finishIntro();
  });
  doors.addEventListener('transitionend', (event) => {
    if (event.propertyName === 'transform') finishIntro();
  });

  // An unavailable or slow illustration should never trap visitors at the entrance.
  meadow.src = 'assets/kairos-meadow.jpg';
  intro.showModal();
  startTimer = setTimeout(finishIntro, 1200);
  meadow.decode().then(() => {
    if (!intro.open) return;
    clearTimeout(startTimer);
    startTimer = setTimeout(openDoors, 950);
  }, finishIntro);
} else if (!location.hash) {
  revealHero();
}

const playArt = document.querySelector('.approach-art');
const replayPlay = document.querySelector('.play-replay');
if (playArt && replayPlay && typeof playArt.getAnimations === 'function') {
  replayPlay.hidden = false;
  replayPlay.addEventListener('click', () => {
    if (motion.matches) return;
    playArt.classList.add('has-arrived');
    for (const animation of playArt.getAnimations({ subtree: true })) {
      animation.currentTime = 0;
      animation.play();
    }
  });
}
