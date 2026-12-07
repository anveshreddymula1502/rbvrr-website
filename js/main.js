// Menu, header on scroll, scroll reveal, review mode and the footer year.
document.documentElement.classList.add('js');
if (/[?&]review\b/.test(location.search)) document.documentElement.classList.add('review');

document.addEventListener('DOMContentLoaded', function () {
  var body = document.body;
  var toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.querySelector('.label').textContent = open ? 'Close' : 'Menu';
    });
  }

  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 40);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Fill numbers from js/school-data.js into every element marked data-school="name".
  // The number written in the page stays as a fallback if the data file is missing.
  var data = window.SCHOOL || {};
  var words = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  if (data.founded) data.decades = words[Math.floor((new Date().getFullYear() - data.founded) / 10)];
  document.querySelectorAll('[data-school]').forEach(function (el) {
    var value = data[el.getAttribute('data-school')];
    if (value === undefined || value === '') return;
    var text = typeof value === 'number' ? value.toLocaleString('en-IN') : String(value);
    // Keep a capital first letter where the sentence starts with this word ("Four decades")
    if (/^[A-Z]/.test(el.textContent)) text = text.charAt(0).toUpperCase() + text.slice(1);
    el.textContent = text;
  });
});
