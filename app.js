/* ============================================================
   اختار مشروعك — app.js
   Plain JavaScript, no dependencies.
   Handles: mobile menu, project selection, and a request form
   that opens a real, pre-filled email in the visitor's mail app.
   ============================================================ */
(function () {
  'use strict';

  var CONTACT_EMAIL = 'abboudhanafi350@gmail.com';
  var STORAGE_KEY = 'codepick:selected-project';

  var cards = Array.prototype.slice.call(document.querySelectorAll('.project-card'));
  var selects = cards.map(function (card) { return card.querySelector('.card-select'); });

  var field = document.getElementById('selected-field');
  var form = document.getElementById('request-form');
  var emailInput = document.getElementById('email-input');
  var submitButton = document.getElementById('submit-button');
  var hint = document.getElementById('form-hint');
  var successState = document.getElementById('success-state');
  var mailFallback = document.getElementById('mail-fallback');
  var copyButton = document.getElementById('copy-email');
  var copyLabel = document.getElementById('copy-label');
  var resetButton = document.getElementById('reset-request');

  var selected = null;

  /* ---------- project selection ---------- */

  function accentOf(card) {
    var styles = getComputedStyle(card);
    return {
      color: styles.getPropertyValue('--card-accent').trim() || '#67e8f9',
      soft: styles.getPropertyValue('--card-accent-soft').trim() || 'rgba(103, 232, 249, .12)'
    };
  }

  function paintField(name, accent) {
    field.innerHTML = '';

    var wrap = document.createElement('span');
    wrap.className = 'field-project';

    var dot = document.createElement('i');
    dot.className = 'field-dot';
    dot.style.background = accent.color;
    dot.style.boxShadow = '0 0 10px ' + accent.color;

    var label = document.createElement('span');
    label.textContent = name;

    wrap.appendChild(dot);
    wrap.appendChild(label);

    var clear = document.createElement('button');
    clear.type = 'button';
    clear.setAttribute('aria-label', 'إلغاء الاختيار');
    clear.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>';
    clear.addEventListener('click', function (event) {
      event.preventDefault();
      select(null);
    });

    field.appendChild(wrap);
    field.appendChild(clear);
  }

  function resetField() {
    field.innerHTML = '<span class="field-placeholder" id="selected-placeholder">اختر مشروعًا من البطاقات بالأعلى</span>';
  }

  function select(name) {
    selected = name;

    cards.forEach(function (card) {
      var button = card.querySelector('.card-select');
      var isMatch = name !== null && button.getAttribute('data-project') === name;
      card.classList.toggle('is-selected', isMatch);
      button.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    if (name === null) {
      resetField();
      submitButton.disabled = true;
      hint.textContent = 'اختر مشروعًا أولًا لتفعيل الطلب.';
      hint.classList.remove('is-ready');
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      return;
    }

    var matchCard = cards.filter(function (card) {
      return card.querySelector('.card-select').getAttribute('data-project') === name;
    })[0];

    if (matchCard) { paintField(name, accentOf(matchCard)); }

    submitButton.disabled = false;
    hint.textContent = 'اختيارك محفوظ في هذا المتصفح. أضف بريدك وأرسل.';
    hint.classList.add('is-ready');

    try { localStorage.setItem(STORAGE_KEY, name); } catch (e) {}
  }

  selects.forEach(function (button) {
    button.addEventListener('click', function () {
      var name = button.getAttribute('data-project');
      select(selected === name ? null : name);
    });
  });

  /* ---------- request form ---------- */

  function buildMailto(project, email) {
    var subject = 'طلب مشروع — ' + project;
    var body = [
      'السلام عليكم،',
      '',
      'أرغب في مشروع: ' + project,
      'بريدي الإلكتروني: ' + email,
      '',
      'أرجو التواصل معي لبدء الخطوات.'
    ].join('\r\n');

    return 'mailto:' + CONTACT_EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  }

  function showSuccess(project, email) {
    mailFallback.href = buildMailto(project, email);
    mailFallback.textContent = CONTACT_EMAIL;

    form.hidden = true;
    successState.hidden = false;
    successState.setAttribute('tabindex', '-1');
    successState.focus({ preventScroll: true });
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!selected) {
      hint.textContent = 'اختر مشروعًا أولًا لتفعيل الطلب.';
      hint.classList.remove('is-ready');
      return;
    }

    var email = (emailInput.value || '').trim();

    if (!email || email.indexOf('@') < 1 || email.indexOf('.') < 0) {
      hint.textContent = 'أضف بريدًا إلكترونيًا صحيحًا حتى نرد عليك.';
      hint.classList.remove('is-ready');
      emailInput.focus();
      return;
    }

    var link = buildMailto(selected, email);
    window.location.href = link;
    showSuccess(selected, email);
  });

  if (resetButton) {
    resetButton.addEventListener('click', function () {
      successState.hidden = true;
      form.hidden = false;
      emailInput.value = '';
      select(null);
      emailInput.focus();
    });
  }

  if (copyButton) {
    copyButton.addEventListener('click', function () {
      var done = function () {
        copyLabel.textContent = 'تم النسخ';
        setTimeout(function () { copyLabel.textContent = 'انسخ العنوان'; }, 2000);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(CONTACT_EMAIL).then(done, fallbackCopy);
      } else {
        fallbackCopy();
      }

      function fallbackCopy() {
        var temp = document.createElement('textarea');
        temp.value = CONTACT_EMAIL;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(temp);
      }
    });
  }

  /* ---------- mobile menu ---------- */

  var menuButton = document.getElementById('menu-button');
  var nav = document.getElementById('main-nav');

  function closeMenu() {
    if (!nav) { return; }
    nav.classList.remove('is-open');
    if (menuButton) { menuButton.setAttribute('aria-expanded', 'false'); }
  }

  if (menuButton && nav) {
    menuButton.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuButton.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) { closeMenu(); }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { closeMenu(); }
    });
  }

  /* ---------- restore a previous choice ---------- */

  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved && selects.some(function (b) { return b.getAttribute('data-project') === saved; })) {
      select(saved);
    }
  } catch (e) {}
})();
