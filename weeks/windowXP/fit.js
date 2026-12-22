/* 사이트에 올리면서 더한 것 (2026-12-22) — 창 비율이 4:3 이 아니어도 여백 없이 꽉 차게
   캔버스를 창 비율만큼 넓히고(높이고) 가운데 내용은 --px · --py 만큼 옮김 · 1280×960 화면에서는 원본과 똑같음 */
(function () {
  var c = document.querySelector('.canvas');
  function fill() {
    var W = window.innerWidth, H = window.innerHeight, s = Math.min(W / 1280, H / 960);   // 원본과 같은 배율
    if (!s) return;
    var w = Math.ceil(W / s), h = Math.ceil(H / s);                                       // 배율을 나눈 만큼 = 창을 꽉 채우는 크기
    c.style.width = w + 'px';
    c.style.height = h + 'px';
    c.style.setProperty('--px', (w - 1280) / 2 + 'px');
    c.style.setProperty('--py', (h - 960) / 2 + 'px');
    c.style.transform = 'scale(' + s + ')';
  }
  window.addEventListener('resize', fill);
  fill();
})();
