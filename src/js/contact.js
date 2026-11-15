document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const message = form.querySelector('.form-message');
  const email = form.querySelector('input[type="email"]');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const fields = [...form.querySelectorAll('[required]')];

  const validateField = (field, showMessage = false) => {
    const isEmail = field === email;
    const isValid = field.value.trim().length > 0 && (!isEmail || emailPattern.test(field.value.trim()));
    let validationMessage = '';
    if (!isValid) {
      validationMessage = isEmail && field.value.trim()
        ? 'Enter a valid email address.'
        : 'This field is required.';
    }
    field.setCustomValidity(validationMessage);
    field.setAttribute('aria-invalid', String(!isValid));
    if (showMessage && !isValid) message.textContent = field.validationMessage;
    return isValid;
  };

  fields.forEach((field) => {
    field.addEventListener('input', () => {
      validateField(field);
      if (message.textContent) message.textContent = '';
    });
    field.addEventListener('blur', () => validateField(field, true));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const isValid = fields.map((field) => validateField(field, true)).every(Boolean);
    if (!isValid) {
      message.className = 'form-message error';
      message.textContent = 'Please complete all required fields with a valid email address.';
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    message.className = 'form-message success';
    message.textContent = 'Thanks! We will be in touch shortly.';
    form.reset();
    fields.forEach((field) => field.setAttribute('aria-invalid', 'false'));
  });
});
