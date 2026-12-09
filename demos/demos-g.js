/* demos-g.js — 용어사전 미리보기: 리소그래프 · 레터프레스 (이미지)
   Contract: (window.DEMOS = window.DEMOS || {})[k] = function (el) {...} */
(function () {
  var D = (window.DEMOS = window.DEMOS || {});
  var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function css(id, text) {
    if (document.getElementById(id)) return;
    var s = document.createElement('style'); s.id = id; s.textContent = text; document.head.appendChild(s);
  }
  function wrap(el, cls, html) {
    var w = document.createElement('div');
    w.className = 'dg-w ' + cls + (RM ? ' rm' : '');
    w.innerHTML = html; el.appendChild(w); return w;
  }
  css('dg-css-base',
    '.dg-w{position:absolute;inset:0;overflow:hidden}' +
    '[data-on="0"] .dg-w *,.dg-w.rm *{animation-play-state:paused!important}');

  // 종이 위 잡티: SVG 노이즈 필터 (한 번만 넣어 둔다)
  var NOISE = '<svg width="0" height="0" style="position:absolute"><filter id="dg-grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.75" result="n"/><feComposite in="SourceGraphic" in2="n" operator="in"/></filter>' +
    '<filter id="dg-fiber"><feTurbulence type="fractalNoise" baseFrequency=".02 .6" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .38  0 0 0 0 .3  0 0 0 .18 0"/></filter></svg>';

  /* 리소그래프: 핑크판과 파랑판이 따로 찍혀 겹치고, 판이 천천히 어긋났다 맞춰진다 */
  D['리소그래프'] = function (el) {
    css('dg-css-riso',
      '.dg-riso{background:#f4efe4}' +
      '.dg-riso .pl{position:absolute;inset:0;mix-blend-mode:multiply}' +
      '.dg-riso .pl svg{width:100%;height:100%;display:block}' +
      '.dg-riso .pk{animation:dg-riso-a 4.8s ease-in-out infinite alternate}' +
      '.dg-riso .bl{animation:dg-riso-b 5.6s ease-in-out infinite alternate}' +
      '.dg-riso .tx{position:absolute;left:14px;bottom:12px;font:800 13px/1 "Pretendard Variable",Pretendard,sans-serif;letter-spacing:.16em;color:#ff4f8b;mix-blend-mode:multiply}' +
      '.dg-riso .tx b{position:absolute;left:1.5px;top:1px;color:#2c62d8;font-weight:800}' +
      '@keyframes dg-riso-a{0%{transform:translate(-2px,1px) rotate(-.3deg)}100%{transform:translate(3px,-2px) rotate(.4deg)}}' +
      '@keyframes dg-riso-b{0%{transform:translate(2px,-1px)}100%{transform:translate(-3px,2px) rotate(-.3deg)}}');
    // 판마다 같은 잡티 필터를 걸어 잉크가 고르지 않게 묻은 느낌을 낸다
    var pink = '<svg viewBox="0 0 300 180" preserveAspectRatio="xMidYMid slice"><g fill="#ff4f8b" filter="url(#dg-grain)">' +
      '<circle cx="205" cy="70" r="44"/><rect x="40" y="96" width="120" height="58" rx="4"/>' +
      '<path d="M0 150 Q75 120 150 150 T300 145 V180 H0Z"/></g></svg>';
    var blue = '<svg viewBox="0 0 300 180" preserveAspectRatio="xMidYMid slice"><g fill="#2c62d8" filter="url(#dg-grain)">' +
      '<circle cx="232" cy="88" r="30"/><path d="M60 40 L118 132 H2Z"/>' +
      '<g opacity=".9">' + Array.from({ length: 9 }, function (_, i) { return '<rect x="' + (140 + i * 9) + '" y="20" width="4" height="34"/>'; }).join('') + '</g></g></svg>';
    wrap(el, 'dg-riso', NOISE + '<div class="pl pk">' + pink + '</div><div class="pl bl">' + blue + '</div><div class="tx">RISO<b>RISO</b></div>');
  };

  /* 레터프레스: 두꺼운 종이에 눌린 글자, 빛이 옮겨 가며 오목한 그림자가 바뀐다 */
  D['레터프레스'] = function (el) {
    css('dg-css-lp',
      '.dg-lp{background:#efe9dd;display:grid;place-items:center}' +
      '.dg-lp .fb{position:absolute;inset:0;filter:url(#dg-fiber);opacity:1}' +
      '.dg-lp .fb::before{content:"";position:absolute;inset:0;background:#efe9dd}' +
      '.dg-lp .card{position:relative;text-align:center;color:#b5452f}' +
      '.dg-lp .big{font:800 44px/1 Georgia,"Times New Roman",serif;letter-spacing:.04em;color:#b5452f;' +
      'text-shadow:0 1px 0 rgba(255,255,255,.75),0 -1px 0 rgba(70,20,10,.35);animation:dg-lp-light 5s ease-in-out infinite alternate}' +
      '.dg-lp .sm{margin-top:10px;font:600 10px/1 "Pretendard Variable",Pretendard,sans-serif;letter-spacing:.32em;color:#6f6656;' +
      'text-shadow:0 1px 0 rgba(255,255,255,.8),0 -.5px 0 rgba(0,0,0,.25)}' +
      '.dg-lp .rule{width:120px;height:2px;margin:12px auto 0;background:#6f6656;box-shadow:0 1px 0 rgba(255,255,255,.8),0 -1px 0 rgba(0,0,0,.2)}' +
      '@keyframes dg-lp-light{0%{text-shadow:-1px 1px 0 rgba(255,255,255,.8),1px -1px 0 rgba(70,20,10,.4)}100%{text-shadow:1px 1px 0 rgba(255,255,255,.8),-1px -1px 0 rgba(70,20,10,.4)}}');
    wrap(el, 'dg-lp', NOISE + '<div class="fb"></div><div class="card"><div class="big">Press</div><div class="rule"></div><div class="sm">EST. 1924 · SEOUL</div></div>');
  };
})();
