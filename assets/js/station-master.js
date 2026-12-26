/* ==========================================================================
   Station Master – Docsify enhancement layer
   --------------------------------------------------------------------------
   Presentational only: content always comes from the canonical Markdown
   files. Answer mappings for Practice Mode are read at runtime from the
   unchanged, separate answer-key files.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------- utilities */
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  function el(tag, cls, html) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function store(key, val) {
    try {
      if (arguments.length === 1) {
        var raw = window.sessionStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
      }
      window.sessionStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }
  function storeDel(key) { try { window.sessionStorage.removeItem(key); } catch (e) {} }

  function fetchText(path) {
    var url = new URL(path.replace(/^\/+/, ''), window.location.href);
    return fetch(url.href).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status + ' for ' + path);
      return r.text();
    });
  }

  /* Inline icons (Lucide, 24x24 stroke) */
  var ICONS = {
    menu: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>',
    search: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    sun: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    github: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.66.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',
    book: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    left: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',
    right: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',
    check: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    x: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
    clipboard: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>',
    award: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.5 13.5L17 22l-5-3-5 3 1.5-8.5"/></svg>'
  };

  /* ------------------------------------------------------- 1. Theme (early) */
  var THEME_KEY = 'sm-theme';
  function applyThemeEarly() {
    var saved = null;
    try { saved = window.localStorage.getItem(THEME_KEY); } catch (e) {}
    var theme = saved || 'light';
    document.documentElement.setAttribute('data-sm-theme', theme);
  }
  applyThemeEarly();

  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-sm-theme') === 'dark' ? 'dark' : 'light';
    var next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-sm-theme', next);
    try { window.localStorage.setItem(THEME_KEY, next); } catch (e) {}
    updateThemeIcon();
  }
  function updateThemeIcon() {
    var btn = $('#sm-theme-btn');
    if (!btn) return;
    var dark = document.documentElement.getAttribute('data-sm-theme') === 'dark';
    btn.innerHTML = dark ? ICONS.sun : ICONS.moon;
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }

  /* --------------------------------------------- 2. Math pipeline (KaTeX) */
  var mathStore = [];

  function stashMath(display) {
    return function (m, tex) {
      var clean = tex.replace(/^\s*\n|\s*\n$/g, '');
      var id = mathStore.push({ tex: clean, display: display }) - 1;
      return '%%SMATH' + id + '%%';
    };
  }

  function protectMath(raw) {
    mathStore = [];
    // Split out code spans/blocks so their content is never touched.
    var parts = raw.split(/(```[\s\S]*?```|~~~[\s\S]*?~~~|`[^`\n]+`)/g);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      if (i % 2 === 1) { out.push(parts[i]); continue; }
      var seg = parts[i]
        .replace(/\$\$([\s\S]+?)\$\$/g, stashMath(true))
        .replace(/\\\[([\s\S]+?)\\\]/g, stashMath(true))
        .replace(/\\\(([\s\S]+?)\\\)/g, stashMath(false));
      out.push(seg);
    }
    return out.join('');
  }

  function katexHtml(tex, display) {
    if (window.katex) {
      try {
        return window.katex.renderToString(tex, {
          displayMode: display, throwOnError: false, strict: 'ignore', trust: false
        });
      } catch (e) { /* fall through */ }
    }
    return '<code class="sm-math-fallback">' + esc(tex) + '</code>';
  }

  function renderMathHtml(html) {
    if (!html || html.indexOf('%%SMATH') === -1) return html;
    return html.replace(/%%SMATH(\d+)%%/g, function (m, id) {
      var item = mathStore[+id];
      if (!item) return m;
      return katexHtml(item.tex, item.display);
    });
  }

  /* Render math inside an arbitrary markdown-ish string (explanations). */
  function renderInlineMathText(text) {
    var protectedText = protectMath(esc(text));
    var html = renderMathHtml(protectedText);
    return html
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  /* ------------------------------------------------------ 3. Header shell */
  function buildHeader() {
    if ($('#sm-header')) return;
    var header = el('header', 'sm-header');
    header.setAttribute('role', 'banner');
    header.innerHTML =
      '<a class="sm-skip-link" href="#main">Skip to content</a>' +
      '<a class="sm-header-brand" href="#/" aria-label="Station Master home">' +
        '<span class="sm-brand-glyph">' + ICONS.book + '</span>' +
        '<span class="sm-brand-text"><span class="t">Station Master</span>' +
        '<span class="s">RRB Complete Study Course</span></span>' +
      '</a>' +
      '<div class="sm-header-main">' +
        '<button class="sm-icon-btn sm-menu-btn" id="sm-menu-btn" aria-label="Toggle navigation" aria-expanded="false">' + ICONS.menu + '</button>' +
        '<nav class="sm-breadcrumb" id="sm-breadcrumb" aria-label="Breadcrumb"></nav>' +
      '</div>' +
      '<div class="sm-header-actions">' +
        '<button class="sm-icon-btn" id="sm-search-btn" aria-label="Search the course">' + ICONS.search + '</button>' +
        '<button class="sm-icon-btn" id="sm-theme-btn" aria-label="Switch to dark theme"></button>' +
        '<a class="sm-icon-btn" href="https://github.com/AshfaqAIML/Station-Master" target="_blank" rel="noopener noreferrer" aria-label="GitHub repository">' + ICONS.github + '</a>' +
      '</div>';
    document.body.insertBefore(header, document.body.firstChild);

    updateThemeIcon();

    var menuBtn = $('#sm-menu-btn');
    menuBtn.addEventListener('click', function () {
      var toggle = $('.sidebar-toggle');
      if (toggle) toggle.click();
      setTimeout(syncMenuState, 60);
    });
    $('#sm-search-btn').addEventListener('click', openSearch);
    $('#sm-theme-btn').addEventListener('click', toggleTheme);

    // Backdrop for the mobile drawer
    var backdrop = el('div', 'sm-nav-backdrop');
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.addEventListener('click', function () {
      var toggle = $('.sidebar-toggle');
      if (toggle) toggle.click();
      setTimeout(syncMenuState, 60);
    });
    document.body.appendChild(backdrop);

    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.sidebar-toggle')) {
        setTimeout(syncMenuState, 60);
      }
    });
    window.addEventListener('resize', syncMenuState);
  }

  function syncMenuState() {
    var btn = $('#sm-menu-btn');
    if (!btn) return;
    var mobile = window.matchMedia('(max-width: 768px)').matches;
    var opened = mobile ? document.body.classList.contains('close')
                        : !document.body.classList.contains('close');
    btn.setAttribute('aria-expanded', String(opened));
  }

  function openSearch() {
    var input = $('.sidebar .search input');
    var mobile = window.matchMedia('(max-width: 768px)').matches;
    var drawerOpen = document.body.classList.contains('close');
    if (mobile && !drawerOpen) {
      var toggle = $('.sidebar-toggle');
      if (toggle) toggle.click();
      setTimeout(function () { if (input) { input.focus(); input.select(); } }, 300);
    } else if (input) {
      input.focus();
      input.select();
    }
  }

  /* ------------------------------------------------- 4. Sidebar behaviour */
  function enhanceSidebar() {
    var nav = $('.sidebar-nav');
    if (!nav) return;

    // Search affordance
    var wrap = $('.sidebar .search .input-wrap');
    if (wrap && !$('.search-icon', wrap)) {
      var icon = el('span', 'search-icon', ICONS.search);
      icon.style.display = 'inline-flex';
      wrap.insertBefore(icon, wrap.firstChild);
    }

    // Collapsible groups: bold "li > p" lines that own a nested list.
    // Idempotent: runs again as docsify fills the sidebar asynchronously.
    $$('li > p', nav).forEach(function (p) {
      if (p.classList.contains('sm-group')) return;
      var li = p.parentElement;
      if (li.tagName !== 'LI') return;
      var ul = li.querySelector(':scope > ul');
      if (!ul) return;
      p.classList.add('sm-group');
      p.setAttribute('role', 'button');
      p.setAttribute('tabindex', '0');
      p.setAttribute('aria-expanded', 'true');
      function toggle() {
        var collapsed = li.classList.toggle('sm-collapsed');
        p.setAttribute('aria-expanded', String(!collapsed));
      }
      p.addEventListener('click', toggle);
      p.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
    });
  }

  function expandActiveGroup() {
    var active = $('.sidebar li.active');
    while (active && active.classList) {
      if (active.classList.contains('sm-collapsed')) {
        active.classList.remove('sm-collapsed');
        var p = active.querySelector(':scope > p');
        if (p) p.setAttribute('aria-expanded', 'true');
      }
      active = active.parentElement ? active.parentElement.closest('li') : null;
    }
  }

  function sidebarLabelMap() {
    var map = {};
    $$('.sidebar a[href^="#/"]').forEach(function (a) {
      if (a.closest('.app-sub-sidebar')) return;
      var href = a.getAttribute('href').slice(1).split('?')[0];
      var key = href.replace(/\.md$/, '').replace(/\/README$/, '');
      if (!key || key === '/') return;
      if (!map[key] || !/README$/.test(href)) map[key] = { label: a.textContent.trim(), href: href };
    });
    return map;
  }

  /* ----------------------------------------------------- 5. Breadcrumbs */
  function updateBreadcrumb(vm) {
    var crumb = $('#sm-breadcrumb');
    if (!crumb) return;
    var path = (vm.route.path || '/').split('?')[0].replace(/\.md$/, '');
    var title = '';
    var h1 = $('.markdown-section h1');
    if (h1) title = h1.textContent.trim();
    if (title.length > 64) title = title.slice(0, 61).trim() + '…';

    var map = sidebarLabelMap();
    var best = null;
    Object.keys(map).forEach(function (p) {
      if (p !== path && path.indexOf(p + '/') === 0) {
        if (!best || p.length > best.length) best = p;
      }
    });

    var html = '<a class="sm-home-crumb" href="#/">Home</a>';
    if (best) {
      html += '<span class="sm-crumb-sep" aria-hidden="true">/</span>' +
        '<a href="#' + map[best].href + '">' + esc(map[best].label) + '</a>';
    }
    if (title && path !== '/') {
      html += '<span class="sm-crumb-sep" aria-hidden="true">/</span>' +
        '<span class="sm-crumb-current" aria-current="page">' + esc(title) + '</span>';
    }
    crumb.innerHTML = html;
  }

  function updatePageTitle() {
    var h1 = $('.markdown-section h1');
    var base = 'RRB Station Master – Complete Study Course';
    if (h1 && h1.textContent.trim()) {
      document.title = h1.textContent.trim() + ' · ' + base;
    } else {
      document.title = base;
    }
  }

  /* --------------------------------------- 6. Generic page enhancements */
  function wrapTables() {
    $$('table').forEach(function (table) {
      if (table.parentElement.classList.contains('table-wrap')) return;
      var wrap = el('div', 'table-wrap');
      table.parentElement.insertBefore(wrap, table);
      wrap.appendChild(table);
    });
  }

  function badgeStatusCells() {
    var STATUS = {
      'Drafted': 'draft', 'Planned': 'warning', 'Reviewed': 'accent',
      'Verified': 'success', 'Published': 'success', 'Complete': 'success',
      'Completed': 'success', 'In progress': 'accent', 'Pending': 'warning',
      'In Progress': 'accent'
    };
    $$('.markdown-section td').forEach(function (td) {
      var txt = td.textContent.trim();
      if (STATUS[txt] && td.children.length <= 1 && !td.querySelector('.sm-badge')) {
        td.innerHTML = '<span class="sm-badge ' + STATUS[txt] + '">' + esc(txt) + '</span>';
      }
    });
  }

  function enhanceFigures() {
    $$('.markdown-section img').forEach(function (img) {
      if (img.closest('figure')) return;
      var alt = (img.getAttribute('alt') || '').trim();
      var fig = el('figure', 'sm-figure');
      img.setAttribute('loading', 'lazy');
      img.setAttribute('decoding', 'async');
      img.parentElement.insertBefore(fig, img);
      fig.appendChild(img);
      if (alt && alt.length > 4 && !/^https?:/i.test(alt)) {
        fig.appendChild(el('figcaption', null, esc(alt)));
      }
    });
  }

  /* Lesson meta block: leading "**Label:** value" paragraph */
  function enhanceMeta() {
    var section = $('.markdown-section');
    if (!section || $('.sm-meta', section)) return;
    var kids = Array.prototype.slice.call(section.children);
    for (var i = 1; i < Math.min(kids.length, 4); i++) {
      var node = kids[i];
      if (node.tagName !== 'P') { if (node.tagName === 'H2') break; continue; }
      var lines = splitLines(node);
      var ok = lines.filter(function (l) { return /^\s*<strong>[^<]{2,20}:<\/strong>/.test(l.html); }).length;
      if (ok >= 2) {
        var meta = el('div', 'sm-meta');
        lines.forEach(function (l) {
          var m = l.html.match(/^\s*<strong>([^<]+)<\/strong>\s*(.*)$/);
          if (m) {
            meta.appendChild(el('span', null, '<strong>' + m[1] + '</strong>'));
            meta.appendChild(el('span', null, m[2]));
          } else if (l.html.trim()) {
            meta.appendChild(el('span', null));
            meta.appendChild(el('span', null, l.html));
          }
        });
        section.replaceChild(meta, node);
        break;
      }
      break; // only the first paragraph after h1 is a candidate
    }
  }

  /* Split a paragraph into lines at <br> tags AND literal newlines,
     keeping inner HTML. Docsify keeps soft line breaks as "\n" text. */
  function splitLines(p) {
    var lines = [];
    var current = '';
    Array.prototype.forEach.call(p.childNodes, function (n) {
      if (n.nodeName === 'BR') { lines.push({ html: current }); current = ''; return; }
      if (n.nodeType === 3) {
        var parts = n.data.split('\n');
        parts.forEach(function (part, i) {
          if (i > 0) { lines.push({ html: current }); current = ''; }
          current += esc(part);
        });
        return;
      }
      current += n.outerHTML || '';
    });
    if (current) lines.push({ html: current });
    return lines;
  }

  /* Callouts for known chapter sections */
  var CALLOUTS = [
    { re: /^(\d+\.\s*)?(learning objectives|what you will learn)\b/i, cls: 'sm-objectives' },
    { re: /^(\d+\.\s*)?chapter-end test\b/i, cls: 'sm-test' },
    { re: /common mistakes/i, cls: 'sm-mistakes' },
    { re: /^(\d+\.\s*)?(chapter summary|quick revision)\b/i, cls: 'sm-summary' },
    { re: /^(\d+\.\s*)?(before you begin|prerequisites?)\b/i, cls: 'sm-prereq' },
    { re: /^(\d+\.\s*)?important words\b/i, cls: 'sm-terms' }
  ];

  function tagSections() {
    var section = $('.markdown-section');
    if (!section) return;
    var kids = Array.prototype.slice.call(section.children);
    for (var i = 0; i < kids.length; i++) {
      var h2 = kids[i];
      if (h2.tagName !== 'H2') continue;
      var text = h2.textContent.trim();
      var match = null;
      for (var c = 0; c < CALLOUTS.length; c++) {
        if (CALLOUTS[c].re.test(text)) { match = CALLOUTS[c]; break; }
      }
      if (!match) continue;
      var group = [h2];
      var j = i + 1;
      while (j < kids.length && kids[j].tagName !== 'H2' && kids[j].tagName !== 'HR') {
        group.push(kids[j]); j++;
      }
      var box = el('div', 'sm-callout ' + match.cls);
      h2.parentElement.insertBefore(box, h2);
      group.forEach(function (node) { box.appendChild(node); });
      i = j - 1;
    }
  }

  /* -------------------------------------------------------- 7. Page TOC */
  function buildTOC() {
    $$('.sm-toc').forEach(function (t) { t.remove(); });
    var section = $('.markdown-section');
    if (!section) return;
    var h2s = $$('h2[id]', section).filter(function (h) {
      return !h.closest('.sm-toc-mobile') && h.id;
    });
    if (h2s.length < 3) return;

    var list = '<ul>' + h2s.map(function (h) {
      var label = h.textContent.trim();
      if (label.length > 42) label = label.slice(0, 40).trim() + '…';
      return '<li><a href="#' + h.id + '" data-target="' + h.id + '">' + esc(label) + '</a></li>';
    }).join('') + '</ul>';

    // Right rail (wide screens)
    var rail = el('nav', 'sm-toc', '<div class="sm-toc-title">On this page</div>' + list);
    rail.setAttribute('aria-label', 'On this page');
    document.body.appendChild(rail);
    spyTOC(h2s);

    // Collapsible block (narrow screens)
    var mobile = el('details', 'sm-toc-mobile',
      '<summary>On this page</summary>' + list);
    var anchor = $('.sm-meta') || $('.markdown-section h1');
    if (anchor && anchor.parentElement) {
      anchor.parentElement.insertBefore(mobile, anchor.nextSibling);
    }
  }

  function spyTOC(h2s) {
    var links = $$('.sm-toc a');
    if (!links.length) return;
    var pending = false;
    function update() {
      pending = false;
      var pos = window.scrollY + 140;
      var activeId = h2s.length ? h2s[0].id : null;
      for (var i = 0; i < h2s.length; i++) {
        if (h2s[i].offsetTop <= pos) activeId = h2s[i].id;
      }
      links.forEach(function (a) {
        a.classList.toggle('sm-toc-active', a.getAttribute('data-target') === activeId);
      });
    }
    window.addEventListener('scroll', function () {
      if (!pending) { pending = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ------------------------------------------------- 8. Prev/next pager */
  var pagerCache = {};
  function buildPager(vm) {
    var m = (vm.route.path || '').match(/^\/course\/subjects\/([^/]+)\/lessons\/([^/]+)$/);
    if (!m) return;
    var subject = m[1], current = m[2];
    var readmePath = 'course/subjects/' + subject + '/README.md';
    var getLessonList = pagerCache[readmePath]
      ? Promise.resolve(pagerCache[readmePath])
      : fetchText(readmePath).then(function (txt) {
          var links = [];
          var re = /\[([^\]]+)\]\((?:\.?\/)?lessons\/([0-9A-Za-z\-]+)\.md\)/g;
          var mm;
          while ((mm = re.exec(txt)) !== null) {
            if (!links.some(function (l) { return l.slug === mm[2]; })) {
              links.push({ slug: mm[2], title: mm[1] });
            }
          }
          pagerCache[readmePath] = links;
          return links;
        }).catch(function () { return []; });

    getLessonList.then(function (lessons) {
      if (!lessons.length) return;
      if ((vm.route.path || '') !== '/course/subjects/' + subject + '/lessons/' + current) return;
      var idx = -1;
      lessons.forEach(function (l, i) { if (l.slug === current) idx = i; });
      if (idx === -1) return;
      var prev = idx > 0 ? lessons[idx - 1] : null;
      var next = idx < lessons.length - 1 ? lessons[idx + 1] : null;
      if (!prev && !next) return;

      var section = $('.markdown-section');
      if (!section || $('.sm-pager', section)) return;
      var base = '#/course/subjects/' + subject + '/lessons/';
      var pager = el('div', 'sm-pager');
      pager.innerHTML =
        (prev
          ? '<a class="sm-pager-prev" href="' + base + prev.slug + '"><span class="sm-pager-label">' + ICONS.left + ' Previous lesson</span><span class="sm-pager-title">' + esc(prev.title) + '</span></a>'
          : '<span class="sm-pager-empty"></span>') +
        (next
          ? '<a class="sm-pager-next" href="' + base + next.slug + '"><span class="sm-pager-label">Next lesson ' + ICONS.right + '</span><span class="sm-pager-title">' + esc(next.title) + '</span></a>'
          : '<span class="sm-pager-empty"></span>');
      section.appendChild(pager);
    });
  }

  /* ============================================================ 9. Practice
     Reads question DOM from the rendered canonical set page and answers
     from the canonical separate answer-key file. No mappings are stored
     or altered anywhere. */
  var QID_RE = /^[A-Z][A-Z0-9]{1,7}(-[A-Z0-9]+)+$/;
  var OPT_LINE_RE = /^([A-D])[.)]\s+/;

  function answerKeyPath(vm) {
    var m = (vm.route.path || '').match(/^\/course\/question-bank\/([^/]+)\/questions\/([^/]+)$/);
    if (!m) return null;
    return {
      collection: m[1], setName: m[2],
      keyPath: 'course/question-bank/' + m[1] + '/answer-keys/' + m[2] + '-answer-key.md',
      keyRoute: '/course/question-bank/' + m[1] + '/answer-keys/' + m[2] + '-answer-key'
    };
  }

  function parseAnswerKey(txt) {
    var answers = {}, explanations = {};
    // 1) "### QID – Option B: answer"
    var re1 = /^#{2,4}\s+([A-Z][A-Z0-9-]+)\s*[–—-]+\s*Option\s+([A-D])\s*:?\s*(.*)$/gm, m;
    while ((m = re1.exec(txt)) !== null) {
      answers[m[1]] = m[2];
      var rest = txt.slice(re1.lastIndex).split(/\n(?=#{2,4}\s)/)[0].trim();
      if (rest && !explanations[m[1]]) explanations[m[1]] = rest;
    }
    // 2) "###/## QID" followed by "**Correct option: B — ...**"
    var re2 = /^#{2,4}\s+([A-Z][A-Z0-9-]+)\s*\n+([^#]*?)\*\*Correct option:\s*([A-D])/gm;
    while ((m = re2.exec(txt)) !== null) {
      if (!answers[m[1]]) answers[m[1]] = m[3];
      var block = txt.slice(re2.lastIndex).split(/\n(?=#{1,4}\s)/)[0].trim();
      if (block && !explanations[m[1]]) explanations[m[1]] = block;
    }
    // 3) Quick answer tables: "| QID | **B** | answer |" or "| QID | B | ... |"
    var re3 = /^\|\s*([A-Z][A-Z0-9-]+)\s*\|\s*\*{0,2}([A-D])\*{0,2}\s*\|([^|]*)\|/gm;
    while ((m = re3.exec(txt)) !== null) {
      if (!answers[m[1]]) answers[m[1]] = m[2];
      var note = m[3].trim();
      if (note && !explanations[m[1]]) explanations[m[1]] = note;
    }
    return { answers: answers, explanations: explanations };
  }

  function parseQuestionDom(section) {
    var kids = Array.prototype.slice.call(section.children);
    var questions = [];
    var current = null;
    var level = '';
    for (var i = 0; i < kids.length; i++) {
      var node = kids[i];
      if (node.tagName === 'H2') {
        var t = node.textContent.trim();
        if (/^Level\s*\d/i.test(t)) level = t;
        current = null;
        continue;
      }
      if (node.tagName === 'H3' && QID_RE.test(node.textContent.trim())) {
        current = { id: node.textContent.trim(), level: level, nodes: [] };
        questions.push(current);
        continue;
      }
      if (current) current.nodes.push(node);
    }
    return questions;
  }

  /* Split "stem A. x B. y C. z D. w" using the last ordered A<B<C<D markers,
     so text like "2 A." inside a stem is never mistaken for an option. */
  function orderedOptionSplit(text) {
    var found = {};
    var reM = /(?:^|\s)([A-D])[.)]\s/g;
    var mkm;
    while ((mkm = reM.exec(text)) !== null) {
      found[mkm[1]] = mkm.index + (/^\s/.test(mkm[0]) ? 1 : 0);
    }
    if (found.A === undefined || found.B === undefined ||
        found.C === undefined || found.D === undefined ||
        !(found.A < found.B && found.B < found.C && found.C < found.D)) return null;
    var out = { stem: text.slice(0, found.A).trim(), options: {} };
    out.options.A = esc(text.slice(found.A, found.B).replace(/^A[.)]\s*/, '').trim());
    out.options.B = esc(text.slice(found.B, found.C).replace(/^B[.)]\s*/, '').trim());
    out.options.C = esc(text.slice(found.C, found.D).replace(/^C[.)]\s*/, '').trim());
    out.options.D = esc(text.slice(found.D).replace(/^D[.)]\s*/, '').trim());
    return out;
  }

  function extractQuestionParts(q) {
    var stem = [];       // html lines before options
    var passage = null;  // blockquote html
    var options = {};    // A..D
    var extras = [];     // tables etc.

    function addOptionChain(text) {
      // Splits "A. one B. two C. three" (options merged by soft line breaks)
      var rest = text.trim();
      var guard = 0;
      while (rest && guard++ < 8) {
        var mm = rest.match(OPT_LINE_RE);
        if (!mm) return rest; // leftover stem fragment
        var letter = mm[1];
        var content = rest.slice(mm[0].length);
        var nxt = content.match(/\s[A-D][.)]\s/);
        if (nxt && !options[letter]) {
          var cut = content.indexOf(nxt[0]);
          options[letter] = esc(content.slice(0, cut).trim());
          rest = content.slice(cut + 1);
        } else {
          if (!options[letter]) options[letter] = esc(content.trim());
          rest = '';
        }
      }
      return '';
    }

    q.nodes.forEach(function (node) {
      if (node.tagName === 'BLOCKQUOTE') { passage = node.innerHTML; return; }
      if (node.tagName === 'TABLE' || node.tagName === 'H4') { extras.push(node.outerHTML); return; }
      if (node.tagName === 'UL') {
        var sawOption = false;
        Array.prototype.forEach.call(node.children, function (li) {
          var txt = li.textContent.trim();
          var mm = txt.match(OPT_LINE_RE);
          if (mm) {
            addOptionChain(txt.replace(/^\s*/, ''));
            sawOption = true;
          } else {
            // Markdown lazy continuation can absorb options into the last item.
            var flat = li.textContent.replace(/\s+/g, ' ').trim();
            var split = orderedOptionSplit(flat);
            if (split) {
              if (split.stem) stem.push('<li>' + esc(split.stem) + '</li>');
              ['A', 'B', 'C', 'D'].forEach(function (k) { options[k] = split.options[k]; });
              sawOption = true;
            } else if (!sawOption) {
              stem.push('<li>' + li.innerHTML + '</li>');
            }
          }
        });
        if (sawOption) return;
        stem.push(node.outerHTML);
        return;
      }
      if (node.tagName === 'P') {
        var lines = splitLines(node);
        var lineHasOption = lines.some(function (l) {
          return OPT_LINE_RE.test(l.html.replace(/<[^>]+>/g, '').trim());
        });
        if (!lineHasOption) {
          // Soft-break paragraph: "stem A. x B. y C. z D. w" rendered as one line.
          var text = node.textContent.replace(/\s+/g, ' ').trim();
          var split = orderedOptionSplit(text);
          if (split) {
            if (split.stem) stem.push(esc(split.stem));
            ['A', 'B', 'C', 'D'].forEach(function (k) { options[k] = split.options[k]; });
          } else {
            stem.push(node.innerHTML);
          }
          return;
        }
        lines.forEach(function (l) {
          var plain = l.html.replace(/<[^>]+>/g, '').trim();
          var mm = plain.match(OPT_LINE_RE);
          if (mm) {
            var hasTags = /<[a-z\/]/i.test(l.html);
            if (hasTags) {
              // Formatted option (math, bold): strip only the leading marker.
              if (!options[mm[1]]) {
                options[mm[1]] = l.html
                  .replace(/^\s*(?:<[^>]+>\s*)*/, '')
                  .replace(/^[A-D][.)]\s*/, '');
              }
            } else {
              addOptionChain(plain);
            }
          } else {
            stem.push(l.html);
          }
        });
      }
    });
    var stemHtml = stem.join('<br>').replace(/^(<br>)+|(<br>)+$/g, '');
    if (/<li>/.test(stemHtml)) {
      // Statements rendered as loose list items: group them into one list.
      stemHtml = '<ul>' + stemHtml.replace(/<br>/g, '')
        .replace(/<\/li>\s*<li>/g, '</li><li>')
        .replace(/<\/?p>/g, '') + '</ul>';
    }
    return {
      stemHtml: stemHtml,
      passage: passage,
      options: options,
      extras: extras.join('')
    };
  }

  function buildPractice(vm, keyInfo) {
    var section = $('.markdown-section');
    if (!section || $('.sm-practice-root', section)) return;

    var questions = parseQuestionDom(section);
    if (questions.length < 4) return; // not a question-set page layout

    var root = el('div', 'sm-practice-root');
    root.innerHTML =
      '<div class="sm-practice-bar">' +
        '<div class="sm-practice-info">' +
          '<div class="sm-practice-title">' + ICONS.clipboard + ' Practice mode</div>' +
          '<div class="sm-practice-desc">Attempt the questions here, then check your answers. ' +
          'Answers and explanations are read live from the separate answer key and are never changed.</div>' +
        '</div>' +
        '<button class="sm-switch" id="sm-practice-toggle" role="switch" aria-checked="false">' +
          '<span class="sm-switch-track" aria-hidden="true"></span><span>Practice</span>' +
        '</button>' +
      '</div>' +
      '<div class="sm-practice-toolbar" role="toolbar" aria-label="Practice controls">' +
        '<span class="sm-practice-count" id="sm-practice-count"></span>' +
        '<span style="flex:1"></span>' +
        '<button class="sm-btn sm-btn-ghost" id="sm-practice-reset">' + ICONS.x + ' Reset</button>' +
        '<button class="sm-btn sm-btn-primary" id="sm-practice-check">' + ICONS.check + ' Check answers</button>' +
      '</div>' +
      '<div class="sm-palette" id="sm-palette" aria-label="Question palette"></div>';

    // Insert the practice bar before the first Level heading.
    var firstLevel = $$('h2', section).filter(function (h) { return /^Level\s*\d/i.test(h.textContent.trim()); })[0];
    if (!firstLevel) return;
    section.insertBefore(root, firstLevel);

    var state = { on: false, answers: {}, marked: {}, checked: false };
    var stateKey = 'sm-practice:' + vm.route.path;
    var saved = store(stateKey);
    if (saved && saved.answers) {
      state.answers = saved.answers || {};
      state.marked = saved.marked || {};
      state.checked = !!saved.checked;
    }
    var restoreMode = !!(saved && saved.mode);
    var answers = null, explanations = null;   // canonical key data
    var keyDataPromise = fetchText(keyInfo.keyPath).then(parseAnswerKey).catch(function () { return null; });

    var levels = []; // {name, questions:[q]}
    var levelMap = {};
    questions.forEach(function (q) {
      var name = q.level || 'Questions';
      if (!levelMap[name]) { levelMap[name] = { name: name, questions: [] }; levels.push(levelMap[name]); }
      levelMap[name].questions.push(q);
    });

    /* ---------- rendering ---------- */
    function questionCard(q, index) {
      var parts = extractQuestionParts(q);
      q._parts = parts;
      var opts = ['A', 'B', 'C', 'D'].filter(function (k) { return parts.options[k] !== undefined; });
      q._optionKeys = opts;
      return '' +
        '<div class="sm-q" data-qid="' + esc(q.id) + '" id="q-' + (index + 1) + '">' +
          '<div class="sm-q-head">' +
            '<span class="sm-q-id">' + esc(q.id) + '</span>' +
            (q.level ? '<span class="sm-q-level">' + esc(q.level) + '</span>' : '') +
            '<span class="sm-q-actions">' +
              '<button class="sm-mark-btn" data-mark="' + esc(q.id) + '" aria-pressed="false">' + ICONS.flag + ' Review</button>' +
            '</span>' +
          '</div>' +
          '<div class="sm-q-body">' +
            (parts.passage ? '<blockquote>' + parts.passage + '</blockquote>' : '') +
            (parts.stemHtml ? '<p>' + parts.stemHtml + '</p>' : '') +
            parts.extras +
            '<div class="sm-opts" role="group" aria-label="Options for ' + esc(q.id) + '">' +
              opts.map(function (k) {
                return '<button class="sm-opt" data-qid="' + esc(q.id) + '" data-letter="' + k + '" aria-pressed="false">' +
                  '<span class="sm-opt-key">' + k + '</span><span class="sm-opt-text">' + parts.options[k] + '</span></button>';
              }).join('') +
            '</div>' +
            '<div class="sm-q-result" hidden></div>' +
            '<div class="sm-q-explain" hidden></div>' +
          '</div>' +
        '</div>';
    }

    function renderPalette() {
      var pal = $('#sm-palette', root);
      if (!pal) return;
      pal.innerHTML = questions.map(function (q, i) {
        var cls = 'sm-p-btn';
        var ans = state.answers[q.id];
        if (state.checked) {
          if (!ans) cls += ' sm-skip';
          else if (answers && answers[q.id] === ans) cls += ' sm-correct';
          else cls += ' sm-wrong';
        } else if (ans) cls += ' sm-ans';
        if (state.marked[q.id]) cls += ' sm-mark';
        return '<button class="' + cls.trim() + '" data-goto="q-' + (i + 1) + '" aria-label="Go to question ' + (i + 1) +
          (ans ? ', answered' : ', not answered') + '">' + (i + 1) + '</button>';
      }).join('');
    }

    function renderCards() {
      var section = $('.markdown-section');
      levels.forEach(function (lv) {
        lv.questions.forEach(function (q) {
          var card = section && section.querySelector('.sm-q[data-qid="' + CSS.escape(q.id) + '"]');
          if (!card) return;
          $$('.sm-opt', card).forEach(function (b) {
            b.setAttribute('aria-pressed', state.answers[q.id] === b.dataset.letter ? 'true' : 'false');
          });
          var mb = $('.sm-mark-btn', card);
          if (mb) mb.setAttribute('aria-pressed', state.marked[q.id] ? 'true' : 'false');
          card.classList.toggle('sm-q-marked', !!state.marked[q.id]);
        });
      });
    }

    function updateCount() {
      var c = $('#sm-practice-count', root);
      if (!c) return;
      var answered = questions.filter(function (q) { return state.answers[q.id]; }).length;
      c.innerHTML = '<b>' + answered + '</b> of ' + questions.length + ' answered' +
        (Object.keys(state.marked).length ? ' · ' + Object.keys(state.marked).length + ' marked' : '');
    }

    function applyCheckedState() {
      root.classList.toggle('sm-practice-on', state.on);
      root.classList.toggle('sm-practice-checked', state.checked);
      if (!state.checked) return;
      var section = $('.markdown-section');
      var correct = 0, wrong = 0, skipped = 0;
      questions.forEach(function (q, i) {
        var card = section && section.querySelector('.sm-q[data-qid="' + CSS.escape(q.id) + '"]');
        if (!card) return;
        var picked = state.answers[q.id];
        var right = answers ? answers[q.id] : undefined;
        var outcome = !picked ? 'skip' : (picked === right ? 'ok' : 'no');
        if (outcome === 'ok') correct++;
        else if (outcome === 'no') wrong++;
        else skipped++;
        card.classList.toggle('sm-q-correct', outcome === 'ok');
        card.classList.toggle('sm-q-wrong', outcome === 'no');
        $$('.sm-opt', card).forEach(function (b) {
          b.classList.remove('is-correct', 'is-wrong', 'is-dim');
          if (b.dataset.letter === right) b.classList.add('is-correct');
          else if (b.dataset.letter === picked && outcome === 'no') b.classList.add('is-wrong');
          else b.classList.add('is-dim');
        });
        var res = $('.sm-q-result', card);
        if (res) {
          res.hidden = false;
          res.innerHTML =
            '<span class="sm-tag ' + (outcome === 'ok' ? 'ok' : outcome === 'no' ? 'no' : 'skip') + '">' +
              (outcome === 'ok' ? ICONS.check + ' Correct' : outcome === 'no' ? ICONS.x + ' Incorrect' : 'Not attempted') +
            '</span>' +
            '<span>Your answer: <b>' + (picked || '—') + '</b>' +
            (outcome !== 'ok' ? ' · Correct option: <b>' + (right || '—') + '</b>' : '') + '</span>';
        }
        var ex = $('.sm-q-explain', card);
        if (ex && explanations && explanations[q.id]) {
          ex.hidden = false;
          ex.innerHTML = '<span class="sm-q-explain-label">Explanation</span>' +
            renderInlineMathText(explanations[q.id]);
        }
      });
      // Result panel
      var panel = $('.sm-result-panel', root);
      if (!panel) {
        panel = el('div', 'sm-result-panel');
        panel.innerHTML =
          '<div class="sm-result-head">' +
            '<div class="sm-result-title">' + ICONS.award + ' Your result</div>' +
            '<div class="sm-result-sub">Score ' + correct + ' out of ' + questions.length +
              ' · accuracy ' + (correct + wrong ? Math.round(correct / (correct + wrong) * 100) : 0) + '% of attempted</div>' +
          '</div>' +
          '<div class="sm-result-stats">' +
            '<div class="sm-result-stat"><div class="v ok">' + correct + '</div><div class="k">Correct</div></div>' +
            '<div class="sm-result-stat"><div class="v no">' + wrong + '</div><div class="k">Incorrect</div></div>' +
            '<div class="sm-result-stat"><div class="v">' + skipped + '</div><div class="k">Unattempted</div></div>' +
            '<div class="sm-result-stat"><div class="v">' + questions.length + '</div><div class="k">Questions</div></div>' +
          '</div>' +
          '<div class="sm-result-links">' +
            '<a class="sm-btn sm-btn-secondary" href="#' + keyInfo.keyRoute + '">Open the full answer key</a>' +
            '<button class="sm-btn sm-btn-primary" id="sm-practice-retry">Try again</button>' +
          '</div>';
        root.insertBefore(panel, root.querySelector('.sm-palette'));
        panel.setAttribute('tabindex', '-1');
        var retry = $('#sm-practice-retry', panel);
        if (retry) retry.addEventListener('click', resetPractice);
      }
    }

    function persist() {
      store(stateKey, { mode: state.on, answers: state.answers, marked: state.marked, checked: state.checked });
    }

    function resetPractice() {
      state.answers = {}; state.marked = {}; state.checked = false;
      storeDel(stateKey);
      /* Keep the root state class in sync so option styles unlock on retry. */
      root.classList.toggle('sm-practice-checked', state.checked);
      var panel = $('.sm-result-panel', root);
      if (panel) panel.remove();
      $$('.sm-q', $('.markdown-section')).forEach(function (card) {
        card.classList.remove('sm-q-correct', 'sm-q-wrong', 'sm-q-marked');
        $$('.sm-opt', card).forEach(function (b) {
          b.classList.remove('is-correct', 'is-wrong', 'is-dim');
          b.setAttribute('aria-pressed', 'false');
        });
        var r = $('.sm-q-result', card); if (r) { r.hidden = true; r.innerHTML = ''; }
        var e = $('.sm-q-explain', card); if (e) { e.hidden = true; e.innerHTML = ''; }
        var mb = $('.sm-mark-btn', card); if (mb) mb.setAttribute('aria-pressed', 'false');
      });
      renderPalette(); updateCount();
    }

    /* Insert question cards under their level headings. */
    function mountCards() {
      var section = $('.markdown-section');
      levels.forEach(function (lv) {
        var heading = $$('h2', section).filter(function (h) { return h.textContent.trim() === lv.name; })[0];
        var holder = el('div', 'sm-q-level');
        if (heading && heading.parentElement === section) {
          section.insertBefore(holder, heading.nextSibling);
        } else {
          root.appendChild(holder);
        }
        holder.innerHTML = lv.questions.map(function (q) { return questionCard(q, questions.indexOf(q)); }).join('');
        holder.style.display = 'none';
      });
      bindCardEvents(section);
    }

    /* Direct listeners: the cards live in the page section, not in root. */
    function bindCardEvents(section) {
      $$('.sm-opt', section).forEach(function (opt) {
        opt.addEventListener('click', function () {
          if (state.checked || !state.on) return;
          var qid = opt.dataset.qid;
          if (state.answers[qid] === opt.dataset.letter) delete state.answers[qid];
          else state.answers[qid] = opt.dataset.letter;
          persist(); renderPalette(); renderCards(); updateCount();
        });
      });
      $$('.sm-mark-btn', section).forEach(function (mark) {
        mark.addEventListener('click', function () {
          if (!state.on) return;
          var id = mark.dataset.mark;
          if (state.marked[id]) delete state.marked[id]; else state.marked[id] = true;
          persist(); renderPalette(); renderCards(); updateCount();
        });
      });
    }
    mountCards();

    function setPractice(on) {
      state.on = on;
      root.classList.toggle('sm-practice-on', on);
      var toggleBtn = $('#sm-practice-toggle', root);
      if (toggleBtn) toggleBtn.setAttribute('aria-checked', String(on));
      // Hide the original static questions (cards take their place).
      var section = $('.markdown-section');
      levels.forEach(function (lv) {
        var heading = $$('h2', section).filter(function (h) { return h.textContent.trim() === lv.name; })[0];
        if (!heading) return;
        var node = heading.nextElementSibling;
        while (node) {
          if (node.tagName === 'H2') break;
          if (!node.classList.contains('sm-q-level') && !node.classList.contains('sm-practice-root')) {
            node.style.display = on ? 'none' : '';
          }
          node = node.nextElementSibling;
        }
      });
      $$('.sm-q-level', section).forEach(function (holder) {
        holder.style.display = on ? '' : 'none';
      });
      renderPalette(); renderCards(); updateCount();
      if (on && state.checked) applyCheckedState();
    }

    /* Events */
    function enablePractice() {
      return keyDataPromise.then(function (data) {
        if (!data || !Object.keys(data.answers).length) {
          var desc = $('.sm-practice-desc', root);
          if (desc) desc.textContent = 'Practice mode is unavailable for this set because the answer key could not be read. The questions below remain fully readable.';
          return;
        }
        answers = data.answers; explanations = data.explanations;
        setPractice(true);
        persist();
      });
    }

    $('#sm-practice-toggle', root).addEventListener('click', function () {
      if (state.on) { setPractice(false); persist(); return; }
      enablePractice();
    });

    // Restore an in-progress session after a page refresh.
    if (restoreMode && Object.keys(state.answers).length) {
      enablePractice();
    }

    /* Palette navigation (delegated: the palette innerHTML is re-rendered). */
    var paletteBox = $('#sm-palette', root);
    if (paletteBox) {
      paletteBox.addEventListener('click', function (e) {
        var go = e.target.closest('[data-goto]');
        if (!go) return;
        var target = document.getElementById(go.dataset.goto);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    $('#sm-practice-check', root).addEventListener('click', function () {
      if (!state.on || state.checked) return;
      keyDataPromise.then(function (data) {
        if (!data) return;
        answers = data.answers; explanations = data.explanations;
        var unanswered = questions.filter(function (q) { return !state.answers[q.id]; }).length;
        var doCheck = function () {
          state.checked = true;
          persist(); applyCheckedState(); renderPalette(); updateCount();
          var panel = $('.sm-result-panel', root);
          if (panel) panel.focus();
        };
        if (unanswered > 0) {
          if (window.confirm(unanswered + ' question' + (unanswered > 1 ? 's are' : ' is') + ' unanswered. Check answers anyway?')) doCheck();
        } else doCheck();
      });
    });

    $('#sm-practice-reset', root).addEventListener('click', function () {
      if (window.confirm('Clear your answers and start this set again?')) resetPractice();
    });
  }

  /* ---------------------------------------------------- 10. Page dispatch */
  function enhancePage(vm) {
    enhanceSidebar();
    wrapTables();
    badgeStatusCells();
    enhanceFigures();
    enhanceMeta();
    tagSections();
    buildTOC();
    buildPager(vm);
    expandActiveGroup();
    updateBreadcrumb(vm);
    updatePageTitle();
    syncMenuState();

    var keyInfo = answerKeyPath(vm);
    if (keyInfo) {
      try { buildPractice(vm, keyInfo); } catch (e) { /* static view stays */ }
    }
  }

  /* ----------------------------------------------------------- 11. Plugin */
  function stationMasterPlugin(hook, vm) {
    hook.init(function () {
      applyThemeEarly();
    });
    hook.mounted(function () {
      buildHeader();
      enhanceSidebar();
    });
    hook.beforeEach(function (raw) {
      applyThemeEarly();
      try { return protectMath(raw); } catch (e) { return raw; }
    });
    hook.afterEach(function (html) {
      try { return renderMathHtml(html); } catch (e) { return html; }
    });
    hook.doneEach(function () {
      try { enhancePage(vm); } catch (e) { /* never break reading */ }
    });
  }

  window.$docsify = window.$docsify || {};
  window.$docsify.plugins = (window.$docsify.plugins || []).concat([stationMasterPlugin]);
})();
