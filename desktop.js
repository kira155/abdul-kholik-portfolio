(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const win = $('osWindow');
  const body = $('osWindowBody');
  const stage = document.querySelector('.os-stage');
  const desktop = document.querySelector('.os-desktop');
  if (!win || !body || !desktop) return;

  const apps = {
    portfolio: { en: 'Portfolio', id: 'Portofolio' },
    projects: { en: 'Projects', id: 'Proyek' },
    skills: { en: 'Skills & Tech Stack', id: 'Keahlian & Teknologi' },
    cv: { en: 'Curriculum Vitae', id: 'Daftar Riwayat Hidup' },
    contact: { en: 'Contact', id: 'Kontak' },
    terminal: { en: 'Terminal', id: 'Terminal' },
    code: { en: 'Code Editor', id: 'Editor Kode' },
    files: { en: 'File Explorer', id: 'File Explorer' },
    assistant: { en: 'Portfolio Assistant', id: 'Asisten Portofolio' },
    recruiter: { en: 'Recruiter Overview', id: 'Ringkasan Recruiter' }
  };

  const projects = [
    { key: 'production-dashboard', title: 'Production & Leader Dashboard', type: 'Web', filters: ['Web', 'Database', 'Engineering'] },
    { key: 'employee-portal', title: 'Portal Karyawan — Workforce Management', type: 'Web', filters: ['Web', 'Database'] },
    { key: 'work-instruction', title: 'Digital Work Instruction System', type: 'Web', filters: ['Web', 'Engineering'] },
    { key: 'cleaning-stock', title: 'Cleaning Stock Management System', type: 'Web', filters: ['Web', 'Database'] },
    { key: 'andon-call', title: 'Andon Call — Smart Response System', type: 'Android', filters: ['Android', 'Automation', 'Engineering'] },
    { key: 'clone-scanner', title: 'Clone Scanner — SSD / NVMe Detector', type: 'Desktop', filters: ['Desktop', 'Automation', 'Engineering'] }
  ];
  const tech = [
    { name: 'JavaScript', mark: 'JS', category: 'Frontend', categoryId: 'Frontend', desc: 'Interactive interfaces, browser logic and dynamic web applications.', descId: 'Antarmuka interaktif, logika browser, dan aplikasi web dinamis.' },
    { name: 'PHP', mark: 'php', category: 'Backend', categoryId: 'Backend', desc: 'Server-side application logic, forms, sessions and business workflows.', descId: 'Logika aplikasi sisi server, formulir, sesi, dan alur kerja bisnis.' },
    { name: 'Python', mark: 'Py', category: 'Automation & Data', categoryId: 'Otomasi & Data', desc: 'Scripting, data handling and task automation.', descId: 'Scripting, pengolahan data, dan otomasi tugas.' },
    { name: 'Java', mark: 'Java', category: 'Application Development', categoryId: 'Pengembangan Aplikasi', desc: 'Programming fundamentals and Android-related application development.', descId: 'Dasar pemrograman dan pengembangan aplikasi terkait Android.' },
    { name: 'MySQL / SQL', mark: 'SQL', category: 'Database', categoryId: 'Database', desc: 'Relational data, records, reporting and traceability.', descId: 'Data relasional, pencatatan, pelaporan, dan traceability.' },
    { name: 'HTML / CSS', mark: '</>', category: 'Frontend', categoryId: 'Frontend', desc: 'Semantic markup, responsive layouts and interface styling.', descId: 'Markup semantik, layout responsif, dan styling antarmuka.' }
  ];
  const codeSamples = {
    JavaScript: `// Interactive UI behaviour\nconst projectCards = document.querySelectorAll('[data-project]');\n\nprojectCards.forEach((card) => {\n  card.addEventListener('click', () => {\n    openProject(card.dataset.project);\n  });\n});`,
    PHP: `<?php\n// Example: safe database-backed workflow\n$stmt = $db->prepare(\n    'SELECT id, item_name, stock_qty FROM items WHERE id = ?'\n);\n$stmt->bind_param('i', $itemId);\n$stmt->execute();\n$item = $stmt->get_result()->fetch_assoc();\n?>`,
    Python: `# Simple data validation example\ndef validate_record(record):\n    required = ('serial', 'capacity', 'status')\n    missing = [key for key in required if not record.get(key)]\n\n    if missing:\n        return False, missing\n    return True, []`,
    Java: `// Basic Java class structure\npublic class WorkOrder {\n    private final String orderNumber;\n    private final int quantity;\n\n    public WorkOrder(String number, int qty) {\n        this.orderNumber = number;\n        this.quantity = qty;\n    }\n}`, 
    SQL: `-- Example: operational summary\nSELECT line_name, COUNT(*) AS total_records\nFROM production_log\nWHERE report_date >= '2026-01-01'\nGROUP BY line_name\nORDER BY total_records DESC;`,
    'HTML / CSS': `<!-- Responsive project card -->\n<article class="project-card">\n  <img src="project-preview.webp" alt="Project preview">\n  <h2>Production Dashboard</h2>\n  <p>Operational data in one view.</p>\n</article>\n\n.project-card {\n  display: grid;\n  gap: 1rem;\n  border-radius: 1rem;\n}`
  };

  const translations = {
    en: {
      desktopName: 'Portfolio desktop', search: 'Search', recruiter: 'Recruiter view', recruiterExit: 'Exit recruiter view',
      showDesktop: 'Show desktop', expand: 'Expand workspace', collapse: 'Exit expanded view',
      welcomeEyebrow: 'PERSONAL WORKSPACE', welcomeTitle: 'Welcome to my portfolio.', welcomeText: 'Select an app to get started.', welcomeButton: 'Explore projects ↗',
      appPortfolio: 'Portfolio', appProjects: 'Projects', appSkills: 'Skills', appCv: 'CV', appContact: 'Contact', appTerminal: 'Terminal', appCode: 'Code Editor', appFiles: 'Files', appAssistant: 'Assistant',
      projectsDesc: 'Selected applications · real project screenshots', all: 'All', web: 'Web', android: 'Android', desktop: 'Desktop', database: 'Database', automation: 'Automation', engineering: 'Engineering',
      viewAll: 'View all', openProject: 'Open project ↗', readCase: 'Read full case study ↗', backProjects: '← Projects',
      terminalWelcome: 'AK Portfolio Terminal — a small command interface for exploring this portfolio.', terminalHelp: 'Type help to see available commands.', terminalPlaceholder: 'Type a command…',
      codeDesc: 'Illustrative examples of technologies used across my work. These snippets are learning examples, not source code from private systems.', copyCode: 'Copy code', copied: 'Copied',
      filesDesc: 'Browse the public files included with this portfolio.', openFile: 'Open', emptyCertificates: 'No public certificate files have been added yet.',
      assistantIntro: 'Ask about projects, programming languages, experience, or contact details. Answers are based on this portfolio; no external AI service is used.', assistantPlaceholder: 'Ask about this portfolio…', send: 'Send',
      recruiterDesc: 'A concise overview for hiring teams and collaborators.', downloadCv: 'Download CV', openProjects: 'Explore selected projects',
      profile: 'About me', profileDesc: 'Professional overview', skillsTitle: 'Technology stack', skillsDesc: 'Programming languages & tools', cvDesc: 'Resume and career information', contactDesc: 'Let’s discuss software and engineering opportunities.',
      fieldNotes: 'Field Notes', career: 'Career & Education', certificates: 'Certificates', documents: 'Documents', projectFiles: 'Project Screenshots',
      startup: 'Personal Workspace', skip: 'Skip intro',
      langLabel: 'EN / ID', fullProfile: 'Full profile', fullSkills: 'Full skills', careerJourney: 'Career journey',
      terminalPrompt: 'Available commands: help, whoami, skills, projects, career, contact, cv, open [app], clear.',
      notFound: 'Command not found. Type help to see available commands.'
    },
    id: {
      desktopName: 'Desktop portofolio', search: 'Cari', recruiter: 'Mode recruiter', recruiterExit: 'Keluar mode recruiter',
      showDesktop: 'Tampilkan desktop', expand: 'Perbesar workspace', collapse: 'Keluar tampilan penuh',
      welcomeEyebrow: 'WORKSPACE PRIBADI', welcomeTitle: 'Selamat datang di portofolio saya.', welcomeText: 'Pilih aplikasi untuk mulai menjelajah.', welcomeButton: 'Jelajahi proyek ↗',
      appPortfolio: 'Portofolio', appProjects: 'Proyek', appSkills: 'Keahlian', appCv: 'CV', appContact: 'Kontak', appTerminal: 'Terminal', appCode: 'Editor Kode', appFiles: 'File', appAssistant: 'Asisten',
      projectsDesc: 'Pilihan aplikasi · screenshot proyek asli', all: 'Semua', web: 'Web', android: 'Android', desktop: 'Desktop', database: 'Database', automation: 'Otomasi', engineering: 'Engineering',
      viewAll: 'Lihat semua', openProject: 'Buka proyek ↗', readCase: 'Baca studi kasus ↗', backProjects: '← Proyek',
      terminalWelcome: 'Terminal Portofolio AK — antarmuka perintah sederhana untuk menjelajahi portofolio ini.', terminalHelp: 'Ketik help untuk melihat perintah yang tersedia.', terminalPlaceholder: 'Ketik perintah…',
      codeDesc: 'Contoh ilustratif teknologi yang digunakan dalam pekerjaan saya. Cuplikan ini merupakan contoh pembelajaran, bukan source code sistem internal.', copyCode: 'Salin kode', copied: 'Tersalin',
      filesDesc: 'Jelajahi file publik yang disertakan dalam portofolio ini.', openFile: 'Buka', emptyCertificates: 'Belum ada file sertifikat publik yang ditambahkan.',
      assistantIntro: 'Tanyakan tentang proyek, bahasa pemrograman, pengalaman, atau kontak. Jawaban bersumber dari portofolio ini tanpa layanan AI eksternal.', assistantPlaceholder: 'Tanyakan tentang portofolio ini…', send: 'Kirim',
      recruiterDesc: 'Ringkasan singkat untuk tim rekrutmen dan kolaborator.', downloadCv: 'Unduh CV', openProjects: 'Lihat proyek pilihan',
      profile: 'Tentang saya', profileDesc: 'Ringkasan profesional', skillsTitle: 'Teknologi', skillsDesc: 'Bahasa pemrograman & tools', cvDesc: 'CV dan informasi karier', contactDesc: 'Mari berdiskusi tentang peluang software dan engineering.',
      fieldNotes: 'Catatan Lapangan', career: 'Karier & Pendidikan', certificates: 'Sertifikat', documents: 'Dokumen', projectFiles: 'Screenshot Proyek',
      startup: 'Workspace Pribadi', skip: 'Lewati intro',
      langLabel: 'ID / EN', fullProfile: 'Profil lengkap', fullSkills: 'Keahlian lengkap', careerJourney: 'Perjalanan karier',
      terminalPrompt: 'Perintah tersedia: help, whoami, skills, projects, career, contact, cv, open [app], clear.',
      notFound: 'Perintah tidak ditemukan. Ketik help untuk melihat perintah.'
    }
  };

  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  let active = null;
  let minimized = false;
  let filter = 'All';
  let detail = null;
  let maximized = false;
  let expanded = false;
  let lang = 'en';
  try { lang = localStorage.getItem('ak-os-language') === 'id' ? 'id' : 'en'; } catch (error) { /* storage may be disabled */ }
  let lastTrigger = null;
  let fileFolder = 'Documents';
  let selectedCode = 'JavaScript';
  let assistantHistory = [];
  let searchItems = [];
  let searchIndex = 0;
  const running = new Set();
  const btns = () => [...document.querySelectorAll('[data-os-app]')];
  const tr = (key) => translations[lang][key] || translations.en[key] || key;
  const appName = (key) => apps[key]?.[lang] || key;
  const appIcon = (key) => document.querySelector(`.os-shortcut[data-os-app="${key}"] .os-icon`)?.outerHTML || (key === 'recruiter' ? '<span class="os-icon os-assistant">HR</span>' : '');

  function heading(title, description, link, label) {
    return `<div class="os-app-heading"><div><h2>${esc(title)}</h2><p>${esc(description)}</p></div>${link ? `<a href="${link}" data-os-jump>${esc(label)} ↗</a>` : ''}</div>`;
  }
  function tags(values) { return `<div class="os-tag-row">${values.map((value) => `<span>${esc(value)}</span>`).join('')}</div>`; }
  function sync() {
    btns().forEach((button) => {
      const key = button.dataset.osApp;
      button.setAttribute('aria-pressed', String(key === active && !minimized && !win.hidden));
      button.dataset.running = String(running.has(key));
    });
    win.classList.toggle('is-maximized', maximized);
    $('osMaximize').setAttribute('aria-label', maximized ? 'Restore window' : 'Maximize window');
    $('osMaximize').title = maximized ? 'Restore window' : 'Maximize window';
    $('osMaximize').textContent = maximized ? '❐' : '□';
    if (maximized) { win.style.transform = ''; win.style.position = ''; win.style.left = ''; win.style.top = ''; win.style.right = ''; win.style.bottom = ''; win.style.width = ''; win.style.height = ''; }
  }

  function renderProjects() {
    if (detail) {
      const data = projectData[detail];
      if (!data) { detail = null; return renderProjects(); }
      return `<div class="os-detail"><div class="os-detail-top"><button class="os-mini-btn" type="button" data-os-back>${tr('backProjects')}</button><span class="os-detail-meta">${esc(data.category)} · ${esc(data.year)}</span></div><img class="os-detail-img" src="${esc(data.image)}" alt="${esc(data.title)} screenshot"><h2>${esc(data.title)}</h2><p>${esc(data.summary)}</p>${tags(data.stack)}<p><b>Challenge:</b> ${esc(data.challenge)}</p><p><b>Solution:</b> ${esc(data.solution)}</p><p><b>Impact:</b> ${esc(data.impact)}</p><div class="os-app-actions"><button class="os-primary-btn" data-os-case="${esc(detail)}" type="button">${tr('readCase')}</button><a class="os-mini-btn" href="#projects" data-os-jump>${tr('viewAll')}</a></div></div>`;
    }
    const filters = ['All', 'Web', 'Android', 'Desktop', 'Database', 'Automation', 'Engineering'];
    const shown = projects.filter((project) => filter === 'All' || project.filters.includes(filter));
    return heading(tr('appProjects'), tr('projectsDesc'), '#projects', tr('viewAll')) +
      `<div class="os-filters" role="group" aria-label="Filter projects">${filters.map((value) => `<button type="button" data-os-filter="${value}" aria-pressed="${value === filter}">${tr(value.toLowerCase()) || value}</button>`).join('')}</div>` +
      `<div class="os-project-grid">${shown.map((project) => {
        const data = projectData[project.key];
        return `<button type="button" class="os-project-card" data-os-project="${project.key}"><img src="${esc(data.image)}" alt="${esc(project.title)} screenshot" loading="eager"><span class="os-card-info"><small>${project.type === 'Android' ? 'Android' : project.type} · ${esc(data.year)}</small><strong>${esc(project.title)}</strong><span>${tr('openProject')}</span></span></button>`;
      }).join('')}</div>`;
  }

  function renderSkills() {
    return heading(tr('skillsTitle'), tr('skillsDesc'), '#expertise', tr('fullSkills')) +
      `<div class="os-skill-grid">${tech.map((item) => `<div class="os-skill-card"><span class="os-tech-mark">${esc(item.mark)}</span><div><strong>${esc(item.name)}</strong><small>${esc(lang === 'id' ? item.categoryId : item.category)}</small><p>${esc(lang === 'id' ? item.descId : item.desc)}</p></div></div>`).join('')}</div>` +
      `<div class="os-app-copy"><b>${lang === 'id' ? 'Fokus keahlian lainnya' : 'Other focus areas'}</b>${tags(['Android applications', 'Data analysis', 'Technical troubleshooting', 'Automation', 'Process improvement', 'Quality systems'])}</div>`;
  }

  function renderRecruiter() {
    return heading(appName('recruiter'), tr('recruiterDesc'), '#journey', tr('careerJourney')) +
      `<div class="os-recruiter-card"><div class="os-recruiter-identity"><img src="assets/abdul-kholik-profile.webp" alt="Abdul Kholik"><div><h2>Abdul Kholik</h2><strong>IT &amp; Software Development</strong><p>Process Engineering &amp; Automation</p></div></div><p>${lang === 'id' ? 'Mahasiswa Teknik Informatika dan Staff Process Engineer dengan pengalaman langsung di produksi, quality control, troubleshooting teknis, dan pengembangan sistem internal.' : 'Informatics Engineering student and Staff Process Engineer with hands-on experience across production, quality control, technical troubleshooting, and internal system development.'}</p>${tags(['PHP', 'JavaScript', 'Python', 'Java', 'MySQL', 'Android', 'Process Improvement'])}</div>
      <div class="os-recruiter-columns"><div><h3>${lang === 'id' ? 'Ringkasan karier' : 'Career snapshot'}</h3><ul><li><b>Jul 2025 — Present</b><span>Staff Process Engineer</span></li><li><b>Apr 2024 — Jul 2025</b><span>Production Operator — Quality Control</span></li><li><b>Dec 2023 — Apr 2024</b><span>Technician</span></li><li><b>Apr 2022 — Dec 2023</b><span>Production Operator — Quality Control</span></li><li><b>Current Studies</b><span>Informatics Engineering · Universitas Pamulang</span></li></ul></div><div><h3>${lang === 'id' ? 'Proyek pilihan' : 'Selected work'}</h3><ul><li>Production &amp; Leader Dashboard</li><li>Andon Call — Smart Response System</li><li>Portal Karyawan — Workforce Management</li><li>Clone Scanner — SSD / NVMe Detector</li></ul></div></div>
      <div class="os-app-actions"><a class="os-primary-btn" href="assets/Abdul-Kholik-CV.pdf" target="_blank" rel="noopener">${tr('downloadCv')} ↗</a><button class="os-mini-btn" type="button" data-os-app="projects">${tr('openProjects')} ↗</button><a class="os-mini-btn" href="mailto:abdulkholikk953@gmail.com">Contact ↗</a></div>`;
  }

  function renderPortfolio() {
    return heading(tr('profile'), tr('profileDesc'), '#profile', tr('fullProfile')) +
      `<div class="os-profile"><img src="assets/abdul-kholik-profile.webp" alt="Abdul Kholik"><div><h2>Abdul Kholik</h2><h3>IT &amp; Software Development</h3><p>${lang === 'id' ? 'Mahasiswa Teknik Informatika dan Staff Process Engineer. Saya mengembangkan sistem web, aplikasi mobile, dan alat otomasi untuk mendukung alur kerja bisnis.' : 'Informatics Engineering student and Staff Process Engineer. I develop web systems, mobile applications and automation tools that support practical business workflows.'}</p>${tags(['Software development', 'IT systems', 'Process engineering'])}<div class="os-app-actions"><a class="os-primary-btn" href="#profile" data-os-jump>View full portfolio ↗</a><a class="os-mini-btn" href="#journey" data-os-jump>Career journey</a></div></div></div>`;
  }

  function renderCV() {
    return heading(tr('appCv'), tr('cvDesc'), '#journey', tr('careerJourney')) +
      `<div class="os-file-card"><span class="os-icon os-cv">PDF</span><div><h3>Abdul-Kholik-CV.pdf</h3><p>PDF document · Original CV</p></div></div><p class="os-app-copy">${lang === 'id' ? 'Pendidikan, pengalaman profesional, keahlian teknis, dan riwayat proyek.' : 'Education, professional experience, technical expertise and project history.'}</p><div class="os-app-actions"><a class="os-primary-btn" href="assets/Abdul-Kholik-CV.pdf" target="_blank" rel="noopener">Preview PDF ↗</a><a class="os-mini-btn" href="assets/Abdul-Kholik-CV.pdf" download>${tr('downloadCv')} ↓</a></div>`;
  }

  function renderContact() {
    return heading(tr('appContact'), tr('contactDesc'), '#contact', 'Contact page') +
      `<div class="os-contact-list"><a href="mailto:abdulkholikk953@gmail.com"><span class="os-icon os-contact">@</span><div><b>Email</b>abdulkholikk953@gmail.com</div></a><a href="https://www.linkedin.com/in/abdulkholik15/" target="_blank" rel="noopener noreferrer"><span class="os-icon os-portfolio">in</span><div><b>LinkedIn</b>Abdul Kholik ↗</div></a></div>`;
  }

  function renderTerminal() {
    return `<div class="os-terminal-app"><div class="os-terminal-intro"><span>AK PORTFOLIO TERMINAL</span><p>${tr('terminalWelcome')}</p><small>${tr('terminalHelp')}</small></div><div class="os-terminal-output" id="osTerminalOutput" aria-live="polite"><p><b>visitor@ak-portfolio:~$</b> help</p><p>${tr('terminalPrompt')}</p></div><form class="os-terminal-form" id="osTerminalForm"><label for="osTerminalInput">visitor@ak-portfolio:~$</label><input id="osTerminalInput" name="command" type="text" autocomplete="off" spellcheck="false" placeholder="${tr('terminalPlaceholder')}"><button type="submit" aria-label="Run command">↵</button></form><div class="os-terminal-quick">${['whoami','skills','projects','career','contact','cv','help'].map((command) => `<button type="button" data-terminal-command="${command}">${command}</button>`).join('')}</div></div>`;
  }

  function highlightCode(source) {
    const tokenPattern = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|--[^\n]*|#[^\n]*|<!--[\s\S]*?-->|<\?php|\b(?:const|let|var|function|return|if|else|for|foreach|public|private|class|new|SELECT|FROM|WHERE|GROUP|BY|ORDER|AS|def|in|True|False|import|from|int|String|void|static|private|public)\b|\b\d+\b|'(?:[^'\\]|\\.)*'|\"(?:[^\"\\]|\\.)*\")/gi;
    let output = '';
    let lastIndex = 0;
    for (const match of source.matchAll(tokenPattern)) {
      output += esc(source.slice(lastIndex, match.index));
      const token = match[0];
      const isComment = /^(\/\/|\/\*|--|#|<!--)/.test(token);
      const isString = /^(?:'|\")/.test(token);
      const isNumber = /^\d+$/.test(token);
      const isTag = /^<\?php$/i.test(token);
      output += `<span class="${isComment ? 'tok-comment' : isString ? 'tok-string' : isNumber ? 'tok-number' : isTag ? 'tok-tag' : 'tok-keyword'}">${esc(token)}</span>`;
      lastIndex = match.index + token.length;
    }
    output += esc(source.slice(lastIndex));
    return output;
  }

  function renderCodeEditor() {
    const languages = Object.keys(codeSamples);
    return heading(tr('appCode'), tr('codeDesc'), '#expertise', tr('fullSkills')) +
      `<div class="os-editor-toolbar"><span class="os-editor-file"><i></i> example.${selectedCode === 'HTML / CSS' ? 'html' : selectedCode === 'JavaScript' ? 'js' : selectedCode === 'Python' ? 'py' : selectedCode === 'Java' ? 'java' : selectedCode === 'PHP' ? 'php' : 'sql'}</span><button type="button" class="os-mini-btn" id="osCopyCode">${tr('copyCode')}</button></div><div class="os-code-tabs">${languages.map((language) => `<button type="button" data-code-language="${esc(language)}" aria-pressed="${language === selectedCode}">${esc(language)}</button>`).join('')}</div><pre class="os-code-sample"><code id="osCodeSample">${esc(codeSamples[selectedCode])}</code></pre><p class="os-code-note">${lang === 'id' ? 'Cuplikan ini hanya contoh ilustratif untuk menunjukkan pola dasar bahasa pemrograman.' : 'These are illustrative snippets showing basic language patterns, not source code from private projects.'}</p>`;
  }

  const fileFolders = {
    Documents: [
      { name: 'Abdul-Kholik-CV.pdf', type: 'PDF document', size: 'Original CV', href: 'assets/Abdul-Kholik-CV.pdf', action: 'link' },
      { name: 'Profile Photo', type: 'Image', size: 'WebP', href: 'assets/abdul-kholik-profile.webp', action: 'image' }
    ],
    Projects: projects.map((project) => ({ name: projectData[project.key].title, type: project.type + ' project', size: projectData[project.key].year, project: project.key, image: projectData[project.key].image, action: 'project' })),
    'Field Notes': [
      { name: 'Process Engineering Briefing', type: 'Field photo', size: 'WebP', href: 'assets/field-notes/process-engineering-briefing.webp', action: 'image' },
      { name: 'Technical Sharing', type: 'Field photo', size: 'WebP', href: 'assets/field-notes/technical-sharing.webp', action: 'image' },
      { name: 'Production Tools Explanation', type: 'Field photo', size: 'WebP', href: 'assets/field-notes/production-tools-explanation.webp', action: 'image' },
      { name: 'Tools Training Session', type: 'Field photo', size: 'WebP', href: 'assets/field-notes/tools-training-session.webp', action: 'image' },
      { name: 'Team Learning Session', type: 'Field photo', size: 'WebP', href: 'assets/field-notes/team-learning-session.webp', action: 'image' }
    ],
    'Career & Education': [
      { name: 'Career Journey', type: 'Portfolio section', size: 'Experience timeline', href: '#journey', action: 'section' },
      { name: 'Professional Summary', type: 'Portfolio section', size: 'Profile', href: '#profile', action: 'section' }
    ],
    Certificates: []
  };

  function renderFiles() {
    const names = Object.keys(fileFolders);
    const items = fileFolders[fileFolder] || [];
    return heading('File Explorer', tr('filesDesc'), null, null) +
      `<div class="os-file-explorer"><aside class="os-file-sidebar">${names.map((name) => `<button type="button" data-file-folder="${esc(name)}" aria-pressed="${name === fileFolder}"><span>${name === 'Documents' ? '▤' : name === 'Projects' ? '▣' : name === 'Field Notes' ? '▧' : name === 'Certificates' ? '◇' : '▦'}</span>${esc(name === 'Documents' ? tr('documents') : name === 'Projects' ? tr('projectFiles') : name === 'Field Notes' ? tr('fieldNotes') : name === 'Certificates' ? tr('certificates') : tr('career'))}</button>`).join('')}</aside><div class="os-file-main"><div class="os-file-breadcrumb">AK Workspace <span>›</span> ${esc(fileFolder)}</div>${items.length ? `<div class="os-file-list">${items.map((item, index) => `<div class="os-file-row"><span class="os-file-type">${item.action === 'project' ? '▣' : item.type === 'PDF document' ? 'PDF' : item.type === 'Image' || item.type === 'Field photo' ? 'IMG' : '↗'}</span><div><strong>${esc(item.name)}</strong><small>${esc(item.type)} · ${esc(item.size)}</small></div><button type="button" data-file-open="${index}">${tr('openFile')}</button></div>`).join('')}</div>` : `<div class="os-file-empty"><span>◇</span><strong>${tr('emptyCertificates')}</strong><p>${lang === 'id' ? 'Folder ini disiapkan untuk sertifikat yang ingin ditampilkan secara publik.' : 'This folder is ready for certificates you choose to share publicly.'}</p></div>`}</div></div>`;
  }

  function renderAssistant() {
    const greeting = lang === 'id' ? 'Halo! Saya asisten portofolio Abdul Kholik. Apa yang ingin kamu ketahui?' : 'Hi! I’m Abdul Kholik’s portfolio assistant. What would you like to know?';
    return heading(tr('appAssistant'), tr('assistantIntro'), null, null) +
      `<div class="os-assistant-app"><div class="os-assistant-messages" id="osAssistantMessages" aria-live="polite"><div class="os-assistant-message assistant">${esc(greeting)}</div></div><div class="os-assistant-prompts">${(lang === 'id' ? ['Apa saja proyeknya?', 'Bahasa pemrograman apa yang digunakan?', 'Bagaimana pengalaman kerjanya?', 'Bagaimana cara menghubungi?'] : ['What projects are included?', 'Which programming languages?', 'What is the career experience?', 'How can I make contact?']).map((prompt) => `<button type="button" data-assistant-prompt="${esc(prompt)}">${esc(prompt)}</button>`).join('')}</div><form class="os-assistant-form" id="osAssistantForm"><input id="osAssistantInput" type="text" placeholder="${tr('assistantPlaceholder')}" autocomplete="off"><button type="submit">${tr('send')}</button></form><small class="os-assistant-disclaimer">${lang === 'id' ? 'Asisten lokal berbasis informasi portofolio. Tidak mengirim pesan ke layanan eksternal.' : 'Local assistant based on portfolio content. No messages are sent to an external service.'}</small></div>`;
  }

  function render() {
    if (!active) return;
    $('osWindowTitle').textContent = appName(active);
    $('osWindowIcon').innerHTML = appIcon(active);
    switch (active) {
      case 'projects': body.innerHTML = renderProjects(); break;
      case 'portfolio': body.innerHTML = renderPortfolio(); break;
      case 'skills': body.innerHTML = renderSkills(); break;
      case 'cv': body.innerHTML = renderCV(); break;
      case 'contact': body.innerHTML = renderContact(); break;
      case 'terminal': body.innerHTML = renderTerminal(); break;
      case 'code': body.innerHTML = renderCodeEditor(); break;
      case 'files': body.innerHTML = renderFiles(); break;
      case 'assistant': body.innerHTML = renderAssistant(); break;
      case 'recruiter': body.innerHTML = renderRecruiter(); break;
      default: body.innerHTML = renderPortfolio();
    }
    if (active === 'code') { const codeNode = $('osCodeSample'); if (codeNode) codeNode.innerHTML = highlightCode(codeSamples[selectedCode]); }
    body.scrollTop = 0;
  }

  function open(key, trigger) {
    if (!apps[key]) return;
    lastTrigger = trigger || lastTrigger;
    if (active !== key) {
      running.clear(); detail = null; filter = 'All'; maximized = false;
    }
    active = key;
    running.add(key);
    minimized = false;
    win.hidden = false;
    win.style.transform = '';
    win.style.position = '';
    win.style.left = '';
    win.style.top = '';
    win.style.right = '';
    win.style.bottom = '';
    win.style.width = '';
    win.style.height = '';
    render(); sync();
    if (key === 'terminal') setTimeout(() => $('osTerminalInput')?.focus(), 30);
  }

  function hide(close = false) {
    if (close && active) { running.delete(active); active = null; detail = null; filter = 'All'; maximized = false; }
    minimized = !close;
    win.hidden = true;
    sync();
    if (lastTrigger?.isConnected) lastTrigger.focus({ preventScroll: true });
  }

  document.querySelectorAll('[data-os-app]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.osApp;
      if (button.classList.contains('os-dock-app') && key === active && !win.hidden) hide(false);
      else open(key, button);
    });
  });
  $('osHome').addEventListener('click', () => hide(false));
  $('osStart').addEventListener('click', () => hide(false));
  $('osMinimize').addEventListener('click', () => hide(false));
  $('osClose').addEventListener('click', () => hide(true));
  $('osMaximize').addEventListener('click', () => { maximized = !maximized; sync(); });

  function expand(value) {
    expanded = value;
    stage.classList.toggle('is-expanded', value);
    document.body.classList.toggle('os-expanded', value);
    $('osExpand').innerHTML = value ? '× <span>' + tr('collapse') + '</span>' : '⛶ <span>' + tr('expand') + '</span>';
  }
  $('osExpand').addEventListener('click', async () => {
    if (!expanded && stage.requestFullscreen) {
      try { await stage.requestFullscreen(); stage.classList.add('is-expanded'); document.body.classList.add('os-expanded'); expanded = true; $('osExpand').innerHTML = '× <span>' + tr('collapse') + '</span>'; return; } catch (error) { /* use the CSS fallback */ }
    }
    if (document.fullscreenElement && document.exitFullscreen) await document.exitFullscreen().catch(() => {});
    else expand(!expanded);
  });
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && expanded) expand(false);
  });

  // Draggable app window. The title bar is the only drag handle; mobile uses normal flow.
  const titlebar = win.querySelector('.os-titlebar');
  let dragState = null;
  titlebar.addEventListener('pointerdown', (event) => {
    if (window.innerWidth <= 620 || maximized || event.target.closest('button')) return;
    const rect = win.getBoundingClientRect();
    const parent = desktop.getBoundingClientRect();
    dragState = { id: event.pointerId, x: event.clientX, y: event.clientY, left: rect.left - parent.left, top: rect.top - parent.top };
    titlebar.setPointerCapture(event.pointerId);
    win.style.position = 'absolute'; win.style.left = dragState.left + 'px'; win.style.top = dragState.top + 'px';
    win.style.right = 'auto'; win.style.bottom = 'auto'; win.style.width = Math.max(240, rect.width) + 'px'; win.style.height = rect.height + 'px';
  });
  titlebar.addEventListener('pointermove', (event) => {
    if (!dragState || dragState.id !== event.pointerId) return;
    const maxLeft = Math.max(0, desktop.clientWidth - win.offsetWidth);
    const maxTop = Math.max(0, desktop.clientHeight - titlebar.offsetHeight);
    win.style.left = Math.max(0, Math.min(maxLeft, dragState.left + event.clientX - dragState.x)) + 'px';
    win.style.top = Math.max(0, Math.min(maxTop, dragState.top + event.clientY - dragState.y)) + 'px';
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((name) => titlebar.addEventListener(name, () => { dragState = null; }));

  // App-specific interactions.
  body.addEventListener('click', async (event) => {
    const button = event.target.closest('button,a');
    if (!button) return;
    if (button.dataset.osApp) { open(button.dataset.osApp, button); }
    else if (button.dataset.osFilter) { filter = button.dataset.osFilter; detail = null; render(); body.querySelector(`[data-os-filter="${filter}"]`)?.focus({ preventScroll: true }); }
    else if (button.dataset.osProject) { detail = button.dataset.osProject; render(); body.querySelector('[data-os-back]')?.focus({ preventScroll: true }); }
    else if (button.hasAttribute('data-os-back')) { detail = null; render(); }
    else if (button.dataset.osCase) { if (expanded) expand(false); window.openProjectModal?.(button.dataset.osCase, button); }
    else if (button.hasAttribute('data-os-jump')) { if (expanded) expand(false); }
    else if (button.dataset.codeLanguage) { selectedCode = button.dataset.codeLanguage; render(); body.querySelector(`[data-code-language="${selectedCode}"]`)?.focus({ preventScroll: true }); }
    else if (button.id === 'osCopyCode') {
      const code = $('osCodeSample')?.textContent || '';
      try { await navigator.clipboard.writeText(code); button.textContent = tr('copied'); }
      catch (error) { button.textContent = lang === 'id' ? 'Pilih & salin' : 'Select & copy'; }
      setTimeout(() => { if (button.isConnected) button.textContent = tr('copyCode'); }, 1400);
    }
    else if (button.dataset.fileFolder) { fileFolder = button.dataset.fileFolder; render(); }
    else if (button.dataset.fileOpen !== undefined) {
      const item = (fileFolders[fileFolder] || [])[Number(button.dataset.fileOpen)];
      if (!item) return;
      if (item.action === 'project') { open('projects', button); detail = item.project; render(); }
      else if (item.action === 'section') { document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' }); }
      else if (item.action === 'link') { window.open(item.href, '_blank', 'noopener'); }
      else if (item.action === 'image') {
        const galleryButton = document.createElement('button'); galleryButton.className = 'gallery-open'; galleryButton.dataset.image = item.href; galleryButton.dataset.tag = 'PORTFOLIO FILE'; galleryButton.dataset.title = item.name; galleryButton.dataset.desc = item.name;
        window.open(item.href, '_blank', 'noopener');
      }
    }
    else if (button.dataset.terminalCommand) { const input = $('osTerminalInput'); input.value = button.dataset.terminalCommand; $('osTerminalForm').requestSubmit(); }
    else if (button.dataset.assistantPrompt) { answerAssistant(button.dataset.assistantPrompt); }
  });

  function terminalOutput(command, output, isError = false) {
    const outputNode = $('osTerminalOutput');
    if (!outputNode) return;
    const line = document.createElement('p'); line.innerHTML = `<b>visitor@ak-portfolio:~$</b> ${esc(command)}`; outputNode.append(line);
    const result = document.createElement('p'); result.className = isError ? 'is-error' : 'is-result'; result.textContent = output; outputNode.append(result);
    outputNode.scrollTop = outputNode.scrollHeight;
  }
  function runTerminal(command) {
    const cmd = command.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') { $('osTerminalOutput').innerHTML = ''; return; }
    const outputs = {
      help: tr('terminalPrompt'),
      whoami: 'Abdul Kholik — IT & Software Development | Process Engineering & Automation | Informatics Engineering student.',
      skills: 'JavaScript · PHP · Python · Java · MySQL / SQL · HTML / CSS · Android · Data Analysis · Automation · Process Engineering.',
      projects: projects.map((project) => project.title).join(' | '),
      career: 'Staff Process Engineer (Jul 2025–Present) · Production QC (Apr 2024–Jul 2025) · Technician (Dec 2023–Apr 2024) · Production QC (Apr 2022–Dec 2023) · Informatics Engineering student.',
      contact: 'Email: abdulkholikk953@gmail.com | LinkedIn: linkedin.com/in/abdulkholik15/',
      cv: 'Opening the original CV PDF in a new tab.'
    };
    if (outputs[cmd]) {
      terminalOutput(command, outputs[cmd]);
      if (cmd === 'cv') window.open('assets/Abdul-Kholik-CV.pdf', '_blank', 'noopener');
      return;
    }
    if (cmd.startsWith('open ')) {
      const target = cmd.slice(5).trim();
      const aliases = { about: 'portfolio', profile: 'portfolio', project: 'projects', skills: 'skills', cv: 'cv', contact: 'contact', terminal: 'terminal', code: 'code', editor: 'code', files: 'files', assistant: 'assistant', recruiter: 'recruiter' };
      if (aliases[target]) { terminalOutput(command, `Opening ${appName(aliases[target])}…`); open(aliases[target]); return; }
    }
    terminalOutput(command, tr('notFound'), true);
  }
  body.addEventListener('submit', (event) => {
    if (event.target.id === 'osTerminalForm') {
      event.preventDefault(); const input = $('osTerminalInput'); const command = input.value; input.value = ''; runTerminal(command); input.focus();
    }
    if (event.target.id === 'osAssistantForm') { event.preventDefault(); const input = $('osAssistantInput'); const question = input.value.trim(); if (question) answerAssistant(question); input.value = ''; }
  });

  function answerAssistant(question) {
    const node = $('osAssistantMessages'); if (!node) return;
    const q = question.toLowerCase();
    let answer;
    if (/project|proyek|app|application|system|sistem/.test(q)) answer = lang === 'id'
      ? 'Proyek pilihan meliputi Production & Leader Dashboard, Portal Karyawan, Digital Work Instruction System, Cleaning Stock Management System, Andon Call untuk Android, dan Clone Scanner untuk desktop. Buka aplikasi Projects untuk melihat screenshot dan detailnya.'
      : 'Selected projects include Production & Leader Dashboard, Portal Karyawan, Digital Work Instruction System, Cleaning Stock Management System, Andon Call for Android, and Clone Scanner for desktop. Open Projects to view screenshots and details.';
    else if (/language|programming|bahasa|coding|stack|tech/.test(q)) answer = lang === 'id'
      ? 'Teknologi yang ditampilkan di portofolio: JavaScript, PHP, Python, Java, MySQL / SQL, HTML, dan CSS. Ada juga fokus pada Android, data analysis, automation, dan business systems.'
      : 'The portfolio highlights JavaScript, PHP, Python, Java, MySQL / SQL, HTML, and CSS, alongside Android development, data analysis, automation, and business systems.';
    else if (/career|experience|pengalaman|kerja|education|pendidikan|kuliah/.test(q)) answer = lang === 'id'
      ? 'Pengalaman mencakup Staff Process Engineer sejak Juli 2025, Production Operator QC (April 2024–Juli 2025), Technician (Desember 2023–April 2024), dan Production Operator QC (April 2022–Desember 2023). Saat ini juga menempuh Informatics Engineering di Universitas Pamulang.'
      : 'Experience includes Staff Process Engineer since July 2025, Production Operator — QC (Apr 2024–Jul 2025), Technician (Dec 2023–Apr 2024), and Production Operator — QC (Apr 2022–Dec 2023). Current studies: Informatics Engineering at Universitas Pamulang.';
    else if (/contact|email|linkedin|kontak|hubungi/.test(q)) answer = 'Email: abdulkholikk953@gmail.com · LinkedIn: linkedin.com/in/abdulkholik15/';
    else if (/cv|resume|curriculum|riwayat/.test(q)) answer = lang === 'id' ? 'CV tersedia dalam format PDF. Buka aplikasi CV atau klik tombol Download CV di halaman portofolio.' : 'The CV is available as a PDF. Open the CV app or use the Download CV button on the portfolio page.';
    else if (/process|engineering|manufactur|produksi|engineering/.test(q)) answer = lang === 'id'
      ? 'Pengalaman Process Engineering mencakup process analysis, line balancing, trial, work instruction, problem-solving, KPI monitoring, dan pengembangan sistem internal.'
      : 'Process Engineering work includes process analysis, line balancing, trials, work instructions, problem-solving, KPI monitoring, and internal system development.';
    else answer = lang === 'id'
      ? 'Saya bisa membantu menemukan informasi tentang proyek, teknologi, pengalaman kerja, pendidikan, CV, dan kontak. Coba tanyakan salah satunya.'
      : 'I can help you find information about projects, technologies, work experience, education, CV, and contact details. Try asking about one of those topics.';
    const user = document.createElement('div'); user.className = 'os-assistant-message user'; user.textContent = question; node.append(user);
    const response = document.createElement('div'); response.className = 'os-assistant-message assistant'; response.textContent = answer; node.append(response); node.scrollTop = node.scrollHeight;
  }

  // Search overlay (Ctrl/Cmd + K) indexes only content already present in this portfolio.
  const searchOverlay = $('akSearchOverlay');
  const searchInput = $('akSearchInput');
  const searchResults = $('akSearchResults');
  function buildSearchItems() {
    searchItems = [
      { title: 'Professional Profile', category: 'Profile', keywords: 'about profile summary Abdul Kholik IT software process engineer', action: () => { open('portfolio'); } },
      ...projects.map((project) => ({ title: project.title, category: project.type, keywords: [project.title, ...project.filters, projectData[project.key].summary].join(' '), action: () => { open('projects'); detail = project.key; render(); } })),
      ...tech.map((item) => ({ title: item.name, category: 'Technology', keywords: `${item.name} ${item.category} ${item.desc}`, action: () => open('skills') })),
      { title: 'Career & Education', category: 'Experience', keywords: 'career experience technician staff process engineer production operator universitas pamulang informatics education', action: () => document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' }) },
      { title: 'CV / Resume', category: 'Document', keywords: 'cv resume curriculum vitae download pdf', action: () => open('cv') },
      { title: 'Contact', category: 'Contact', keywords: 'email linkedin contact phone reach', action: () => open('contact') },
      { title: 'Field Notes', category: 'Gallery', keywords: 'field notes production briefing technical sharing training gallery photos', action: () => document.getElementById('fieldwork')?.scrollIntoView({ behavior: 'smooth' }) }
    ];
  }
  function renderSearch(query = '') {
    const q = query.trim().toLowerCase();
    const matches = searchItems.map((item) => ({ ...item, score: q ? (item.title.toLowerCase().includes(q) ? 3 : 0) + (item.category.toLowerCase().includes(q) ? 2 : 0) + (item.keywords.toLowerCase().includes(q) ? 1 : 0) : 1 })).filter((item) => item.score > 0).sort((a, b) => b.score - a.score).slice(0, 8);
    searchResults.innerHTML = matches.length ? matches.map((item, index) => `<button type="button" class="ak-search-result" role="option" aria-selected="${index === searchIndex}" data-search-index="${index}"><span class="ak-search-result-icon">${item.category === 'Technology' ? '</>' : item.category === 'Contact' ? '@' : item.category === 'Document' ? 'PDF' : item.category === 'Profile' ? 'AK' : '▣'}</span><span><strong>${esc(item.title)}</strong><small>${esc(item.category)}</small></span><kbd>↵</kbd></button>`).join('') : `<p class="ak-search-empty">${lang === 'id' ? 'Tidak ada hasil. Coba kata kunci lain.' : 'No results. Try another keyword.'}</p>`;
    searchResults._matches = matches;
  }
  function openSearch() { buildSearchItems(); searchOverlay.hidden = false; searchInput.value = ''; searchIndex = 0; renderSearch(''); setTimeout(() => searchInput.focus(), 20); }
  function closeSearch() { searchOverlay.hidden = true; $('osSearchButton').focus({ preventScroll: true }); }
  $('osSearchButton').addEventListener('click', openSearch);
  searchOverlay.querySelectorAll('[data-search-close]').forEach((el) => el.addEventListener('click', closeSearch));
  searchInput.addEventListener('input', () => { searchIndex = 0; renderSearch(searchInput.value); });
  searchInput.addEventListener('keydown', (event) => {
    const matches = searchResults._matches || [];
    if (event.key === 'ArrowDown') { event.preventDefault(); searchIndex = Math.min(matches.length - 1, searchIndex + 1); renderSearch(searchInput.value); }
    if (event.key === 'ArrowUp') { event.preventDefault(); searchIndex = Math.max(0, searchIndex - 1); renderSearch(searchInput.value); }
    if (event.key === 'Enter' && matches[searchIndex]) { event.preventDefault(); const item = matches[searchIndex]; closeSearch(); item.action(); }
  });
  searchResults.addEventListener('click', (event) => { const button = event.target.closest('[data-search-index]'); if (!button) return; const item = (searchResults._matches || [])[Number(button.dataset.searchIndex)]; closeSearch(); item?.action(); });
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openSearch(); }
    if (event.key === 'Escape' && !searchOverlay.hidden) closeSearch();
  });

  // Language switcher. Core navigation and desktop UI are translated; detailed case studies retain their original project wording.
  const pageText = [
    ['.main-nav a:nth-child(1)', 'Profile', 'Profil'], ['.main-nav a:nth-child(2)', 'What I Deliver', 'Layanan'], ['.main-nav a:nth-child(3)', 'Projects', 'Proyek'], ['.main-nav a:nth-child(4)', 'Field Notes', 'Catatan Lapangan'], ['.main-nav a:nth-child(5)', 'Career', 'Karier'], ['.main-nav a:nth-child(6)', 'Expertise', 'Keahlian'], ['.main-nav a:nth-child(7)', 'CV', 'CV'], ['.main-nav a:nth-child(8)', 'Contact', 'Kontak'],
    ['.desktop-hero .intro-line', '<span></span> HELLO, I\'M ABDUL KHOLIK', '<span></span> HAI, SAYA ABDUL KHOLIK'], ['.desktop-hero h1', 'Software.<br><em>Systems.</em><br>Solutions.', 'Software.<br><em>Sistem.</em><br>Solusi.'], ['.desktop-hero .hero-role', 'IT &amp; Software Development<span class="role-secondary">Process Engineering &amp; Automation</span>', 'IT &amp; Pengembangan Software<span class="role-secondary">Process Engineering &amp; Otomasi</span>'], ['.desktop-hero .hero-lead', 'I develop practical applications, automate workflows and connect technology with real business needs.', 'Saya mengembangkan aplikasi praktis, mengotomasi alur kerja, dan menghubungkan teknologi dengan kebutuhan bisnis.'], ['.desktop-hero .hero-actions .button-primary', 'View all projects <span aria-hidden="true">↗</span>', 'Lihat semua proyek <span aria-hidden="true">↗</span>'], ['.desktop-hero .hero-actions .button-ghost', 'Download CV <span aria-hidden="true">↓</span>', 'Unduh CV <span aria-hidden="true">↓</span>'],
    ['#profile .section-head h2', 'Technology meets practical engineering.', 'Teknologi bertemu engineering praktis.'], ['#profile .section-intro', 'I combine software development and IT with experience in quality control, technical troubleshooting and process engineering to build practical systems.', 'Saya menggabungkan pengembangan software dan IT dengan pengalaman quality control, troubleshooting teknis, dan process engineering untuk membangun sistem praktis.'], ['#deliver .section-head h2', 'Building useful software and better processes.', 'Membangun software yang bermanfaat dan proses yang lebih baik.'], ['#deliver .section-intro', 'From application interfaces and databases to automation, analytics and operational improvement.', 'Mulai dari antarmuka aplikasi dan database hingga otomasi, analitik, dan peningkatan operasional.'], ['#projects .section-head h2', 'Selected software &amp; digital systems.', 'Pilihan software &amp; sistem digital.'], ['#projects .section-intro', 'Web applications, Android solutions, desktop utilities and data dashboards built around real business workflows.', 'Aplikasi web, solusi Android, utilitas desktop, dan dashboard data untuk mendukung alur kerja bisnis.'], ['#journey .section-head h2', 'A career connecting engineering and technology.', 'Karier yang menghubungkan engineering dan teknologi.'], ['#expertise .section-head h2', 'Technical skills across software, IT and engineering.', 'Keahlian teknis di bidang software, IT, dan engineering.'], ['#contact .contact-copy h2', 'Let’s build better software, systems and processes.', 'Mari membangun software, sistem, dan proses yang lebih baik.'],
    ['#profile .section-kicker', '01 / PROFESSIONAL SUMMARY', '01 / RINGKASAN PROFESIONAL'], ['#deliver .section-kicker', '02 / WHAT I DELIVER', '02 / LAYANAN'], ['#projects .section-kicker', '03 / FEATURED PROJECTS', '03 / PROYEK PILIHAN'], ['#fieldwork .section-kicker', '04 / FIELD NOTES', '04 / CATATAN LAPANGAN'], ['#journey .section-kicker', '05 / CAREER JOURNEY', '05 / PERJALANAN KARIER'], ['#expertise .section-kicker', '06 / TOOLS &amp; EXPERTISE', '06 / TOOLS &amp; KEAHLIAN'], ["#contact .section-kicker", "07 / LET'S CONNECT", "07 / MARI TERHUBUNG"],
    ['#deliver .deliver-card:nth-child(1) h3', 'Software Development', 'Pengembangan Software'], ['#deliver .deliver-card:nth-child(1) p', 'Web applications, mobile solutions, desktop utilities, responsive interfaces and database-backed workflows.', 'Aplikasi web, solusi mobile, utilitas desktop, antarmuka responsif, dan alur kerja berbasis database.'], ['#deliver .deliver-card:nth-child(2) h3', 'IT &amp; Automation', 'IT &amp; Otomasi'], ['#deliver .deliver-card:nth-child(2) p', 'Internal systems, technical troubleshooting, access control, traceability and repetitive-task automation.', 'Sistem internal, troubleshooting teknis, kontrol akses, traceability, dan otomasi pekerjaan berulang.'], ['#deliver .deliver-card:nth-child(3) h3', 'Data &amp; Business Systems', 'Data &amp; Sistem Bisnis'], ['#deliver .deliver-card:nth-child(3) p', 'SQL, reporting dashboards, inventory, employee workflows, operational KPIs and performance monitoring.', 'SQL, dashboard laporan, inventori, alur kerja karyawan, KPI operasional, dan pemantauan kinerja.'], ['#deliver .deliver-card:nth-child(4) h3', 'Process Engineering', 'Process Engineering'], ['#deliver .deliver-card:nth-child(4) p', 'Root-cause analysis, cycle time, line balancing, work instructions, production trials and standardization.', 'Analisis akar masalah, cycle time, line balancing, instruksi kerja, trial produksi, dan standardisasi.'],
    ['#journey .career-summary h3', 'Operator → Technician → Process Engineer', 'Operator → Teknisi → Process Engineer'], ['#journey .career-summary p', 'Hands-on operational experience informs my approach to system design, automation and problem-solving.', 'Pengalaman operasional langsung menjadi dasar pendekatan saya dalam desain sistem, otomasi, dan pemecahan masalah.'], ['#contact .contact-copy p:last-child', 'Open to opportunities in IT, Software Development, Business Systems, Automation, Data Analytics and Process Engineering.', 'Terbuka untuk peluang di bidang IT, Software Development, Business Systems, Automation, Data Analytics, dan Process Engineering.'],
    ['#profile .story-card .card-label', 'PROFILE', 'PROFIL'], ['#profile .story-card h3', 'A practical background. A technology-driven approach.', 'Latar belakang praktis. Pendekatan berbasis teknologi.'], ['#profile .story-card p:not(.card-label)', 'I study Informatics Engineering and develop web systems, mobile applications and automation tools. My experience in production, quality control and technical troubleshooting led to Process Engineering in July 2025, where I also work on internal system development, process analysis and digitalization.', 'Saya menempuh studi Teknik Informatika dan mengembangkan sistem web, aplikasi mobile, serta alat otomasi. Pengalaman di produksi, quality control, dan troubleshooting teknis membawa saya ke bidang Process Engineering pada Juli 2025, sekaligus mengerjakan pengembangan sistem internal, analisis proses, dan digitalisasi.'], ['#profile .profile-facts .card-label', 'AT A GLANCE', 'SEKILAS'], ['#profile .quick-facts div:nth-child(1) span', 'Current Role', 'Posisi Saat Ini'], ['#profile .quick-facts div:nth-child(2) span', 'Technical Focus', 'Fokus Teknis'], ['#profile .quick-facts div:nth-child(3) span', 'Strength', 'Kekuatan'], ['#profile .quick-facts div:nth-child(4) span', 'Approach', 'Pendekatan'],
    ['#projects .featured-content h3', 'Production &amp; Leader Dashboard', 'Dashboard Produksi &amp; Leader'], ['#projects .featured-content > p', 'One operational view for targets, hourly output, WIP, rework, loss time, and line performance.', 'Satu tampilan operasional untuk target, output per jam, WIP, rework, loss time, dan performa line.'], ['#projects .featured-new-head > p', 'Mobile and web applications for communication, workforce management and day-to-day business operations.', 'Aplikasi mobile dan web untuk komunikasi, pengelolaan tenaga kerja, dan operasional harian.'], ['#projects .spotlight-andon .spotlight-body h3', 'Andon Call — Smart Response System', 'Andon Call — Sistem Respons Cepat'], ['#projects .spotlight-andon .spotlight-body > p', 'Android-based assistance requests connecting production lines with support teams for quality and process issues.', 'Aplikasi Android untuk menghubungkan line produksi dengan tim pendukung saat terjadi masalah kualitas dan proses.'], ['#projects .spotlight-portal .spotlight-body h3', 'Portal Karyawan — Workforce Management', 'Portal Karyawan — Manajemen Tenaga Kerja'], ['#projects .spotlight-portal .spotlight-body > p', 'Role-based employee portal connecting attendance, overtime, warning letters, skill matrix, and supervisor approvals.', 'Portal karyawan berbasis role yang menghubungkan absensi, lembur, surat peringatan, skill matrix, dan persetujuan supervisor.'], ['#projects .privacy-caption', 'Screenshots anonymized for public viewing — internal figures and personal data hidden.', 'Screenshot dianonimkan untuk publikasi — angka internal dan data pribadi disembunyikan.'], ['#projects .project-grid .project-card:nth-child(1) h3', 'Digital Work Instruction', 'Instruksi Kerja Digital'], ['#projects .project-grid .project-card:nth-child(1) p', 'Structured work steps, visuals, standards, tools, cycle time, and revision control.', 'Langkah kerja terstruktur, visual, standar, tools, cycle time, dan kontrol revisi.'], ['#projects .project-grid .project-card:nth-child(2) h3', 'Cleaning Stock Management', 'Manajemen Stok Cleaning'], ['#projects .project-grid .project-card:nth-child(2) p', 'Stock, requests, incoming and outgoing goods, alerts, reporting, and access control.', 'Stok, permintaan, barang masuk dan keluar, notifikasi, laporan, dan kontrol akses.'], ['#projects .project-grid .project-card:nth-child(3) h3', 'Clone Scanner', 'Pemindai Cloning'], ['#projects .project-grid .project-card:nth-child(3) p', 'Automatic validation for storage, serial number, firmware, health, capacity, and Windows build.', 'Validasi otomatis storage, serial number, firmware, health, kapasitas, dan Windows build.'],
    ['#fieldworkTitle', 'Not just behind a screen. <span>On the shop floor.</span>', 'Tidak hanya di depan layar. <span>Juga di area produksi.</span>'], ['#fieldwork .fieldwork-heading-side > p', 'Real improvements start with the people doing the work. A few moments from a production-tools briefing—connecting technical standards with everyday manufacturing practice.', 'Perbaikan nyata dimulai dari orang-orang yang menjalankan pekerjaan. Berikut beberapa momen briefing tools produksi yang menghubungkan standar teknis dengan praktik manufaktur sehari-hari.'], ['#fieldwork .fieldwork-outro h3', 'Good engineering should be easy to understand—and easy to apply.', 'Engineering yang baik harus mudah dipahami dan mudah diterapkan.'], ['#fieldwork .fieldwork-outro p:last-child', 'Visual standards, clear communication, and team alignment matter just as much as the systems behind them.', 'Standar visual, komunikasi yang jelas, dan keselarasan tim sama pentingnya dengan sistem yang mendukungnya.'],
    ['#journey .section-intro', 'My professional experience in operations and engineering complements my studies and work in software development.', 'Pengalaman profesional saya di bidang operasional dan engineering melengkapi studi serta pekerjaan saya dalam pengembangan software.'], ['#expertise .section-intro', 'A cross-disciplinary toolkit for application development, data-driven systems, automation and process improvement.', 'Kumpulan keahlian lintas bidang untuk pengembangan aplikasi, sistem berbasis data, otomasi, dan peningkatan proses.'], ['#expertise .skill-panel:nth-child(1) h3', 'Software Development', 'Pengembangan Software'], ['#expertise .skill-panel:nth-child(2) h3', 'IT &amp; Business Systems', 'IT &amp; Sistem Bisnis'], ['#expertise .skill-panel:nth-child(3) h3', 'Data &amp; Automation', 'Data &amp; Otomasi'], ['#expertise .skill-panel:nth-child(4) h3', 'Process Engineering', 'Process Engineering']
  ];
  function applyLanguage() {
    document.documentElement.lang = lang;
    $('osLanguageToggle').textContent = tr('langLabel');
    $('osSearchButton').querySelector('small').textContent = tr('search');
    $('akSearchTitle').textContent = lang === 'id' ? 'Cari di workspace' : 'Search workspace';
    $('akSearchInput').placeholder = lang === 'id' ? 'Cari proyek, keahlian, pengalaman…' : 'Search projects, skills, experience…';
    $('osRecruiterToggle').textContent = document.body.classList.contains('recruiter-mode') ? tr('recruiterExit') : tr('recruiter');
    $('osHome').innerHTML = tr('showDesktop') + ' <span>↗</span>';
    $('osExpand').innerHTML = (expanded ? '× <span>' + tr('collapse') + '</span>' : '⛶ <span>' + tr('expand') + '</span>');
    document.querySelector('.os-welcome>span').textContent = tr('welcomeEyebrow');
    document.querySelector('.os-welcome strong').textContent = tr('welcomeTitle');
    document.querySelector('.os-welcome p').textContent = tr('welcomeText');
    document.querySelector('.os-welcome button').textContent = tr('welcomeButton');
    document.querySelector('.os-stage-foot>span').textContent = lang === 'id' ? 'Klik aplikasi untuk membuka jendela.' : 'Click an app to open a window.';
    const bootTitle = document.querySelector('.ak-boot-card strong'); if (bootTitle) bootTitle.textContent = tr('startup');
    if (bootSkip) bootSkip.textContent = tr('skip');
    document.querySelectorAll('.os-shortcut').forEach((button) => { const label = button.querySelector('span:last-child'); if (label) label.textContent = appName(button.dataset.osApp); });
    pageText.forEach(([selector, english, indonesian]) => { const element = document.querySelector(selector); if (element) element.innerHTML = lang === 'id' ? indonesian : english; });
    if (active) render();
  }
  $('osLanguageToggle').addEventListener('click', () => { lang = lang === 'en' ? 'id' : 'en'; try { localStorage.setItem('ak-os-language', lang); } catch (error) { /* storage may be disabled */ } applyLanguage(); });

  // Recruiter mode: concise, direct route to role, career snapshot, projects and CV.
  $('osRecruiterToggle').addEventListener('click', () => {
    const enabled = !document.body.classList.contains('recruiter-mode');
    document.body.classList.toggle('recruiter-mode', enabled);
    $('osRecruiterToggle').textContent = enabled ? tr('recruiterExit') : tr('recruiter');
    if (enabled) open('recruiter', $('osRecruiterToggle'));
    else if (active === 'recruiter') hide(false);
  });

  // Short intro animation; never traps the visitor and respects reduced-motion settings.
  const boot = $('akBoot');
  const bootSkip = $('akBootSkip');
  const finishBoot = () => { if (!boot || boot.classList.contains('is-done')) return; boot.classList.add('is-done'); setTimeout(() => boot.remove(), 420); };
  bootSkip.addEventListener('click', finishBoot);
  let alreadyBooted = false;
  try { alreadyBooted = sessionStorage.getItem('ak-os-booted') === '1'; } catch (error) { /* storage may be disabled */ }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || alreadyBooted) finishBoot();
  else { try { sessionStorage.setItem('ak-os-booted', '1'); } catch (error) { /* storage may be disabled */ } setTimeout(finishBoot, 1050); }

  function clock() { $('osClock').textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); }
  clock(); setInterval(clock, 30000);
  buildSearchItems();
  applyLanguage();
  open('projects', document.querySelector('.os-shortcut[data-os-app="projects"]'));
})();
