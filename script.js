// Zrnovo Research Croatia - interactions & language toggle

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
      var action = form.getAttribute('action') || '';
      if (action.indexOf('mailto:') === 0) {
        e.preventDefault();
        var name = (form.querySelector('[name="name"]').value || '').trim();
        var email = (form.querySelector('[name="email"]').value || '').trim();
        var origin = (form.querySelector('[name="family_origin"]').value || '').trim();
        var message = (form.querySelector('[name="message"]').value || '').trim();

        var subject = (document.documentElement.lang === 'hr' ? 'Upit za genealoško istraživanje - ' : 'Genealogy enquiry from ') + (name || 'website');
        var body = (document.documentElement.lang === 'hr' ? 'Ime: ' : 'Name: ') + name + '\n'
          + 'Email: ' + email + '\n'
          + (document.documentElement.lang === 'hr' ? 'Prezime / mjesto podrijetla: ' : 'Family name / place of origin: ') + (origin || '-') + '\n\n'
          + (document.documentElement.lang === 'hr' ? 'Poruka:\n' : 'Message:\n') + message;

        var mailto = action
          + '?subject=' + encodeURIComponent(subject)
          + '&body=' + encodeURIComponent(body);

        window.location.href = mailto;
      }
    });
  }

  // -------------------------
  // Language toggle (EN / HR)
  // -------------------------
  var langBtn = document.getElementById('lang-toggle');
  var i18nNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  var i18nPlaceholderNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n-placeholder]'));

  // Capture English defaults from the HTML
  var en = {};
  i18nNodes.forEach(function (el) {
    en[el.getAttribute('data-i18n')] = el.innerHTML;
  });
  var enPlaceholders = {};
  i18nPlaceholderNodes.forEach(function (el) {
    enPlaceholders[el.getAttribute('data-i18n-placeholder')] = el.getAttribute('placeholder') || '';
  });

  var hr = {
    'topbar.tag': 'Genealogija i istraživanje obiteljske povijesti',
    'nav.about': 'O meni',
    'nav.services': 'Usluge',
    'nav.areas': 'Područja',
    'nav.process': 'Kako funkcionira',
    'nav.contact': 'Kontakt',

    'hero.eyebrow': '<span class="eyebrow-line" aria-hidden="true"></span>Sa otoka Korčule',
    'hero.title': 'Otkrijte svoje <em>hrvatske</em> korijene.',
    'hero.lead': 'Osobno, temeljito istraživanje rodoslovlja na dalmatinskoj obali i šire &mdash; pomažem vam otkriti priče, zapise i mjesta iz kojih potječe vaša obitelj.',
    'hero.cta': 'Zatražite konzultaciju',
    'hero.cta2': 'Pogledajte usluge',
    'hero.trust1num': 'Lokalno',
    'hero.trust1label': 'Istraživanje na terenu',
    'hero.trust2num': 'Osobno',
    'hero.trust2label': 'Pristup s pažnjom',
    'hero.trust3num': 'Hrvatska',
    'hero.trust3label': 'Obala i unutrašnjost',

    'about.eyebrow': '<span class="eyebrow-line" aria-hidden="true"></span>O meni',
    'about.title': 'Osobna povezanost s hrvatskom baštinom.',
    'about.lead': 'Zrnovo Research Croatia mala je, osobna usluga istraživanja rodoslovlja sa sjedištem u selu <strong>Smokvica</strong> na otoku <strong>Korčuli</strong>.',
    'about.p1': 'Ja sam <strong>Tania Matulović-Mahoney</strong>. Podrijetlom sam s Novog Zelanda, a prije nekoliko godina preselila sam se na Korčulu kako bih bila bliže korijenima svoje obitelji. To putovanje &mdash; pretraživanje arhiva, hodanje ulicama kojima su hodili moji preci i slaganje obiteljskih priča &mdash; potaknulo me da pomognem i drugima da učine isto.',
    'about.p2': 'Bilo da ste dio hrvatske dijaspore i želite saznati odakle dolazite, ili tražite određenu obiteljsku liniju, nudim pažljivo i lokalno istraživanje uz brigu i posvećenost koju vaša obiteljska povijest zaslužuje.',
    'about.role': 'Istraživačica i osnivačica',

    'services.eyebrow': '<span class="eyebrow-line" aria-hidden="true"></span>Usluge<span class="eyebrow-line" aria-hidden="true"></span>',
    'services.title': 'Kako vam mogu pomoći',
    'services.lead': 'Svaka je obiteljska priča drugačija. Opseg istraživanja može biti mali ili velik &mdash; od jednog zapisa do cjelovitog obiteljskog dosjea.',
    'services.s1.title': 'Istraživanje podrijetla',
    'services.s1.text': 'Istraživanje za dijasporu i sve koji žele pratiti svoje podrijetlo, s posebnim naglaskom na Korčulu, Dubrovačko-neretvansku županiju i dalmatinsku obalu &mdash; uz mogućnost pretrage i u drugim područjima prema potrebi.',
    'services.s2.title': 'Službeni zapisi i potvrde',
    'services.s2.text': 'Pronalaženje izvoda i potvrda o rođenju i braku iz arhiva te organizacija dostave klijentima.',
    'services.s3.title': 'Pretraga mrežnih zapisa',
    'services.s3.text': 'Dostava podataka o rođenju, smrti i braku iz mrežnih izvora kada nisu potrebni za službene svrhe, poput postupka stjecanja državljanstva.',
    'services.s4.title': 'Obiteljska stabla i rodoslovni izvještaji',
    'services.s4.text': 'Izrada cjelovitog obiteljskog dosjea ili rodoslovnih izvještaja predaka odnosno potomaka za određeni par. Rodoslovni izvještaji mogu biti korisni i za postupak državljanstva.',
    'services.s5.title': 'Pronalaženje živućih rođaka',
    'services.s5.text': 'Pomoć pri pronalaženju živućih rođaka gdje je to moguće, posebice na Korčuli i poluotoku Pelješcu.',
    'services.s6.title': 'Obilasci groblja i mjesta',
    'services.s6.text': 'Obilazak groblja i sela radi fotografiranja obiteljskih grobova i važnih mjesta gdje su vaši preci živjeli.',
    'services.note': 'Niste sigurni odakle krenuti? <a href="#contact" class="inline-link">Pošaljite poruku</a> i možemo zajedno razjasniti što tražite.',

    'areas.eyebrow': '<span class="eyebrow-line" aria-hidden="true"></span>Područja istraživanja',
    'areas.title': 'Ukrijepljena na Korčuli, istražujem duž obale.',
    'areas.lead': 'Sa sjedištem u Smokvici na Korčuli, moj je posebni fokus <strong>Korčula</strong> i <strong>Dubrovačko-neretvanska županija</strong> &mdash; uz istraživanja duž dalmatinske obale i u drugim područjima prema potrebi.',
    'areas.a1.name': 'Korčula i Dubrovačko-neretvanska županija',
    'areas.a1.note': 'Posebni fokus, uključujući poluotok Pelješac',
    'areas.a2.name': 'Splitsko-dalmatinska županija',
    'areas.a2.note': 'Obalna i otočna mjesta',
    'areas.a3.name': 'Zadarska županija i sjevernija obala',
    'areas.a3.note': 'Do Novog Vinodolskog (uključujući otoke poput Oliba i područje Preka)',
    'areas.a4.name': 'Ostala područja diljem Hrvatske',
    'areas.a4.note': 'Istraživanje se može proširiti gdje god vas obiteljska priča odvede',
    'areas.footnote': 'Ako mjesto podrijetla vaše obitelji nije navedeno, slobodno se javite &mdash; mogu istražiti gdje god postoji potreba i iskreno ću vam reći što je moguće.',
    'areas.maplabel': 'Dalmatinska obala',
    'areas.legend1': '<span class="legend-dot legend-dot-red"></span>Glavni fokus',
    'areas.legend2': '<span class="legend-dot legend-dot-blue"></span>Šire područje',

    'process.eyebrow': '<span class="eyebrow-line" aria-hidden="true"></span>Kako funkcionira<span class="eyebrow-line" aria-hidden="true"></span>',
    'process.title': 'Jednostavan, osoban pristup',
    'process.lead': 'Genealoško istraživanje traži strpljenje i pažnju. Evo kako možemo surađivati.',
    'process.s1.title': 'Podijelite što znate',
    'process.s1.text': 'Recite mi nešto o svojoj obitelji &mdash; imena, mjesta, datume, priče ili čak samo naznaku. Svaki detalj pomaže.',
    'process.s2.title': 'Istražujem na terenu',
    'process.s2.text': 'Pretražujem relevantne zapise, arhive i lokalne izvore, oslanjajući se na poznavanje područja i njegove povijesti.',
    'process.s3.title': 'Dobivate rezultate',
    'process.s3.text': 'Pronađeno dijelim jasno i pregledno &mdash; s kontekstom, kopijama zapisa gdje je moguće i prijedlozima sljedećih koraka.',

    'contact.eyebrow': '<span class="eyebrow-line" aria-hidden="true"></span>Kontakt',
    'contact.title': 'Pronađimo vašu priču.',
    'contact.lead': 'Ako imate obiteljsko prezime, naziv sela ili samo pitanje odakle krenuti, rado ću vam se javiti. Bez obveze &mdash; samo prijateljski razgovor o tome što je moguće.',
    'contact.basedin': 'Lokacija',
    'contact.email': 'E-pošta',
    'contact.phone': 'Telefon (lokalno / Hrvatska)',
    'contact.whatsapp': 'WhatsApp',
    'contact.langnote': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" style="vertical-align:-2px; margin-right:6px;"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/></svg>Odgovaram na upite na engleskom i hrvatskom.',

    'form.title': 'Pošaljite upit',
    'form.name': 'Vaše ime',
    'form.email': 'Adresa e-pošte',
    'form.origin': 'Obiteljsko prezime ili mjesto podrijetla <span class="optional">(ako znate)</span>',
    'form.message': 'Kako vam mogu pomoći?',
    'form.submit': 'Pošalji upit',
    'form.note': 'Ovaj obrazac otvara vašu aplikaciju za e-poštu s unaprijed ispunjenim podacima. Možete i izravno poslati e-poruku.',

    'footer.tagline': 'Genealogija i istraživanje obiteljske povijesti',
    'footer.back': 'Povratak na vrh &uarr;'
  };

  var hrPlaceholders = {
    'form.name.ph': 'Vaše ime i prezime',
    'form.email.ph': 'vas@email.com',
    'form.origin.ph': 'npr. Matulović, Smokvica',
    'form.message.ph': 'Napišite ukratko što tražite...'
  };

  function applyLang(lang) {
    var dict = (lang === 'hr') ? hr : en;
    var phDict = (lang === 'hr') ? hrPlaceholders : enPlaceholders;

    i18nNodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    i18nPlaceholderNodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (phDict[key] !== undefined) {
        el.setAttribute('placeholder', phDict[key]);
      }
    });

    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);

    if (langBtn) {
      langBtn.textContent = (lang === 'hr') ? 'EN' : 'HR';
      langBtn.setAttribute('aria-label', (lang === 'hr') ? 'Switch to English' : 'Prebaci na hrvatski');
      langBtn.setAttribute('aria-pressed', lang === 'hr' ? 'true' : 'false');
    }

    try { localStorage.setItem('zr-lang', lang); } catch (e) {}
  }

  // Initialize language (default EN)
  var saved = 'en';
  try { saved = localStorage.getItem('zr-lang') || 'en'; } catch (e) { saved = 'en'; }
  if (saved !== 'hr' && saved !== 'en') saved = 'en';
  applyLang(saved);

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      var current = document.documentElement.lang === 'hr' ? 'hr' : 'en';
      applyLang(current === 'hr' ? 'en' : 'hr');
    });
  }
})();
