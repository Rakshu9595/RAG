/**
 * Rakshitha L U Portfolio - Accessible Contact Form Validation Module
 * Enhances standard HTML5 validation with ARIA attributes and live screen reader feedback.
 */

const ContactFormManager = (() => {
  const form = document.getElementById('contact-form');
  const statusAlert = document.getElementById('contact-status-alert');

  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('name-error'),
      validate: (val) => val.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).'
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('email-error'),
      validate: (val) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!val.trim()) return 'Please enter your email address.';
        if (!emailRegex.test(val.trim())) return 'Please enter a valid email address (e.g. name@example.com).';
        return '';
      }
    },
    subject: {
      input: document.getElementById('subject'),
      error: document.getElementById('subject-error'),
      validate: (val) => val.trim().length >= 3 ? '' : 'Please enter a subject (at least 3 characters).'
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('message-error'),
      validate: (val) => val.trim().length >= 10 ? '' : 'Please enter your message (at least 10 characters).'
    }
  };

  const validateField = (fieldName) => {
    const field = fields[fieldName];
    if (!field || !field.input) return true;

    const errorMsg = field.validate(field.input.value);
    
    if (errorMsg) {
      field.input.setAttribute('aria-invalid', 'true');
      if (field.error) {
        field.error.textContent = errorMsg;
        field.error.style.display = 'block';
      }
      return false;
    } else {
      field.input.setAttribute('aria-invalid', 'false');
      if (field.error) {
        field.error.textContent = '';
        field.error.style.display = 'none';
      }
      return true;
    }
  };

  const showStatus = (type, message) => {
    if (!statusAlert) return;
    statusAlert.className = `form-status-alert ${type}`;
    statusAlert.textContent = message;
    statusAlert.style.display = 'block';

    // Focus the alert for screen readers
    statusAlert.focus();
  };

  const clearStatus = () => {
    if (!statusAlert) return;
    statusAlert.className = 'form-status-alert';
    statusAlert.textContent = '';
    statusAlert.style.display = 'none';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    clearStatus();

    let isValid = true;
    let firstInvalidInput = null;

    Object.keys(fields).forEach((fieldName) => {
      const fieldValid = validateField(fieldName);
      if (!fieldValid) {
        isValid = false;
        if (!firstInvalidInput) {
          firstInvalidInput = fields[fieldName].input;
        }
      }
    });

    if (!isValid) {
      showStatus('error', 'Form submission failed. Please correct the highlighted errors above.');
      if (firstInvalidInput) {
        firstInvalidInput.focus();
      }
      return;
    }

    // Success Simulation
    showStatus('success', 'Thank you! Your message has been sent successfully. Rakshitha will get back to you shortly.');
    form.reset();

    // Reset ARIA states
    Object.keys(fields).forEach((fieldName) => {
      fields[fieldName].input.setAttribute('aria-invalid', 'false');
      if (fields[fieldName].error) {
        fields[fieldName].error.textContent = '';
        fields[fieldName].error.style.display = 'none';
      }
    });
  };

  const init = () => {
    if (!form) return;

    // Attach real-time validation on input/blur
    Object.keys(fields).forEach((fieldName) => {
      const input = fields[fieldName].input;
      if (input) {
        input.addEventListener('blur', () => validateField(fieldName));
        input.addEventListener('input', () => {
          if (input.getAttribute('aria-invalid') === 'true') {
            validateField(fieldName);
          }
        });
      }
    });

    form.addEventListener('submit', handleSubmit);
  };

  return { init };
})();

document.addEventListener('DOMContentLoaded', ContactFormManager.init);
