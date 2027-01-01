/* Zest App – language (Malayalam default / English). */
(function () {
  var K = "zestLang";
  function get() { try { return localStorage.getItem(K); } catch (e) { return null; } }
  function put(v) { try { localStorage.setItem(K, v); } catch (e) {} }
  var app = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  /* Malayalam by default for the website and the app (English only if the person chose it) */
  var lang = get() === "en" ? "en" : "ml";
  window.ZestLang = { get: function () { return lang; }, set: function (l) { put(l === "ml" ? "ml" : "en"); location.reload(); } };
  document.documentElement.setAttribute("data-lang", lang);

  var css = document.createElement("style");
  css.textContent =
    '.zlg{display:inline-flex;align-items:center;margin-left:auto;margin-right:10px;border:1.5px solid #1380b8;border-radius:999px;overflow:hidden;font:800 11px/1 Inter,"Noto Sans Malayalam",sans-serif;background:#fff;cursor:pointer;flex:none;padding:0!important;height:28px}' +
    '.zlg span{padding:0 9px;height:100%;display:flex;align-items:center;color:#0b5d8f}.zlg span.on{background:#1380b8;color:#fff}' +
    '' +
    '@media (min-width:64rem){.zlg{margin:0 0 0 12px!important;align-self:center}html[data-lang=ml] #mn a,html[data-lang=ml] .zmh-nav a{font-size:.76rem!important;letter-spacing:0!important;padding-left:.5rem!important;padding-right:.5rem!important}}' +
    'html[data-lang=ml] .z3l{font:700 10px/1.35 \"Noto Sans Malayalam\",sans-serif!important;white-space:normal!important;letter-spacing:0!important}' +
    '#zlp{position:fixed;inset:0;z-index:2147483647;background:#fff;overflow-y:auto;font-family:Inter,"Noto Sans Malayalam",system-ui,sans-serif}' +
    '#zlp .tp{position:absolute;inset:0 0 auto;height:300px;background:linear-gradient(160deg,#0b5d8f,#1380b8 65%,#3fa7d6);border-radius:0 0 36px 36px;overflow:hidden}' +
    '#zlp .tp:before,#zlp .tp:after{content:"";position:absolute;border-radius:50%;background:rgba(255,255,255,.07)}#zlp .tp:before{width:220px;height:220px;right:-70px;top:-60px}#zlp .tp:after{width:150px;height:150px;left:-50px;bottom:-40px}' +
    '#zlp .in{position:relative;max-width:24rem;margin:0 auto;padding:calc(48px + env(safe-area-inset-top)) 16px 30px}' +
    '#zlp .hr{text-align:center;color:#fff}#zlp .hr img{height:62px}#zlp h3{margin:18px 0 4px;font-size:20px;font-weight:800}#zlp .hr p{margin:0;font-size:12.5px;opacity:.85}' +
    '#zlp .cd{margin-top:34px;background:#fff;border-radius:24px;padding:18px 16px 16px;box-shadow:0 14px 34px rgba(11,61,92,.16)}' +
    '#zlp .q{font-weight:800;font-size:14px;color:#0b3d5c}#zlp .qs{font-size:11.5px;color:#6a8796;margin:3px 0 14px;font-weight:500}' +
    '#zlp .ls{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
    '#zlp .o{position:relative;border:1.8px solid #dbe8f1;border-radius:18px;padding:16px 10px 13px;text-align:center;background:#f7fafc;cursor:pointer;font:inherit}' +
    '#zlp .gl{width:52px;height:52px;margin:0 auto 9px;border-radius:16px;display:grid;place-items:center;font-size:24px;font-weight:800;background:#e8f1f7;color:#5a7584}' +
    '#zlp .o b{display:block;font-size:15px;color:#14232c}#zlp .o small{font-size:11px;color:#7d93a0;font-weight:600}' +
    '#zlp .o.on{border-color:#1380b8;background:#eef7fd;box-shadow:0 0 0 4px rgba(19,128,184,.12)}#zlp .o.on .gl{background:linear-gradient(135deg,#0a70a8,#3fa7d6);color:#fff}' +
    '#zlp .tk{position:absolute;top:9px;right:9px;width:20px;height:20px;border-radius:50%;border:1.8px solid #cdddea;background:#fff;box-sizing:border-box}' +
    '#zlp .o.on .tk{border:0;background:#1380b8;color:#fff;font-size:12px;font-weight:800;display:grid;place-items:center}' +
    '#zlp .bt{display:block;width:100%;margin-top:16px;padding:14px;border:0;border-radius:15px;background:linear-gradient(135deg,#0a70a8,#3fa7d6);color:#fff;font:800 15px Inter,"Noto Sans Malayalam",sans-serif;box-shadow:0 8px 18px rgba(19,128,184,.3);cursor:pointer}' +
    '#zlp .nt{margin-top:12px;font-size:11px;color:#7d93a0;font-weight:600;text-align:center}#zlp .ft{margin-top:40px;text-align:center;font-size:10.5px;color:#9aaeb9;font-weight:600}#zlp .ft b{color:#0b5d8f}';
  document.head.appendChild(css);

  /* first open of the app: choose language (English selected) */
  /* first-open language picker turned off: app always opens in English; change via EN | മ or Settings */
  if (false) {
    var T = {
      en: ["Welcome to Zest App", "Programs · Info · Jobs · Students", "🌐 Choose your language", "ഭാഷ തിരഞ്ഞെടുക്കുക", "Continue →", "⚙️ You can change this anytime in Settings"],
      ml: ["സ്വാഗതം 👋", "പരിപാടികൾ · അറിയിപ്പുകൾ · ജോലി · പഠനം", "🌐 ഭാഷ തിരഞ്ഞെടുക്കുക", "Choose your language", "തുടരുക →", "⚙️ പിന്നീട് Settings-ൽ മാറ്റാം"]
    };
    var pick = "en";
    var showP = function () {
      if (document.getElementById("zlp")) return;
      var p = document.createElement("div"); p.id = "zlp"; p.setAttribute("role", "dialog");
      p.innerHTML = '<div class="tp"></div><div class="in"><div class="hr"><img src="/media/logowhite-450.webp" alt="ZEST for Peace"><h3></h3><p></p></div>' +
        '<div class="cd"><div class="q"></div><div class="qs"></div><div class="ls">' +
        '<button type="button" class="o" data-l="en"><span class="tk"></span><span class="gl">Aa</span><b>English</b><small>Default</small></button>' +
        '<button type="button" class="o" data-l="ml"><span class="tk"></span><span class="gl">അ</span><b>മലയാളം</b><small>Malayalam</small></button></div>' +
        '<button type="button" class="bt"></button><div class="nt"></div></div><div class="ft">by <b>ZEST for Peace</b>, Kodencheri</div></div>';
      var draw = function () {
        var t = T[pick];
        p.querySelector("h3").textContent = t[0]; p.querySelector(".hr p").textContent = t[1];
        p.querySelector(".q").textContent = t[2]; p.querySelector(".qs").textContent = t[3];
        p.querySelector(".bt").textContent = t[4]; p.querySelector(".nt").textContent = t[5];
        p.querySelectorAll(".o").forEach(function (o) { var on = o.dataset.l === pick; o.classList.toggle("on", on); o.querySelector(".tk").textContent = on ? "✓" : ""; });
      };
      p.querySelectorAll(".o").forEach(function (o) { o.onclick = function () { pick = o.dataset.l; draw(); }; });
      p.querySelector(".bt").onclick = function () { put(pick); if (pick === "ml") location.reload(); else p.remove(); };
      draw(); document.body.appendChild(p);
    };
    if (document.body) showP(); else document.addEventListener("DOMContentLoaded", showP);
  }

  /* header switch  മ | EN */
  function addSwitch() {
    if (document.querySelector(".zlg")) return;
    var bg = document.getElementById("bg") || document.getElementById("zmhb");
    if (!bg) return;
    var s = document.createElement("button"); s.type = "button"; s.className = "zlg"; s.setAttribute("aria-label", "Language");
    s.innerHTML = '<span class="' + (lang === "en" ? "on" : "") + '">EN</span><span class="' + (lang === "ml" ? "on" : "") + '">മ</span>';
    s.onclick = function () { window.ZestLang.set(lang === "ml" ? "en" : "ml"); };
    var nav = document.getElementById("mn") || document.getElementById("zmhn");
    var place = function () { if (matchMedia("(min-width:64rem)").matches && nav) { if (s.parentNode !== nav) nav.appendChild(s); } else if (s.nextSibling !== bg) bg.parentNode.insertBefore(s, bg); };
    place(); addEventListener("resize", place);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addSwitch); else addSwitch();

  /* timeline: each event name on one line */
  function fitTL() {
    document.querySelectorAll("#news .tx b").forEach(function (b) {
      if (!b.clientWidth) return; b.style.whiteSpace = "nowrap"; b.style.overflow = "hidden"; b.style.textOverflow = "ellipsis";
      var f = 18; b.style.fontSize = f + "px";
      while (b.scrollWidth > b.clientWidth + 1 && f > 11) { f -= 0.5; b.style.fontSize = f + "px"; }
    });
  }
  var fitT; function fitLater() { clearTimeout(fitT); fitT = setTimeout(fitTL, 250); }
  addEventListener("load", fitLater); addEventListener("resize", fitLater);
  document.addEventListener("DOMContentLoaded", fitLater);

  /* Malayalam: translate interface text */
  var D = {"report":"റിപ്പോർട്ട്","📄 report":"📄 റിപ്പോർട്ട്","📄 download report":"📄 റിപ്പോർട്ട് ഡൗൺലോഡ്","choose period":"കാലയളവ് തിരഞ്ഞെടുക്കൂ","last 7 days":"കഴിഞ്ഞ 7 ദിവസം","last month":"കഴിഞ്ഞ മാസം","custom dates":"തിയ്യതി തിരഞ്ഞെടുക്കാം","from":"മുതൽ","to":"വരെ","create pdf":"PDF ഉണ്ടാക്കൂ","creating…":"ഉണ്ടാക്കുന്നു…","⬇️ save pdf":"⬇️ PDF സേവ് ചെയ്യൂ","share (whatsapp…)":"ഷെയർ ചെയ്യൂ (WhatsApp…)","overall progress":"ആകെ പുരോഗതി","total chapters":"ആകെ അധ്യായങ്ങൾ","what else should we add?":"ഇനി എന്തൊക്കെ വേണം?","tell us what you would like in students corner":"സ്റ്റുഡന്റ്സ് കോർണറിൽ ഇനി എന്തൊക്കെ ഫീച്ചേഴ്സ് വേണമെന്നാണ് നിങ്ങളുടെ ആഗ്രഹം?","type your idea…":"നിങ്ങളുടെ ആശയം ഇവിടെ എഴുതൂ…","send on whatsapp":"WhatsApp-ൽ അയക്കൂ","years of": "സേവന", "service": "വർഷം", "active": "പ്രധാന", "various": "വിവിധ", "zest daily updates": "ZEST ഗാലറി", "our projects": "പദ്ധതികൾ", "registration complete ✓": "രജിസ്ട്രേഷൻ പൂർത്തിയായി ✓", "checking…": "പരിശോധിക്കുന്നു…","service center": "സർവീസ് സെന്റർ", "ideal students batch": "ഐഡിയൽ സ്റ്റുഡന്റ്സ് ബാച്ച്", "women empowerment program": "വുമൺ എംപവർമെന്റ് പ്രോഗ്രാം", "library & reading room": "ലൈബ്രറി & റീഡിങ് റൂം", "kids development programs – kalimuttam": "കിഡ്സ് ഡെവലപ്പ്മെന്റ് പ്രോഗ്രാംസ് – കളിമുറ്റം", "football turf": "ഫുട്ബോൾ ടർഫ്", "senior citizen corner": "സീനിയർ സിറ്റിസൺ കോർണർ", "kids park": "കിഡ്സ് പാർക്ക്", "women’s playground": "സ്ത്രീകളുടെ കളിസ്ഥലം", "women's playground": "സ്ത്രീകളുടെ കളിസ്ഥലം", "no programs or updates in the next 7 days.": "അടുത്ത 7 ദിവസത്തിൽ പരിപാടികളോ അറിയിപ്പുകളോ ഇല്ല.", "tap the other buttons to see all.": "എല്ലാം കാണാൻ മറ്റ് ബട്ടണുകൾ അമർത്തൂ.",     "projects": "പദ്ധതികൾ", "clubs": "ക്ലബ്ബുകൾ", "our vision": "ഞങ്ങളുടെ കാഴ്ചപ്പാട്", "our goals": "ഞങ്ങളുടെ ലക്ഷ്യങ്ങൾ", "our primary clubs": "പ്രധാന ക്ലബ്ബുകൾ", "join with us": "ZEST-നോടൊപ്പം ചേരൂ", "zest documentary": "ZEST ഡോക്യുമെന്ററി", "watch on youtube": "YouTube-ൽ കാണൂ",  "moments from the zest family – follow our daily stories on instagram.": "ZEST കുടുംബത്തിലെ നിമിഷങ്ങൾ – ദിവസവുമുള്ള വിശേഷങ്ങൾ ഇൻസ്റ്റഗ്രാമിൽ കാണൂ.", "be a part of zest": "ZEST-ന്റെ ഭാഗമാകൂ", "zest library club": "ZEST ലൈബ്രറി ക്ലബ്", "zest kids club": "ZEST കിഡ്സ് ക്ലബ്", "golden boys club": "ഗോൾഡൻ ബോയ്സ് ക്ലബ്", "golden girls club": "ഗോൾഡൻ ഗേൾസ് ക്ലബ്", "senior citizen club": "സീനിയർ സിറ്റിസൺ ക്ലബ്", "zest ladies club": "ZEST ലേഡീസ് ക്ലബ്", "zest fitness club": "ZEST ഫിറ്റ്നസ് ക്ലബ്", "open the form in google forms": "ഫോം Google Forms-ൽ തുറക്കൂ", "quick links": "ക്വിക്ക് ലിങ്കുകൾ", "contact": "ബന്ധപ്പെടുക", "add zest to your home screen": "ZEST ഹോം സ്ക്രീനിൽ ചേർക്കൂ", "programs": "പ്രോഗ്രാമുകൾ", "bulletins": "അറിയിപ്പുകൾ", "install app": "ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യൂ", "by zest for peace, kodencheri": "ZEST for Peace, കോടഞ്ചേരി", "free · android & iphone · updates automatically": "സൗജന്യം · Android & iPhone · തനിയെ അപ്ഡേറ്റ് ആകും", "events": "പരിപാടികൾ", "our journey": "പിന്നിട്ട വഴികൾ", "about us": "ഞങ്ങളെ കുറിച്ച്", "no spending added yet.":"ഇതുവരെ ചെലവുകളൊന്നും ചേർത്തിട്ടില്ല.","tap":"പണം ചെലവാക്കുമ്പോൾ","when you spend money.":"അമർത്തൂ.","left":"ബാക്കി","day-by-day study plan till your exam": "പരീക്ഷ വരെ ദിവസവും എന്ത് പഠിക്കണമെന്ന പ്ലാൻ", "track spending & save for goals": "ചെലവ് നോക്കാം, ലക്ഷ്യത്തിനായി സൂക്ഷിക്കാം", "my timetable": "എന്റെ ടൈംടേബിൾ", "read more about zest": "ZEST-നെ കുറിച്ച് കൂടുതൽ", "view more details": "കൂടുതൽ വിവരങ്ങൾ കാണൂ", "follow us on instagram": "ഇൻസ്റ്റഗ്രാമിൽ ഫോളോ ചെയ്യൂ", "zest projects": "ZEST പദ്ധതികൾ","program date:":"പ്രോഗ്രാം തീയതി:","last date:":"അവസാന തീയതി:","install zest app": "Zest App ഇൻസ്റ്റാൾ ചെയ്യൂ", "install": "ഇൻസ്റ്റാൾ ചെയ്യൂ", "download": "ഡൗൺലോഡ് ചെയ്യൂ", "get the zest app": "Zest App നേടൂ", "open zest app": "Zest App തുറക്കൂ", "more details": "കൂടുതൽ വിവരങ്ങൾ", "🔔 remind me": "🔔 ഓർമ്മിപ്പിക്കൂ", "remind me": "ഓർമ്മിപ്പിക്കൂ", "apply now": "ഇപ്പോൾ അപേക്ഷിക്കൂ", "⤢ full poster": "⤢ പോസ്റ്റർ മുഴുവൻ കാണാം", "full poster": "പോസ്റ്റർ മുഴുവൻ കാണാം", "call": "വിളിക്കൂ", "whatsapp": "വാട്സ്ആപ്പ്", "share": "ഷെയർ ചെയ്യൂ", "follow on instagram →": "ഇൻസ്റ്റഗ്രാമിൽ ഫോളോ ചെയ്യൂ →", "register": "രജിസ്റ്റർ ചെയ്യൂ", "login": "ലോഗിൻ", "login now": "ഇപ്പോൾ ലോഗിൻ ചെയ്യൂ", "submit": "സമർപ്പിക്കൂ", "turn on": "ഓൺ ചെയ്യൂ", "not now": "പിന്നീട്", "save": "സേവ് ചെയ്യൂ", "close": "അടയ്ക്കൂ", "delete": "ഡിലീറ്റ് ചെയ്യൂ", "start ›": "തുടങ്ങാം ›", "continue →": "തുടരുക →", "open the website instead →": "പകരം വെബ്സൈറ്റ് തുറക്കൂ →", "← back": "← തിരികെ", "back": "തിരികെ", "home": "ഹോം", "about zest": "ZEST-നെ കുറിച്ച്", "about us": "ഞങ്ങളെ കുറിച്ച്",  "zest clubs": "ZEST ക്ലബ്ബുകൾ", "documentary": "ഡോക്യുമെന്ററി", "events": "പരിപാടികൾ", "zest service centre": "ZEST സേവന കേന്ദ്രം", "zest programs": "ZEST പ്രോഗ്രാമുകൾ", "info centre": "അറിയിപ്പുകൾ", "job updates": "ജോലി ഒഴിവുകൾ", "students corner": "സ്റ്റുഡന്റ്സ് കോർണർ", "join with zest": "ZEST-നൊപ്പം ചേരാം", "settings": "ക്രമീകരണങ്ങൾ", "main menu": "പ്രധാന മെനു", "this week": "ഈ ആഴ്ച", "tap a button to filter": "തിരഞ്ഞെടുക്കാൻ ഒരു ബട്ടൺ അമർത്തൂ", "zest upcoming programs": "വരാനിരിക്കുന്ന ZEST പ്രോഗ്രാമുകൾ", "job connect": "ജോലി ഒഴിവുകൾ", "important details": "പ്രധാന വിവരങ്ങൾ", "new": "പുതിയത്", "job update": "ജോലി ഒഴിവ്", "today": "ഇന്ന്", "tomorrow": "നാളെ", "days left": "ദിവസം ബാക്കി", "last date": "അവസാന തീയതി", "completed": "കഴിഞ്ഞു", "closed": "അവസാനിച്ചു", "posted": "പോസ്റ്റ് ചെയ്തത്", "days ago": "ദിവസം മുമ്പ്", "run by": "നടത്തുന്നത്", "copy this link:": "ഈ ലിങ്ക് കോപ്പി ചെയ്യൂ:", "⚙️ settings": "⚙️ ക്രമീകരണങ്ങൾ", "zest app settings": "Zest App ക്രമീകരണങ്ങൾ", "language": "ഭാഷ", "choose app language": "ആപ്പിന്റെ ഭാഷ തിരഞ്ഞെടുക്കുക", "notifications": "അറിയിപ്പുകൾ", "🔔 notification settings": "🔔 അറിയിപ്പ് ക്രമീകരണങ്ങൾ", "notification settings": "അറിയിപ്പ് ക്രമീകരണങ്ങൾ", "choose which updates you want to receive": "ഏതൊക്കെ അറിയിപ്പുകൾ വേണമെന്ന് തിരഞ്ഞെടുക്കൂ", "all on by default · tap to turn off": "എല്ലാം ഓൺ ആണ് · ഓഫ് ആക്കാൻ ടാപ്പ് ചെയ്യൂ", "turn off": "ഓഫ് ആക്കാം", "notifications are off": "അറിയിപ്പുകൾ ഓഫ് ആണ്", "✓ notifications on": "✓ അറിയിപ്പുകൾ ഓൺ ആയി", "notifications off": "അറിയിപ്പുകൾ ഓഫ് ആയി", "tap turn on and allow — all updates will be on automatically": "ആദ്യം മുകളിലെ Turn ON അമർത്തി Allow കൊടുക്കൂ. എല്ലാ അറിയിപ്പുകളും താനേ ഓൺ ആകും", "allow notifications in phone settings — all updates will be on automatically": "ഫോൺ സെറ്റിംഗ്സിൽ നോട്ടിഫിക്കേഷൻ അനുവദിക്കൂ. എല്ലാ അറിയിപ്പുകളും താനേ ഓൺ ആകും", "turn on notifications?": "അറിയിപ്പുകൾ ഓൺ ചെയ്യട്ടെ?", "get new programs, info & job updates": "പുതിയ പ്രോഗ്രാമുകൾ, അറിയിപ്പുകൾ, ജോലി ഒഴിവുകൾ അറിയാം", "you will receive zest updates": "ZEST അറിയിപ്പുകൾ നിങ്ങൾക്ക് ലഭിക്കും", "✓ on": "✓ ഓൺ", "on": "ഓൺ", "blocked": "തടഞ്ഞിരിക്കുന്നു", "allow notifications for zest app in phone settings": "ഫോൺ സെറ്റിംഗ്സിൽ Zest App-ന് അറിയിപ്പുകൾ അനുവദിക്കൂ", "chrome → settings → site settings → notifications → app.zestforpeace.com → allow. then close and reopen the app": "Chrome → Settings → Site settings → Notifications → app.zestforpeace.com → Allow ആക്കി, ആപ്പ് അടച്ച് വീണ്ടും തുറക്കൂ", "this phone does not support notifications": "ഈ ഫോണിൽ അറിയിപ്പുകൾ ലഭ്യമല്ല", "reminders": "ഓർമ്മപ്പെടുത്തലുകൾ", "✓ saved": "✓ സേവ് ചെയ്തു", "saved": "സേവ് ചെയ്തു", "could not save – check internet": "സേവ് ചെയ്യാനായില്ല – ഇന്റർനെറ്റ് പരിശോധിക്കൂ", "saving…": "സേവ് ചെയ്യുന്നു…", "notifications work in the zest app": "അറിയിപ്പുകൾ Zest App-ൽ മാത്രം", "🔔 when should we remind you?": "🔔 എപ്പോൾ ഓർമ്മിപ്പിക്കണം?", "when should we remind you?": "എപ്പോൾ ഓർമ്മിപ്പിക്കണം?", "the day before": "തലേദിവസം", "on the day morning": "അന്ന് രാവിലെ", "3 days before last date": "അവസാന തീയതിക്ക് 3 ദിവസം മുമ്പ്", "1 day before last date": "അവസാന തീയതിക്ക് 1 ദിവസം മുമ്പ്", "on the last date": "അവസാന തീയതിയിൽ", "passed": "കഴിഞ്ഞു", "save reminder": "ഓർമ്മപ്പെടുത്തൽ സേവ് ചെയ്യൂ", "remove reminder": "ഓർമ്മപ്പെടുത്തൽ ഒഴിവാക്കൂ", "✓ reminder set": "✓ ഓർമ്മപ്പെടുത്തൽ സെറ്റ് ചെയ്തു", "reminder set": "ഓർമ്മപ്പെടുത്തൽ സെറ്റ് ചെയ്തു", "reminder removed": "ഓർമ്മപ്പെടുത്തൽ ഒഴിവാക്കി", "reminders work in the zest app": "ഓർമ്മപ്പെടുത്തൽ Zest App-ൽ മാത്രം", "install the app to get a reminder on your phone": "ഫോണിൽ ഓർമ്മപ്പെടുത്തൽ കിട്ടാൻ ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യൂ", "🎓 students corner": "🎓 സ്റ്റുഡന്റ്സ് കോർണർ", "free study tools in the zest app": "Zest App-ലെ സൗജന്യ പഠന ടൂളുകൾ", "study tools for students – only in the zest app": "വിദ്യാർത്ഥികൾക്കുള്ള പഠന ടൂളുകൾ – Zest App-ൽ മാത്രം", "install it free to use students corner": "സ്റ്റുഡന്റ്സ് കോർണർ ഉപയോഗിക്കാൻ സൗജന്യമായി ഇൻസ്റ്റാൾ ചെയ്യൂ", "what's inside": "ഇതിൽ എന്തൊക്കെ", "coming soon": "ഉടൻ വരുന്നു", "timetable": "ടൈംടേബിൾ", "homework": "ഹോംവർക്ക്", "focus timer": "ഫോക്കസ് ടൈമർ", "who's studying?": "ആരാണ് പഠിക്കുന്നത്?", "start here": "ഇവിടെ തുടങ്ങാം", "add your name to get your own study space. brothers and sisters can each add their own name too.": "സ്വന്തം പഠന ഇടം കിട്ടാൻ പേര് ചേർക്കൂ. സഹോദരങ്ങൾക്കും അവരുടെ പേര് ചേർക്കാം.", "add student": "പുതിയ ആൾ", "brother / sister": "സഹോദരൻ / സഹോദരി", "tap to begin": "ടാപ്പ് ചെയ്യൂ", "hi": "ഹായ്", "your own study space": "നിങ്ങളുടെ സ്വന്തം പഠന ഇടം", "switch student": "വിദ്യാർത്ഥിയെ മാറ്റൂ", "✓ now": "✓ ഇപ്പോൾ", "now": "ഇപ്പോൾ", "⚙️ edit my profile · set pin": "⚙️ പ്രൊഫൈൽ മാറ്റൂ · PIN സെറ്റ് ചെയ്യൂ", "edit my profile · set pin": "പ്രൊഫൈൽ മാറ്റൂ · PIN സെറ്റ് ചെയ്യൂ", "⚙️ edit profile": "⚙️ പ്രൊഫൈൽ മാറ്റൂ", "edit profile": "പ്രൊഫൈൽ മാറ്റൂ", "name": "പേര്", "e.g. plus two / class 9": "ഉദാ: പ്ലസ് ടു / 9-ാം ക്ലാസ്", "class (optional)": "ക്ലാസ് (നിർബന്ധമില്ല)", "picture": "ചിത്രം", "pin protected": "PIN ഉണ്ട്", "🔒 set pin": "🔒 PIN സെറ്റ് ചെയ്യൂ", "set pin": "PIN സെറ്റ് ചെയ്യൂ", "🔓 remove pin": "🔓 PIN ഒഴിവാക്കൂ", "remove pin": "PIN ഒഴിവാക്കൂ", "enter your 4-digit pin": "4 അക്ക PIN നൽകൂ", "choose a 4-digit pin": "4 അക്ക PIN തിരഞ്ഞെടുക്കൂ", "enter the same pin again": "അതേ PIN വീണ്ടും നൽകൂ", "pins did not match – try again": "PIN ഒത്തുവന്നില്ല – വീണ്ടും ശ്രമിക്കൂ", "wrong pin – try again": "PIN തെറ്റാണ് – വീണ്ടും ശ്രമിക്കൂ", "enter current pin to remove it": "ഒഴിവാക്കാൻ ഇപ്പോഴത്തെ PIN നൽകൂ", "please enter the name": "പേര് നൽകൂ", "delete this profile? their revision plan and pocket money on this phone will also be deleted.": "ഈ പ്രൊഫൈൽ ഡിലീറ്റ് ചെയ്യട്ടെ? ഈ ഫോണിലെ റിവിഷൻ പ്ലാനും പോക്കറ്റ് മണിയും ഡിലീറ്റ് ആകും.", "📖 revision planner": "📖 റിവിഷൻ പ്ലാനർ", "revision planner": "റിവിഷൻ പ്ലാനർ", "add my name": "എന്റെ പേര് ചേർക്കാം", "your own study space · add brothers & sisters too": "സ്വന്തം പഠന ഇടം · സഹോദരങ്ങൾക്കും ചേർക്കാം", "study tools": "പഠന ടൂളുകൾ", "all free": "എല്ലാം സൗജന്യം", "my tools": "എന്റെ ടൂളുകൾ", "open ›": "തുറക്കാം ›", "suggest a new feature": "പുതിയ ഫീച്ചർ നിർദ്ദേശിക്കാം", "💬 send": "💬 അയക്കാം", "switch ▾": "മാറ്റാം ▾", "next exam": "അടുത്ത പരീക്ഷ", "left this month": "ഈ മാസം ബാക്കി", "days": "ദിവസം", "day": "ദിവസം", "exam over 🎉": "പരീക്ഷ കഴിഞ്ഞു 🎉", "plan what to study each day till the exam": "പരീക്ഷ വരെ ദിവസവും എന്ത് പഠിക്കണമെന്ന് പ്ലാൻ", "track spending, save for your goals": "ചെലവ് നോക്കാം, ലക്ഷ്യത്തിനായി സൂക്ഷിക്കാം", "main page": "മെയിൻ പേജ്", "services": "സേവനങ്ങൾ", "library": "ലൈബ്രറി", "blood donation": "രക്തദാനം", "blood bank": "ബ്ലഡ് ബാങ്ക്", "medical help": "മെഡിക്കൽ സഹായം", "zest library": "ZEST ലൈബ്രറി", "service centre": "സേവന കേന്ദ്രം", "💛 join with zest": "💛 ZEST-നൊപ്പം ചേരൂ", "daily chapters till exam": "പരീക്ഷ വരെ ദിവസവും പഠിക്കേണ്ട അധ്യായങ്ങൾ", "make your study plan": "പഠന പ്ലാൻ ഉണ്ടാക്കൂ", "📖 new revision plan": "📖 പുതിയ റിവിഷൻ പ്ലാൻ", "new revision plan": "പുതിയ റിവിഷൻ പ്ലാൻ", "1 · exam": "1 · പരീക്ഷ", "exam name": "പരീക്ഷയുടെ പേര്", "exam date": "പരീക്ഷാ തീയതി", "2 · subjects & chapters": "2 · വിഷയങ്ങളും അധ്യായങ്ങളും", "e.g. plus two model exam": "ഉദാ: പ്ലസ് ടു മോഡൽ പരീക്ഷ", "subject": "വിഷയം", "e.g. physics": "ഉദാ: ഫിസിക്സ്", "e.g. 3, 7, 11": "ഉദാ: 3, 7, 11", "chapters": "അധ്യായങ്ങൾ", "⭐ hard chapters (optional)": "⭐ പ്രയാസമുള്ള അധ്യായങ്ങൾ (നിർബന്ധമില്ല)", "hard chapters (optional)": "പ്രയാസമുള്ള അധ്യായങ്ങൾ (നിർബന്ധമില്ല)", "＋ add subject": "＋ വിഷയം ചേർക്കൂ", "add subject": "വിഷയം ചേർക്കൂ", "3 · study time per day": "3 · ദിവസവും പഠിക്കുന്ന സമയം", "hr": "മണിക്കൂർ", "hrs": "മണിക്കൂർ", "day off (optional)": "അവധി ദിവസം (നിർബന്ധമില്ല)", "none": "ഇല്ല", "other": "മറ്റുള്ളവ", "✨ make my plan": "✨ എന്റെ പ്ലാൻ ഉണ്ടാക്കൂ", "make my plan": "എന്റെ പ്ലാൻ ഉണ്ടാക്കൂ", "chapters done": "പൂർത്തിയായ അധ്യായങ്ങൾ", "chapters / day": "അധ്യായം / ദിവസം", "revision days": "റിവിഷൻ ദിവസങ്ങൾ", "today: full revision 🔁": "ഇന്ന്: മുഴുവൻ റിവിഷൻ 🔁", "revise all chapters": "എല്ലാ അധ്യായങ്ങളും റിവൈസ് ചെയ്യൂ", "😌 today is your day off. rest well!": "😌 ഇന്ന് അവധിയാണ്. നന്നായി വിശ്രമിക്കൂ!", "today is your day off. rest well!": "ഇന്ന് അവധിയാണ്. നന്നായി വിശ്രമിക്കൂ!", "ch.": "അധ്യായം", "⭐ hard": "⭐ പ്രയാസം", "hard": "പ്രയാസം", "🎉 all chapters are done. use the time for revision!": "🎉 എല്ലാ അധ്യായങ്ങളും കഴിഞ്ഞു. ബാക്കി സമയം റിവിഷന്!", "all chapters are done. use the time for revision!": "എല്ലാ അധ്യായങ്ങളും കഴിഞ്ഞു. ബാക്കി സമയം റിവിഷന്!", "coming up": "അടുത്തത്", "✏️ edit plan": "✏️ പ്ലാൻ മാറ്റൂ", "edit plan": "പ്ലാൻ മാറ്റൂ", "🗑 delete plan": "🗑 പ്ലാൻ ഡിലീറ്റ് ചെയ്യൂ", "delete plan": "പ്ലാൻ ഡിലീറ്റ് ചെയ്യൂ", "plan updated ✓": "പ്ലാൻ പുതുക്കി ✓", "exam is over 🎉": "പരീക്ഷ കഴിഞ്ഞു 🎉", "please enter the exam name": "പരീക്ഷയുടെ പേര് നൽകൂ", "please choose an exam date in the future": "വരാനിരിക്കുന്ന ഒരു പരീക്ഷാ തീയതി തിരഞ്ഞെടുക്കൂ", "add at least one subject with number of chapters": "അധ്യായങ്ങളുടെ എണ്ണത്തോടെ ഒരു വിഷയമെങ്കിലും ചേർക്കൂ", "delete this revision plan?": "ഈ റിവിഷൻ പ്ലാൻ ഡിലീറ്റ് ചെയ്യട്ടെ?", "💰 pocket money": "💰 പോക്കറ്റ് മണി", "pocket money": "പോക്കറ്റ് മണി", "track spending & savings": "ചെലവും സമ്പാദ്യവും നോക്കാം", "＋ got money": "＋ പണം കിട്ടി", "got money": "പണം കിട്ടി", "＋ money spent": "＋ പണം ചെലവാക്കി", "money spent": "പണം ചെലവാക്കി", "＋ spent": "＋ ചെലവാക്കി", "spent": "ചെലവാക്കി", "got": "കിട്ടിയത്", "left for this month": "ഈ മാസം ബാക്കി", "amount": "തുക", "from (optional)": "ആരിൽ നിന്ന് (നിർബന്ധമില്ല)", "note (optional)": "കുറിപ്പ് (നിർബന്ധമില്ല)", "⚠️ you have spent all your money this month": "⚠️ ഈ മാസത്തെ പണം മുഴുവൻ ചെലവായി", "you have spent all your money this month": "ഈ മാസത്തെ പണം മുഴുവൻ ചെലവായി", "where it went": "പണം പോയ വഴി", "tap ＋ spent when you spend money.": "പണം ചെലവാക്കുമ്പോൾ ＋ ചെലവാക്കി അമർത്തൂ.", "savings goals": "സമ്പാദ്യ ലക്ഷ്യങ്ങൾ", "🎯 new savings goal": "🎯 പുതിയ സമ്പാദ്യ ലക്ഷ്യം", "new savings goal": "പുതിയ സമ്പാദ്യ ലക്ഷ്യം", "what are you saving for?": "എന്തിനാണ് പണം സൂക്ഷിക്കുന്നത്?", "target amount": "ലക്ഷ്യ തുക", "create goal": "ലക്ഷ്യം ഉണ്ടാക്കൂ", "＋ new goal": "＋ പുതിയ ലക്ഷ്യം", "new goal": "പുതിയ ലക്ഷ്യം", "＋ add": "＋ ചേർക്കൂ", "add": "ചേർക്കൂ", "add to savings": "സമ്പാദ്യത്തിൽ ചേർക്കൂ", "target": "ലക്ഷ്യം", "to go": "ഇനി വേണം", "🎉 goal reached!": "🎉 ലക്ഷ്യം നേടി!", "goal reached!": "ലക്ഷ്യം നേടി!", "saving for something? make a goal and watch it grow 🎯": "എന്തിനെങ്കിലും പണം സൂക്ഷിക്കുന്നുണ്ടോ? ഒരു ലക്ഷ്യം വെക്കൂ 🎯", "history": "പഴയ കണക്കുകൾ", "nothing here yet.": "ഇവിടെ ഇതുവരെ ഒന്നുമില്ല.", "last 4 months": "കഴിഞ്ഞ 4 മാസം", "this month": "ഈ മാസം", "next month": "അടുത്ത മാസം", "today,": "ഇന്ന്,", "yesterday": "ഇന്നലെ", "please enter the amount": "തുക നൽകൂ", "please enter what you are saving for": "എന്തിനാണ് സൂക്ഷിക്കുന്നതെന്ന് നൽകൂ", "please enter the target amount": "ലക്ഷ്യ തുക നൽകൂ", "delete this goal? money added stays in history.": "ഈ ലക്ഷ്യം ഡിലീറ്റ് ചെയ്യട്ടെ? ചേർത്ത പണം കണക്കിൽ ഉണ്ടാകും.", "delete this entry?": "ഇത് ഡിലീറ്റ് ചെയ്യട്ടെ?", "bus": "ബസ്", "snacks": "പലഹാരം", "books": "പുസ്തകം", "recharge": "റീചാർജ്", "gifts": "സമ്മാനം", "savings": "സമ്പാദ്യം", "e.g. headphones": "ഉദാ: ഹെഡ്ഫോൺ", "note (optional) – e.g. juice": "കുറിപ്പ് (നിർബന്ധമില്ല) – ഉദാ: ജ്യൂസ്", "get zest app": "Zest App നേടൂ", "download the app for a better experience": "കൂടുതൽ സൗകര്യത്തിന് ആപ്പ് ഡൗൺലോഡ് ചെയ്യൂ", "zest app sign in": "Zest App ലോഗിൻ", "forgot login?": "ലോഗിൻ മറന്നോ?", "show my login": "എന്റെ ലോഗിൻ കാണിക്കൂ", "← back to login": "← ലോഗിനിലേക്ക് തിരികെ", "back to login": "ലോഗിനിലേക്ക് തിരികെ", "username": "യൂസർനെയിം", "password": "പാസ്‌വേഡ്", "class / course (if student)": "ക്ലാസ് / കോഴ്സ് (വിദ്യാർത്ഥിയാണെങ്കിൽ)", "choose": "തിരഞ്ഞെടുക്കൂ", "your details are kept by zest for peace for membership and are not shown publicly.": "നിങ്ങളുടെ വിവരങ്ങൾ അംഗത്വത്തിനായി ZEST for Peace സൂക്ഷിക്കും, പൊതുവായി കാണിക്കില്ല.",  "you stay logged in on this phone.": "ഈ ഫോണിൽ ലോഗിൻ ആയിത്തന്നെ ഇരിക്കും.", "save login details to my whatsapp (optional)": "ലോഗിൻ വിവരങ്ങൾ എന്റെ വാട്സ്ആപ്പിൽ സേവ് ചെയ്യൂ (നിർബന്ധമില്ല)", "download zest app": "Zest App ഡൗൺലോഡ് ചെയ്യൂ", "the official app of zest for peace, kodencheri. free for android and iphone.": "ZEST for Peace, കോടഞ്ചേരിയുടെ ഔദ്യോഗിക ആപ്പ്. ആൻഡ്രോയിഡിലും ഐഫോണിലും സൗജന്യം.", "zest app is installed. open it from your home screen.": "Zest App ഇൻസ്റ്റാൾ ആയി. ഹോം സ്ക്രീനിൽ നിന്ന് തുറക്കൂ.", "tap share → add to home screen": "Share അമർത്തി → Add to Home Screen തിരഞ്ഞെടുക്കൂ", "tap chrome's menu ⋮ → install app": "Chrome-ലെ ⋮ മെനു → Install app അമർത്തൂ", "sunday": "ഞായർ", "sun": "ഞായർ", "monday": "തിങ്കൾ", "mon": "തിങ്കൾ", "tuesday": "ചൊവ്വ", "tue": "ചൊവ്വ", "wednesday": "ബുധൻ", "wed": "ബുധൻ", "thursday": "വ്യാഴം", "thu": "വ്യാഴം", "friday": "വെള്ളി", "fri": "വെള്ളി", "saturday": "ശനി", "sat": "ശനി", "january": "ജനു", "jan": "ജനു", "february": "ഫെബ്രു", "feb": "ഫെബ്രു", "march": "മാർ", "mar": "മാർ", "april": "ഏപ്രി", "apr": "ഏപ്രി", "may": "മേയ്", "june": "ജൂൺ", "jun": "ജൂൺ", "july": "ജൂലൈ", "jul": "ജൂലൈ", "august": "ഓഗ", "aug": "ഓഗ", "september": "സെപ്", "sep": "സെപ്", "october": "ഒക്ടോ", "oct": "ഒക്ടോ", "november": "നവം", "nov": "നവം", "december": "ഡിസം", "dec": "ഡിസം", "am": "രാവിലെ / വൈകിട്ട്", "pm": "രാവിലെ / വൈകിട്ട്", "get notifications & reminders": "അറിയിപ്പുകളും ഓർമ്മപ്പെടുത്തലുകളും നേടൂ", "on · choose topics": "ഓൺ · വിഷയങ്ങൾ തിരഞ്ഞെടുക്കൂ", "topics can be chosen inside the zest app": "വിഷയങ്ങൾ Zest App-ൽ തിരഞ്ഞെടുക്കാം", "notifications are blocked – allow them in phone settings": "അറിയിപ്പുകൾ തടഞ്ഞിരിക്കുന്നു – ഫോൺ സെറ്റിംഗ്സിൽ അനുവദിക്കൂ", "please allow notifications": "അറിയിപ്പുകൾ അനുവദിക്കൂ", "day before": "തലേദിവസം", "morning": "രാവിലെ", "3 days before": "3 ദിവസം മുമ്പ്", "last day": "അവസാന ദിവസം", "not supported": "ലഭ്യമല്ല", "add to": "ചേർക്കൂ:", "show more": "കൂടുതൽ കാണൂ", "🔒 your details are saved only on this phone. zest does not store them anywhere.": "🔒 ഈ വിവരങ്ങൾ നിങ്ങളുടെ ഫോണിൽ മാത്രമാണ് സേവ് ആകുന്നത്. ZEST ഇവ എവിടെയും സൂക്ഷിക്കുന്നില്ല.", "show less": "കുറച്ച് കാണൂ",  "zest centre info": "ZEST സേവന കേന്ദ്രം", "projects": "പദ്ധതികൾ", "clubs": "ക്ലബ്ബുകൾ"};
  Object.assign(D, {"🔥 tough chapters get more time · ⭐ important ones come again in revision": "🔥 ബുദ്ധിമുട്ടുള്ളവയ്ക്ക് കൂടുതൽ സമയം · ⭐ പ്രധാനമായവ റിവിഷനിൽ വീണ്ടും വരും"});
  Object.assign(D, {"mark important & tough chapters": "പ്രധാനം / ബുദ്ധിമുട്ട് അടയാളപ്പെടുത്തൂ", "optional": "നിർബന്ധമില്ല", "comes again in revision": "റിവിഷനിൽ വീണ്ടും വരും", "gets more time": "കൂടുതൽ സമയം ലഭിക്കും"});
  Object.assign(D, {"⭐ important": "⭐ പ്രധാനം", "🔥 tough": "🔥 ബുദ്ധിമുട്ട്"});
  Object.assign(D, {"if it's something else, write it here": "മറ്റെന്തെങ്കിലുമാണെങ്കിൽ ഇവിടെ എഴുതാം", "tap to pick one": "ഒന്ന് തിരഞ്ഞെടുക്കൂ"});
  Object.assign(D, {"which exam are you preparing for?": "ഏത് പരീക്ഷയ്ക്കാണ് തയ്യാറെടുക്കുന്നത്?", "pick one or type your own": "ഒന്ന് തിരഞ്ഞെടുക്കൂ, അല്ലെങ്കിൽ സ്വന്തമായി എഴുതൂ", "what will you study?": "എന്തൊക്കെയാണ് പഠിക്കേണ്ടത്?", "add your subjects, chapters and exam dates": "വിഷയങ്ങളും അധ്യായങ്ങളും പരീക്ഷാ തീയതിയും ചേർക്കൂ", "how much can you study daily?": "ദിവസവും എത്ര സമയം പഠിക്കാം?", "we'll plan your days around this": "ഇതനുസരിച്ച് നിങ്ങളുടെ ദിവസങ്ങൾ ഞങ്ങൾ പ്ലാൻ ചെയ്യും", "step": "ഘട്ടം", "term exam": "ടേം പരീക്ഷ", "model exam": "മോഡൽ പരീക്ഷ", "public exam": "പൊതുപരീക്ഷ", "class test": "ക്ലാസ് ടെസ്റ്റ്", "unit test": "യൂണിറ്റ് ടെസ്റ്റ്", "maths": "കണക്ക്", "physics": "ഫിസിക്സ്", "chemistry": "കെമിസ്ട്രി", "biology": "ബയോളജി", "english": "ഇംഗ്ലീഷ്", "malayalam": "മലയാളം", "hindi": "ഹിന്ദി", "social science": "സാമൂഹ്യശാസ്ത്രം", "new subject": "പുതിയ വിഷയം", "exam date": "പരീക്ഷാ തീയതി", "mark important & tough chapters (optional)": "പ്രധാന / ബുദ്ധിമുട്ടുള്ള അധ്യായങ്ങൾ അടയാളപ്പെടുത്തൂ (നിർബന്ധമില്ല)", "light": "ലഘു", "balanced": "സന്തുലിതം", "focused": "ശ്രദ്ധയോടെ", "hr": "മണിക്കൂർ", "your plan at a glance": "നിങ്ങളുടെ പ്ലാൻ ഒറ്റനോട്ടത്തിൽ", "subjects": "വിഷയങ്ങൾ", "days to first exam": "ആദ്യ പരീക്ഷയ്ക്ക് ബാക്കി ദിവസം", "next ›": "അടുത്തത് ›", "‹ back": "‹ തിരികെ"});
  Object.assign(D, {"revision plan": "റിവിഷൻ പ്ലാൻ", "chapter": "അധ്യായം", "my study plan": "എന്റെ പഠന പ്ലാൻ", "now studying": "ഇപ്പോൾ പഠിക്കുന്നത്", "start": "തുടങ്ങൂ", "pause": "നിർത്തൂ", "resume": "തുടരൂ", "done": "പൂർത്തിയായി", "partly": "ഭാഗികം", "important": "പ്രധാനം", "tough": "ബുദ്ധിമുട്ട്", "date": "തീയതി", "subject": "വിഷയം", "view all": "എല്ലാം കാണൂ", "pending": "ബാക്കി", "total": "ആകെ", "today's schedule": "ഇന്നത്തെ ഷെഡ്യൂൾ", "upcoming exams": "അടുത്ത പരീക്ഷകൾ", "no notes yet": "നോട്ടുകളില്ല", "add": "ചേർക്കൂ", "exam": "പരീക്ഷ", "revision": "റിവിഷൻ", "rest day": "വിശ്രമ ദിനം", "nothing planned": "ഒന്നും പ്ലാൻ ചെയ്തിട്ടില്ല", "exam tomorrow": "നാളെ പരീക്ഷ", "full revision": "പൂർണ്ണ റിവിഷൻ", "exam day": "പരീക്ഷാ ദിനം", "day off": "അവധി ദിനം", "today's plan is done": "ഇന്നത്തെ പ്ലാൻ കഴിഞ്ഞു", "day left": "ദിവസം ബാക്കി", "exam over": "പരീക്ഷ കഴിഞ്ഞു", "rest well today.": "ഇന്ന് നന്നായി വിശ്രമിക്കൂ.", "january": "ജനു", "february": "ഫെബ്രു", "march": "മാർ", "april": "ഏപ്രി", "may": "മേയ്", "june": "ജൂൺ", "july": "ജൂലൈ", "august": "ഓഗ", "september": "സെപ്", "october": "ഒക്ടോ", "november": "നവം", "chapters": "അധ്യായങ്ങൾ", "important notes": "പ്രധാന നോട്ടുകൾ"});
  if (app) D["✓ reminder set"] = "✓ ഓർമ്മിപ്പിക്കും";
  if (app) { D["tomorrow morning"] = "നാളെ രാവിലെ"; D["after 3 days"] = "3 ദിവസം കഴിഞ്ഞ്"; D["after 1 week"] = "ഒരാഴ്ച കഴിഞ്ഞ്"; D["📅 pick date & time"] = "📅 തീയതിയും സമയവും തിരഞ്ഞെടുക്കാം"; D["pick date & time"] = "തീയതിയും സമയവും തിരഞ്ഞെടുക്കാം"; D["choose your own"] = "ഇഷ്ടമുള്ള ദിവസവും സമയവും"; D["aa text size"] = "Aa അക്ഷര വലിപ്പം"; D["text size"] = "അക്ഷര വലിപ്പം"; D["size of text in the app"] = "ആപ്പിലെ എഴുത്തിന്റെ വലിപ്പം"; D["small"] = "ചെറുത്"; D["normal"] = "സാധാരണ"; D["large"] = "വലുത്"; D["extra large"] = "ഏറ്റവും വലുത്"; D["please choose a date"] = "തീയതി തിരഞ്ഞെടുക്കൂ"; D["please choose a future date & time"] = "വരാനിരിക്കുന്ന തീയതിയും സമയവും തിരഞ്ഞെടുക്കൂ"; }
  var MB = {"Name / പേര്": "പേര്", "House Name / വീട്ടുപേര്": "വീട്ടുപേര്", "Age / വയസ്സ്": "വയസ്സ്", "WhatsApp Number / വാട്സ്ആപ്പ് നമ്പർ": "വാട്സ്ആപ്പ് നമ്പർ", "Comments & Suggestions / നിങ്ങളുടെ അഭിപ്രായങ്ങളും നിർദ്ദേശങ്ങളും": "നിങ്ങളുടെ അഭിപ്രായങ്ങളും നിർദ്ദേശങ്ങളും", "Required / നിർബന്ധം": "നിർബന്ധം", "Username / യൂസർനെയിം": "യൂസർനെയിം", "Password / പാസ്‌വേഡ്": "പാസ്‌വേഡ്", "Registered WhatsApp Number / രജിസ്റ്റർ ചെയ്ത വാട്സ്ആപ്പ് നമ്പർ": "രജിസ്റ്റർ ചെയ്ത വാട്സ്ആപ്പ് നമ്പർ", "നന്ദി! Registration complete ✓": "നന്ദി! രജിസ്ട്രേഷൻ പൂർത്തിയായി ✓"};
  var MON = { jan: "ജനു", feb: "ഫെബ്രു", mar: "മാർ", apr: "ഏപ്രി", may: "മേയ്", jun: "ജൂൺ", jul: "ജൂലൈ", aug: "ഓഗ", sep: "സെപ്", oct: "ഒക്ടോ", nov: "നവം", dec: "ഡിസം" };
  var LBL = { week: "ഈ ആഴ്ച", program: "ZEST പ്രോഗ്രാം", info: "പ്രധാന അറിയിപ്പ്", job: "ജോലി ഒഴിവ്" };
  var RX = [
    [/^(\d+) days? left$/i, "$1 ദിവസം ബാക്കി"], [/^(\d+) days? ago$/i, "$1 ദിവസം മുമ്പ്"],
    [/^Hi (.+?)( 👋)?$/, "ഹായ് $1 👋"], [/^(\d+) days? to exam$/, "പരീക്ഷയ്ക്ക് $1 ദിവസം"], [/^Got ₹([\d,]+) · Spent ₹([\d,]+)$/, "കിട്ടിയത് ₹$1 · ചെലവ് ₹$2"], [/^₹([\d,]+) left$/, "ബാക്കി ₹$1"], [/^₹([\d,]+) over$/, "₹$1 അധികം ചെലവായി"], [/^(.+) · your own study space$/, "$1 · നിങ്ങളുടെ സ്വന്തം പഠന ഇടം"], [/^Add to (.+)$/, "$1-ലേക്ക് ചേർക്കൂ"],
    [/^Ch\. (\d+)( \(rest\))?$/, function (m, a, b) { return "അധ്യായം " + a + (b ? " (ബാക്കി)" : ""); }], [/^(\d+) min$/, "$1 മിനിറ്റ്"], [/^(\d+) tasks?$/, "$1 ടാസ്ക്"], [/^(\d+) notes?$/, "$1 നോട്ട്"], [/^(\d+)\/(\d+) chapters$/, "$1/$2 അധ്യായങ്ങൾ"],
    [/^Today's goal · ([\d.]+) \/ (\d+) hrs$/, "ഇന്നത്തെ ലക്ഷ്യം · $1 / $2 മണിക്കൂർ"], [/^Revision (\d{1,2}) (\w{3})$/, function (m, a, b) { return "റിവിഷൻ " + a + " " + (MON[b.toLowerCase()] || b); }], [/^(.+) exam$/, function (m, a) { return (one(a) || a) + " പരീക്ഷ"; }],
    [/^(\d+) exams?$/, "$1 പരീക്ഷ"],
    [/^(\d+) hrs?$/, "$1 മണിക്കൂർ"],
    [/^(.+) · your own study space$/, "$1 · നിങ്ങളുടെ സ്വന്തം പഠന ഇടം"],
    [/^(JANUARY|FEBRUARY|MARCH|APRIL|MAY|JUNE|JULY|AUGUST|SEPTEMBER|OCTOBER|NOVEMBER|DECEMBER|JAN|FEB|MAR|APR|JUN|JUL|AUG|SEP|OCT|NOV|DEC)( \d{4})$/i, function (m, a, y) { return MON[a.slice(0, 3).toLowerCase()] + y; }], [/^Today · (.+)$/, "ഇന്ന് · $1"], [/^Target (.+)$/, "ലക്ഷ്യം $1"],
    [/^(.+) saved$/, "$1 സൂക്ഷിച്ചു"], [/^(.+) to go$/, "ഇനി $1 വേണം"], [/^Today, (.+)$/, "ഇന്ന്, $1"],
    [/^(.+) · Ch\. (\d+)$/, "$1 · അധ്യായം $2"], [/^✓ Reminder set · (.+)$/, "✓ ഓർമ്മപ്പെടുത്തൽ സെറ്റ് ചെയ്തു · $1"],
    [/^(\d{1,2}) (JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)\b(.*)$/i, function (m, a, b, c) { return a + " " + MON[b.toLowerCase()] + c; }]
  ];
  function tr(s) {
    var k = s.replace(/\s+/g, " ").trim(); if (!k) return null;
    if (/[\u0D00-\u0D7F]/.test(k)) { if (MB[k] != null) return MB[k]; var pm = k.match(/^([\s\S]*[\u0D00-\u0D7F][\s\S]*?)\s*\([A-Za-z][^()]*\)$/); return pm ? pm[1] : null; }
    var v = one(k); if (v != null) return v;
    var m = k.match(/^([^A-Za-z0-9]+)(.*?)([^A-Za-z0-9.?!)%]*)$/);
    if (m && m[2]) { v = one(m[2]); if (v != null) return m[1] + v + m[3]; }
    return null;
  }
  function one(k) {
    var lk = k.toLowerCase(); if (Object.prototype.hasOwnProperty.call(D, lk)) return D[lk];
    for (var i = 0; i < RX.length; i++) if (RX[i][0].test(k)) return k.replace(RX[i][0], RX[i][1]);
    return null;
  }
  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|svg)$/i;
  var EN = {"പരിപാടികൾ / അറിയിപ്പുകൾ": "Programs / Updates", "ZESTന്റെ മുഖ്യ പദ്ധതികൾ": "Main projects of ZEST", "ഐഡിയൽ സ്റ്റുഡന്റ്സ് ബാച്ച്": "Ideal Students Batch", "സർവീസ് സെന്റർ": "Service Centre", "വുമൺ എംപവർമെന്റ് പ്രോഗ്രാം": "Women Empowerment Program", "ലൈബ്രറി & റീഡിങ് റൂം": "Library & Reading Room", "സീനിയർ സിറ്റിസൺ കോർണർ": "Senior Citizen Corner", "ഫുട്ബോൾ ടർഫ്": "Football Turf", "കിഡ്സ്‌ ഡെവലപ്പ്മെന്റ് പ്രോഗ്രാംസ് - കളിമുറ്റം": "Kids Development Programs – Kalimuttam", "കിഡ്സ്‌ പാർക്ക്‌": "Kids Park", "സ്ത്രീകളുടെ കളിസ്ഥലം": "Women's Playground", "നാട് വളരാൻ; നാടിനൊപ്പം": "What is Zest for Peace?", "എന്താണ് Zest for Peace?": "What is Zest for Peace?", "ആരാണ് ഇതിനു പിന്നിൽ, എന്താണ് ഇതിൻ്റെ പ്രചോദനം...?": "Who is behind it, and what inspires it...?", "ഈ ചോദ്യങ്ങൾക്കെല്ലാം ഒറ്റ ഉത്തരമേയുള്ളൂ; മനുഷ്യനന്മ ആഗ്രഹിക്കുന്ന, ദൈവത്തിന്റെ പ്രീതി കാംക്ഷിക്കുന്ന, ഒരു പറ്റം മനുഷ്യ സ്നേഹികളുടെ കൂട്ടായ്‌മയാണ് Zest for Peace.": "There is only one answer to all these questions: Zest for Peace is a fellowship of people who love humanity, who wish for the good of all and seek the pleasure of God.", "പലകാരണങ്ങളാലും ഭിന്നിച്ചു കൊണ്ടിരിക്കുന്ന മനുഷ്യരെ ഒരുമിപ്പിക്കുകയാണ് Zest ലക്ഷ്യം. നഷ്ടപ്പെട്ടു പോകുന്ന പൊതു ഇടങ്ങൾ പുനസ്ഥാപിക്കുക Zest ൻ്റെ സ്വപ്നമാണ്. പൊതു വിദ്യാലയങ്ങൾ, കളിക്കളങ്ങൾ, ക്ലബ്ബുകൾ, വായനശാലകൾ, ചായപ്പീടിയകൾ... പണ്ടുകാലത്ത് ഇവയെല്ലാം സൃഷ്ടിച്ച സാമൂഹിക നന്മകൾ നമുക്ക് തിരിച്ചുപിടിക്കണം. ഇതിന് പ്രതിജ്ഞാബദ്ധമാണ് Zest.": "Zest's aim is to bring together people who are being divided for many reasons. Zest dreams of restoring the common spaces we are losing – public schools, playgrounds, clubs, reading rooms, tea shops... We must win back the social goodness these places once created. Zest is committed to this.", "നമ്മുടെ കുട്ടികൾ വിദ്യാഭ്യാസ രംഗത്ത് ഉന്നതിയുടെ പടവുകൾ കയറണം, നമ്മുടെ ആരോഗ്യം സുരക്ഷിതമാകണം, ഗവൺമെൻ്റ് തലത്തിലെ ആനുകൂല്യങ്ങൾ മുടക്കമില്ലാതെ നമുക്ക് ലഭ്യമാക്കണം.. ഇതിനെല്ലാമുള്ള വിപുലമായ സംവിധാനങ്ങളുടെ സമുച്ചയമാണ് Zest.": "Our children must climb the steps of success in education, our health must be protected, and government benefits must reach us without fail. Zest is a complex of wide-ranging facilities for all of this.", "പരസ്പരം സ്പർധയില്ലാത്ത, ആരെയും വേദനിപ്പിക്കാത്ത, മനസ്സുകളെ ഭയം ഭരിക്കാത്ത ഒരു നല്ല നാടിനു വേണ്ടി ദൈവ പ്രചോദിതമായ യത്നമാണിത്. Zest ഒരു സ്ഥാപനത്തിന്റെ പേരല്ല ഒരു ആദർശത്തിന്റെ അടയാളവാക്യമാണ്, ഒരു ചരിത്രദൗത്യത്തിൻ്റെ മേൽവിലാസമാണ്. ഇവിടെ ഞങ്ങളും നിങ്ങളുമില്ല, നമ്മൾ മാത്രമേയുള്ളൂ!": "This is a God-inspired effort for a good land – one without rivalry, where no one is hurt and no heart is ruled by fear. Zest is not the name of an institution; it is the motto of an ideal and the address of a historic mission. Here there is no 'us' and 'you' – only 'we'!", "ഏതെങ്കിലുമൊരു സങ്കുചിത മത സാമുദായികതയോട്, കക്ഷി രാഷ്ട്രീയത്തോട് ഞങ്ങൾക്ക് യാതൊരു ആഭിമുഖ്യവുമില്ല. ദൈവമല്ലാതെ മറ്റാരോടും വിധേയത്വവുമില്ല. ഈ ലോകജീവിതത്തിലെ മനുഷ്യ നന്മയും സമാധാനവും മരണാനന്തര ജീവിതത്തിലെ ദൈവ പ്രീതിയും മോക്ഷവും മാത്രമാണ് ഞങ്ങളുടെ ലക്ഷ്യം!": "We have no leaning towards any narrow religious or communal group, or towards party politics. We owe allegiance to no one but God. Our only aims are human goodness and peace in this life, and God's pleasure and salvation in the life after.", "ഉദിച്ചുയരുന്ന സൂര്യൻ്റെ കിരണങ്ങളേറ്റ് തിളങ്ങുന്ന മഞ്ഞുകണങ്ങൾ ! നീലിമ മാഞ്ഞ ആകാശത്തിന്റെ ഇരുട്ടിനെ വകഞ്ഞ് മാറ്റിയ നക്ഷത്രങ്ങളുടെ നറുനിലാവ്! കാട്ടാറുകളിൽ പതഞ്ഞൊഴുകുന്ന തെളിനീർ പ്രവാഹം! വർണച്ചിറകുകൾ വിടർത്തി പറന്നുയരുന്ന ചിത്രശലഭങ്ങൾ! ഈ പ്രകൃതി സൗന്ദര്യങ്ങളിലേക്ക് ഇഴുകിച്ചേർന്ന്, ഇനി ഈ നാടിന്റെ തണൽ വൃക്ഷമായി Zest പച്ചപ്പണിഞ്ഞ് നിൽക്കും.": "Dewdrops sparkling in the rays of the rising sun! The soft glow of stars parting the darkness of the night sky! Clear water foaming through forest streams! Butterflies spreading their coloured wings and taking flight! Blending into this natural beauty, Zest will now stand green and tall as the shade tree of this land.", "നാട് വളരാൻ നാടിനൊപ്പം": "Growing together, with our community", "ഒരു നാടിന്റെ സ്വപ്നസാഫല്യം": "A community's dream come true", "ZEST - പിന്നിട്ട വഴികൾ": "ZEST – Our Journey", "ZEST നാഴികക്കല്ലുകൾ": "ZEST Milestones", "ഫെബ്രുവരി 21": "February 21", "പൊതുപഠന ക്ലാസ്": "Community Gathering", "സെപ്തംബർ 25": "September 25", "സാഹോദര്യ സംഗമം": "Harmony Meet", "ഏപ്രിൽ 4": "April 4", "കരിയർ ഗൈഡൻസ് ക്ലാസ്": "Career Guidance Class", "ഏപ്രിൽ 18": "April 18", "സ്നേഹയാത്ര": "Sneha Yathra", "ഏപ്രിൽ 7": "April 7", "ZEST സെന്റർ ശിലാസ്ഥാപനം": "ZEST Centre Foundation Stone", "മേയ് 12": "May 12", "വിജയികൾക്ക് അനുമോദനം": "Felicitation for Achievers", "ജനുവരി 02": "January 02", "ZEST സെന്റർ സമർപ്പണം": "ZEST Centre Inauguration", "നന്ദി! നിങ്ങളുടെ പ്രതികരണം ലഭിച്ചു.": "Thank you! Your response has been received.", "Required / നിർബന്ധം": "Required", "Name / പേര്": "Name", "House Name / വീട്ടുപേര്": "House Name", "Age / വയസ്സ്": "Age", "WhatsApp Number / വാട്സ്ആപ്പ് നമ്പർ": "WhatsApp Number", "Zest Clubൽ അംഗമാവാൻ താല്പര്യമുണ്ടോ? ഏതിലാണ്?": "Would you like to join a ZEST Club? Which one?", "Comments & Suggestions / നിങ്ങളുടെ അഭിപ്രായങ്ങളും നിർദ്ദേശങ്ങളും": "Comments & Suggestions", "Username / യൂസർനെയിം": "Username", "Password / പാസ്‌വേഡ്": "Password", "Registered WhatsApp Number / രജിസ്റ്റർ ചെയ്ത വാട്സ്ആപ്പ് നമ്പർ": "Registered WhatsApp Number", "നന്ദി! Registration complete ✓": "Thank you! Registration complete ✓", "ശരിയായ WhatsApp നമ്പർ നൽകുക. (Enter a valid WhatsApp number.)": "Enter a valid WhatsApp number.", "Internet connection ആവശ്യമാണ്. (Please connect to the internet.)": "Please connect to the internet.", "ഈ നമ്പറിൽ registration കണ്ടെത്തിയില്ല. REGISTER ചെയ്യുക. (No registration found for this number.)": "No registration found for this number. Please REGISTER.", "വീണ്ടും ശ്രമിക്കുക. (Please try again.)": "Please try again.", "ദയവായി എല്ലാ ആവശ്യമായ കോളങ്ങളും പൂരിപ്പിക്കുക. (Please fill all required fields.)": "Please fill all required fields.", "Submit ചെയ്യാനായില്ല, വീണ്ടും ശ്രമിക്കുക. (Could not submit – please try again.)": "Could not submit – please try again.", "Username, Password നൽകുക. (Enter username and password.)": "Enter username and password.", "Username അല്ലെങ്കിൽ Password തെറ്റാണ്. (Wrong username or password.)": "Wrong username or password.", "Login ചെയ്യാനായില്ല, വീണ്ടും ശ്രമിക്കുക. (Could not log in – please try again.)": "Could not log in – please try again.", "പുതിയ പരിപാടികൾ, അറിയിപ്പുകൾ, ജോലി ഒഴിവുകൾ – ഉടൻ അറിയാം.": "Get new programs, updates and job vacancies right away.", "പരിപാടികൾ, ക്ലാസുകൾ": "Programs, classes", "പരീക്ഷ, സ്കോളർഷിപ്പ്, അഡ്മിഷൻ": "Exams, scholarships, admissions", "ജോലി ഒഴിവുകൾ": "Job vacancies", "Remind me – നിങ്ങൾ സെറ്റ് ചെയ്തവ": "Reminders you have set", "ഐഡിയൽ സ്റ്റുഡന്റസ് ബാച്ച്": "Ideal Students Batch", "ഫോണിൽ ആപ്പ് ആയി ചേർക്കാം – ഒറ്റ ടാപ്പിൽ തുറക്കാം": "Add it to your phone as an app – open with one tap", "ഉടൻ അപ്ഡേറ്റ് ചെയ്യുന്നതാണ്": "Updates coming soon", "അടുത്ത 7 ദിവസത്തിൽ പരിപാടികളോ അറിയിപ്പുകളോ ഇല്ല": "No programs or updates in the next 7 days", "അപ്ഡേറ്റുകൾ ലോഡ് ചെയ്യാനായില്ല. റിഫ്രഷ് ചെയ്യുക.": "Could not load updates. Please refresh.", "ലിങ്ക് കോപ്പി ചെയ്തു ✓": "Link copied ✓", "കൂടുതൽ വിവരങ്ങൾക്ക്:": "For more details:", "Share ⬆️ ബട്ടൺ → ടാപ്പ് ചെയ്യുക": "Tap the Share ⬆️ button →", "Share ⬆️ ബട്ടൺ →": "Tap the Share ⬆️ button →", "ടാപ്പ് ചെയ്യുക": ""};
  var enT = function (s) { var k = s.replace(/\s+/g, " ").trim(); if (!k || !/[\u0D00-\u0D7F]/.test(k)) return null; return Object.prototype.hasOwnProperty.call(EN, k) ? EN[k] : null; };
  /* About Us: always Malayalam first; small അ/A button switches this section only */
  var AB = { en: false, obs: null };
  function abVal(t, en) {
    var b = t.__zo != null ? t.__zo : (t.__zo = t.nodeValue), k = b.replace(/\s+/g, " ").trim(); if (!k) return b;
    var v = en ? (/[ഀ-ൿ]/.test(k) ? enT(b) : null) : tr(b);
    if (v == null) return b; var m = b.match(/^(\s*)[\s\S]*?(\s*)$/); return m[1] + v + m[2];
  }
  function abWalk(r, en) {
    if (r.nodeType === 3) { var p = r.parentNode; if (p && !SKIP.test(p.nodeName) && !(p.closest && p.closest("[data-noi18n]"))) { var v = abVal(r, en); if (r.nodeValue !== v) r.nodeValue = v; } return; }
    if (r.nodeType !== 1 || SKIP.test(r.nodeName) || r.hasAttribute("data-noi18n")) return;
    for (var c = r.firstChild; c; c = c.nextSibling) abWalk(c, en);
  }
  function abRender(en) {
    var s = document.getElementById("about"); if (!s) return;
    AB.en = !!en; s.classList.toggle("zab-en", AB.en); abWalk(s, AB.en);
    var b = document.getElementById("zabx"); if (b) { b.classList.toggle("en", AB.en); b.setAttribute("aria-checked", AB.en ? "true" : "false"); }
    if (AB.obs) AB.obs.takeRecords();
  }
  function abInit() {
    var s = document.getElementById("about"); if (!s || s.__zab) return; s.__zab = 1;
    var css = document.createElement("style");
    css.textContent = '#about .zabh{display:flex;align-items:center;justify-content:space-between;gap:8px}#about .zabh .tag{margin:0!important}' +
      '#zabx{display:inline-flex;align-items:center;gap:6px;flex:none;padding:5px 7px 5px 9px;border:0;border-radius:10px;background:#e3f2fb;cursor:pointer;font:800 11.5px/1 Inter,sans-serif;color:#0b5d8f;-webkit-tap-highlight-color:transparent}' +
      '#zabx .sw{position:relative;width:32px;height:19px;border-radius:999px;background:#b9dcef;transition:background .2s}#zabx .sw i{position:absolute;top:2px;left:2px;width:15px;height:15px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:left .2s}' +
      '#zabx.en{color:#0b5d8f}#zabx.en .sw{background:#1380b8}#zabx.en .sw i{left:15px}' +
      '#about.zab-en h2.ml{white-space:normal!important}#about.zab-en .q1{display:none!important}';
    document.head.appendChild(css);
    /* follows the app/site language: no separate switch (English app = English About) */
    abRender(lang === "en");
    AB.obs = new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === "characterData") { m.target.__zo = m.target.nodeValue; abWalk(m.target, AB.en); } else m.addedNodes.forEach(function (n) { abWalk(n, AB.en); }); }); AB.obs.takeRecords(); });
    AB.obs.observe(s, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState !== "loading") abInit(); else document.addEventListener("DOMContentLoaded", abInit);

  /* Inner app pages (Students Corner, tools): always Malayalam first; "English" switch in the page header */
  var SECSEL = ".zsc2,.zsc2-sh,.zrv,.zmy,.zmy-sh";
  var SEC = { en: false };
  function secSw(root) {
    root.querySelectorAll(".w2-hd,.hd,.pz-top .tt2").forEach(function (h) {
      if (h.querySelector(".zsecx") || !h.closest(SECSEL)) return;
      var b = document.createElement("button"); b.type = "button"; b.className = "zsecx" + (h.classList.contains("tt2") ? " zrvl" : "") + (SEC.en ? " en" : "") + (h.classList.contains("w2-hd") ? " dk" : "");
      b.setAttribute("data-noi18n", ""); b.setAttribute("role", "switch"); b.setAttribute("aria-checked", SEC.en ? "true" : "false");
      b.innerHTML = '<i>EN</i><i>മ</i>';
      b.onclick = function (e) { e.stopPropagation(); secSet(!SEC.en); try { localStorage.setItem("zestSecEn", SEC.en ? "1" : "0"); } catch (x) {} };
      h.appendChild(b);
    });
  }
  function secPh(r, en) {
    if (!r.querySelectorAll) return;
    r.querySelectorAll("input[placeholder],textarea[placeholder]").forEach(function (e) {
      if (e.__zph == null) e.__zph = e.placeholder;
      var b = e.__zph, v = en ? (/[ഀ-ൿ]/.test(b) ? enT(b) : null) : tr(b);
      e.placeholder = v == null ? b : v;
    });
  }
  function secApply(r) { abWalk(r, SEC.en); secPh(r, SEC.en); if (r.nodeType === 1) secSw(r.matches && r.matches(SECSEL) ? r : (r.closest && r.closest(SECSEL)) || r); }
  function secSet(en) {
    SEC.en = !!en;
    document.querySelectorAll(SECSEL).forEach(function (c) { abWalk(c, SEC.en); secPh(c, SEC.en); });
    document.querySelectorAll(".zsecx").forEach(function (b) { b.classList.toggle("en", SEC.en); b.setAttribute("aria-checked", SEC.en ? "true" : "false"); });
    if (SEC.obs) SEC.obs.takeRecords();
    try { document.dispatchEvent(new Event("zsecchange")); } catch (e) {}
  }
  window.ZestSec = { get: function () { return SEC.en; }, set: secSet };
  function secInit() {
    if (!app || SEC.obs) return;
    var css = document.createElement("style");
    css.textContent = '.zsecx{display:inline-flex;align-items:center;gap:2px;flex:none;margin-left:auto;padding:3px;border:0;border-radius:12px;background:#e3f2fb;cursor:pointer;font:800 11.5px/1 Inter,"Noto Sans Malayalam",sans-serif;color:#0b5d8f;-webkit-tap-highlight-color:transparent}' +
      '.zsecx i{font-style:normal;padding:6px 9px;border-radius:9px;transition:background .2s,color .2s}.zsecx.en i:nth-child(1),.zsecx:not(.en) i:nth-child(2){background:#1380b8;color:#fff;box-shadow:0 1px 4px rgba(19,128,184,.35)}' +
      '.zsecx.dk{position:absolute;left:16px;top:18px;z-index:3;margin:0;box-shadow:0 2px 6px rgba(0,0,0,.12);background:rgba(255,255,255,.25);color:#fff}.zsecx.dk.en i:nth-child(1),.zsecx.dk:not(.en) i:nth-child(2){background:#fff;color:#0b5d8f}';
    document.head.appendChild(css);
    SEC.obs = new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        var t = m.target, el = t.nodeType === 3 ? t.parentNode : t;
        if (!el || !el.closest || !el.closest(SECSEL)) {
          if (m.type === "childList") m.addedNodes.forEach(function (n) { if (n.nodeType === 1 && (n.matches(SECSEL) || n.querySelector(SECSEL))) { (n.matches(SECSEL) ? [n] : n.querySelectorAll(SECSEL)).forEach(secApply); } });
          return;
        }
        if (m.type === "characterData") { t.__zo = t.nodeValue; abWalk(t, SEC.en); }
        else if (m.type === "attributes") { if (/^(INPUT|TEXTAREA)$/.test(t.nodeName)) { t.__zph = null; secPh(t.parentNode || t, SEC.en); } else secApply(t); }
        else m.addedNodes.forEach(function (n) { secApply(n); });
      });
      SEC.obs.takeRecords();
    });
    SEC.obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["placeholder"] });
    document.querySelectorAll(SECSEL).forEach(secApply);
    try { if (localStorage.getItem("zestSecEn") === "1") secSet(true); } catch (e) {}
  }
  if (document.readyState !== "loading") secInit(); else document.addEventListener("DOMContentLoaded", secInit);

  if (lang !== "ml") {
    var enSkip = /^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|svg)$/i, enNot = "#about,.zsc2,.zsc2-sh,.zrv,.zmy,.zmy-sh,[data-noi18n],#zlp,.zlg,.zlb,.zbody,.pbody,.ptext,.ptx";
    var enNode = function (t) { var p = t.parentNode; if (!p || enSkip.test(p.nodeName) || p.closest && p.closest(enNot)) return; var v = enT(t.nodeValue); if (v != null) { var m = t.nodeValue.match(/^(\s*)[\s\S]*?(\s*)$/); t.nodeValue = m[1] + v + m[2]; } };
    var enWalk = function (r) { if (!r) return; if (r.nodeType === 3) return enNode(r); if (r.nodeType !== 1 || enSkip.test(r.nodeName) || r.closest && r.closest(enNot)) return; ["placeholder", "aria-label", "alt", "title"].forEach(function (a) { var v = r.getAttribute && r.getAttribute(a); if (v) { var x = enT(v); if (x != null) r.setAttribute(a, x); } }); var c = r.childNodes; for (var i = 0; i < c.length; i++) enWalk(c[i]); };
    var enStart = function () {
      enWalk(document.body);
      new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === "characterData") enNode(m.target); else m.addedNodes.forEach(enWalk); }); }).observe(document.body, { childList: true, subtree: true, characterData: true });
    };
    if (document.body) enStart(); else document.addEventListener("DOMContentLoaded", enStart);
    return;
  }

  var NOT = "#about,.zsc2,.zsc2-sh,.zrv,.zmy,.zmy-sh,.zbody,.pbody,.ptext,.ptx,.z3k .tx,[data-noi18n]";
  function walk(root) {
    if (!root || root.nodeType !== 1 && root.nodeType !== 3) return;
    if (root.nodeType === 3) return node(root);
    if (SKIP.test(root.nodeName) || root.closest && root.closest(NOT)) return;
    if (root.classList && root.classList.contains("z3l")) { var b = root.closest(".z3c"); if (b && LBL[b.dataset.k] && !root.dataset.ml) { root.dataset.ml = 1; root.innerHTML = LBL[b.dataset.k]; } return; }
    if (root.placeholder) { var p = tr(root.placeholder); if (p) root.placeholder = p; }
    var c = root.childNodes; for (var i = 0; i < c.length; i++) walk(c[i]);
  }
  function node(t) {
    var par = t.parentNode; if (!par || SKIP.test(par.nodeName) || par.closest && par.closest(NOT)) return;
    var v = tr(t.nodeValue); if (v != null) { var m = t.nodeValue.match(/^(\s*)[\s\S]*?(\s*)$/); t.nodeValue = m[1] + v + m[2]; }
  }
  function ph(root) { if (root.querySelectorAll) root.querySelectorAll("input[placeholder],textarea[placeholder]").forEach(function (e) { if (e.closest(NOT)) return; var p = tr(e.placeholder); if (p) e.placeholder = p; }); }
  function run(r) { walk(r); ph(r); }
  function start() {
    document.documentElement.lang = "ml";
    run(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "characterData") node(m.target);
        else m.addedNodes.forEach(function (n) { run(n); });
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
