/* ZEST Ai – in-app helper. Answers only from the app's own information (server: Supabase function zest-ai).
   App only (installed / standalone). Round button at the bottom right, opens a chat sheet. */
(function () {
  var inApp = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true || /[?&]zai=1/.test(location.search);
  if (!inApp || window.__zai) return; window.__zai = 1;
  var URL_ = "https://lauftdyrlnhbimqokgye.supabase.co/functions/v1/zest-ai";
  function ml() { return window.ZestLang && ZestLang.get() === "ml"; }
  function T(m, e) { return ml() ? m : e; }
  var H = []; try { H = JSON.parse(sessionStorage.getItem("zaiH") || "[]"); } catch (e) {}
  var busy = false;

  var css =
    "@font-face{font-family:'ZestAiP';font-weight:600;font-display:swap;src:url(/fonts/poppins-600.woff2) format('woff2')}" +
    "@font-face{font-family:'ZestAiN';font-weight:800;font-display:swap;src:url(/fonts/nunito-800.woff2) format('woff2')}@font-face{font-family:'ZestAiF';font-weight:500;font-display:swap;src:url(/fonts/ai-fredoka.woff2) format('woff2')}@font-face{font-family:'ZestAiQ';font-weight:700;font-display:swap;src:url(/fonts/quicksand-700.woff2) format('woff2')}" +
    '#zaiB{position:fixed!important;right:12px!important;bottom:calc(84px + env(safe-area-inset-bottom,0px))!important;z-index:60!important;width:48px!important;height:48px!important;padding:0!important;margin:0!important;border:0!important;border-radius:0!important;overflow:visible!important;background:none!important;box-shadow:none!important;display:block!important;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '#zaiB img.m{display:block;width:48px;height:48px;filter:drop-shadow(0 3px 5px rgba(60,80,160,.3));animation:zaiBob 3s ease-in-out infinite}#zaiB .ab{position:absolute;right:-4px;top:-4px;font:500 6.4px/1 ZestAiF,Inter,sans-serif;color:#fff;padding:2px 3.5px 1.8px;border-radius:999px;border:1px solid #fff;background:linear-gradient(135deg,#1A7FC1,#7B5CE6);box-shadow:0 2px 6px rgba(91,108,232,.35);animation:zaiBob 3s ease-in-out infinite}#zaiB .ab .ai{position:relative;display:inline-block}#zaiB .ab svg{position:absolute;left:50%;top:-2.4px;width:4.5px;height:4.5px;transform:translateX(-50%)}@keyframes zaiBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}' +
    '@keyframes zaiTw{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.65);opacity:.6}}' +
    '#zaiB:active{transform:scale(.94)}html.zai-open #zaiB,html.zai-open .znav{display:none!important}html.zai-open body{overflow:hidden}' +
    '#zaiS{position:fixed;inset:0;z-index:2147483000;background:rgba(8,30,50,.45);display:none;align-items:flex-end;justify-content:center}html.zai-open #zaiS{display:flex}' +
    '#zaiP{width:100%;max-width:520px;height:calc(100% - 40px);background:linear-gradient(165deg,#D9EEFC 0%,#EEF2FD 35%,#FFF1DC 62%,#E3F6E9 100%);border-radius:26px 26px 0 0;display:flex;flex-direction:column;overflow:hidden;animation:zaiUp .28s ease;font-family:Inter,"Noto Sans Malayalam",sans-serif}' +
    '@keyframes zaiUp{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}' +
    '#zaiP .zh{display:flex;align-items:center;gap:10px;padding:14px 16px 6px}' +
    '#zaiP .zh .t{flex:1;text-align:center;font:800 19px ZestAiN,Inter,sans-serif;color:#22306B;letter-spacing:.3px}#zaiP .zh .t .g{background:linear-gradient(90deg,#1A7FC1,#7B5CE6);-webkit-background-clip:text;background-clip:text;color:transparent}#zaiP .zh .t sup{font-size:10px;color:#F5B83D;margin-left:2px;vertical-align:10px}' +
    '#zaiP .zh button{width:34px;height:34px;border:0;border-radius:50%;background:#fff;color:#5B6CE8;line-height:1;cursor:pointer;box-shadow:0 2px 10px rgba(60,80,160,.12);display:flex;align-items:center;justify-content:center;padding:0}#zaiP .zh .zclr{visibility:hidden}html.zai-has #zaiP .zh .zclr{visibility:visible}' +
    '#zaiP{position:relative}#zaiP .zh,#zaiM,#zaiC,#zaiF{position:relative;z-index:1}#zaiP .zdc{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}#zaiP .zdc>*{position:absolute;display:block}' +
    '#zaiP .zdc .o{border-radius:50%;filter:blur(2px);animation:zaiOr 7s ease-in-out infinite}#zaiP .zdc .o1{width:170px;height:170px;left:-60px;top:70px;background:radial-gradient(circle,rgba(39,164,242,.28),transparent 70%)}#zaiP .zdc .o2{width:200px;height:200px;right:-70px;top:150px;background:radial-gradient(circle,rgba(123,92,230,.26),transparent 70%);animation-delay:1.5s}#zaiP .zdc .o3{width:150px;height:150px;left:20px;bottom:240px;background:radial-gradient(circle,rgba(232,111,181,.2),transparent 70%);animation-delay:3s}' +
    '#zaiP .zdc .r{border:2px solid rgba(91,108,232,.22);border-radius:50%;animation:zaiOr 6s ease-in-out infinite}#zaiP .zdc .r1{width:22px;height:22px;left:30px;top:120px}#zaiP .zdc .r2{width:14px;height:14px;right:48px;top:230px;border-color:rgba(232,111,181,.35);animation-delay:2s}#zaiP .zdc .r3{width:18px;height:18px;left:60px;top:330px;border-color:rgba(39,164,242,.35);animation-delay:1s}' +
    '#zaiP .zdc .d{width:7px;height:7px;border-radius:50%;background:#7B5CE6;opacity:.35;animation:zaiTw 2.4s ease-in-out infinite}#zaiP .zdc .d1{right:36px;top:110px}#zaiP .zdc .d2{left:44px;top:230px;background:#F5B83D;animation-delay:.8s}#zaiP .zdc .d3{right:70px;top:330px;background:#27A4F2;animation-delay:1.4s}' +
    '#zaiP .zdc .e{font-style:normal;font-size:22px;opacity:.55;animation:zaiFl 6s ease-in-out infinite}#zaiP .zdc .e1{left:22px;top:170px}#zaiP .zdc .e2{right:26px;top:190px;animation-delay:1.5s}#zaiP .zdc .e3{left:34px;top:410px;animation-delay:3s}#zaiP .zdc .e4{right:34px;top:420px;animation-delay:4s}' +
    '@keyframes zaiOr{0%,100%{transform:translate(0,0)}50%{transform:translate(10px,-14px)}}@keyframes zaiFl{0%,100%{transform:translateY(0) rotate(-8deg)}50%{transform:translateY(-14px) rotate(8deg)}}' +
    '#zaiP .zh{position:relative;padding:12px 14px 4px}#zaiP .zh .t{position:absolute;left:0;right:0;pointer-events:none;font-size:17px}#zaiP .zh .zrt{margin-left:auto;display:flex;gap:7px;position:relative;z-index:1}#zaiP .zh button{background:rgba(255,255,255,.9);border:1.5px solid rgba(123,92,230,.18);box-shadow:0 2px 8px rgba(91,108,232,.14);transition:transform .15s}#zaiP .zh button:active{transform:scale(.88)}#zaiP .zh .zrf.sp svg{animation:zaiSpin .6s ease}@keyframes zaiSpin{to{transform:rotate(360deg)}}' +
    '#zaiP .zh .zx{margin-left:auto}#zaiP .zh .zrf,#zaiP .zh .zx{position:relative;z-index:1}' +
    '#zaiM .zhero{display:flex;flex-direction:column;align-items:center;text-align:center;margin:auto 0;padding:0 8px}' +
    '#zaiM .zaiLg{position:relative;width:104px;height:104px;display:flex;align-items:center;justify-content:center}#zaiM .zaiLg:before{content:"";position:absolute;inset:8px;border-radius:50%;background:radial-gradient(circle,rgba(123,92,230,.28),rgba(39,164,242,.14) 55%,transparent 72%);animation:zaiGl 3.2s ease-in-out infinite}#zaiM .zaiLg img{position:relative;width:88px;height:88px;object-fit:contain;filter:drop-shadow(0 10px 12px rgba(60,80,160,.3));animation:zaiHero 4s ease-in-out infinite}' +
    '#zaiM .zaiLg i{position:absolute;font-style:normal;color:#F5B83D;animation:zaiTw 1.8s ease-in-out infinite}#zaiM .zaiLg .s1{left:0;top:22px;font-size:18px}#zaiM .zaiLg .s2{right:4px;top:18px;font-size:20px;color:#7B5CE6;animation-delay:.5s}#zaiM .zaiLg .s3{right:8px;bottom:22px;font-size:15px;color:#27A4F2;animation-delay:1s}#zaiM .zaiLg .s4{left:10px;bottom:14px;font-size:12px;color:#E86FB5;animation-delay:1.4s}' +
    '@keyframes zaiHero{0%,100%{transform:translateY(0) rotate(-3deg)}25%{transform:translateY(-12px) rotate(2deg)}50%{transform:translateY(0) rotate(4deg) scale(1.04)}75%{transform:translateY(-7px) rotate(-2deg)}}@keyframes zaiGl{0%,100%{transform:scale(.9);opacity:.7}50%{transform:scale(1.12);opacity:1}}' +
    '#zaiM .zhero h2{margin:14px 0 0;font:800 20px/1.4 Inter,"Noto Sans Malayalam",sans-serif;color:#16213f}#zaiM .zhero h2 .g{display:block;padding:2px 0;background:linear-gradient(90deg,#1A7FC1,#7B5CE6);-webkit-background-clip:text;background-clip:text;color:transparent}' +
    '#zaiM .zhero p{margin:6px 0 0;font-size:12.5px;color:#6A7A99;line-height:1.5}' +
    '#zaiM{flex:1;overflow-y:auto;padding:8px 14px 16px;display:flex;flex-direction:column;gap:12px;-webkit-overflow-scrolling:touch}' +
    '#zaiM .u{align-self:flex-end;background:linear-gradient(135deg,#5B6CE8,#8A5CE6);color:#fff;padding:10px 14px;border-radius:18px 18px 6px 18px;font-size:14.5px;max-width:80%;word-wrap:break-word}' +
    '#zaiM .b{align-self:flex-start;background:#fff;color:#16324a;padding:11px 14px;border-radius:18px 18px 18px 6px;font-size:14.3px;line-height:1.6;max-width:86%;box-shadow:0 2px 10px rgba(91,108,232,.1);word-wrap:break-word}' +
    '#zaiM .b a.zl{display:inline-block;margin:2px 0 2px 4px;color:#5B6CE8;font-weight:800;text-decoration:none;background:#EDEBFD;padding:2px 9px;border-radius:999px;font-size:12px;white-space:nowrap;vertical-align:1px}' +
    '#zaiM .b a.zsec{display:flex;align-items:center;gap:6px;margin-top:10px;padding:8px 12px;border-radius:12px;background:linear-gradient(135deg,#EAF2FD,#EEE9FE);color:#3B3F8F;font-weight:700;font-size:13px;text-decoration:none;width:fit-content}' +
    '#zaiM .b small.zn{display:block;margin-top:6px;font-size:10px;line-height:1.3;color:#A0A8BF}' +
    '#zaiM .b.dots{position:static;left:auto;right:auto;top:auto;bottom:auto;transform:none;width:auto;height:auto;display:block;padding:14px 16px}' +
    '#zaiM .dots span{display:inline-block;width:7px;height:7px;margin:0 2px;border-radius:50%;background:#9C8CF0;animation:zaiD 1s infinite}#zaiM .dots span:nth-child(2){animation-delay:.15s}#zaiM .dots span:nth-child(3){animation-delay:.3s}' +
    '@keyframes zaiD{0%,80%,100%{opacity:.3;transform:translateY(0)}40%{opacity:1;transform:translateY(-4px)}}' +
    '#zaiC{display:flex;gap:8px;overflow-x:auto;padding:4px 14px 10px;-webkit-overflow-scrolling:touch;scrollbar-width:none}#zaiC::-webkit-scrollbar{display:none}' +
    '#zaiC button{flex:none;border:0;background:rgba(255,255,255,.85);border-radius:999px;padding:8px 13px;font:600 12px Inter,"Noto Sans Malayalam",sans-serif;color:#3B3F8F;box-shadow:0 2px 8px rgba(91,108,232,.1);cursor:pointer;white-space:nowrap}#zaiC button:active{background:#EDEBFD}' +
    '#zaiF{margin:0 12px calc(14px + env(safe-area-inset-bottom,0px));padding:5px;border-radius:26px;background:linear-gradient(135deg,#BFE3FA,#E6DEFB,#FFE9C9);box-shadow:0 6px 20px rgba(91,108,232,.15)}' +
    '#zaiF .bx{background:#fff;border-radius:21px;padding:12px 12px 10px;min-height:118px;display:flex;flex-direction:column;justify-content:space-between}' +
    '#zaiF .zic{animation:zaiIc 3s ease-in-out infinite;transform-origin:50% 60%}#zaiF .zic .st{transform-box:fill-box;transform-origin:center;animation:zaiTw 1.8s ease-in-out infinite}#zaiF .zic .sd{animation:zaiTw 1.8s .6s ease-in-out infinite}@keyframes zaiIc{0%,100%{transform:rotate(-6deg) translateY(0)}50%{transform:rotate(6deg) translateY(-2px)}}' +
    '#zaiF .ir{display:flex;align-items:flex-start;gap:10px;padding:6px 4px 22px}#zaiF .ir svg{flex:none}' +
    '#zaiF input{flex:1;min-width:0;border:0;background:none;padding:2px 0;font:15.5px Inter,"Noto Sans Malayalam",sans-serif;color:#16324a;outline:none}' +
    '#zaiF .br{display:flex;align-items:center;justify-content:space-between}' +
    '#zaiF button{width:42px;height:42px;flex:none;border:0;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}' +
    '#zaiF .zmic{background:#F1F3FA;color:#3B3F8F}#zaiF .zmic.on{background:#E5484D;color:#fff;animation:zaiTw 1s infinite}' +
    '#zaiF button[type=submit]{background:#16213f;box-shadow:0 4px 12px rgba(22,33,63,.3)}#zaiF button:disabled{opacity:.5}';

  var BIRD = '/icons/zest-ai-bird.webp?v=2';
  var ICON = '<img class="m" src="' + BIRD + '" alt="ZEST Ai" draggable="false">';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var SEC = {
    about: ["ℹ️", "ZEST-നെ കുറിച്ച്", "About ZEST", "#zgo-zest-about"], projects: ["📚", "ZEST പ്രോജക്ടുകൾ", "ZEST projects", "#zgo-zest-zproj"],
    clubs: ["👥", "ZEST ക്ലബ്ബുകൾ", "ZEST clubs", "#zgo-home-clubs"], prime: ["⭐", "പ്രൈം സേവനങ്ങൾ", "PRIME services", "#zgo-home-zprime2"],
    programs: ["📅", "ZEST പ്രോഗ്രാമുകൾ", "ZEST programmes", "ci-program"], info: ["📢", "പ്രധാന അറിയിപ്പുകൾ", "Info Centre", "ci-info"],
    jobs: ["💼", "ജോലി ഒഴിവുകൾ", "Job updates", "ci-job"], blood: ["🩸", "ബ്ലഡ് ബാങ്ക്", "Blood Bank", "#med-blood"],
    medical: ["🦽", "മെഡിക്കൽ ഉപകരണങ്ങൾ", "Medical equipment", "#med-eq"], library: ["📖", "ZEST ലൈബ്രറി", "ZEST Library", "#zlib"]
  };
  function go(k) {
    var x = SEC[k]; if (!x) return; close();
    setTimeout(function () {
      var a = document.querySelector('.zdw a[href$="' + x[3] + '"], a.zdw-tl[href$="' + x[3] + '"], a.zdw-mn[href$="' + x[3] + '"]');
      if (a) a.click(); else location.hash = x[3].replace(/^#/, "");
    }, 120);
  }
  function fmt(t) {
    var ids = [], sec = "";
    t = String(t).replace(/\[{1,2}\s*sec[:\s]+([a-z]+)\s*\]{1,2}/gi, function (_, k) { k = k.toLowerCase(); if (!sec && SEC[k]) sec = k; return ""; }).trim();
    t = String(t).replace(/\[{1,2}\s*post[:\s]+([0-9a-f-]{36})\s*\]{1,2}/gi, function (_, id) { if (ids.length >= 3) return ""; ids.push(id); return "\u0003" + (ids.length - 1) + "\u0004"; });
    var h = esc(t.replace(/\*\*(.+?)\*\*/g, "\u0001$1\u0002").replace(/^\s*[\*\-]\s+/gm, "• ")).replace(/\u0001/g, "<b>").replace(/\u0002/g, "</b>").replace(/\n/g, "<br>");
    h = h.replace(/(\+91[\s\d]{10,14}\d)/g, function (n) { return '<a href="https://wa.me/' + n.replace(/\D/g, "") + '" target="_blank" rel="noopener" style="color:#1A7FC1;font-weight:700">' + n + "</a>"; });
    h = h.replace(/\s*\u0003(\d)\u0004/g, function (_, k) { return ' <a class="zl" href="/centreinfo/#p-' + encodeURIComponent(ids[+k]) + '">' + T("കാണുക →", "View →") + "</a>"; });
    if (sec && SEC[sec]) h += '<a class="zsec" href="#" data-sec="' + sec + '">' + SEC[sec][0] + " " + T(SEC[sec][1], SEC[sec][2]) + " →</a>";
    return h + '<small class="zn">' + "This is an AI, it may sometimes make mistakes." + "</small>";
  }
  var STAR = '<svg viewBox="0 0 32 32"><path d="M16 2c1 7 4 10 11 11-7 1-10 4-11 11-1-7-4-10-11-11 7-1 10-4 11-11z" fill="#FFC85C"/></svg>';
  function mas(sm) { return '<div class="zmas' + (sm ? " " + sm : "") + '"><img src="' + BIRD + '" alt=""></div>'; }
  var root, M, I, S;
  function build() {
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var b = document.createElement("button"); b.id = "zaiB"; b.setAttribute("data-noi18n", ""); b.type = "button"; b.setAttribute("aria-label", "ZEST Ai"); b.innerHTML = ICON;
    b.addEventListener("click", open); document.body.appendChild(b);
    root = document.createElement("div"); root.id = "zaiS"; root.setAttribute("data-noi18n", ""); root.setAttribute("role", "dialog"); root.setAttribute("aria-label", "ZEST Ai");
    var MIC = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
    root.innerHTML = '<div id="zaiP"><div class="zh"><button type="button" class="zrf" aria-label="New chat"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/></svg></button><div class="t">ZEST <span class="g">Ai</span><sup>✦</sup></div><button type="button" class="zx" aria-label="Close"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
      '<div id="zaiM"></div><div id="zaiC"></div><form id="zaiF"><div class="bx"><div class="ir"><svg class="zic" width="26" height="26" viewBox="0 0 32 32"><defs><linearGradient id="zaiG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#27A4F2"/><stop offset=".55" stop-color="#7B5CE6"/><stop offset="1" stop-color="#E86FB5"/></linearGradient></defs><path d="M16 3C8.8 3 3 8 3 14.3c0 3.5 1.8 6.6 4.6 8.6L6.8 28l5.4-3.1c1.2.3 2.5.4 3.8.4 7.2 0 13-5 13-11.3S23.200 3 16 3z" fill="url(#zaiG)"/><path class="st" d="M16 8.5c.6 3.3 2 4.7 5.3 5.3-3.300.6-4.700 2-5.300 5.300-.6-3.300-2-4.700-5.300-5.300 3.300-.6 4.700-2 5.300-5.300z" fill="#fff"/><circle class="sd" cx="23.500" cy="9" r="1.400" fill="#FFE08A"/></svg><input type="text" maxlength="300" autocomplete="off" enterkeyhint="send"></div>' +
      '<div class="br"><button type="button" class="zmic" aria-label="Voice">' + MIC + '</button><button type="submit" aria-label="Send"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M3 11l18-8-8 18-2-8z"/></svg></button></div></div></form></div>';
    document.body.appendChild(root);
    M = root.querySelector("#zaiM"); I = root.querySelector("input"); S = root.querySelector("#zaiF button[type=submit]");
    root.querySelector(".zh .zx").addEventListener("click", close);
    root.querySelector(".zh .zrf").addEventListener("click", function () { var b = this; b.classList.remove("sp"); void b.offsetWidth; b.classList.add("sp"); if (busy) return; H = []; save(); render(); });
    root.addEventListener("click", function (e) { if (e.target === root) close(); });
    var FM = root.querySelector("#zaiF");
    I.addEventListener("input", function () { FM.classList.toggle("has", !!I.value.trim()); });
    FM.addEventListener("submit", function (e) { e.preventDefault(); if (!I.value.trim() || busy) return; FM.classList.add("fly"); setTimeout(function () { FM.classList.remove("fly"); }, 600); ask(I.value); FM.classList.remove("has"); });
    var mic = root.querySelector(".zmic"), SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null;
    if (!SR || /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) mic.style.visibility = "hidden"; /* iPhone: Malayalam voice typing is not reliable, so no mic button */
    else mic.addEventListener("click", function () {
      if (rec) { try { rec.stop(); } catch (e) {} return; }
      if (busy) return;
      rec = new SR(); rec.lang = ml() ? "ml-IN" : "en-IN"; rec.interimResults = true; rec.maxAlternatives = 1;
      var txt = "";
      rec.onstart = function () { mic.classList.add("on"); I.placeholder = T("പറഞ്ഞോളൂ…", "Listening…"); };
      rec.onresult = function (ev) { txt = ""; for (var i = 0; i < ev.results.length; i++) txt += ev.results[i][0].transcript; I.value = txt; };
      rec.onerror = function () { txt = ""; };
      rec.onend = function () { mic.classList.remove("on"); rec = null; I.placeholder = T("എന്തും ചോദിക്കൂ…", "Ask anything…"); if (txt.trim()) ask(txt); };
      try { rec.start(); } catch (e) { rec = null; mic.classList.remove("on"); }
    });
    root.querySelector("#zaiC").addEventListener("click", function (e) { var b = e.target.closest("button[data-q]"); if (b) ask(b.getAttribute("data-q")); });
    M.addEventListener("click", function (e) { var l = e.target.closest("a.zl"); if (l) close(); var g = e.target.closest("a.zsec"); if (g) { e.preventDefault(); go(g.getAttribute("data-sec")); } });
    addEventListener("popstate", function () { if (document.documentElement.classList.contains("zai-open")) close(true); });
  }
  function render() {
    I.placeholder = T("എന്തും ചോദിക്കൂ…", "Ask anything…");
    var CH = ml() ? [["ZEST പ്രോഗ്രാമുകൾ", "ZEST CENTRE-ലെ പ്രോഗ്രാമുകൾ എന്തൊക്കെയാണ്?"], ["ഗവണ്മെന്റ് അറിയിപ്പുകൾ", "പുതിയ ഗവണ്മെന്റ് അറിയിപ്പുകൾ എന്തൊക്കെയാണ്?"], ["ജോലി ഒഴിവുകൾ", "ഇപ്പോഴത്തെ ജോലി ഒഴിവുകൾ ഏതൊക്കെയാണ്?"], ["ZEST സേവനങ്ങൾ", "ZEST സേവനങ്ങൾ എന്തൊക്കെയാണ്?"]]
      : [["ZEST Programs", "What programmes are coming up at ZEST CENTRE?"], ["Government notices", "What are the latest government notices?"], ["Job vacancies", "What job vacancies are open now?"], ["ZEST Services", "What services does ZEST offer?"]];
    root.querySelector("#zaiC").innerHTML = CH.map(function (x) { return '<button type="button" data-q="' + esc(x[1]) + '">' + x[0] + "</button>"; }).join("");
    var h = H.length ? "" : '<div class="zhero"><div class="zaiLg"><img src="' + BIRD + '" alt=""><i class="s1">✦</i><i class="s2">✦</i><i class="s3">✦</i><i class="s4">✦</i></div><h2>' + T("ഇന്ന് ഞാൻ <span class=\"g\">എങ്ങനെ സഹായിക്കണം?</span>", "How can I <span class=\"g\">help you</span> today?") + "</h2><p>" + T("ZEST APPലെ ചോദ്യങ്ങൾ ചോദിക്കാം", "Ask your questions about the ZEST APP") + "</p></div>";
    H.forEach(function (m) { h += '<div class="' + (m.r === "u" ? "u" : "b") + '">' + (m.r === "u" ? esc(m.t) : fmt(m.t)) + "</div>"; });
    M.innerHTML = h; M.scrollTop = M.scrollHeight;
    document.documentElement.classList.toggle("zai-has", H.length > 0);
  }
  function open() {
    if (!root) build();
    render(); document.documentElement.classList.add("zai-open");
    try { history.pushState({ zai: 1 }, ""); } catch (e) {}
  }
  function close(fromPop) {
    document.documentElement.classList.remove("zai-open");
    if (fromPop !== true) { try { if (history.state && history.state.zai) history.back(); } catch (e) {} }
  }
  function save() { try { sessionStorage.setItem("zaiH", JSON.stringify(H.slice(-20))); } catch (e) {} }
  function ask(q) {
    q = String(q || "").trim(); if (!q || busy) return;
    I.value = ""; busy = true; S.disabled = true;
    var hr = M.querySelector(".zhero"); if (hr) hr.remove(); document.documentElement.classList.add("zai-has");
    var prev = H.slice(-6); H.push({ r: "u", t: q }); save();
    M.insertAdjacentHTML("beforeend", '<div class="u">' + esc(q) + '</div><div class="b dots"><span></span><span></span><span></span></div>');
    M.scrollTop = M.scrollHeight;
    var dots = M.querySelector(".dots:last-child");
    var ctl = window.AbortController ? new AbortController() : null, tm = setTimeout(function () { if (ctl) ctl.abort(); }, 25000);
    fetch(URL_, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ q: q, h: prev, lang: ml() ? "ml" : "en", v: 2 }), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json(); })
      .then(function (j) { return j && j.a ? j.a : null; })
      .catch(function () { return null; })
      .then(function (a) {
        clearTimeout(tm); busy = false; S.disabled = false;
        if (!a) a = navigator.onLine ? T("ക്ഷമിക്കണം, ഇപ്പോൾ മറുപടി കിട്ടിയില്ല. അൽപം കഴിഞ്ഞ് വീണ്ടും ചോദിക്കൂ.", "Sorry, no answer right now. Please try again in a moment.") : T("Internet connection ആവശ്യമാണ്.", "Please connect to the internet.");
        else { H.push({ r: "b", t: a }); save(); document.documentElement.classList.add("zai-has"); }
        if (dots) dots.outerHTML = '<div class="b">' + fmt(a) + "</div>";
        M.scrollTop = M.scrollHeight;
      });
  }
  if (document.body) build(); else document.addEventListener("DOMContentLoaded", build);
})();