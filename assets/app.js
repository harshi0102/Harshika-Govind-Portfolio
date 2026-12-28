(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#nav');
  if (menu && nav) {
    const mq = window.matchMedia('(max-width: 800px)');
    const close = () => {
      menu.setAttribute('aria-expanded', 'false');
      nav.classList.toggle('mobile-collapsed', mq.matches);
    };
    const sync = () => {
      menu.hidden = !mq.matches;
      close();
    };
    sync();
    mq.addEventListener('change', sync);
    menu.addEventListener('click', () => {
      const expanded = menu.getAttribute('aria-expanded') === 'true';
      menu.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('mobile-collapsed', expanded);
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a') && mq.matches) close();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && mq.matches && menu.getAttribute('aria-expanded') === 'true') {
        close(); menu.focus();
      }
    });
  }
  const bar = document.querySelector('.filter-bar');
  const cards = [...document.querySelectorAll('.project')];
  const status = document.querySelector('#filter-status');
  if (bar && cards.length) {
    bar.hidden = false;
    const buttons = [...bar.querySelectorAll('.filter')];
    buttons.forEach(button => button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      let count = 0;
      cards.forEach(card => {
        const visible = filter === 'all' || card.dataset.category.split(' ').includes(filter);
        card.hidden = !visible;
        if (visible) count++;
      });
      buttons.forEach(b => {
        b.classList.toggle('active', b === button);
        b.setAttribute('aria-pressed', String(b === button));
      });
      if (status) status.textContent = `${count} project${count === 1 ? '' : 's'} displayed.`;
    }));
  }
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
})();

// Viewport entrance effects are progressive enhancement: content is never
// hidden by default, and reduced-motion users receive the original static UI.
(() => {
  if (typeof IntersectionObserver !== 'function' || typeof window.matchMedia !== 'function') return;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches) return;
  const active = new Set();
  const targets = [...document.querySelectorAll(
    '.section-head, .project, .ea-card, .about-intro, .service, .skill, .timeline article, .education-list article, .certificate-card, .contact-panel'
  )];
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      observer.unobserve(element);
      if (preference.matches || typeof element.animate !== 'function' || element.contains(document.activeElement)) continue;
      // Use individual translate rather than transform, preserving existing hover transforms.
      const animation = element.animate(
        [{opacity: 0.18, translate: '0 15px'}, {opacity: 1, translate: '0 0'}],
        {duration: 570, easing: 'cubic-bezier(.22,.61,.36,1)', fill: 'none'}
      );
      active.add(animation);
      const cleanup = () => active.delete(animation);
      animation.addEventListener('finish', cleanup, {once:true});
      animation.addEventListener('cancel', cleanup, {once:true});
    }
  }, {rootMargin:'0px 0px 24px 0px', threshold:0.06});
  for (const element of targets) observer.observe(element);
  // If a visitor changes the operating-system preference, stop any active motion.
  const onPreferenceChange = event => {
    if (!event.matches) return;
    observer.disconnect();
    for (const animation of active) animation.cancel();
    active.clear();
  };
  if (typeof preference.addEventListener === 'function') preference.addEventListener('change', onPreferenceChange);
  else if (typeof preference.addListener === 'function') preference.addListener(onPreferenceChange);
})();
