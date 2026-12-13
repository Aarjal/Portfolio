document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.getElementById('menuToggle');
  const navigation = document.getElementById('navLinks');

  function setMenuOpen(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation.classList.toggle('is-open', open);
  }

  menuButton.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submitButton = form.querySelector('button[type="submit"]');
    const buttonLabel = submitButton.querySelector('span:first-child');
    submitButton.disabled = true;
    buttonLabel.textContent = 'Sending…';
    feedback.textContent = '';
    feedback.classList.remove('is-error');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      const result = await response.json();
      if (!response.ok || result.success === false) throw new Error('Message could not be sent');
      form.reset();
      feedback.textContent = 'Thanks for the note. I’ll get back to you when I can.';
    } catch (error) {
      feedback.textContent = 'That didn’t go through. Please email me directly at aarjalbhattarai@gmail.com.';
      feedback.classList.add('is-error');
    } finally {
      submitButton.disabled = false;
      buttonLabel.textContent = 'Send a note';
    }
  });
});
