// Find the menu button and navigation on either page.
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#main-navigation');

if (menuButton && navigation) { // only set up the menu if both elements exist
  const menuLabel = menuButton.querySelector('span');
  const menuLines = menuButton.querySelector('.menu-lines');

  menuButton.addEventListener('click', () => { // open or close the mobile menu
    const open = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(open)); // tell assistive technology whether the menu is open
    menuLabel.textContent = open ? 'Close' : 'Menu';
    menuLines.classList.toggle('is-open', open);
  });

  navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { // close the menu when a link is selected
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuLabel.textContent = 'Menu';
    menuLines.classList.remove('is-open');
  }));
}

// Find the contact form and its fields on the home page.
const contactForm = document.querySelector('.contact-form');
if (contactForm) { // the music videos page does not have a contact form
  const status = contactForm.querySelector('.form-status');
  const fields = {
    name: contactForm.elements.name,
    email: contactForm.elements.email,
    subject: contactForm.elements.subject,
    message: contactForm.elements.message
  };

  const showError = (field, message) => { // mark an invalid field and show its error message
    field.setAttribute('aria-invalid', 'true');
    contactForm.querySelector(`#${field.name}-error`).textContent = message;
  };

  const clearErrors = () => { // remove previous errors before checking the form again
    Object.values(fields).forEach((field) => {
      field.removeAttribute('aria-invalid');
      contactForm.querySelector(`#${field.name}-error`).textContent = '';
    });
    status.textContent = '';
    status.classList.remove('is-error');
  };

  contactForm.addEventListener('submit', (event) => { // check the form when the user presses send
    event.preventDefault(); // stop the prototype form from submitting normally
    clearErrors();
    let firstInvalidField;

    if (fields.name.value.trim().length < 2) { // require at least two characters for the name
      showError(fields.name, 'Please enter your name.');
      firstInvalidField = fields.name;
    }

    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim()); // check the email format
    if (!emailIsValid) {
      showError(fields.email, 'Please enter a valid email address.');
      firstInvalidField ||= fields.email;
    }

    if (!fields.subject.value) { // check that an enquiry type has been selected
      showError(fields.subject, 'Please select an enquiry type.');
      firstInvalidField ||= fields.subject;
    }

    if (!fields.message.value.trim()) { // check that the message is not empty
      showError(fields.message, 'Please enter a message.');
      firstInvalidField ||= fields.message;
    }

    if (firstInvalidField) { // display a summary and focus the first invalid field
      status.textContent = 'Please correct the highlighted fields.';
      status.classList.add('is-error');
      firstInvalidField.focus();
      return;
    }

    status.textContent = 'Thank you. This is a test form only, so your message has not been sent.'; // explain that the prototype does not send the message
  });
}

// Find the video thumbnails, player and close control on the music videos page.
const videoButtons = document.querySelectorAll('.video-card');
const playerSection = document.querySelector('#video-player');
const playerFrame = document.querySelector('#video-frame');
const playerTitle = document.querySelector('#player-title');
const closePlayer = document.querySelector('#close-player');
let selectedVideoButton;

if (videoButtons.length && playerSection && playerFrame && playerTitle && closePlayer) { // only set up the player when its elements exist
  videoButtons.forEach((button) => button.addEventListener('click', () => {
    selectedVideoButton = button; // remember the selected thumbnail so focus can return to it
    playerTitle.textContent = `${button.dataset.title} — press play to watch`; // show which video was selected
    playerFrame.src = `https://www.youtube-nocookie.com/embed/${button.dataset.videoId}?autoplay=1&rel=0`; // load the selected YouTube video
    playerSection.hidden = false; // reveal the player
    playerSection.scrollIntoView({ behavior: 'smooth', block: 'start' }); // bring the player into view
    closePlayer.focus({ preventScroll: true }); // give keyboard focus to the close button without interrupting the scroll
  }));

  const hidePlayer = () => { // close the player and return to the selected video
    playerFrame.src = ''; // unload the video so it stops playing
    playerSection.hidden = true;
    if (selectedVideoButton) selectedVideoButton.focus(); // return keyboard focus to the thumbnail
  };

  closePlayer.addEventListener('click', hidePlayer); // allow the close button to hide the player
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !playerSection.hidden) hidePlayer(); // also close the player with Escape
  });
}

// Automatically show the current year in the footer.
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
