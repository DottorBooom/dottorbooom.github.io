(function () {
  'use strict';

  var STORAGE_KEY = 'portfolio_lang';
  var DATA_URL = './data/cv.json';
  var SUPPORTED = ['en', 'it'];

  var data = null;
  var lang = getInitialLang();

  function getInitialLang() {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'it' ? 'it' : 'en';
    } catch (e) {
      return 'en';
    }
  }

  function saveLang(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (e) { /* storage unavailable: ignore */ }
  }

  /* ---------- DOM helpers (textContent only, never innerHTML) ---------- */

  function $(id) { return document.getElementById(id); }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function lookup(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] != null ? acc[key] : undefined;
    }, obj);
  }

  function safeHref(url) {
    return /^(https?:|mailto:)/i.test(url) ? url : null;
  }

  function makeLink(label, url, external) {
    var a = el('a', null, label);
    var href = safeHref(url);
    if (href) a.setAttribute('href', href);
    if (external && /^https?:/i.test(url)) {
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer');
      var note = data && data[lang] ? data[lang].ui.labels.newTab : '';
      if (note) a.appendChild(el('span', 'visually-hidden', ' ' + note));
    }
    return a;
  }

  /* ---------- Rendering ---------- */

  function meta(parts) {
    var box = el('div', 'meta');
    parts.forEach(function (p) {
      if (p && p.text) box.appendChild(el('span', p.cls || null, p.text));
    });
    return box;
  }

  // level: heading tag for the card title, so it nests under the section's
  // h2 (h3) or under an h3 subsection (h4).
  function card(level, title, url, orgText, metaParts, description, extraLines) {
    var c = el('article', 'card');
    var h = el(level);
    if (url) h.appendChild(makeLink(title, url, true));
    else h.textContent = title;
    c.appendChild(h);
    if (orgText) c.appendChild(el('div', 'org', orgText));
    c.appendChild(meta(metaParts));
    if (description) c.appendChild(el('p', null, description));
    (extraLines || []).forEach(function (line) {
      c.appendChild(el('p', 'muted', line));
    });
    return c;
  }

  function renderProfile(t) {
    var p = t.profile;
    $('hero-name').textContent = p.name;
    $('hero-role').textContent = p.role;
    $('hero-location').textContent = p.location;
    $('hero-bio').textContent = p.bio;
    $('brand').textContent = p.name;

    var list = $('contact-links');
    clear(list);
    p.links.forEach(function (l) {
      var li = el('li');
      li.appendChild(makeLink(l.label, l.url, true));
      list.appendChild(li);
    });
  }

  function renderExperience(t) {
    var root = $('experience-list');
    clear(root);
    t.experience.forEach(function (x) {
      var org = x.organization;
      var c = card(
        'h3',
        x.title,
        null,
        null,
        [{ text: x.period, cls: 'period' }, { text: x.location }],
        x.description
      );
      var orgNode = el('div', 'org');
      if (x.url) orgNode.appendChild(makeLink(org, x.url, true));
      else orgNode.textContent = org;
      c.insertBefore(orgNode, c.children[1]);
      root.appendChild(c);
    });
  }

  function renderProjects(t) {
    var root = $('projects-list');
    clear(root);
    t.projects.forEach(function (x) {
      root.appendChild(card('h4', x.title, x.url, null, [{ text: x.period, cls: 'period' }], x.description));
    });

    var out = $('outreach-list');
    clear(out);
    t.outreach.forEach(function (x) {
      out.appendChild(card('h4', x.title, null, null,
        [{ text: x.period, cls: 'period' }, { text: x.location }], x.description));
    });
  }

  function renderEducation(t) {
    var root = $('education-list');
    clear(root);
    var labels = t.ui.labels;
    t.education.forEach(function (x) {
      var parts = [{ text: x.period, cls: 'period' }, { text: x.level }];
      if (x.grade) parts.push({ text: labels.grade + ': ' + x.grade });
      root.appendChild(card('h3', x.degree, null, x.institution, parts, null,
        [labels.focus + ': ' + x.focus]));
    });
  }

  function renderSkills(t) {
    var root = $('skills-list');
    clear(root);
    Object.keys(t.ui.skillGroups).forEach(function (key) {
      var items = t.skills[key];
      if (!items || !items.length) return;
      var group = el('div', 'skill-group');
      group.appendChild(el('h3', null, t.ui.skillGroups[key]));
      var ul = el('ul', key === 'certifications' ? 'tags cert' : 'tags');
      items.forEach(function (item) { ul.appendChild(el('li', null, item)); });
      group.appendChild(ul);
      root.appendChild(group);
    });
  }

  function applyStaticText(t) {
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var value = lookup(t.ui, node.getAttribute('data-i18n'));
      if (typeof value === 'string') node.textContent = value;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (node) {
      // format: "attribute:path.to.key"
      var spec = node.getAttribute('data-i18n-attr').split(':');
      var value = lookup(t.ui, spec[1]);
      if (spec[0] && typeof value === 'string') node.setAttribute(spec[0], value);
    });
  }

  function render() {
    var t = data[lang];
    document.documentElement.setAttribute('lang', lang);
    applyStaticText(t);
    renderProfile(t);
    renderExperience(t);
    renderProjects(t);
    renderEducation(t);
    renderSkills(t);
    // Button shows the language you will switch TO.
    $('lang-toggle').textContent = lang === 'en' ? 'IT' : 'EN';
    document.title = t.profile.name + ' — Portfolio';
  }

  function setLang(next) {
    if (SUPPORTED.indexOf(next) === -1 || !data) return;
    lang = next;
    saveLang(lang);
    render();
  }

  /* ---------- Error fallback ---------- */

  var FALLBACK_MESSAGES = {
    en: 'Could not load data/cv.json. If you opened this page directly from disk (file://), start a local HTTP server instead: python3 -m http.server 8000 — then open http://localhost:8000',
    it: 'Impossibile caricare data/cv.json. Se hai aperto la pagina direttamente da disco (file://), avvia un server HTTP locale: python3 -m http.server 8000 — poi apri http://localhost:8000'
  };

  function showLoadError() {
    var banner = $('load-error');
    banner.textContent = FALLBACK_MESSAGES[lang] || FALLBACK_MESSAGES.en;
    banner.hidden = false;
  }

  /* ---------- Init ---------- */

  function init() {
    $('year').textContent = new Date().getFullYear();
    document.documentElement.setAttribute('lang', lang);

    $('lang-toggle').addEventListener('click', function () {
      setLang(lang === 'en' ? 'it' : 'en');
    });

    fetch(DATA_URL)
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (json) {
        data = json;
        render();
      })
      .catch(function (err) {
        console.error('Failed to load ' + DATA_URL + ':', err);
        showLoadError();
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
