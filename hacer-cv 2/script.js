(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll('.lang button');
  function set(l) {
    root.lang = l;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === l)); });
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  if (!saved) saved = (navigator.language || '').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en';
  set(saved);
  buttons.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.l); }); });

  // Park-AI demo lot: x = occupied, . = free
  var lots = { 'A': 'xx.xxx.x.x', 'B': 'x.x..x.xx.', 'C': '...x..x...' };
  var el = document.getElementById('lot');
  if (el) {
    Object.keys(lots).forEach(function (k) {
      var d = document.createElement('div'); d.className = 'blk';
      d.innerHTML = '<small>block ' + k + '</small><div class="slots"></div>';
      var s = d.querySelector('.slots');
      lots[k].split('').forEach(function (c) {
        var i = document.createElement('span'); if (c === 'x') i.className = 'x'; s.appendChild(i);
      });
      el.appendChild(d);
    });
  }
})();
