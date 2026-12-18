// Zrnovo Research Croatia - small interactions

(function () {
  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  var toggle = document.getElementById('nav-toggle');
  var navLinks = document.getElementById('nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('is-open');
      toggle.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    // Close menu when a nav link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        toggle.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      });
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
        navLinks.classList.remove('is-open');
        toggle.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        toggle.focus();
      }
    });
  }

  // Header shadow on scroll (subtle)
  var header = document.getElementById('site-header');
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 4px 18px rgba(31,42,46,0.06)';
    } else {
      header.style.boxShadow = 'none';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mailto form helper: build a nice mailto link from form fields
  var form = document.getElementById('enquiry-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      // If the action is a mailto, build a subject/body for better UX
      var action = form.getAttribute('action') || '';
      if (action.indexOf('mailto:') === 0) {
        e.preventDefault();
        var name = (form.querySelector('[name="name"]').value || '').trim();
        var email = (form.querySelector('[name="email"]').value || '').trim();
        var origin = (form.querySelector('[name="family_origin"]').value || '').trim();
        var message = (form.querySelector('[name="message"]').value || '').trim();

        var subject = 'Genealogy enquiry from ' + (name || 'website');
        var body = 'Name: ' + name + '\n'
          + 'Email: ' + email + '\n'
          + 'Family name / place of origin: ' + (origin || '-') + '\n\n'
          + 'Message:\n' + message;

        var mailto = action
          + '?subject=' + encodeURIComponent(subject)
          + '&body=' + encodeURIComponent(body);

        window.location.href = mailto;
      }
    });
  }
})();
