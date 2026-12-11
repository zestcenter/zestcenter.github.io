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
    '#zaiP{width:100%;max-width:520px;height:calc(100% - 40px);background:linear-gradient(180deg,#F3F0FF 0%,#EAF4FD 55%,#F5F9FD 100%);border-radius:26px 26px 0 0;display:flex;flex-direction:column;overflow:hidden;animation:zaiUp .28s ease;font-family:Inter,"Noto Sans Malayalam",sans-serif}' +
    '@keyframes zaiUp{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}' +
    '#zaiP .zh{display:flex;align-items:center;gap:10px;padding:16px 16px 10px}' +
    '#zaiP .zh .t{flex:1;font-family:ZestAiP,Inter,sans-serif;font-weight:600;font-size:21px;background:linear-gradient(90deg,#1A7FC1,#7B5CE6);-webkit-background-clip:text;background-clip:text;color:transparent}' +
    '#zaiP .zh button{width:36px;height:36px;border:0;border-radius:50%;background:#fff;color:#5B6CE8;font-size:21px;line-height:1;cursor:pointer;box-shadow:0 2px 8px rgba(91,108,232,.15);display:flex;align-items:center;justify-content:center;padding:0}#zaiP .zh .zclr{display:none}html.zai-has #zaiP .zh .zclr{display:flex}' +
    '.zmas{position:relative;width:96px;height:80px;flex:none}.zmas .bd{position:absolute;inset:0;border-radius:30px 30px 30px 10px;background:linear-gradient(135deg,#1A7FC1,#5B6CE8 60%,#8A5CE6);box-shadow:0 10px 26px rgba(91,108,232,.35)}' +
    '.zmas .fc{position:absolute;left:15%;right:15%;top:17%;bottom:17%;border-radius:25% 25% 25% 10%;background:#fff;display:flex;align-items:center;justify-content:center;flex-direction:column}' +
    '.zmas .ey{display:flex;gap:14px;margin-top:4px}.zmas .ey i{width:9px;height:12px;border-radius:6px;background:#3B3F8F;display:block;animation:zaiBl 4s infinite}' +
    '.zmas .sm{width:16px;height:8px;border:3px solid #3B3F8F;border-top:0;border-radius:0 0 12px 12px;margin-top:5px}.zmas .ck{position:absolute;width:8px;height:5px;border-radius:50%;background:#FFB3C7;top:45%}' +
    '.zmas svg{position:absolute;right:-8px;top:-10px;width:22px;animation:zaiTw 2.4s ease-in-out infinite}@keyframes zaiBl{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}' +
    '.zmas.sx{width:38px;height:32px}.zmas.sx .bd{border-radius:13px 13px 13px 5px;box-shadow:0 4px 10px rgba(91,108,232,.3)}.zmas.sx .ey{gap:6px;margin-top:2px}.zmas.sx .ey i{width:4px;height:5px}.zmas.sx .sm{width:7px;height:3px;border-width:1.5px;margin-top:2px}' +
    '.zmas.md{width:52px;height:44px}.zmas.md .bd{border-radius:17px 17px 17px 6px;box-shadow:0 6px 14px rgba(91,108,232,.3)}.zmas.md .ey{gap:8px;margin-top:2px}.zmas.md .ey i{width:5px;height:7px}.zmas.md .sm{width:9px;height:4.5px;border-width:2px;margin-top:3px}.zmas.md .ck{width:5px;height:3px;top:46%}.zmas.md svg{width:14px;right:-5px;top:-7px}' +
    '#zaiM .hi{display:flex;gap:10px;align-items:flex-end;margin:16px 0 6px;align-self:stretch}' +
    '#zaiM .hi .zbb{flex:1;background:#fff;border-radius:20px 20px 20px 6px;padding:15px 16px 10px;box-shadow:0 3px 14px rgba(91,108,232,.12)}' +
    '#zaiM .hi h4{margin:0;font:700 17px Inter,"Noto Sans Malayalam",sans-serif;color:#2B2F6B}#zaiM .hi h4 b{font-family:ZestAiP,Inter,sans-serif;font-weight:600;background:linear-gradient(90deg,#1A7FC1,#7B5CE6);-webkit-background-clip:text;background-clip:text;color:transparent}' +
    '#zaiM .hi p{margin:5px 0 8px;font-size:13.5px;color:#6A7A99}#zaiM .hi ul{list-style:none;margin:0;padding:0}' +
    '#zaiM .hi li{display:flex;align-items:center;gap:10px;padding:7px 0;border-top:1px dashed #E6E3FA;font:600 14px Inter,"Noto Sans Malayalam",sans-serif;color:#3B3F8F}' +
    '#zaiM .hi li i{font-style:normal;width:30px;height:30px;flex:none;border-radius:10px;background:linear-gradient(135deg,#EAF2FD,#EEE9FE);display:flex;align-items:center;justify-content:center;font-size:15px}' +
    '#zaiM{flex:1;overflow-y:auto;padding:8px 14px 16px;display:flex;flex-direction:column;gap:12px;-webkit-overflow-scrolling:touch}' +
    '#zaiM .u{align-self:flex-end;background:linear-gradient(135deg,#5B6CE8,#8A5CE6);color:#fff;padding:10px 14px;border-radius:18px 18px 6px 18px;font-size:14.5px;max-width:80%;word-wrap:break-word}' +
    '#zaiM .b{align-self:flex-start;background:#fff;color:#16324a;padding:11px 14px;border-radius:18px 18px 18px 6px;font-size:14.3px;line-height:1.6;max-width:86%;box-shadow:0 2px 10px rgba(91,108,232,.1);word-wrap:break-word}' +
    '#zaiM .b a.zl{display:inline-block;margin:2px 0 2px 4px;color:#5B6CE8;font-weight:800;text-decoration:none;background:#EDEBFD;padding:2px 9px;border-radius:999px;font-size:12px;white-space:nowrap;vertical-align:1px}' +
    '#zaiM .b a.zsec{display:flex;align-items:center;gap:6px;margin-top:10px;padding:8px 12px;border-radius:12px;background:linear-gradient(135deg,#EAF2FD,#EEE9FE);color:#3B3F8F;font-weight:700;font-size:13px;text-decoration:none;width:fit-content}' +
    '#zaiM .b small.zn{display:block;margin-top:6px;font-size:10px;line-height:1.3;color:#A0A8BF}' +
    '#zaiM .dots span{display:inline-block;width:7px;height:7px;margin:0 2px;border-radius:50%;background:#9C8CF0;animation:zaiD 1s infinite}#zaiM .dots span:nth-child(2){animation-delay:.15s}#zaiM .dots span:nth-child(3){animation-delay:.3s}' +
    '@keyframes zaiD{0%,80%,100%{opacity:.3;transform:translateY(0)}40%{opacity:1;transform:translateY(-4px)}}' +
    '#zaiF{display:flex;gap:8px;padding:6px 14px calc(16px + env(safe-area-inset-bottom,0px));align-items:center}' +
    '#zaiF input{flex:1;min-width:0;border:0;background:#fff;border-radius:999px;padding:13px 16px;font:15px Inter,"Noto Sans Malayalam",sans-serif;color:#16324a;outline:none;box-shadow:0 3px 12px rgba(91,108,232,.12)}' +
    '#zaiF button{width:46px;height:46px;flex:none;border:0;border-radius:50%;background:linear-gradient(135deg,#1A7FC1,#8A5CE6);box-shadow:0 4px 12px rgba(91,108,232,.35);display:flex;align-items:center;justify-content:center;cursor:pointer}#zaiF button:disabled{opacity:.5}';

  var ICON = '<span class="bub"><i></i><i></i><i></i></span><span class="st"><svg viewBox="0 0 32 32"><path d="M16 2c1 7 4 10 11 11-7 1-10 4-11 11-1-7-4-10-11-11 7-1 10-4 11-11z" fill="#FFD47E"/></svg></span><span class="tg"><b>ZEST Ai</b></span>';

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
  function mas(sm) { return '<div class="zmas' + (sm ? " " + sm : "") + '"><div class="bd"></div><div class="fc"><div class="ey"><i></i><i></i></div><div class="sm"></div></div>' + (sm === "sx" ? "" : '<span class="ck" style="left:' + (sm ? 13 : 24) + 'px"></span><span class="ck" style="right:' + (sm ? 13 : 24) + 'px"></span>' + STAR) + "</div>"; }
  var root, M, I, S;
  function build() {
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var b = document.createElement("button"); b.id = "zaiB"; b.setAttribute("data-noi18n", ""); b.type = "button"; b.setAttribute("aria-label", "ZEST Ai"); b.innerHTML = ICON;
    b.addEventListener("click", open); document.body.appendChild(b);
    root = document.createElement("div"); root.id = "zaiS"; root.setAttribute("data-noi18n", ""); root.setAttribute("role", "dialog"); root.setAttribute("aria-label", "ZEST Ai");
    root.innerHTML = '<div id="zaiP"><div class="zh">' + mas("sx") + '<div class="t">ZEST Ai</div><button type="button" class="zclr" aria-label="Clear chat"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg></button><button type="button" class="zx" aria-label="Close">×</button></div>' +
      '<div id="zaiM"></div><form id="zaiF"><input type="text" maxlength="300" autocomplete="off" enterkeyhint="send"><button type="submit" aria-label="Send"><svg width="19" height="19" viewBox="0 0 24 24"><path d="M3 11l18-8-8 18-2-8z" fill="#fff"/></svg></button></form></div>';
    document.body.appendChild(root);
    M = root.querySelector("#zaiM"); I = root.querySelector("input"); S = root.querySelector("#zaiF button");
    root.querySelector(".zh .zx").addEventListener("click", close);
    root.querySelector(".zh .zclr").addEventListener("click", function () { if (busy || !H.length) return; H = []; save(); render(); });
    root.addEventListener("click", function (e) { if (e.target === root) close(); });
    root.querySelector("#zaiF").addEventListener("submit", function (e) { e.preventDefault(); ask(I.value); });
    M.addEventListener("click", function (e) { var l = e.target.closest("a.zl"); if (l) close(); var g = e.target.closest("a.zsec"); if (g) { e.preventDefault(); go(g.getAttribute("data-sec")); } });
    addEventListener("popstate", function () { if (document.documentElement.classList.contains("zai-open")) close(true); });
  }
  function render() {
    I.placeholder = T("എന്തും ചോദിക്കൂ…", "Ask anything…");
    var L = ml() ? [["🏛️", "ZEST-നെ കുറിച്ച്"], ["📅", "ZEST CENTRE-ലെ പരിപാടികൾ"], ["📢", "ഗവണ്മെന്റ് അറിയിപ്പുകൾ"], ["📝", "അപേക്ഷകൾ"], ["💼", "ജോലി ഒഴിവുകൾ"]]
      : [["🏛️", "About ZEST"], ["📅", "Programmes at ZEST CENTRE"], ["📢", "Government notices"], ["📝", "Applications"], ["💼", "Job openings"]];
    var h = '<div class="hi">' + mas("md") + '<div class="zbb"><h4>' + T("ഹായ് 👋 ഞാൻ ", "Hi 👋 I'm ") + "<b>ZEST Ai</b></h4><p>" +
      T("ഇവയെ കുറിച്ച് എന്നോട് ചോദിക്കാം:", "You can ask me about:") + "</p><ul>" +
      L.map(function (x) { return "<li><i>" + x[0] + "</i>" + x[1] + "</li>"; }).join("") + "</ul></div></div>";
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