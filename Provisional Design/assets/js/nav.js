/* ET's own side-menu behaviour: hover opens, click pins, outside click shuts. */
(function () {
  var menu = document.getElementById('sideMenu');
  if (!menu) return;
  var panel = document.getElementById('sideBarNav');

  function open(on) {
    panel.style.display = on ? 'block' : 'none';
    menu.classList.toggle('closeMenu', on);
    menu.setAttribute('aria-expanded', on ? 'true' : 'false');
  }
  menu.addEventListener('mouseenter', function () { open(true); });
  menu.addEventListener('mouseleave', function () {
    if (!menu.classList.contains('pinned')) open(false);
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a[href]')) return;
    menu.classList.toggle('pinned');
    open(menu.classList.contains('pinned'));
  });
  document.addEventListener('click', function (e) {
    if (!menu.contains(e.target)) { menu.classList.remove('pinned'); open(false); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { menu.classList.remove('pinned'); open(false); }
  });
})();
