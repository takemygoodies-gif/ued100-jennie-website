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
  const status = contactForm.querySelector('.form-status');
  const fields = {
    name: contactForm.elements.name,
    email: contactForm.elements.email,
    subject: contactForm.elements.subject,
    message: contactForm.elements.message
  };

  const showError = (field, message) => {
    field.setAttribute('aria-invalid', 'true');
    contactForm.querySelector(`#${field.name}-error`).textContent = message;
  };

  const clearErrors = () => {
    Object.values(fields).forEach((field) => {
      field.removeAttribute('aria-invalid');
      contactForm.querySelector(`#${field.name}-error`).textContent = '';
    });
    status.textContent = '';
    status.classList.remove('is-error');
  };

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();
    let firstInvalidField;

    if (fields.name.value.trim().length < 2) {
      showError(fields.name, 'Please enter your name.');
      firstInvalidField = fields.name;
    }

    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim());
    if (!emailIsValid) {
      showError(fields.email, 'Please enter a valid email address.');
      firstInvalidField ||= fields.email;
    }

    if (!fields.subject.value) {
      showError(fields.subject, 'Please select an enquiry type.');
      firstInvalidField ||= fields.subject;
    }

    if (!fields.message.value.trim()) {
      showError(fields.message, 'Please enter a message.');
      firstInvalidField ||= fields.message;
    }

    if (firstInvalidField) {
      status.textContent = 'Please correct the highlighted fields.';
      status.classList.add('is-error');
      firstInvalidField.focus();
      return;
    }

    status.textContent = 'Thank you. This is a test form only, so your message has not been sent.';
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
    playerTitle.textContent = `${button.dataset.title} — press play to watch`;
    playerFrame.src = `https://www.youtube-nocookie.com/embed/${button.dataset.videoId}?autoplay=1&rel=0`;
    playerSection.hidden = false;
    playerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    closePlayer.focus({ preventScroll: true });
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
