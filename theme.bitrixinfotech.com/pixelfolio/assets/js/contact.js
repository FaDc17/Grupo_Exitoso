/* ==========================================================================
   PixelFolio — Contact Form Validation & Submission (contact.js)
   Supports configurable form endpoints via [data-endpoint] or PIXELFOLIO_CONFIG.
   Handles package prefilling from ?package= query parameter.
   ========================================================================== */

(function () {
  function prefillPackageFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const pkg = params.get('package');
    if (!pkg) return;

    const map = {
      'starter-quest': {
        subject: 'Starter Quest Package Inquiry ($1,500)',
        projectType: 'Landing Page / Sprint',
        budget: '$1,500 – $3,000'
      },
      'full-campaign': {
        subject: 'Full Campaign Package Inquiry ($3,800)',
        projectType: 'Full Web Application',
        budget: '$3,000 – $6,000'
      },
      'custom-world': {
        subject: 'Custom World Enterprise Inquiry ($7,500+)',
        projectType: 'Design System & Product',
        budget: '$6,000+'
      }
    };

    const preset = map[pkg.toLowerCase()];
    if (!preset) return;

    document.querySelectorAll('[data-pf-contact-form]').forEach((form) => {
      const subjectInput = form.querySelector('[name="subject"]');
      const typeSelect = form.querySelector('[name="projectType"]');
      const budgetSelect = form.querySelector('[name="budget"]');
      const messageArea = form.querySelector('[name="message"]');

      if (subjectInput && !subjectInput.value) subjectInput.value = preset.subject;
      if (typeSelect) selectMatchingOption(typeSelect, preset.projectType);
      if (budgetSelect) selectMatchingOption(budgetSelect, preset.budget);
      if (messageArea && !messageArea.value) {
        messageArea.value = `Hi Alex, I'd like to start a project using the ${preset.subject.replace(' Inquiry', '')} tier. Here are my goals: `;
      }
    });
  }

  function selectMatchingOption(selectEl, textMatch) {
    const options = Array.from(selectEl.options);
    const found = options.find((opt) => opt.value === textMatch || opt.textContent.trim() === textMatch);
    if (found) selectEl.value = found.value;
  }

  function validateForm(form) {
    let valid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const requiredFields = form.querySelectorAll('[required]');
    requiredFields.forEach((field) => {
      const val = field.value.trim();
      let fieldValid = val.length > 0;

      if (fieldValid && field.type === 'email') {
        fieldValid = emailRegex.test(val);
      }
      if (fieldValid && field.name === 'message' && val.length < 10) {
        fieldValid = false;
      }

      field.classList.toggle('is-invalid', !fieldValid);
      if (!fieldValid) valid = false;
    });

    return valid;
  }

  function initContactForms() {
    const forms = document.querySelectorAll('[data-pf-contact-form]');
    if (!forms.length) return;

    forms.forEach((form) => {
      const feedbackEl = form.querySelector('[data-pf-form-feedback]');
      const submitBtn = form.querySelector('[type="submit"]');
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : 'Send Quest Brief';

      form.querySelectorAll('.pf-input').forEach((input) => {
        input.addEventListener('input', () => {
          input.classList.remove('is-invalid');
        });
      });

      form.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (feedbackEl) {
          feedbackEl.className = 'pf-form-feedback d-none';
          feedbackEl.textContent = '';
        }

        if (!validateForm(form)) {
          if (feedbackEl) {
            feedbackEl.className = 'pf-form-feedback is-error';
            feedbackEl.textContent = 'Please complete all required fields with a valid email address and a short project brief (min 10 characters).';
          }
          return;
        }

        const endpoint =
          form.getAttribute('data-endpoint') ||
          (window.PIXELFOLIO_CONFIG && window.PIXELFOLIO_CONFIG.contactEndpoint) ||
          '/api/contact';

        const payload = {
          name: form.querySelector('[name="name"]')?.value.trim() || '',
          email: form.querySelector('[name="email"]')?.value.trim() || '',
          subject: form.querySelector('[name="subject"]')?.value.trim() || '',
          projectType: form.querySelector('[name="projectType"]')?.value || '',
          budget: form.querySelector('[name="budget"]')?.value || '',
          message: form.querySelector('[name="message"]')?.value.trim() || '',
          edition: window.PixelFolioTheme ? window.PixelFolioTheme.getEdition() : 'arcade'
        };

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span><span>Sending Quest...</span>';
        }

        try {
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
          });

          const data = await response.json().catch(() => ({}));

          if (!response.ok) {
            throw new Error(data.error || `Server returned status ${response.status}. Please configure a valid form endpoint.`);
          }

          form.reset();
          if (feedbackEl) {
            feedbackEl.className = 'pf-form-feedback is-success';
            feedbackEl.textContent = `Quest brief received! Reference ${data.submissionId || 'CONFIRMED'} — Alex will respond within 24 business hours.`;
          }
        } catch (err) {
          if (feedbackEl) {
            feedbackEl.className = 'pf-form-feedback is-error';
            feedbackEl.textContent = err.message || 'Unable to submit form right now. Please verify your endpoint configuration or email hello@pixelfolio.dev directly.';
          }
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
          }
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    prefillPackageFromQuery();
    initContactForms();
  });
})();
