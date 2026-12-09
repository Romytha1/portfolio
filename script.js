/* Romytha Mohammed: personal site
   1. Header state   2. Active nav link   3. CV link   4. Film dialog */

(function () {
  'use strict';

  /* 1. Header gets a bottom border once the page has scrolled ----------- */
  var header = document.querySelector('.site-header');
  function updateHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* 2. Mark the nav link for the section currently in view -------------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-header nav a'));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);
  ["skills", "education"].forEach(function (id) {
    var section = document.getElementById(id);
    if (section) sections.push(section);
  });

  function setCurrent(id) {
    navLinks.forEach(function (a) {
      if (id && a.getAttribute('href') === '#' + id) {
        a.setAttribute('aria-current', 'location');
      } else {
        a.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { setCurrent(/^(skills|education)$/.test(entry.target.id) ? "experience" : entry.target.id); }
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    sections.forEach(function (s) { observer.observe(s); });

    // Clear the highlight when the visitor is back at the top of the page.
    window.addEventListener('scroll', function () {
      if (window.scrollY < 200) { setCurrent(null); }
    }, { passive: true });
  }

  /* 4. Film dialog: opens on click, never autoplays ---------------------- */
  var dialog = document.getElementById('film');
  var video = dialog.querySelector('video');
  var title = dialog.querySelector('#film-title');
  var errorMsg = dialog.querySelector('.film-error');
  var lastTrigger = null;

  function openFilm(trigger) {
    lastTrigger = trigger;
    title.textContent = trigger.dataset.title;
    errorMsg.hidden = true;
    video.hidden = false;
    video.poster = trigger.dataset.poster;
    video.src = trigger.dataset.film;
    dialog.showModal();
  }

  function resetFilm() {
    video.pause();
    video.removeAttribute('src');
    video.removeAttribute('poster');
    video.load();
  }

  document.querySelectorAll('[data-film]').forEach(function (btn) {
    btn.addEventListener('click', function () { openFilm(btn); });
  });

  dialog.querySelector('.film-close').addEventListener('click', function () { dialog.close(); });

  // Click on the backdrop (outside the dialog box) closes it.
  dialog.addEventListener('click', function (e) {
    var r = dialog.getBoundingClientRect();
    var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) { dialog.close(); }
  });

  dialog.addEventListener('close', function () {
    resetFilm();
    if (lastTrigger) { lastTrigger.focus(); }
  });

  video.addEventListener('error', function () {
    // An emptied source also fires an error: only report it while the dialog is open.
    if (dialog.open && video.getAttribute('src')) {
      video.hidden = true;
      errorMsg.hidden = false;
    }
  });
})();
