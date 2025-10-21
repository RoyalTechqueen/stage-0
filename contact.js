const form = document.getElementById('contactForm');
const successMsg = document.querySelector('[data-testid="test-contact-success"]');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const subject = form.subject.value.trim();
  const message = form.message.value.trim();

  let isValid = true;

  // Reset previous messages
  document.querySelectorAll('.error').forEach(err => err.textContent = '');
  successMsg.textContent = '';

  if (!name) {
    document.querySelector('[data-testid="test-contact-error-name"]').textContent = 'Full name is required.';
    isValid = false;
  }

  if (!email || !/\S+@\S+\.\S+/.test(email)) {
    document.querySelector('[data-testid="test-contact-error-email"]').textContent = 'Please enter a valid email.';
    isValid = false;
  }

  if (!subject) {
    document.querySelector('[data-testid="test-contact-error-subject"]').textContent = 'Subject is required.';
    isValid = false;
  }

  if (message.length < 10) {
    document.querySelector('[data-testid="test-contact-error-message"]').textContent = 'Message must be at least 10 characters.';
    isValid = false;
  }

  if (isValid) {
    successMsg.textContent = 'Thank you for reaching out! We’ll get back to you soon.';
    form.reset();
  }
});
