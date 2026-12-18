/* ============================================================
   RAGNAR — FORÇA SEM RUÍDO
   Interações da página (sem dependências, sem backend)
   ============================================================ */
(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const scrollBehavior = () => (reduceMotion.matches ? 'auto' : 'smooth');

  const PLAN_NAMES = {
    START: 'RAGNAR START',
    PRO: 'RAGNAR PRO',
    BLACK: 'RAGNAR BLACK',
  };

  const onMediaChange = (mediaQuery, handler) => {
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handler);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(handler);
    }
  };

  /* ---------- Ano do rodapé ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Barra superior + menu em tela cheia ---------- */
  const header = $('#topbar');
  const menuToggle = $('#menuToggle');
  const nav = $('#siteNav');
  const compactQuery = window.matchMedia('(max-width: 59.99rem)');

  const isMenuOpen = () => Boolean(nav && nav.classList.contains('is-open'));

  function setMenu(open) {
    if (!menuToggle || !nav) return;
    nav.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.classList.toggle('menu-open', open);
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const willOpen = !isMenuOpen();
      setMenu(willOpen);
      if (willOpen) {
        const firstLink = $('a[href]', nav);
        if (firstLink) firstLink.focus({ preventScroll: true });
      }
    });

    nav.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (link && isMenuOpen()) setMenu(false);
    });

    document.addEventListener('keydown', (event) => {
      if (!isMenuOpen()) return;

      if (event.key === 'Escape') {
        setMenu(false);
        menuToggle.focus({ preventScroll: true });
        return;
      }

      if (event.key === 'Tab' && header) {
        const focusables = $$('a[href], button:not([disabled])', header).filter(
          (el) => el.getClientRects().length > 0
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    onMediaChange(compactQuery, (event) => {
      if (!event.matches && isMenuOpen()) setMenu(false);
    });
  }

  /* ---------- Revelação pontual ---------- */
  const revealEls = $$('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window && !reduceMotion.matches) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }
  }

  /* ---------- Modalidades: abas acessíveis ---------- */
  const tablist = $('.protocols__tabs');
  const tabs = $$('.protocol-tab');
  if (tabs.length) {
    const tabStripQuery = window.matchMedia('(max-width: 56rem)');

    const selectTab = (tab, moveFocus = false) => {
      tabs.forEach((item) => {
        const selected = item === tab;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-selected', selected ? 'true' : 'false');
        item.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(item.getAttribute('aria-controls') || '');
        if (panel) panel.hidden = !selected;
      });
      if (moveFocus) tab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectTab(tab));
      tab.addEventListener('keydown', (event) => {
        const last = tabs.length - 1;
        let target = null;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') target = index === last ? 0 : index + 1;
        else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') target = index === 0 ? last : index - 1;
        else if (event.key === 'Home') target = 0;
        else if (event.key === 'End') target = last;
        if (target === null) return;
        event.preventDefault();
        selectTab(tabs[target], true);
      });
    });

    const syncOrientation = () => {
      if (tablist) tablist.setAttribute('aria-orientation', tabStripQuery.matches ? 'horizontal' : 'vertical');
    };
    syncOrientation();
    onMediaChange(tabStripQuery, syncOrientation);
  }

  /* ---------- Ambientes: seletor de zonas ---------- */
  const zoneBtns = $$('[data-zone-btn]');
  const zonePanels = $$('[data-zone-panel]');
  const zoneShapes = $$('.plan-zone[data-zone]');
  if (zoneBtns.length) {
    const selectZone = (id) => {
      zoneBtns.forEach((btn) => {
        const on = btn.getAttribute('data-zone-btn') === id;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      zonePanels.forEach((panel) => {
        panel.hidden = panel.getAttribute('data-zone-panel') !== id;
      });
      zoneShapes.forEach((shape) => {
        shape.classList.toggle('is-active', shape.getAttribute('data-zone') === id);
      });
    };

    zoneBtns.forEach((btn, index) => {
      btn.addEventListener('click', () => selectZone(btn.getAttribute('data-zone-btn')));
      btn.addEventListener('keydown', (event) => {
        const last = zoneBtns.length - 1;
        let target = null;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') target = index === last ? 0 : index + 1;
        else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') target = index === 0 ? last : index - 1;
        else if (event.key === 'Home') target = 0;
        else if (event.key === 'End') target = last;
        if (target === null) return;
        event.preventDefault();
        zoneBtns[target].focus();
        selectZone(zoneBtns[target].getAttribute('data-zone-btn'));
      });
    });

    const initialZoneBtn =
      zoneBtns.find((btn) => btn.getAttribute('aria-pressed') === 'true') || zoneBtns[0];
    if (initialZoneBtn) selectZone(initialZoneBtn.getAttribute('data-zone-btn'));
  }

  /* ---------- Dúvidas: FAQ (acordeão acessível) ---------- */
  const faqButtons = $$('.faq__q');
  const setFaq = (button, open) => {
    const panel = document.getElementById(button.getAttribute('aria-controls') || '');
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (panel) panel.hidden = !open;
  };

  faqButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      const willOpen = button.getAttribute('aria-expanded') !== 'true';
      faqButtons.forEach((other) => setFaq(other, other === button ? willOpen : false));
    });

    button.addEventListener('keydown', (event) => {
      let target = null;
      const last = faqButtons.length - 1;
      if (event.key === 'ArrowDown') target = index === last ? 0 : index + 1;
      else if (event.key === 'ArrowUp') target = index === 0 ? last : index - 1;
      else if (event.key === 'Home') target = 0;
      else if (event.key === 'End') target = last;
      if (target === null) return;
      event.preventDefault();
      faqButtons[target].focus();
    });
  });

  /* ---------- Matrícula: formulário demonstrativo ---------- */
  const form = $('#signupForm');
  if (form) {
    const successPanel = $('#signupSuccess');
    const successTitle = $('#successTitle');
    const successSummary = $('#successSummary');
    const resetBtn = $('#resetForm');
    const submitBtn = $('#submitBtn');
    const statusEl = $('#formStatus');
    const planSelect = $('#plano');
    const modalidadeSelect = $('#modalidade');
    const planHint = $('#planHint');
    const planHintName = $('#planHintName');
    const requestSection = $('#solicitacao');
    const nomeInput = $('#nome');
    const submitIdleLabel = submitBtn ? submitBtn.textContent : 'Enviar interesse';

    const fields = [
      { name: 'nome', input: nomeInput },
      { name: 'email', input: $('#email') },
      { name: 'telefone', input: $('#telefone') },
      { name: 'plano', input: planSelect },
    ]
      .filter((field) => field.input)
      .map((field) => ({
        ...field,
        wrapper: field.input.closest('.field'),
        error: document.getElementById('err-' + field.name),
      }));

    const fieldByName = new Map(fields.map((field) => [field.name, field]));
    const touched = { nome: false, email: false, telefone: false, plano: false };
    let loading = false;
    let loadingTimer = null;
    let pickTimer = null;

    const digitsOf = (value) => String(value).replace(/\D+/g, '');

    function formatPhone(value) {
      let digits = digitsOf(value);
      if (digits.length > 11 && digits.startsWith('55')) digits = digits.slice(2);
      digits = digits.slice(0, 11);
      if (!digits) return '';
      if (digits.length <= 2) return '(' + digits;
      if (digits.length <= 6) return '(' + digits.slice(0, 2) + ') ' + digits.slice(2);
      if (digits.length <= 10) {
        return '(' + digits.slice(0, 2) + ') ' + digits.slice(2, 6) + '-' + digits.slice(6);
      }
      return '(' + digits.slice(0, 2) + ') ' + digits.slice(2, 7) + '-' + digits.slice(7);
    }

    const validators = {
      nome(value) {
        const clean = value.trim().replace(/\s+/g, ' ');
        if (!clean) return 'Informe seu nome completo.';
        if (clean.length > 120) return 'Nome muito longo (máximo de 120 caracteres).';
        const parts = clean.split(' ');
        if (parts.length < 2 || parts.some((part) => part.length < 2)) {
          return 'Digite nome e sobrenome.';
        }
        return '';
      },
      email(value) {
        const clean = value.trim();
        if (!clean) return 'Informe seu e-mail.';
        if (clean.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) {
          return 'Digite um e-mail válido, como nome@exemplo.com.';
        }
        return '';
      },
      telefone(value) {
        const digits = digitsOf(value);
        if (!digits) return 'Informe seu telefone com DDD.';
        const ddd = Number(digits.slice(0, 2));
        if (digits.length < 10 || digits.length > 11 || ddd < 11) {
          return 'Digite um telefone válido com DDD (10 ou 11 dígitos).';
        }
        return '';
      },
      plano(value) {
        if (!value || !PLAN_NAMES[value]) return 'Selecione um plano de interesse.';
        return '';
      },
    };

    function setFieldError(field, message) {
      const hasError = Boolean(message);
      if (field.wrapper) field.wrapper.classList.toggle('is-invalid', hasError);
      if (hasError) field.input.setAttribute('aria-invalid', 'true');
      else field.input.removeAttribute('aria-invalid');
      if (field.error) {
        field.error.textContent = message || '';
        field.error.hidden = !hasError;
      }
    }

    function validateField(field, { focus = false } = {}) {
      const message = validators[field.name] ? validators[field.name](field.input.value) : '';
      setFieldError(field, message);
      if (message && focus) field.input.focus();
      return !message;
    }

    function setStatus(message) {
      if (!statusEl) return;
      statusEl.textContent = message;
      statusEl.hidden = !message;
    }

    function clearStatusIfClean() {
      if (fields.every((field) => !field.wrapper || !field.wrapper.classList.contains('is-invalid'))) {
        setStatus('');
      }
    }

    function updatePlanHint() {
      if (!planHint || !planHintName || !planSelect) return;
      const name = PLAN_NAMES[planSelect.value];
      planHintName.textContent = name || '';
      planHint.hidden = !name;
    }

    function setLoading(on) {
      if (!submitBtn) return;
      loading = on;
      submitBtn.disabled = on;
      if (on) {
        submitBtn.replaceChildren();
        const spinner = document.createElement('span');
        spinner.className = 'btn__spinner';
        spinner.setAttribute('aria-hidden', 'true');
        submitBtn.append(spinner, document.createTextNode('Validando…'));
        form.setAttribute('aria-busy', 'true');
      } else {
        submitBtn.replaceChildren(document.createTextNode(submitIdleLabel));
        form.removeAttribute('aria-busy');
      }
    }

    function fillSummary() {
      if (!successSummary) return;
      const rows = [
        ['Nome', nomeInput.value.trim().replace(/\s+/g, ' ')],
        ['E-mail', $('#email').value.trim()],
        ['Telefone', $('#telefone').value.trim()],
        ['Plano', PLAN_NAMES[planSelect.value] || planSelect.value],
        ['Modalidade', (modalidadeSelect && modalidadeSelect.value) || 'Ainda não definida'],
      ];

      const fragment = document.createDocumentFragment();
      rows.forEach(([label, value]) => {
        const row = document.createElement('div');
        row.className = 'success__row';
        const dt = document.createElement('dt');
        dt.textContent = label;
        const dd = document.createElement('dd');
        dd.textContent = value;
        row.append(dt, dd);
        fragment.append(row);
      });
      successSummary.replaceChildren(fragment);
    }

    function clearErrors() {
      fields.forEach((field) => setFieldError(field, ''));
      setStatus('');
    }

    function resetFormState() {
      if (loadingTimer) window.clearTimeout(loadingTimer);
      loadingTimer = null;
      setLoading(false);
      form.reset();
      Object.keys(touched).forEach((key) => {
        touched[key] = false;
      });
      clearErrors();
      updatePlanHint();
      if (successSummary) successSummary.replaceChildren();
      if (successPanel) successPanel.hidden = true;
      form.hidden = false;
    }

    fields.forEach((field) => {
      const { input, name } = field;

      input.addEventListener('blur', () => {
        if (name === 'plano') return;
        touched[name] = true;
        if (input.value.trim()) validateField(field);
        clearStatusIfClean();
      });

      input.addEventListener('input', () => {
        if (name === 'telefone') {
          const formatted = formatPhone(input.value);
          if (input.value !== formatted) input.value = formatted;
        }
        if (touched[name] || (field.wrapper && field.wrapper.classList.contains('is-invalid'))) {
          validateField(field);
          clearStatusIfClean();
        }
      });

      input.addEventListener('change', () => {
        if (name === 'plano') {
          updatePlanHint();
          if (touched[name] || (field.wrapper && field.wrapper.classList.contains('is-invalid'))) {
            validateField(field);
            clearStatusIfClean();
          }
        }
      });
    });

    if (planSelect) planSelect.addEventListener('change', updatePlanHint);
    updatePlanHint();

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (loading) return;

      let firstInvalid = null;
      fields.forEach((field) => {
        touched[field.name] = true;
        if (!validateField(field) && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        setStatus('Revise os campos destacados antes de continuar.');
        firstInvalid.input.focus();
        return;
      }

      setStatus('');
      setLoading(true);

      loadingTimer = window.setTimeout(() => {
        loadingTimer = null;
        fillSummary();
        setLoading(false);
        form.hidden = true;
        if (successPanel) successPanel.hidden = false;
        if (successTitle) successTitle.focus({ preventScroll: true });
        if (successPanel) successPanel.scrollIntoView({ behavior: scrollBehavior(), block: 'nearest' });
      }, 650);
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        resetFormState();
        if (nomeInput) nomeInput.focus({ preventScroll: true });
        if (requestSection) {
          requestSection.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
        }
      });
    }

    /* ---------- Planos: CTA de plano → pré-seleção no formulário ---------- */
    $$('[data-plan]').forEach((button) => {
      button.addEventListener('click', () => {
        const plan = button.getAttribute('data-plan');
        if (!plan || !PLAN_NAMES[plan] || !planSelect) return;

        if (successPanel && !successPanel.hidden) resetFormState();

        planSelect.value = plan;
        updatePlanHint();
        const planField = fieldByName.get('plano');
        if (planField) {
          setFieldError(planField, '');
          clearStatusIfClean();
        }

        if (requestSection) {
          requestSection.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
        }
        if (nomeInput) nomeInput.focus({ preventScroll: true });
      });
    });

    /* ---------- Modalidades: CTA de modalidade → pré-seleção no formulário ---------- */
    $$('[data-modalidade]').forEach((button) => {
      button.addEventListener('click', () => {
        const value = button.getAttribute('data-modalidade');
        if (!value || !modalidadeSelect) return;
        const hasOption = Array.from(modalidadeSelect.options).some((option) => option.value === value);
        if (!hasOption) return;

        if (successPanel && !successPanel.hidden) resetFormState();

        modalidadeSelect.value = value;
        modalidadeSelect.classList.add('is-picked');
        if (pickTimer) window.clearTimeout(pickTimer);
        pickTimer = window.setTimeout(() => {
          modalidadeSelect.classList.remove('is-picked');
          pickTimer = null;
        }, 1800);

        if (requestSection) {
          requestSection.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
        }
        modalidadeSelect.focus({ preventScroll: true });
      });
    });
  }

  window.__ragnarReady = true;
})();
