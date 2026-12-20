const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const form = document.getElementById('notify-form');
const emailInput = document.getElementById('email-input');
const messageEl = document.getElementById('form-message');

if (form && emailInput && messageEl) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    messageEl.className = 'form-message';

    if (!isValid) {
      messageEl.textContent = 'Please enter a valid email address.';
      messageEl.classList.add('is-error');
      emailInput.focus();
      return;
    }

    // Demo feedback only — connect to Formspree, Resend, or your API in production.
    messageEl.textContent = `Thanks! We've noted ${email} for our launch update (demo mode).`;
    messageEl.classList.add('is-success');
    form.reset();
  });
}
