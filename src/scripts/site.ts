export {};

const menuToggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const navigation = document.querySelector<HTMLElement>('[data-primary-navigation]');

if (menuToggle && navigation) {
  const setMenuOpen = (open: boolean) => {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute(
      'aria-label',
      open
        ? menuToggle.dataset.closeLabel ?? 'Close menu'
        : menuToggle.dataset.openLabel ?? 'Open menu'
    );
    navigation.classList.toggle('is-open', open);
  };

  menuToggle.addEventListener('click', () => {
    setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  navigation.querySelectorAll<HTMLAnchorElement>('[data-nav-link]').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
}

document.querySelectorAll<HTMLAnchorElement>('[data-locale-switch]').forEach((link) => {
  link.addEventListener('click', () => {
    if (window.location.hash) {
      const target = new URL(link.href);
      target.hash = window.location.hash;
      link.href = target.toString();
    }
  });
});

const themeToggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
if (themeToggle) {
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  const isDark = () =>
    document.documentElement.dataset.theme
      ? document.documentElement.dataset.theme === 'dark'
      : systemPrefersDark.matches;
  const updateThemeLabel = () => {
    themeToggle.setAttribute(
      'aria-label',
      isDark()
        ? themeToggle.dataset.lightLabel ?? 'Switch to light theme'
        : themeToggle.dataset.darkLabel ?? 'Switch to dark theme'
    );
  };

  updateThemeLabel();
  themeToggle.addEventListener('click', () => {
    document.documentElement.dataset.theme = isDark() ? 'light' : 'dark';
    updateThemeLabel();
  });
}

const signaturePanel = document.querySelector<HTMLElement>('[data-signature-panel]');
if (signaturePanel) {
  const modeButtons = signaturePanel.querySelectorAll<HTMLButtonElement>('[data-panel-mode]');
  const modeViews = signaturePanel.querySelectorAll<HTMLElement>('[data-panel-view]');

  modeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedMode = button.dataset.panelMode;
      if (!selectedMode) return;

      signaturePanel.dataset.mode = selectedMode;
      modeButtons.forEach((modeButton) => {
        const active = modeButton === button;
        modeButton.classList.toggle('is-active', active);
        modeButton.setAttribute('aria-pressed', String(active));
      });
      modeViews.forEach((view) => {
        view.hidden = view.dataset.panelView !== selectedMode;
      });
    });
  });
}

const projectFilters = document.querySelectorAll<HTMLButtonElement>('[data-project-filter]');
const projectCards = document.querySelectorAll<HTMLElement>('[data-project-categories]');

