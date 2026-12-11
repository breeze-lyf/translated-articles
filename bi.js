(function () {
  var mode = 'zh';
  try {
    var saved = localStorage.getItem('tr-mode');
    if (saved === 'bi' || saved === 'en') mode = saved;
  } catch (e) {}
  document.documentElement.setAttribute('data-mode', mode);
  document.addEventListener('DOMContentLoaded', function () {
    var main = document.querySelector('main');
    if (!main) return;
    var bar = document.createElement('div');
    bar.className = 'mode-bar';
    bar.innerHTML =
      '<button data-m="zh">中文</button>' +
      '<button data-m="bi">中英对照</button>' +
      '<button data-m="en">原文</button>';
    main.insertBefore(bar, main.firstChild);
    function setMode(m) {
      document.documentElement.setAttribute('data-mode', m);
      try { localStorage.setItem('tr-mode', m); } catch (e) {}
      var btns = bar.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++) {
        btns[i].classList.toggle('on', btns[i].getAttribute('data-m') === m);
      }
    }
    var btns = bar.querySelectorAll('button');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () { setMode(this.getAttribute('data-m')); });
    }
    setMode(mode);
  });
})();
