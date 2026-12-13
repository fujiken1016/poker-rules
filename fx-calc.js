/* J1687(K83) トースト・シェイク（tools/ui_fx の fx.js/fx.css と同じ部品）。トースト＝0.25秒で上から降りて2.2〜5秒／シェイク＝0.4秒・左右7→2px。prefers-reduced-motion では静止（赤枠のみ） */
(function(){if(document.getElementById('fx-style'))return;var s=document.createElement('style');s.id='fx-style';s.textContent="/* J818(K83) \u30c8\u30fc\u30b9\u30c8\u901a\u77e5\uff0b\u30b7\u30a7\u30a4\u30af\u3002\u30c8\u30fc\u30b9\u30c8\uff1d0.25\u79d2\u3067\u4e0a\u304b\u3089\u964d\u308a\u30662.2\u79d2\uff08\u9577\u6587\u306f5\u79d2\uff0b\u00d7\u3067\u9589\u3058\u308b\uff09\uff0f\u30b7\u30a7\u30a4\u30af\uff1d0.4\u79d2\u30fb\u5de6\u53f3\u306b4\u5f80\u5fa9\u3002prefers-reduced-motion \u3067\u306f\u52d5\u304b\u3055\u305a\u9759\u6b62\u8868\u793a */\n.fx-toast{position:fixed;left:50%;top:max(12px,env(safe-area-inset-top));z-index:2147483000;display:flex;align-items:center;gap:4px;width:max-content;max-width:min(92vw,440px);padding:12px 16px;border-radius:12px;background:#1f2933;color:#fff;font-size:16px;line-height:1.5;box-shadow:0 6px 20px rgba(0,0,0,.25);transform:translate(-50%,calc(-100% - 24px));opacity:0;visibility:hidden;transition:transform .25s ease-out,opacity .25s ease-out,visibility 0s linear .25s}\n.fx-toast.on{transform:translate(-50%,0);opacity:1;visibility:visible;transition:transform .25s ease-out,opacity .25s ease-out,visibility 0s}\n.fx-toast.fx-err{background:#8a1c1c}\n.fx-toast .fx-x{display:none;flex:none;width:48px;height:48px;margin:-12px -16px -12px 0;border:0;background:transparent;color:#fff;font-size:22px;line-height:1;cursor:pointer}\n.fx-toast.long .fx-x{display:block}\n@keyframes fx-shake{0%,100%{transform:translateX(0)}15%{transform:translateX(-7px)}30%{transform:translateX(6px)}45%{transform:translateX(-5px)}60%{transform:translateX(4px)}75%{transform:translateX(-2px)}}\n.fx-shake{animation:fx-shake .4s ease-in-out}\n.fx-bad{outline:2px solid #b3261e;outline-offset:2px}\n@media (prefers-reduced-motion:reduce){.fx-toast,.fx-toast.on{transition:none!important}.fx-shake{animation:none!important}}\n/* J818(K83) \u30b9\u30b1\u30eb\u30c8\u30f3\u30b9\u30af\u30ea\u30fc\u30f3\uff1a\u8aad\u307f\u8fbc\u307f\u306b0.12\u79d2\u4ee5\u4e0a\u304b\u304b\u308b\u6642\u3060\u3051\u3001\u7d50\u679c\u6b04\u306b\u9aa8\u7d44\u307f\u30921.4\u79d2\u5468\u671f\u3067\u6d41\u3059\u3002reduced-motion \u3067\u306f\u52d5\u304b\u3055\u305a\u8584\u3044\u5e2f\u306e\u307e\u307e */\n.fx-skel{display:block;height:1em;margin:.7em 0;border-radius:8px;background:linear-gradient(90deg,rgba(127,127,127,.18) 25%,rgba(127,127,127,.34) 37%,rgba(127,127,127,.18) 63%);background-size:400% 100%;animation:fx-shimmer 1.4s ease infinite}\n@keyframes fx-shimmer{0%{background-position:100% 50%}100%{background-position:0 50%}}\n@media (prefers-reduced-motion:reduce){.fx-skel{animation:none!important}}\n";(document.head||document.documentElement).appendChild(s)})();
/* J818(K83) window.fx.toast(msg,{err,silent,ms}) / window.fx.shake(el)。依存なし */
(function () {
  if (window.fx) return;
  var box = null, msgEl = null, timer = null;
  function mount() {
    if (box) return;
    box = document.createElement('div'); box.className = 'fx-toast'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite');
    msgEl = document.createElement('span');
    var x = document.createElement('button'); x.type = 'button'; x.className = 'fx-x'; x.textContent = '×'; x.setAttribute('aria-label', '閉じる');
    x.addEventListener('click', hide);
    box.appendChild(msgEl); box.appendChild(x); document.body.appendChild(box);
  }
  function hide() { clearTimeout(timer); if (box) box.classList.remove('on'); }
  function toast(msg, o) {
    o = o || {}; mount();
    var long = !!o.long || String(msg).length > 22;
    msgEl.textContent = msg;
    box.className = 'fx-toast' + (o.err ? ' fx-err' : '') + (long ? ' long' : '');
    if (o.silent) box.setAttribute('aria-hidden', 'true'); else box.removeAttribute('aria-hidden');
    void box.offsetWidth; box.classList.add('on');
    clearTimeout(timer); timer = setTimeout(hide, o.ms || (long ? 5000 : 2200));
  }
  function shake(t) {
    if (!t) return;
    t.classList.remove('fx-shake'); void t.offsetWidth; t.classList.add('fx-shake', 'fx-bad'); t.setAttribute('aria-invalid', 'true');
    setTimeout(function () { t.classList.remove('fx-shake'); }, 450);
    setTimeout(function () { t.classList.remove('fx-bad'); t.removeAttribute('aria-invalid'); }, 2500);
  }
  window.fx = { toast: toast, shake: shake };
})();

/* J1687(K83) 計算機の数字欄：欄を離れた時、空・範囲外なら（値は直さず）その欄を揺らしてトーストで理由を出す。計算結果欄の説明文はそのまま */
(function(){
  function lab(n){var l=n.id&&document.querySelector('label[for="'+n.id+'"]');if(!l&&n.closest)l=n.closest('label');
    var t=l?l.textContent.replace(/\s+/g,' ').trim():'';t=t.split(/[（(：:]/)[0].trim();return t||'この欄';}
  function num(x){return Number(x).toLocaleString('ja-JP');}
  function go(){
    Array.prototype.forEach.call(document.querySelectorAll('input[type=number]'),function(n){
      if(n.__fxg)return;n.__fxg=1;
      n.addEventListener('change',function(){
        var v=n.validity,w='';
        if(v.valueMissing||v.badInput)w=lab(n)+'が空か、数字になっていません';
        else if(v.rangeUnderflow||v.rangeOverflow){var a=n.min!=='',b=n.max!=='';
          w=lab(n)+'は'+(a&&b?num(n.min)+'〜'+num(n.max)+'の範囲':a?num(n.min)+'以上':num(n.max)+'以下')+'で入れてください';}
        if(!w)return;
        window.fx.shake(n);window.fx.toast(w,{err:true,long:true});
      });
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