projectFilters.forEach((filterButton) => {
  filterButton.addEventListener('click', () => {
    const filter = filterButton.dataset.projectFilter;
    if (!filter) return;

    projectFilters.forEach((button) => {
      const active = button === filterButton;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    projectCards.forEach((card) => {
      const categories = card.dataset.projectCategories?.split(' ') ?? [];
      card.hidden = filter !== 'all' && !categories.includes(filter);
    });
  });
});

const contactForm = document.querySelector<HTMLFormElement>('[data-contact-form]');
if (contactForm) {
  const status = contactForm.querySelector<HTMLElement>('[data-form-status]');
  const submitButton = contactForm.querySelector<HTMLButtonElement>('[data-submit-button]');
  const fallbackLink = contactForm.querySelector<HTMLAnchorElement>('[data-email-fallback]');
  const accessKey = contactForm.dataset.accessKey ?? '';
  const fields = Array.from(
    contactForm.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      'input[name="name"], input[name="email"], input[name="subject"], textarea[name="message"]'
    )
  );
  const consent = contactForm.querySelector<HTMLInputElement>('input[name="consent"]');
  const honeypot = contactForm.querySelector<HTMLInputElement>('input[name="botcheck"]');
  const labels = {
    sending: contactForm.dataset.sending ?? 'Sending…',
    success: contactForm.dataset.success ?? 'Message sent.',
    error: contactForm.dataset.error ?? 'The message could not be sent.',
    required: contactForm.dataset.required ?? 'This field is required.',
    invalidEmail: contactForm.dataset.invalidEmail ?? 'Enter a valid email address.',
    consentRequired: contactForm.dataset.consentRequired ?? 'Consent is required.',
    emailFallback: contactForm.dataset.emailFallback ?? 'Email me instead',
    name: contactForm.dataset.nameLabel ?? 'Name',
    email: contactForm.dataset.emailLabel ?? 'Email',
    message: contactForm.dataset.messageLabel ?? 'Message'
  };

  const setStatus = (message: string, state: 'success' | 'error' | 'sending') => {
    if (!status) return;
    status.textContent = message;
    status.dataset.state = state;
  };

  const clearValidation = () => {
    fields.forEach((field) => {
      field.removeAttribute('aria-invalid');
      const errorId = field.getAttribute('aria-describedby');
      const error = errorId ? document.getElementById(errorId) : null;
      if (error) error.textContent = '';
    });
    if (consent) {
      consent.removeAttribute('aria-invalid');
      const error = contactForm.querySelector<HTMLElement>('#consent-error');
      if (error) error.textContent = '';
    }
  };

  const validate = () => {
    clearValidation();
    let valid = true;

    fields.forEach((field) => {
      const message = field.value.trim()
        ? field.type === 'email' && field.validity.typeMismatch
          ? labels.invalidEmail
          : ''
        : labels.required;
      if (message) {
        field.setAttribute('aria-invalid', 'true');
        const errorId = field.getAttribute('aria-describedby');
        const error = errorId ? document.getElementById(errorId) : null;
        if (error) error.textContent = message;
        valid = false;
      }
    });

    if (consent && !consent.checked) {
      consent.setAttribute('aria-invalid', 'true');
      const error = contactForm.querySelector<HTMLElement>('#consent-error');
      if (error) error.textContent = labels.consentRequired;
      valid = false;
    }

    return valid;
  };

  const updateEmailFallback = () => {
    if (!fallbackLink) return;
    const formData = new FormData(contactForm);
    const subject = String(formData.get('subject') ?? '');
    const body = [
      `${labels.name}: ${String(formData.get('name') ?? '')}`,
      `${labels.email}: ${String(formData.get('email') ?? '')}`,
      '',
      `${labels.message}: ${String(formData.get('message') ?? '')}`
    ].join('\n');
    const recipient = contactForm.dataset.recipient ?? '';
    fallbackLink.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    fallbackLink.textContent = labels.emailFallback;
    fallbackLink.hidden = false;
  };

  contactForm.addEventListener('input', (event) => {
    const target = event.target;
    if (
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement
    ) {
      target.removeAttribute('aria-invalid');
      const errorId = target.getAttribute('aria-describedby');
      const error = errorId ? document.getElementById(errorId) : null;
      if (error) error.textContent = '';
    }

    if (status?.dataset.state === 'error') {
      setStatus('', 'error');
      if (fallbackLink) fallbackLink.hidden = true;
    }
  });

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!validate()) {
      const firstInvalid = contactForm.querySelector<HTMLElement>('[aria-invalid="true"]');
      firstInvalid?.focus();
      return;
    }

    if (honeypot?.value) return;

    if (!accessKey) {
      setStatus(labels.error, 'error');
      updateEmailFallback();
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.dataset.originalText ??= submitButton.textContent?.trim() ?? '';
      submitButton.textContent = labels.sending;
    }
    if (fallbackLink) fallbackLink.hidden = true;
    setStatus(labels.sending, 'sending');

    try {
      const payload = new FormData(contactForm);
      payload.set('access_key', accessKey);
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload
      });
      const result: { success?: boolean; message?: string } = await response.json();

      if (!response.ok || result.success !== true) {
        throw new Error(result.message ?? 'Web3Forms did not accept the message.');
      }

      setStatus(labels.success, 'success');
      contactForm.reset();
      clearValidation();
    } catch (error) {
      console.error('Contact form submission failed:', error);
      setStatus(labels.error, 'error');
      updateEmailFallback();
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = submitButton.dataset.originalText ?? '';
      }
    }
  });
}
