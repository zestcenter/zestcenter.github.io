/* all forms → one Google Sheet (a tab per form) via Apps Script; nothing is stored in the app */
window.zSheet = window.zSheet || function (form, data) { try { var b = new URLSearchParams(); b.append("form", form); for (var k in data) if (data[k] != null && String(data[k]).trim() !== "") b.append(k, /name|പേര്|house|place|hospital|driver/i.test(k) && !/whats|phone|mob/i.test(k) ? String(data[k]).trim().replace(/(^|[\s.\-])([a-z])/g, function (m, p, f) { return p + f.toUpperCase(); }) : String(data[k]).trim()); var body = b.toString(), tries = 0; (function go() { tries++; fetch("https://script.google.com/macros/s/AKfycbyK73G8Mydnrxb4aGWxf1xRfEPHMXEuzoLbtSnMaquZWvnM7kyw0Eh8vWu1Srzes8pO/exec", { method: "POST", mode: "no-cors", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body }).catch(function () { if (tries >= 5) return; if (navigator.onLine === false) addEventListener("online", function on() { removeEventListener("online", on); go(); }); else setTimeout(go, tries * 4000); }); })(); } catch (e) {} };
window.zEntryMap = { "entry.1632416990": "Name", "entry.1816773413": "House", "entry.678258537": "Age", "entry.2001662289": "Class", "entry.143003087": "WhatsApp", "entry.1402189304": "Club", "entry.402692972": "Comments" };
/* Website: the app is not public yet – install buttons stay, but tapping them only says "coming soon" (the /app/ page itself still works for people given the link) */
(function () {
  var sa = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  if (sa || /^\/app\/?$/.test(location.pathname)) return;
  var PLAY = "https://play.google.com/store/apps/details?id=com.zestforpeace.app";
  var IOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  window.zAppPlay = PLAY;
  window.zAppSoon = function () {
    if (!IOS) { var w = null; try { w = window.open(PLAY, "_blank", "noopener"); } catch (e) {} if (!w) location.href = PLAY; return; }
    var ml = true; try { ml = (localStorage.getItem("zestLang") || "ml") === "ml"; } catch (e) {}
    var o = document.getElementById("zsoon"); if (o) o.remove();
    var sh = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0a70a8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-4px"><path d="M12 3v12M8 7l4-4 4 4M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
    var st = ml
      ? ["<b>Safari</b>-ൽ ഈ പേജ് തുറക്കുക", "താഴെയുള്ള <b>Share</b> ബട്ടൺ " + sh + " ഞെക്കുക", "<b>Add to Home Screen</b> തിരഞ്ഞെടുക്കുക", "<b>Add</b> ഞെക്കുക – ZEST App ഹോം സ്ക്രീനിൽ വരും"]
      : ["Open this page in <b>Safari</b>", "Tap the <b>Share</b> button " + sh + " at the bottom", "Choose <b>Add to Home Screen</b>", "Tap <b>Add</b> – ZEST App appears on your Home Screen"];
    var t = document.createElement("div"); t.id = "zsoon"; t.setAttribute("data-noi18n", "");
    t.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(8,30,44,.55);display:flex;align-items:flex-end;justify-content:center;font-family:Inter,'Noto Sans Malayalam',sans-serif";
    t.innerHTML = '<div style="width:100%;max-width:30rem;background:#fff;border-radius:22px 22px 0 0;padding:20px 20px calc(22px + env(safe-area-inset-bottom,0px));box-shadow:0 -10px 30px rgba(0,0,0,.2)">' +
      '<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px"><img src="/icons/icon-192.png" alt="" style="width:46px;height:46px;border-radius:12px"><div style="flex:1"><div style="font:800 16px/1.3 inherit;color:#0b3d5c">' + (ml ? "iPhone-ൽ ZEST App ചേർക്കാം" : "Add ZEST App on iPhone") + '</div><div style="font:600 12px/1.4 inherit;color:#52636d">' + (ml ? "4 ചെറിയ ഘട്ടങ്ങൾ" : "4 quick steps") + '</div></div></div>' +
      '<ol style="list-style:none;margin:0;padding:0;counter-reset:z">' + st.map(function (x, i) { return '<li style="display:flex;gap:12px;align-items:flex-start;padding:9px 0;border-top:1px solid #e6eef3;font:600 14px/1.5 inherit;color:#14232c"><span style="flex:none;width:26px;height:26px;border-radius:50%;background:#0a70a8;color:#fff;display:grid;place-items:center;font:800 13px inherit">' + (i + 1) + '</span><span>' + x + '</span></li>'; }).join("") + '</ol>' +
      '<button type="button" id="zsoonx" style="margin-top:12px;width:100%;border:0;border-radius:14px;padding:13px;background:#0a70a8;color:#fff;font:800 14px inherit;cursor:pointer">' + (ml ? "മനസ്സിലായി" : "Got it") + '</button></div>';
    document.body.appendChild(t);
    t.addEventListener("click", function (e) { if (e.target === t || e.target.id === "zsoonx") t.remove(); });
  };
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest('a[href="/app/"],a[href$="/app/"],a[href="/app"],#zaBtn,#instgo,.zab a,.zao-i');
    if (!t) return; e.preventDefault(); e.stopImmediatePropagation(); window.zAppSoon();
  }, true);
})();
/* Zest App – sign-up / login gate. Runs only inside the installed app (standalone mode). */
(function () {
  var SB = "https://lauftdyrlnhbimqokgye.supabase.co/rest/v1/rpc/";
  var KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxhdWZ0ZHlybG5oYmltcW9rZ3llIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM5ODQ4MTEsImV4cCI6MjEwOTU2MDgxMX0.ysNN5nbJrBevp6SNiyVMB0RUhsdJrUli0dn5FRKD8qk";
  var GFORM = "https://docs.google.com/forms/d/e/1FAIpQLSce8eDmKZwhRSEmUfslZPudFT6VcYH2KHYF39ttL_CMp0tCqA/formResponse";
  var BG = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
  var CLUBS = ["ZEST LIBRARY CLUB", "ZEST KIDS CLUB", "GOLDEN BOYS CLUB", "GOLDEN GIRLS CLUB", "SENIOR CITIZEN CLUB", "ZEST LADIES CLUB", "ZEST FITNESS CLUB", "IDEAL STUDENTS BATCH", "OTHER"];

  var standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  var forced = /[?&]zestgate=1/.test(location.search);
  /* App not installed (prompt offered) or being installed again → forget old login, so a reinstall asks again */
  function forget() { try { localStorage.removeItem("zestAuth"); } catch (e) {} }
  if (!standalone) { addEventListener("beforeinstallprompt", forget); addEventListener("appinstalled", forget); }
  /* Website (not app): "Get Zest App" banner at the bottom for 10 seconds on first open of each visit */
  if (!standalone && !forced && !/^\/app\/?$/.test(location.pathname)) (function () {
    var dp = null; addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); dp = e; });
    var seen = false; try { seen = sessionStorage.getItem("zestBan") === "1"; sessionStorage.setItem("zestBan", "1"); } catch (e) {}
    if (seen) return;
    function go() {
      var css = ".zab{position:fixed;left:.75rem;right:.75rem;bottom:calc(.75rem + env(safe-area-inset-bottom,0px));z-index:2147483000;max-width:30rem;margin:0 auto;display:flex;align-items:center;gap:.75rem;padding:.7rem .75rem .7rem .7rem;border-radius:1.1rem;background:rgba(255,255,255,.96);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 .8rem 2rem rgba(10,60,120,.28);border:1px solid #d3e7f3;font-family:Inter,'Noto Sans Malayalam',system-ui,sans-serif;transform:translateY(140%);transition:transform .5s cubic-bezier(.2,.9,.2,1);overflow:hidden}" +
        ".zab.on{transform:none}.zab img{width:2.9rem;height:2.9rem;border-radius:.8rem;flex:none}" +
        ".zab .t{flex:1;min-width:0}.zab b{display:block;font-size:.92rem;color:#0b3d5c}.zab span{display:block;font-size:.74rem;line-height:1.35;color:#52636d}" +
        ".zab a{flex:none;padding:.6rem .95rem;border-radius:999px;background:linear-gradient(90deg,#0a70a8,#1380b8);color:#fff;text-decoration:none;font:800 .72rem/1 Inter,sans-serif;letter-spacing:.06em;box-shadow:0 .35rem .9rem rgba(19,128,184,.35)}" +
        ".zab .x{flex:none;width:1.8rem;height:1.8rem;border:0;border-radius:50%;background:#eef6fb;color:#52636d;font:700 1rem/1 Inter,sans-serif;cursor:pointer}" +
        ".zab i{position:absolute;left:0;bottom:0;height:3px;width:100%;background:linear-gradient(90deg,#3fa7d6,#1380b8,#ffc44d);transform-origin:left;animation:zabT 10s linear forwards}" +
        "@keyframes zabT{from{transform:scaleX(1)}to{transform:scaleX(0)}}" +
        ".zab{gap:.6rem;padding:.6rem .6rem .6rem .65rem}.zab img{width:2.4rem;height:2.4rem}.zab b{white-space:nowrap;font-size:.88rem}.zab span{font-size:.62rem;line-height:1.35;font-weight:600;color:#3d5a6c;letter-spacing:.01em}.zab a svg{margin-left:5px;animation:zabAr 1.6s ease-in-out infinite}@keyframes zabAr{0%,100%{transform:translateX(0)}50%{transform:translateX(3px)}}.zab a{display:inline-flex;align-items:center;height:22px;box-sizing:border-box;margin-top:.45rem;padding:0 .75rem;font-size:10px;background:linear-gradient(135deg,#1E90CF,#0B5D8F)}.zab .x{width:1.6rem;height:1.6rem;font-size:.9rem}";
      var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
      var b = document.createElement("div"); b.className = "zab"; b.setAttribute("role", "dialog"); b.setAttribute("aria-label", "Install Zest App");
      b.innerHTML = '<img src="/icons/icon-192.png" alt=""><div class="t"><span data-noi18n>' + ((window.ZestLang && ZestLang.get() === "en") ? "Download the app for more services and convenience" : "കൂടുതൽ സേവനങ്ങൾക്കും സൗകര്യത്തിനും APP DOWNLOAD ചെയ്യാം") + '</span><a href="/app/" data-noi18n>INSTALL ZEST APP<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div><button class="x" type="button" aria-label="Close">×</button><i></i>';
      document.body.appendChild(b);
      var hide = function () { b.classList.remove("on"); setTimeout(function () { b.remove(); }, 600); };
      b.querySelector(".x").addEventListener("click", hide);
      b.querySelector("a").addEventListener("click", function () { hide(); });
      requestAnimationFrame(function () { requestAnimationFrame(function () { b.classList.add("on"); }); });
      setTimeout(hide, 10000);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(go, 1200); }); else setTimeout(go, 1200);
  })();
  if (!standalone && !forced) return;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  
  var VAPID = "BNzyT2ZmUpxcjIi-yGdN2VZ_0uEhxPOFA-N5Cgz3Bh11KaiOUrYCbxgsw0rHi0wSdxudqLF284040ZzyNxDn5QY";
  function b64u(s) { var p = "=".repeat((4 - s.length % 4) % 4), b = atob((s + p).replace(/-/g, "+").replace(/_/g, "/")), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function subscribe() {
    return navigator.serviceWorker.ready.then(function (reg) {
      return reg.pushManager.getSubscription().then(function (s) { return s || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(VAPID) }); });
    }).then(function (sub) {
      var j = sub.toJSON();
      return fetch(SB + "zest_push_subscribe", { method: "POST", headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" }, body: JSON.stringify({ p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth, p_name: get("zestAuth") || "" }) });
    });
  }
  function notif() {
    var IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (!("Notification" in window) || !("serviceWorker" in navigator) || !("PushManager" in window)) {
      /* older iPhones (below iOS 16.4) cannot get notifications: tell them once how to fix it */
      if (IOS && !get("zestIosOld")) setTimeout(function () {
        if (document.getElementById("zgate")) return;
        var ml = (get("zestLang") || "ml") === "ml", tip = document.createElement("div"); tip.className = "zn-box";
        tip.setAttribute("style", "position:fixed;left:.75rem;right:.75rem;bottom:calc(5.6rem + env(safe-area-inset-bottom));z-index:10050;max-width:26rem;margin:0 auto;padding:1rem;border-radius:1.1rem;background:#fff;border:1px solid #d3e7f3;box-shadow:0 .8rem 2rem -.6rem rgba(11,61,92,.35);font:500 .85rem/1.5 Inter,'Noto Sans Malayalam',sans-serif;color:#33434d");
        tip.innerHTML = '<b style="display:block;font-size:.95rem;color:#1c2a32;margin-bottom:.3rem">🔔 ' + (ml ? "നോട്ടിഫിക്കേഷൻ കിട്ടാൻ" : "To get notifications") + '</b>' + (ml ? "ഈ iPhone-ൽ നോട്ടിഫിക്കേഷൻ ലഭിക്കാൻ iOS അപ്ഡേറ്റ് ചെയ്യണം (16.4 അല്ലെങ്കിൽ പുതിയത്): Settings → General → Software Update." : "Update this iPhone to iOS 16.4 or later to get notifications: Settings → General → Software Update.") + '<button type="button" style="display:block;width:100%;margin-top:.7rem;min-height:2.6rem;border:0;border-radius:999px;background:#eef6fb;color:#0b5d8f;font:700 .82rem Inter,sans-serif">OK</button>';
        tip.querySelector("button").onclick = function () { set("zestIosOld", "1"); tip.remove(); };
        document.body.appendChild(tip);
      }, 1500);
      return;
    }
    if (Notification.permission === "granted") {
      set("zestNotifOk", "1");
      /* already subscribed → just refresh it. Not subscribed yet → try at most once a week, because in the
         Play Store app a new subscription can bring up the phone's Allow pop-up again */
      navigator.serviceWorker.ready.then(function (r) { return r.pushManager.getSubscription(); }).then(function (sub) {
        var t = +get("zestSubTry") || 0;
        if (sub || Date.now() - t > 7 * 864e5) { if (!sub) set("zestSubTry", String(Date.now())); subscribe().catch(function () {}); }
      }).catch(function () {});
      return;
    }
    if (get("zestNotifOk")) return; /* already allowed once on this phone: never ask again (the Play Store app can forget the answer) */
    var no = +get("zestNotifNo") || 0, cnt = +get("zestNotifCnt") || 0;
    /* "Not now" or closing the phone's pop-up → ask again only after 7 days, and at most 2 times in all
       (after that, notifications can still be turned on from the Me page) */
    if (Notification.permission === "denied" || cnt >= 2 || (no > 1 && Date.now() - no < 7 * 864e5)) return;
    var later = function () { set("zestNotifNo", String(Date.now())); set("zestNotifCnt", String(cnt + 1)); };
    var css2 = ".zn-box{position:fixed;left:.75rem;right:.75rem;bottom:calc(5.6rem + env(safe-area-inset-bottom));z-index:10050;max-width:26rem;margin:0 auto;display:flex;flex-direction:column;gap:.7rem;padding:1rem;border-radius:1.1rem;background:#fff;border:1px solid #d3e7f3;box-shadow:0 .8rem 2rem rgba(0,30,50,.28);font-family:Inter,'Noto Sans Malayalam',system-ui,sans-serif}" +
      ".zn-top{display:flex;gap:.75rem;align-items:center}.zn-top img{width:2.75rem;height:2.75rem;border-radius:.7rem;border:1px solid #d3e7f3;flex:none}" +
      ".zn-top b{display:block;font-size:.95rem;color:#1c2a32}.zn-top span{display:block;font-size:.8rem;line-height:1.4;color:#52636d}" +
      ".zn-row{display:flex;gap:.5rem}.zn-row button{flex:1;min-height:2.75rem;border:0;border-radius:999px;font:700 .82rem/1 Inter,sans-serif;letter-spacing:.05em;cursor:pointer}" +
      ".zn-on{background:#1380b8;color:#fff}.zn-no{background:#eef6fb;color:#52636d}";
    var st2 = document.createElement("style"); st2.textContent = css2; document.head.appendChild(st2);
    var box = document.createElement("div"); box.className = "zn-box"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Turn on notifications");
    box.innerHTML = '<div class="zn-top"><img src="/icons/icon-192.png" alt=""><div><b>Turn on notifications?</b><span>പുതിയ പരിപാടികൾ, അറിയിപ്പുകൾ, ജോലി ഒഴിവുകൾ – ഉടൻ അറിയാം.</span></div></div>' +
      '<div class="zn-row"><button type="button" class="zn-no">NOT NOW</button><button type="button" class="zn-on">TURN ON</button></div>';
    var show = function () { if (!document.getElementById("zgate")) document.body.appendChild(box); };
    /* if this phone already has a notification subscription, it was allowed before: do not ask */
    setTimeout(function () { navigator.serviceWorker.ready.then(function (r) { return r.pushManager.getSubscription(); }).then(function (sub) { if (sub) { set("zestNotifOk", "1"); return; } show(); }).catch(show); }, 1500);
    box.querySelector(".zn-no").addEventListener("click", function () { later(); box.remove(); });
    box.querySelector(".zn-on").addEventListener("click", function () {
      box.remove();
      Notification.requestPermission().then(function (p) { if (p === "granted") { set("zestNotifOk", "1"); subscribe().catch(function () {}); } else later(); });
    });
  }
  if (get("zestAuth")) { document.documentElement.classList.remove("zg-lock"); if (document.body) notif(); else document.addEventListener("DOMContentLoaded", notif); return; }
  document.documentElement.classList.add("zg-lock");

  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function digits(n) { return String(n || "").replace(/\D/g, ""); }
  function waNum(n) { var d = digits(n); if (d.length === 10) d = "91" + d; if (d.length === 11 && d[0] === "0") d = "91" + d.slice(1); return d; }
  function rpc(fn, body) {
    return fetch(SB + fn, { method: "POST", headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { if (!r.ok) throw new Error("server"); return r.json(); });
  }

  var ML = (get("zestLang") || (get("zestUser") ? "en" : "ml")) === "ml";
  function L(en, ml) { return ML ? ml : en; }
  /* messages are written "മലയാളം (English)" – show only the language the app is in */
  function msg(t) { var m = /^([\s\S]*?)\s*\(([^()]*)\)\s*$/.exec(t); return m ? (ML ? m[1] : m[2]) : t; }
  function fld(ic, label, inner, req, cls) {
    inner = inner.replace(/<(input|textarea)(?![^>]*placeholder)/g, '<$1 placeholder=" "');
    return '<label class="zg-fl' + (cls ? " " + cls : "") + '"><i aria-hidden="true">' + ic + "</i>" + inner + '<span class="zg-lb">' + label + (req ? ' <b class="zg-rq">*</b>' : "") + "</span></label>";
  }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest(".zg-eye"); if (!b) return; var i = b.parentNode.querySelector("input"); i.type = i.type === "password" ? "text" : "password"; b.classList.toggle("on", i.type === "text"); });
  var css = "html.zg-lock body>*:not(#zgate){display:none!important}" +
    ".zg-hp{margin-top:.2rem;font-size:.82rem;color:#0b6aa3}.zg-hl{margin:.2rem 0 .6rem;padding:.7rem;border:1.5px solid #e1ecf4;border-radius:1rem;background:#f4f9fd}.zg-hl[hidden]{display:none}.zg-hl p{margin:0 0 .5rem;font:500 .8rem/1.4 Inter,'Noto Sans Malayalam',sans-serif;color:#4a6577;text-align:center}.zg-hb{display:block;width:100%;margin:.3rem 0;padding:.65rem .8rem;border:1.5px solid #cfe3f0;border-radius:.9rem;background:#fff;color:#0b2a3d;font:700 .86rem/1.3 Inter,'Noto Sans Malayalam',sans-serif;text-align:left;cursor:pointer}.zg-hb:active{background:#e8f4fb}" +
    "#zgate{position:fixed;inset:0;z-index:9999;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;background:#fff;font-family:Inter,'Noto Sans Malayalam',system-ui,sans-serif;color:#0b2a3d;padding:0 1.3rem calc(.4rem + env(safe-area-inset-bottom))}" +
    "#zgate:before{display:none;content:'';position:fixed;left:50%;top:-14rem;width:34rem;height:26rem;margin-left:-17rem;border-radius:50%;background:radial-gradient(ellipse at center,rgba(63,167,214,.26),rgba(63,167,214,.08) 55%,transparent 72%);pointer-events:none;animation:zgF 14s ease-in-out infinite alternate}" +
    "#zgate:after{content:'';position:fixed;right:-9rem;bottom:-9rem;width:20rem;height:20rem;border-radius:50%;background:radial-gradient(circle,rgba(255,196,77,.2),transparent 68%);pointer-events:none}" +
    "@keyframes zgF{from{transform:translateX(-1.5rem)}to{transform:translateX(1.5rem)}}" +
    ".zg-w{position:relative;z-index:1;max-width:26rem;margin:0 auto;display:flex;flex-direction:column;gap:.9rem;min-height:100vh}" +
    ".zg-top{position:relative;flex:1 1 auto;min-height:11rem;margin:0 -1.3rem;padding:calc(2rem + env(safe-area-inset-top)) 1.3rem 4.4rem;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;text-align:center;overflow:hidden;background:radial-gradient(120% 90% at 20% 0%,#3fb0e6 0%,transparent 55%),linear-gradient(160deg,#0f86c3 0%,#0a5a8c 55%,#073a63 100%)}" +
    ".zg-top s{position:absolute;bottom:3rem;border-radius:50%;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.28);animation:zgBb linear infinite;pointer-events:none}" +
    ".zg-top s:nth-of-type(1){left:8%;width:.9rem;height:.9rem;animation-duration:9s}.zg-top s:nth-of-type(2){left:22%;width:.5rem;height:.5rem;animation-duration:7s;animation-delay:-3s}.zg-top s:nth-of-type(3){left:78%;width:1.2rem;height:1.2rem;animation-duration:11s;animation-delay:-5s}.zg-top s:nth-of-type(4){left:90%;width:.6rem;height:.6rem;animation-duration:8s;animation-delay:-2s}.zg-top s:nth-of-type(5){left:62%;width:.45rem;height:.45rem;animation-duration:10s;animation-delay:-7s}.zg-top s:nth-of-type(6){left:38%;width:.7rem;height:.7rem;animation-duration:12s;animation-delay:-4s}" +
    "@keyframes zgBb{from{transform:translateY(0) scale(.7);opacity:0}15%{opacity:1}to{transform:translateY(-16rem) scale(1.2);opacity:0}}" +
    ".zg-wv{position:absolute;left:0;right:0;bottom:-1px;height:3.4rem;overflow:hidden;pointer-events:none}.zg-wv i{position:absolute;left:0;bottom:0;width:200%;height:100%;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 100' preserveAspectRatio='none'%3E%3Cpath fill='%23fff' fill-opacity='.5' d='M0 50C200 0 400 100 600 50S1000 0 1200 50V100H0Z'/%3E%3C/svg%3E\") repeat-x;background-size:50% 100%;animation:zgWv 11s linear infinite}.zg-wv i+i{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 100' preserveAspectRatio='none'%3E%3Cpath fill='%23fff' d='M0 62C150 100 450 20 600 62S1050 100 1200 62V100H0Z'/%3E%3C/svg%3E\");animation-duration:7s;animation-direction:reverse}@keyframes zgWv{to{transform:translateX(-50%)}}" +
    ".zg-mk{--o:8.6rem;position:relative;width:var(--o);height:var(--o);display:grid;place-items:center;margin:.2rem 0;transition:width .6s cubic-bezier(.2,.8,.2,1),height .6s cubic-bezier(.2,.8,.2,1);animation:zgFl 6s ease-in-out infinite}" +
    "#zgate.zg-in .zg-mk{--o:6.6rem}#zgate.zg-s2 .zg-mk{--o:4.8rem}" +
    ".zg-mk:before{content:'';position:absolute;inset:0;background:linear-gradient(145deg,#fff,#e4f3fc);border-radius:58% 42% 55% 45%/48% 56% 44% 52%;box-shadow:0 1.3rem 2.6rem rgba(0,25,60,.38),0 0 0 .55rem rgba(255,255,255,.16),0 0 0 1.1rem rgba(255,255,255,.08);animation:zgMo 8s ease-in-out infinite}" +
    ".zg-mk:after{content:'';position:absolute;inset:-16%;border-radius:50%;border:1.5px dashed rgba(255,255,255,.55);animation:zgSp 22s linear infinite}" +
    ".zg-mk u{position:absolute;inset:-16%;border-radius:50%;animation:zgSp 7s linear infinite;text-decoration:none}.zg-mk u:before{content:'';position:absolute;top:0;left:50%;width:.6rem;height:.6rem;margin:-.3rem 0 0 -.3rem;border-radius:50%;background:#ffc44d;box-shadow:0 0 .9rem 2px #ffc44d}" +
    ".zg-mk img{position:relative;z-index:1;width:74%;height:74%;border-radius:24%}" +
    "@keyframes zgMo{0%,100%{border-radius:58% 42% 55% 45%/48% 56% 44% 52%;transform:rotate(0)}33%{border-radius:44% 56% 42% 58%/56% 44% 58% 42%;transform:rotate(6deg)}66%{border-radius:52% 48% 60% 40%/42% 58% 46% 54%;transform:rotate(-5deg)}}@keyframes zgSp{to{transform:rotate(360deg)}}@keyframes zgFl{50%{transform:translateY(-.5rem)}}@media (prefers-reduced-motion:reduce){.zg-mk,.zg-mk:before,.zg-mk:after,.zg-mk u,.zg-top s,.zg-wv i{animation:none}}" +
    ".zg-h{position:relative;z-index:1;margin:0;color:#fff;text-shadow:0 2px 10px rgba(0,30,60,.35);font:800 .98rem/1.2 Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;display:none}#zgate.zg-in .zg-h{display:block}" +
    ".zg-s{display:none}" +
    ".zg-c{position:relative;width:100%;box-sizing:border-box;flex:none;display:flex;flex-direction:column;animation:zgUp .5s cubic-bezier(.2,.8,.2,1) both}" +
    "@keyframes zgUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.zg-c{animation:none}}" +
    ".zgt-tabs{display:grid;grid-template-columns:1fr 1fr;gap:.3rem;padding:.28rem;margin:.1rem 0 1rem;border-radius:999px;background:#eef5fa}" +
    ".zgt-tab{min-height:2.5rem;border:0;border-radius:999px;background:none;color:#5b707c;font:800 .8rem/1 Inter,'Noto Sans Malayalam',sans-serif;letter-spacing:.05em;cursor:pointer;transition:background .2s,color .2s}" +
    ".zgt-tab[aria-selected=true]{background:#fff;color:#0b5d93;box-shadow:0 .2rem .7rem rgba(11,60,100,.14)}" +
    ".zg-f{display:flex;flex-direction:column;gap:.85rem}.zg-f[hidden]{display:none}" +
    ".zg-prog{display:flex;align-items:center;gap:.8rem;min-height:2.4rem}" +
    ".zg-bk{flex:none;width:2.4rem;height:2.4rem;border:0;border-radius:50%;background:#eef5fa;color:#0b5d93;font-size:1.15rem;font-weight:800;cursor:pointer;display:grid;place-items:center;transition:opacity .2s,transform .2s}.zg-bk[hidden]{display:grid;visibility:hidden}.zg-bk:active{transform:scale(.92)}" +
    ".zg-bar{flex:1;display:flex;gap:.4rem}.zg-bar i{flex:1;height:.3rem;border-radius:9px;background:#e3eef6;position:relative;overflow:hidden}.zg-bar i:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#0b5d93,#3fa7d6);transform:scaleX(0);transform-origin:left;transition:transform .55s cubic-bezier(.2,.8,.2,1)}.zg-bar i.on:after{transform:none}" +
    ".zg-pt{flex:none;font:800 .78rem/1 Inter,sans-serif;letter-spacing:.08em;color:#0b5d93;min-width:2rem;text-align:right}" +
    ".zg-ttl,.zg-sb{display:none}.zg-ttl-x{margin:.5rem 0 0;font:700 25px/1.3 Manjari,Inter,'Noto Sans Malayalam',sans-serif;color:#0b2a3d;letter-spacing:.01em}" +
    ".zg-sb{margin:-.5rem 0 .2rem;font:400 14.5px/1.5 Inter,'Noto Sans Malayalam',sans-serif;color:#6a8190}" +
    ".zg-chips{display:flex;flex-wrap:wrap;gap:.45rem;margin:-.15rem 0 .1rem}.zg-chips:empty{display:none}.zg-chips span{display:inline-flex;align-items:center;gap:.35rem;padding:.4rem .75rem;border-radius:999px;background:#eaf4fb;border:1px solid #d3e7f4;color:#0b4f7c;font:700 .8rem/1 Inter,'Noto Sans Malayalam',sans-serif;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
    ".zg-step{display:none;flex-direction:column;gap:.85rem}.zg-step.on{display:flex;animation:zgIn .42s cubic-bezier(.2,.8,.2,1) both}" +
    "@keyframes zgIn{from{opacity:0;transform:translateX(28px)}to{opacity:1;transform:none}}" +
    ".zg-fl{position:relative;display:block;min-width:0}" +
    ".zg-fl>i{position:absolute;left:1rem;top:50%;transform:translateY(-50%);font-style:normal;font-size:1.1rem;line-height:1;pointer-events:none;z-index:1}.zg-fl.ta>i{top:1.6rem;transform:none}" +
    ".zg-f input,.zg-f select,.zg-f textarea{display:block;width:100%;box-sizing:border-box;min-height:3.75rem;padding:1.5rem 1rem .45rem 2.9rem;border:1.5px solid #e1ecf4;border-radius:1.15rem;background:#f4f9fd;color:#0b2a3d;font:600 1rem/1.3 Inter,'Noto Sans Malayalam',sans-serif;transition:border-color .18s,box-shadow .18s,background .18s;-webkit-appearance:none;appearance:none}" +
    ".zg-f textarea{min-height:6rem;padding-top:1.75rem;resize:none}" +
    ".zg-f select{padding-right:2.6rem;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231380b8' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\");background-repeat:no-repeat;background-position:right .85rem center;background-size:1.1rem}" +
    ".zg-f input:focus,.zg-f select:focus,.zg-f textarea:focus{outline:none;border-color:#1380b8;background:#fff;box-shadow:0 0 0 .28rem rgba(19,128,184,.14)}" +
    ".zg-lb{position:absolute;left:2.9rem;top:50%;transform:translateY(-50%);max-width:calc(100% - 4.2rem);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:.95rem;font-weight:500;color:#7d93a0;pointer-events:none;transition:top .18s,font-size .18s,color .18s,transform .18s}" +
    ".zg-fl.ta .zg-lb{top:1.25rem;transform:none}" +
    ".zg-fl input:focus~.zg-lb,.zg-fl input:not(:placeholder-shown)~.zg-lb,.zg-fl textarea:focus~.zg-lb,.zg-fl textarea:not(:placeholder-shown)~.zg-lb,.zg-fl.sel .zg-lb{top:.55rem;transform:none;font-size:.66rem;font-weight:800;letter-spacing:.04em;color:#1380b8}" +
    ".zg-rq{color:#e0352b;font-weight:800}" +
    ".zg-fl.bad input,.zg-fl.bad select{border-color:#e0352b;background:#fff6f4;animation:zgSh .35s}.zg-fl.bad .zg-lb{color:#e0352b!important}@keyframes zgSh{25%{transform:translateX(-5px)}60%{transform:translateX(5px)}}" +
    ".zg-r2{display:grid;grid-template-columns:1fr 1fr;gap:.7rem}" +
    ".zg-f input[type=password]{padding-right:3rem}.zg-eye{position:absolute;right:.4rem;top:50%;transform:translateY(-50%);width:2.4rem;height:2.4rem;border:0;border-radius:.8rem;background:none;font-size:1.05rem;cursor:pointer;opacity:.7;z-index:2}.zg-eye.on{opacity:1;background:#e4f1f9}" +
    ".zg-wel{display:flex;flex-direction:column;gap:.7rem;text-align:center}.zg-wel[hidden]{display:none}" +
    ".zg-wt{margin:0;font:700 28px/1.3 Manjari,Inter,'Noto Sans Malayalam',sans-serif;color:#0b2a3d;letter-spacing:.01em;animation:zgIn .7s .15s cubic-bezier(.2,.8,.2,1) both}" +
    ".zg-ws{margin:0;font:400 14.5px/1.5 Inter,'Noto Sans Malayalam',sans-serif;color:#6a8190;animation:zgIn .7s .3s cubic-bezier(.2,.8,.2,1) both}" +
    ".zg-wel .zg-nav{animation:zgIn .7s .45s cubic-bezier(.2,.8,.2,1) both}" +
    ".zg-step.on .zg-fl,.zg-step.on .zg-r2,.zg-step.on .zg-chips span{animation:zgFd .55s cubic-bezier(.2,.8,.2,1) both}.zg-step.on>:nth-child(2){animation-delay:.07s}.zg-step.on>:nth-child(3){animation-delay:.14s}.zg-step.on>:nth-child(4){animation-delay:.21s}.zg-step.on>:nth-child(5){animation-delay:.28s}" +
    "@keyframes zgFd{from{opacity:0;transform:translateY(14px) scale(.98)}to{opacity:1;transform:none}}" +
    ".zg-fl:focus-within>i{animation:zgBn .45s}@keyframes zgBn{40%{transform:translateY(-50%) scale(1.35) rotate(-8deg)}}.zg-fl.ta:focus-within>i{animation:none}" +
    ".zg-fl:focus-within{transform:translateY(-1px)}.zg-fl{transition:transform .18s}" +
    ".zg-nav{position:sticky;bottom:0;z-index:3;margin:.3rem -1.3rem 0;padding:1.2rem 1.3rem calc(.8rem + env(safe-area-inset-bottom));background:linear-gradient(to bottom,rgba(255,255,255,0),#fff 38%)}" +
    ".zg-b{position:relative;overflow:hidden;min-height:3.6rem;border:0;border-radius:999px;background:linear-gradient(135deg,#0a4a78,#1380b8 70%,#2aa0d8);color:#fff;font:800 .95rem/1 Inter,'Noto Sans Malayalam',sans-serif;letter-spacing:.08em;cursor:pointer;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:.6rem;width:100%;box-shadow:0 .8rem 1.5rem rgba(11,93,147,.34);transition:transform .12s}" +
    ".zg-b:after{content:'';position:absolute;top:0;bottom:0;width:36%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.4),transparent);transform:skewX(-18deg);animation:zgSh2 3.8s ease-in-out infinite}@keyframes zgSh2{0%,55%{left:-60%}100%{left:130%}}@media (prefers-reduced-motion:reduce){.zg-b:after{animation:none}}" +
    ".zg-b.zg-wa{background:#25D366;color:#073b1d;box-shadow:none}.zg-b:active{transform:scale(.98)}.zg-b[disabled]{opacity:.6}" +
    "#zgNx:after,#zgLogB:after,#zgGs:after{content:'\\2192';position:static;width:auto;background:none;transform:none;animation:none;font-size:1.2rem;letter-spacing:0;left:auto}" +
    ".zg-e{margin:0;padding:.65rem .85rem;border-radius:.9rem;background:#fff1ec;border:1px solid #f4c9b6;color:#8a3a10;font-size:.85rem;font-weight:600;line-height:1.45}.zg-e[hidden]{display:none}" +
    ".zg-n{margin:0;font-size:14.5px;line-height:1.55;color:#6a8190}.zg-c2{margin:-.2rem 0 .6rem}" +
    ".zg-cr[hidden]{display:none}" +
    ".zg-cr{display:flex;flex-direction:column;gap:.55rem;padding:.95rem 1rem;border-radius:1.1rem;background:#eef6fb;border:1px dashed #b9d8ea}" +
    ".zg-cr div{display:flex;justify-content:space-between;gap:.75rem;font-size:.9rem}.zg-cr span{color:#52636d}.zg-cr b{color:#0b3d5c;word-break:break-word;text-align:right}" +
    ".zg-l{display:block;width:100%;min-height:2.75rem;border:0;background:none;color:#0b6aa3;font:700 .88rem/1.3 Inter,'Noto Sans Malayalam',sans-serif;text-align:center;text-decoration:none;cursor:pointer;padding:.4rem}" +
    ".zg-ok{margin:.4rem 0 0;font:700 25px/1.3 Manjari,Inter,'Noto Sans Malayalam',sans-serif;color:#0b2a3d;letter-spacing:.01em}" +
    ".zg-intro{display:flex;flex-direction:column;gap:.2rem;margin:.4rem 0 .3rem}.zg-intro b{font:700 25px/1.3 Manjari,Inter,'Noto Sans Malayalam',sans-serif;color:#0b2a3d;letter-spacing:.01em}.zg-intro span{font:400 14.5px/1.5 Inter,'Noto Sans Malayalam',sans-serif;color:#6a8190}" +
    ".zg-badge{align-self:flex-start;padding:.28rem .75rem;border-radius:999px;background:#fff4d6;color:#8a5a00;font:800 .68rem/1.2 Inter,sans-serif;letter-spacing:.1em;margin:.6rem 0 .2rem}" +
    ".zg-chk{width:4.4rem;height:4.4rem;margin:.6rem 0 .3rem;border-radius:50%;background:linear-gradient(135deg,#1f9d60,#2bb673);color:#fff;display:grid;place-items:center;font-size:2.2rem;font-weight:800;box-shadow:0 .8rem 1.4rem rgba(31,157,96,.34);animation:zgPop .55s cubic-bezier(.2,1.4,.4,1) both}@keyframes zgPop{from{transform:scale(.4);opacity:0}to{transform:none;opacity:1}}";

  css += "#zgate{background:#fff}" +
    "#zgate:after{display:none}" +
    ".zg-w{gap:.85rem}" +
    ".zg-top{display:flex;flex-direction:column;align-items:center;justify-content:center;flex:1 1 auto;min-height:15rem;margin:0 -1.3rem;padding:calc(1.4rem + env(safe-area-inset-top)) 0 0;background:linear-gradient(180deg,#f2f8fd,#fff);overflow:hidden;gap:0;text-align:left}" +
    ".zg-top:before,.zg-top:after{display:none}" +
    "#zgate.zg-in .zg-top{display:none}" +
    ".zg-map{position:relative;height:100%;max-height:27rem;min-height:15rem;aspect-ratio:316/564;margin:0 auto}.zg-map svg{width:100%;height:100%;display:block;overflow:visible}" +
    ".zg-r1{transform-origin:center;transform-box:fill-box;animation:zgPl 2.6s ease-out infinite}@keyframes zgPl{0%{transform:scale(.6);opacity:.9}100%{transform:scale(1.5);opacity:0}}" +
    ".zg-tag{position:absolute;transform:translate(-64%,2.1rem);padding:.55rem .85rem;border-radius:.9rem;background:#0b2a3d;color:#fff;font:700 .78rem/1.3 Inter,'Noto Sans Malayalam',sans-serif;white-space:nowrap;box-shadow:0 .6rem 1.4rem rgba(11,42,61,.3)}.zg-tag b{display:block;font:800 .6rem/1.3 Inter,sans-serif;letter-spacing:.2em;color:#ffb320}" +
    ".zg-wel{text-align:left;align-items:stretch;gap:.5rem}" +
    ".zg-wlg{width:4rem;height:4rem;border-radius:1.25rem;background:#fff;display:grid;place-items:center;box-shadow:0 .6rem 1.5rem rgba(11,60,100,.2);animation:zgIn .6s cubic-bezier(.2,.8,.2,1) both}.zg-wlg img{width:3rem;height:3rem;border-radius:.9rem}" +
    ".zg-za{margin-top:.35rem;font:800 .72rem/1 Inter,sans-serif;letter-spacing:.22em;color:#6a8190}" +
    ".zg-wt{font:800 34px/1.25 Manjari,Inter,'Noto Sans Malayalam',sans-serif;color:#0b2a3d;margin:0}.zg-wt span{color:#1380b8}" +
    ".zg-ws{color:#6a8190}" +
    ".zg-wlg,.zg-za{position:relative;top:-1.1rem}" +
    ".zg-lh .zg-lsw{padding:.12rem}.zg-lh .zg-lsw button{padding:.2rem .6rem;font-size:.66rem}.zg-lp .zg-intro{margin-top:1.1rem}#zgFg{margin-top:-.55rem}" +
    ".zg-lp{padding-top:0}.zg-lh{position:relative;height:40vh;min-height:15rem;max-height:20rem;margin:0 -1.3rem .2rem;padding-top:env(safe-area-inset-top);background:linear-gradient(180deg,#f2f8fd,#fff);overflow:hidden}.zg-lh .zg-map{height:100%;min-height:0;max-height:none;width:auto}" +
    ".zg-lh .zg-lsw{position:absolute;right:1.3rem;top:calc(.9rem + env(safe-area-inset-top));margin:0;z-index:2}.zg-lhb{position:absolute;left:1.3rem;bottom:.7rem;display:flex;flex-direction:column;gap:.3rem;z-index:2}.zg-lhb .zg-wlg{width:3.4rem;height:3.4rem;border-radius:1.1rem;top:0;animation:none}.zg-lhb .zg-wlg img{width:2.5rem;height:2.5rem}.zg-lhb .zg-za{top:0;margin:0}" +
    ".zg-sw{display:flex;align-items:center;justify-content:center;gap:.3rem;font:500 .85rem/1.3 Inter,'Noto Sans Malayalam',sans-serif;color:#6a8190}.zg-sw[hidden]{display:none}.zg-sw .zg-l{display:inline;width:auto;min-height:0;padding:.3rem .2rem;font-weight:800}" +
    ".zg-za{top:-1.25rem;margin-top:0}.zg-wt{line-height:1.08;padding-top:.2rem}" +
    "#zgGs{background:#0b2a3d;box-shadow:0 .9rem 1.8rem rgba(11,42,61,.3)}" +
    ".zg-mc{position:relative;flex:none;height:7rem;border-radius:1.5rem;overflow:hidden;background:linear-gradient(135deg,#e8f3fb,#d4e9f8);border:1px solid #bcd9ec;box-shadow:0 .6rem 1.6rem rgba(11,60,100,.12)}.zg-mc svg{position:absolute;inset:0;width:100%;height:100%}" +
    ".zg-mt{position:absolute;left:1.1rem;bottom:.9rem;font:800 .8rem/1.3 Inter,'Noto Sans Malayalam',sans-serif;color:#0b4f7c}.zg-mt b{display:block;font:800 .62rem/1.3 Inter,sans-serif;letter-spacing:.2em;color:#d98e00}" +
    ".zg-lsw{align-self:center;display:inline-flex;padding:.2rem;border-radius:999px;background:#fff;border:1.5px solid #bcd9ec;box-shadow:0 .25rem .8rem rgba(11,60,100,.12);margin:.1rem 0 .35rem}.zg-lsw button{border:0;background:none;padding:.32rem .85rem;border-radius:999px;color:#0b5d93;font:800 .78rem/1.2 Inter,'Noto Sans Malayalam',sans-serif;cursor:pointer}.zg-lsw button.on{background:linear-gradient(135deg,#0a4a78,#1380b8);color:#fff}" +
    ".zg-f input,.zg-f select,.zg-f textarea{background:#fff;border-color:#bcd9ec}" +
    ".zg-lb small{margin-left:.35rem;font-size:.62rem;font-weight:500;color:#9ab0bd}" +
    ".zg-fl.two .zg-lb{white-space:normal;line-height:1.1;font-size:.86rem}.zg-fl.two .zg-lb small{display:block;margin:0}" +
    ".zg-fl.two input:focus~.zg-lb small,.zg-fl.two input:not(:placeholder-shown)~.zg-lb small{display:none}" +
    ".zg-nt{display:flex;gap:.85rem;align-items:center;padding:.95rem 1.1rem;border-radius:1.25rem;background:linear-gradient(135deg,#eaf4fb,#f6fbff);border:1px solid #cfe3f1;color:#0b4f7c;font:600 .82rem/1.55 Inter,'Noto Sans Malayalam',sans-serif}.zg-nt em{flex:none;width:2.7rem;height:2.7rem;border-radius:.9rem;background:#0b2a3d;display:grid;place-items:center;font-style:normal;font-size:1.2rem}.zg-nt b{display:block;font:800 .62rem/1.3 Inter,sans-serif;letter-spacing:.2em;color:#d98e00;margin-bottom:.1rem}" +
    "#zgate .zc-box .zc-l{background:none;border:0;padding:0}#zgate .zc-box.on .zc-l,#zgate .zc-box.bad .zc-l{background:none}#zgate .zc-box{margin:.2rem 0 0}" +
    ".zg-rd{align-self:flex-start;margin:-.4rem 0 0 2.15rem;padding:.4rem .85rem;border-radius:999px;border:1px solid #bcdcee;background:#eaf5fc;color:#0b6aa3;font:700 .72rem/1.2 Inter,'Noto Sans Malayalam',sans-serif;cursor:pointer}" +
    ".zg-tc{gap:.9rem;padding-top:calc(2rem + env(safe-area-inset-top))}.zg-lgrow{display:flex;align-items:center;gap:.7rem}.zg-lgrow img{width:2.6rem;height:2.6rem;border-radius:.8rem;box-shadow:0 .3rem .9rem rgba(11,60,100,.2)}.zg-lgrow b{font:800 .8rem/1 Inter,sans-serif;letter-spacing:.22em;color:#0b2a3d}";

  css += ".zg-lh{height:calc(3.4rem + 41vw);max-height:calc(3.4rem + 11rem);margin:0 -1.3rem 0;padding:0;overflow:hidden;background:#e9f4fb}" +
    ".zg-lh:before{content:'';position:absolute;left:0;right:0;top:6.3rem;bottom:0;background:url(/img/hero/zest.svg) center top/100% auto no-repeat}" +
    ".zg-lh:after{content:'';position:absolute;left:0;right:0;bottom:-1px;height:1.2rem;background:#fff;border-radius:1.4rem 1.4rem 0 0}" +
    ".zg-lh .zg-lsw{padding:.12rem}.zg-lh .zg-lsw button{padding:.2rem .6rem;font-size:.66rem}.zg-lp .zg-intro{margin-top:1.1rem}#zgFg{margin-top:-.55rem}" +
    ".zg-lp{padding-top:0}.zg-lh{position:relative;height:40vh;min-height:15rem;max-height:20rem;margin:0 -1.3rem .2rem;padding-top:env(safe-area-inset-top);background:linear-gradient(180deg,#f2f8fd,#fff);overflow:hidden}.zg-lh .zg-map{height:100%;min-height:0;max-height:none;width:auto}" +
    ".zg-lh .zg-lsw{position:absolute;right:1.3rem;top:calc(.9rem + env(safe-area-inset-top));margin:0;z-index:2}.zg-lhb{position:absolute;left:1.3rem;bottom:.7rem;display:flex;flex-direction:column;gap:.3rem;z-index:2}.zg-lhb .zg-wlg{width:3.4rem;height:3.4rem;border-radius:1.1rem;top:0;animation:none}.zg-lhb .zg-wlg img{width:2.5rem;height:2.5rem}.zg-lhb .zg-za{top:0;margin:0}" +
    ".zg-sw{display:flex;align-items:center;justify-content:center;gap:.3rem;font:500 .85rem/1.3 Inter,'Noto Sans Malayalam',sans-serif;color:#6a8190}.zg-sw[hidden]{display:none}.zg-sw .zg-l{display:inline;width:auto;min-height:0;padding:.3rem .2rem;font-weight:800}" +
    ".zg-za{top:-1.25rem;margin-top:0}.zg-wt{line-height:1.08;padding-top:.2rem}" +
    "#zgGs{background:#0b2a3d;box-shadow:0 .9rem 1.8rem rgba(11,42,61,.3)}" +
    ".zg-mc{position:relative;flex:none;height:7rem;border-radius:1.5rem;overflow:hidden;background:linear-gradient(135deg,#e8f3fb,#d4e9f8);border:1px solid #bcd9ec;box-shadow:0 .6rem 1.6rem rgba(11,60,100,.12)}.zg-mc svg{position:absolute;inset:0;width:100%;height:100%}" +
    ".zg-mt{position:absolute;left:1.1rem;bottom:.9rem;font:800 .8rem/1.3 Inter,'Noto Sans Malayalam',sans-serif;color:#0b4f7c}.zg-mt b{display:block;font:800 .62rem/1.3 Inter,sans-serif;letter-spacing:.2em;color:#d98e00}" +
    ".zg-lsw{align-self:center;display:inline-flex;padding:.2rem;border-radius:999px;background:#fff;border:1.5px solid #bcd9ec;box-shadow:0 .25rem .8rem rgba(11,60,100,.12);margin:.1rem 0 .35rem}.zg-lsw button{border:0;background:none;padding:.32rem .85rem;border-radius:999px;color:#0b5d93;font:800 .78rem/1.2 Inter,'Noto Sans Malayalam',sans-serif;cursor:pointer}.zg-lsw button.on{background:linear-gradient(135deg,#0a4a78,#1380b8);color:#fff}" +
    ".zg-f input,.zg-f select,.zg-f textarea{background:#fff;border-color:#bcd9ec}" +
    ".zg-lb small{margin-left:.35rem;font-size:.62rem;font-weight:500;color:#9ab0bd}" +
    ".zg-fl.two .zg-lb{white-space:normal;line-height:1.1;font-size:.86rem}.zg-fl.two .zg-lb small{display:block;margin:0}" +
    ".zg-fl.two input:focus~.zg-lb small,.zg-fl.two input:not(:placeholder-shown)~.zg-lb small{display:none}" +
    ".zg-nt{display:flex;gap:.85rem;align-items:center;padding:.95rem 1.1rem;border-radius:1.25rem;background:linear-gradient(135deg,#eaf4fb,#f6fbff);border:1px solid #cfe3f1;color:#0b4f7c;font:600 .82rem/1.55 Inter,'Noto Sans Malayalam',sans-serif}.zg-nt em{flex:none;width:2.7rem;height:2.7rem;border-radius:.9rem;background:#0b2a3d;display:grid;place-items:center;font-style:normal;font-size:1.2rem}.zg-nt b{display:block;font:800 .62rem/1.3 Inter,sans-serif;letter-spacing:.2em;color:#d98e00;margin-bottom:.1rem}" +
    "#zgate .zc-box .zc-l{background:none;border:0;padding:0}#zgate .zc-box.on .zc-l,#zgate .zc-box.bad .zc-l{background:none}#zgate .zc-box{margin:.2rem 0 0}" +
    ".zg-rd{align-self:flex-start;margin:-.4rem 0 0 2.15rem;padding:.4rem .85rem;border-radius:999px;border:1px solid #bcdcee;background:#eaf5fc;color:#0b6aa3;font:700 .72rem/1.2 Inter,'Noto Sans Malayalam',sans-serif;cursor:pointer}" +
    ".zg-tc{gap:.9rem;padding-top:calc(2rem + env(safe-area-inset-top))}.zg-lgrow{display:flex;align-items:center;gap:.7rem}.zg-lgrow img{width:2.6rem;height:2.6rem;border-radius:.8rem;box-shadow:0 .3rem .9rem rgba(11,60,100,.2)}.zg-lgrow b{font:800 .8rem/1 Inter,sans-serif;letter-spacing:.22em;color:#0b2a3d}";

    css += "@font-face{font-family:ZGAnek;src:url(/fonts/anek-ml.woff2) format('woff2');font-weight:100 800;font-display:swap;unicode-range:U+0D00-0D7F,U+200C-200D,U+25CC}.zg-tc.zg-tc.zg-lp{padding-top:0}.zg-tc .zg-badge{align-self:flex-start;margin:.2rem 0 -.4rem}@keyframes zgRg{0%{box-shadow:0 0 0 0 rgba(19,128,184,.5)}70%{box-shadow:0 0 0 7px rgba(19,128,184,0)}100%{box-shadow:0 0 0 0 rgba(19,128,184,0)}}@keyframes zgDt{0%,100%{background-size:100% 100%}50%{background-size:135% 135%}}.zg-intro b{display:flex;align-items:center;gap:.6rem}.zg-intro b:before{content:'';flex:none;width:14px;height:14px;box-sizing:border-box;border:1.4px solid #1380b8;border-radius:50%;background:radial-gradient(circle,#1380b8 0 2.6px,transparent 3.1px) center/100% 100% no-repeat;animation:zgRg 2.4s ease-out infinite,zgDt 2.4s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.zg-intro b:before{animation:none}}#zgate:has(.zg-lp){background:linear-gradient(180deg,#e9f4fb 0,#fff 34%,#f1f8fd 72%,#dcedf9 100%)!important}.zg-lp .zg-fl input{border:1.5px solid #cfe3f1!important;background:#fff;box-shadow:0 6px 16px -9px rgba(19,128,184,.45)}.zg-lp .zg-fl input:focus{border-color:#1380b8!important;box-shadow:0 0 0 4px rgba(19,128,184,.14),0 6px 16px -9px rgba(19,128,184,.45)}.zg-lp .zg-fl>i{left:.65rem;width:2.15rem;height:2.15rem;border-radius:.7rem;background:#e3f1fb;display:flex;align-items:center;justify-content:center;font-size:1rem}.zg-zl:after{content:'';flex:1;height:1px;margin-left:.3rem;background:linear-gradient(90deg,#bcd9ea,rgba(188,217,234,0))}.zg-lp .zg-sw{border-top:1px solid #cfe3f1;padding-top:1rem;margin-top:.2rem}.zg-lp .zg-intro span{color:#5d7a8c}.zg-lp .zg-b{box-shadow:0 .9rem 1.8rem -.7rem rgba(11,93,143,.6),inset 0 1px 0 rgba(255,255,255,.25)}.zg-lh.zg-lh{background:linear-gradient(180deg,#d4eafa 0,#e9f4fb 6.3rem)!important}.zg-lp .zg-fl input{padding-left:3.6rem!important}.zg-lp .zg-fl .zg-lb{left:3.6rem!important}#zgate{background:linear-gradient(180deg,#e9f4fb 0,#fff 34%,#f1f8fd 72%,#dcedf9 100%) fixed!important}.zg-top,.zg-w,.zg-wel,.zg-c,.zg-nav{background:transparent!important}.zg-lh.zg-lh{height:calc(6.9rem + 41vw);min-height:0;max-height:calc(6.9rem + 11rem);margin:0 -1.3rem .6rem;background:#e9f4fb}.zg-lh .zg-lsw{background:#fff}" +
    ".zg-lhb{left:1.3rem;right:5.5rem;top:1.9rem;bottom:auto;flex-direction:column;align-items:flex-start;text-align:left}" +
    ".zg-lhb .zg-wlg{width:3.8rem;height:3.8rem;border-radius:1.2rem;box-shadow:0 .5rem 1.2rem rgba(11,93,143,.25)}.zg-lhb .zg-wlg img{width:2.9rem;height:2.9rem}" +
    ".zg-lt{display:flex;flex-direction:column;align-items:flex-start;color:#0b3d5c}.zg-lt:before{content:'';display:block;width:2.6rem;height:.28rem;border-radius:.2rem;background:linear-gradient(90deg,#0b5d8f,#27a0dc 70%,#ffb320);margin:0 0 .5rem}.zg-lt em{font-style:normal;background:linear-gradient(90deg,#0b5d8f,#27a0dc);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}.zg-lt b{font:800 .86rem/1.2 Inter,sans-serif;letter-spacing:.22em}.zg-lt span{font:800 1.5rem/1.2 ZGAnek,Manjari,'Noto Sans Malayalam',sans-serif;letter-spacing:-.01em}" +
    ".zg-lp .zg-intro{margin-top:.2rem}.zg-zl{display:flex;align-items:center;gap:.6rem;margin:.1rem 0 -.3rem;font:800 .82rem/1 Inter,sans-serif;letter-spacing:.3em;color:#1380b8}.zg-zl i{width:2.3rem;height:2.3rem;border-radius:.75rem;background:#fff;box-shadow:0 .25rem .8rem rgba(11,93,143,.25);display:flex;align-items:center;justify-content:center}.zg-zl img{width:1.75rem;height:1.75rem}";

  var MAPD = "M7.1 15.3 C5.1 23.2 16.9 43.9 23.6 59.0 C30.3 74.1 39.3 93.4 47.2 106.2 C55.1 119.0 62.9 124.9 70.8 135.7 C78.7 146.5 86.5 159.3 94.4 171.1 C102.3 182.9 110.1 194.7 118.0 206.5 C125.9 218.3 134.7 229.1 141.6 241.9 C148.5 254.7 154.4 270.4 159.3 283.2 C164.2 296.0 168.2 306.8 171.1 318.6 C174.1 330.4 175.0 342.2 177.0 354.0 C179.0 365.8 179.9 376.6 182.9 389.4 C185.8 402.2 189.8 417.9 194.7 430.7 C199.6 443.5 206.5 454.3 212.4 466.1 C218.3 477.9 222.2 489.7 230.1 501.5 C238.0 513.3 252.3 530.0 259.6 536.9 C266.9 543.8 268.8 546.7 273.8 542.8 C278.7 538.9 288.5 525.1 289.1 513.3 C289.7 501.5 281.2 485.8 277.3 472.0 C273.4 458.2 264.5 444.5 265.5 430.7 C266.5 416.9 279.3 403.2 283.2 389.4 C287.1 375.6 292.1 359.9 289.1 348.1 C286.2 336.3 273.4 331.4 265.5 318.6 C257.6 305.8 250.7 283.2 241.9 271.4 C233.0 259.6 221.2 255.7 212.4 247.8 C203.5 239.9 192.7 235.0 188.8 224.2 C184.9 213.4 187.8 195.7 188.8 182.9 C189.8 170.1 200.6 157.3 194.7 147.5 C188.8 137.7 165.2 131.8 153.4 123.9 C141.6 116.0 133.7 111.1 123.9 100.3 C114.1 89.5 104.2 68.8 94.4 59.0 C84.6 49.2 74.7 49.2 64.9 41.3 C55.1 33.4 45.0 16.1 35.4 11.8 C25.8 7.5 9.0 7.5 7.1 15.3Z", MPX = 141.6, MPY = 174.6, MW = 316, MH = 564, MID = 0;
  function mapSvg(zoom, col, op) {
    var n = ++MID, vb = zoom ? (MPX - 130) + " " + (MPY - 52) + " 260 104" : "0 0 " + MW + " " + MH, sp = zoom ? 6 : 7;
    return '<svg viewBox="' + vb + '" preserveAspectRatio="' + (zoom ? "xMidYMid slice" : "xMidYMid meet") + '" aria-hidden="true"><defs><clipPath id="zk' + n + '"><path d="' + MAPD + '"/></clipPath><pattern id="zp' + n + '" width="' + sp + '" height="' + sp + '" patternUnits="userSpaceOnUse"><circle cx="' + sp / 2 + '" cy="' + sp / 2 + '" r="' + (zoom ? 1.6 : 1.7) + '" fill="' + col + '"/></pattern><radialGradient id="zg' + n + '"><stop offset="0" stop-color="#ffb320" stop-opacity=".6"/><stop offset="1" stop-color="#ffb320" stop-opacity="0"/></radialGradient></defs>' +
      '<rect x="-50" y="-50" width="' + (MW + 100) + '" height="' + (MH + 100) + '" fill="url(#zp' + n + ')" clip-path="url(#zk' + n + ')" opacity="' + op + '"/><circle cx="' + MPX + '" cy="' + MPY + '" r="80" fill="url(#zg' + n + ')" clip-path="url(#zk' + n + ')"/>' +
      '<circle class="zg-r1" cx="' + MPX + '" cy="' + MPY + '" r="' + (zoom ? 36 : 40) + '" fill="none" stroke="#ffb320" stroke-width="1.4" opacity=".6"/><circle cx="' + MPX + '" cy="' + MPY + '" r="' + (zoom ? 22 : 24) + '" fill="none" stroke="#ffb320" stroke-width="1.6" opacity=".9"/><circle cx="' + MPX + '" cy="' + MPY + '" r="10" fill="#ffb320"/><circle cx="' + MPX + '" cy="' + MPY + '" r="4" fill="#fff"/></svg>';
  }
  function LSW() { return '<div class="zg-lsw" role="group" aria-label="Language"><button type="button" data-l="en" class="' + (ML ? "" : "on") + '">EN</button><button type="button" data-l="ml" class="' + (ML ? "on" : "") + '">അ</button></div>'; }
  function HEROF() { return '<div class="zg-top"><div class="zg-map">' + mapSvg(0, "#1380b8", ".55") + '<div class="zg-tag" style="left:' + (MPX / MW * 100).toFixed(1) + '%;top:' + (MPY / MH * 100).toFixed(1) + '%"><b>ZEST CENTRE</b>' + (ML ? "കോടഞ്ചേരി, കോഴിക്കോട്" : "Kodencheri, Kozhikode") + "</div></div></div>"; }
  function LHERO(nosw) { return '<div class="zg-lh"><div class="zg-lhb"><div class="zg-lt"><span>നാട് വളരാൻ<br><em>നാടിനൊപ്പം</em></span></div></div>' + (nosw ? '' : LSW()) + '</div><div class="zg-zl"><i><img src="/icons/icon-192.png" alt=""></i>ZEST APP</div>'; }
  function MC() { return '<div class="zg-mc">' + mapSvg(1, "#1380b8", ".7") + '<div class="zg-mt"><b>ZEST APP</b>' + "നാട് വളരാൻ നാടിനൊപ്പം" + "</div></div>"; }
  function build() {
    if (document.getElementById("zgate")) return;
    var st = document.createElement("style"); st.id = "zgcss"; st.textContent = css; document.head.appendChild(st);
    var g = document.createElement("div"); g.id = "zgate"; g.setAttribute("role", "dialog"); g.setAttribute("aria-label", "Zest App sign in"); g.setAttribute("data-noi18n", "");
    var opts = CLUBS.map(function (c) { return '<option value="' + c + '">' + c + "</option>"; }).join("");
    var club = '<select name="club"><option value="" selected>' + L("Select", "തിരഞ്ഞെടുക്കുക") + "</option>" + opts + "</select>";
    var hero = HEROF();
    g.innerHTML =
      '<div class="zg-w">' + hero +
      '<div class="zg-c" id="zgCard">' +
      '<div class="zg-wel" id="zgWel"><div class="zg-wlg"><img src="/icons/icon-192.png" alt=""></div><div class="zg-za">ZEST APP</div><h2 class="zg-wt">' + "നാട് വളരാൻ<br><span>നാടിനൊപ്പം</span>" + '</h2><p class="zg-ws">ZEST for Peace Charitable Trust</p><div class="zg-nav"><button class="zg-b" type="button" id="zgGs">GET STARTED</button></div></div>' +
      '<div id="zgMain" hidden>' +
      '<div class="zgt-tabs" role="tablist"><button type="button" class="zgt-tab" role="tab" aria-selected="true" id="zgT1">' + L("REGISTER", "രജിസ്റ്റർ") + '</button><button type="button" class="zgt-tab" role="tab" aria-selected="false" id="zgT2">' + L("LOGIN", "ലോഗിൻ") + "</button></div>" +
      '<form class="zg-f" id="zgReg" novalidate>' +
      '<div class="zg-prog"><button class="zg-bk" type="button" id="zgBk" aria-label="Back" hidden>←</button><div class="zg-bar"><i class="on"></i><i></i></div><b class="zg-pt" id="zgPT">1/2</b></div>' + MC() +
      '<h2 class="zg-ttl" id="zgTt">' + L("Registration", "രജിസ്ട്രേഷൻ") + "</h2>" +
      '<p class="zg-sb" id="zgSb">' + L("Enter your personal details.", "നിങ്ങളുടെ വ്യക്തിഗത വിവരങ്ങൾ നൽകുക.") + "</p>" +
      '<div class="zg-chips" id="zgCh"></div>' +
      '<div class="zg-step on" data-s="1">' +
      LSW() +
      fld("🙂", L("Name", "പേര്"), '<input name="name" type="text" autocomplete="name" required maxlength="80">', 1) +
      fld("🏠", L("House name", "വീട്ടുപേര്"), '<input name="house" type="text" required maxlength="120">', 1) +
      '<div class="zg-r2">' + fld("🎂", L("Age", "വയസ്സ്"), '<input name="age" type="text" inputmode="numeric" required maxlength="3">', 1) +
      fld("🎓", L("Class", "ക്ലാസ് / കോഴ്സ്") + '<small>' + L("(if a student)", "(വിദ്യാർത്ഥിയാണെങ്കിൽ)") + "</small>", '<input name="cls" type="text" maxlength="120">', 0, "two") + "</div>" +
      fld("🩸", L("Blood group (optional)", "ബ്ലഡ് ഗ്രൂപ്പ് (ഓപ്ഷണൽ)"), '<select name="blood"><option value="" selected>' + L("Select", "തിരഞ്ഞെടുക്കുക") + "</option>" + BG.map(function (b) { return '<option value="' + b + '">' + b + "</option>"; }).join("") + "</select>", 0, "sel") +
      '<p class="zg-e" id="zgRegE1" hidden></p>' +
      '<div class="zg-sw" id="zgSwL"><span>' + L("Already registered?", "ഇതിനകം രജിസ്റ്റർ ചെയ്തോ?") + '</span><button type="button" class="zg-l" id="zgToLog">' + L("Login", "ലോഗിൻ") + '</button></div>' +
      '<div class="zg-nt"><em>🔒</em><div><b>' + L("Only 2 steps", "2 ഘട്ടം മാത്രം") + "</b>" + L("Takes about a minute. Your details are kept safe.", "ഒരു മിനിറ്റ് മതി. നിങ്ങളുടെ വിവരങ്ങൾ സുരക്ഷിതമായി സൂക്ഷിക്കും.") + "</div></div>" +
      '<div class="zg-nav"><button class="zg-b" type="button" id="zgNx">' + "NEXT" + "</button></div></div>" +
      '<div class="zg-step" data-s="2">' +
      fld("📱", L("WhatsApp number", "വാട്സ്ആപ്പ് നമ്പർ"), '<input name="wa" type="tel" inputmode="tel" autocomplete="tel" required>', 1) +
      fld("🤝", L("ZEST Club (optional)", "ZEST ക്ലബ് (ഓപ്ഷണൽ)"), club, 0, "sel") +
      fld("💬", L("Comments (optional)", "അഭിപ്രായങ്ങൾ (ഓപ്ഷണൽ)"), '<textarea name="fb" rows="3" maxlength="2000"></textarea>', 0, "ta") +
      '<p class="zg-e" id="zgRegE" hidden></p>' + (window.zConsent ? zConsent.box(ML ? "ml" : "en") + '<button type="button" class="zg-rd" id="zgRd">📄 ' + (ML ? "നിബന്ധനകളും ഡാറ്റാ നയവും വായിക്കുക" : "Read Terms &amp; Data Policy") + "</button>" : "") +
      '<div class="zg-nav"><button class="zg-b" type="submit" id="zgRegB">SUBMIT</button></div></div></form>' +
      '<form class="zg-f zg-lp" id="zgLog" hidden novalidate>' + LHERO() +
      '<div class="zg-intro"><b>' + L("Sign in", "ലോഗിൻ") + "</b><span>" + L("Sign in to continue.", "തുടരാൻ ലോഗിൻ ചെയ്യുക.") + "</span></div>" +
      fld("🆔", L("User ID", "യൂസർ ഐഡി"), '<input name="u" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" required>', 1) +
      fld("🔑", L("Password", "പാസ്‌വേഡ്"), '<input name="p" type="password" autocomplete="current-password" required><button type="button" class="zg-eye" aria-label="Show password">👁</button>', 1) +
      '<p class="zg-e" id="zgLogE" hidden></p>' +
      '<button class="zg-b" type="submit" id="zgLogB">LOGIN</button>' +
      '<button type="button" class="zg-l" id="zgFg">' + L("Forgot password?", "പാസ്‌വേഡ് മറന്നോ?") + "</button>" +
      '<div class="zg-sw"><span>' + L("New to ZEST?", "ZEST-ൽ പുതിയതാണോ?") + '</span><button type="button" class="zg-l" id="zgToReg">' + L("Register", "രജിസ്റ്റർ ചെയ്യുക") + "</button></div></form>" +
      '<form class="zg-f zg-lp" id="zgRec" hidden novalidate>' + LHERO() +
      '<div class="zg-intro"><b>' + L("Forgot password", "പാസ്‌വേഡ് മറന്നോ") + "</b><span>" + L("Enter your registered name and WhatsApp number. ZEST will send you a new password on WhatsApp.", "രജിസ്റ്റർ ചെയ്ത പേരും WhatsApp നമ്പറും നൽകുക. ZEST പുതിയ പാസ്‌വേഡ് WhatsApp-ൽ അയച്ചു തരും.") + "</span></div>" +
      fld("🙂", L("Registered name", "രജിസ്റ്റർ ചെയ്ത പേര്"), '<input name="n" type="text" autocomplete="name" required maxlength="80">', 1) +
      fld("📱", L("Registered WhatsApp number", "രജിസ്റ്റർ ചെയ്ത വാട്സ്ആപ്പ് നമ്പർ"), '<input name="w" type="tel" inputmode="tel" autocomplete="tel" required>', 1) +
      '<p class="zg-e" id="zgRecE" hidden></p>' +
      '<div class="zg-cr" id="zgRecR" hidden></div>' +
      '<button class="zg-b" type="submit" id="zgRecB">SUBMIT</button>' +
      '<button type="button" class="zg-l" id="zgBack">← ' + L("Back to login", "ലോഗിനിലേക്ക് മടങ്ങാം") + "</button></form>" +
      "</div></div></div>";
    document.body.appendChild(g);
    g.querySelector("#zgGs").addEventListener("click", function () { g.classList.add("zg-in"); g.querySelector("#zgWel").hidden = true; g.querySelector("#zgMain").hidden = false; g.scrollTo(0, 0); });

    g.querySelector("#zgRd") && g.querySelector("#zgRd").addEventListener("click", function () { zConsent.open(ML ? "ml" : "en", g.querySelector(".zc-box")); });
    function relang(l, persist, force) {
      var f = g.querySelector("#zgReg").elements, keep = {}; ["name", "house", "age", "cls", "blood", "wa", "club", "fb"].forEach(function (k) { keep[k] = f[k] ? f[k].value : ""; });
      var at = force || (!g.querySelector("#zgRec").hidden ? 3 : (!g.querySelector("#zgLog").hidden ? 2 : 1));
      if (persist) { set("zestLang", l); window.__zgLangSet = 1; } ML = l === "ml";
      g.remove(); var o = document.getElementById("zgcss"); if (o) o.remove(); build();
      var n = document.getElementById("zgate"); n.classList.add("zg-in"); n.querySelector("#zgWel").hidden = true; n.querySelector("#zgMain").hidden = false;
      var nf = n.querySelector("#zgReg").elements; for (var k in keep) if (nf[k]) nf[k].value = keep[k];
      if (at >= 2) n.querySelector("#zgT2").click(); if (at === 3) n.querySelector("#zgFg").click();
    }
    g.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest(".zg-lsw button"); if (!b) return;
      var l = b.getAttribute("data-l"); if ((l === "ml") === ML) return;
      relang(l, true);
    });
    var t1 = g.querySelector("#zgT1"), t2 = g.querySelector("#zgT2"), reg = g.querySelector("#zgReg"), log = g.querySelector("#zgLog");
    var rec = g.querySelector("#zgRec");
    var step = 1, stepEls = reg.querySelectorAll(".zg-step"), barEls = reg.querySelectorAll(".zg-bar i"), PT = reg.querySelector("#zgPT"), TT = reg.querySelector("#zgTt"), SB = reg.querySelector("#zgSb"), CH = reg.querySelector("#zgCh"), BK = reg.querySelector("#zgBk");
    function goStep(n) {
      step = n; [].forEach.call(stepEls, function (e, i) { e.classList.toggle("on", i === n - 1); });
      [].forEach.call(barEls, function (e, i) { e.classList.toggle("on", i < n); });
      PT.textContent = n + "/2"; BK.hidden = n === 1; g.classList.toggle("zg-s2", n === 2);
      if (n === 1) { TT.textContent = L("Registration", "രജിസ്ട്രേഷൻ"); SB.textContent = L("Enter your personal details.", "നിങ്ങളുടെ വ്യക്തിഗത വിവരങ്ങൾ നൽകുക."); CH.innerHTML = ""; }
      else { var fe = reg.elements; TT.textContent = L("Contact details", "ബന്ധപ്പെടാനുള്ള വിവരങ്ങൾ"); SB.textContent = L("Provide your contact details and confirm consent.", "ബന്ധപ്പെടാനുള്ള വിവരങ്ങൾ നൽകി സമ്മതം സ്ഥിരീകരിക്കുക."); CH.innerHTML = "<span>🙂 " + esc(fe.name.value.trim()) + "</span><span>🏠 " + esc(fe.house.value.trim()) + "</span>"; }
      g.scrollTo(0, 0);
    }
    function nextStep() {
      var f = reg.elements, miss = 0;
      [f.name, f.house, f.age].forEach(function (x) { var bad = !x.value.trim(); x.closest(".zg-fl").classList.toggle("bad", bad); if (bad) miss++; });
      if (miss) { err(reg.querySelector("#zgRegE1"), L("Please fill in your name, house name and age. (Please fill in your name, house name and age.)", "പേര്, വീട്ടുപേര്, വയസ്സ് എന്നിവ നൽകൂ. (Please fill in your name, house name and age.)")); return; }
      err(reg.querySelector("#zgRegE1"), ""); goStep(2);
    }
    reg.querySelector("#zgNx").addEventListener("click", nextStep);
    reg.querySelector("#zgBk").addEventListener("click", function () { goStep(1); });
    reg.addEventListener("input", function (e) { var l = e.target.closest && e.target.closest(".zg-fl"); if (l) l.classList.remove("bad"); var e1 = reg.querySelector("#zgRegE1"); if (!e1.hidden && !reg.querySelector(".zg-fl.bad")) err(e1, ""); });
    reg.addEventListener("keydown", function (e) { if (e.key === "Enter" && step === 1 && e.target.tagName !== "TEXTAREA") { e.preventDefault(); nextStep(); } });
    reg.addEventListener("submit", function (e) { if (step === 1) { e.preventDefault(); e.stopImmediatePropagation(); nextStep(); } }, true);
    function tab(i) { t1.setAttribute("aria-selected", i === 1); t2.setAttribute("aria-selected", i !== 1); reg.hidden = i !== 1; log.hidden = i !== 2; rec.hidden = i !== 3; }
    t1.addEventListener("click", function () { tab(1); });
    t2.addEventListener("click", function () { tab(2); });
    var TESTING = true; /* NO-LOGIN mode (2 Jan 2027): only the registration form is shown once per phone – no login tab, no password; already-registered numbers simply get in. Set false to bring LOGIN + passwords back. */
    if (TESTING) { g.querySelector(".zgt-tabs").style.display = "none"; tab(1); } else if (get("zestUser")) tab(2);
    g.querySelector("#zgFg").addEventListener("click", function () { tab(3); });
    g.querySelector("#zgToReg").addEventListener("click", function () { tab(1); g.scrollTo(0, 0); });
    g.querySelector("#zgToLog").addEventListener("click", function () { if (ML && !get("zestLang") && !window.__zgLangSet) { relang("en", false, 2); return; } tab(2); g.scrollTo(0, 0); });
    if (TESTING) { g.querySelector("#zgSwL").hidden = true; g.querySelector("#zgToReg").parentNode.hidden = true; }
    g.querySelector("#zgBack").addEventListener("click", function () { tab(2); });
    rec.addEventListener("submit", function (e) {
      e.preventDefault();
      var E = g.querySelector("#zgRecE"), R = g.querySelector("#zgRecR"), B = g.querySelector("#zgRecB"), d = digits(rec.elements.w.value), nm = rec.elements.n.value.trim();
      R.hidden = true;
      if (!nm) { err(E, "രജിസ്റ്റർ ചെയ്ത പേര് നൽകുക. (Enter your registered name.)"); return; }
      if (d.length < 10) { err(E, "ശരിയായ WhatsApp നമ്പർ നൽകുക. (Enter a valid WhatsApp number.)"); return; }
      err(E, "");
      var t = "ZEST App – പാസ്‌വേഡ് മറന്നുപോയി / Forgot password\n\nപാസ്‌വേഡ് മറന്നുപോയി, പുതിയത് ലഭിക്കണം.\n(I forgot my password. I need a new one.)\n\nപേര് / Name: " + nm + "\nരജിസ്റ്റർ ചെയ്ത നമ്പർ / Registered number: " + rec.elements.w.value.trim();
      var okMsg = function () { R.innerHTML = "<div><b>✓ " + L("Request sent. ZEST will reply with a new password on WhatsApp.", "അഭ്യർത്ഥന അയച്ചു. ZEST പുതിയ പാസ്‌വേഡ് WhatsApp-ൽ അയച്ചു തരും.") + "</b></div>"; R.hidden = false; };
      B.disabled = true;
      rpc("zest_pw_request", { p_name: nm, p_whatsapp: rec.elements.w.value }) /* goes to the admin app list; WhatsApp message only if the request could not be sent */
        .then(function () { B.disabled = false; okMsg(); })
        .catch(function () { B.disabled = false; window.open("https://wa.me/918921369102?text=" + encodeURIComponent(t), "_blank"); okMsg(); });
    });

    function err(el, m) { m = msg(m); el.textContent = m; el.hidden = !m; }
    function unlock(name) { set("zestAuth", name); g.remove(); if (window.__zgLangSet && window.ZestLang && ZestLang.get() !== (ML ? "ml" : "en")) { ZestLang.set(ML ? "ml" : "en"); return; } document.documentElement.classList.remove("zg-lock"); notif(); }

    reg.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = reg.elements, E = g.querySelector("#zgRegE"), B = g.querySelector("#zgRegB");
      var name = f.name.value.trim().replace(/\s+/g, " "), d = digits(f.wa.value);
      if (!name || !f.house.value.trim() || !f.age.value.trim()) { err(E, "ദയവായി എല്ലാ ആവശ്യമായ കോളങ്ങളും പൂരിപ്പിക്കുക. (Please fill all required fields.)"); return; }
      if (d.length < 10 || d.length > 15) { err(E, "ശരിയായ WhatsApp നമ്പർ നൽകുക. (Enter a valid WhatsApp number.)"); return; }
      if (window.zConsent && !zConsent.ok(reg)) { err(E, ""); return; }
      if (!navigator.onLine) { err(E, "Internet connection ആവശ്യമാണ്. (Please connect to the internet.)"); return; }
      err(E, ""); B.disabled = true; B.textContent = "SENDING…";
      rpc("zest_register2", { p_name: name, p_whatsapp: f.wa.value }) /* login only – the form details go to the Google Sheet; the server makes a private random password for this person */
        .then(function (pw) {
          if (!pw && !TESTING) { B.disabled = false; B.textContent = "SUBMIT"; err(E, "ഈ നമ്പർ ഇതിനകം രജിസ്റ്റർ ചെയ്തതാണ്. LOGIN → 'ലോഗിൻ മറന്നോ?' ഉപയോഗിക്കുക. (This number is already registered – use LOGIN → Forgot login.)"); return; }
          try {
            var fd = new FormData();
            fd.append("entry.1632416990", name); fd.append("entry.1816773413", f.house.value.trim()); fd.append("entry.678258537", f.age.value.trim());
            fd.append("entry.2001662289", f.cls.value.trim() || "-"); fd.append("entry.143003087", f.wa.value.trim()); if (f.club.value) fd.append("entry.1402189304", f.club.value); fd.append("entry.402692972", f.fb.value.trim() || "-");
            fetch(GFORM, { method: "POST", mode: "no-cors", body: fd }).catch(function () {}); zSheet("register", { Name: name, House: f.house.value, Age: f.age.value, Class: f.cls.value, WhatsApp: f.wa.value, Club: f.club.value, "Blood group": f.blood.value, Comments: f.fb.value });
          } catch (x) {}
          set("zestUser", name);
          if (TESTING || !pw) unlock(name); else done(name, pw, waNum(f.wa.value));
        })
        .catch(function () {
          if (TESTING && navigator.onLine) { /* e.g. number already registered – testers still get in; details still go to the Google Sheet */
            try { var fd2 = new FormData(); fd2.append("entry.1632416990", name); fd2.append("entry.1816773413", f.house.value.trim()); fd2.append("entry.678258537", f.age.value.trim()); fd2.append("entry.2001662289", f.cls.value.trim() || "-"); fd2.append("entry.143003087", f.wa.value.trim()); if (f.club.value) fd2.append("entry.1402189304", f.club.value); fd2.append("entry.402692972", f.fb.value.trim() || "-"); fetch(GFORM, { method: "POST", mode: "no-cors", body: fd2 }).catch(function () {}); zSheet("register", { Name: name, House: f.house.value, Age: f.age.value, Class: f.cls.value, WhatsApp: f.wa.value, Club: f.club.value, "Blood group": f.blood.value, Comments: f.fb.value }); } catch (x) {}
            set("zestUser", name); unlock(name); return; }
          B.disabled = false; B.textContent = "SUBMIT"; err(E, "Submit ചെയ്യാനായില്ല, വീണ്ടും ശ്രമിക്കുക. (Could not submit – please try again.)"); });
    });

    function done(name, pass, num) {
      var msg = "Zest App login\n\nUsername: " + name + "\nPassword: " + pass + "\n\nOpen the app: https://zestforpeace.com/app/";
      var card = g.querySelector("#zgCard");
      card.innerHTML = '<div class="zg-f"><div class="zg-chk">✓</div><p class="zg-ok">' + L("Registration complete", "രജിസ്ട്രേഷൻ പൂർത്തിയായി") + '</p>' +
        '<div class="zg-cr"><div><span>Username</span><b>' + esc(name) + "</b></div><div><span>Password</span><b>" + esc(pass) + "</b></div></div>" +
        '<button type="button" class="zg-b" id="zgGo">Open Zest App</button>' +
        '<p class="zg-n" style="text-align:center"><b>' + L("Write this password down or take a screenshot – it is shown only once.", "ഈ പാസ്‌വേഡ് എഴുതി സൂക്ഷിക്കുക അല്ലെങ്കിൽ സ്ക്രീൻഷോട്ട് എടുക്കുക – ഇത് ഒരിക്കൽ മാത്രമേ കാണിക്കൂ.") + '</b></p><p class="zg-n" style="text-align:center">' + L("You stay logged in on this phone.", "ഈ ഫോണിൽ നിങ്ങൾ ലോഗിൻ ആയി തുടരും.") + '</p>' +
        '<a class="zg-l" id="zgWa" href="https://wa.me/' + num + "?text=" + encodeURIComponent(msg) + '" target="_blank" rel="noopener">Save login details to my WhatsApp (optional)</a></div>';
      card.querySelector("#zgGo").addEventListener("click", function () { unlock(name); });
    }

    log.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = log.elements, E = g.querySelector("#zgLogE"), B = g.querySelector("#zgLogB");
      var u = f.u.value.trim(), p = f.p.value.trim();
      if (!u || !p) { err(E, "Username, Password നൽകുക. (Enter username and password.)"); return; }
      if (!navigator.onLine) { err(E, "Internet connection ആവശ്യമാണ്. (Please connect to the internet.)"); return; }
      err(E, ""); B.disabled = true; B.textContent = "CHECKING…";
      rpc("zest_login", { p_name: u, p_pass: p })
        .then(function (ok) { if (ok === true) { unlock(u); } else { B.disabled = false; B.textContent = "LOGIN"; err(E, "Username അല്ലെങ്കിൽ Password തെറ്റാണ്. (Wrong username or password.)"); } })
        .catch(function () { B.disabled = false; B.textContent = "LOGIN"; err(E, "Login ചെയ്യാനായില്ല, വീണ്ടും ശ്രമിക്കുക. (Could not log in – please try again.)"); });
    });
  }
  /* testing period: new installs must enter the test access username + password before register / login (people already signed in are not asked) */
  var TH = "776349449ca7143c42733834eba8c761c59f5040f8592a43d88e2277f42fddd0";
  function sha(t) { return crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)).then(function (b) { return [].map.call(new Uint8Array(b), function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }); }
  function testGate() {
    if (get("zestTest") === TH.slice(0, 16)) return build();
    if (document.getElementById("zgate")) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var g = document.createElement("div"); g.id = "zgate"; g.setAttribute("role", "dialog"); g.setAttribute("aria-label", "Zest App test access"); g.setAttribute("data-noi18n", ""); g.className = "zg-in";
    g.innerHTML = '<div class="zg-w"><div class="zg-c zg-tc zg-lp">' + LHERO(true) + '<span class="zg-badge">' + L("TESTING", "ടെസ്റ്റിങ്") + '</span><div class="zg-intro"><b>' + L("Testing access", "ടെസ്റ്റിങ് ആക്സസ്") + '</b><span>' + L("Enter the access credentials provided by ZEST.", "ZEST നൽകിയ ആക്സസ് വിവരങ്ങൾ നൽകുക.") + '</span></div>' +
      '<form class="zg-f" id="zgTest" novalidate>' + fld("🙂", L("Username", "യൂസർനെയിം"), '<input name="u" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" required>') +
      fld("🔑", L("Password", "പാസ്‌വേഡ്"), '<input name="p" type="password" autocomplete="current-password" required><button type="button" class="zg-eye" aria-label="Show password">👁</button>') +
      '<p class="zg-e" id="zgTE" hidden></p><button type="submit" class="zg-b">CONTINUE</button></form></div></div>';
    document.body.appendChild(g);
    var f = g.querySelector("#zgTest"), E = g.querySelector("#zgTE");
    f.addEventListener("submit", function (e) {
      e.preventDefault(); var u = f.u.value.trim().toLowerCase(), p = f.p.value;
      if (!u || !p) { E.hidden = false; E.textContent = msg("Username, Password രണ്ടും നൽകൂ. (Enter both.)"); return; }
      sha(u + ":" + p).then(function (h) {
        if (h !== TH) { E.hidden = false; E.textContent = msg("Username അല്ലെങ്കിൽ Password തെറ്റാണ്. (Wrong username or password.)"); return; }
        set("zestTest", TH.slice(0, 16)); g.remove(); build();
      }).catch(function () { E.hidden = false; E.textContent = msg("വീണ്ടും ശ്രമിക്കുക. (Please try again.)"); });
    });
  }
  /* launch: the test-access gate (testGate) is no longer shown – to bring it back, call testGate() here instead of build() */
  if (document.body) build(); else document.addEventListener("DOMContentLoaded", build);
})();
