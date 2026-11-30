(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const closeMenu = () => {
    nav?.classList.remove('is-open');
    menu?.setAttribute('aria-expanded', 'false');
    menu?.setAttribute('aria-label', 'Open navigation');
  };
  menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('is-open', open);
  });
  nav?.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      const wasOpen = menu?.getAttribute('aria-expanded') === 'true';
      closeMenu();
      if (wasOpen) menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.site-header')) closeMenu();
  });
  const links = [...document.querySelectorAll('.main-nav a')];
  const activate = id => links.forEach(link => {
    const active = link.hash === `#${id}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  const sections = [...document.querySelectorAll('main > section[id]')];
  if (sections.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) activate(entry.target.id);
    }, { rootMargin: '-12% 0px -64% 0px', threshold: 0 });
    sections.forEach(section => observer.observe(section));
  } else {
    const page = location.pathname.split('/').filter(Boolean)[0];
    if (page) activate(page);
  }
  const copy = document.querySelector('.copy-email');
  let copiedTimer;
  copy?.addEventListener('click', async () => {
    const email = document.querySelector('.email-link')?.href.replace(/^mailto:/, '');
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      copy.textContent = 'Email copied';
      clearTimeout(copiedTimer);
      copiedTimer = setTimeout(() => { copy.textContent = 'Copy email'; }, 2500);
    } catch {
      const emailText = document.querySelector('.email-link span');
      if (emailText) {
        const range = document.createRange();
        range.selectNodeContents(emailText);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        copy.textContent = 'Email selected';
      }
    }
  });
})();
