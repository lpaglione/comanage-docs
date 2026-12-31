/* Step bar for lessons and recipes.
 *
 * On any page that has a "Step details" section with numbered steps, this
 * adds a bar listing the steps. The bar pins to the top of the window while
 * the reader is inside the section and highlights the step they're on. The
 * pages need no changes: the step names come from the "Steps at a glance"
 * cards, or from the step headings if there are no cards. Without
 * JavaScript, the page simply has no bar. Styles are in custom.css.
 */
(function () {
  'use strict';

  function text(el) {
    var copy = el.cloneNode(true);
    copy.querySelectorAll('.headerlink').forEach(function (a) { a.remove(); });
    return copy.textContent.trim();
  }

  // "3. Nest a group" -> { number: 3, name: "Nest a group" }
  function parse(label) {
    var m = /^(\d+)\.\s+(.+)$/.exec(label);
    return m ? { number: Number(m[1]), name: m[2] } : null;
  }

  function init() {
    var details = document.getElementById('step-details');
    if (!details) { return; }

    var shortNames = {};
    document.querySelectorAll('#steps-at-a-glance .sd-card-title').forEach(function (el) {
      var card = parse(text(el));
      if (card) { shortNames[card.number] = card.name; }
    });

    var steps = [];
    Array.prototype.forEach.call(details.children, function (section) {
      if (section.tagName !== 'SECTION') { return; }
      var heading = section.querySelector('h3');
      var step = heading && parse(text(heading));
      if (!step) { return; }
      step.section = section;
      step.name = shortNames[step.number] || step.name;
      steps.push(step);
    });
    if (steps.length < 2) { return; }

    var bar = document.createElement('nav');
    bar.className = 'step-bar';
    bar.setAttribute('aria-label', 'Steps on this page');
    var list = document.createElement('ol');
    steps.forEach(function (step) {
      var item = document.createElement('li');
      step.link = document.createElement('a');
      step.link.href = '#' + step.section.id;
      [['step-bar-number', step.number],
       ['step-bar-count', 'Step ' + step.number + ' of ' + steps.length + ':'],
       ['step-bar-name', step.name]].forEach(function (part) {
        var span = document.createElement('span');
        span.className = part[0];
        span.textContent = part[1];
        step.link.append(span, ' ');
      });
      item.appendChild(step.link);
      list.appendChild(item);
    });
    bar.appendChild(list);
    details.querySelector('h2').after(bar);

    var current = null;
    function update() {
      // A step is current once its heading reaches the area just below the bar.
      var line = bar.offsetHeight + 48;
      var now = steps[0];
      steps.forEach(function (step) {
        if (step.section.getBoundingClientRect().top <= line) { now = step; }
      });
      if (now === current) { return; }
      if (current) { current.link.removeAttribute('aria-current'); }
      now.link.setAttribute('aria-current', 'step');
      current = now;
    }

    var waiting = false;
    function schedule() {
      if (waiting) { return; }
      waiting = true;
      window.requestAnimationFrame(function () { waiting = false; update(); });
    }

    function measure() {
      // Lets the styles keep a heading clear of the bar when it's jumped to.
      details.style.setProperty('--step-bar-height', bar.offsetHeight + 'px');
      schedule();
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    update();
    measure();

    // The browser jumped to a #link before the bar existed; line it up again.
    var target = window.location.hash &&
      document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target && details.contains(target) && target !== details) { target.scrollIntoView(); }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
