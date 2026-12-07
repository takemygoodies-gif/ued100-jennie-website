const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#main-navigation');

if (menuButton && navigation) {
  const menuLabel = menuButton.querySelector('span');
  const menuLines = menuButton.querySelector('.menu-lines');

  menuButton.addEventListener('click', () => {
    const open = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuLabel.textContent = open ? 'Close' : 'Menu';
    menuLines.classList.toggle('is-open', open);
  });

  navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuLabel.textContent = 'Menu';
    menuLines.classList.remove('is-open');
  }));
}

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    document.querySelector('.form-status').textContent = 'Thank you. Your message has been received in this prototype.';
  });
}

const videoButtons = document.querySelectorAll('.video-card');
const playerSection = document.querySelector('#video-player');
const playerFrame = document.querySelector('#video-frame');
const playerTitle = document.querySelector('#player-title');
const closePlayer = document.querySelector('#close-player');
let selectedVideoButton;

if (videoButtons.length && playerSection && playerFrame && playerTitle && closePlayer) {
  videoButtons.forEach((button) => button.addEventListener('click', () => {
    selectedVideoButton = button;
    playerTitle.textContent = `Now playing: ${button.dataset.title}`;
    playerFrame.src = `https://www.youtube-nocookie.com/embed/${button.dataset.videoId}?autoplay=1&rel=0`;
    playerSection.hidden = false;
    closePlayer.focus();
  }));

  const hidePlayer = () => {
    playerFrame.src = '';
    playerSection.hidden = true;
    if (selectedVideoButton) selectedVideoButton.focus();
  };

  closePlayer.addEventListener('click', hidePlayer);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !playerSection.hidden) hidePlayer();
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
