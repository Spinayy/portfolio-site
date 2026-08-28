(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) {
    console.error('SITE_CONFIG missing — check that config.js loaded before main.js');
    return;
  }

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const icon = (name, extra = '') => `<i data-lucide="${name}" ${extra}></i>`;

  // ---------------- Nav ----------------
  document.title = `${cfg.hero.name} — ${cfg.brand}`;
  $('#brand-name').textContent = cfg.brand;

  const navToggle = $('#nav-toggle');
  const navLinks = $('#nav-links');
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  $$('#nav-links a').forEach((a) =>
    a.addEventListener('click', () => navLinks.classList.remove('open'))
  );

  // Scroll-spy for active nav link
  const sections = $$('section[id], header[id]');
  const navAnchors = $$('#nav-links a');
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );
  sections.forEach((s) => spy.observe(s));

  // ---------------- Hero ----------------
  $('#hero-greeting').textContent = cfg.hero.greeting;
  $('#hero-name').textContent = cfg.hero.name;
  $('#hero-tagline').textContent = cfg.hero.tagline;
  $('#hero-desc').textContent = cfg.hero.description;
  $('#terminal-user').textContent = `${cfg.hero.terminal.user}:~`;
  $('#terminal-prompt').textContent = `${cfg.hero.terminal.user}$ neofetch`;
  $('#terminal-lines').innerHTML = cfg.hero.terminal.lines
    .map((l) => `<div class="terminal-line"><span class="k">${l.label}:</span><span class="v">${l.value}</span></div>`)
    .join('');

  $('#hero-socials').innerHTML = cfg.socials
    .map((s) => `<a class="icon-btn" href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}">${icon(s.icon)}</a>`)
    .join('');

  // ---------------- Tech marquee ----------------
  const marqueeItems = [...cfg.techMarquee, ...cfg.techMarquee]
    .map((t) => `<span class="marquee-item">${icon('code')} ${t}</span>`)
    .join('');
  $('#marquee-track').innerHTML = marqueeItems;

  // ---------------- About ----------------
  $('#gh-link-label').textContent = `github.com/${cfg.githubUsername}`;
  $('#gh-link-label').parentElement.setAttribute('href', `https://github.com/${cfg.githubUsername}`);
  $('#about-paragraphs').innerHTML = cfg.about.paragraphs.map((p) => `<p>${p}</p>`).join('');
  $('#about-meta').innerHTML = `
    <li>${icon('map-pin', 'class="meta-icon"')} <span><strong>Location:</strong> ${cfg.about.location}</span></li>
    <li>${icon('user', 'class="meta-icon"')} <span><strong>Age:</strong> ${cfg.about.age}</span></li>
    <li>${icon('mail', 'class="meta-icon"')} <span><strong>Email:</strong> ${cfg.about.email}</span></li>
  `;

  // ---------------- Skills ----------------
  $('#skills-grid').innerHTML = cfg.skills
    .map(
      (s) => `
    <div class="skill-card">
      <div class="skill-icon">${icon(s.icon)}</div>
      <h3>${s.title}</h3>
      <p>${s.items}</p>
    </div>`
    )
    .join('');

  // ---------------- Education / Languages ----------------
  $('#education-list').innerHTML = cfg.education
    .map(
      (e) => `<h3>${e.title}</h3><p>${e.subtitle}</p><p class="period">${e.period}</p>`
    )
    .join('<hr style="border-color:var(--border); margin:14px 0;">');

  $('#languages-list').innerHTML = cfg.languages
    .map((l) => `<li>${l.name} <strong>(${l.level})</strong></li>`)
    .join('');

  // ---------------- Contact ----------------
  $('#contact-heading').textContent = cfg.contact.heading;
  $('#contact-subheading').textContent = cfg.contact.subheading;
  $('#contact-actions').innerHTML = `
    <a class="btn btn-primary" href="mailto:${cfg.contact.email}">${icon('mail')} Email Me</a>
    <a class="btn btn-outline" href="${cfg.contact.githubUrl}" target="_blank" rel="noopener">${icon('github')} GitHub</a>
    <a class="btn btn-outline" href="${cfg.contact.linkedinUrl}" target="_blank" rel="noopener">${icon('linkedin')} LinkedIn</a>
  `;

  $('#footer-text').textContent = `© ${cfg.footer.year} ${cfg.footer.name}. All rights reserved.`;

  // ---------------- Projects carousel (populated after fetch, see below) ----------------
  let projects = cfg.projectsFallback || [];
  let activeProject = 0;

  function renderProject() {
    if (!projects.length) return;
    const p = projects[activeProject];
    $('#project-slide').innerHTML = `
      <div class="project-card">
        <div>
          <div class="project-icon-wrap">${icon(p.icon || 'folder')}</div>
          <h3>${p.title}</h3>
          <p>${p.description}</p>
          <div class="project-tags">${(p.tags || []).map((t) => `<span class="tag">${t}</span>`).join('')}</div>
          <div class="project-links">
            ${p.githubUrl ? `<a class="btn btn-primary" href="${p.githubUrl}" target="_blank" rel="noopener">${icon('github')} View on GitHub</a>` : ''}
            ${p.liveUrl ? `<a class="demo" href="${p.liveUrl}" target="_blank" rel="noopener">Live Demo ${icon('external-link')}</a>` : ''}
          </div>
        </div>
        <div class="code-panel"><pre>${(p.snippet || '').split('\n').map((line, i) => `<span class="ln">${i + 1}</span>${escapeHtml(line)}`).join('\n')}</pre></div>
      </div>`;

    $('#project-dots').innerHTML = projects
      .map((_, i) => `<button aria-label="Go to project ${i + 1}" class="${i === activeProject ? 'active' : ''}" data-i="${i}"></button>`)
      .join('');

    lucide.createIcons();
  }

  function escapeHtml(str) {
    return str.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  }

  $('#prev-project').addEventListener('click', () => {
    activeProject = (activeProject - 1 + projects.length) % projects.length;
    renderProject();
  });
  $('#next-project').addEventListener('click', () => {
    activeProject = (activeProject + 1) % projects.length;
    renderProject();
  });
  $('#project-dots').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-i]');
    if (!btn) return;
    activeProject = Number(btn.dataset.i);
    renderProject();
  });

  renderProject();
  lucide.createIcons();

  // ---------------- Live GitHub data ----------------
  // This is a static site (GitHub Pages) — there's no backend to proxy these calls,
  // so we hit GitHub's public, unauthenticated endpoints directly from the browser.
  // Both of these allow CORS for public data, no token needed.
  async function loadGithubData() {
    const username = cfg.githubUsername;
    if (!username) return;

    // Contribution graph — free public mirror (GitHub's own contribution calendar
    // is only exposed via authenticated GraphQL, which can't be safely called
    // from a static site since there's nowhere to hide a token).
    try {
      const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`);
      if (res.ok) {
        const data = await res.json();
        renderContributionGraph(data.contributions || []);
      } else {
        renderContributionGraph([]); // fallback to empty placeholder grid
      }
    } catch {
      renderContributionGraph([]);
    }

    // Repos -> feed into the project carousel if the owner hasn't set a fallback list
    // Note: GitHub's unauthenticated REST API is limited to 60 requests/hour per
    // visitor IP. Fine for a personal portfolio; if you outgrow it, keep
    // projectsFallback filled in and this call is simply skipped.
    if (cfg.projectsFallback && cfg.projectsFallback.length > 0) return;
    try {
      const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`);
      if (res.ok) {
        const repos = await res.json();
        const top = repos
          .filter((r) => !r.fork)
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, 6);
        if (top.length) {
          projects = top.map((r) => ({
            title: r.name,
            description: r.description || 'No description provided.',
            icon: 'folder-git-2',
            tags: [r.language].filter(Boolean),
            githubUrl: r.html_url,
            snippet: `// ${r.name}\n// ${r.stargazers_count} stars · ${r.language || 'multiple languages'}`,
          }));
          activeProject = 0;
          renderProject();
        }
      }
    } catch {
      /* keep fallback projects already rendered */
    }
  }

  function renderContributionGraph(contributions) {
    const grid = $('#contrib-grid');
    const levelColor = ['#161d27', '#1b4332', '#236b45', '#2a9d5c', '#3ddc84'];

    if (!contributions.length) {
      // Static placeholder pattern so the layout never looks broken pre-fetch
      grid.innerHTML = Array.from({ length: 371 })
        .map(() => `<div class="contrib-cell"></div>`)
        .join('');
      return;
    }

    grid.innerHTML = contributions
      .map((day) => {
        const color = levelColor[Math.min(day.level ?? 0, 4)];
        return `<div class="contrib-cell" style="background:${color}" title="${day.date}: ${day.count} contributions"></div>`;
      })
      .join('');
  }

  loadGithubData();

  // ---------------- Contact form ----------------
  const form = $('#contact-form');
  const statusEl = $('#form-status');
  const submitBtn = $('#contact-submit');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.textContent = '';
    statusEl.className = 'form-status';

    const name = $('#name').value.trim();
    const email = $('#email').value.trim();
    const message = $('#message').value.trim();
    const honeypot = $('#website').value; // bots tend to fill hidden fields

    if (!name || !email || !message) {
      statusEl.textContent = 'Please fill in every field.';
      statusEl.classList.add('err');
      return;
    }
    if (honeypot) return; // silently drop likely-bot submissions

    if (!cfg.formspreeEndpoint || cfg.formspreeEndpoint.includes('YOUR_FORM_ID')) {
      statusEl.textContent = 'Contact form isn\'t set up yet — add your Formspree endpoint in config.js.';
      statusEl.classList.add('err');
      return;
    }

    submitBtn.disabled = true;
    const originalLabel = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending…';

    try {
      const res = await fetch(cfg.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        statusEl.textContent = "Thanks — your message is on its way. I'll get back to you soon.";
        statusEl.classList.add('ok');
        form.reset();
      } else {
        const data = await res.json().catch(() => ({}));
        statusEl.textContent = data.errors?.[0]?.message || 'Something went wrong. Please try again.';
        statusEl.classList.add('err');
      }
    } catch {
      statusEl.textContent = 'Network error — please try again in a moment.';
      statusEl.classList.add('err');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalLabel;
      lucide.createIcons();
    }
  });
})();
