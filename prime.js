/* ZEST PRIME SPOT – app-exclusive tiles on the website home page (same design as inside the app) */
(function () {
  var host = document.getElementById("centre-info"); if (!host) return;
  var ml = window.ZestLang && ZestLang.get() === "ml";
  function T(m, e) { return ml ? m : e; }
  var inApp = function () { return (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true; };
  /* add new items here: [key, photo, title, soon] */
  var IT = [
    ["stu", "students", T("സ്റ്റുഡന്റ്സ്<br>കോർണർ", "Students<br>Corner"), T("റിവിഷൻ പ്ലാനർ, പോക്കറ്റ് മണി", "Revision planner, pocket money"), 0],
    ["blood", "blood", T("ബ്ലഡ്<br>ബാങ്ക്", "Blood<br>Bank"), T("രക്തം നൽകാം / വേണം", "Give or request blood"), 0],
    ["eq", "equipment", T("മെഡിക്കൽ<br>സപ്പോർട്ട്", "Medical<br>Support"), T("ഉപകരണങ്ങൾ, ആശുപത്രി യാത്ര", "Equipment, hospital trips"), 0],
    ["lib", "library", T("ZEST<br>ലൈബ്രറി", "ZEST<br>Library"), T("പുസ്തകങ്ങൾ തിരയാം, ചോദിക്കാം", "Find and request books"), 0],
    ["pv", "pravasi", T("പ്രവാസി<br>കണക്ട്", "Pravasi<br>Connect"), "", 1],
    ["ch", "challenge", T("ചലഞ്ച്<br>& വിൻ", "Challenge<br>& Win"), "", 1]
  ];
  var F = 'Inter,"Noto Sans Malayalam",sans-serif';
  var ARR = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var st = document.createElement("style");
  st.textContent =
    '#zprime{padding:1.6rem 0 1rem;margin:0;background:none;border:0;font-family:' + F + ';color:#14232c}' +
    '#zprime .wrap{max-width:34rem;margin:0 auto;padding:0 16px}' +
    '#zprime .zp-tag{display:flex;align-items:center;gap:.6rem;margin:0 0 .3rem;font:400 .95rem/1.25 ' + F + ';letter-spacing:.03em;color:#5b6b76;text-transform:uppercase}' +
    '#zprime .zp-tag:before{content:"";width:1.25rem;height:1.25rem;border-radius:50%;border:2px solid #1380b8;box-sizing:border-box;background:radial-gradient(circle,#1380b8 0 38%,transparent 42%)}' +
    '#zprime h2.zp-h{margin:0 0 14px;font:700 21px/1.35 ' + F + ';letter-spacing:0;text-transform:none;color:#0b2540;-webkit-text-fill-color:#0b2540;background:none;white-space:normal}#zprime h2.zp-h:after{display:none}' +
    '#zprime .zpg{display:grid;grid-template-columns:1fr 1fr;gap:12px}' +
    '#zprime .zpg button{display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch;position:relative;border:0;padding:0 0 12px;border-radius:22px;overflow:hidden;background:linear-gradient(180deg,#fff 0,#e9f4fc 100%);text-align:left;box-shadow:0 4px 14px rgba(11,61,92,.08);cursor:pointer;font-family:' + F + ';-webkit-tap-highlight-color:transparent}#zprime .zpg button:active{transform:scale(.97)}' +
    '#zprime .zpg img{display:block;flex:none;width:100%;height:auto;aspect-ratio:780/320;object-fit:cover;transform-origin:50% 60%;animation:zpgK 7s ease-in-out infinite}' +
    '#zprime .zpg button:nth-child(2) img{animation-delay:-1.75s}#zprime .zpg button:nth-child(3) img{animation-delay:-3.5s}#zprime .zpg button:nth-child(4) img{animation-delay:-5.25s}' +
    '@keyframes zpgK{0%,100%{transform:scale(1) translate(0,0)}25%{transform:scale(1.06) translate(-1.5%,-1%)}50%{transform:scale(1.1) translate(1%,-2%)}75%{transform:scale(1.05) translate(1.5%,0)}}' +
    '#zprime .zpg b{display:block;padding:10px 32px 0 12px;font:800 14px ' + F + ';color:#0b2a3d;text-transform:none;letter-spacing:0}' +
    '#zprime .zpg i.go{position:absolute;right:10px;bottom:12px;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#1380b8;box-shadow:0 4px 10px -2px rgba(19,128,184,.5)}#zprime .zpg i.go svg{animation:zpgo 1.6s ease-in-out infinite}@keyframes zpgo{0%,100%{transform:translateX(0)}50%{transform:translateX(3px)}}' +
    '#zprime .zpg small{display:block;min-height:2.8em;padding:3px 32px 0 12px;font:600 11px/1.4 ' + F + ';color:#7a8b96}#zprime .zpg em{position:absolute;z-index:2;right:8px;top:8px;background:#e3f2fb;color:#0b5d8f;font:700 8.5px/1.2 ' + F + ';font-style:normal;padding:2px 7px;border-radius:999px;box-shadow:0 1px 4px rgba(11,61,92,.12)}' +
    '@media (min-width:900px){#zprime .wrap{max-width:70rem}#zprime .zpg{grid-template-columns:repeat(3,1fr);gap:16px}}' +
    '@media (prefers-reduced-motion:reduce){#zprime .zpg img,#zprime .zpg i.go svg{animation:none}}';
  document.head.appendChild(st);
  var s = document.createElement("section"); s.id = "zprime"; s.setAttribute("data-noi18n", "");
  s.innerHTML = '<div class="wrap"><p class="zp-tag">App Exclusive</p><h2 class="zp-h">' + T("ZEST പ്രൈം സേവനങ്ങൾ", "ZEST PRIME SPOT") + '</h2><div class="zpg">' +
    IT.map(function (x) { return '<button type="button" class="zp-t" data-k="' + x[0] + '">' + (x[4] ? '<em>' + T("ഉടൻ വരുന്നു", "Coming soon") + '</em>' : '') + '<img src="/img/photo/' + x[1] + '.webp?v=1" alt="" loading="lazy"><b>' + x[2] + '</b>' + (x[3] ? '<small>' + x[3] + '</small>' : '') + '<i class="go">' + ARR + '</i></button>'; }).join("") +
    '</div></div>';
  
  /* order on the home page: projects, bulletin, app exclusive */
  var pj = document.getElementById("programs"), top = document.getElementById("zwh") || document.querySelector("header.main");
  if (!inApp() && pj && top) { top.after(pj); pj.after(host); host.after(s); } else host.after(s);
  s.addEventListener("click", function (e) {
    var b = e.target.closest(".zp-t"); if (!b) return; var k = b.dataset.k;
    if (k === "ci") { host.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (!inApp()) { if (window.ZestDrawer && ZestDrawer.appOnly) ZestDrawer.appOnly(ml); return; }
    if ((k === "pv" || k === "ch") && window.zOpenPV) return zOpenPV(k);
    if (k === "stu") { var a = document.createElement("a"); a.href = "#students"; a.style.display = "none"; document.body.appendChild(a); a.click(); a.remove(); return; }
    if (k === "lib") { if (window.ZestLib) ZestLib.open(); else { var sl = document.createElement("script"); sl.src = "/library.js?v=27"; sl.onload = function () { ZestLib.open(); }; document.head.appendChild(sl); } return; }
    var w = k === "blood" ? "blood" : "eq";
    if (window.ZestMed) ZestMed.open(w); else { var sc = document.createElement("script"); sc.src = "/medical.js?v=27"; sc.onload = function () { ZestMed.open(w); }; document.head.appendChild(sc); }
  });

  /* website only: buttons that need the app ask the visitor to get the app */
  function appOnly() { if (window.ZestDrawer && ZestDrawer.appOnly) ZestDrawer.appOnly(ml); }
  var CA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function cta(label) { var d = document.createElement("div"); d.className = "zu-more zcta"; d.setAttribute("data-noi18n", "");
    d.style.cssText = "display:flex;justify-content:center;margin:16px 0 0"; d.innerHTML = '<a href="#">' + label + CA + '</a>';
    d.querySelector("a").onclick = function (e) { e.preventDefault(); appOnly(); }; return d; }
  s.querySelector(".wrap").appendChild(cta(T("APP പ്രൈം സേവനങ്ങൾ കാണാം", "VIEW APP PRIME SERVICES")));

  /* section order on the website: Projects, About us, Bulletin, App Exclusive */
  function reorder() {
    if (inApp()) return;
    var anchor = document.getElementById("zwh") || document.querySelector("header.main,header#top"); if (!anchor) return;
    var ids = ["programs", "about", "numbers", "clubs", "centre-info", "zprime", "zgz"], prev = anchor;
    ids.forEach(function (id) { var e = document.getElementById(id); if (!e) return; if (prev.nextElementSibling !== e) prev.after(e); prev = e; });
  }
  reorder(); document.addEventListener("DOMContentLoaded", reorder); addEventListener("load", reorder); setTimeout(reorder, 1500);
  (function () { var n = 0, mo = new MutationObserver(function () { if (++n > 80) { mo.disconnect(); return; } reorder(); }); mo.observe(document.body, { childList: true }); setTimeout(function () { mo.disconnect(); }, 15000); })();
})();
