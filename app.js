/* Zest App – app-only layout: bottom navigation + tab pages (Home / Updates / PRIME / ZEST / Me).
   Runs only in the installed app (standalone). The website is untouched. */
(function () {
  var inApp = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  if (!inApp || window.__zapp) return; window.__zapp = 1;
  var ML = window.ZestLang && ZestLang.get() === "ml";
  function T(m, e) { return ML ? m : e; }
  var CI = /^\/centreinfo/.test(location.pathname);
  var HOURS = ""; /* e.g. "9:00 AM – 5:00 PM" – shown on the centre card once set */
  var html = document.documentElement; html.classList.add("zapp");
  var ZFZ = { s: 0.9, m: 1, l: 1.12, x: 1.25 }; function zfzGet() { try { return localStorage.getItem("zestFont") || "m"; } catch (e) { return "m"; } }
  html.style.setProperty("--zfz", ZFZ[zfzGet()] || 1);
  var F = 'Inter,"Noto Sans Malayalam",sans-serif';
  var IC = {
    home: '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    star: '<path d="M12 2.5 15 9l7 .8-5.2 4.8 1.4 7-6.2-3.6-6.2 3.6 1.4-7L2 9.8 9 9z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    drop: '<path d="M12 2.7S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12.3-7-12.3z"/>',
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    arr: '<path d="M9 18l6-6-6-6"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>'
  };
  function ic(n) { return '<svg class="zsi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[n] + '</svg>'; }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  var css = document.createElement("style");
  css.textContent =
    'html.zapp body{display:flex!important;flex-direction:column!important}html.zapp body{padding-bottom:calc(84px + env(safe-area-inset-bottom))!important}' +
    'html.zapp .wa{bottom:calc(96px + env(safe-area-inset-bottom))!important}html.zapp .ig{bottom:calc(96px + 3.1rem + env(safe-area-inset-bottom))!important}html.zapp .wa,html.zapp .ig{width:2.55rem!important;height:2.55rem!important}html.zapp .wa svg,html.zapp .ig svg{width:1.3rem!important;height:1.3rem!important}' +
    '.znav{position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;transform:none!important;margin:0!important;z-index:2147483000;height:calc(72px + env(safe-area-inset-bottom));padding-bottom:env(safe-area-inset-bottom);background:#fff;border-top:1px solid #e9eff3;box-shadow:0 -6px 18px rgba(11,61,92,.06);display:grid;grid-template-columns:repeat(5,1fr);align-items:center}' +
    '.znav a{display:flex;flex-direction:column;align-items:center;gap:4px;text-decoration:none;font:700 10px ' + F + ';color:#8796a1;white-space:nowrap;-webkit-tap-highlight-color:transparent}' +
    '.znav a b{display:grid;place-items:center;width:52px;height:30px;border-radius:15px;transition:background .2s}.znav .zsi{width:22px;height:22px}' +
    '.znav a.on{color:#0b3d5c}.znav a.on b{background:#dcefff;color:#1380b8}' +
    '.znav a.c b{width:48px;height:48px;border-radius:16px;margin-top:-22px;background:linear-gradient(135deg,#1e90cf,#0b5d8f);color:#fff;box-shadow:0 8px 16px -4px rgba(11,93,143,.55)}.znav a.c{color:#0b3d5c}.znav a.c.on b{background:linear-gradient(135deg,#f2b33a,#d98a12)}' +
    '.zbellh{position:relative;display:grid;place-items:center;width:40px;height:40px;margin-right:8px;border-radius:12px;background:#eef6fb;color:#0b3d5c;text-decoration:none;flex:none}.zbellh .zsi{width:21px;height:21px}' +
    'html.zapp header.main .logo,html.zapp .zmh-logo{width:6.4rem!important;margin-right:auto!important;flex:none}' +
    'html.zapp .zbellh{display:none!important}' +
    'html.zapp .zlg{height:24px!important;font-size:10px!important;margin:0 4px 0 auto!important}html.zapp .zlg span{padding:0 7px!important}' +
    'html.zapp header.main .burger,html.zapp .zmh-bg{width:34px!important;height:34px!important;border-radius:10px!important;gap:.25rem!important}html.zapp header.main .burger span,html.zapp .zmh-bg span{width:1.15rem!important}' +
    'html.zapp header.main .wrap,html.zapp .zmh-w{gap:.25rem!important}' +
    'html.zapp header.main,html.zapp header.zmh{margin:8px 10px 0!important;top:8px!important;border-radius:28px!important;border:1px solid rgba(255,255,255,.75)!important;box-shadow:0 .4rem 1.4rem rgba(10,60,120,.16)!important}' +
    'html.zapp header.main .wrap,html.zapp .zmh-w{padding-left:.9rem!important;padding-right:.45rem!important}' +
    'html.zapp header.main .burger,html.zapp .zmh-bg{border-radius:50%!important;background:#1380b8!important}html.zapp header.main .burger span,html.zapp .zmh-bg span{background:#fff!important}' +
    'html.zapp header.main .wrap,html.zapp .zmh-w{padding-top:.3rem!important;padding-bottom:.4rem!important}' +
    'html.zapp[data-zt=home] #centre-info{padding-top:1rem!important}' +
    '.zsgw{display:none;padding:0 16px 18px}html.zapp .zsgw{display:block}#zsg-home{order:99}html.zapp:not([data-zt=home]) #zsg-home{display:none}.zsgw .zsg{margin-top:6px}' +
    'html.zapp body>section:not(#centre-info){padding-top:2.2rem!important;padding-bottom:1.4rem!important}' +
    'html.zapp body>section:not(#centre-info) .wrap>.tag{margin:0 0 .3rem!important;font:400 .95rem/1.25 Inter,"Noto Sans Malayalam",sans-serif!important;letter-spacing:.03em!important;gap:.6rem!important}html.zapp body>section:not(#centre-info) .wrap>.tag::before{width:1.25rem!important;height:1.25rem!important}' +
    'html.zapp body>section:not(#centre-info) .wrap>h2{position:relative!important;font:600 clamp(1.05rem,5.7vw,1.6rem)/1.3 Inter,"Noto Sans Malayalam",sans-serif!important;letter-spacing:-.01em!important;margin:0 0 1.3rem!important;white-space:nowrap!important;overflow:hidden;text-overflow:ellipsis}' +
    '#zabout{display:none;padding:22px 16px 6px;font-family:' + F + '}html.zapp[data-zt=home] #zabout{display:block}html.zapp #zabout{order:2}' +
    '#zabout button{position:relative;display:block;width:100%;max-width:34rem;margin:0 auto;border:0;padding:0;border-radius:24px;overflow:hidden;background:#0b3d5c;box-shadow:0 10px 24px -8px rgba(11,61,92,.5);text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent}#zabout button:after{content:"";position:absolute;left:0;right:0;bottom:0;height:62%;background:linear-gradient(180deg,rgba(11,61,92,0),rgba(11,61,92,.55) 40%,rgba(8,40,62,.92));pointer-events:none}#zabout button:active{transform:scale(.98)}' +
    '#zabout img{display:block;width:100%;aspect-ratio:16/11;object-fit:cover}#zabout b,#zabout em{position:absolute;left:0;right:0;z-index:1;margin-left:auto!important;margin-right:auto!important}#zabout b{bottom:34px}#zabout em{bottom:12px;width:max-content}#zabout b{display:block;white-space:nowrap;font:700 clamp(16px,5.2vw,21px)/1.3 Manjari,' + F + ';color:#fff;letter-spacing:.01em;text-shadow:0 2px 12px rgba(0,0,0,.45)}#zabout small{display:block;font:600 12px ' + F + ';color:#cfe6f5}#zabout em{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:999px;background:linear-gradient(135deg,#e6f5fd,#bfe3f6);border:1px solid rgba(255,255,255,.9);color:#0b5d8f;box-shadow:0 4px 12px -4px rgba(0,0,0,.35);font:800 10.5px ' + F + ';font-style:normal;overflow:hidden;animation:zabP 2.6s ease-in-out infinite}#zabout em:before{content:"";position:absolute;top:0;bottom:0;left:-40%;width:35%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.9),transparent);animation:zabS 3s ease-in-out infinite}#zabout .zar{display:inline-block;animation:zabA 1.4s ease-in-out infinite}@keyframes zabA{0%,100%{transform:translateX(0)}50%{transform:translateX(3px)}}@keyframes zabS{0%,60%{left:-40%}100%{left:120%}}@keyframes zabP{0%,100%{box-shadow:0 0 0 0 rgba(191,227,246,.6)}50%{box-shadow:0 0 0 6px rgba(191,227,246,0)}}' +
    'html.zapp #centre-info .zu-photo{display:none!important}html.zapp #centre-info .zu-head{min-height:0!important}' +
    '.zpg.zpc{gap:10px}.zpg.zpc button{display:flex;align-items:center;gap:10px;padding:8px 32px 8px 8px;border-radius:18px;min-height:64px}.zpg.zpc img{flex:none;width:48px;height:48px;aspect-ratio:auto;border-radius:14px;object-fit:cover;object-position:50% 45%}' +
    '.zpg.zpc b{padding:0!important;font-size:12px;line-height:1.3}.zpg.zpc button i.go{right:8px;bottom:auto;top:50%;transform:translateY(-50%);width:18px;height:18px}.zpg.zpc button i.go .zsi{width:11px;height:11px}' +
    '#zprime2 .zpg button{overflow:hidden}#zprime2 .zpg img{transform-origin:50% 60%;animation:zpgK 7s ease-in-out infinite;will-change:transform}' +
    '#zprime2 .zpg button:nth-child(2) img{animation-delay:-1.75s}#zprime2 .zpg button:nth-child(3) img{animation-delay:-3.5s}#zprime2 .zpg button:nth-child(4) img{animation-delay:-5.25s}' +
    '@keyframes zpgK{0%,100%{transform:scale(1) translate(0,0)}25%{transform:scale(1.06) translate(-1.5%,-1%)}50%{transform:scale(1.1) translate(1%,-2%)}75%{transform:scale(1.05) translate(1.5%,0)}}' +
    '@media (prefers-reduced-motion:reduce){#zprime2 .zpg img{animation:none}}' +
    'html.zapp .zsc{background:none!important;box-shadow:none!important;color:#0b3d5c!important;margin:10px 16px 0!important;padding:0!important}html.zapp .zsc-h{display:none!important}html.zapp .zsc .z3cs{padding:4px 0 2px!important}' +
    'html.zapp .z3c{background:#fff!important;border:1.5px solid #dbe9f2!important;color:#0b3d5c!important;box-shadow:0 4px 12px rgba(11,61,92,.08)!important}html.zapp .z3i{background:#eef6fb!important}' +
    'html.zapp .z3c.on{background:linear-gradient(135deg,#1e90cf,#0b5d8f)!important;border-color:transparent!important;color:#fff!important;box-shadow:0 8px 18px rgba(19,128,184,.35)!important}html.zapp .z3c.on .z3i{background:#fff!important}html.zapp .z3c.on .z3a{stroke:#fff!important}' +
    'html.zapp .z3c.hv,html.zapp .z3c:not(.on):hover{background:#f2f8fc!important;border-color:#bfe3f6!important}html.zapp .zsc .z3h{color:#5d707c!important}html.zapp #centre-info .z3h{color:#7a8b96!important;font-weight:500!important;font-size:11px!important;opacity:1!important}' +
    'html.zapp .zjw{padding:.42rem .9rem!important;font-size:.72rem!important;min-height:0!important;width:auto!important;gap:.35rem!important}html.zapp .zjw svg{width:.8rem!important;height:.8rem!important}' +
    'html.zapp #centre-info .zu-panel{background:#f3f8fc!important;background-image:radial-gradient(circle at 90% 0%,#d6ecfa 0,transparent 45%),radial-gradient(circle at 0% 100%,#fff4dc 0,transparent 40%)!important;box-shadow:0 8px 24px rgba(11,61,92,.08)!important;border:1px solid #dfeaf2!important}html.zapp #centre-info .z3c:not(.on){background:#fff!important}html.zapp #centre-info .zu-panel:before,html.zapp #centre-info .zu-panel:after{display:none!important}' +
    'html.zapp #centre-info .zu-h{background:none!important;-webkit-text-fill-color:#0b3d5c!important;color:#0b3d5c!important}html.zapp #centre-info .zu-sub{color:#5d8aa8!important}' +
    'html.zapp #centre-info .z3c{border-color:#dbe9f2!important}html.zapp #centre-info .z3e{color:#5d8aa8!important;border-color:#cfe0ea!important}' +
    '.zsg{margin:18px 0 6px;padding:16px;border-radius:20px;background:linear-gradient(135deg,#fff8e1,#fff1d6);border:1.5px solid #f1dc9c}.zsg-h{display:flex;align-items:center;gap:12px;margin-bottom:12px}.zsg-h i{font-style:normal;font-size:30px;line-height:1}' +
    '.zsg-h b{display:block;font:800 15px/1.3 ' + F + ';color:#7a5a00}.zsg-h small{display:block;margin-top:4px;font:700 12px/1.3 ' + F + ';color:#9a7410}' +
    '.zsg textarea{display:block;width:100%;box-sizing:border-box;padding:10px 12px;border-radius:14px;border:2px solid #1380b8;background:#fff;font:500 14px/1.5 ' + F + ';color:#0b2a3d;resize:vertical;outline:0}.zsg textarea.err{border-color:#e0345c;animation:zsgS .3s}@keyframes zsgS{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}' +
    '.zsg button{display:block;width:100%;margin-top:10px;padding:12px;border:0;border-radius:14px;background:#25d366;color:#fff;font:800 14px ' + F + ';cursor:pointer}.zsg button:active{transform:scale(.98)}' +
    '.zpg button{display:flex!important;flex-direction:column!important;justify-content:flex-start!important;align-items:stretch!important}.zpg img{flex:none}' +
    'html.zapp #centre-info .zu-head{display:flex!important;flex-direction:column!important;gap:0!important}html.zapp #centre-info .zu-sub{order:2;margin:0 0 .4rem!important;font:600 clamp(.95rem,4.9vw,1.4rem)/1.3 Inter,"Noto Sans Malayalam",sans-serif!important;color:#0b2a3d!important;letter-spacing:-.01em;white-space:nowrap;animation:none!important}' +
    'html.zapp #centre-info .zu-h{order:1;margin:0 0 .3rem!important;font:400 .95rem/1.25 Inter,"Noto Sans Malayalam",sans-serif!important;letter-spacing:.03em!important;-webkit-text-fill-color:#111!important;color:#111!important}' +
    'html.zapp .z3st{flex-wrap:wrap!important;row-gap:8px!important}html.zapp .z3cd{flex-shrink:0}' +
    'html.zapp .zcta{display:flex!important;justify-content:center!important;padding:0!important;margin:18px 0 4px!important}html.zapp .zcta a{text-decoration:none!important}html.zapp .zcta a svg{fill:none!important;stroke:currentColor!important;stroke-width:2.4!important;stroke-linecap:round!important;stroke-linejoin:round!important;animation:zuar 1.6s ease-in-out infinite}html.zapp[data-zt=zest] #programs .zcta{display:none!important}' +
    'html.zapp .z3md,html.zapp .z3rm,html.zapp .zu-more a,html.zapp .zu-more button,html.zapp .zjw{display:inline-flex!important;align-items:center!important;gap:4px!important;width:auto!important;min-height:0!important;padding:4px 10px!important;border-radius:999px!important;background:linear-gradient(135deg,#e6f5fd,#bfe3f6)!important;border:1px solid #bfe3f6!important;color:#0b5d8f!important;font:800 9.5px/1.2 Inter,"Noto Sans Malayalam",sans-serif!important;letter-spacing:0!important;text-transform:none!important;box-shadow:0 4px 12px -4px rgba(11,61,92,.3)!important}' +
    'html.zapp .z3md svg,html.zapp .zu-more a svg,html.zapp .zu-more button svg,html.zapp .zjw svg{width:10px!important;height:10px!important;stroke:currentColor!important}html.zapp .zu-more a:after,html.zapp .zu-more a:before,html.zapp .zjw:before,html.zapp .zjw:after{display:none!important}' +
    '.zpg button i.go{width:16px!important;height:16px!important}.zpg button i.go .zsi{width:9px!important;height:9px!important}' +
    'html.zapp .zth h2,html.zapp .mh h2,html.zapp .zhx h2,html.zapp .who2 h2,html.zapp .zsc2 h2,html.zapp .w2-hd h2{font-family:Manjari,Inter,"Noto Sans Malayalam",sans-serif!important;font-weight:700!important;font-size:25px!important;letter-spacing:.01em!important;line-height:1.3!important}' +
    'html.zapp .wa,html.zapp .ig{display:none!important}html.zapp[data-zt=zest] #zproj{order:6}' +
    'html.zapp #centre-info .z3k{filter:drop-shadow(0 3px 6px rgba(11,61,92,.12))!important;box-shadow:none!important}html.zapp #centre-info .z3s{padding-bottom:24px!important}html.zapp #centre-info .z3d{display:none!important}' +
    '#zproj{display:none}html.zapp[data-zt=zest] #zproj{display:block}html.zapp #zproj{order:6;background:#eef3f7}html.zapp[data-zt=zest] #programs{display:none!important}' +
    '.zpj{display:grid;gap:20px}.zpk{background:#fff;border-radius:26px;box-shadow:0 10px 26px -12px rgba(11,61,92,.35);overflow:hidden}.zpk-im{padding:12px 12px 0}.zpk-im img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:18px;background:#e6f0f6}' +
    '.zpk-b{padding:14px 18px 2px}.zpk-c{font:700 12.5px ' + F + '}.zpk h3{margin:6px 0 6px!important;font:800 18px/1.3 ' + F + '!important;color:#0b2a3d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.zpk p{margin:0;font:400 13px/1.7 ' + F + ';color:#4a5d69;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden;min-height:calc(13px*1.7*5)}.zpk.op p{-webkit-line-clamp:unset;display:block}' +
    '.zpk ul{display:none;margin:12px 0 2px;padding:4px 14px;list-style:none;border-radius:16px;background:#f4f9fc;border:1px solid #e3edf3}.zpk.op ul{display:block}.zpk li{display:flex;gap:8px;padding:7px 0;font:500 12.5px/1.5 ' + F + ';color:#0b2a3d}.zpk li+li{border-top:1px solid #e9f0f4}.zpk li i{font-style:normal;font-weight:900}' +
    '.zpk-cut{position:relative;height:24px;margin:6px 0 2px}.zpk-cut:before{content:"";position:absolute;left:20px;right:20px;top:11px;border-top:2px dashed #d5e1e9}.zpk{position:relative}.zpk-cut:after{content:"";position:absolute;left:0;right:0;top:0;height:24px;background:radial-gradient(circle at 0 50%,#eef3f7 11px,transparent 12px),radial-gradient(circle at 100% 50%,#eef3f7 11px,transparent 12px)}' +
    '.zpk-f{display:flex;align-items:center;gap:8px;padding:2px 16px 16px}.zpk-more{display:inline-flex!important;align-items:center;gap:3px;padding:4px 10px!important;border-radius:999px;background:linear-gradient(135deg,#e6f5fd,#bfe3f6)!important;border:1px solid #bfe3f6!important;color:#0b5d8f!important;font:800 10.5px/1.2 ' + F + '!important;box-shadow:0 4px 12px -4px rgba(11,61,92,.3);cursor:pointer}.zpk-more b{display:grid;place-items:center;width:12px;height:12px;transition:transform .2s}.zpk-more b svg{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round;animation:zpkB 1.4s ease-in-out infinite}.zpk.op .zpk-more b svg{animation:none}@keyframes zpkB{0%,100%{transform:translateY(-1px)}50%{transform:translateY(2px)}}.zpk.op .zpk-more b{transform:rotate(180deg)}' +
    '.zpk-sh,.zpk-wa{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;padding:0;cursor:pointer}.zpk-sh{margin-left:auto;background:#fff;border:1.5px solid #cfe0ea}.zpk-wa{background:#25d366;border:0}.zpk-sh svg{width:15px;height:15px}.zpk-wa svg{width:17px;height:17px}' +
    '.zpk-im{position:relative}.zpk-im:after{content:"";position:absolute;left:12px;right:12px;top:12px;bottom:0;border-radius:18px;background:linear-gradient(180deg,transparent 45%,rgba(8,30,45,.85));pointer-events:none}' +
    '.zpk-im h3{position:absolute;z-index:1;left:28px;right:28px;bottom:18px;margin:0!important;color:#fff!important;font:600 16px/1.4 ' + F + '!important;text-shadow:0 2px 8px rgba(0,0,0,.4);white-space:normal!important}.zpk-im h3:after{content:"";display:block;width:44px;height:4px;margin-top:9px;border-radius:3px;background:linear-gradient(90deg,#ffc44d,#3fa7d6)}.zpk-b{padding-top:14px!important}' +
    'html.zapp #programs .zb-t h3{right:24px!important}html.zapp #programs .zb-t.b h3{right:40px!important}html.zapp #programs .zb-t .zgo{position:absolute;bottom:9px;right:8px;width:14px;height:14px;border-radius:50%;background:#1380b8;display:grid;place-items:center;box-shadow:0 2px 6px rgba(0,0,0,.25);z-index:2}html.zapp #programs .zb-t.b .zgo{width:17px;height:17px;bottom:15px;right:12px}html.zapp #programs .zb-t .zgo:after{content:;position:absolute;inset:0;border-radius:50%;border:2px solid #3fa7d6;animation:zgP 1.8s ease-out infinite}html.zapp #programs .zb-t .zgo svg{animation:zgA 1.8s ease-in-out infinite}@keyframes zgA{0%,100%{transform:translate(-1px,1px)}50%{transform:translate(1.5px,-1.5px)}}@keyframes zgP{0%{transform:scale(1);opacity:.8}70%,100%{transform:scale(1.9);opacity:0}}html.zapp #programs .zb-t .zgo svg{width:8px;height:8px}html.zapp #programs .zb-t.b .zgo svg{width:10px;height:10px}html.zapp #programs .zb-t{cursor:pointer}html.zapp #programs .zb-t:active{transform:scale(.97);transition:transform .15s}' +
    'html.zapp #programs .zb-t h3{font-size:.72rem!important}html.zapp #programs .zb-t.b h3{font-size:.95rem!important}' +
    '.znav .zdv{display:block!important;opacity:1!important;visibility:visible!important;transform:none!important;width:27px;height:27px;background:url(/icons/dove-gray.png) center/contain no-repeat}.znav a.on .zdv{background-image:url(/icons/dove-blue.png)}.zpl:not(.on){visibility:hidden}.znav{background:linear-gradient(120deg,#3AAEE6 0%,#1E90CF 45%,#0E6AA0 100%)!important;border-top:0!important;border-radius:22px 22px 0 0;box-shadow:0 -6px 18px rgba(11,93,143,.28)!important;overflow:visible!important;height:calc(62px + env(safe-area-inset-bottom))!important}.znav a{justify-content:center;gap:2px!important;font-weight:600!important;font-size:9.5px!important;color:rgba(235,246,255,.78)!important;-webkit-text-fill-color:rgba(235,246,255,.78)!important}.znav a b,.znav a.c b{margin:0!important;width:40px!important;height:28px!important;border-radius:50%!important;background:none!important;box-shadow:none!important;color:rgba(235,246,255,.85)!important;border:0!important}.znav .zsi{width:20px!important;height:20px!important}.znav .zdv{width:23px!important;height:23px!important}.znav a.on{color:#fff!important;-webkit-text-fill-color:#fff!important;font-weight:800!important}.znav a.on b,.znav a.c.on b{width:48px!important;height:48px!important;margin-top:-24px!important;background:linear-gradient(135deg,#2EA3E0,#0E6AA0)!important;border:1.5px solid rgba(220,239,255,.95)!important;color:#fff!important;box-shadow:0 0 12px 2px rgba(169,219,247,.75),0 0 26px rgba(120,200,245,.45),0 8px 16px rgba(5,40,70,.35)!important}.znav a.on .zsi{width:22px!important;height:22px!important;filter:drop-shadow(0 0 4px rgba(220,239,255,.8))}.znav .zdv{filter:brightness(0) invert(1);opacity:.8!important}.znav a.on .zdv{opacity:1!important}.znav{background:#FFFFFF!important;backdrop-filter:none!important;border-top:1px solid rgba(19,128,184,.10)!important;box-shadow:0 -6px 22px rgba(11,93,143,.12)!important}.znav a{color:#6C93AF!important;-webkit-text-fill-color:#6C93AF!important}.znav a b,.znav a.c b{color:#6C93AF!important}.znav a.on{color:#0B5D8F!important;-webkit-text-fill-color:#0B5D8F!important}.znav .zdv{filter:none!important;opacity:.8!important;background-image:url(/icons/dove-blue.png)!important}.znav a.on b,.znav a.c.on b{background:linear-gradient(135deg,#2EA3E0,#0E6AA0)!important;border:1.5px solid #fff!important;color:#fff!important;box-shadow:0 0 14px 3px rgba(46,163,224,.45),0 0 26px rgba(46,163,224,.25),0 8px 16px rgba(11,93,143,.3)!important}.znav a.on .zdv{filter:brightness(0) invert(1)!important;opacity:1!important;background-image:url(/icons/dove-blue.png)!important}.znav .zdv{background:#6C93AF!important;-webkit-mask:url(/icons/dove-blue.png) center/contain no-repeat!important;mask:url(/icons/dove-blue.png) center/contain no-repeat!important;filter:none!important;opacity:1!important}.znav a.on .zdv{background:#fff!important;filter:none!important}.znav{box-shadow:none!important;border-top:0!important}.znav::before{content:"";position:absolute;left:12%;right:12%;top:0;height:2.5px;border-radius:0 0 3px 3px;background:linear-gradient(90deg,rgba(30,144,207,0),#1E90CF 30%,#0B5D8F 70%,rgba(11,93,143,0));pointer-events:none;z-index:0}.znav a{position:relative;z-index:1}.znav{touch-action:manipulation}.znav a{align-self:stretch;height:100%;touch-action:manipulation;-webkit-user-select:none;user-select:none}.znav a b,.znav a.c b{transition:width .32s cubic-bezier(.34,1.4,.64,1),height .32s cubic-bezier(.34,1.4,.64,1),margin .32s cubic-bezier(.34,1.4,.64,1),background .25s ease,box-shadow .3s ease,color .2s ease,transform .15s ease!important}.znav a:active b{transform:scale(.9)}.znav a{transition:color .2s ease}.znav a:not(.on){justify-content:flex-start!important;padding-top:9px!important}.znav a.on{justify-content:flex-start!important;padding-top:2px!important}.znav a:not(.on){font-size:0!important;gap:0!important}.znav a:not(.on) b,.znav a.c:not(.on) b{width:40px!important;height:40px!important;border-radius:50%!important;background:#E3F1FB!important;box-shadow:inset 0 0 0 1px rgba(19,128,184,.12)!important}.znav::before{display:none!important}.znav{border-radius:24px 24px 0 0!important;border:1.5px solid transparent!important;border-bottom:0!important;background:linear-gradient(#fff,#fff) padding-box,linear-gradient(90deg,#93C5FD,#1E90CF 50%,#0B5D8F) border-box!important;box-shadow:0 -10px 26px -10px rgba(11,93,143,.28)!important}html.zapp body .zic .zic-tx,html.zapp body .zic .zic-sh{display:none!important}html.zapp body .z3row .z3md,html.zapp body .z3row .z3rm,html.zapp body .z3md,html.zapp body .z3rm,html.zapp body .zu-more a,html.zapp body .zu-vm,html.zapp body .joinrow .btn,html.zapp body .zg-more button,html.zapp body .zsg button,html.zapp body #zwh .zwh-c em,html.zapp body #zabout em{background:linear-gradient(135deg,#1E90CF,#0B5D8F)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;border-color:transparent!important;box-shadow:0 4px 10px -3px rgba(11,93,143,.5)!important}html.zapp body .z3row .z3md *,html.zapp body .z3row .z3rm *,html.zapp body .z3md *,html.zapp body .z3rm *,html.zapp body .zu-more a *,html.zapp body .zu-vm *,html.zapp body .joinrow .btn *,html.zapp body .zg-more button *,html.zapp body .zsg button *,html.zapp body #zwh .zwh-c em *,html.zapp body #zabout em *{color:#fff!important;-webkit-text-fill-color:#fff!important;stroke:#fff!important;background:transparent!important}html.zapp #programs .zb-t h3 .zl{white-space:nowrap}' +
    'html.zapp div.zth{padding:0!important;background:#0b3d5c!important;border-radius:0 0 28px 28px!important}html.zapp div.zth:after{display:none}html.zapp div.zth img{width:100%!important;max-width:none!important;aspect-ratio:780/430!important;border:0!important;border-radius:0!important;box-shadow:none!important;margin:0!important}html.zapp div.zth:before{content:"";position:absolute;inset:0;z-index:2;background:linear-gradient(180deg,rgba(6,34,54,0) 35%,rgba(6,34,54,.25) 55%,rgba(6,34,54,.7) 78%,rgba(6,34,54,.92) 100%)}html.zapp div.zth h2,html.zapp div.zth p{position:absolute!important;z-index:3;margin:0!important;text-shadow:0 1px 6px rgba(0,0,0,.35)}html.zapp div.zth h2{left:20px;right:20px;bottom:33px;font-size:21px!important;text-align:left}html.zapp div.zth h2:before{content:"";display:block;width:36px;height:4px;border-radius:4px;margin-bottom:8px;background:linear-gradient(90deg,#ffc44d,#3fa7d6)}html.zapp div.zth p{left:20px;right:20px;bottom:16px;font-size:12px!important;text-align:left;color:#e3f1fa!important}' +
    'html.zapp .tl-ext{display:none!important}html.zapp .tl::before{top:var(--zst,0)!important;bottom:auto!important;height:calc(var(--zend,100%) - var(--zst,0px))}html.zapp .tl-fill{top:var(--zst,0)!important;max-height:calc(var(--zend,100%) - var(--zst,0px))}#zext{position:absolute;width:4px;margin-left:-2px;background:#d3e7f3;z-index:5;pointer-events:none;display:none}#zext i{display:block;width:100%;height:0;background:linear-gradient(180deg,#1380b8,#3fa7d6)}html.zapp #about .zabh .tag{margin:0!important;font:400 .95rem/1.25 Inter,"Noto Sans Malayalam",sans-serif!important;letter-spacing:.03em!important;gap:.6rem!important}html.zapp #about .zabh .tag::before{width:1.25rem!important;height:1.25rem!important}html.zapp[data-zt=zest] #about{padding-bottom:4px!important}html.zapp[data-zt=zest] #numbers{padding-top:4px!important}html.zapp #about .zrm{background:linear-gradient(135deg,#e6f5fd,#bfe3f6)!important;border:1px solid #bfe3f6!important;color:#0b5d8f!important;padding:4px 10px!important;min-height:0!important;border-radius:999px!important;font:800 12px/1.2 Inter,"Noto Sans Malayalam",sans-serif!important;letter-spacing:0!important;text-transform:none!important;box-shadow:0 4px 12px -4px rgba(11,61,92,.3)!important}html.zapp #about .zrm svg{stroke:#0b5d8f!important}' +
    'html.zapp #about .q1{display:none!important}html.zapp .zig-btn{display:inline-flex!important;align-items:center;gap:5px;margin:14px 0 0!important;padding:6px 12px!important;border-radius:999px!important;background:linear-gradient(135deg,#e6f5fd,#bfe3f6)!important;border:1px solid #bfe3f6!important;color:#0b5d8f!important;font:800 12px/1.2 Inter,"Noto Sans Malayalam",sans-serif!important;letter-spacing:0!important;box-shadow:0 4px 12px -4px rgba(11,61,92,.3)!important}html.zapp .zig-btn svg{stroke:#0b5d8f!important;width:14px!important;height:14px!important}' +
    'html.zapp .z3rm.on{background:linear-gradient(135deg,#ffe08a,#f5b623)!important;border-color:#e9a514!important;color:#5a3a00!important;box-shadow:0 4px 12px -4px rgba(201,138,0,.45)!important}' +
    'html.zapp .z3cd{display:none!important}html.zapp .z3c{padding:6px 3px 5px!important;gap:3px!important;border-radius:12px!important}html.zapp .z3i{width:23px!important;height:23px!important;border-radius:8px!important}html.zapp .z3i svg{width:13px!important;height:13px!important}html.zapp .z3cs{gap:6px!important}html.zapp .z3row{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;gap:5px!important;min-height:22px;margin-top:8px!important}html.zapp .z3row .z3md,html.zapp .z3row .z3rm{flex:none;margin:0!important;padding:3px 8px!important;font-size:10px!important;line-height:1.3!important;white-space:nowrap!important;min-height:0!important}html.zapp .z3row .z3md svg{width:8px!important;height:8px!important}html.zapp .z3ti{display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.7em}html.zapp .z3k{display:flex!important;flex-direction:column!important}html.zapp .z3k .z3t{flex:1 1 auto}html.zapp .z3cal span{font-size:8px!important;line-height:1.2!important;letter-spacing:0!important}html.zapp .z3cal b{font-size:13px!important;line-height:1.1!important}html.zapp .z3dl{font-size:8.5px!important;line-height:1.2!important}html.zapp .z3ab{margin-left:auto!important}html.zapp .fsec h2.h{display:flex!important;align-items:center;gap:10px;border:0!important;padding:0!important;font:600 20.5px/1.3 Inter,"Noto Sans Malayalam",sans-serif!important;color:#111!important;text-transform:none!important}html.zapp .fsec h2.h:before{content:"";flex:none;width:20px;height:20px;border:1.5px solid #5f6f5f;border-radius:50%;background:radial-gradient(circle,#5f6f5f 0 4.5px,transparent 5px);box-sizing:border-box}' +
    'html.zapp #centre-info .z3bot .z3s{padding-bottom:12px!important}html.zapp #centre-info .zu-more{margin-top:0!important}' +
    'html.zapp #documentary a.yt{display:inline-flex!important;align-items:center;gap:5px;width:auto!important;min-height:0!important;padding:4px 10px!important;border-radius:999px!important;background:linear-gradient(135deg,#e6f5fd,#bfe3f6)!important;border:1px solid #bfe3f6!important;color:#0b5d8f!important;font:800 12px/1.2 Inter,"Noto Sans Malayalam",sans-serif!important;letter-spacing:0!important;text-transform:none!important;box-shadow:0 4px 12px -4px rgba(11,61,92,.3)!important}html.zapp #documentary a.yt svg{width:14px!important;height:14px!important}' +
    'html.zapp #stories .tag{transform:none!important;opacity:1!important;transition:none!important}' +
    'html.zapp .z3l small{display:block!important}' +
    'html.zapp .z3cs .z3l{font-size:10px!important;line-height:1.35!important}html.zapp .z3cs .z3l small{font-size:9px!important;line-height:1.2!important}' +
    'html.zapp body{zoom:var(--zfz,1)}.zfzr{border-bottom:0!important;cursor:default}.zfz{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;padding:0 0 12px}.zfz button{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;min-height:58px;padding:8px 2px;border:1.5px solid #dbe9f2;border-radius:12px;background:#fff;color:#0b3d5c;font-family:inherit;cursor:pointer}.zfz button b{font-family:Inter,sans-serif;font-weight:800;line-height:1}.zfz button small{font-size:10.5px;font-weight:700;line-height:1.2;text-align:center}.zfz button.on{background:linear-gradient(135deg,#1e90cf,#0b5d8f);border-color:transparent;color:#fff;box-shadow:0 6px 14px rgba(19,128,184,.3)}' +
    'html.zapp .zlg{position:relative!important;height:28px!important;width:64px!important;border:0!important;background:#e3f2fb!important;border-radius:999px!important;padding:0!important;overflow:visible!important;box-shadow:inset 0 1px 3px rgba(11,61,92,.15)!important}html.zapp .zlg span{position:relative;z-index:1;flex:1;justify-content:center;padding:0!important;background:none!important;color:#6a8fa6!important;font:800 11px/1 Inter,"Noto Sans Malayalam",sans-serif!important;transition:color .25s}html.zapp .zlg span.on{color:#fff!important}html.zapp .zlg:after{content:"";position:absolute;top:3px;bottom:3px;width:29px;border-radius:999px;background:linear-gradient(135deg,#1e90cf,#0b5d8f);box-shadow:0 2px 6px rgba(11,93,143,.4);left:3px;transition:left .25s}html[data-lang=ml].zapp .zlg:after{left:32px}' +
    '.zspk{flex:none;display:grid!important;place-items:center;width:32px;height:32px;border-radius:50%;background:#e6f5fd;border:1.5px solid #bfe3f6;margin-right:6px;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}.zspk svg{width:16px;height:16px}.zspk.on{background:#1380b8;border-color:#1380b8}.zspk.on svg path{stroke:#fff;fill:#fff}.zpk-f .zspk{margin:0 0 0 auto}.zpk-f .zspk+.zpk-sh{margin-left:0!important}.zpl{position:fixed;left:10px;right:10px;bottom:calc(74px + env(safe-area-inset-bottom));z-index:9998;background:#0b3d5c;border-radius:20px;padding:10px 14px;color:#fff;box-shadow:0 12px 26px -8px rgba(11,61,92,.6);display:flex;align-items:center;gap:10px;font-family:Inter,"Noto Sans Malayalam",sans-serif;transform:translateY(150%);transition:transform .3s}.zpl.on{transform:none}.zpl .pp{width:40px;height:40px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;flex:none;border:0;padding:0;cursor:pointer}.zpl .pp i{display:inline-block;width:4px;height:14px;background:#0b3d5c;margin:0 2px;border-radius:2px}.zpl .pp.ps i{display:none}.zpl .pp.ps:after{content:"";border-left:13px solid #0b3d5c;border-top:8px solid transparent;border-bottom:8px solid transparent;margin-left:4px}.zpl .tt{flex:1;min-width:0}.zpl .tt b{display:block;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.zpl .bar{height:4px;border-radius:2px;background:rgba(255,255,255,.25);margin-top:6px;overflow:hidden}.zpl .bar span{display:block;width:0;height:100%;background:#7fc6ea;transition:width .4s}.zpl small{display:block;font-size:10px;opacity:.8;white-space:nowrap;margin-top:4px}.zpl .sp{font:800 11px Inter,sans-serif;background:rgba(255,255,255,.15);padding:5px 9px;border-radius:99px;border:0;color:#fff;cursor:pointer}.zpl .x{font-size:18px;opacity:.85;background:none;border:0;color:#fff;padding:0 2px;cursor:pointer}' +
    '.zpg button{position:relative}.zpg .zsn{position:absolute;z-index:2;right:8px;top:8px;background:#e3f2fb;color:#0b5d8f;font:700 8.5px/1.2 Inter,"Noto Sans Malayalam",sans-serif;font-style:normal;padding:2px 7px;border-radius:999px;box-shadow:0 1px 4px rgba(11,61,92,.12)}.zpg.zpc .zsn{right:4px;top:4px;font-size:7.5px;padding:1px 5px}' +
    '.zsoonh{display:flex;align-items:center;gap:10px;margin:26px 2px 14px;font:600 19px/1.3 Inter,"Noto Sans Malayalam",sans-serif;color:#111}.zsoonh:before{content:"";flex:none;width:20px;height:20px;border:1.5px solid #5f6f5f;border-radius:50%;background:radial-gradient(circle,#5f6f5f 0 4.5px,transparent 5px);box-sizing:border-box}' +
    /* hero */
    '.zth{position:relative;margin:0;padding:26px 22px 24px;background:linear-gradient(160deg,#0b3d5c,#1380b8 65%,#3fa7d6);color:#fff;border-radius:0 0 28px 28px;text-align:center;overflow:hidden;font-family:' + F + '}' +
    '.zth:after{content:"";position:absolute;right:-50px;top:-50px;width:170px;height:170px;border-radius:50%;background:rgba(255,255,255,.08)}' +
    '.zth h2:first-child{margin-top:18px}.zth img{position:relative;z-index:1;display:block;width:86%;max-width:360px;aspect-ratio:780/320;object-fit:cover;margin:0 auto;border-radius:20px;box-shadow:0 10px 24px rgba(0,0,0,.25);border:3px solid rgba(255,255,255,.6);background:#e6f3fb}' +
    '.zth h2{position:relative;z-index:1;margin:12px 0 4px;font:800 22px ' + F + ';color:#fff}.zth p{position:relative;z-index:1;margin:0;font:600 12.5px ' + F + ';color:#cfe6f5}' +
    /* centre card actions */
    '.zca{margin:14px 0 2px;font-family:' + F + '}.zca .hr{display:flex;justify-content:center;gap:12px;margin-bottom:10px;font:700 12.5px ' + F + ';color:#fff}.zca .hr .op{color:#7ff0b5}' +
    '.zca .bt{display:flex;gap:6px}.zca .bt a{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:10px 0;border-radius:12px;background:rgba(255,255,255,.15);color:#fff;text-decoration:none;font:800 12px ' + F + ';white-space:nowrap}.zca .bt a.g{background:#22b573}.zca .zsi{width:16px;height:16px}' +
    /* prime grid */
    '.zpg{display:grid;grid-template-columns:1fr 1fr;gap:12px}.zpg button{border:0;padding:0 0 12px;border-radius:22px;overflow:hidden;background:#fff;text-align:left;box-shadow:0 4px 14px rgba(11,61,92,.08);cursor:pointer;font-family:' + F + ';-webkit-tap-highlight-color:transparent}.zpg button:active{transform:scale(.97)}' +
    '.zpg button{position:relative}.zpg button i.go{position:absolute;right:10px;bottom:12px;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#1380b8;color:#fff;box-shadow:0 4px 10px -2px rgba(19,128,184,.5)}.zpg button i.go .zsi{width:12px;height:12px;animation:zpgo 1.6s ease-in-out infinite}.zpg b{padding-right:32px!important}@keyframes zpgo{0%,100%{transform:translateX(0)}50%{transform:translateX(3px)}}' +
    '.zpg img{display:block;width:100%;aspect-ratio:780/320;object-fit:cover}.zpg b{display:block;padding:10px 12px 0;font:800 14px ' + F + ';color:#0b2a3d}.zpg small{display:block;padding:3px 12px 0;font:600 11px/1.4 ' + F + ';color:#7a8b96}' +
    '#zprime2 .tag{margin-top:0}' +
    /* views */
    '.zview{display:none;font-family:' + F + '}.zview .in{max-width:34rem;margin:0 auto;padding:18px 16px 10px}' +
    '.zsh{display:flex;align-items:center;gap:10px;margin:18px 2px 10px;font:800 16px ' + F + ';color:#0b2a3d}.zsh:before{content:"";width:5px;height:22px;border-radius:3px;background:#1380b8}' +
    '.zcd{background:#fff;border-radius:22px;padding:16px;box-shadow:0 4px 14px rgba(11,61,92,.07)}' +
    '.zrow{display:flex;align-items:center;gap:12px;padding:12px 4px;text-decoration:none;color:#0b2a3d;border:0;background:none;width:100%;text-align:left;font:inherit;cursor:pointer}.zrow+.zrow{border-top:1px solid #eef3f6}.zrow i{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:12px;background:var(--c,#eef6fb);color:var(--k,#1380b8)}.zrow i .zsi{width:19px;height:19px}.zrow span{flex:1}.zrow b{display:block;font:800 14px ' + F + '}.zrow small{display:block;font:600 11.5px ' + F + ';color:#7a8b96}.zrow em{font-style:normal;color:#9cb3c1}.zrow em .zsi{width:18px;height:18px}' +
    '.zmc{display:grid;grid-template-columns:1fr 1fr;gap:10px}.zmc button{border:0;padding:14px;border-radius:20px;color:#fff;min-height:108px;display:flex;flex-direction:column;align-items:flex-start;text-align:left;cursor:pointer;font-family:' + F + '}.zmc .zsi{width:24px;height:24px}.zmc b{margin-top:auto;font:800 14px ' + F + '}.zmc small{font:600 11px ' + F + ';opacity:.9}' +
    '.zfm{display:flex;align-items:center;gap:10px;padding:10px;border-radius:14px;background:#f5f8fa;margin-bottom:8px}.zfm .av{flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#fff;color:#1380b8;font:800 15px ' + F + '}.zfm div{flex:1;min-width:0}.zfm b{display:block;font:800 13.5px ' + F + ';color:#0b2a3d}.zfm small{font:600 11.5px ' + F + ';color:#7a8b96}.zfm button{border:0;background:none;color:#c0254a;padding:6px;cursor:pointer}.zfm button .zsi{width:18px;height:18px}' +
    '.zshr{position:relative;padding:18px 16px 16px;border-radius:20px;background:linear-gradient(140deg,#e6f3fb,#d2e9f7);border:1.5px solid #c6e2f4;text-align:center;font-family:' + F + '}.zshr i{display:block;font-style:normal;font-size:34px;margin-bottom:6px}.zshr b{display:block;font:800 15.5px/1.35 ' + F + ';color:#0b3d5c}.zshr small{display:block;margin-top:4px;font:600 12.5px/1.4 ' + F + ';color:#4d6878}' +
    '.zshb{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:14px;padding:13px;border:0;border-radius:15px;background:#25d366;color:#fff;font:800 14.5px ' + F + ';cursor:pointer;box-shadow:0 8px 18px -8px rgba(37,211,102,.7)}.zshb svg{width:20px;height:20px}' +
    '.zadd{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;padding:12px;border-radius:14px;border:2px dashed #9cc9e4;background:none;color:#1380b8;font:800 13px ' + F + ';cursor:pointer}.zadd .zsi{width:18px;height:18px}' +
    '.zff{display:none;margin-top:10px}.zff.on{display:block}.zff label{display:block;margin:8px 0 4px;font:700 11.5px ' + F + ';color:#5d707c}.zff input,.zff select{width:100%;box-sizing:border-box;padding:11px 12px;border-radius:12px;border:1.5px solid #e1e9ef;background:#fbfdfe;font:600 14px ' + F + ';color:#14232c}.zff .r2{display:flex;gap:8px}.zff .r2>div{flex:1}' +
    '.zff .go{display:block;margin:14px auto 0;border:0;padding:12px 24px;border-radius:999px;background:linear-gradient(135deg,#2fd07f,#1f9a64);color:#fff;font:800 13px ' + F + ';cursor:pointer}.zff input.inv{border-color:#e0345c}' +
    '.zpv{margin:12px 0 0;padding:10px 12px;border-radius:12px;background:#eef6fb;color:#3c5566;font:600 11.5px/1.5 ' + F + ';text-align:center}' +
    /* tab visibility (home page) */
    'html.zapp #zprime,html.zapp .hero,html.zapp .mq{display:none!important}' +
    'html.zapp[data-zt=home] #numbers,html.zapp[data-zt=home] #about,html.zapp[data-zt=home] #documentary,html.zapp[data-zt=home] #news,html.zapp[data-zt=home] #stories,html.zapp[data-zt=home] #join,html.zapp[data-zt=home] #contact{display:none!important}' +
    'html.zapp[data-zt=prime] body>section,html.zapp[data-zt=prime] #contact,html.zapp[data-zt=me] body>section:not(#join),html.zapp[data-zt=zest] #contact,html.zapp[data-zt=zest] #centre-info,html.zapp[data-zt=zest] #zprime2,html.zapp[data-zt=zest] #join{display:none!important}' +
    'html.zapp[data-zt=prime] #zv-prime,html.zapp[data-zt=zest] #zv-zest,html.zapp[data-zt=me] #zv-me{display:block}' +
    'html.zapp body>header{order:0}html.zapp #zv-prime,html.zapp #zv-zest,html.zapp #zv-me{order:1}html.zapp #zprime2{order:3}html.zapp #centre-info{order:4;scroll-margin-top:96px}html.zapp #about{order:4}html.zapp #numbers{order:5}html.zapp #programs{order:6}html.zapp #clubs{order:7}html.zapp #documentary{order:8}html.zapp #news{order:9}html.zapp #stories{order:10}html.zapp #zv-me2{order:11}html.zapp #join{order:12}html.zapp #contact{order:13}html.zapp body>*{order:20}html.zapp body>header,html.zapp body>section,html.zapp body>footer,html.zapp .zview{flex:none}' +
    'html.zapp[data-zt=me] #zv-me2{display:block}' +
    /* centre info page */
    'html.zapp #sec-projects,html.zapp footer.addr{display:none!important}';
  document.head.appendChild(css);
  /* ===== Zest App design system: one font, one type scale, brand colours only ===== */
  var fl = document.createElement("link"); fl.rel = "stylesheet"; fl.href = "https://fonts.googleapis.com/css2?family=Inter:wght@700;800&family=Noto+Sans+Malayalam:wght@500;700&display=swap"; document.head.appendChild(fl);
  var UF = 'Inter,"Noto Sans Malayalam",system-ui,sans-serif';
  var RING = 'content:"";flex:none;box-sizing:border-box;width:18px;height:18px;border:1.5px solid #1380b8;border-radius:50%;background:radial-gradient(circle,#1380b8 0 3.5px,transparent 4px)';
  var BTN = 'background:linear-gradient(135deg,#0d5a8c,#1380b8)!important;color:#fff!important;border:0!important;box-shadow:0 6px 16px rgba(19,128,184,.28)!important';
  var zu = document.createElement("style"); zu.id = "zuni"; zu.textContent =
    /* font everywhere */
    'html.zapp body,html.zapp body :is(h1,h2,h3,h4,h5,h6,p,span,a,b,strong,em,i,small,button,input,select,textarea,label,li,div,td,th):not(.zsc2 *):not(.zrv *):not(.zmy *){font-family:' + UF + '!important}' +
    /* L1: section label (ring) + section heading */
    'html.zapp .tag,html.zapp .zu-h,html.zapp .zt1{display:flex!important;align-items:center!important;gap:10px!important;margin:0 0 6px!important;font:600 12.5px/1.3 ' + UF + '!important;letter-spacing:.06em!important;text-transform:uppercase!important;color:#4a5d69!important;-webkit-text-fill-color:#4a5d69!important}' +
    'html.zapp .tag::before,html.zapp .zt1::before{' + RING + '!important;width:18px!important;height:18px!important}' +
    'html.zapp .zu-h .zu-live{flex:none!important;width:18px!important;height:18px!important;box-sizing:border-box!important;border:1.5px solid #1380b8!important;border-radius:50%!important;background:radial-gradient(circle,#1380b8 0 3.5px,transparent 4px)!important;box-shadow:none!important;margin:0!important;animation:none!important}html.zapp .zu-h .zu-live::before,html.zapp .zu-h .zu-live::after{display:none!important}' +
    'html.zapp h2.zh2,html.zapp .zu-sub,html.zapp .zt2{margin:0 0 14px!important;font:700 21px/1.35 ' + UF + '!important;letter-spacing:0!important;text-transform:none!important;color:#0b2540!important;-webkit-text-fill-color:#0b2540!important}' +
    /* L2: sub-section title – ring + one line, same everywhere */
    'html.zapp .fsec h2.h,html.zapp .zsoonh,html.zapp .zsh,html.zapp #zmed .mhr h3{display:flex!important;align-items:center!important;gap:10px!important;font:700 16px/1.35 ' + UF + '!important;color:#0b2540!important;text-transform:none!important;letter-spacing:0!important}' +
    'html.zapp .fsec h2.h::before,html.zapp .zsoonh::before,html.zapp .zsh::before,html.zapp #zmed .mhr h3::before{' + RING + '!important}' +
    'html.zapp .zsoonh{margin:26px 2px 14px!important}html.zapp .zsh{margin:22px 2px 12px!important}' +
    'html.zapp #zmed .mhr{border-left:0!important;padding:0!important;margin:18px 14px 12px!important}html.zapp #zmed .mhr p{margin:6px 0 0 28px!important;font:500 12.5px/1.55 ' + UF + '!important;color:#5f6f7a!important}' +
    '' +
    /* page heroes: every page the same (full image, navy fade, bar + title bottom-left) */
    'html.zapp div.zth h2,html.zapp #zpv .hh h2{font:800 22px/1.25 ' + UF + '!important}' +
    'html.zapp #zlib .mh,html.zapp #zmed .mh{position:relative!important;padding:0!important;text-align:left!important;background:#0b3d5c!important;border-radius:0 0 28px 28px!important;overflow:hidden!important}' +
    'html.zapp #zlib .mh::after,html.zapp #zmed .mh::after{display:none!important}' +
    'html.zapp #zlib .mh::before,html.zapp #zmed .mh::before{content:""!important;position:absolute!important;inset:0!important;z-index:2!important;background:linear-gradient(180deg,rgba(6,34,54,0) 35%,rgba(6,34,54,.25) 55%,rgba(6,34,54,.7) 78%,rgba(6,34,54,.92) 100%)!important;pointer-events:none}' +
    'html.zapp #zlib .mh .zhimg,html.zapp #zmed .mh .zhimg{display:block!important;width:100%!important;max-width:none!important;height:auto!important;aspect-ratio:780/430!important;object-fit:cover!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important}' +
    'html.zapp #zlib .mh h2,html.zapp #zmed .mh h2{position:absolute!important;z-index:3!important;left:20px!important;right:20px!important;bottom:33px!important;margin:0!important;font:800 22px/1.25 ' + UF + '!important;color:#fff!important;text-align:left!important;text-shadow:0 1px 6px rgba(0,0,0,.35)}' +
    'html.zapp #zlib .mh h2::before,html.zapp #zmed .mh h2::before{content:"";display:block;width:36px;height:4px;border-radius:4px;margin-bottom:8px;background:linear-gradient(90deg,#ffc44d,#3fa7d6)}' +
    'html.zapp #zlib .mh p,html.zapp #zmed .mh p{position:absolute!important;z-index:3!important;left:20px!important;right:20px!important;bottom:14px!important;margin:0!important;font:500 12.5px/1.3 ' + UF + '!important;color:#e3f1fa!important;text-align:left!important}' +
    'html.zapp #zlib .mh .bk,html.zapp #zmed .mh .bk,html.zapp #zlib .mh .lsw,html.zapp #zmed .mh .lsw{z-index:4!important}' +
    'html.zapp #zlib .mh .bk,html.zapp #zmed .mh .bk{background:rgba(11,61,92,.55)!important}' +
    /* students corner: hero only (rest of the page keeps its own look) */
    'html.zapp .zsc2 .w2-hd:not(.zdh){position:relative!important;padding:0!important;text-align:left!important;background:#0b3d5c!important;border-radius:0 0 28px 28px!important;overflow:hidden!important}html.zapp .zsc2 .w2-hd:not(.zdh)::after{display:none!important}' +
    'html.zapp .zsc2 .w2-hd:not(.zdh)::before{content:""!important;position:absolute!important;inset:0!important;z-index:2!important;background:linear-gradient(180deg,rgba(6,34,54,0) 35%,rgba(6,34,54,.25) 55%,rgba(6,34,54,.7) 78%,rgba(6,34,54,.92) 100%)!important;pointer-events:none}' +
    'html.zapp .zsc2 .w2-hd:not(.zdh) .zhimg{display:block!important;width:100%!important;max-width:none!important;height:auto!important;aspect-ratio:780/430!important;object-fit:cover!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important}' +
    'html.zapp .zsc2 .w2-hd:not(.zdh) h2{position:absolute!important;z-index:3!important;left:20px!important;right:20px!important;bottom:33px!important;margin:0!important;font:800 22px/1.25 ' + UF + '!important;color:#fff!important;text-align:left!important;text-shadow:0 1px 6px rgba(0,0,0,.35)}' +
    'html.zapp .zsc2 .w2-hd:not(.zdh) h2::before{content:"";display:block;width:36px;height:4px;border-radius:4px;margin-bottom:8px;background:linear-gradient(90deg,#ffc44d,#3fa7d6)}' +
    'html.zapp .zsc2 .w2-hd:not(.zdh) p{position:absolute!important;z-index:3!important;left:20px!important;right:20px!important;bottom:14px!important;margin:0!important;font:500 12.5px/1.3 ' + UF + '!important;color:#e3f1fa!important;text-align:left!important}' +
    'html.zapp .zsc2 .x0,html.zapp .zsc2 .w2-hd:not(.zdh) .lsw{z-index:4!important}html.zapp .zsc2 .x0{background:rgba(11,61,92,.55)!important}' +
    /* students corner: idea box like the others (light blue, brand button) */
    'html.zapp .zsc2 .zs-sg{background:linear-gradient(135deg,#eef7fd,#e1f0fa)!important;border:1.5px solid #c6e2f4!important}html.zapp .zsc2 .zs-sg .sh b{color:#0b2540!important}html.zapp .zsc2 .zs-sg .sh small{color:#6b7c8d!important}' +
    'html.zapp .zsc2 .zs-sg .sgt{border:1.5px solid #d6e0ea!important;border-radius:12px!important;background:#fff!important}' +
    'html.zapp .zsc2 .zs-sg .sgb{' + BTN + ';border-radius:999px!important;font:700 14px ' + UF + '!important}' +
    'html.zapp #zabout b{bottom:40px!important}html.zapp #zabout em{bottom:13px!important;padding:2px 8px!important;font-size:9.5px!important;gap:3px!important}' +
    'html.zapp .card.tk{scroll-margin-top:110px}' +
    /* students corner – student space: same hero as every page, only "My tools" below */
    'html.zapp .zsc2 .zs-sum{display:none!important}' +
    'html.zapp .zsc2 .zdh{position:relative!important;padding:0!important;aspect-ratio:780/430!important;background:#0b3d5c url(/img/photo/students.webp?v=1) center/cover no-repeat!important;border-radius:0 0 28px 28px!important;overflow:hidden!important}' +
    'html.zapp .zsc2 .zdh::after{display:none!important}html.zapp .zsc2 .zdh::before{content:""!important;position:absolute!important;inset:0!important;z-index:1!important;background:linear-gradient(180deg,rgba(6,34,54,0) 35%,rgba(6,34,54,.25) 55%,rgba(6,34,54,.7) 78%,rgba(6,34,54,.92) 100%)!important}' +
    'html.zapp .zsc2 .zdh .me{position:absolute!important;z-index:3!important;left:20px!important;right:20px!important;bottom:14px!important;max-width:none!important;margin:0!important;display:block!important}html.zapp .zsc2 .zdh .me>i{display:none!important}' +
    'html.zapp .zsc2 .zdh .me b{font:800 22px/1.25 ' + UF + '!important;color:#fff!important;text-shadow:0 1px 6px rgba(0,0,0,.35);margin-bottom:5px!important}html.zapp .zsc2 .zdh .me b::before{content:"";display:block;width:36px;height:4px;border-radius:4px;margin-bottom:8px;background:linear-gradient(90deg,#ffc44d,#3fa7d6)}' +
    'html.zapp .zsc2 .zdh .me small{font:500 12.5px/1.3 ' + UF + '!important;color:#e3f1fa!important}' +
    'html.zapp .zsc2 .zdh .chip{position:absolute!important;right:0!important;bottom:2px!important;background:rgba(255,255,255,.2)!important}html.zapp .zsc2 .zdh .me>span{display:block!important;padding-right:84px!important}' +
    'html.zapp .zsc2 .zdh .x1{z-index:4!important;background:rgba(11,61,92,.55)!important}html.zapp .zsc2.dash .w2-bd{padding-top:8px!important}' +
    /* cards */
    'html.zapp .zpg button b{font:700 14.5px/1.35 ' + UF + '!important;color:#0b2540!important}html.zapp .zpg button small{font:500 12px/1.45 ' + UF + '!important;color:#6b7c8d!important}' +
    'html.zapp .zmc button[data-c="donor"]{background:linear-gradient(140deg,#0b3d5c,#1380b8)!important}html.zapp .zmc button[data-c="stu"]{background:linear-gradient(140deg,#1380b8,#3fa7d6)!important}' +
    'html.zapp .zmc b{font:700 14.5px/1.3 ' + UF + '!important}' +
    /* info banners: one soft brand style */
    'html.zapp #zlib .soon,html.zapp #zmed .soon{background:#e6f3fb!important;color:#0b5d8f!important;border:0!important}' +
    /* suggestion boxes: white card, brand blue */
    'html.zapp .zsg,html.zapp #zpv .sg{background:linear-gradient(135deg,#eef7fd,#e1f0fa)!important;border:1.5px solid #c6e2f4!important;box-shadow:none!important}html.zapp .zsg-h i,html.zapp #zpv .sg .h i{background:#fff!important}html.zapp .zsg textarea,html.zapp #zpv textarea{background:#fff!important}' +
    'html.zapp .zsg-h b{color:#0b2540!important;font:700 15px/1.35 ' + UF + '!important}html.zapp .zsg-h small{color:#6b7c8d!important;font:500 12px/1.4 ' + UF + '!important}' +
    'html.zapp .zsg textarea,html.zapp #zpv textarea{border:1.5px solid #d6e0ea!important;border-radius:12px!important}' +
    /* buttons: one primary style (brand blue pill) */
    'html.zapp .zsg button,html.zapp #zpv .sb,html.zapp .zwsh .go,html.zapp #zmed .go,html.zapp #zmed .go.eqg,html.zapp #zmed .go.gr,html.zapp #zmed .yn .y,html.zapp .zsg .ap .a.zwa{' + BTN + ';border-radius:999px!important;font:700 14px ' + UF + '!important}' +
    'html.zapp #zmed .go{opacity:1!important}' +
    '' +
    'html.zapp #zlib .rq{background:#e6f3fb!important;color:#0b5d8f!important;box-shadow:none!important}html.zapp #zlib .rq svg{fill:#0b5d8f!important}html.zapp #zlib .rq svg path{fill:#0b5d8f!important}' +
    /* selected states: brand blue, not green */
    'html.zapp #zmed .zbyn .on{background:linear-gradient(135deg,#0d5a8c,#1380b8)!important;border-color:#1380b8!important;box-shadow:0 4px 10px rgba(19,128,184,.25)!important}' +
    'html.zapp #zmed .zbt{display:flex!important;align-items:center!important;gap:10px!important;margin:20px 14px 10px!important;font:700 16px/1.35 ' + UF + '!important;color:#0b2540!important}html.zapp #zmed .zbt::before{' + RING + '!important}' +
    'html.zapp #zmed .tb .on{color:#0b3d5c!important}html.zapp #zmed .t.sel{border-color:#1380b8!important;box-shadow:0 0 0 3px rgba(19,128,184,.15)!important}html.zapp #zmed .t.sel::after{background:#1380b8!important}';
  document.head.appendChild(zu);
  /* blood bank section titles: ring instead of emoji */
  var zbq = 0; new MutationObserver(function () { if (zbq) return; zbq = 1; requestAnimationFrame(function () { zbq = 0;
    document.querySelectorAll("#zmed .zbt").forEach(function (b) { var n = b.firstChild; if (n && n.nodeType === 3 && /^[^\u0D00-\u0D7FA-Za-z0-9]+\s/.test(n.textContent)) n.textContent = n.textContent.replace(/^[^\u0D00-\u0D7FA-Za-z0-9]+\s/, ""); });
  }); }).observe(document.documentElement, { childList: true, subtree: true });


  /* ---------- bottom navigation ---------- */
  var NAV = [["home", "home", T("ഹോം", "Home")], ["info", "bell", T("അറിയിപ്പ്", "Updates")], ["prime", "star", "PRIME"], ["zest", "dove", "ZEST"], ["me", "user", T("ഞാൻ", "Me")]];
  var nav = document.createElement("div"); nav.className = "znav"; nav.setAttribute("data-noi18n", ""); nav.setAttribute("data-zfs", "");
  nav.innerHTML = NAV.map(function (n) { return '<a href="' + (n[0] === "info" ? "/centreinfo/" : n[0] === "home" ? "/" : "/#tab-" + n[0]) + '" data-t="' + n[0] + '"' + (n[0] === "prime" ? ' class="c"' : '') + '><b>' + (n[1] === "dove" ? '<i class="zdv"></i>' : ic(n[1])) + '</b>' + n[2] + '</a>'; }).join("");
  /* ZNAV2: glass pill footer with cute icons (14 Dec 2026). To go back to the previous footer set ZNAV2 = 0. */
  var ZNAV2 = 1;
  if (ZNAV2) { var N2 = {"css": ":root body .znav.znav.znav.znav.znav.znav::before,:root body .znav.znav.znav.znav.znav.znav::after{display:none!important}:root body .znav.znav.znav.znav.znav.znav a{font-size:0!important;gap:0!important;justify-content:center!important;align-items:center!important;padding:0!important;color:#8AA7BD!important;-webkit-text-fill-color:#8AA7BD!important}:root body .znav.znav.znav.znav.znav.znav a b,:root body .znav.znav.znav.znav.znav.znav a.c b{width:30px!important;height:30px!important;margin:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;color:#9DB4C6!important;transform:none!important}:root body .znav.znav.znav.znav.znav.znav a .zsi{width:24px!important;height:24px!important}:root body .znav.znav.znav.znav.znav.znav .zdv{background:#9DB4C6!important;width:26px!important;height:26px!important}:root body .znav.znav.znav.znav.znav.znav a.on b{color:#1380B8!important}:root body .znav.znav.znav.znav.znav.znav a.on .zdv{background:#1380B8!important}:root body .znav.znav.znav.znav.znav.znav a.on:not(.c)::after{display:block!important;content:\"\";position:absolute;left:50%;width:5px;height:5px;margin-left:-2.5px;border-radius:50%;background:#1380B8}:root body .znav.znav.znav.znav.znav.znav a.c b,:root body .znav.znav.znav.znav.znav.znav a.c.on b{width:56px!important;height:56px!important;border-radius:50%!important;background:linear-gradient(135deg,#2EA3E0,#0B5D8F)!important;color:#fff!important;box-shadow:0 10px 20px -6px rgba(11,93,143,.65),inset 0 1px 0 rgba(255,255,255,.35)!important}:root body .znav.znav.znav.znav.znav.znav a.c .zsi{width:26px!important;height:26px!important}:root body .znav.znav.znav.znav.znav.znav a.c.on b{box-shadow:0 0 0 4px rgba(147,197,253,.55),0 10px 20px -6px rgba(11,93,143,.65)!important}:root body .znav.znav.znav.znav.znav.znav a.on:not(.c) b{width:30px!important;height:30px!important;margin:0!important;background:none!important;box-shadow:none!important;border:0!important;border-radius:0!important;transform:none!important}:root body .znav.znav.znav.znav.znav.znav a{padding-top:0!important;justify-content:center!important}:root body .znav.znav.znav.znav.znav.znav a.on{font-size:0!important;background:none!important;box-shadow:none!important}:root body .znav.znav.znav.znav.znav.znav a:not(.c) .zsi,:root body .znav.znav.znav.znav.znav.znav a:not(.c) .zsi *{fill:currentColor!important;fill-opacity:.9}:root body .znav.znav.znav.znav.znav.znav a:not(.c) b{color:#A9BDCC!important;filter:drop-shadow(0 2px 2px rgba(11,61,92,.12))}:root body .znav.znav.znav.znav.znav.znav a.on:not(.c) b{color:#1380B8!important;filter:drop-shadow(0 3px 4px rgba(19,128,184,.35))}:root body .znav.znav.znav.znav.znav.znav .zdv{background:#A9BDCC!important}:root body .znav.znav.znav.znav.znav.znav a.c .zsi,:root body .znav.znav.znav.znav.znav.znav a.c .zsi *{fill:#fff!important}:root body .znav.znav.znav.znav.znav.znav{left:14px!important;right:14px!important;bottom:calc(3px + env(safe-area-inset-bottom))!important;width:auto!important;height:64px!important;padding:0 8px!important;border-radius:22px!important;background:rgba(255,255,255,.94)!important;backdrop-filter:blur(16px)!important;-webkit-backdrop-filter:blur(16px)!important;border:1px solid rgba(19,128,184,.10)!important;box-shadow:0 14px 30px -10px rgba(11,61,92,.28),0 2px 6px rgba(11,61,92,.06)!important;align-items:center!important;overflow:visible!important}:root body .znav.znav.znav.znav.znav.znav a.c b{width:52px!important;height:52px!important}:root body .znav.znav.znav.znav.znav.znav a.on:not(.c)::after{bottom:7px}:root body .znav.znav.znav.znav.znav.znav{background:rgba(255,255,255,.72)!important;backdrop-filter:blur(22px) saturate(1.8)!important;-webkit-backdrop-filter:blur(22px) saturate(1.8)!important;border:1px solid rgba(255,255,255,.85)!important;box-shadow:0 14px 30px -10px rgba(11,61,92,.3),inset 0 1px 0 rgba(255,255,255,.9)!important}:root body .znav.znav.znav.znav.znav.znav a.c b,:root body .znav.znav.znav.znav.znav.znav a.c.on b{width:46px!important;height:46px!important;border-radius:15px!important;margin-top:0!important}:root body .znav.znav.znav.znav.znav.znav a.c .zsi{width:22px!important;height:22px!important}:root body .znav.znav.znav.znav.znav.znav a.c b,:root body .znav.znav.znav.znav.znav.znav a.c.on b{width:40px!important;height:40px!important;border-radius:13px!important}:root body .znav.znav.znav.znav.znav.znav a.c .zsi{width:19px!important;height:19px!important}:root body .znav.znav.znav.znav.znav.znav.znav a .zsi.zk{width:28px!important;height:28px!important}:root body .znav.znav.znav.znav.znav.znav.znav a:not(.c) b{width:40px!important;height:40px!important;filter:drop-shadow(0 3px 2px rgba(11,61,92,.16))!important}:root body .znav.znav.znav.znav.znav.znav.znav .zk .m{fill:url(#zgI)!important}:root body .znav.znav.znav.znav.znav.znav.znav .zk .m.l{fill:url(#zgL)!important}:root body .znav.znav.znav.znav.znav.znav.znav .zk .h{fill:url(#zgH)!important}:root body .znav.znav.znav.znav.znav.znav.znav .zk .d{fill:#fff!important;opacity:.9}:root body .znav.znav.znav.znav.znav.znav.znav a.on .zk .m{fill:url(#zgA)!important}:root body .znav.znav.znav.znav.znav.znav.znav a.on .zk .m.l{fill:url(#zgA2)!important}:root body .znav.znav.znav.znav.znav.znav.znav a.on:not(.c) b{filter:drop-shadow(0 5px 7px rgba(14,73,181,.45))!important}:root body .znav.znav.znav.znav.znav.znav.znav a.on:not(.c)::after{display:none!important}:root body .znav.znav.znav.znav.znav.znav.znav .zdv{width:28px!important;height:28px!important;background:linear-gradient(180deg,#CBD6E0,#8193A5)!important}:root body .znav.znav.znav.znav.znav.znav.znav a.on .zdv{background:linear-gradient(180deg,#5BB8EE,#0E49B5)!important}:root body .znav.znav.znav.znav.znav.znav.znav a.c b,:root body .znav.znav.znav.znav.znav.znav.znav a.c.on b{width:44px!important;height:44px!important;border-radius:50%!important;background:radial-gradient(circle at 35% 25%,#7CC8F5 0%,#1E90CF 38%,#0E49B5 100%)!important;border:2px solid rgba(255,255,255,.9)!important;box-shadow:0 10px 22px -4px rgba(14,73,181,.6),0 0 0 4px rgba(147,197,253,.3)!important;filter:none!important}:root body .znav.znav.znav.znav.znav.znav.znav a.c .zsi{width:21px!important;height:21px!important;filter:drop-shadow(0 1px 1px rgba(0,0,0,.2))}:root body .znav.znav.znav.znav.znav.znav.znav a.on:not(.c) b{background:radial-gradient(circle,rgba(147,197,253,.55) 0%,rgba(147,197,253,0) 70%)!important;border-radius:50%!important;width:46px!important;height:46px!important}:root body .znav.znav.znav.znav.znav.znav.znav a.c b,:root body .znav.znav.znav.znav.znav.znav.znav a.c.on b{border:0!important;background:linear-gradient(160deg,#5BB8EE,#1380B8 45%,#0E49B5)!important;box-shadow:0 8px 18px -2px rgba(14,73,181,.55),0 0 18px rgba(30,144,207,.45),inset 0 2px 3px rgba(255,255,255,.45)!important}:root body .znav.znav.znav.znav.znav.znav.znav a.on:not(.c) b{background:none!important}:root body .znav.znav.znav.znav.znav.znav.znav .zk .pw{fill:#fff!important}:root body .znav.znav.znav.znav.znav.znav.znav a.c .zsi{width:23px!important;height:23px!important}:root body .znav.znav.znav.znav.znav.znav.znav a.c b,:root body .znav.znav.znav.znav.znav.znav.znav a.c.on b{width:46px!important;height:46px!important}:root body .znav.znav.znav.znav.znav.znav.znav a.c b,:root body .znav.znav.znav.znav.znav.znav.znav a.c.on b{width:40px!important;height:40px!important;border-radius:15px!important;border:0!important;background:linear-gradient(180deg,#2A78D8,#0E49B5)!important;box-shadow:0 8px 22px -2px rgba(14,73,181,.5),0 0 14px rgba(42,120,216,.35),inset 0 1px 1px rgba(255,255,255,.25)!important}:root body .znav.znav.znav.znav.znav.znav.znav a.c .zsi{width:19px!important;height:19px!important}", "defs": "<svg width=\"0\" height=\"0\" style=\"position:absolute\"><defs><linearGradient id=\"zgI\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#CBD6E0\"/><stop offset=\"1\" stop-color=\"#8193A5\"/></linearGradient><linearGradient id=\"zgA\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#4DB3EA\"/><stop offset=\"1\" stop-color=\"#1380B8\"/></linearGradient><linearGradient id=\"zgH\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".75\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"zgL\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#E6EDF3\"/><stop offset=\"1\" stop-color=\"#A9B8C6\"/></linearGradient><linearGradient id=\"zgA2\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#93C5FD\"/><stop offset=\"1\" stop-color=\"#3B8FE0\"/></linearGradient><linearGradient id=\"zgS\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#E9EEF3\"/><stop offset=\"1\" stop-color=\"#93A4B4\"/></linearGradient><linearGradient id=\"zgH2\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".95\"/><stop offset=\".45\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs></svg>", "home": "<svg class=\"zsi zk\" viewBox=\"0 0 24 24\"><path class=\"m\" d=\"M12 2.6c.5 0 1 .2 1.4.5l6.6 5.2c.6.5 1 1.2 1 2V18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-7.7c0-.8.4-1.5 1-2l6.6-5.2c.4-.3.9-.5 1.4-.5z\"/><path class=\"h\" d=\"M12 2.6c.5 0 1 .2 1.4.5l6.6 5.2c.6.5 1 1.2 1 2V18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-7.7c0-.8.4-1.5 1-2l6.6-5.2c.4-.3.9-.5 1.4-.5z\"/><path d=\"M9 15.2q3 2.6 6 0\" style=\"fill:none!important;stroke:#fff;stroke-width:1.9;stroke-linecap:round\"/></svg>", "info": "<svg class=\"zsi zk\" viewBox=\"0 0 24 24\"><path class=\"m\" d=\"M16.75 4c1.2 0 2.17.93 2.24 2.1l.01.15V17.5a.5.5 0 0 0 1 .09V7.01c1.07.12 1.92 1 2 2.08v7.66a3.25 3.25 0 0 1-3.07 3.24l-.18.01H5.25a3.25 3.25 0 0 1-3.24-3.07L2 16.75V6.250c0-1.2.93-2.17 2.1-2.24L4.25 4zm-7.5 7h-3.5a.75.75 0 0 0-.75.75v3.5c0 .41.33.75.75.75h3.5c.41 0 .75-.34.75-.75v-3.5a.75.75 0 0 0-.75-.75m6 3.5h-2.6a.75.75 0 0 0 .1 1.5h2.6a.75.75 0 0 0-.1-1.5m-6.75-2v2h-2v-2zm6.75-1.5h-2.5l-.1.01a.75.75 0 0 0 .1 1.5l2.5-.01h.1a.75.75 0 0 0-.1-1.5m0-3.5h-9.5l-.1.01a.75.75 0 0 0 .1 1.5h9.5l.1-.01a.75.75 0 0 0-.1-1.5\"/></svg>", "me": "<svg class=\"zsi zk\" viewBox=\"0 0 24 24\"><rect class=\"m\" x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"6.5\"/><rect class=\"h\" x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"6.5\"/><circle cx=\"12\" cy=\"10\" r=\"3.1\" style=\"fill:#fff!important;opacity:.95\"/><path d=\"M6.4 21c.4-3.2 2.7-5.4 5.6-5.4s5.2 2.2 5.6 5.4z\" style=\"fill:#fff!important;opacity:.95\"/></svg>", "prime": "<svg class=\"zsi zk\" viewBox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\" style=\"fill:none!important;stroke:#fff;stroke-width:3.2;stroke-linecap:round\"/></svg>"};
    ["home", "info", "prime", "me"].forEach(function (t) { var b = nav.querySelector('a[data-t="' + t + '"] b'); if (b) b.innerHTML = N2[t]; });
    var s2 = document.createElement("style"); s2.textContent = N2.css; nav.appendChild(s2); nav.insertAdjacentHTML("beforeend", N2.defs);
    /* fast tap: act on finger-up so one tap always works (also while the page is still scrolling) */
    var zpd = null;
    nav.addEventListener("pointerdown", function (e) { var a = e.target.closest && e.target.closest("a"); zpd = a ? { a: a, x: e.clientX, y: e.clientY } : null; }, { passive: true });
    nav.addEventListener("pointercancel", function () { zpd = null; }, { passive: true });
    nav.addEventListener("pointerup", function (e) { var d = zpd; zpd = null; if (!d || Math.abs(e.clientX - d.x) > 14 || Math.abs(e.clientY - d.y) > 14) return; nav._zt = Date.now(); d.a.click(); });
    nav.addEventListener("click", function (e) { if (e.isTrusted && Date.now() - (nav._zt || 0) < 700) { e.preventDefault(); e.stopImmediatePropagation(); } }, true); }
  var zbk = document.createElement("style"); zbk.textContent = "html body .w2-hd .x0,html body .w2-hd .x1,html body .mh>.bk,html body .zhx .zx,html body .zg-hd .x{left:14px!important;right:auto!important;top:14px!important;width:34px!important;height:34px!important;border-radius:50%!important;border:0!important;background:rgba(11,61,92,.55)!important;font-size:0!important;color:transparent!important}html body .w2-hd .x0::before,html body .w2-hd .x1::before,html body .mh>.bk::before,html body .zhx .zx::before,html body .zg-hd .x::before{content:\"\u2039\";position:absolute;inset:0;color:#fff;font:700 26px/36px Inter,sans-serif;text-align:center}html body .zsecx:not(.zrvl),html body .mh>.lsw{display:none!important}html body .zg-hd .x{display:block!important;position:absolute!important}"; document.head.appendChild(zbk);
  var zfi = document.createElement("style"); zfi.textContent = "html body .zpg img,html body .zs-tc img,html body img.zhimg,html body #zpv .hh img{object-fit:cover!important}html.zapp .zprog{display:none!important}html.zapp body #zabout#zabout{padding-top:9px!important}html.zapp body .zth.zth{margin-top:-22px!important}html.zapp body #top.main#top,html.zapp body header.zmh.zmh.zmh{position:sticky!important;top:0!important;margin:0!important;border-radius:0 0 22px 22px!important;background:#fff!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border:0!important;box-shadow:0 6px 14px -12px rgba(11,61,92,.35)!important;max-width:none!important;width:auto!important}html.zapp body :not(#_z) h2.zh2.zh2.zh2.zh2,html.zapp body .zview .zsh.zsh.zsh,html.zapp body .zsoonh.zsoonh.zsoonh,html.zapp body .fsec[id^=sec-] h2.h.h.h{font-size:19.6px!important;font-weight:600!important;line-height:1.3!important;letter-spacing:0!important}"; document.head.appendChild(zfi);
  /* top bar turns into blue glass when the page is scrolled */
  var ZSCB = false; /* true = old solid-blue scrolled bar with white logo (15 Dec) */
  var ZSC_BLUE = "html.zapp.zscr body #top.main#top,html.zapp.zscr body header.zmh.zmh.zmh{background:rgba(19,128,184,.86)!important;-webkit-backdrop-filter:blur(16px) saturate(1.5)!important;backdrop-filter:blur(16px) saturate(1.5)!important;box-shadow:0 8px 18px -12px rgba(11,61,92,.55),inset 0 -1px 0 rgba(255,255,255,.22)!important}html.zapp.zscr body #top.main#top,html.zapp.zscr body header.zmh.zmh.zmh{background:rgba(19,128,184,.97)!important;-webkit-backdrop-filter:blur(14px)!important;backdrop-filter:blur(14px)!important;box-shadow:0 8px 18px -12px rgba(11,61,92,.55)!important;transition:background .25s}html.zapp.zscr body #top .logo,html.zapp.zscr body header.zmh .logo,html.zapp.zscr body header.zmh .zmh-logo{filter:none!important;background-image:url(/img/logo-white.webp?v=3)!important;background-color:transparent!important;transform:scale(.88);transform-origin:left center}html.zapp.zscr body #top .burger,html.zapp.zscr body header.zmh .burger,html.zapp.zscr body header.zmh .zmh-bg{background:#fff!important}html.zapp.zscr body #top .burger span,html.zapp.zscr body header.zmh .burger span,html.zapp.zscr body header.zmh .zmh-bg span{background:#1380b8!important}html.zapp.zscr body #top .zlg,html.zapp.zscr body header.zmh .zlg{background:rgba(255,255,255,.18)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35)!important}html.zapp.zscr body .zlg span{color:#fff!important}html.zapp.zscr body .zlg span.on{color:#1380b8!important}html.zapp.zscr .zlg:after{background:#fff!important;box-shadow:0 2px 6px rgba(0,0,0,.18)!important}html.zapp.zscr body .zbellh,html.zapp.zscr body .zbell{color:#fff!important}";
  var zsc = document.createElement("style"); zsc.textContent = "/*zcnt*/html.zapp:not(#_a):not(#_b) body .z3cs .z3n{top:-5px!important;right:-9px!important;min-width:15px!important;height:15px!important;padding:0 3px!important;font-size:9px!important;border-width:1.5px!important;box-shadow:0 2px 4px -1px rgba(0,0,0,.25)!important}html.zapp:not(#_a):not(#_b) body .z3cs .z3c{padding-top:10px!important}/*zpgt-start*/html.zapp:not(#_a):not(#_b) body :is(.zth h2,.w2-hd h2,.mh h2){font-size:20.8px!important;font-weight:700!important}html.zapp:not(#_a):not(#_b) body :is(.zth p,.w2-hd p,.mh p){font-size:12px!important;font-weight:500!important}html.zapp:not(#_a):not(#_b) body :is(h3.z3ti,.zs-tc>b,button.zs-tc b,.zs-ad b,span>b.zsadb,#zlib .in h4,.zpk-im h3,.zshr>b,#zmed .tb2 b,#zmed button>b,#zv-me2 button>b,#zv-me2 span>b){font-size:13.5px!important;font-weight:700!important}html.zapp:not(#_a):not(#_b) body :is(.zs-sec>b span,.zbt,.mhr h3){font-size:15px!important;font-weight:700!important}html.zapp:not(#_a):not(#_b) body :is(.zsc .z3h,.zs-tc small,.zs-ad small,.zs-sec small,#zlib .au,#zlib div.nt,#zlib .soon,.zshr small,#zmed button>small,#zmed .mhr p,#zmed .ntb p,#zmed p.pv,p.zpvn,#zv-me2 button>small,#zv-me2 span>small){font-size:11px!important;font-weight:500!important}html.zapp:not(#_a):not(#_b) body :is(.zs-tc em,.zs-ad em,#zlib button.rq,.zpk-more span,.zrl){font-size:12px!important;font-weight:800!important}html.zapp:not(#_a):not(#_b) body :is(#zmed .tb>button,#zmed .zbyn>button,#zmed .zbu,#zlib button.dd,#zlib button.sg,#zmed .lb,#zmed button.t){font-size:12px!important}html.zapp:not(#_a):not(#_b) body :is(#zlib .tg span){font-size:10px!important}html.zapp:not(#_a):not(#_b) body :is(button.go,button.sgb,.zshb){font-size:14px!important;font-weight:700!important}/*zpgt-end*/html.zapp body #zprime2#zprime2#zprime2{padding-top:24px!important}@keyframes zring{0%{box-shadow:0 0 0 0 rgba(19,128,184,.5)}70%{box-shadow:0 0 0 7px rgba(19,128,184,0)}100%{box-shadow:0 0 0 0 rgba(19,128,184,0)}}@keyframes zdot{0%,100%{background-size:100% 100%}50%{background-size:135% 135%}}html.zapp body .tag.tag::before,html.zapp body .zt1.zt1::before,html.zapp body>section:not(#centre-info) .wrap>.tag.tag::before,html.zapp #about .zabh .tag.tag::before,html.zapp body .zu-h.zu-h .zu-live.zu-live{animation:zring 2.4s ease-out infinite,zdot 2.4s ease-in-out infinite!important;background-position:center!important;background-repeat:no-repeat!important}@media (prefers-reduced-motion:reduce){html.zapp body .tag.tag::before,html.zapp body .zu-h.zu-h .zu-live.zu-live{animation:none!important}}html.zapp body .zu-h.zu-h .zu-live.zu-live{width:14px!important;height:14px!important;border-width:1.4px!important;background:radial-gradient(circle,#1380b8 0 2.6px,transparent 3.1px)!important}html.zapp body .tag.tag::before,html.zapp body .zt1.zt1::before,html.zapp body>section:not(#centre-info) .wrap>.tag.tag::before,html.zapp #about .zabh .tag.tag::before{width:14px!important;height:14px!important;border-width:1.4px!important;background:radial-gradient(circle,#1380b8 0 2.6px,transparent 3.1px)!important}html.zapp body>section:not(#centre-info) .wrap>.tag.tag,html.zapp #about .zabh .tag.tag{margin-bottom:1px!important;gap:.45rem!important}html.zapp body .zpg.zpg.zpg>button>b{font-size:12px!important;width:min-content!important;max-width:calc(100% - 44px)!important;box-sizing:content-box!important}html.zapp body .zpg.zpg.zpg>button{background:linear-gradient(180deg,#fff 55%,#e6f2fb)!important;border:1px solid #dfecf6!important;box-shadow:0 12px 26px -14px rgba(11,61,92,.38)!important}html.zapp body #top.main#top#top .wrap{padding-top:11px!important;padding-bottom:9px!important}html.zapp body header.zmh.zmh.zmh .zmh-w{padding-top:11px!important;padding-bottom:9px!important}:root body .znav.znav.znav.znav.znav.znav.znav.znav a.c b,:root body .znav.znav.znav.znav.znav.znav.znav.znav a.c.on b{background:linear-gradient(180deg,#2196D0,#1380B8)!important;box-shadow:0 8px 20px -4px rgba(19,128,184,.55),0 0 14px rgba(19,128,184,.3),inset 0 1px 1px rgba(255,255,255,.3)!important}:root body .znav.znav.znav.znav.znav.znav.znav.znav a.on:not(.c) b{filter:drop-shadow(0 5px 7px rgba(19,128,184,.45))!important}:root body .znav.znav.znav.znav.znav.znav.znav.znav a.on .zdv{background:linear-gradient(180deg,#4DB3EA,#1380B8)!important}" + (ZSCB ? ZSC_BLUE : "html.zapp.zscr body #top.main#top,html.zapp.zscr body header.zmh.zmh.zmh{background:rgba(255,255,255,.58)!important;-webkit-backdrop-filter:blur(18px) saturate(1.8)!important;backdrop-filter:blur(18px) saturate(1.8)!important;box-shadow:0 8px 20px -14px rgba(11,61,92,.35),inset 0 0 0 1px rgba(11,61,92,.09)!important;transition:background .25s}") + ""; document.head.appendChild(zsc);
  (function () { var on = false; function f() { var v = (window.scrollY || 0) > 10; if (v !== on) { on = v; document.documentElement.classList.toggle("zscr", v); } } addEventListener("scroll", f, { passive: true }); f(); })();
  /* notification bell in the top bar: lists every update ZEST has sent (each published post sends a phone notification) */
  (function () {
    var ZNB = false; /* header bell switched off (user, 15 Dec); the list itself opens from the Me tab */
    var K = "zestNotifSeen", LB = { program: [T("ZEST പ്രോഗ്രാം", "ZEST Program"), "#1380b8", '<path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/>'], info: [T("അറിയിപ്പ്", "Info Centre"), "#0e49b5", '<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 9a3 3 0 0 1 0 6M18 6a7 7 0 0 1 0 12"/>'], job: [T("ജോലി ഒഴിവ്", "Job Update"), "#c97a00", '<path d="M9 6V4h6v2M4 7h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM3 12h18"/>'] };
    var css = '.znb{position:relative;display:grid;place-items:center;flex:none;width:30px;height:32px;margin:0 2px;border:0;border-radius:50%;background:transparent;color:#1380b8;cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent}.znb svg{width:24px;height:24px;fill:currentColor;stroke:none}.znb i{position:absolute;top:3px;right:3px;width:9px;height:9px;border-radius:50%;background:#ed0101;box-shadow:0 0 0 2px #fff;display:none;font-size:0}.znb i.on{display:block}html.zapp.zscr .znb{background:transparent!important;color:#fff!important;box-shadow:none!important}html.zapp.zscr .znb i{box-shadow:0 0 0 2px #1a6fc6}html.zapp #top .wrap>.zlg,html.zapp header.zmh .zmh-w>.zlg{margin-left:auto!important}html.zapp #top .wrap>.znb,html.zapp header.zmh .zmh-w>.znb{margin:0 0 0 -2px!important;width:28px!important}html.zapp #top .wrap>.znb~.burger,html.zapp header.zmh .zmh-w>.znb~.burger,html.zapp header.zmh .zmh-w>.znb~.zmh-bg{margin-left:0!important}' +
      '#znl{position:fixed;inset:0;z-index:2147483600;background:#f3f6f9;overflow:auto;-webkit-overflow-scrolling:touch;font-family:Inter,"Noto Sans Malayalam",sans-serif;animation:znlIn .25s ease}@keyframes znlIn{from{transform:translateX(30px);opacity:0}to{transform:none;opacity:1}}' +
      '#znl .hd{position:relative;padding:calc(64px + env(safe-area-inset-top)) 20px 22px;background:linear-gradient(135deg,#1e90cf,#0e49b5);border-radius:0 0 28px 28px;color:#fff}#znl .hd h2{margin:0;font:800 24px/1.2 Inter,"Noto Sans Malayalam",sans-serif}#znl .hd p{margin:6px 0 0;font:600 13px/1.4 Inter,"Noto Sans Malayalam",sans-serif;opacity:.85}' +
      '#znl .bk{position:absolute;left:14px;top:calc(14px + env(safe-area-inset-top));width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.2);color:#fff;font:700 26px/36px Inter,sans-serif;cursor:pointer;padding:0}' +
      '#znl .ls{padding:14px 14px 40px;display:grid;gap:10px}#znl .it{display:flex;align-items:flex-start;gap:12px;width:100%;text-align:left;border:0;background:#fff;border-radius:18px;padding:14px;box-shadow:0 6px 16px -12px rgba(11,61,92,.45);cursor:pointer;position:relative}' +
      '#znl .it .ik{flex:none;width:40px;height:40px;border-radius:13px;display:grid;place-items:center;color:#fff}#znl .it .ik svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
      '#znl .it b{display:block;font:700 14.5px/1.4 Inter,"Noto Sans Malayalam",sans-serif;color:#0b2a3d}#znl .it small{display:block;margin-top:4px;font:600 11.5px/1.3 Inter,"Noto Sans Malayalam",sans-serif;color:#6b8296}#znl .it.nw:after{content:"";position:absolute;top:14px;right:14px;width:9px;height:9px;border-radius:50%;background:#ed0101}#znl .em{padding:40px 10px;text-align:center;color:#6b8296;font:600 14px Inter,"Noto Sans Malayalam",sans-serif}';
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    function seen() { try { return +localStorage.getItem(K) || 0; } catch (e) { return 0; } }
    function setSeen(t) { try { localStorage.setItem(K, String(t)); } catch (e) {} }
    var cache = null;
    function rows(cb) {
      if (cache) return cb(cache);
      fetch("https://zestforpeace.com/data/posts.json?m=" + Math.floor(Date.now() / 60000), { credentials: "omit" }).then(function (r) { return r.json(); }).then(function (j) {
        cache = (j.rows || []).filter(function (p) { return p.published !== false && LB[p.kind]; }).sort(function (a, b) { return Date.parse(b.created_at) - Date.parse(a.created_at); }); cb(cache);
      }).catch(function () { cb([]); });
    }
    function title(b) { return (String(b || "").split(/\n/).map(function (x) { return x.replace(/[*_~]/g, "").trim(); }).filter(Boolean)[0] || "ZEST").slice(0, 140); }
    function ago(d) { var t = Date.parse(d), n = Math.floor((Date.now() - t) / 864e5); if (n <= 0) return T("ഇന്ന്", "Today"); if (n === 1) return T("ഇന്നലെ", "Yesterday"); if (n < 7) return n + T(" ദിവസം മുമ്പ്", " days ago"); var x = new Date(t); return x.getDate() + "/" + (x.getMonth() + 1) + "/" + x.getFullYear(); }
    function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
    function badge() { rows(function (r) { var s = seen(); if (!s && r.length) { setSeen(Date.parse(r[0].created_at)); s = seen(); } var c = r.filter(function (p) { return Date.parse(p.created_at) > s; }).length; document.querySelectorAll(".znb i").forEach(function (i) { i.textContent = c > 9 ? "9+" : c; i.classList.toggle("on", c > 0); }); }); }
    function open() {
      if (document.getElementById("znl")) return;
      var s0 = seen(), w = document.createElement("div"); w.id = "znl"; w.setAttribute("data-noi18n", "");
      w.innerHTML = '<div class="hd"><button type="button" class="bk" aria-label="Back">‹</button><h2>' + T("അറിയിപ്പുകൾ", "Notifications") + '</h2><p>' + T("ZEST പങ്കുവെച്ച എല്ലാ അറിയിപ്പുകളും", "Every update ZEST has shared") + '</p></div><div class="ls"><div class="em">' + T("ലോഡ് ചെയ്യുന്നു…", "Loading…") + '</div></div>';
      document.body.appendChild(w);
      function close() { var x = document.getElementById("znl"); if (x) x.remove(); removeEventListener("popstate", onPop); }
      function onPop() { close(); }
      try { history.pushState({ znl: 1 }, ""); } catch (e) {}
      addEventListener("popstate", onPop);
      w.querySelector(".bk").onclick = function () { if (history.state && history.state.znl) history.back(); else close(); };
      rows(function (r) {
        var ls = w.querySelector(".ls");
        if (!r.length) { ls.innerHTML = '<div class="em">' + T("ഇതുവരെ അറിയിപ്പുകൾ ഇല്ല", "No notifications yet") + '</div>'; return; }
        ls.innerHTML = r.map(function (p) { var L = LB[p.kind]; return '<button type="button" class="it' + (Date.parse(p.created_at) > s0 ? " nw" : "") + '" data-id="' + esc(p.id) + '" data-k="' + esc(p.kind) + '"><span class="ik" style="background:' + L[1] + '"><svg viewBox="0 0 24 24">' + L[2] + '</svg></span><span><b>' + esc(title(p.body)) + '</b><small>' + L[0] + " · " + ago(p.created_at) + '</small></span></button>'; }).join("");
        ls.querySelectorAll(".it").forEach(function (b) { b.onclick = function () { location.href = "/?p=" + encodeURIComponent(b.dataset.id) + "#ci-" + b.dataset.k; }; });
        setSeen(Date.parse(r[0].created_at)); badge();
      });
    }
    function add() {
      if (!ZNB) return;
      var hs = [document.querySelector("#top .wrap"), document.querySelector("header.zmh .zmh-w")];
      hs.forEach(function (h) { if (!h) return;
        var b = h.querySelector(".znb"), lg = h.querySelector(".zlg");
        if (b) { if (lg && lg.parentNode === h && lg.nextElementSibling !== b) lg.after(b); return; }
        b = document.createElement("button"); b.type = "button"; b.className = "znb"; b.setAttribute("aria-label", T("അറിയിപ്പുകൾ", "Notifications"));
        b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 2a1.6 1.6 0 0 0-1.6 1.6v.5A6.5 6.5 0 0 0 5.5 10.5v4.2l-1.7 2.1A1 1 0 0 0 4.6 18.4h14.8a1 1 0 0 0 .8-1.6l-1.7-2.1v-4.2a6.5 6.5 0 0 0-4.9-6.4v-.5A1.6 1.6 0 0 0 12 2zM9.4 19.6a2.6 2.6 0 0 0 5.2 0z"/></svg><i></i>'; b.onclick = open;
        var bg = h.querySelector(".burger,.zmh-bg");
        if (lg && lg.parentNode === h) lg.after(b); else if (bg && bg.parentNode === h) h.insertBefore(b, bg); else h.appendChild(b); });
      badge();
    }
    window.zOpenNotifs = open;
    add(); [300, 800, 1500, 2500, 4000].forEach(function (t) { setTimeout(add, t); });
    document.addEventListener("visibilitychange", function () { if (!document.hidden) { cache = null; badge(); } });
  })();
  function mark(t) { nav.querySelectorAll("a").forEach(function (a) { a.classList.toggle("on", a.dataset.t === t); }); }

  function hero(img, t, s, id) { return '<div class="zth"' + (id ? ' id="' + id + '"' : '') + ' data-noi18n>' + (img ? '<img src="' + img + '" alt="">' : '') + '<h2>' + t + '</h2><p>' + s + '</p></div>'; }
  function bell(hd) {
    if (!hd || hd.querySelector(".zbellh")) return;
    var a = document.createElement("a"); a.className = "zbellh"; a.href = "/centreinfo/"; a.setAttribute("aria-label", T("അറിയിപ്പുകൾ", "Updates")); a.innerHTML = ic("bell");
    var b = hd.querySelector(".burger,#bg,button:last-of-type"); if (b && b.parentNode) b.parentNode.insertBefore(a, b); else hd.appendChild(a);
  }

  /* "What else should we add?" suggestion box – reused on Home, Updates and PRIME */
  function sgBox(tag) {
    var w = document.createElement("div"); w.className = "zsg"; w.setAttribute("data-noi18n", "");
    w.innerHTML = '<div class="zsg-h"><i>💡</i><span><b>' + T("ഇനി എന്തൊക്കെ വേണം?", "What else should we add?") + '</b><small>' + T("പുതിയ ഫീച്ചർ നിർദ്ദേശിക്കാം", "Suggest a new feature") + '</small></span></div>' +
      '<textarea rows="3" placeholder="' + T("നിങ്ങളുടെ ആശയം ഇവിടെ എഴുതൂ…", "Type your idea…") + '"></textarea><button type="button">' + T("സബ്മിറ്റ്", "Submit") + '</button>';
    w.querySelector("button").onclick = function () {
      var ta = w.querySelector("textarea"), v = ta.value.trim();
      if (!v) { ta.focus(); ta.classList.add("err"); setTimeout(function () { ta.classList.remove("err"); }, 900); return; }
      zWho(T("💡 " + tag + " – നിർദ്ദേശം", "💡 " + tag + " – Suggestion"), v);
    };
    return w;
  }
  function ready(fn) { if (document.readyState !== "loading") setTimeout(fn, 0); else document.addEventListener("DOMContentLoaded", fn); }
  /* updates reach phones even when the app is only resumed (not fully closed):
     check for a new version on resume; when one is installed, reload the next time the app comes back to the screen */
  (function () {
    if (!("serviceWorker" in navigator)) return;
    var fresh = false, hiddenAt = 0, had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", function () { if (had) fresh = true; had = true; });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { hiddenAt = Date.now(); return; }
      if (fresh) { location.reload(); return; }
      if (hiddenAt && Date.now() - hiddenAt > 5 * 60 * 1000) navigator.serviceWorker.getRegistration().then(function (r) { if (r) r.update(); }).catch(function () {});
    });
  })();
  ready(function () {
    document.body.appendChild(nav);
    if (CI) {
      var hd = document.querySelector("header.zmh"); if (hd) { hd.insertAdjacentHTML("afterend", hero("/img/photo/info.webp?v=1", T("ZEST ബുള്ളറ്റിൻ", "ZEST Bulletin"), T("പരിപാടികൾ, അറിയിപ്പുകൾ, ജോലി ഒഴിവുകൾ", "Programs, announcements and job updates"))); bell(hd.querySelector(".wrap") || hd); }
      var cf = document.querySelector("footer.addr"), cw = document.createElement("div"); cw.className = "zsgw"; cw.appendChild(sgBox(T("അറിയിപ്പ് പേജ്", "Updates page")));
      if (cf) cf.before(cw); else document.body.appendChild(cw);
      mark("info"); return;
    }
    home();
  });
  ready(function () {
    /* bulletin cards (home + bulletin page): tidy footer, labels, WhatsApp for every card */
    (function () {
      var WAS = '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.2Z"/></svg>';
      function clr(el) { if (!el) return; el.setAttribute("data-zfs", ""); [el].concat([].slice.call(el.querySelectorAll("*"))).forEach(function (x) { x.style && x.style.removeProperty("font-size"); }); }
      function fix() {
        document.querySelectorAll(".z3cs").forEach(clr);
        document.querySelectorAll(".z3k,.card.tk").forEach(function (c) {
          var row = c.querySelector(".z3row"), inn = c.querySelector(".z3in");
          if (!row && inn) { row = document.createElement("span"); row.className = "z3row"; var ti = inn.querySelector(".z3ti"); (ti || inn.lastChild).after(row); }
          clr(row); clr(c.querySelector(".z3dt"));
          var md = c.querySelector(".z3md"); if (md && !md.__z) { md.__z = 1; md.setAttribute("data-noi18n", ""); var tn = [].filter.call(md.childNodes, function (x) { return x.nodeType === 3 && x.textContent.trim(); })[0]; if (tn) tn.textContent = T("വിശദാംശങ്ങൾ", "Details") + " "; else if (!md.querySelector("svg")) md.textContent = T("വിശദാംശങ്ങൾ", "Details"); }
          if (row && !c.querySelector("[data-rem]")) { var sb = c.querySelector("[data-sh],[data-share]"), cid = sb && (sb.getAttribute("data-sh") || sb.getAttribute("data-share")), dtl = c.querySelector(".z3dl"), closed = /closed|completed/i.test(c.textContent) && dtl && !/post/i.test(dtl.textContent);
            if (cid && dtl && /post|പോസ്റ്റ്/i.test(dtl.textContent)) { var td = new Date(), tt = (c.querySelector(".z3ti") || {}).textContent || ""; var iso = td.getFullYear() + "-" + ("0" + (td.getMonth() + 1)).slice(-2) + "-" + ("0" + td.getDate()).slice(-2);
              var rb = document.createElement("span"); rb.className = "z3rm rmc"; rb.setAttribute("role", "button"); rb.tabIndex = 0; rb.setAttribute("data-rem", cid); rb.setAttribute("data-k", "later"); rb.setAttribute("data-d", iso); rb.setAttribute("data-t", tt.trim()); rb.textContent = "🔔 Remind me"; row.appendChild(rb); } }
          var dl = c.querySelector(".z3dl"); if (dl && !dl.__z) { dl.__z = 1; dl.setAttribute("data-noi18n", ""); if (/post|പോസ്റ്റ്/i.test(dl.textContent)) dl.innerHTML = "POST<br>DATE"; else if (/program|പരിപാടി|പ്രോഗ്രാം/i.test(dl.textContent)) dl.innerHTML = "PROGRAM<br>DATE"; else dl.innerHTML = "LAST<br>DATE"; }
          var ab = c.querySelector(".z3ab");
          if (ab && !ab.querySelector(".zw,.zenq")) {
            var sh = ab.querySelector("[data-sh],[data-share]"); if (!sh) return;
            if (sh.hasAttribute("data-sh")) ab.insertAdjacentHTML("afterbegin", '<span class="zw" role="button" tabindex="0" aria-label="WhatsApp" data-wa="' + sh.getAttribute("data-sh") + '">' + WAS + '</span>');
            else {
              var t = sh.getAttribute("data-t") || "", no = sh.getAttribute("data-no"), PR = { info: "info", program: "prgm", job: "job" }, kd = sh.getAttribute("data-kind");
              var link = no ? "https://zestforpeace.com/app/" + (PR[kd] || "info") + no : "https://zestforpeace.com/centreinfo/";
              var msg = T("ഹലോ ZEST സെന്റർ 👋", "Hello ZEST Centre 👋") + "\n\n📌 " + t + "\n\n" + T("ഈ ജോലിക്ക് അപേക്ഷിക്കാൻ സഹായിക്കാമോ?", "Can you help me apply for this job?") + "\n\n🔗 " + link;
              ab.insertAdjacentHTML("afterbegin", '<a class="zenq" aria-label="WhatsApp" href="https://wa.me/918848313837?text=' + encodeURIComponent(msg) + '" target="_blank" rel="noopener">' + WAS.replace("<svg ", '<svg fill="#fff" ') + '</a>');
            }
          }
        });
        if (CI) {
          var H = { "sec-week": T("ഈ ആഴ്ച", "This Week"), "sec-programs": T("ZEST പ്രോഗ്രാം", "Zest Programs"), "sec-info": T("പ്രധാന അറിയിപ്പ്", "Info Centre"), "sec-jobs": T("ജോലി ഒഴിവ്", "Job Updates") };
          Object.keys(H).forEach(function (id) { var h = document.querySelector("#" + id + " > h2.h"); if (h && h.textContent !== H[id]) { h.setAttribute("data-noi18n", ""); h.textContent = H[id]; } });
        }
      }
      if (ML) { var CL = { week: ["ഈ", "ആഴ്ച"], program: ["ZEST", "പ്രോഗ്രാം"], info: ["പ്രധാന", "അറിയിപ്പ്"], job: ["ജോലി", "ഒഴിവ്"] };
        setTimeout(function () { document.querySelectorAll(".z3c[data-k]").forEach(function (c) { var l = c.querySelector(".z3l"), v = CL[c.getAttribute("data-k")]; if (l && v) { l.setAttribute("data-noi18n", ""); l.innerHTML = v[0] + "<small>" + v[1] + "</small>"; } }); }, 50); }
      var ft; new MutationObserver(function () { clearTimeout(ft); ft = setTimeout(fix, 60); }).observe(document.body, { childList: true, subtree: true });
      fix();
    })();
  });

  function loadMed(cb) { if (window.ZestMed) return cb(); var s = document.createElement("script"); s.src = "/medical.js?v=32"; s.onload = cb; document.head.appendChild(s); }
  function loadLib(cb) { if (window.ZestLib) return cb(); var s = document.createElement("script"); s.src = "/library.js?v=27"; s.onload = cb; document.head.appendChild(s); }
  function clickHash(h) { var a = document.createElement("a"); a.href = h; a.style.display = "none"; document.body.appendChild(a); a.click(); a.remove(); }
  /* ask name / house / mobile before sending a suggestion (nothing is saved on the phone) */
  function zThanks(m) { var t = document.createElement("div"); t.textContent = m; t.style.cssText = "position:fixed;left:50%;bottom:90px;transform:translateX(-50%);max-width:88%;background:#0a3f66;color:#fff;padding:12px 18px;border-radius:14px;font:600 13px/1.4 Inter,'Noto Sans Malayalam',sans-serif;z-index:100000;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.25)"; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3200); }
  function zWho(head, text) {
    var F = 'Inter,"Noto Sans Malayalam",sans-serif';
    if (!document.getElementById("zwho-css")) { var c = document.createElement("style"); c.id = "zwho-css"; c.textContent =
      '.zwbg{position:fixed;inset:0;z-index:2147483640;background:rgba(10,30,45,.45);opacity:0;transition:opacity .25s}.zwbg.on{opacity:1}' +
      '.zwsh{position:fixed;left:0;right:0;bottom:0;z-index:2147483641;background:#fff;border-radius:24px 24px 0 0;padding:10px 18px calc(18px + env(safe-area-inset-bottom));font-family:' + F + ';transform:translateY(100%);transition:transform .3s cubic-bezier(.2,.8,.2,1);max-width:34rem;margin:0 auto}.zwsh.on{transform:none}' +
      '.zwsh .gr{width:40px;height:4px;border-radius:4px;background:#dbe4ec;margin:0 auto 14px}.zwsh h4{margin:0 0 4px;font:800 17px ' + F + ';color:#0b2540}.zwsh p{margin:0 0 14px;font:500 12.5px/1.5 ' + F + ';color:#6b7c8d}' +
      '.zwsh label{display:block;font:700 12.5px ' + F + ';color:#34495e;margin:10px 2px 6px}.zwsh label em{font-style:normal;color:#e2574c}.zwsh label small{font-weight:500;color:#9aa8b5}' +
      '.zwsh input{width:100%;box-sizing:border-box;border:1.5px solid #d6e0ea;border-radius:12px;padding:11px 12px;font:500 15px ' + F + ';color:#0b2540;background:#fbfcfd;outline:none}.zwsh input:focus{border-color:#1380b8;box-shadow:0 0 0 4px rgba(19,128,184,.12)}.zwsh input.inv{border-color:#e2574c;background:#fff6f5}' +
      '.zwsh select,.zwsh textarea{width:100%;box-sizing:border-box;border:1.5px solid #d6e0ea;border-radius:12px;padding:11px 12px;font:500 15px ' + F + ';color:#0b2540;background:#fbfcfd;outline:none}.zwsh select{appearance:none;-webkit-appearance:none;padding-right:38px;font-weight:700;background:#fbfcfd url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%231380b8\' stroke-width=\'2.8\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M6 9l6 6 6-6\'/%3E%3C/svg%3E") right 12px center/18px no-repeat}.zwsh textarea{resize:none}.zwsh select:focus,.zwsh textarea:focus{border-color:#1380b8;box-shadow:0 0 0 4px rgba(19,128,184,.12)}.zwsh textarea.inv{border-color:#e2574c;background:#fff6f5}.zwsh{max-height:92vh;overflow:auto}' +
      '.zwsh .go{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:16px;border:0;background:#25d366;color:#fff;padding:14px;border-radius:14px;font:800 15px ' + F + ';cursor:pointer}';
      document.head.appendChild(c); }
    var bg = document.createElement("div"); bg.className = "zwbg";
    var sh = document.createElement("div"); sh.className = "zwsh"; sh.setAttribute("data-noi18n", "");
    var sug = head.indexOf("💡") === 0 || /Idea|ആശയം/.test(head), TP = [
      ["ZEST PRIME / " + T("ഹോം", "Home"), /PRIME|ഹോം|Home/i], [T("സ്റ്റുഡന്റ്സ് കോർണർ", "Students Corner"), /Students|സ്റ്റുഡന്റ്സ്/i], [T("ലൈബ്രറി", "Library"), /Library|ലൈബ്രറി/i],
      [T("ബ്ലഡ് ബാങ്ക്", "Blood Bank"), /Blood|ബ്ലഡ്/i], [T("മെഡിക്കൽ സപ്പോർട്ട്", "Medical Support"), /Medical|മെഡിക്കൽ/i], [T("റിവിഷൻ പ്ലാനർ", "Revision Planner"), /Revision|റിവിഷൻ/i],
      [T("പോക്കറ്റ് മണി", "Pocket Money"), /Pocket|പോക്കറ്റ്/i], [T("പ്രവാസി കണക്ട്", "Pravasi Connect"), /Pravasi|പ്രവാസി/i], [T("ചലഞ്ച് & വിൻ", "Challenge & Win"), /Challenge|ചലഞ്ച്/i], [T("ZEST Ai", "ZEST Ai"), /ZEST Ai/i],
      [T("അറിയിപ്പുകൾ", "Notifications"), /Updates|അറിയിപ്പ്/i], [T("ആപ്പ് / ഡിസൈൻ", "App / Design"), /^$/], [T("മറ്റുള്ളവ", "Other"), /^$/]], tsel = TP.length - 1;
    if (sug) { for (var ti = 0; ti < TP.length - 2; ti++) if (TP[ti][1].test(head)) { tsel = ti; break; } if (tsel === TP.length - 1 && /Home|ഹോം/.test(head)) tsel = 0; }
    var sugH = sug ? '<label>' + T("വിഷയം", "Topic") + ' <em>*</em></label><select class="wt">' + TP.map(function (x, i) { return '<option value="' + i + '"' + (i === tsel ? " selected" : "") + '>' + x[0] + '</option>'; }).join("") + '</select>' +
      '<label>' + T("നിങ്ങളുടെ നിർദ്ദേശം", "Your suggestion") + ' <em>*</em></label><textarea class="wm" rows="3">' + String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;") + '</textarea>' : "";
    sh.innerHTML = '<div class="gr"></div><h4>' + (sug ? T("നിർദ്ദേശം / അഭിപ്രായം", "Suggestion / Feedback") : T("നിങ്ങളുടെ വിവരങ്ങൾ", "Your details")) + '</h4><p>' + (sug ? T("വിഷയം തിരഞ്ഞെടുത്ത് അയക്കൂ.", "Pick a topic and send it to us.") : T("ആരാണ് അയക്കുന്നത് എന്ന് അറിയാൻ മാത്രം.", "Just so we know who sent it.")) + '</p>' + sugH +
      '<label>' + T("പേര്", "Name") + ' <em>*</em></label><input class="w1" autocomplete="name">' +
      '<label>' + T("വീട്ടുപേര്", "House name") + ' <small>(' + T("നിർബന്ധമില്ല", "optional") + ')</small></label><input class="w2">' +
      '<label>' + T("മൊബൈൽ നമ്പർ", "Mobile number") + ' <em>*</em></label><input class="w3" type="tel" inputmode="tel" autocomplete="tel">' +
      (window.zConsent ? zConsent.box(ML ? "ml" : "en") : '') + '<button type="button" class="go">' + T("സബ്മിറ്റ്", "Submit") + '</button>';
    document.body.appendChild(bg); document.body.appendChild(sh);
    requestAnimationFrame(function () { bg.classList.add("on"); sh.classList.add("on"); });
    function shut() { bg.classList.remove("on"); sh.classList.remove("on"); setTimeout(function () { bg.remove(); sh.remove(); }, 300); }
    bg.onclick = shut;
    sh.querySelectorAll("input").forEach(function (x) { x.oninput = function () { x.classList.remove("inv"); }; });
    sh.querySelector(".go").onclick = function () {
      var a = sh.querySelector(".w1"), h = sh.querySelector(".w2"), m = sh.querySelector(".w3"), nm = a.value.trim(), hs = h.value.trim(), mb = m.value.trim(), bad = null;
      if (!nm) { a.classList.add("inv"); bad = a; }
      if (mb.replace(/\D/g, "").length < 10) { m.classList.add("inv"); bad = bad || m; }
      if (sug) { var tm = sh.querySelector(".wm"); if (!tm.value.trim()) { tm.classList.add("inv"); bad = tm; tm.oninput = function () { tm.classList.remove("inv"); }; } }
      if (bad) { bad.focus(); return; }
      if (window.zConsent && !zConsent.ok(sh)) return;
      if (sug) { head = "💡 " + TP[+sh.querySelector(".wt").value][0] + T(" – നിർദ്ദേശം", " – Suggestion"); text = sh.querySelector(".wm").value.trim(); }
      var msg = head + "\n\n" + text + "\n\n🙋 " + nm + (hs ? ", " + hs : "") + "\n📱 " + mb;
      if (window.zSheet) { var fk = /ലൈബ്രറി|Library/i.test(head) ? "library" : /പ്രവാസി|Pravasi/i.test(head) ? "pravasi" : /ചലഞ്ച്|Challenge/i.test(head) ? "challenge" : "suggestion"; zSheet(fk, { Name: nm, House: hs, Mobile: mb, Section: head.replace(/^[^\wഀ-ൿ]+/, ""), Message: text }); }
      zThanks(T("നന്ദി! നിങ്ങളുടെ നിർദ്ദേശം ZEST-ന് ലഭിച്ചു 💚", "Thank you! ZEST has received your message 💚")); shut();
    };
    if (!sug) setTimeout(function () { sh.querySelector(".w1").focus(); }, 320);
  }
  window.zWho = zWho;
  var SOONP = {
    pv: { img: "../photo/pravasi.webp?v=1", t: T("പ്രവാസി കണക്ട്", "Pravasi Connect"), s: T("ഗൾഫിലും നമ്മൾ നാട്ടുകാർ ഒരുമിച്ച്", "Our village, together in the Gulf too"), nt: T("ഗൾഫിലുള്ള നമ്മുടെ നാട്ടുകാരെ ഒരുമിപ്പിക്കാനുള്ള പുതിയ സംവിധാനം ഉടൻ വരുന്നു.", "A new way to bring our people in the Gulf together is coming soon."), q: T("പ്രവാസി കണക്ടിൽ എന്തൊക്കെ സേവനങ്ങൾ വേണം?", "What services should Pravasi Connect have?"), hd: T("✈️ പ്രവാസി കണക്ട് – ആശയം", "✈️ Pravasi Connect – Idea") },
    ch: { img: "../photo/challenge.webp?v=1", t: T("ചലഞ്ച് & വിൻ", "Challenge & Win"), s: T("പങ്കെടുക്കാം, ജയിക്കാം", "Take part, win"), nt: T("നാട്ടുകാർക്കായി രസകരമായ ചലഞ്ചുകളും സമ്മാനങ്ങളും ഉടൻ വരുന്നു.", "Fun challenges and prizes for our village are coming soon."), q: T("ചലഞ്ച് & വിൻ-ൽ എന്തൊക്കെ വേണം?", "What should Challenge & Win have?"), hd: T("🏆 ചലഞ്ച് & വിൻ – ആശയം", "🏆 Challenge & Win – Idea") }
  };
  function openPV(k) {
    var C = SOONP[k] || SOONP.pv;
    var F = 'Inter,"Noto Sans Malayalam",sans-serif';
    if (!document.getElementById("zpv-css")) { var c = document.createElement("style"); c.id = "zpv-css"; c.textContent =
      '#zpv{position:fixed;inset:0;z-index:2147483600;background:#f3f6f9;overflow:auto;font-family:' + F + ';-webkit-overflow-scrolling:touch;animation:zpvIn .25s ease}@keyframes zpvIn{from{transform:translateX(30px);opacity:0}to{transform:none;opacity:1}}' +
      '#zpv .hh{position:relative;background:#0b3d5c;border-radius:0 0 28px 28px;overflow:hidden}#zpv .hh img{display:block;width:100%;aspect-ratio:780/430;object-fit:cover}' +
      '#zpv .hh:before{content:"";position:absolute;inset:0;z-index:2;background:linear-gradient(180deg,rgba(6,34,54,0) 35%,rgba(6,34,54,.25) 55%,rgba(6,34,54,.7) 78%,rgba(6,34,54,.92) 100%)}' +
      '#zpv .hh h2{position:absolute;z-index:3;left:20px;right:20px;bottom:33px;margin:0;font:800 21px ' + F + ';color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.35)}#zpv .hh h2:before{content:"";display:block;width:36px;height:4px;border-radius:4px;margin-bottom:8px;background:linear-gradient(90deg,#ffc44d,#3fa7d6)}' +
      '#zpv .hh p{position:absolute;z-index:3;left:20px;right:20px;bottom:14px;margin:0;font:600 12px ' + F + ';color:#e3f1fa}' +
      '#zpv .bk{position:absolute;z-index:4;left:14px;top:14px;width:38px;height:38px;border-radius:50%;border:0;background:rgba(11,61,92,.55);color:#fff;font:700 20px Inter,sans-serif;cursor:pointer}' +
      '#zpv .sn{position:absolute;z-index:4;right:14px;top:18px;display:inline-flex;align-items:center;gap:6px;background:#e3f2fb;color:#0b5d8f;font:700 11px ' + F + ';padding:4px 11px;border-radius:20px}#zpv .sn:before{content:"";width:6px;height:6px;border-radius:50%;background:#1380b8;animation:zpvP 1.2s infinite}@keyframes zpvP{50%{opacity:.25}}' +
      '#zpv .in{max-width:34rem;margin:0 auto;padding:18px 16px 40px}#zpv .nt{font:500 13px/1.65 ' + F + ';color:#4a5d6e;margin:2px 4px 16px}' +
      '#zpv .sg{background:#fff;border-radius:20px;padding:16px;border:1.5px solid #cfe4f3}#zpv .sg .h{display:flex;gap:10px;align-items:center;margin-bottom:14px}#zpv .sg .h i{font-style:normal;flex:none;width:40px;height:40px;border-radius:12px;background:#fff4dc;display:grid;place-items:center;font-size:20px}' +
      '#zpv .sg b{display:block;font:800 14.5px/1.45 ' + F + ';color:#0b2540}#zpv .sg small{font:500 11.5px ' + F + ';color:#7a8a99}' +
      '#zpv textarea{width:100%;box-sizing:border-box;border:1.5px solid #d6e0ea;border-radius:12px;padding:10px 12px;font:500 14px ' + F + ';color:#0b2540;background:#fbfcfd;outline:none;resize:vertical}#zpv textarea:focus{border-color:#1380b8;box-shadow:0 0 0 4px rgba(19,128,184,.12)}#zpv textarea.err{border-color:#e2574c}' +
      '#zpv .sb{display:block;width:100%;margin-top:12px;border:0;background:linear-gradient(135deg,#0d5a8c,#1380b8);color:#fff;padding:13px;border-radius:14px;font:800 14px ' + F + ';cursor:pointer}';
      document.head.appendChild(c); }
    var o = document.getElementById("zpv"); if (o) o.remove();
    var w = document.createElement("div"); w.id = "zpv"; w.setAttribute("data-noi18n", "");
    w.innerHTML = '<div class="hh"><img src="/img/hero/' + C.img + '" alt=""><button type="button" class="bk" aria-label="Back">‹</button><span class="sn">' + T("ഉടൻ വരുന്നു", "Coming soon") + '</span><h2>' + C.t + '</h2><p>' + C.s + '</p></div>' +
      '<div class="in"><div class="nt">' + C.nt + '</div>' +
      '<div class="sg"><div class="h"><i>💡</i><div><b>' + C.q + '</b><small>' + T("നിങ്ങളുടെ ആശയം പറയൂ", "Share your idea") + '</small></div></div>' +
      '<textarea rows="4" placeholder="' + T("നിങ്ങളുടെ ആശയം ഇവിടെ എഴുതൂ…", "Type your idea…") + '"></textarea><button type="button" class="sb">' + T("സബ്മിറ്റ്", "Submit") + '</button></div></div>';
    document.body.appendChild(w);
    function onPop() { var x = document.getElementById("zpv"); if (x) x.remove(); removeEventListener("popstate", onPop); }
    try { history.pushState({ zpv: 1 }, ""); } catch (e) {}
    addEventListener("popstate", onPop);
    w.querySelector(".bk").onclick = function () { if (history.state && history.state.zpv) history.back(); else onPop(); };
    w.querySelector(".sb").onclick = function () {
      var ta = w.querySelector("textarea"), v = ta.value.trim();
      if (!v) { ta.focus(); ta.classList.add("err"); setTimeout(function () { ta.classList.remove("err"); }, 900); return; }
      zWho(C.hd, v);
    };
  }
  window.zOpenPV = openPV;
  function openPrime(k) {
    if (k === "ci") { var cz = document.getElementById("centre-info"); if (cz) cz.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (k === "pv" || k === "ch") return openPV(k);
    if (k === "stu") return clickHash("#students");
    if (k === "lib") return loadLib(function () { ZestLib.open(); });
    loadMed(function () { ZestMed.open(k === "blood" ? "blood" : "eq"); });
  }
  var PR = [["stu", "students", T("സ്റ്റുഡന്റ്സ് കോർണർ", "Students Corner"), T("റിവിഷൻ പ്ലാനർ, പോക്കറ്റ് മണി", "Revision planner, pocket money")],
    ["blood", "blood", T("ബ്ലഡ് ബാങ്ക്", "Blood Bank"), T("രക്തം നൽകാം / വേണം", "Give or request blood")],
    ["eq", "equipment", T("മെഡിക്കൽ സപ്പോർട്ട്", "Medical Support"), T("ഉപകരണങ്ങൾ, ആശുപത്രി യാത്ര", "Equipment, hospital trips")],
    ["lib", "library", T("ZEST ലൈബ്രറി", "ZEST Library"), T("പുസ്തകങ്ങൾ തിരയാം, ചോദിക്കാം", "Find and request books")],
    ["pv", "pravasi", T("പ്രവാസി കണക്ട്", "Pravasi Connect"), T("ഗൾഫിലെ നാട്ടുകാരുടെ കൂട്ടായ്മ", "Our people in the Gulf"), 1],
    ["ch", "challenge", T("ചലഞ്ച് & വിൻ", "Challenge & Win"), T("പങ്കെടുക്കാം, ജയിക്കാം", "Take part, win"), 1]];
  function primeGrid(desc) {
    function tile(p) { return '<button type="button" data-k="' + p[0] + '">' + (p[4] && !desc ? '<em class="zsn" data-zfs="">' + T("ഉടൻ വരുന്നു", "Coming soon") + '</em>' : '') + '<img src="/img/photo/' + p[1] + '.webp?v=1" alt=""><b>' + p[2] + '</b>' + (desc && !p[4] ? '<small>' + p[3] + '</small>' : '') + '<i class="go">' + ic("arr") + '</i></button>'; }
    if (!desc) return '<div class="zpg">' + [["ci", "info", T("ZEST ബുള്ളറ്റിൻ", "ZEST Bulletin"), "", 0]].concat(PR.filter(function (p) { return p[0] !== "ch"; })).map(tile).join("") + '</div>';
    var live = PR.filter(function (p) { return !p[4]; }), soon = PR.filter(function (p) { return p[4]; });
    return '<div class="zpg">' + live.map(tile).join("") + '</div>' + (soon.length ? '<h3 class="zsoonh">' + T("ഉടൻ വരുന്നു", "Coming soon") + '</h3><div class="zpg">' + soon.map(tile).join("") + '</div>' : '');
  }
  function wirePrime(el) { el.querySelectorAll(".zpg button").forEach(function (b) { b.onclick = function () { openPrime(b.dataset.k); }; }); }

  function after(el) { var h = document.querySelector("body>header"); if (h) h.after(el); else document.body.prepend(el); }
  function home() {
    var hd = document.querySelector("header.main"); bell(hd && (hd.querySelector(".wrap") || hd));
    /* centre card: hours + quick actions after the photo */
    var ci = document.getElementById("centre-info");
    if (ci && HOURS && !ci.querySelector(".zca")) {
      var ph = null; ci.querySelectorAll("*").forEach(function (e) { if (ph) return; var bi = getComputedStyle(e).backgroundImage; if ((e.tagName === "IMG" && /about1/.test(e.src)) || /about1/.test(bi)) ph = e; });
      var host = ph; if (host) while (host.parentElement && host.parentElement !== ci && host.parentElement.offsetWidth < ci.offsetWidth * 0.85) host = host.parentElement;
      var ca = document.createElement("div"); ca.className = "zca"; ca.setAttribute("data-noi18n", "");
      ca.innerHTML = '<div class="hr"><span class="op">● ' + T("ഇപ്പോൾ തുറന്നിരിക്കുന്നു", "Open now") + '</span><span>' + HOURS + '</span></div>';
      if (host && host !== ci) host.after(ca);
    }
    /* clubs heading */
    var cw = document.querySelector("#clubs .wrap");
    if (cw && !cw.querySelector("h2")) { var ch = document.createElement("h2"); ch.className = "ml zh2 in"; ch.setAttribute("data-noi18n", ""); ch.textContent = T("ZESTന്റെ പ്രധാന ക്ലബ്ബുകൾ", "Main clubs of ZEST"); cw.appendChild(ch); }
    /* about ZEST banner after projects */
    var pg = document.getElementById("programs");
    if (pg && !document.getElementById("zabout")) {
      var za = document.createElement("div"); za.id = "zabout"; za.setAttribute("data-noi18n", "");
      za.innerHTML = '<button type="button"><img src="/img/zest-centre-800.webp" alt="ZEST Centre" loading="lazy" decoding="async"><b>നാട് വളരാൻ നാടിനൊപ്പം</b><em data-zfs="">' + T("ZESTനെ കുറിച്ച് അറിയാം", "Know about ZEST") + ' <span class="zar">→</span></em></button>';
      pg.after(za); za.querySelector("button").onclick = function () { go("zest"); };
    }
    /* clubs CTA text */
    var jw = document.querySelector(".zjw span"); if (jw) { jw.setAttribute("data-noi18n", ""); jw.textContent = T("ക്ലബ്ബുകളിൽ അംഗമാവാം", "Join our clubs"); }
    /* centre card label -> ZEST Bulletin */
    var zh = document.querySelector("#centre-info .zu-h"); if (zh) { zh.setAttribute("data-noi18n", ""); var tn = zh.lastChild; if (tn && tn.nodeType === 3) tn.textContent = T("ZEST ബുള്ളറ്റിൻ", "ZEST Bulletin"); else zh.appendChild(document.createTextNode(T("ZEST ബുള്ളറ്റിൻ", "ZEST Bulletin"))); }
    /* ZEST tab: main projects (cards) */
    if (!document.getElementById("zproj")) {
      var PJ = [
        ["p-ideal-b6b16172c2", "🎓", "വിദ്യാഭ്യാസം", "Education", "#6a4ee0", "ഐഡിയൽ സ്റ്റുഡന്റ്സ് ബാച്ച്", "ZEST-ന്റെ സ്വപ്ന പദ്ധതിയാണ് ഐഡിയൽ സ്റ്റുഡന്റ്സ് ബാച്ച്. സ്കൂൾ പഠനത്തോടൊപ്പം കുട്ടികളിലെ വ്യത്യസ്ത അഭിരുചികൾ കണ്ടെത്തി വളർത്തി, SSLC വിജയത്തിലേക്കും മികച്ച ഭാവിയിലേക്കും അവരെ എത്തിക്കുകയാണ് ലക്ഷ്യം.", ["ഓരോ ബാച്ചിലും പ്രദേശത്തെ ആറാം ക്ലാസിൽ പഠിക്കുന്ന 40-ൽ പരം വിദ്യാർത്ഥികൾ", "നിലവിൽ 4 ബാച്ചുകൾ", "നിശ്ചിത ദിവസങ്ങളിലും സമയങ്ങളിലും, പത്താം ക്ലാസ് വരെ തുടർച്ചയായി 5 വർഷം", "പാഠ്യ – പാഠ്യേതര രംഗങ്ങളിൽ മികച്ച പരിശീലനം", "പഠന യാത്രകൾ, സ്ഥാപന സന്ദർശനങ്ങൾ, സഹവാസ ക്യാമ്പുകൾ", "പ്രമുഖരുമൊത്തുള്ള സഹവാസങ്ങൾ", "നീന്തൽ, സൈക്ലിംഗ്, വ്യായാമ മുറകൾ, കായിക പരിശീലനം", "സർഗ്ഗസിദ്ധി വളർത്താനുള്ള പരിശീലനങ്ങൾ"]],
        ["p-service-595606df0e", "🛎️", "സേവനം", "Service", "#1380b8", "സർവീസ് സെന്റർ", "നാട്ടുകാരിൽ ആർക്കും അവരുടെ വ്യത്യസ്ത ആവശ്യങ്ങൾക്ക് ഉപാധികളില്ലാതെ ബന്ധപ്പെടാവുന്ന, വ്യക്തവും സുതാര്യവുമായ കേന്ദ്രമാണ് ZEST സർവീസ് സെന്റർ. ZEST പരിധിയിലെ ആർക്കും ഈ സേവനങ്ങൾ ലഭ്യമാണ്.", ["എല്ലാവിധ ഓൺലൈൻ സേവനങ്ങളും", "വിദ്യാഭ്യാസ കോഴ്സുകൾ, അപേക്ഷാ രീതികൾ, മാനദണ്ഡങ്ങൾ", "സ്കോളർഷിപ്പുകളെക്കുറിച്ചുള്ള വിവരങ്ങളും സഹായവും", "തൊഴിൽ അറിയിപ്പുകളും അവസരങ്ങളും", "ആരോഗ്യ മേഖലയിലെ അറിയിപ്പുകൾ", "സർക്കാർ പദ്ധതികളെക്കുറിച്ചുള്ള വിവരങ്ങളും ഗൈഡൻസും"]],
        ["p-women-739db3b198", "💪", "സ്ത്രീ ശാക്തീകരണം", "Women", "#d6337a", "വുമൺ എംപവർമെന്റ് പ്രോഗ്രാം", "സമൂഹത്തിന്റെ പാതി വരുന്ന സ്ത്രീകളുടെ ശാക്തീകരണമില്ലാതെ നാടിന്റെ വളർച്ചയില്ല. സ്ത്രീകളുടെ മാനസികവും ആരോഗ്യപരവും തൊഴിൽപരവുമായ ഉന്നതിക്കായുള്ള പദ്ധതികളാണ് ZEST വുമൺസ് എംപവർമെന്റ് ഹൗസിൽ നടക്കുന്നത്.", ["തൊഴിൽ പരിശീലന പരിപാടികൾ (ടൈലറിംഗ്)", "കമ്പ്യൂട്ടർ പഠന പരിശീലനം", "പാരന്റിംഗ്, മൊബൈൽ പാരന്റിംഗ് ക്ലാസുകൾ", "വനിതകൾക്കായുള്ള മത്സര പരിപാടികൾ", "സ്ത്രീ സൗഹൃദ ഇടങ്ങളുടെ സംഘാടനം", "ECORA വഴി തൊഴിലവസരങ്ങൾ"]],
        ["p-library-a8fed667a8", "📚", "വായന", "Reading", "#d9822b", "ലൈബ്രറി & റീഡിങ് റൂം", "വിജ്ഞാന വിസ്ഫോടനത്തിന്റെ പുതിയ കാലത്ത് വായനയുടെ പ്രാധാന്യം ഏറെയാണ്. “ശരീരത്തിന് വ്യായാമം എന്ന പോലെയാണ് മനസ്സിന് വായന” എന്ന ആശയത്തിൽ ZEST ഒരുക്കിയ ലൈബ്രറിയാണിത്.", ["വ്യത്യസ്ത അഭിരുചികൾക്കിണങ്ങുന്ന വിപുലമായ പുസ്തക ശേഖരം", "റഫറൻസ് പുസ്തകങ്ങൾ", "സൗകര്യപ്രദമായ റീഡിങ് റൂം", "ഓൺലൈൻ വായനയ്ക്കും റഫറൻസിനുമുള്ള സൗകര്യം"]],
        ["p-senior-3b9569a963", "🤝", "മുതിർന്നവർ", "Seniors", "#12a08a", "സീനിയർ സിറ്റിസൺ കോർണർ", "മുൻപേ നടന്നവരാണ് നാടിന്റെ വഴികാട്ടികൾ. അവർക്ക് ഒരു തരത്തിലുള്ള അവഗണനയും ഉണ്ടാകരുത് എന്ന ആശയത്തിൽ, നാട്ടുകാരണവന്മാർക്കായി ZEST ഒരുക്കിയ ഇടമാണിത്.", ["എല്ലാ മാസവും മുതിർന്ന പൗരന്മാർക്കായി പ്രത്യേക പരിപാടി", "വിശ്രമകാലത്തെ വിനോദങ്ങൾ", "സൗഹൃദം പുതുക്കാനുള്ള അവസരം", "പുതുതലമുറയ്ക്ക് നാട്ടറിവുകൾ പകർന്നു നൽകാനുള്ള വേദി", "ഒറ്റപ്പെടലിന്റെ മൗനം വെടിഞ്ഞ് പങ്കുചേരാനുള്ള ഇടം"]],
        ["p-turf-275cc6af2b", "⚽", "കായികം", "Sports", "#2e9d4f", "ഫുട്ബോൾ ടർഫ്", "വിദ്യാർത്ഥികളുടെയും യുവജനങ്ങളുടെയും കായികാഭിരുചികൾക്ക് ദിശാബോധം നൽകാനും, തെറ്റായ പ്രവണതകളിൽ നിന്ന് അകറ്റി പോസിറ്റീവ് എനർജി നൽകാനുമായി ZEST ഒരുക്കിയ സുസജ്ജമായ ടർഫാണിത്.", ["ഫുട്ബോൾ & ക്രിക്കറ്റ് ടർഫ്", "നൂറുകണക്കിന് വിദ്യാർത്ഥികളും യുവജനങ്ങളും ഉൾപ്പെടുന്ന ZEST സ്പോർട്സ് ക്ലബ്", "ക്ലബ്ബിൽ രജിസ്റ്റർ ചെയ്തവർക്ക് ഉപയോഗിക്കാം", "ടൂർണമെന്റുകളും മത്സരങ്ങളും"]],
        ["p-kalimuttam-8c19200544", "🎨", "കുട്ടികൾ", "Kids", "#e0791f", "കളിമുറ്റം – കിഡ്സ് ഡെവലപ്പ്മെന്റ്", "കുരുന്നുകൾക്ക് കളിയിലൂടെയും ആസ്വാദനത്തിലൂടെയും ആടാനും പാടാനും ആർത്തുല്ലസിക്കാനും, ഒപ്പം അവരിലെ കഴിവുകൾ വളർത്താനുമായി ZEST ആവിഷ്കരിച്ച വർണാഭമായ പദ്ധതിയാണ് കളിമുറ്റം.", ["എല്ലാ മാസവും അവസാന ഞായറാഴ്ച", "ആധുനിക സാങ്കേതിക വിദ്യയുടെ സഹായത്തോടെയുള്ള പഠനം", "ചെറു നന്മകളും നല്ല ശീലങ്ങളും പരിശീലിപ്പിക്കുന്നു", "പ്രഗത്ഭരായ വ്യക്തികൾ ക്ലാസുകൾ നയിക്കുന്നു", "സ്ഥിരം മെന്റർമാരുടെയും ട്രെയ്നർമാരുടെയും സഹായം"]],
        ["p-kidspark-440c8380b4", "🛝", "കുട്ടികൾ", "Kids", "#1380b8", "കിഡ്സ് പാർക്ക്", "മൊബൈലിന്റെ മുന്നിൽ തളച്ചിടപ്പെടുന്ന ഈ കാലത്ത്, കുരുന്നുകൾക്ക് ഓടിച്ചാടി കളിക്കാനും ആർത്തുല്ലസിക്കാനുമായി ZEST ഒരുക്കിയ വിശാലമായ പാർക്കാണിത്.", ["എല്ലാ ദിവസവും വൈകുന്നേരം 3 മുതൽ 6 വരെ", "അവധി ദിവസങ്ങളിലും തുറന്നിരിക്കും", "കുട്ടികൾക്കൊപ്പം രക്ഷിതാക്കൾക്കും ആസ്വദിക്കാം"]],
        ["p-playground-55d1f4f958", "🏸", "സ്ത്രീകൾ", "Women", "#7d5ce0", "സ്ത്രീകളുടെ കളിസ്ഥലം", "ഉത്തമ സമൂഹത്തിന്റെ അടിത്തറ മാനസികവും ശാരീരികവുമായ ആരോഗ്യമാണ്. സ്ത്രീകൾക്ക് സ്വതന്ത്രമായി കളിക്കാനും വ്യായാമം ചെയ്യാനുമായി ZEST ഒരുക്കിയ, ഗാലറിയോടു കൂടിയ പ്രത്യേക കളിസ്ഥലമാണിത്.", ["ഷട്ടിൽ (ബാഡ്മിന്റൺ) കോർട്ട്", "ചെറിയ കുട്ടികൾക്കായുള്ള ടർഫ്", "രാവിലെ വ്യായാമത്തിനുള്ള സൗകര്യം", "യോഗ പരിശീലനം", "വനിതാ ടൂർണമെന്റുകളും മത്സരങ്ങളും"]]
      ];
      var PE = [["Ideal Students Batch", "Ideal Students Batch is ZEST's dream project. Alongside school studies, it discovers and nurtures each child's talents and guides them to SSLC success and a bright future.", ["Each batch has 40+ students studying in Class 6 from the locality", "Currently 4 batches", "On fixed days and times, continuously for 5 years up to Class 10", "Quality training in academic and co-curricular areas", "Study tours, institution visits and residential camps", "Interactions with eminent personalities", "Swimming, cycling, exercises and sports training", "Training to develop creative talents"]], ["Service Center", "ZEST Service Center is a clear and transparent centre where anyone in the locality can come, without conditions, for their different needs. These services are open to everyone in the ZEST area.", ["All kinds of online services", "Educational courses, application procedures and eligibility", "Information and help on scholarships", "Job notifications and opportunities", "Health sector notifications", "Information and guidance on government schemes"]], ["Women Empowerment Program", "There is no growth for a community without empowering women, who make up half of it. ZEST Women's Empowerment House runs programmes for women's mental, health and career advancement.", ["Job training programmes (tailoring)", "Computer training", "Parenting and mobile parenting classes", "Competitions for women", "Organising women-friendly spaces", "Job opportunities through ECORA"]], ["Library & Reading Room", "In this age of information explosion, reading matters more than ever. Built on the idea that “reading is to the mind what exercise is to the body”, this is the library set up by ZEST.", ["A wide collection of books for every taste", "Reference books", "A comfortable reading room", "Facilities for online reading and reference"]], ["Senior Citizen Corner", "Those who walked before us are the guides of our community. With the idea that they should never feel neglected, ZEST created this space for the elders of our locality.", ["A special programme for senior citizens every month", "Leisure-time recreation", "A chance to renew friendships", "A platform to pass local wisdom to the new generation", "A place to step out of loneliness and take part"]], ["Football Turf", "A well-equipped turf set up by ZEST to give direction to the sporting talents of students and youth, keep them away from wrong habits and fill them with positive energy.", ["Football & cricket turf", "ZEST Sports Club with hundreds of students and youth", "Open to members registered with the club", "Tournaments and matches"]], ["Kalimuttam – Kids Development", "Kalimuttam is a colourful ZEST programme where little ones play, sing, dance and have fun – while their talents grow through play and enjoyment.", ["Last Sunday of every month", "Learning with the help of modern technology", "Teaches small good deeds and good habits", "Classes led by experienced people", "Support from regular mentors and trainers"]], ["Kids Park", "In these times when children are glued to mobile screens, ZEST built this spacious park for little ones to run, jump, play and have fun.", ["Every day from 3 PM to 6 PM", "Open on holidays too", "Parents can enjoy it along with their children"]], ["Women's Playground", "Mental and physical health is the foundation of a good society. This is a special playground with a gallery, set up by ZEST for women to play and exercise freely.", ["Shuttle (badminton) court", "Turf for small children", "Facilities for morning exercise", "Yoga training", "Women's tournaments and competitions"]]];
      if (!ML) PJ.forEach(function (p, i) { p[5] = PE[i][0]; p[6] = PE[i][1]; p[7] = PE[i][2]; });
      var WAI = '<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.6 14.1c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.1.1.7-.1 1.3z"/></svg>';
      var SHI = '<svg viewBox="0 0 24 24" fill="none" stroke="#1380b8" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>';

      /* project points: a fitting icon for every point, blue card design */
      var ZI = {
        globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><g class="ac gl"><path d="M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></g>',
        rupee: '<circle class="ac coin" cx="12" cy="12" r="9"/><path d="M9 8h6M9 11.5h6M9.5 8c3.6 0 3.6 5.5 0 5.5H9l5 3.5"/>',
        mega: '<path d="M4 10v4h3l8 4V6L7 10z"/><path d="M7 14l1 5h2.5l-.8-4"/><g class="ac sd"><path d="M18 9c1.5 1 1.5 5 0 6"/></g>',
        id: '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.6-1.6 4.4-1.6 6 0"/><g class="ac ln"><path d="M14 10h4M14 13h3"/></g>',
        tailor: '<circle cx="6.5" cy="18" r="2.5"/><circle cx="13" cy="18" r="2.5"/><path class="ac b1" d="M8 16L19 4"/><path class="ac b2" d="M11.5 16L6 4"/>',
        pc: '<rect x="3" y="5" width="18" height="12" rx="2.5"/><path d="M8 21h8M12 17v4"/><path class="ac cur" d="M7 10l2 2-2 2M12 14h4"/>',
        bus: '<rect x="4" y="4" width="16" height="13" rx="3"/><path d="M4 11h16M8 14h.01M16 14h.01"/><circle class="ac wh" cx="8" cy="19.5" r="1.7"/><circle class="ac wh" cx="16" cy="19.5" r="1.7"/>',
        tent: '<path d="M3 20L12 4l9 16z"/><path class="ac flap" d="M12 4v16M9 20l3-6 3 6"/>',
        ribbon: '<circle cx="12" cy="9" r="5"/><path class="ac sw" d="M8.5 13.5L7 21l5-3 5 3-1.5-7.5"/>',
        chat: '<path d="M4 5h16v11H9l-5 4z"/><g class="ac ty"><path d="M8 9.5h8M8 12.5h5"/></g>',
        waves: '<path d="M3 8c2 0 2-1.5 4.5-1.5S10 8 12 8s2-1.5 4.5-1.5S19 8 21 8"/><path class="ac lb w2" d="M3 13c2 0 2-1.5 4.5-1.5S10 13 12 13s2-1.5 4.5-1.5S19 13 21 13"/><path class="ac w3" d="M3 18c2 0 2-1.5 4.5-1.5S10 18 12 18s2-1.5 4.5-1.5S19 18 21 18"/>',
        bike: '<circle class="ac wl" cx="6" cy="16" r="3.5"/><circle class="ac wl" cx="18" cy="16" r="3.5"/><path d="M6 16l4-8h4.5l3.5 8M10 8H8M14.5 8L11 16"/>',
        trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4"/><g class="ac tr"><path d="M12 13v4M8.5 20h7"/></g>',
        ball: '<circle cx="12" cy="12" r="9"/><path d="M12 3v5M3.5 10l5 .5M20.5 10l-5 .5M7 19l2.8-4.5M17 19l-2.8-4.5"/><path class="ac bl" d="M12 8l3.5 2.5-1.3 4h-4.4l-1.3-4z"/>',
        leaf: '<path class="ac gn sw" d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14z"/><path d="M5 19l8-8"/>',
        plus: '<rect x="3" y="3" width="18" height="18" rx="5"/><path class="ac rd pl" d="M12 8v8M8 12h8"/>',
        heart: '<path class="ac rd hb" d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
        sun: '<circle class="ac sn" cx="12" cy="12" r="4"/><g class="rays"><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/></g>',
        clock: '<circle cx="12" cy="12" r="9"/><path class="ac hand" d="M12 7v5l3.5 2"/>',
        cal: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path class="ac ck" d="M8.5 15l2.5 2.5 4.5-5"/>',
        job: '<rect x="3" y="7.5" width="18" height="12" rx="3"/><path d="M3 13h18"/><path class="ac hd" d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5"/>',
        book: '<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5z"/><path class="ac pg" d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z"/>',
        cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/><path class="ac tas" d="M22 9v6"/>',
        music: '<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2.5"/><circle class="ac nt" cx="17" cy="16" r="2.5"/>',
        spark: '<path d="M12 3l2 5.5L19.5 10 14 12l-2 5.5L10 12 4.5 10 10 8.5z"/><g class="ac tw"><path d="M19 17v4M17 19h4"/></g>',
        smile: '<circle cx="12" cy="12" r="9"/><path d="M9 9.5h.01M15 9.5h.01"/><path class="ac sm" d="M8 14c1 1.8 2.5 2.5 4 2.5s3-.7 4-2.5"/>',
        layers: '<path class="ac lay" d="M12 3l9 5-9 5-9-5z"/><path d="M3 12.5l9 5 9-5M3 17l9 5 9-5"/>',
        users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><g class="ac pp"><circle cx="17" cy="9" r="2.4"/><path d="M17 14c2.6 0 4.5 2 4.5 5"/></g>',
        doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><g class="ac ln"><path d="M10 12h5M10 16h5"/></g>',
        pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle class="ac dot" cx="12" cy="10" r="2.5"/>',
        star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9-4.3-4.1 5.9-.8z"/>'
      };
      var ZK = [["globe", /ഓൺലൈൻ|online/i], ["rupee", /സ്കോളർഷിപ്|scholarship|₹/i], ["mega", /അറിയിപ്പ്|notification/i], ["id", /അപേക്ഷ|സർട്ടിഫിക്കറ്റ്|രേഖ|application|certificate/i], ["tailor", /ടൈലറിംഗ്|തയ്യൽ|tailor/i], ["pc", /കമ്പ്യൂട്ടർ|മൊബൈൽ|സാങ്കേതിക|computer|mobile|technolog/i], ["bus", /യാത്ര|സന്ദർശന|tour|visit|trip/i], ["tent", /ക്യാമ്പ്|camp/i], ["ribbon", /പ്രമുഖ|അവാർഡ്|eminent|personalit|award/i], ["chat", /സംവാദ|ഇടപെടൽ|ചർച്ച|കൗൺസിലിങ്|interaction|counsel/i], ["waves", /നീന്തൽ|swim/i], ["bike", /സൈക്കിൾ|cycl/i], ["trophy", /ടൂർണമെന്റ്|മത്സര|tournament|competition/i], ["ball", /ഫുട്ബോൾ|ക്രിക്കറ്റ്|ടർഫ്|ഷട്ടിൽ|കായിക|വ്യായാമ|football|cricket|turf|badminton|sport|exercise/i], ["leaf", /യോഗ|ധ്യാന|yoga/i], ["plus", /ആരോഗ്യ|health|medical/i], ["sun", /രാവിലെ|morning/i], ["clock", /വൈകുന്നേരം|evening|\d\s*(മുതൽ|to)\s*\d/i], ["cal", /ദിവസ|ഞായർ|മാസ|വർഷ|അവധി|day|month|year|weekly|holiday/i], ["job", /ജോലി|തൊഴിൽ|തൊഴില|job|career/i], ["book", /പുസ്തക|വായന|റീഡിങ്|റഫറൻസ്|book|library|read/i], ["spark", /സർഗ്ഗ|സിദ്ധി|ക്രിയാത്മക|കഴിവ|അഭിരുചി|creative|talent/i], ["cap", /പാഠ്യ|പഠന|കോഴ്സ്|പരിശീലന|course|study|academic|educat|training/i], ["music", /പാട്ട്|ആട്ടം|സംഗീത|music|dance|song/i], ["smile", /കുട്ടികൾക്ക്|കളി|പാർക്ക്|kids|play|park/i], ["layers", /ബാച്ചുകൾ|batches/i], ["users", /ബാച്ച|വിദ്യാർത്ഥി|രക്ഷിതാ|ക്ലബ്|സൗഹൃദ|മുതിർന്ന|അംഗ|batch|student|parent|club|friend|senior|citizen/i], ["doc", /വിവര|സർക്കാർ|പദ്ധതി|information|government|scheme|guidance/i]];
      var ZF = ["star", "pin", "spark"];
      var ZA = { users: "bob", book: "bob", cap: "bob", doc: "bob", layers: "bob", id: "bob", pc: "bob", pin: "bob", mega: "wig", tailor: "wig", trophy: "wig", ribbon: "wig", music: "wig", smile: "wig", chat: "wig", heart: "pul", plus: "pul", rupee: "pul", cal: "pul", clock: "pul", job: "pul", bus: "mov", bike: "mov", waves: "mov", tent: "mov", globe: "spn", ball: "spn", sun: "spn", leaf: "wig", spark: "twk", star: "twk" };
      function zpIco(t) { var k = ZF[t.length % ZF.length]; for (var i = 0; i < ZK.length; i++) if (ZK[i][1].test(t)) { k = ZK[i][0]; break; } return '<svg class="zk zk-' + k + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ZI[k] + '</svg>'; }
      if (!document.getElementById("zpkic")) { var zst = document.createElement("style"); zst.id = "zpkic"; zst.textContent =
        'body .zpk p{display:block!important;-webkit-line-clamp:unset!important;min-height:0!important;overflow:visible!important}' +
        'body .zpk ul{display:block!important}body .zpk li:nth-child(n+3){display:none!important}body .zpk.op li:nth-child(n+3){display:flex!important}' +
        'body .zpk li{align-items:center!important;gap:12px!important}' +
        'body .zpk li i{flex:none;display:grid!important;place-items:center;width:30px;height:30px;background:none!important;box-shadow:none!important;border-radius:0;color:#1380b8!important}' +
        'body .zpk li i svg{width:28px;height:28px;overflow:visible;stroke-width:1.8}body .zpk li span{flex:1;min-width:0}' +
        'body .zpk li:nth-child(4n+2) i{color:#0b5d8f!important}body .zpk li:nth-child(4n+3) i{color:#1a93d1!important}body .zpk li:nth-child(4n) i{color:#0b4a7d!important}' +
        'body .zpk:not(.op) ul{border-bottom:0!important;border-radius:16px 16px 0 0!important;padding-bottom:26px!important;margin-bottom:0!important}body .zpk:not(.op) li:nth-child(2){border-bottom:0!important}' +
        'body .zpk{background:linear-gradient(180deg,#fff 0,#f1f9ff 45%,#dcefff 100%)!important}' +
        'body .zpk ul{background:linear-gradient(180deg,#eaf6ff 0,#d6ebfa 100%)!important;border:1px solid #b9dcf2!important}body .zpk li+li{border-top-color:#bddcf0!important}' +
        'body .zpk:not(.op) .zpk-cut{margin-top:0!important}body .zpk:not(.op) .zpk-cut:before{border-top-color:#9fcbe4!important}' +
        '.zk .ac{stroke:#27a0dc;transform-box:fill-box;transform-origin:center;animation:2.4s ease-in-out infinite}' +
        '.zk .ac.rd{stroke:#27a0dc}.zk .ac.gn{stroke:#27a0dc}.zk .ac.lb{stroke:#27a0dc}' +
        '.zk-users .pp{animation-name:zkBob}.zk-layers .lay{animation-name:zkBob}.zk-cap .tas{animation-name:zkSwing;transform-origin:50% 0}.zk-ribbon .sw{animation-name:zkSwing;transform-origin:50% 0}' +
        '.zk-bus .wh{animation-name:zkHop}.zk-bus .wh+.wh{animation-delay:.25s}.zk-bus{animation:zkMov 2.4s ease-in-out infinite}' +
        '.zk-waves .w2{animation-name:zkMov}.zk-waves .w3{animation-name:zkMov;animation-delay:.6s}.zk-waves{overflow:hidden}' +
        '.zk-spark{animation:zkSpin 9s linear infinite}.zk-spark .tw{animation-name:zkTwk}' +
        '.zk-globe .gl{animation-name:zkPul}.zk-rupee .coin{animation-name:zkFlip}.zk-heart .hb{animation-name:zkBeat}.zk-plus .pl{animation-name:zkPul}' +
        '.zk-sun .rays{transform-box:fill-box;transform-origin:center;animation:zkSpin 8s linear infinite}.zk-sun .sn{animation-name:zkPul}' +
        '.zk-clock .hand{animation-name:zkTick;transform-origin:50% 100%}.zk-pc .cur{animation-name:zkBlink}.zk-mega .sd,.zk-chat .ty{animation-name:zkBlink}' +
        '.zk-doc .ln,.zk-id .ln{animation-name:zkBlink}.zk-cal .ck{stroke-dasharray:14;animation-name:zkDraw}' +
        '.zk-tailor .b1{animation-name:zkSnipA;transform-origin:20% 90%}.zk-tailor .b2{animation-name:zkSnipB;transform-origin:80% 90%}' +
        '.zk-book .pg{animation-name:zkFlip;transform-origin:0 50%}.zk-job .hd{animation-name:zkHop}.zk-music .nt{animation-name:zkBob}.zk-smile .sm{animation-name:zkPul}' +
        '.zk-trophy .tr{animation-name:zkPul}.zk-ball .bl{animation:zkSpin 6s linear infinite}.zk-leaf .sw{animation-name:zkSwing;transform-origin:0 100%}.zk-pin .dot{animation-name:zkHop}.zk-tent .flap{animation-name:zkPul}.zk-bike{animation:zkMov 2.4s ease-in-out infinite}.zk-bike .wl{animation-name:zkPul}' +
        '.zpk li:nth-child(2n) .zk,.zpk li:nth-child(2n) .zk .ac{animation-delay:.4s}.zpk li:nth-child(3n) .zk .ac{animation-delay:.9s}' +
        '@keyframes zkBob{0%,100%{transform:translateY(1.5px)}50%{transform:translateY(-2.5px)}}' +
        '@keyframes zkSwing{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(14deg)}}' +
        '@keyframes zkHop{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}}' +
        '@keyframes zkMov{0%,100%{transform:translateX(-2px)}50%{transform:translateX(2.5px)}}' +
        '@keyframes zkSpin{to{transform:rotate(360deg)}}' +
        '@keyframes zkTwk{0%,100%{transform:scale(.7) rotate(-10deg);opacity:.7}50%{transform:scale(1.25) rotate(12deg);opacity:1}}' +
        '@keyframes zkPul{0%,100%{transform:scale(.85)}50%{transform:scale(1.15)}}' +
        '@keyframes zkBeat{0%,60%,100%{transform:scale(1)}15%{transform:scale(1.22)}35%{transform:scale(.95)}45%{transform:scale(1.14)}}' +
        '@keyframes zkFlip{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.15)}}' +
        '@keyframes zkTick{0%,100%{transform:rotate(-30deg)}50%{transform:rotate(30deg)}}' +
        '@keyframes zkBlink{0%,100%{opacity:1}50%{opacity:.2}}' +
        '@keyframes zkDraw{0%{stroke-dashoffset:14}45%,100%{stroke-dashoffset:0}}' +
        '@keyframes zkSnipA{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}' +
        '@keyframes zkSnipB{0%,100%{transform:rotate(9deg)}50%{transform:rotate(-9deg)}}' +
        '@media (prefers-reduced-motion:reduce){.zk,.zk *{animation:none!important}}'; document.head.appendChild(zst); }
      var zdy = document.createElement("style"); zdy.id = "zpkdyn"; zdy.textContent = 'body .zk .ac{animation-duration:1.5s!important}@keyframes zkBob{0%,100%{transform:translateY(3px)}50%{transform:translateY(-4px)}}@keyframes zkSwing{0%,100%{transform:rotate(-26deg)}50%{transform:rotate(26deg)}}@keyframes zkHop{0%,100%{transform:translateY(0)}50%{transform:translateY(-4.5px)}}@keyframes zkMov{0%,100%{transform:translateX(-4px)}50%{transform:translateX(4.5px)}}@keyframes zkTwk{0%,100%{transform:scale(.5) rotate(-18deg);opacity:.5}50%{transform:scale(1.5) rotate(20deg);opacity:1}}@keyframes zkPul{0%,100%{transform:scale(.72)}50%{transform:scale(1.28)}}@keyframes zkBeat{0%,60%,100%{transform:scale(1)}15%{transform:scale(1.42)}35%{transform:scale(.88)}45%{transform:scale(1.3)}}@keyframes zkTick{0%,100%{transform:rotate(-55deg)}50%{transform:rotate(55deg)}}@keyframes zkSnipA{0%,100%{transform:rotate(-18deg)}50%{transform:rotate(18deg)}}@keyframes zkSnipB{0%,100%{transform:rotate(18deg)}50%{transform:rotate(-18deg)}}'; document.head.appendChild(zdy);
      var zp = document.createElement("section"); zp.id = "zproj"; zp.setAttribute("data-noi18n", "");
      var hh = '<div class="wrap"><p class="tag">Our Projects</p><h2 class="ml zh2 in">' + T("ZESTന്റെ മുഖ്യ പദ്ധതികൾ", "Main projects of ZEST") + '</h2><div class="zpj">';
      PJ.forEach(function (p, i) {
        hh += '<article class="zpk" id="pj-' + p[0].split('-')[1] + '" data-i="' + i + '"><div class="zpk-im"><img src="/media/' + p[0] + '.webp" alt="" loading="lazy"><h3>' + p[5] + '</h3></div><div class="zpk-b"><p>' + p[6] + '</p><ul>' +
          p[7].map(function (x) { return '<li><i>' + zpIco(x) + '</i><span>' + x + '</span></li>'; }).join("") + '</ul></div>' +
          '<div class="zpk-cut"></div><div class="zpk-f"><button type="button" class="zpk-more" data-zfs=""><span>' + T("മുഴുവൻ വിവരങ്ങൾ", "Full details") + '</span><b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></b></button><button type="button" class="zpk-sh" aria-label="Share">' + SHI + '</button><button type="button" class="zpk-wa" aria-label="WhatsApp">' + WAI + '</button></div></article>';
      });
      zp.innerHTML = hh + '</div></div>';
      var pgm = document.getElementById("programs"); (pgm || document.body.lastElementChild).after(zp);
      zp.addEventListener("click", function (e) {
        var k = e.target.closest(".zpk"); if (!k) return; var p = PJ[+k.getAttribute("data-i")];
        if (e.target.closest(".zpk-more")) { var op = k.classList.toggle("op"); k.querySelector(".zpk-more span").textContent = op ? T("വിവരങ്ങൾ ചുരുക്കുക", "Show less") : T("മുഴുവൻ വിവരങ്ങൾ", "Full details"); }
        else if (e.target.closest(".zpk-wa")) { window.open("https://wa.me/918921369102?text=" + encodeURIComponent(T("ഹലോ ZEST, \"" + p[5] + "\" പദ്ധതിയെക്കുറിച്ച് കൂടുതൽ പറയാമോ?", "Hello ZEST, could you tell me more about the \"" + p[5] + "\" project?")), "_blank"); }
        else if (e.target.closest(".zpk-sh")) { var tx = "https://zestforpeace.com/?pj=" + p[0].split('-')[1]; if (navigator.share) navigator.share({ url: tx }).catch(function () {}); else window.open("https://wa.me/?text=" + encodeURIComponent(tx), "_blank"); }
      });
    }
    /* fit project titles on one line */
    function zpkFit(){document.querySelectorAll('.zpk-im h3').forEach(function(h){var f=19;h.style.setProperty('font-size',f+'px','important');while(h.scrollWidth>h.clientWidth&&f>12){f-=.5;h.style.setProperty('font-size',f+'px','important');}});}

    /* project points: emoji icons in blue circles */
    var ZE={'pj-ideal':['👥','📚','🗓️','🎓','🚌','🤝','🏊','🎨'],'pj-service':['💻','🏫','🎓','💼','🩺','🏛️'],'pj-women':['🧵','🖥️','👩‍👧','🏆','🏡','💼'],'pj-library':['📚','📖','🪑','🌐'],'pj-senior':['📅','🎲','🤝','🌱','💬'],'pj-turf':['⚽','👥','📝','🏆'],'pj-kalimuttam':['📅','💡','🌟','👨‍🏫','🤝'],'pj-kidspark':['🕒','🎈','👨‍👩‍👧'],'pj-playground':['🏸','🧒','🌅','🧘','🏆']};
    function zpkEmoji(){document.querySelectorAll('.zpk').forEach(function(k){k.classList.add('op');var wa=k.querySelector('.zpk-wa');if(wa&&!wa.getAttribute('data-t'))wa.setAttribute('data-t',T('കൂടുതൽ വിവരങ്ങൾ','More details'));var ff=k.querySelector('.zpk-f'),shb=k.querySelector('.zpk-sh');if(ff&&shb&&!ff.querySelector('.zpk-call')){var ca=document.createElement('a');ca.className='zpk-call';ca.href='tel:+918848313837';ca.setAttribute('aria-label','Call');ca.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11 11 0 003.4.55 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.2.2 2.3.55 3.4a1 1 0 01-.25 1z"/></svg>';ff.insertBefore(ca,shb);}var a=ZE[k.id];if(!a)return;k.querySelectorAll('li').forEach(function(li,n){var i=li.querySelector('i');if(!i||i.querySelector('.zem')||!a[n])return;var e=document.createElement('em');e.className='zem';e.textContent=a[n];i.appendChild(e);});});}
    var zpa=document.createElement('style');zpa.id='zpkcta';zpa.textContent='html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-more{display:none!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk li{display:flex!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-f{display:flex!important;align-items:center;gap:8px!important;padding:6px 14px 16px!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa{order:1;flex:1 1 0!important;min-width:0!important;width:auto!important;height:34px!important;border-radius:9px!important;display:flex!important;align-items:center;justify-content:center;padding:0 8px!important;gap:6px;background:linear-gradient(135deg,#0a70a8,#2f9bd0)!important;border:0!important;box-shadow:0 8px 16px -6px rgba(10,112,168,.7)!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa::after{content:attr(data-t);color:#fff;white-space:nowrap;font:800 12.5px/1.2 Inter,"Noto Sans Malayalam",sans-serif}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa svg{flex:none;min-width:22px;width:22px!important;height:22px!important;fill:#25d366!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa svg *{fill:#25d366!important;stroke:none!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-call,html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-sh,html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zspk{order:2;flex:none;width:34px!important;height:34px!important;border-radius:12px!important;display:grid!important;place-items:center;background:#eaf4fb!important;border:0!important;margin:0!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-call svg{width:17px;height:17px;fill:#0b5d8f}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-sh svg,html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zspk svg{width:17px!important;height:17px!important}';document.head.appendChild(zpa);
    var zpb=document.createElement('style');zpb.id='zpkcta2';zpb.textContent='html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-call{display:none!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa{flex:0 0 auto!important;height:30px!important;padding:0 12px 0 8px!important;gap:6px!important;border-radius:10px!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa::after{font-size:11.5px!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa svg{width:18px!important;height:18px!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk{-webkit-mask:radial-gradient(circle 11px at 0 calc(100% - var(--cy,60px)),#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 11px at 100% calc(100% - var(--cy,60px)),#0000 98%,#000) right/51% 100% no-repeat!important;mask:radial-gradient(circle 11px at 0 calc(100% - var(--cy,60px)),#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 11px at 100% calc(100% - var(--cy,60px)),#0000 98%,#000) right/51% 100% no-repeat!important;box-shadow:none!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-cut:after{display:none!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-cut:before{display:block!important;content:""!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-f{justify-content:center!important;align-items:center!important;gap:8px!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa{background:#fff!important;border:1.5px solid #bcd9ec!important;box-shadow:0 3px 8px -3px rgba(10,112,168,.35)!important;height:28px!important;padding:0 11px 0 7px!important;gap:5px!important;border-radius:14px!important;flex:0 0 auto!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa::after{color:#0a70a8!important;font-size:11px!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa svg{width:17px!important;height:17px!important;fill:#25d366!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-sh,html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zspk{width:28px!important;height:28px!important;border-radius:50%!important;margin:0!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-sh svg,html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zspk svg{width:15px!important;height:15px!important;margin:auto!important}@keyframes zwaP{0%,100%{box-shadow:0 3px 8px -3px rgba(10,112,168,.35),0 0 0 0 rgba(37,211,102,.45)}60%{box-shadow:0 3px 8px -3px rgba(10,112,168,.35),0 0 0 7px rgba(37,211,102,0)}}@keyframes zwaS{0%,60%{transform:translateX(-120%) skewX(-20deg)}100%{transform:translateX(260%) skewX(-20deg)}}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa{position:relative;overflow:hidden!important;animation:zwaP 2.2s ease-out infinite;transition:transform .15s}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa::before{content:"";position:absolute;top:0;bottom:0;left:0;width:40%;background:linear-gradient(90deg,transparent,rgba(37,211,102,.28),transparent);animation:zwaS 3.2s ease-in-out infinite;pointer-events:none}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa:active{transform:scale(.94)}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa::after{text-decoration:underline;text-decoration-color:rgba(10,112,168,.35);text-underline-offset:3px}@keyframes zwaP2{0%,100%{box-shadow:0 5px 10px -4px rgba(10,112,168,.7),0 0 0 0 rgba(47,155,208,.5)}60%{box-shadow:0 5px 10px -4px rgba(10,112,168,.7),0 0 0 7px rgba(47,155,208,0)}}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa{background:linear-gradient(135deg,#0a70a8,#2f9bd0)!important;border:0!important;animation:zwaP2 2.2s ease-out infinite!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa::after{color:#fff!important;text-decoration:none!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa::before{background:linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent)!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk .zpk-wa svg{background:radial-gradient(circle at 50% 50%,#fff 0 6.8px,transparent 7.2px)!important;border-radius:50%!important;fill:#25d366!important}html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body #zproj .zpk p{font-size:13px!important;line-height:1.7!important}';document.head.appendChild(zpb);function zpkNotch(){document.querySelectorAll('.zpk').forEach(function(k){var c=k.querySelector('.zpk-cut');if(!c)return;var kb=k.getBoundingClientRect(),cb=c.getBoundingClientRect();if(!kb.height)return;var v=(kb.bottom-cb.top-cb.height/2).toFixed(1)+'px';if(k.style.getPropertyValue('--cy')!==v)k.style.setProperty('--cy',v);var p=k.parentNode;if(p&&!p._zsh){p._zsh=1;p.style.filter='drop-shadow(0 14px 12px rgba(11,61,92,.14))'}})}setInterval(zpkNotch,900);window.addEventListener('resize',zpkNotch);setTimeout(zpkNotch,200);
    zpkEmoji();var zpr=document.getElementById('zproj');if(zpr&&window.MutationObserver)new MutationObserver(function(){zpkEmoji();}).observe(zpr,{childList:true,subtree:true});
    
    /* open a shared project link: ?pj=<slug> */
    window.zpjOpen = function (k) { go("zest"); setTimeout(function () { var c = document.getElementById("pj-" + k); if (c) scrollTo(0, c.getBoundingClientRect().top + scrollY - 90); }, 350); };
    (function () { var k = new URLSearchParams(location.search).get("pj"); if (k) setTimeout(function () { zpjOpen(k); }, 400); })();
    /* home project tiles: arrow + open in ZEST tab */
    document.querySelectorAll("#programs .zb-t").forEach(function (t) {
      var m = ((t.getAttribute("style") || "") + " " + (t.getAttribute("data-zbg") || "")).match(/--i-p-([a-z]+)/); if (!m) return;
      t.insertAdjacentHTML("beforeend", '<span class="zgo"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg></span>');
      var L2 = { senior: ["സീനിയർ സിറ്റിസൺ", "കോർണർ"], women: ["വുമൺ എംപവർമെന്റ്", "പ്രോഗ്രാം"] }, hd = t.querySelector("h3");
      if (L2[m[1]] && hd && /[\u0D00-\u0D7F]/.test(hd.textContent)) hd.innerHTML = '<span class="zl">' + L2[m[1]][0] + '</span><br><span class="zl">' + L2[m[1]][1] + '</span>';
      t.setAttribute("role", "link"); t.addEventListener("click", function () { zpjOpen(m[1]); });
    });
    /* readable text: standard minimum sizes (min 12px, body 14.5px) */
    (function () {
      var busy = 0;
      var ZFIX = false; /* auto font-size fixer switched off (user, 15 Dec) */
      function fix(root) {
        if (!ZFIX) return;
        busy = 1;
        var w = document.createTreeWalker(root && root.nodeType === 1 ? root : document.body, NodeFilter.SHOW_TEXT), n, seen = new Set();
        while ((n = w.nextNode())) {
          var e = n.parentElement; if (!e || seen.has(e) || !n.textContent.trim()) continue; seen.add(e);
          if (e.closest("body>header,.zlg,svg,script,style,[data-zfs]")) continue;
          var o = e.getAttribute("data-zf0"); var f = o ? +o : parseFloat(getComputedStyle(e).fontSize);
          var t = f < 12 ? 12 : (f >= 12.9 && f < 14) ? 14.5 : 0;
          if (!o) e.setAttribute("data-zf0", f);
          if (t && e.style.getPropertyValue("font-size") !== t + "px") e.style.setProperty("font-size", t + "px", "important");
        }
        setTimeout(function () { busy = 0; }, 0);
      }
      var tm, pend = []; function later(ms) { if (busy) return; ms.forEach(function (m) { m.addedNodes.forEach(function (n) { pend.push(n.nodeType === 1 ? n : n.parentElement); }); if (m.type === "characterData" && m.target.parentElement) pend.push(m.target.parentElement); }); clearTimeout(tm); tm = setTimeout(function () { var r = pend; pend = []; r.forEach(function (n) { if (n && n.isConnected) fix(n); }); }, 150); }
      fix(); setTimeout(fix, 800); setTimeout(fix, 2500);
      new MutationObserver(later).observe(document.body, { childList: true, subtree: true, characterData: true });
    })();
    /* Our Journey: line runs from the first dot (2016) to the last, then on to the gallery dot */
    (function () {
      var tl = document.getElementById("tl"); if (!tl) return;
      var x = document.createElement("div"); x.id = "zext"; x.innerHTML = "<i></i>"; document.body.appendChild(x);
      var f = x.firstChild, top = 0, h = 0;
      function pos() {
        var ti = tl.querySelectorAll(".ti"), a = ti[0], l = ti[ti.length - 1];
        if (!a || !a.offsetHeight) { x.style.display = "none"; return; }
        tl.style.setProperty("--zst", (a.offsetTop + 24) + "px"); tl.style.setProperty("--zend", (l.offsetTop + 24) + "px");
        var tg = document.querySelector("#stories .tag"); if (!tg || !tg.offsetHeight) { x.style.display = "none"; return; }
        function off(e) { var t = 0, l2 = 0; while (e) { t += e.offsetTop; l2 += e.offsetLeft; e = e.offsetParent; } return { t: t, l: l2 }; }
        var X = off(tl).l + parseFloat(getComputedStyle(document.documentElement).fontSize) * 1.1;
        tg.style.removeProperty("margin-left"); var dot = parseFloat(getComputedStyle(tg, "::before").width) || 20, ob = off(tg);
        var dx = X - (ob.l + dot / 2); if (Math.abs(dx) < 40) { tg.style.setProperty("margin-left", dx + "px", "important"); }
        ob = off(tg); top = off(l).t + 24; h = Math.max(0, ob.t + tg.offsetHeight / 2 - dot / 2 + 1 - top);
        x.style.display = "block"; x.style.left = X + "px"; x.style.top = top + "px"; x.style.height = h + "px"; fill();
      }
      function fill() { if (!h) return; var p = (innerHeight * .6 - (top - scrollY)) / h; f.style.height = (Math.max(0, Math.min(1, p)) * 100) + "%"; }
      var rq = 0; addEventListener("scroll", function () { if (!rq) { rq = 1; requestAnimationFrame(function () { rq = 0; pos(); }); } }, { passive: true });
      addEventListener("resize", pos); addEventListener("load", pos); document.addEventListener("click", function (e) { if (e.target.closest(".znav")) setTimeout(pos, 120); });
      if (window.ResizeObserver) new ResizeObserver(pos).observe(document.body); setTimeout(pos, 500); pos();
    })();
    /* ZEST tab gallery: heading + follow button below the Instagram feed */
    (function () {
      var st = document.getElementById("stories"); if (!st || st.querySelector(".zgh")) return;
      var tg = st.querySelector(".tag"), ig = st.querySelector(".igw"), bt = st.querySelector(".zig-btn");
      if (tg) { tg.setAttribute("data-noi18n", ""); tg.textContent = T("ഇന്നത്തെ ZEST", "ZEST Today"); tg.insertAdjacentHTML("afterend", '<h2 class="ml zh2 in zgh" data-noi18n="" style="white-space:normal!important;overflow:visible!important;text-overflow:clip!important">' + T("ഇൻസ്റ്റാഗ്രാം പേജിലെ അപ്ഡേറ്റ്സ്", "Updates from Instagram") + '</h2>'); }
      if (ig && bt) ig.after(bt);
    })();
    /* ZEST tab About: first heading = “What is Zest for Peace?” */
    (function () {
      var a = document.getElementById("about"); if (!a) return;
      var h = a.querySelector("h2.ml"), q = a.querySelector(".q1");
      if (h && q && !h.__zq) { h.__zq = 1; h.textContent = q.textContent; }
    })();
    /* PRIME SPOT on home */
    var pv = document.createElement("section"); pv.id = "zprime2";
    pv.innerHTML = '<div class="wrap"><p class="tag" data-noi18n>App Exclusive</p><h2 class="ml zh2 in" data-noi18n>' + T("ZEST പ്രൈം സേവനങ്ങൾ", "ZEST PRIME SPOT") + '</h2>' + primeGrid(false).replace('class="zpg"', 'class="zpg" data-noi18n') + '</div>';
    if (ci) ci.after(pv); else document.body.appendChild(pv); wirePrime(pv);
    /* CTA buttons under PRIME SPOT and Projects (home) */
    function zcta(label, onGo) { var d = document.createElement("div"); d.className = "zu-more zcta"; d.setAttribute("data-noi18n", ""); d.innerHTML = '<a href="#">' + label + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>'; d.querySelector("a").onclick = function (e) { e.preventDefault(); onGo(); }; return d; }
    pv.querySelector(".wrap").appendChild(zcta(T("APP പ്രൈം സേവനങ്ങൾ കാണാം", "VIEW APP PRIME SERVICES"), function () { location.hash = "#tab-prime"; scrollTo(0, 0); }));
    (function () { var pg = document.querySelector("#programs .wrap"); if (!pg || pg.querySelector(".zcta")) return;
      pg.appendChild(zcta(T("പദ്ധതികൾ വിശദമായി കാണാം", "VIEW PROJECT DETAILS"), function () { location.hash = "#tab-zest"; setTimeout(function () { var z = document.getElementById("zproj"); if (z) z.scrollIntoView({ behavior: "smooth", block: "start" }); else scrollTo(0, 0); }, 120); })); })();
    /* suggestion box at the end of Home */
    var hs = document.createElement("section"); hs.id = "zsg-home"; hs.className = "zsgw"; hs.appendChild(sgBox(T("ഹോം", "Home"))); document.body.appendChild(hs);
    /* ZEST gallery (Telegram #ഗാലറി) – sits just above the suggestion box */
    var gs = document.createElement("script"); gs.src = "/gallery.js?v=13"; document.body.appendChild(gs);
    /* PRIME page */
    var vp = document.createElement("div"); vp.className = "zview"; vp.id = "zv-prime";
    vp.innerHTML = hero("/img/photo/prime.webp?v=1", "ZEST PRIME", T("APP EXCLUSIVE സേവനങ്ങൾ", "APP EXCLUSIVE services")) + '<div class="in" data-noi18n>' + primeGrid(true) +
      '<div class="zsg"><div class="zsg-h"><i>💡</i><span><b>' + T("ഇനി എന്തൊക്കെ വേണം?", "What else should we add?") + '</b><small>' + T("പുതിയ ഫീച്ചർ നിർദ്ദേശിക്കാം", "Suggest a new feature") + '</small></span></div>' +
      '<textarea rows="3" placeholder="' + T("നിങ്ങളുടെ ആശയം ഇവിടെ എഴുതൂ…", "Type your idea…") + '"></textarea><button type="button">' + T("സബ്മിറ്റ്", "Submit") + '</button></div></div>';
    after(vp); wirePrime(vp);
    vp.querySelector(".zsg button").onclick = function () {
      var ta = vp.querySelector(".zsg textarea"), v = ta.value.trim();
      if (!v) { ta.focus(); ta.classList.add("err"); setTimeout(function () { ta.classList.remove("err"); }, 900); return; }
      zWho(T("💡 ZEST PRIME – നിർദ്ദേശം", "💡 ZEST PRIME – Suggestion"), v);
    };
    /* ZEST page */
    var vz = document.createElement("div"); vz.className = "zview"; vz.id = "zv-zest";
    vz.innerHTML = hero("/img/photo/zest.webp?v=2", "ZEST for Peace", T("നാട് വളരാൻ നാടിനൊപ്പം", "Growing together with our village"));
    after(vz);
    /* ME page */
    var vm = document.createElement("div"); vm.className = "zview"; vm.id = "zv-me";
    vm.innerHTML = hero("/img/photo/me.webp?v=1", T("എന്റെ ZEST", "My ZEST"), T("ആപ്പിൽ എന്റെ ഇടം", "My space in the app"));
    after(vm);
    var vm2 = document.createElement("div"); vm2.className = "zview"; vm2.id = "zv-me2"; vm2.setAttribute("data-noi18n", "");
    document.body.appendChild(vm2); renderMe(vm2);
    /* "join" buttons anywhere → Me tab */
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href="#join"],a[href$="/#join"]');
      if (!a || nav.contains(a)) return; e.preventDefault(); e.stopPropagation(); ["zmhb", "bg"].forEach(function (id) { var b = document.getElementById(id); if (b && b.getAttribute("aria-expanded") === "true") b.click(); }); var zx = document.querySelector(".zdw.on .zdw-x, .zdw.open .zdw-x"); if (zx) zx.click(); go("me"); setTimeout(function () { var j = document.getElementById("join"); if (j) j.scrollIntoView({ behavior: "smooth" }); }, 80);
    }, true);
    nav.addEventListener("click", function (e) {
      var a = e.target.closest("a"); if (!a) return; var t = a.dataset.t; if (t === "info") return;
      e.preventDefault(); go(t);
    });
    addEventListener("hashchange", route);
    route();
  }
  function go(t) { if (t === "home") history.replaceState(null, "", location.pathname + location.search); else history.replaceState(null, "", "#tab-" + t); route(); scrollTo(0, 0); }
  function route() {
    var m = location.hash.match(/^#tab-(prime|zest|me)$/); var t = m ? m[1] : "home";
    html.setAttribute("data-zt", t); mark(t);
  }

  /* ---------- Me: family + cards + settings ---------- */
  var FK = "zestFamily";
  function fam() { try { return JSON.parse(localStorage.getItem(FK) || "[]") || []; } catch (e) { return []; } }
  function setFam(l) { try { localStorage.setItem(FK, JSON.stringify(l)); } catch (e) {} }
  var REL = ML ? ["ഭർത്താവ്", "ഭാര്യ", "മകൻ", "മകൾ", "അച്ഛൻ", "അമ്മ", "സഹോദരൻ", "സഹോദരി", "മറ്റുള്ളവ"] : ["Husband", "Wife", "Son", "Daughter", "Father", "Mother", "Brother", "Sister", "Other"];
  function renderMe(el) {
    try { localStorage.removeItem(FK); } catch (e) {}
    var WAI = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>';
    function bigc(c, cls, ttl, sub, icn) { return '<button type="button" class="zqrw ' + cls + '" data-c="' + c + '"><span class="zqtx"><b>' + ttl + '</b><small>' + sub + '</small></span><i>' + icn + '</i></button>'; }
    function chip(href, icn, ttl) { return '<a class="zqch" href="' + href + '"><i>' + icn + '</i><b>' + ttl + '</b></a>'; }
    el.innerHTML = '<div class="in zqsheet"><div class="zqgrab"></div>' +
      '<div class="zqchips">' +
      chip("#notify", ic("bell"), T("അറിയിപ്പ്", "Alerts")) +
      chip("#settings", ic("globe"), T("ഭാഷ", "Language")) +
      chip("#textsize", '<b class="zqaa">Aa</b>', T("അക്ഷരം", "Text")) +
      chip("#voice", '<b class="zqaa">🔊</b>', T("ശബ്ദം", "Voice")) +
      '</div>' +
      bigc("donor", "zqd", T("എന്റെ ഡോണർ കാർഡ്", "My donor card"), T("ബ്ലഡ് ബാങ്ക്", "Blood Bank"), ic("drop")) +
      bigc("stu", "zqs", T("എന്റെ പഠന ഇടം", "My study space"), "Students Corner", ic("cap")) +
      '<div class="zqpair"><button type="button" class="zqnt"><i>' + ic("bell") + '</i><b>' + T("അറിയിപ്പുകൾ", "Notifications") + '</b><small>' + T("Zest App അയച്ച എല്ലാ അറിയിപ്പുകളും", "Every update Zest App has sent") + '</small></button>' +
      '<button type="button" class="zqsg"><i>💡</i><b>' + T("നിർദ്ദേശങ്ങൾ", "Suggestions") + '</b><small>' + T("അഭിപ്രായങ്ങൾ പങ്കുവെക്കാം", "Share your feedback / ideas") + '</small></button></div>' +
      '<button type="button" class="zshb zqwa">' + WAI + '<span><b>' + T("APP വാട്സ്ആപ്പിൽ ഷെയർ ചെയ്യാം", "Share APP on WhatsApp") + '</b><small>' + T("ZEST ആപ്പ് കുടുംബത്തിനും കൂട്ടുകാർക്കും", "ZEST app for family & friends") + '</small></span><em>' + ic("arr") + '</em></button>' +
      '</div>';
    el.querySelector(".zqnt").onclick = function () { if (window.zOpenNotifs) zOpenNotifs(); };
    el.querySelector(".zqsg").onclick = function () { zWho(T("💡 നിർദ്ദേശം", "💡 Suggestion"), ""); };
    el.querySelector(".zshb").onclick = function () {
      var msg = T("നാട് വളരാൻ നാടിനൊപ്പം 🌿\n\nZEST for Peace-ന്റെ ആപ്പ് ഇപ്പോൾ ലഭ്യമാണ്. അറിയിപ്പുകൾ, ബ്ലഡ് ബാങ്ക്, ലൈബ്രറി, സ്റ്റുഡന്റ്സ് കോർണർ… എല്ലാം ഒരിടത്ത്.\n\n📲 ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യാൻ:\nhttps://zestforpeace.com/app/",
        "ZEST for Peace 🌿\n\nThe ZEST app is now available – updates, blood bank, library, students corner… all in one place.\n\n📲 Install the app:\nhttps://zestforpeace.com/app/");
      location.href = "https://wa.me/?text=" + encodeURIComponent(msg);
    };
    el.querySelector('[data-c=donor]').onclick = function () { loadMed(function () { ZestMed.open("blood"); }); };
    el.querySelector('[data-c=stu]').onclick = function () { clickHash("#students"); };
  }
  /* read aloud (🔊): phone's own text-to-speech */
  ready(function () {
    if (!("speechSynthesis" in window)) return;
    var SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="#0b5d8f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10H4Z" fill="#0b5d8f"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
    var pl = document.createElement("div"); pl.className = "zpl"; pl.setAttribute("data-noi18n", ""); pl.setAttribute("data-zfs", "");
    pl.innerHTML = '<button type="button" class="pp" aria-label="Pause"><i></i><i></i></button><div class="tt"><b></b><div class="bar"><span></span></div><small>' + T("🔊 വായിക്കുന്നു…", "🔊 Reading…") + '</small></div><button type="button" class="sp">1x</button><button type="button" class="x" aria-label="Close">✕</button>';
    document.body.appendChild(pl);
    var Q = [], qi = 0, rate = 1, cur = null, btn = null, paused = false, mlv = null, env = null;
    function voices() { var v = speechSynthesis.getVoices() || [], sm = "", se = ""; try { sm = localStorage.getItem("zestVoiceML") || ""; se = localStorage.getItem("zestVoiceEN") || ""; } catch (e) {}
      var pick = function (u) { return u ? v.filter(function (x) { return x.voiceURI === u; })[0] || null : null; };
      mlv = pick(sm) || v.filter(function (x) { return /^ml/i.test(x.lang); })[0] || null; env = pick(se) || v.filter(function (x) { return /^en[-_]IN/i.test(x.lang); })[0] || v.filter(function (x) { return /^en/i.test(x.lang); })[0] || null; }
    window.zVoiceReload = voices;
    voices(); if (speechSynthesis.onvoiceschanged !== undefined) speechSynthesis.onvoiceschanged = voices;
    function chunks(t) { var out = [], parts = String(t).replace(/\s+/g, " ").replace(/([.!?।\n:])\s+/g, "$1\u0001").split("\u0001"); parts.forEach(function (p) { while (p.length > 180) { var c = p.lastIndexOf(" ", 180); if (c < 60) c = 180; out.push(p.slice(0, c)); p = p.slice(c); } if (p.trim()) out.push(p.trim()); }); return out; }
    function prog() { pl.querySelector(".bar span").style.width = (Q.length ? Math.round(qi / Q.length * 100) : 0) + "%"; }
    function stop() { speechSynthesis.cancel(); Q = []; qi = 0; pl.classList.remove("on"); if (btn) btn.classList.remove("on"); btn = null; paused = false; pl.querySelector(".pp").classList.remove("ps"); }
    function next() {
      if (qi >= Q.length) { prog(); setTimeout(stop, 600); return; }
      var t = Q[qi], u = new SpeechSynthesisUtterance(t), ml = /[ഀ-ൿ]/.test(t);
      u.lang = ml ? "ml-IN" : "en-IN"; var v = ml ? mlv : env; if (v) u.voice = v; u.rate = rate;
      u.onend = function () { if (cur !== u) return; qi++; prog(); next(); };
      u.onerror = function (e) { if (cur !== u || e.error === "interrupted" || e.error === "canceled") return; stop(); alert(T("ഈ ഫോണിൽ മലയാളം ശബ്ദം ലഭ്യമല്ല. Settings → Text-to-speech → Google-ൽ മലയാളം ഡൗൺലോഡ് ചെയ്യൂ.", "Voice not available on this phone. Install a voice in Settings → Text-to-speech.")); };
      cur = u; speechSynthesis.speak(u);
    }
    function play(text, title, b) {
      stop(); text = String(text || "").replace(/[\u{1F000}-\u{1FAFF}\u{2190}-\u{21FF}\u{2300}-\u{23FF}\u{2460}-\u{24FF}\u{25A0}-\u{27BF}\u{2900}-\u{2BFF}\u{FE00}-\u{FE0F}\u{E0020}-\u{E007F}•·●▪]/gu, " ").replace(/\s{2,}/g, " ").trim(); Q = chunks(text); if (!Q.length) return; btn = b; if (b) b.classList.add("on");
      pl.querySelector(".tt b").textContent = "🔊 " + title; pl.classList.add("on"); prog(); next();
    }
    pl.querySelector(".pp").onclick = function () { var b = this; if (!paused) { speechSynthesis.pause(); paused = true; b.classList.add("ps"); } else { speechSynthesis.resume(); paused = false; b.classList.remove("ps"); if (!speechSynthesis.speaking) next(); } };
    pl.querySelector(".sp").onclick = function () { rate = rate === 1 ? 0.75 : 1; this.textContent = rate === 1 ? "1x" : "0.75x"; var keep = qi; speechSynthesis.cancel(); cur = null; qi = keep; paused = false; pl.querySelector(".pp").classList.remove("ps"); setTimeout(next, 80); };
    pl.querySelector(".x").onclick = stop;
    function txt(el) { return el ? el.textContent.replace(/\s+/g, " ").trim() : ""; }
    var IOSX = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    function add() {
      if (IOSX && !mlv) { document.querySelectorAll(".zspk").forEach(function (x) { x.remove(); }); return; } /* iPhone has no Malayalam voice: no 🔊 button rather than wrong speech */
      document.querySelectorAll(".z3k .z3ab,.card.tk .z3ab").forEach(function (ab) { var b = ab.querySelector(".zspk"); if (!b) { b = document.createElement("button"); b.type = "button"; b.className = "zspk"; b.setAttribute("aria-label", T("കേൾക്കാം", "Listen")); b.innerHTML = SPK; } if (ab.firstChild !== b) ab.insertBefore(b, ab.firstChild); });
      document.querySelectorAll(".zpk-f").forEach(function (f) { if (f.querySelector(".zspk")) return; var sh = f.querySelector(".zpk-sh"); if (!sh) return; var b = document.createElement("button"); b.type = "button"; b.className = "zspk"; b.setAttribute("aria-label", T("കേൾക്കാം", "Listen")); b.innerHTML = SPK; f.insertBefore(b, sh); });
    }
    document.addEventListener("click", function (e) {
      var b = e.target.closest(".zspk"); if (!b) return; e.preventDefault(); e.stopPropagation();
      if (b === btn && pl.classList.contains("on")) { stop(); return; }
      var c = b.closest(".z3k,.card.tk,.zpk"); if (!c) return;
      var title = txt(c.querySelector(".z3ti,.zpk-im h3")), body = "";
      if (c.classList.contains("zpk")) { body = txt(c.querySelector(".zpk-b p")) + ". " + [].map.call(c.querySelectorAll(".zpk-b li"), function (li) { return txt(li).replace(/^✓\s*/, ""); }).join(". "); }
      else { var d = c.querySelector(".zdet"); body = d ? txt(d) : ""; var cal = c.querySelector(".z3cal"), dl = c.querySelector(".z3dl"); if (!body && cal) body = (dl && /last/i.test(dl.textContent) ? T("അവസാന തീയതി ", "Last date ") : dl && /program/i.test(dl.textContent) ? T("തീയതി ", "Date ") : T("പോസ്റ്റ് ചെയ്തത് ", "Posted on ")) + txt(cal); }
      play(title + ". " + body, title, b);
    }, true);
    var at; new MutationObserver(function () { clearTimeout(at); at = setTimeout(add, 80); }).observe(document.body, { childList: true, subtree: true });
    add(); addEventListener("pagehide", function () { speechSynthesis.cancel(); });
  });
  /* reveal after the app layout is built (no website flash) */
  ready(function () { setTimeout(function () { requestAnimationFrame(function () { html.classList.remove("zboot"); }); }, 30); });
})();

/* ZEST App – round 17 Dec: no zoom, close X, spacing, one card size, footer, share box (app only) */
(function () {
  var inApp = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  if (!inApp) return;
  /* an app never zooms: lock pinch / double-tap zoom */
  try {
    var vm = document.querySelector('meta[name="viewport"]');
    if (vm) vm.setAttribute("content", "width=device-width, initial-scale=1, maximum-scale=1, minimum-scale=1, user-scalable=no, viewport-fit=cover");
    ["gesturestart", "gesturechange", "gestureend"].forEach(function (t) { document.addEventListener(t, function (e) { e.preventDefault(); }, { passive: false }); });
    document.addEventListener("touchmove", function (e) { if (e.touches && e.touches.length > 1) e.preventDefault(); }, { passive: false });
  } catch (e) {}
  var P = "html.zapp:not(#_a):not(#_b) body ";
  var X = "\\2715";
  var c = "";
  c += "html.zapp,html.zapp body{touch-action:pan-x pan-y!important;-webkit-text-size-adjust:100%!important}";
  /* ---- close X (top right, small) on every inner page ---- */
  var xs = ".w2-hd .x0,.w2-hd .x1,.mh>.bk,.zhx .zx,.zg-hd .x,#zpv .hh .bk,#znl .hd .bk";
  c += xs.split(",").map(function (q) { return P + q; }).join(",") + "{left:auto!important;right:13px!important;top:13px!important;width:27px!important;height:27px!important;background:rgba(19,128,184,.6)!important;font-size:0!important;color:transparent!important;border:1.5px solid rgba(255,255,255,.9)!important;border-radius:9px!important;box-shadow:0 4px 14px rgba(0,0,0,.35)!important}";
  c += xs.split(",").map(function (q) { return P + q + "::before"; }).join(",") + "{content:\"" + X + "\"!important;position:absolute!important;inset:0!important;color:#fff!important;font:800 14px/24px Inter,sans-serif!important;text-align:center!important}";
  c += P + "#zpv .sn{right:auto!important;left:14px!important}";
  /* ---- Revision planner + Pocket money hero = same photo hero as every page ---- */
  ["zrv", "zmy"].forEach(function (k) {
    var h = P + ".% .hd.zhx".replace("%", k);
    c += h + "{position:relative!important;padding:0!important;text-align:left!important;background:#0b3d5c!important;border-radius:0 0 28px 28px!important;overflow:hidden!important}";
    c += h + "::after{display:none!important}";
    c += h + "::before{content:\"\"!important;position:absolute!important;inset:0!important;z-index:2!important;background:linear-gradient(180deg,rgba(6,34,54,0) 35%,rgba(6,34,54,.25) 55%,rgba(6,34,54,.7) 78%,rgba(6,34,54,.92) 100%)!important;pointer-events:none}";
    c += h + " .zhimg{display:block!important;width:100%!important;max-width:none!important;height:auto!important;aspect-ratio:780/430!important;object-fit:cover!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important}";
    c += h + " h2{position:absolute!important;z-index:3!important;left:20px!important;right:20px!important;bottom:33px!important;margin:0!important;font:800 22px/1.25 Inter,\"Noto Sans Malayalam\",system-ui,sans-serif!important;color:#fff!important;text-align:left!important;text-shadow:0 1px 6px rgba(0,0,0,.35)}";
    c += h + " h2::before{content:\"\";display:block;width:36px;height:4px;border-radius:4px;margin-bottom:8px;background:linear-gradient(90deg,#ffc44d,#3fa7d6)}";
    c += h + " p{position:absolute!important;z-index:3!important;left:20px!important;right:20px!important;bottom:14px!important;margin:0!important;font:500 12.5px/1.3 Inter,\"Noto Sans Malayalam\",system-ui,sans-serif!important;color:#e3f1fa!important;text-align:left!important}";
    c += h + " .zx{z-index:4!important}";
  });
  /* ---- home: coming-soon badge bottom-right of the photo ---- */
  c += P + "#zprime2 .zpg .zsn{top:52px!important;right:7px!important;bottom:auto!important}";
  /* ---- gaps ---- */
  c += P + "#zprime2 .zcta{margin-top:12px!important}" + P + "#programs .zcta{margin-top:9.6px!important}" + P + "#zgh{padding-bottom:1px!important}";
  /* ---- project cards: full 5th line, small one-line button ---- */
  c += P + ".zpk p{-webkit-line-clamp:5!important;min-height:0!important}";
  c += P + ".zpk-more{white-space:nowrap!important;flex:none!important;padding:3px 8px!important}" + P + ".zpk-more span{font-size:9.5px!important;white-space:nowrap!important}";
  /* ---- gallery / YouTube CTAs = same size + colour as the other CTAs ---- */
  c += P + ".zg-more{margin:-6px 0 0!important}";
  c += P + ".zg-more button,html.zapp:not(#_a):not(#_b) body .vlink a.yt{display:inline-flex!important;align-items:center!important;gap:4px!important;width:auto!important;min-height:0!important;padding:4px 10px!important;border-radius:999px!important;border:1px solid transparent!important;background:linear-gradient(135deg,#1E90CF,#0B5D8F)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;font:800 9.5px/1.2 Inter,\"Noto Sans Malayalam\",sans-serif!important;letter-spacing:0!important;text-transform:none!important;box-shadow:0 4px 10px -3px rgba(11,93,143,.5)!important}";
  c += P + ".zg-more button *,html.zapp:not(#_a):not(#_b) body .vlink a.yt *{color:#fff!important;-webkit-text-fill-color:#fff!important}";
  c += P + ".zg-more button svg{width:10px!important;height:10px!important;stroke:#fff!important}";
  c += P + ".vlink a.yt svg{display:none!important}";
  /* ---- ONE CTA style everywhere: same dark blue, same size ---- */
  (function () {
    var CT = [".zpk-more", "#about .zrm", ".zig-btn", "#documentary a.yt", ".z3md", ".z3rm:not(.on)", ".zu-more a", ".zu-more button", ".zjw", ".zg-more button", ".vlink a.yt", "#zabout em", "#zwh .zwh-c em"];
    var sel = CT.map(function (x) { return P + x; }).join(",");
    var kid = CT.map(function (x) { return P + x + " *"; }).join(",");
    c += sel + "{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:4px!important;width:auto!important;min-height:0!important;padding:4px 10px!important;border-radius:999px!important;border:1px solid transparent!important;background:linear-gradient(135deg,#1E90CF,#0B5D8F)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;font:800 10px/1.2 Inter,\"Noto Sans Malayalam\",sans-serif!important;letter-spacing:0!important;text-transform:none!important;box-shadow:0 4px 10px -3px rgba(11,93,143,.5)!important;margin-bottom:0!important}";
    c += kid + "{color:#fff!important;-webkit-text-fill-color:#fff!important;stroke:#fff!important;background:transparent!important}";
    c += CT.map(function (x) { return P + x + " span"; }).join(",") + "{font-size:10px!important;font-weight:800!important}";
    c += CT.filter(function (x) { return x.indexOf(".yt") < 0 && x !== ".zpk-more"; }).map(function (x) { return P + x + " svg"; }).join(",") + "{width:11px!important;height:11px!important;stroke:#fff!important;display:inline-block!important}";
    /* same right arrow as the home page on every CTA except the project "Full details" (keeps its down chevron) */
    var AR = [".zig-btn", "#documentary a.yt", ".vlink a.yt", "#about .zrm", ".joinrow .btn"];
    c += AR.map(function (x) { return P + x + "::after"; }).join(",") + "{content:\"\"!important;display:inline-block!important;flex:none!important;width:11px!important;height:11px!important;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14M13 6l6 6-6 6'/%3E%3C/svg%3E\") center/contain no-repeat!important;animation:zuar 1.6s ease-in-out infinite!important}";
    c += P + "#about .zrm .zrc{display:none!important}";
    /* other light-blue buttons inside the app pages -> same dark blue */
    var PL = ["#zlib .no button", "#zlib button.rq", "#zmed .zbmore", "#zmed .zbold button", "#zprime .zp-nx", ".zs-tc em", ".zs-ad em"];
    c += PL.map(function (x) { return P + x; }).join(",") + "{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:4px!important;width:auto!important;min-height:0!important;padding:4px 10px!important;border-radius:999px!important;border:1px solid transparent!important;background:linear-gradient(135deg,#1E90CF,#0B5D8F)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;font:800 10px/1.2 Inter,\"Noto Sans Malayalam\",sans-serif!important;box-shadow:0 4px 10px -3px rgba(11,93,143,.5)!important}";
    c += PL.map(function (x) { return P + x + " *"; }).join(",") + "{color:#fff!important;-webkit-text-fill-color:#fff!important;stroke:#fff!important}";
    var BG = [".zsg button", ".zrv .sgb", ".go.zbgo", "#zmed .go.eqg", "#zmed .go", ".btn.lg[type=submit]", "#join button[type=submit]", ".zrv .sv", ".zrv .go"];
    c += BG.map(function (x) { return P + x; }).join(",") + "{display:flex!important;align-items:center!important;justify-content:center!important;gap:4px!important;width:fit-content!important;max-width:100%!important;min-height:0!important;height:auto!important;padding:4px 10px!important;margin-left:auto!important;margin-right:auto!important;border-radius:999px!important;font:800 10px/1.2 Inter,\"Noto Sans Malayalam\",sans-serif!important}";
    c += BG.map(function (x) { return P + x + " *"; }).join(",") + "{font-size:10px!important;font-weight:800!important}";
    c += [".zrv .sgb", ".go.zbgo", "#zmed .go.eqg", "#zmed .go", ".btn.lg[type=submit]", "#join button[type=submit]"].map(function (x) { return P + x; }).join(",") + "{background:linear-gradient(135deg,#1E90CF,#0B5D8F)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;border-color:transparent!important;box-shadow:0 4px 10px -3px rgba(11,93,143,.5)!important}";
    c += P + "#zlib button.rq{opacity:1!important}";
    /* ---- project card: better photo crop + shade, font and colour ---- */
    c += P + ".zpk{border:1px solid #cde3f2!important;box-shadow:0 16px 32px -16px rgba(11,93,143,.5)!important}";
    c += P + ".zpk-b p{font-size:13.5px!important;line-height:1.7!important;font-weight:500!important;color:#1f4560!important}";
    /* ---- project card: timeline style, dark brand blue ---- */
    (function () {
      var Q = P.replace("html.zapp:not(#_a):not(#_b)", "html.zapp:not(#_a):not(#_b):not(#_c)");
      c += Q + ".zpk{background:#fff!important;border:0!important;border-top:0!important;box-shadow:0 18px 34px -16px rgba(11,61,92,.6)!important}";
      c += Q + ".zpk-b p{border:0!important;padding:16px 4px 6px!important;color:#0b2a3d!important;font-weight:600!important;background:linear-gradient(180deg,rgba(30,144,207,.14) 0,rgba(30,144,207,0) 100%)!important;border-radius:0!important;box-shadow:none!important;margin-top:0!important}";
      
      c += Q + ".zpk ul{background:transparent!important;border:0!important;border-radius:0!important;position:relative!important;padding:6px 4px 6px 0!important}";
      c += Q + ".zpk ul:before{display:none!important}" + Q + ".zpk li::before{content:'';position:absolute;left:19.5px;top:50%;height:100%;width:3px;border-radius:3px;background:linear-gradient(180deg,#1E90CF,#0B3D5C)}" + Q + ".zpk:not(.op) li:nth-child(2)::before,html.zapp:not(#_a):not(#_b):not(#_c) body .zpk.op li:last-child::before{display:none!important}";
      c += Q + ".zpk li{position:relative!important;gap:14px!important;padding:10px 0!important;border:0!important}" + Q + ".zpk li+li{border-top:0!important}";
      /* baby-blue text area flows out of the photo (no gap, no box edge); collapsed card keeps the line going to the 3rd point */
      c += Q + ".zpk-b{padding-top:0!important}" + Q + ".zpk-im img{border-radius:18px 18px 0 0!important}" + Q + ".zpk-im:after{border-radius:18px 18px 0 0!important}";
      c += Q + ".zpk-b p{position:relative!important;isolation:isolate!important;margin:0 -6px!important;padding:20px 10px 10px!important;background:none!important;border:0!important;box-shadow:none!important}";
      c += Q + ".zpk-b p::before{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(180deg,rgba(30,144,207,.28) 0,rgba(30,144,207,.14) 55%,rgba(30,144,207,0) 100%);-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 12%,#000 88%,transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 12%,#000 88%,transparent 100%);border-radius:18px 18px 0 0}";
      c += Q + ".zpk:not(.op) ul{padding-bottom:12px!important}" + Q + ".zpk:not(.op) li:nth-child(2):not(:last-child)::before{display:block!important;height:calc(50% + 9px)!important}" + Q + ".zpk .zpk-cut{margin-top:-12px!important}" + Q + ".zpk:not(.op) .zpk-cut{margin-top:-16px!important}";
      c += Q + ".zpk li i{width:42px!important;height:42px!important;border-radius:50%!important;background:linear-gradient(135deg,#1E90CF,#0B3D5C)!important;color:#fff!important;display:grid!important;place-items:center!important;box-shadow:0 0 0 4px #fff,0 8px 14px -6px rgba(11,61,92,.8)!important;z-index:1}";
      c += Q + ".zpk li i svg{width:23px!important;height:23px!important}" + Q + ".zpk .zk .ac{stroke:#cfeeff!important}";
      c += Q + ".zpk li span{color:#0b2a3d!important;font-weight:700!important}" + Q + ".zpk-cut{border-top-color:#1380b8!important}";
      /*zpk-v6*/
      c += Q + ".zpk{border-radius:34px!important}" + Q + ".zpk-im{padding:0!important}" + Q + ".zpk-im img{border-radius:0!important;aspect-ratio:16/11.5!important}";
      c += Q + ".zpk-im:after{left:0!important;right:0!important;top:0!important;border-radius:0!important;background:linear-gradient(180deg,transparent 50%,rgba(6,34,56,.82))!important}";
      c += Q + ".zpk-im h3{left:20px!important;right:20px!important;bottom:16px!important;font-weight:800!important;font-size:21px!important}";
      c += Q + ".zpk-b{padding:0!important}" + Q + ".zpk-b p{margin:0!important;padding:14px 20px 4px!important;background:none!important}" + Q + ".zpk-b p::before{display:none!important}";
      c += Q + ".zpk ul,body .zpk:not(.op) ul{display:grid!important;grid-template-columns:minmax(0,1fr);gap:10px;padding:14px 16px 16px!important;margin:0!important;border-radius:0!important;box-sizing:border-box}";
      c += Q + ".zpk li,body .zpk li+li{display:flex!important;align-items:center!important;gap:9px!important;padding:12px!important;margin:0!important;background:#f1f8fd!important;border:0!important;border-radius:18px!important}";
      c += Q + ".zpk li::before," + Q + ".zpk:not(.op) li:nth-child(2):not(:last-child)::before{display:none!important}" + Q + ".zpk:not(.op) li:nth-child(n+3){display:none!important}";
      c += Q + ".zpk li i{width:40px!important;height:40px!important;font-style:normal!important}" + Q + ".zpk li i svg{display:none!important}" + Q + ".zpk li i .zem{font-size:19px;line-height:1;font-style:normal;filter:none}";
      c += Q + ".zpk li i{box-shadow:none!important;border:0!important;outline:0!important}";
      c += "@keyframes zeB{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@keyframes zeW{0%,100%{transform:rotate(0)}25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}@keyframes zeP{0%,100%{transform:scale(1)}50%{transform:scale(1.3)}}@keyframes zeS{0%,100%{transform:rotate(-10deg) translateX(-2px)}50%{transform:rotate(10deg) translateX(2px)}}@keyframes zeH{0%,60%,100%{transform:translateY(0) scale(1)}30%{transform:translateY(-5px) scale(1.12)}}";
      c += Q + ".zpk li i .zem{display:inline-block;animation:zeB 1.9s ease-in-out infinite}" + Q + ".zpk li:nth-child(5n+2) i .zem{animation:zeW 2s ease-in-out infinite .2s}" + Q + ".zpk li:nth-child(5n+3) i .zem{animation:zeP 1.8s ease-in-out infinite .4s}" + Q + ".zpk li:nth-child(5n+4) i .zem{animation:zeS 2.2s ease-in-out infinite .1s}" + Q + ".zpk li:nth-child(5n) i .zem{animation:zeH 2.1s ease-in-out infinite .6s}";
      c += Q + ".zpk li span{font-size:12px!important;line-height:1.35!important;font-weight:700!important}";
      c += Q + ".zpk .zpk-cut,body .zpk:not(.op) .zpk-cut{margin:0 0 2px!important}" + Q + ".zpk-cut:before{border-top:2px dashed #bcd9ec!important}";
    })();
    (function () {
      var P2 = P.replace("html.zapp:not(#_a):not(#_b)", "html.zapp:not(#_a):not(#_b):not(#_c)");
      var ALL = CT.concat(PL, BG);
      c += ALL.map(function (x) { return P2 + x; }).join(",") + "{font-size:10px!important;line-height:1.2!important}";
      c += ALL.map(function (x) { return P2 + x; }).join(",") + "{height:22px!important;box-sizing:border-box!important;padding-top:0!important;padding-bottom:0!important}";
      c += ALL.map(function (x) { return P2 + x + " span"; }).join(",") + "{font-size:10px!important;line-height:1.2!important}";
      /* hero button on the home photo: small centred pill, not a full-width bar */
      c += P2 + "#zabout em{width:max-content!important;max-width:calc(100% - 32px)!important;left:0!important;right:0!important;margin-left:auto!important;margin-right:auto!important}";
      /* Details / Remind buttons inside the cards: a little smaller so they never get cut off */
      c += P2 + ".z3md," + P2 + ".z3rm{height:20px!important;padding-left:8px!important;padding-right:8px!important;gap:3px!important;font-size:9.5px!important;min-width:0!important;flex:0 1 auto!important;white-space:nowrap!important;overflow:hidden!important}";
      c += P2 + ".z3md svg," + P2 + ".z3rm svg{width:9px!important;height:9px!important}";
      c += P2 + ".z3row{gap:5px!important;flex-wrap:nowrap!important;max-width:100%!important;min-width:0!important}";
    })();
    c += P + ".zrv .sv{background:linear-gradient(135deg,#1E90CF,#0B5D8F)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;border-color:transparent!important;box-shadow:0 4px 10px -3px rgba(11,93,143,.5)!important}";
    c += P + ".zdw-jn{background:linear-gradient(135deg,#1E90CF,#0B5D8F)!important;border-color:transparent!important;box-shadow:0 4px 10px -3px rgba(11,93,143,.5)!important}" + P + ".zdw-jn b,html.zapp body .zdw-jn small{color:#fff!important;-webkit-text-fill-color:#fff!important}" + P + ".zdw-jn em svg{stroke:#0B5D8F!important}";
  })();
  /* ---- documentary / sections separation ---- */
  c += "html.zapp[data-zt=zest]:not(#_a):not(#_b) body #clubs{margin-top:22px!important;border-top:1px solid #d6e6f1!important;border-radius:28px 28px 0 0!important;box-shadow:0 -14px 26px -20px rgba(11,61,92,.35)!important;position:relative!important}";
  /* ---- list page ---- */
  c += P + ".card.tk .z3im,html.zapp:not(#_a):not(#_b) body .card.tk .z3im[data-zoom],html.zapp:not(#_a):not(#_b) body .card.tk .z3im:has(.zpG){aspect-ratio:16/10!important;height:auto!important}";
  c += P + ".z3k .z3im,html.zapp:not(#_a):not(#_b) body .z3k .z3im:has(.zpG){height:160px!important;aspect-ratio:auto!important}";
  c += P + ".z3k .z3im img{width:100%!important;height:100%!important;object-fit:cover!important}";
  c += P + ".card.tk .z3im img,html.zapp:not(#_a):not(#_b) body .card.tk .z3im[data-zoom] img{width:100%!important;height:100%!important;object-fit:cover!important}";
  c += P + ".zth,html.zapp:not(#_a):not(#_b) body .zth img{transform:none!important;transition:none!important;pointer-events:none!important;-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-user-drag:none!important}";
  c += P + ".fsec.blk{margin-top:0!important;padding-top:20px!important}";
  /* ---- about page: smaller EN switch, heading higher ---- */
  c += P + "#about.za{padding-top:16px!important}";
  c += P + "#zabx{transform:scale(.82)!important;transform-origin:right center!important}";
  /* ---- 2026-12 round: about / CTA / footer tweaks ---- */
  (function () {
    var Z = "html.zapp[data-zt=zest]:not(#_a):not(#_b):not(#_c):not(#_d):not(#_e) body ", Q = "html.zapp:not(#_a):not(#_b):not(#_c):not(#_d) body ";
    /* Zest tab: all normal text 14.5px */
    c += [".zpk-b p", ".zpk-b li span", "#about .abt p:not(.q):not(.sig):not(.tag)", "#about .zt", "#about .zb p", "#about .ans p"].map(function (x) { return Z + x; }).join(",") + "{font-size:14.5px!important;line-height:1.7!important}";
    /* About section: all text black (header bars / white buttons keep their own colours) */
    c += ["#about .abt p", "#about .abt .q", "#about .abt .q2", "#about .tag", "#about h2", "#about .zt", "#about .zb p", "#about .zb li", "#about .ans p", "#about .ans li", "#about .stats>div>span", "#about .zc p", "#about .zc li"].map(function (x) { return Q + x; }).join(",") + "{color:#000!important}";
    /* About: remove the closing slogan line */
    c += Q + "#about .abt .sig{display:none!important}";
    /* Vision / Goals: one line, icon first, same blue gradient header */
    c += Q + "#about .zh,"+ Q + "#about .zc2 .zh{background:linear-gradient(135deg,#1E90CF,#0B5D8F)!important;padding:11px 14px!important;gap:11px!important;align-items:center!important}";
    c += Q + "#about .zh .zn{display:none!important}";
    c += Q + "#about .zh .ic{width:36px!important;height:36px!important;flex:none!important}";
    c += Q + "#about .zh>div{min-width:0!important}" + Q + "#about .zh h3{margin:0!important;font-size:16px!important;line-height:1.25!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}";
    /* Clubs CTA: one arrow only (the animated ::after one, same as the other CTAs) */
    c += Q + ".zjw svg{display:none!important}";
    /* Submit buttons: 10.5px + the same arrow as the other CTAs */
    var SB = [".zsg button", ".zrv .sgb", ".go.zbgo", "#zmed .go.eqg", "#zmed .go", ".btn.lg[type=submit]", "#join button[type=submit]", ".zrv .sv", ".zrv .go"];
    c += SB.map(function (x) { return Q + x; }).join(",") + "{font-size:10.5px!important}";
    c += SB.map(function (x) { return Q + x + " *"; }).join(",") + "{font-size:10.5px!important}";
    c += SB.filter(function (x) { return x.indexOf("type=submit") < 0; }).map(function (x) { return Q + x + ":not(:has(svg))::after"; }).join(",") + "{content:\"\"!important;display:inline-block!important;flex:none!important;width:11px!important;height:11px!important;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14M13 6l6 6-6 6'/%3E%3C/svg%3E\") center/contain no-repeat!important;animation:zuar 1.6s ease-in-out infinite!important}";
    c += [".btn.lg[type=submit]", "#join button[type=submit]"].map(function (x) { return Q + x + ":not(:has(svg))::before"; }).join(",") + "{position:static!important;order:2!important;transform:none!important;inset:auto!important;opacity:1!important;content:\"\"!important;display:inline-block!important;flex:none!important;width:11px!important;height:11px!important;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14M13 6l6 6-6 6'/%3E%3C/svg%3E\") center/contain no-repeat!important;animation:zuar 1.6s ease-in-out infinite!important}";
    /* footer: no "Contact" heading; Privacy / Terms small, no underline */
    c += Q + "footer#contact h3{display:none!important}";
    c += Q + "footer#contact a[href=\"/privacy/\"],"+ Q + "footer#contact a.zc-ft{font-size:10px!important;padding:4px 10px!important;margin:0 3px!important;gap:5px!important;text-decoration:none!important;font-weight:600!important}";
    c += Q + "footer#contact a[href=\"/privacy/\"]::before{width:11px!important;height:11px!important}";
    c += Q + "footer#contact .wrap>p{display:flex!important;justify-content:center!important;align-items:center!important;flex-wrap:wrap!important;gap:6px!important}";
  })();
  /* ---- footer ---- */
  c += P + "footer#contact .fg>div:first-child{display:none!important}";
  c += P + "footer#contact{padding-top:22px!important}" + P + "footer#contact .wrap>p{opacity:1!important;margin-top:1.1rem!important}";
  c += P + "footer#contact a[href=\"/privacy/\"]{display:inline-flex!important;align-items:center!important;gap:7px!important;padding:6px 14px!important;border-radius:999px!important;background:rgba(255,255,255,.14)!important;font-weight:600!important;opacity:1!important;color:#fff!important}";
  c += P + "footer#contact a[href=\"/privacy/\"]::before{content:\"\";width:14px;height:14px;background:no-repeat center/contain url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'/%3E%3Cpath d='M9 12l2 2 4-4'/%3E%3C/svg%3E\")}";
  c += P + "footer#contact .zc-sep{display:none!important}" + P + "footer#contact a.zc-ft{display:inline-flex!important;align-items:center!important;gap:7px!important;padding:6px 14px!important;margin:6px 0 0 6px!important;border-radius:999px!important;background:rgba(255,255,255,.14)!important;font-weight:600!important;opacity:1!important;color:#fff!important;text-decoration:none!important}";
  /* ---- Me tab: share box redesign ---- */
  c += P + ".zshr{overflow:hidden!important;padding:22px 18px 18px!important;border:0!important;border-radius:24px!important;background:linear-gradient(150deg,#0b3d5c,#1380b8 62%,#3fa7d6)!important;box-shadow:0 14px 28px -14px rgba(11,61,92,.6)!important}";
  c += P + ".zshr::before{content:\"\";position:absolute;right:-46px;top:-46px;width:150px;height:150px;border-radius:50%;background:rgba(255,255,255,.1)}" + P + ".zshr::after{content:\"\";position:absolute;left:-36px;bottom:-56px;width:130px;height:130px;border-radius:50%;background:rgba(255,255,255,.07)}";
  c += P + ".zshr>*{position:relative;z-index:1}";
  c += P + ".zshr i{font-size:0!important;width:62px!important;height:62px!important;margin:0 auto 12px!important;border-radius:18px!important;background:#fff url(/icons/icon-192.png) center/cover no-repeat!important;border:2px solid rgba(255,255,255,.85)!important;box-shadow:0 10px 22px rgba(0,0,0,.3)!important}";
  c += P + ".zshr>b{color:#fff!important}" + P + ".zshr>small{color:#d8eefa!important}";
  c += P + ".zshb{background:#fff!important;color:#128c4a!important;box-shadow:0 10px 20px -8px rgba(0,0,0,.4)!important}" + P + ".zshb svg{color:#25d366!important;fill:#25d366!important}";
  var st = document.createElement("style"); st.id = "zr4"; st.textContent = c; document.head.appendChild(st);
})();

/* Me tab: sheet layout */
(function () {
  var inApp = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  if (!inApp) return;
  var P = "html.zapp:not(#_a):not(#_b) body #zv-me2 ", c = "", F = "Inter,'Noto Sans Malayalam',system-ui,sans-serif";
  c += P + ".zqsheet{position:relative;margin-top:-26px!important;padding:12px 16px 20px!important;border-radius:28px 28px 0 0;background:#fff;box-shadow:0 -12px 24px -14px rgba(11,61,92,.35);font-family:" + F + "}";
  c += P + ".zqgrab{width:44px;height:5px;border-radius:3px;background:#d7e4ee;margin:0 auto 16px}";
  c += P + ".zqrw{display:flex!important;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:16px!important;margin:0 0 10px!important;border:0!important;border-radius:20px!important;text-align:left;cursor:pointer;font-family:" + F + "}";
  c += P + ".zqd{background:#fde8ec!important;--k:#c0254a}" + P + ".zqs{background:#e6f6ee!important;--k:#12804a}";
  c += P + ".zqtx{flex:1;min-width:0}" + P + ".zqtx b{display:block;font:800 15px/1.3 " + F + ";color:var(--k)}" + P + ".zqtx small{display:block;margin-top:3px;font:600 12px/1.3 " + F + ";color:#5d7f95}";
  c += P + ".zqrw i{flex:none;width:50px;height:50px;border-radius:16px;background:#fff;display:grid;place-items:center;color:var(--k);stroke:var(--k);font-style:normal}" + P + ".zqrw i svg{width:24px;height:24px}";
  c += P + ".zqchips{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:30px 0 16px}";
  c += P + ".zqch{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 4px;border-radius:16px;background:#f2f7fb;text-decoration:none;color:#1380b8;stroke:#1380b8}";
  c += P + ".zqch i{display:grid;place-items:center;height:24px;font-style:normal}" + P + ".zqch i svg{width:22px;height:22px}" + P + ".zqaa{font:800 15px/1 " + F + ";color:#1380b8}";
  c += P + ".zqch>b{font:700 11px/1.2 " + F + ";color:#0b2a3d}";
  /* WhatsApp CTA */
  c += P + ".zqwa{position:relative;display:flex!important;align-items:center;gap:14px;width:100%;margin:0!important;padding:14px 16px!important;border:0!important;border-radius:20px!important;text-align:left;background:linear-gradient(135deg,#2fd873,#128c4a)!important;color:#fff!important;box-shadow:0 14px 24px -12px rgba(18,140,74,.75)!important;overflow:hidden;font-family:" + F + "}";
  c += P + ".zqwa::after{content:\"\";position:absolute;right:-30px;top:-34px;width:110px;height:110px;border-radius:50%;background:rgba(255,255,255,.13)}";
  c += P + ".zqwa>svg{flex:none;width:44px!important;height:44px!important;padding:10px;box-sizing:border-box;border-radius:14px;background:#fff;color:#25d366!important;fill:#25d366!important}";
  c += P + ".zqwa span{position:relative;z-index:1;flex:1;min-width:0}" + P + ".zqwa span b{display:block;font:800 15px/1.3 " + F + ";color:#fff}" + P + ".zqwa span small{display:block;margin-top:2px;font:600 11.5px/1.3 " + F + ";color:#dcf8e8}";
  c += P + ".zqwa em{position:relative;z-index:1;flex:none;width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.22);display:grid;place-items:center;font-style:normal;color:#fff}" + P + ".zqwa em svg{width:18px;height:18px;stroke:#fff;fill:none}";
  c += P + ".zqpair{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin:0 0 10px}";
  c += P + ".zqnt,.zqsg{display:grid!important;grid-template-columns:34px minmax(0,1fr);align-items:center;column-gap:8px;row-gap:6px;width:100%;margin:0!important;padding:12px!important;border:1.5px solid #cfe4f3!important;border-radius:20px!important;background:#fff!important;text-align:left;cursor:pointer;font-family:" + F + "}";
  c += P + ".zqnt i,.zqsg i{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;font-size:17px;font-style:normal}";
  c += P + ".zqnt i{background:#e8f3fb;color:#1380b8;stroke:#1380b8}" + P + ".zqnt i svg{width:19px;height:19px}" + P + ".zqsg i{background:#fff4dc}";
  c += P + ".zqnt b,.zqsg b{display:block;font:800 14px/1.25 " + F + ";color:#0b2a3d}";
  c += P + ".zqnt small,.zqsg small{grid-column:1/3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin:0;font:600 11px/1.4 " + F + ";color:#7a8b96}";
  c += "@keyframes zqar{0%,100%{background-position:38% 50%}50%{background-position:66% 50%}}";
  c += P + ".zqnt,.zqsg{position:relative!important;grid-template-columns:34px minmax(0,1fr) 26px!important;padding-bottom:12px!important}"+P+".zqnt small,.zqsg small{grid-column:1/3!important;font-size:10.5px!important}";
  c += P + ".zqnt::after,.zqsg::after{content:\"\";grid-column:3;grid-row:2;align-self:end;justify-self:end;width:26px;height:26px;border-radius:50%;background:#e8f3fb url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231380b8' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14M13 6l6 6-6 6'/%3E%3C/svg%3E\") 50% 50%/13px no-repeat;animation:zqar 1.6s ease-in-out infinite}";
  c += P + ".zqwa{gap:10px!important;padding:9px 12px!important;border-radius:16px!important}";
  c += P + ".zqwa>svg{width:36px!important;height:36px!important;padding:8px!important;border-radius:11px!important}";
  c += P + ".zqwa span b{font-size:13px!important}" + P + ".zqwa span small{font-size:10.5px!important;margin-top:1px!important}";
  c += P + ".zqwa em{width:26px!important;height:26px!important}" + P + ".zqwa em svg{width:15px!important;height:15px!important}";
  c += P + ".zqwa{gap:8px!important;padding:7px 10px!important;border-radius:14px!important;box-shadow:0 8px 14px -10px rgba(18,140,74,.7)!important}";
  c += P + ".zqwa>svg{width:28px!important;height:28px!important;padding:6px!important;border-radius:9px!important}";
  c += P + ".zqwa span small{display:none!important}" + P + ".zqwa span b{font-size:12.5px!important}";
  c += P + ".zqwa em{width:22px!important;height:22px!important}" + P + ".zqwa em svg{width:13px!important;height:13px!important}" + P + ".zqwa::after{display:none!important}";
  c += P + ".zqwa{width:fit-content!important;max-width:100%;margin:0 auto!important;padding:7px 8px 7px 8px!important;gap:8px!important;border-radius:999px!important;box-shadow:0 8px 16px -8px rgba(18,140,74,.75)!important}";
  c += P + ".zqwa::after{display:none!important}" + P + ".zqwa span small{display:none!important}";
  c += P + ".zqwa>svg{width:30px!important;height:30px!important;padding:6px!important;border-radius:50%!important}";
  c += P + ".zqwa span b{font-size:12.5px!important;white-space:nowrap}";
  c += P + ".zqwa em{width:24px!important;height:24px!important}" + P + ".zqwa em svg{width:13px!important;height:13px!important}";
  c += P + ".zqnt,.zqsg{grid-template-columns:26px minmax(0,1fr) 24px!important;column-gap:6px!important;padding:11px 9px 11px 10px!important}";
  c += P + ".zqnt i,.zqsg i{width:26px!important;height:26px!important;border-radius:9px!important;font-size:13px!important}" + P + ".zqnt i svg{width:15px!important;height:15px!important}";
  c += P + ".zqnt b,.zqsg b{grid-column:2/4!important;font-size:12.5px!important;overflow-wrap:normal!important;word-break:normal!important}";
  c += P + ".zqnt small,.zqsg small{-webkit-line-clamp:3!important;font-size:10.5px!important}";
  c += P + ".zqnt::after,.zqsg::after{width:24px!important;height:24px!important;background-size:12px!important}";
  var st = document.createElement("style"); st.id = "zme3"; st.textContent = c; document.head.appendChild(st);
})();
