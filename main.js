/* ======================================================================
   ALTITUDE / BEHAVIOR
   Plain JavaScript, intentionally organized and commented for easy editing.
   Content lives in site.config.js; layout in index.html; design in styles.css.
   No analytics, cookies, client-side framework, or external services are used.
   ====================================================================== */
(() => {
  'use strict';
  const config = window.SITE_CONFIG || {};
  const brand = config.brand || {};
  const hero = config.hero || {};
  const projects = Array.isArray(config.projects) ? config.projects : [];
  const $ = (selector) => document.querySelector(selector);
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Render user-editable content as text, never as raw HTML.
  // This also means business names containing & or < display correctly.
  function text(selector, value) {
    const element = $(selector);
    if (element && typeof value === 'string') element.textContent = value;
  }
  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }
  function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#icon-' + name);
    svg.append(use);
    return svg;
  }
  function heading(selector, lines, mutedLast = true) {
    if (!Array.isArray(lines) || !lines.length) return;
    const target = $(selector);
    target.replaceChildren();
    lines.forEach((line, index) => {
      if (index) target.append(document.createElement('br'));
      target.append(element('span', mutedLast && index > 0 ? 'muted' : '', String(line)));
    });
  }
  // Restrict configurable URLs to ordinary web/local files. This is a guard
  // against accidentally pasting a javascript: URL, not a substitute for a backend.
  function safeUrl(value) {
    if (typeof value !== 'string' || !value.trim()) return '';
    try {
      const url = new URL(value, document.baseURI);
      return ['http:', 'https:', 'file:'].includes(url.protocol) ? value : '';
    } catch { return ''; }
  }
  function imageSource(image, src, alt) {
    if (safeUrl(src)) image.src = src;
    if (typeof alt === 'string') image.alt = alt;
  }

  // ----- Brand and configurable copy ------------------------------------
  const businessName = brand.name || 'ALTITUDE';
  document.querySelectorAll('[data-brand]').forEach(node => { node.textContent = businessName; });
  document.querySelectorAll('[data-descriptor]').forEach(node => { node.textContent = brand.descriptor || 'Aerial stories'; });
  document.querySelectorAll('.brand').forEach(node => {
    node.setAttribute('aria-label', businessName + (node.closest('footer') ? ' back to top' : ' home'));
  });
  document.title = businessName + ' — Aerial Photography & Cinematic Films';
  $('meta[property="og:title"]').content = businessName + ' — Above the ordinary.';
  text('#year', String(new Date().getFullYear()));
  text('#hero-eyebrow', hero.eyebrow);
  text('#hero-description', hero.description);
  if (Array.isArray(hero.headingLines) && hero.headingLines.length) {
    $('#hero-title').replaceChildren(...hero.headingLines.map(line => element('span', '', String(line))));
  }
  imageSource($('#hero-image'), hero.image, '');
  text('#work-eyebrow', config.portfolio?.eyebrow);
  text('#work-description', config.portfolio?.description);
  if (config.portfolio?.title) {
    const words = config.portfolio.title.trim().split(/\s+/);
    const split = Math.max(1, words.length - 2);
    heading('#work-title', [words.slice(0, split).join(' '), words.slice(split).join(' ')]);
  }
  text('#about-eyebrow', config.about?.eyebrow);
  heading('#about-title', config.about?.heading);
  text('#about-description', config.about?.description);
  text('#about-secondary', config.about?.secondary);
  imageSource($('#about-image'), config.about?.image, config.about?.imageAlt);
  text('#contact-eyebrow', config.contact?.eyebrow);
  heading('#contact-title', config.contact?.heading, false);
  text('#contact-description', config.contact?.description);
  text('#contact-location', brand.location);
  if (safeUrl(brand.instagramUrl)) {
    $('#instagram-link').href = brand.instagramUrl;
    $('#instagram-link').hidden = false;
  }

  // ----- Optional hero video --------------------------------------------
  // The still image always stays underneath as a loading/error fallback.
  // Reduced-motion visitors get the still image and no autoplay download.
  if (safeUrl(hero.video)) {
    const backgroundVideo = element('video');
    backgroundVideo.muted = true;
    backgroundVideo.loop = true;
    backgroundVideo.playsInline = true;
    backgroundVideo.preload = 'none';
    backgroundVideo.setAttribute('aria-hidden', 'true');
    backgroundVideo.tabIndex = -1;
    let heroMotionPaused = false;
    const motionToggle = $('#motion-toggle');
    const updateMotion = () => {
      motionToggle.hidden = motionPreference.matches;
      if (motionPreference.matches) { backgroundVideo.pause(); backgroundVideo.hidden = true; return; }
      if (heroMotionPaused) { backgroundVideo.pause(); return; }
      if (!backgroundVideo.getAttribute('src')) backgroundVideo.src = hero.video;
      backgroundVideo.play().then(() => { backgroundVideo.hidden = false; }).catch(() => { backgroundVideo.hidden = true; });
    };
    motionToggle.addEventListener('click', () => {
      heroMotionPaused = !heroMotionPaused;
      motionToggle.textContent = heroMotionPaused ? 'Resume motion' : 'Pause motion';
      updateMotion();
    });
    $('.hero-media').append(backgroundVideo);
    backgroundVideo.addEventListener('error', () => { backgroundVideo.hidden = true; });
    motionPreference.addEventListener('change', updateMotion);
    // Pause offscreen to save battery. Play only when the visitor allows motion.
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) updateMotion();
        else backgroundVideo.pause();
      }, { threshold: 0.1 }).observe($('#home'));
    } else updateMotion();
  }

  // ----- Mobile navigation ----------------------------------------------
  const menuToggle = $('#menu-toggle');
  const mainNav = $('#main-nav');
  function closeMenu() {
    mainNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    mainNav.classList.toggle('is-open', isOpen);
  });
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu(); menuToggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!$('#site-header').contains(event.target)) closeMenu();
  });
  window.matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);

  // ----- Portfolio filters ----------------------------------------------
  const grid = $('#project-grid');
  function renderProjects(filter = 'all') {
    const selected = projects.filter(project => filter === 'all' || project.category === filter);
    grid.replaceChildren();
    selected.forEach(project => {
      const card = element('article', 'project-card');
      const button = element('button', 'project-button');
      button.type = 'button';
      button.setAttribute('aria-label', 'Explore ' + project.title);
      button.setAttribute('aria-haspopup', 'dialog');
      const imageWrap = element('div', 'project-image-wrap');
      const image = element('img');
      image.loading = 'lazy'; image.decoding = 'async'; image.width = 1400; image.height = 1100;
      imageSource(image, project.image || hero.image, project.imageAlt || project.title);
      // A readable title remains even if an owner's replacement file is missing.
      image.addEventListener('error', () => { image.hidden = true; });
      const badge = element('span', 'project-badge', project.categoryLabel || project.category || 'Selected work');
      const open = element('span', 'project-open');
      // An actual play icon appears only when an actual video is configured.
      open.append(icon(safeUrl(project.video) ? 'play' : 'plus'));
      imageWrap.append(image, badge, open);
      const meta = element('div', 'project-meta');
      const labels = element('div');
      labels.append(element('h3', '', project.title), element('p', '', project.location || ''));
      meta.append(labels, element('span', 'project-type', project.category === 'film' ? 'Film & motion' : 'Still imagery'));
      button.append(imageWrap, meta);
      button.addEventListener('click', () => openProject(project, button));
      card.append(button); grid.append(card);
    });
    if (!selected.length) grid.append(element('p', '', 'This collection is coming soon. Explore another category.'));
    text('#filter-status', selected.length + (selected.length === 1 ? ' project shown' : ' projects shown'));
  }
  text('#all-count', String(projects.length).padStart(2, '0'));
  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(item => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      renderProjects(button.dataset.filter);
    });
  });
  renderProjects();

  // ----- Services --------------------------------------------------------
  if (Array.isArray(config.services) && config.services.length) {
    const servicesList = $('#services-list');
    servicesList.replaceChildren();
    config.services.forEach((service, index) => {
      const details = element('details');
      details.open = index === 0;
      const summary = element('summary', '', service.title);
      summary.append(icon('plus'));
      const body = element('div', 'service-body');
      body.append(element('p', '', service.description));
      if (Array.isArray(service.details)) {
        const list = element('ul');
        service.details.forEach(item => list.append(element('li', '', item)));
        body.append(list);
      }
      details.append(summary, body);
      // Allow one open service at a time; clicking again collapses it.
      details.addEventListener('toggle', () => {
        if (details.open) servicesList.querySelectorAll('details').forEach(other => { if (other !== details) other.open = false; });
      });
      servicesList.append(details);
    });
  }

  // ----- Gallery / film viewer ------------------------------------------
  const dialog = $('#media-dialog');
  const media = $('#dialog-media');
  let gallery = [];
  let galleryIndex = 0;
  let galleryIsPreview = false;
  let viewerTrigger = null;
  function showGalleryImage() {
    media.replaceChildren();
    media.classList.toggle('is-preview', galleryIsPreview && !motionPreference.matches);
    $('#media-error').hidden = true;
    const current = gallery[galleryIndex];
    if (!current) return;
    const image = element('img');
    imageSource(image, current.src, current.alt || 'Aerial photograph');
    image.addEventListener('error', () => {
      text('#media-error p', 'This image could not be loaded. Try another photograph or check back soon.');
      $('#media-error').hidden = false;
    });
    media.append(image);
    text('#gallery-position', (galleryIndex + 1) + ' / ' + gallery.length);
    $('#gallery-controls').hidden = gallery.length < 2;
  }
  function stepGallery(direction) {
    if (gallery.length < 2) return;
    galleryIndex = (galleryIndex + direction + gallery.length) % gallery.length;
    showGalleryImage();
  }
  function showVideo(src, poster, captions) {
    gallery = [];
    media.replaceChildren();
    media.classList.remove('is-preview');
    $('#gallery-controls').hidden = true;
    const video = element('video');
    video.controls = true; video.playsInline = true; video.preload = 'metadata';
    video.src = src;
    if (safeUrl(poster)) video.poster = poster;
    if (safeUrl(captions)) {
      const track = element('track');
      track.kind = 'captions'; track.label = 'English'; track.srclang = 'en'; track.src = captions;
      video.append(track);
    }
    // Native controls expose play, pause, volume, captions, and fullscreen.
    video.addEventListener('error', () => {
      text('#media-error p', "This film couldn't be loaded. Please try again or get in touch about the project.");
      $('#media-error').hidden = false;
    });
    media.append(video);
  }
  function prepareDialog(trigger) {
    viewerTrigger = trigger;
    $('#media-error').hidden = true;
    dialog.showModal();
    document.body.classList.add('modal-open');
    $('#dialog-close').focus();
  }
  function openProject(project, trigger) {
    text('#dialog-kicker', project.location || 'The selected collection');
    text('#dialog-title', project.title);
    text('#dialog-description', project.description || '');
    text('#dialog-category', safeUrl(project.video) ? project.categoryLabel : (project.category === 'film' ? 'Project imagery · film preview' : project.categoryLabel));
    galleryIsPreview = false; galleryIndex = 0;
    if (safeUrl(project.video)) showVideo(project.video, project.image, project.captions);
    else {
      const images = Array.isArray(project.images) && project.images.length ? project.images : [project.image || hero.image];
      gallery = images.filter(safeUrl).map(src => ({ src, alt: project.imageAlt || project.title }));
      showGalleryImage();
    }
    prepareDialog(trigger);
  }
  $('#reel-trigger').setAttribute('aria-haspopup', 'dialog');
  if (safeUrl(hero.showreelVideo)) {
    text('#reel-label', 'Watch the showreel');
    text('#reel-subtitle', 'A story in motion');
  }
  $('#reel-trigger').addEventListener('click', () => {
    text('#dialog-kicker', businessName + ' / A different point of view');
    text('#dialog-title', safeUrl(hero.showreelVideo) ? 'Above the ordinary.' : 'A different perspective.');
    text('#dialog-category', safeUrl(hero.showreelVideo) ? 'The showreel' : 'A photographic visual preview');
    text('#dialog-description', safeUrl(hero.showreelVideo) ? 'Places, people, and stories worth seeing differently.' : 'Explore the collection, one perspective at a time.');
    if (safeUrl(hero.showreelVideo)) showVideo(hero.showreelVideo, hero.showreelPoster || hero.image);
    else {
      gallery = [{ src: hero.image || 'assets/images/hero-coast.jpg', alt: hero.imageAlt || 'A dramatic coastline from above' }, ...projects.map(project => ({ src: project.image, alt: project.imageAlt || project.title }))].filter(item => safeUrl(item.src));
      galleryIndex = 0; galleryIsPreview = true; showGalleryImage();
    }
    prepareDialog($('#reel-trigger'));
  });
  $('#gallery-prev').addEventListener('click', () => stepGallery(-1));
  $('#gallery-next').addEventListener('click', () => stepGallery(1));
  $('#dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    // Don't override native video controls or text selection with gallery shortcuts.
    if (!gallery.length) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); stepGallery(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); stepGallery(1); }
  });
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => {
    const video = media.querySelector('video');
    if (video) { video.pause(); video.removeAttribute('src'); video.load(); }
    media.replaceChildren(); gallery = [];
    document.body.classList.remove('modal-open');
    viewerTrigger?.focus({ preventScroll: true });
  });

  // ----- Inquiry form ----------------------------------------------------
  // Three explicit modes:
  // 1. contact.endpoint -> POST JSON to your own implemented backend.
  // 2. brand.email -> prepare an email in the visitor's mail application.
  // 3. neither -> prepare a project brief that the visitor can copy.
  // There is no claim that mail has been sent by a static frontend.
  const emailAddress = typeof brand.email === 'string' ? brand.email.trim() : '';
  const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress);
  const endpoint = safeUrl(config.contact?.endpoint);
  if (hasEmail) {
    const emailLink = $('#contact-email');
    emailLink.textContent = emailAddress;
    emailLink.href = 'mailto:' + encodeURIComponent(emailAddress);
    emailLink.hidden = false;
  }
  if (endpoint) {
    text('#submit-button', 'Send inquiry');
    text('#form-note', 'Your details will be sent to our project inbox.');
  } else if (hasEmail) {
    text('#submit-button', 'Prepare email');
    text('#form-note', 'Opens a draft in your email app. You choose when to send.');
  }
  // Re-add the decorative icon after changing button text above.
  if (endpoint || hasEmail) $('#submit-button').append(icon('plus'));
  let preparedBrief = '';
  function showResult(message, offerCopy = true) {
    $('#form-result').hidden = false;
    text('#form-status', message);
    $('#copy-brief').hidden = !offerCopy;
    $('#brief-output').hidden = true;
  }
  $('#contact-form').addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    if (data.website) return; // Ignore obvious automated submissions.
    // Trim whitespace and enforce meaningful values beyond HTML validation.
    ['name', 'email', 'message'].forEach(key => { data[key] = String(data[key] || '').trim(); });
    if (!data.name || data.message.length < 10) {
      showResult('Please add your name and at least 10 characters about your project.', false);
      return;
    }
    preparedBrief = 'Project inquiry for ' + businessName + '\n\nName: ' + data.name + '\nEmail: ' + data.email + '\nInterested in: ' + data.service + '\nTimeline: ' + data.timeline + '\n\n' + data.message;
    text('#copy-brief', 'Copy project brief');
    if (endpoint) {
      const submit = $('#submit-button');
      submit.disabled = true;
      form.setAttribute('aria-busy', 'true');
      showResult('Sending your inquiry…', false);
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);
      try {
        const response = await fetch(endpoint, {
          method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(data), signal: controller.signal,
        });
        if (!response.ok) throw new Error('Server returned ' + response.status);
        showResult('Your inquiry was submitted. Thank you for sharing your idea.', false);
        form.reset();
      } catch {
        showResult("We couldn't submit your inquiry. Your details are still here; copy your brief and try again later.");
      } finally {
        clearTimeout(timeout); submit.disabled = false; form.removeAttribute('aria-busy');
      }
    } else if (hasEmail) {
      showResult("Your email draft is ready. If your email app doesn't open, copy the brief and send it to " + emailAddress + '.');
      const subject = encodeURIComponent('A new perspective — project inquiry from ' + data.name);
      window.location.href = 'mailto:' + encodeURIComponent(emailAddress) + '?subject=' + subject + '&body=' + encodeURIComponent(preparedBrief);
    } else {
      showResult("Your brief is ready. This preview isn't connected to a business inbox yet. Copy your brief to save it.");
    }
  });
  $('#copy-brief').addEventListener('click', async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(preparedBrief);
      text('#copy-brief', 'Copied to clipboard');
      text('#form-status', 'Your project brief was copied.');
    } catch {
      // Clipboard access can be blocked on HTTP/file://. Expose selectable text.
      const output = $('#brief-output');
      output.value = preparedBrief; output.hidden = false; output.focus(); output.select();
      text('#form-status', 'Select and copy the prepared brief below.');
    }
  });

  // Only enable submission once all form behavior is attached.
  $('#submit-button').disabled = false;

  // Keep the service choices in sync when the owner edits the services array.
  if (Array.isArray(config.services)) {
    const select = $('#service');
    select.replaceChildren(new Option("Let's explore", "Let's explore the possibilities"), ...config.services.map(service => new Option(service.title, service.title)));
  }

  // ----- Scroll reveal (progressive, optional) ----------------------------
  // Enable only after an observer is successfully created. Content stays
  // visible with disabled JavaScript, reduced motion, or unsupported browsers.
  if ('IntersectionObserver' in window && !motionPreference.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px 30px 0px' });
    document.documentElement.classList.add('motion-ready');
    document.querySelectorAll('.reveal').forEach(node => observer.observe(node));
    motionPreference.addEventListener('change', event => {
      if (event.matches) {
        document.documentElement.classList.remove('motion-ready');
        observer.disconnect();
      }
    });
  }
})();
