(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // Footer year
  $('#year').textContent = new Date().getFullYear();

  // Mobile menu
  const toggle = $('#navToggle');
  const links = $('#navLinks');
  const closeMenu = () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  $$('#navLinks a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('click', e => {
    if (!e.target.closest('.nav')) closeMenu();
  });

  // Scroll effects: progress bar, nav shadow, back-to-top
  const progress = $('#progress');
  const nav = $('#nav');
  const toTop = $('#toTop');
  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    nav.classList.toggle('scrolled', h.scrollTop > 10);
    toTop.classList.toggle('show', h.scrollTop > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('visible');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  $$('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 3) * 80 + 'ms';
    io.observe(el);
  });

  // Active nav link
  const sections = $$('main section[id]');
  const navAnchors = $$('#navLinks a:not(.nav__cta)');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));

  // Typing effect (professional interests only)
  const words = [
    'Talent Acquisition',
    'Recruitment & Selection',
    'Employee Engagement',
    'Training & Development',
    'Performance Management',
    'HR Analytics'
  ];
  const typed = $('#typed');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {
    let w = 0, c = 0, del = false;
    const tick = () => {
      const word = words[w];
      typed.textContent = word.slice(0, c);
      if (!del && c < word.length) { c++; setTimeout(tick, 70); }
      else if (!del) { del = true; setTimeout(tick, 1400); }
      else if (c > 0) { c--; setTimeout(tick, 35); }
      else { del = false; w = (w + 1) % words.length; setTimeout(tick, 300); }
    };
    tick();
  }

  // Contact form -> opens the visitor's email app (no backend needed)
  const form = $('#contactForm');
  const note = $('#formNote');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#fName').value.trim();
    const email = $('#fEmail').value.trim();
    const msg = $('#fMsg').value.trim();
    const valid = name && /^\S+@\S+\.\S+$/.test(email) && msg;
    note.classList.toggle('error', !valid);
    if (!valid) { note.textContent = 'Please fill in all fields with a valid email.'; return; }
    const to = $('#emailLink').getAttribute('href').replace('mailto:', '');
    const subject = encodeURIComponent('Portfolio enquiry from ' + name);
    const body = encodeURIComponent(msg + '\n\n' + name + '\n' + email);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    note.textContent = 'Opening your email app...';
  });
})();
