(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Mobile menu */
  var menuBtn = document.getElementById('menu-toggle');
  var nav = document.getElementById('primary-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  /* Year */
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  /* Typing effect */
  var typed = document.getElementById('typed');
  if (typed) {
    var roles = ['Software Developer', 'Full Stack Developer', 'B.Tech IT Student', 'Problem Solver'];
    if (reduce) { typed.textContent = roles[0]; }
    else {
      var r = 0, c = 0, del = false;
      (function tick() {
        var word = roles[r];
        typed.textContent = word.slice(0, c);
        if (!del && c < word.length) c++;
        else if (!del) { del = true; return setTimeout(tick, 1400); }
        else if (c > 0) c--;
        else { del = false; r = (r + 1) % roles.length; }
        setTimeout(tick, del ? 45 : 90);
      })();
    }
  }

  /* Scroll reveal + counters */
  function runCounter(el) {
    var target = parseInt(el.dataset.target, 10);
    var suffix = el.dataset.suffix || '';
    if (reduce) { el.textContent = target + suffix; return; }
    var cur = 0, step = Math.max(1, Math.ceil(target / 40));
    var t = setInterval(function () {
      cur += step;
      if (cur >= target) { cur = target; clearInterval(t); }
      el.textContent = cur + suffix;
    }, 40);
  }
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          e.target.querySelectorAll('.count').forEach(runCounter);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('in');
      el.querySelectorAll('.count').forEach(runCounter);
    });
  }

  /* Project filter */
  var filterBtns = document.querySelectorAll('.filters button');
  var projects = document.querySelectorAll('.project');
  var filterStatus = document.getElementById('filter-status');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      btn.setAttribute('aria-pressed', 'true');
      var f = btn.dataset.filter, count = 0;
      projects.forEach(function (p) {
        var show = f === 'all' || p.dataset.category === f;
        p.hidden = !show;
        if (show) count++;
      });
      if (filterStatus) filterStatus.textContent = 'Showing ' + count + ' project' + (count === 1 ? '' : 's');
    });
  });
})();