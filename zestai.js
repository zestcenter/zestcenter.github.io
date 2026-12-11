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
    '#zaiB{position:fixed!important;right:16px!important;bottom:calc(102px + env(safe-area-inset-bottom,0px))!important;z-index:60!important;width:40px!important;height:40px!important;padding:0!important;margin:0!important;border:0!important;border-radius:50%!important;overflow:visible!important;background:linear-gradient(135deg,#1A7FC1,#5B6CE8 60%,#8A5CE6)!important;box-shadow:0 5px 14px rgba(91,108,232,.4)!important;display:flex!important;align-items:center;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '#zaiB .bub{position:relative;width:22px;height:18px;background:#fff;border-radius:7px 7px 7px 3px;display:flex;align-items:center;justify-content:center;gap:2.2px}#zaiB .bub i{width:3.4px;height:3.4px;border-radius:50%;background:#5B6CE8;animation:zaiD 1.2s infinite}#zaiB .bub i:nth-child(2){animation-delay:.2s}#zaiB .bub i:nth-child(3){animation-delay:.4s}' +
    '#zaiB .st{position:absolute;right:0;top:-1px;width:11px;height:11px;animation:zaiTw 2.4s ease-in-out infinite}' +
    '#zaiB .tg{position:absolute;left:50%;transform:translateX(-50%);bottom:-8px;padding:1.5px 5px;border-radius:6px;border:1.5px solid #fff;white-space:nowrap;box-shadow:0 2px 6px rgba(91,108,232,.3);background:linear-gradient(135deg,#E2EEFC,#E8E0FD)}' +
    '#zaiB .tg b{font-family:ZestAiP,Inter,sans-serif!important;font-weight:600!important;font-size:8.8px!important;line-height:1.2!important;letter-spacing:.2px;background:linear-gradient(90deg,#1A7FC1,#7B5CE6);-webkit-background-clip:text;background-clip:text;color:transparent!important}' +
    '@keyframes zaiTw{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.65);opacity:.6}}' +
    '#zaiB:active{transform:scale(.94)}html.zai-open #zaiB,html.zai-open .znav{display:none!important}html.zai-open body{overflow:hidden}' +
    '#zaiS{position:fixed;inset:0;z-index:2147483000;background:rgba(8,30,50,.45);display:none;align-items:flex-end;justify-content:center}html.zai-open #zaiS{display:flex}' +
    '#zaiP{width:100%;max-width:520px;height:calc(100% - 40px);background:#f4f8fc;border-radius:22px 22px 0 0;display:flex;flex-direction:column;overflow:hidden;animation:zaiUp .28s ease;font-family:Inter,"Noto Sans Malayalam",sans-serif}' +
    '@keyframes zaiUp{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}' +
    '#zaiP .zh{background:linear-gradient(135deg,#0E5A8F,#1A7FC1);color:#fff;padding:14px 14px 12px;display:flex;align-items:center;gap:10px}' +
    '#zaiP .zh img{width:40px;height:40px;border-radius:12px;background:#fff;padding:3px}#zaiP .zh .t{flex:1;min-width:0}#zaiP .zh b{display:block;font-size:17px;font-weight:800}' +
    '#zaiP .zh span{font-size:11.5px;opacity:.88}#zaiP .zh button{background:rgba(255,255,255,.18);border:0;color:#fff;width:36px;height:36px;border-radius:50%;font-size:20px;line-height:1;cursor:pointer}' +
    '#zaiM{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:10px;-webkit-overflow-scrolling:touch}' +
    '#zaiM .u{align-self:flex-end;background:#1A7FC1;color:#fff;padding:9px 13px;border-radius:16px 16px 4px 16px;font-size:14.5px;max-width:80%;word-wrap:break-word}' +
    '#zaiM .b{align-self:flex-start;background:#fff;color:#16324a;padding:10px 13px;border-radius:16px 16px 16px 4px;font-size:14.2px;line-height:1.6;max-width:88%;box-shadow:0 2px 8px rgba(11,61,102,.08);word-wrap:break-word}' +
    '#zaiM .b a.zl{display:inline-block;margin:2px 0 2px 4px;color:#0E5A8F;font-weight:800;text-decoration:none;background:#E3F0FA;padding:2px 9px;border-radius:999px;font-size:12px;white-space:nowrap;vertical-align:1px}' +
    '#zaiM .dots span{display:inline-block;width:7px;height:7px;margin:0 2px;border-radius:50%;background:#7FB2D8;animation:zaiD 1s infinite}#zaiM .dots span:nth-child(2){animation-delay:.15s}#zaiM .dots span:nth-child(3){animation-delay:.3s}' +
    '@keyframes zaiD{0%,80%,100%{opacity:.3;transform:translateY(0)}40%{opacity:1;transform:translateY(-4px)}}' +
    '#zaiC{display:flex;flex-wrap:wrap;gap:6px}#zaiC button{background:#fff;border:1.5px solid #BFDCF1;color:#0E5A8F;font:700 13px Inter,"Noto Sans Malayalam",sans-serif;padding:7px 11px;border-radius:999px;cursor:pointer}' +
    '#zaiP .zn{font-size:11px;color:#7a93a8;text-align:center;padding:4px 10px 0}' +
    '#zaiF{display:flex;gap:8px;padding:8px 12px calc(12px + env(safe-area-inset-bottom,0px));background:#fff;border-top:1px solid #e3ecf4;align-items:center}' +
    '#zaiF input{flex:1;min-width:0;border:0;background:#f1f6fb;border-radius:999px;padding:12px 15px;font:15px Inter,"Noto Sans Malayalam",sans-serif;color:#16324a;outline:none}' +
    '#zaiF button{width:44px;height:44px;flex:none;border:0;border-radius:50%;background:#1A7FC1;display:flex;align-items:center;justify-content:center;cursor:pointer}#zaiF button:disabled{opacity:.5}';

  var ICON = '<span class="bub"><i></i><i></i><i></i></span><span class="st"><svg viewBox="0 0 32 32"><path d="M16 2c1 7 4 10 11 11-7 1-10 4-11 11-1-7-4-10-11-11 7-1 10-4 11-11z" fill="#FFD47E"/></svg></span><span class="tg"><b>ZEST Ai</b></span>';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(t) {
    var ids = [];
    t = String(t).replace(/\[{1,2}\s*post[:\s]+([0-9a-f-]{36})\s*\]{1,2}/gi, function (_, id) { if (ids.length >= 3) return ""; ids.push(id); return "\u0003" + (ids.length - 1) + "\u0004"; });
    var h = esc(t.replace(/\*\*(.+?)\*\*/g, "\u0001$1\u0002").replace(/^\s*[\*\-]\s+/gm, "• ")).replace(/\u0001/g, "<b>").replace(/\u0002/g, "</b>").replace(/\n/g, "<br>");
    h = h.replace(/(\+91[\s\d]{10,14}\d)/g, function (n) { return '<a href="https://wa.me/' + n.replace(/\D/g, "") + '" target="_blank" rel="noopener" style="color:#1A7FC1;font-weight:700">' + n + "</a>"; });
    h = h.replace(/\s*\u0003(\d)\u0004/g, function (_, k) { return ' <a class="zl" href="/centreinfo/#p-' + encodeURIComponent(ids[+k]) + '">' + T("കാണുക →", "View →") + "</a>"; });
    return h;
  }
  function chips() {
    return [T("എന്താണ് ZEST?", "What is ZEST?"), T("ZEST-ന്റെ പ്രോജക്ടുകൾ", "ZEST projects"), T("പുതിയ സ്കോളർഷിപ്പുകൾ", "New scholarships"),
      T("ജോലി ഒഴിവുകൾ", "Job openings"), T("ബ്ലഡ് എങ്ങനെ കിട്ടും?", "How to get blood?"), T("കളിമുറ്റം എപ്പോൾ?", "When is Kalimuttam?")];
  }
  var root, M, I, S;
  function build() {
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var b = document.createElement("button"); b.id = "zaiB"; b.setAttribute("data-noi18n", ""); b.type = "button"; b.setAttribute("aria-label", "ZEST Ai"); b.innerHTML = ICON;
    b.addEventListener("click", open); document.body.appendChild(b);
    root = document.createElement("div"); root.id = "zaiS"; root.setAttribute("data-noi18n", ""); root.setAttribute("role", "dialog"); root.setAttribute("aria-label", "ZEST Ai");
    root.innerHTML = '<div id="zaiP"><div class="zh"><img src="/icons/icon-192.png" alt=""><div class="t"><b>ZEST Ai</b><span></span></div><button type="button" aria-label="Close">×</button></div>' +
      '<div id="zaiM"></div><p class="zn"></p><form id="zaiF"><input type="text" maxlength="300" autocomplete="off" enterkeyhint="send"><button type="submit" aria-label="Send"><svg width="19" height="19" viewBox="0 0 24 24"><path d="M3 11l18-8-8 18-2-8z" fill="#fff"/></svg></button></form></div>';
    document.body.appendChild(root);
    M = root.querySelector("#zaiM"); I = root.querySelector("input"); S = root.querySelector("#zaiF button");
    root.querySelector(".zh button").addEventListener("click", close);
    root.addEventListener("click", function (e) { if (e.target === root) close(); });
    root.querySelector("#zaiF").addEventListener("submit", function (e) { e.preventDefault(); ask(I.value); });
    M.addEventListener("click", function (e) { var c = e.target.closest("#zaiC button"); if (c) ask(c.textContent); var l = e.target.closest("a.zl"); if (l) close(); });
    addEventListener("popstate", function () { if (document.documentElement.classList.contains("zai-open")) close(true); });
  }
  function render() {
    root.querySelector(".zh span").textContent = T("ആപ്പിലെ വിവരങ്ങളിൽ നിന്ന് മാത്രം മറുപടി", "Answers only from the app");
    root.querySelector(".zn").textContent = T("സ്വകാര്യ വിവരങ്ങൾ (ഫോൺ, വിലാസം) ഇവിടെ ടൈപ്പ് ചെയ്യരുത്", "Please don't type private details (phone, address) here");
    I.placeholder = T("എന്തും ചോദിക്കൂ…", "Ask anything…");
    var h = '<div class="b">' + T("നമസ്കാരം! 👋 ഞാൻ ZEST Ai. ZEST-നെ കുറിച്ചും ആപ്പിലെ പരിപാടികൾ, അറിയിപ്പുകൾ, ജോലി ഒഴിവുകൾ എന്നിവയെ കുറിച്ചും ചോദിക്കാം.", "Hi! 👋 I'm ZEST Ai. Ask me about ZEST and the programmes, notices and job updates in the app.") + "</div>" +
      '<div id="zaiC">' + chips().map(function (c) { return '<button type="button">' + esc(c) + "</button>"; }).join("") + "</div>";
    H.forEach(function (m) { h += '<div class="' + (m.r === "u" ? "u" : "b") + '">' + (m.r === "u" ? esc(m.t) : fmt(m.t)) + "</div>"; });
    M.innerHTML = h; M.scrollTop = M.scrollHeight;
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
    var prev = H.slice(-6); H.push({ r: "u", t: q }); save();
    M.insertAdjacentHTML("beforeend", '<div class="u">' + esc(q) + '</div><div class="b dots"><span></span><span></span><span></span></div>');
    M.scrollTop = M.scrollHeight;
    var dots = M.querySelector(".dots:last-child");
    var ctl = window.AbortController ? new AbortController() : null, tm = setTimeout(function () { if (ctl) ctl.abort(); }, 25000);
    fetch(URL_, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ q: q, h: prev, lang: ml() ? "ml" : "en" }), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json(); })
      .then(function (j) { return j && j.a ? j.a : null; })
      .catch(function () { return null; })
      .then(function (a) {
        clearTimeout(tm); busy = false; S.disabled = false;
        if (!a) a = navigator.onLine ? T("ക്ഷമിക്കണം, ഇപ്പോൾ മറുപടി കിട്ടിയില്ല. അൽപം കഴിഞ്ഞ് വീണ്ടും ചോദിക്കൂ.", "Sorry, no answer right now. Please try again in a moment.") : T("Internet connection ആവശ്യമാണ്.", "Please connect to the internet.");
        else { H.push({ r: "b", t: a }); save(); }
        if (dots) dots.outerHTML = '<div class="b">' + fmt(a) + "</div>";
        M.scrollTop = M.scrollHeight;
      });
  }
  if (document.body) build(); else document.addEventListener("DOMContentLoaded", build);
})();
