document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('.navlinks');
  if (menu && nav) {
    menu.addEventListener('click', () => nav.classList.toggle('open'));
  }

  // Mobile dropdown toggle
  document.querySelectorAll('.dropdown > .dropbtn').forEach((b) =>
    b.addEventListener('click', (e) => {
      if (window.innerWidth <= 960) {
        e.preventDefault();
        b.parentElement.classList.toggle('open');
      }
    })
  );

  // Tabs (Careers page)
  document.querySelectorAll('.tab').forEach((t) =>
    t.addEventListener('click', () => {
      const target = t.dataset.tab;
      document.querySelectorAll('.tab').forEach((x) => x.classList.toggle('active', x === t));
      document.querySelectorAll('.tab-panel').forEach((x) => x.classList.toggle('active', x.id === target));
    })
  );

  document.querySelectorAll('a[href="#apply-now"]').forEach((a) =>
    a.addEventListener('click', () => {
      const t = document.querySelector('[data-tab="apply"]');
      if (t) t.click();
    })
  );

  // Prototype form alert
  document.querySelectorAll('form[data-demo]').forEach((f) =>
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Prototype form only. Connect the approved HR or CRM endpoint before launch.');
    })
  );

  // Dynamic copyright year
  document.querySelectorAll('[data-year]').forEach((x) => (x.textContent = new Date().getFullYear()));

  // Dynamic rotating hero text (keeps original "Technology." and cycles smoothly)
  const heroSpan = document.querySelector('.hero h1 span');
  if (heroSpan) {
    const words = ['Technology.', 'Execution.', 'Transformation.', 'Technology.'];
    let wordIdx = 0;
    const cursor = document.createElement('span');
    cursor.className = 'dynamic-cursor';
    heroSpan.after(cursor);

    setInterval(() => {
      wordIdx = (wordIdx + 1) % words.length;
      heroSpan.style.opacity = '0';
      heroSpan.style.transition = 'opacity 0.25s ease';
      setTimeout(() => {
        heroSpan.textContent = words[wordIdx];
        heroSpan.style.opacity = '1';
      }, 250);
    }, 2800);
  }

  // Scroll-reveal animations for cards, rows, team, and insights
  const revealTargets = document.querySelectorAll(
    '.card, .list-item, .service-row, .person, .location, .insight, .client-mark, .founder, .opening'
  );
  if ('IntersectionObserver' in window && revealTargets.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealTargets.forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }
});
