/* Opens links to other sites in a new tab, to match the icon the theme puts
   after them. Links within the guide still open in the same tab. */
(function () {
  function init() {
    var links = document.querySelectorAll('.rst-content a.reference.external[href^="http"]');
    Array.prototype.forEach.call(links, function (link) {
      if (link.hostname === window.location.hostname) { return; }
      link.target = '_blank';
      link.rel = 'noopener';
      if (!link.title) { link.title = 'Opens in a new tab'; }
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
