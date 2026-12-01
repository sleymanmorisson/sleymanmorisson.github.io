(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const progress = document.getElementById('readingProgress');
  const updateProgress = () => {
    if (!progress) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('primaryNav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    }));
  }

  const skillData = {
    research: {
      label: 'RESEARCH & DATA',
      title: 'Evidence, analysis and scientific communication.',
      chips: ['Excel', 'SPSS', 'GraphPad Prism', 'RStudio', 'Scientific writing', 'Literature review', 'Data interpretation']
    },
    laboratory: {
      label: 'LABORATORY',
      title: 'Biomedical and analytical laboratory techniques.',
      chips: ['ELISA', 'Microbial culture', 'Antimicrobial susceptibility testing', 'DNA extraction', 'PCR', 'Gel electrophoresis', 'Microscopy', 'Histopathology', 'HPLC', 'GC', 'IR spectroscopy', 'UV spectrometry']
    },
    agriculture: {
      label: 'AGRICULTURE & INNOVATION',
      title: 'Product development and sustainable resource utilisation.',
      chips: ['Product development', 'Organic resource utilisation', 'Biochar applications', 'Sustainable agriculture', 'Farmer education']
    },
    communication: {
      label: 'COMMUNICATION & ENTERPRISE',
      title: 'Working with people, ideas and multidisciplinary teams.',
      chips: ['Teaching', 'Facilitation', 'Technical communication', 'Stakeholder engagement', 'Teamwork', 'Community education', 'Business development', 'Marketing', 'Brand management']
    },
    technology: {
      label: 'DEVELOPING INTERESTS',
      title: 'Currently learning and exploring emerging technologies.',
      chips: ['Artificial intelligence', 'Software development', 'Automation', 'Digital health', 'Digital transformation', 'Data-driven problem solving']
    }
  };

  const tabs = document.querySelectorAll('.skill-tab');
  const panel = document.getElementById('skillContent');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    const key = tab.dataset.skill;
    const item = skillData[key];
    if (!item || !panel) return;
    tabs.forEach(t => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    panel.innerHTML = `<p class="eyebrow">${item.label}</p><h3>${item.title}</h3><div class="skill-chips">${item.chips.map(chip => `<span>${chip}</span>`).join('')}</div>`;
  }));

  const dialog = document.getElementById('galleryDialog');
  const dialogTitle = document.getElementById('dialogTitle');
  const close = document.getElementById('dialogClose');
  document.querySelectorAll('[data-gallery]').forEach(item => item.addEventListener('click', () => {
    if (!dialog || !dialogTitle) return;
    dialogTitle.textContent = item.dataset.gallery;
    if (typeof dialog.showModal === 'function') dialog.showModal();
  }));
  if (close && dialog) close.addEventListener('click', () => dialog.close());
  if (dialog) dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.primary-nav a[href^="#"]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => observer.observe(section));
  }
})();