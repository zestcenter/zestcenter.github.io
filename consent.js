/* Zest App – consent tick + Terms & Data Policy (English / Malayalam).
   Use: zConsent.box(lang) -> html for the tick; zConsent.ok(root) -> true when ticked (else shows the error). */
(function () {
  if (window.zConsent) return;
  var TXT = {
    ml: {
      tick: 'ZEST ആപ്പിന്റെ <a href="#" class="zc-a">നിബന്ധനകളും ഡാറ്റാ നയവും</a> ഞാൻ വായിച്ചു. അതനുസരിച്ച് എന്റെ വിവരങ്ങൾ ശേഖരിക്കാനും ഉപയോഗിക്കാനും ZEST for Peace Charitable Trust-ന് ഞാൻ സമ്മതം നൽകുന്നു.',
      err: "തുടരാൻ സമ്മതം ടിക് ചെയ്യുക.",
      head: "നിങ്ങളുടെ സമ്മതം", read: "നിബന്ധനകളും ഡാറ്റാ നയവും വായിക്കുക",
      title: "നിബന്ധനകളും ഡാറ്റാ നയവും",
      org: "ZEST for Peace Charitable Trust",
      pts: [
        ["ലക്ഷ്യം", "ഞങ്ങളുടെ പ്രവർത്തനങ്ങളും അറിയിപ്പുകളും നിങ്ങളെ അറിയിക്കാനും, അർഹമായ സർക്കാർ പദ്ധതികൾ, സ്കോളർഷിപ്പുകൾ തുടങ്ങിയവ അറിയിക്കാനും, ZEST പരിപാടികളിലും പദ്ധതികളിലും നിങ്ങളെ ഉൾപ്പെടുത്താനും മാത്രമാണ് വിവരങ്ങൾ ശേഖരിക്കുന്നത്."],
        ["ശേഖരിക്കുന്നത്", "നിങ്ങൾ ഫോമിൽ നൽകുന്ന പേര്, വയസ്സ്, ഫോൺ/വാട്സാപ്പ് നമ്പർ, സ്ഥലം തുടങ്ങിയ വിവരങ്ങൾ. ബ്ലഡ് ഗ്രൂപ്പ് നിർബന്ധമല്ല."],
        ["പങ്കിടൽ", "ഞങ്ങൾ വിവരങ്ങൾ വിൽക്കുകയോ പരസ്യത്തിനായി കൈമാറുകയോ ചെയ്യില്ല. പദ്ധതി നടത്തിപ്പിന് ആവശ്യമുള്ള ZEST ചുമതലക്കാർ മാത്രമേ കാണൂ. നിയമം ആവശ്യപ്പെട്ടാൽ മാത്രം അധികാരികൾക്ക് നൽകും."],
        ["സുരക്ഷ", "വിവരങ്ങൾ സുരക്ഷിതമായി സൂക്ഷിക്കും."],
        ["കുട്ടികൾ", "18 വയസ്സിൽ താഴെയുള്ളവരുടെ വിവരങ്ങൾ രക്ഷിതാവിന്റെ സമ്മതത്തോടെ മാത്രം നൽകണം."],
        ["നിങ്ങളുടെ അവകാശം", "വിവരങ്ങൾ തിരുത്താനോ ഒഴിവാക്കാനോ സമ്മതം പിൻവലിക്കാനോ എപ്പോൾ വേണമെങ്കിലും ആവശ്യപ്പെടാം. ബന്ധപ്പെടുക: +91 88483 13837."],
        ["ഉപയോക്താവിന്റെ ഉറപ്പ്", "ടിക് ചെയ്യുന്നതിലൂടെ, നൽകിയ വിവരങ്ങൾ തന്റെ അറിവിൽ ശരിയാണെന്നും, തന്റെയും കുടുംബാംഗങ്ങളുടെയും (കുട്ടികളുടെയും) വിവരങ്ങൾ പൂർണ്ണ അറിവോടെയും സ്വമേധയാ നൽകുന്നതാണെന്നും കുട്ടികളുടെ കാര്യത്തിൽ താൻ രക്ഷിതാവാണെന്നും ഉപയോക്താവ് സ്ഥിരീകരിക്കുന്നു."]
      ],
      agree: "ഞാൻ സമ്മതിക്കുന്നു",
      close: "അടയ്ക്കുക"
    },
    en: {
      tick: 'I have read the ZEST App <a href="#" class="zc-a">Terms &amp; Data Policy</a>. I give ZEST for Peace Charitable Trust my consent to collect and use my details as described.',
      err: "Please tick the consent to continue.",
      head: "Your consent", read: "Read Terms & Data Policy",
      title: "Terms & Data Policy",
      org: "ZEST for Peace Charitable Trust",
      pts: [
        ["Purpose", "We collect your details only to share our activities and updates, to inform you of eligible government schemes, scholarships and similar opportunities, and to involve you in ZEST programmes and projects."],
        ["What we collect", "The details you enter in the form, such as name, age, phone/WhatsApp number and place. Blood group is optional."],
        ["Sharing", "We never sell your details or give them to others for advertising. Only ZEST volunteers who need them to run the programmes can see them. We share them with authorities only if required by law."],
        ["Security", "We will keep your details safe."],
        ["Children", "Details of anyone under 18 must be given only with a parent or guardian's consent."],
        ["Your rights", "You can ask us at any time to correct or delete your details, or withdraw your consent. Contact: +91 88483 13837."],
        ["User confirmation", "By ticking, the user confirms that the details are true to their knowledge, that they provide their own and their family members' (including children's) details knowingly and voluntarily, and, for children's details, that they are the parent or guardian."]
      ],
      agree: "I agree",
      close: "Close"
    }
  };
  function lang(l) {
    if (l === "ml" || l === "en") return l;
    try { return localStorage.getItem("zestLang") === "ml" ? "ml" : "en"; } catch (e) { return "en"; }
  }
  var css = document.createElement("style");
  css.textContent =
    ".zc-box{margin:4px 0 0;font-family:Inter,'Noto Sans Malayalam',system-ui,sans-serif;text-align:left;transition:border-color .2s,box-shadow .2s}" +
    ".zc-box.on .zc-l{border-color:#2bb673;background:#f0faf5}.zc-box.bad .zc-l{border-color:#e0352b;background:#fff6f4}" +
    ".zc-box .zc-hd{display:flex;align-items:center;gap:10px;margin:0 0 10px}" +
    ".zc-box .zc-ic{flex:none;width:36px;height:36px;border-radius:12px;background:linear-gradient(135deg,#0a70a8,#3fa7d6);color:#fff;display:grid;place-items:center;font-size:18px;box-shadow:0 4px 10px rgba(19,128,184,.3)}.zc-box.on .zc-ic{background:linear-gradient(135deg,#1f9d60,#2bb673)}" +
    ".zc-box .zc-hd b{display:block;font-size:14.5px!important;font-weight:800!important;color:#0b3d5c!important;line-height:1.25!important}.zc-box .zc-hd small{display:block;font-size:11.5px!important;font-weight:600!important;color:#6a8796!important}" +
    ".zc-box .zc-l{display:flex!important;flex-direction:row!important;gap:11px;align-items:flex-start;margin:0;padding:13px 13px;border-radius:15px;background:#f4f9fd;border:1.5px solid #cfe3f0;cursor:pointer;transition:border-color .2s,background .2s}" +
    ".zc-box input.zc-cb{appearance:none!important;-webkit-appearance:none!important;flex:none!important;width:24px!important;height:24px!important;min-height:24px!important;max-height:24px!important;min-width:24px!important;max-width:24px!important;margin:1px 0 0!important;padding:0!important;align-self:flex-start!important;border:2px solid #7fb2d1!important;border-radius:8px!important;background:#fff!important;display:grid!important;place-items:center;cursor:pointer;box-shadow:none!important;transition:background .15s,border-color .15s}" +
    ".zc-box input.zc-cb:checked{background:#2bb673!important;border-color:#2bb673!important}" +
    ".zc-box input.zc-cb:checked:after{content:'';width:6px;height:12px;border:solid #fff;border-width:0 3px 3px 0;transform:rotate(45deg) translate(-1px,-1px)}" +
    ".zc-box .zc-l span{font-weight:500!important;font-size:12.5px!important;color:#27414f!important;line-height:1.6!important}" +
    ".zc-a{color:#0b6aa3;font-weight:700;text-decoration:underline}" +
    "a.zc-ft.zc-a{font-weight:inherit;text-decoration:none;color:inherit}" +
    ".zc-box .zc-rd{display:flex;align-items:center;justify-content:center;gap:6px;margin:10px 0 0;padding:10px 12px;border:1.5px solid #bcdcee;border-radius:12px;background:#eaf5fc;color:#0b6aa3;font:800 12.5px Inter,'Noto Sans Malayalam',sans-serif;text-decoration:none;cursor:pointer}" +
    ".zc-e{margin:8px 2px 0;font-size:12px;font-weight:700;color:#c8281e}.zc-e[hidden]{display:none}" +
    "#zmed .zc-box{margin:14px 14px 0}" +
    "#zcm{position:fixed;inset:0;z-index:2147483646;background:rgba(8,30,46,.55);display:flex;align-items:flex-end;justify-content:center;font-family:Inter,'Noto Sans Malayalam',system-ui,sans-serif}" +
    "#zcm .s{width:100%;max-width:34rem;max-height:90vh;background:#f4f9fc;border-radius:24px 24px 0 0;display:flex;flex-direction:column;box-shadow:0 -10px 40px rgba(0,0,0,.25);overflow:hidden}" +
    "#zcm .h{padding:20px 18px 16px;background:linear-gradient(150deg,#0b5d8f,#1380b8 65%,#3fa7d6);color:#fff;display:flex;gap:12px;align-items:center}" +
    "#zcm .hi{flex:none;width:44px;height:44px;border-radius:14px;background:rgba(255,255,255,.18);display:grid;place-items:center;font-size:23px}" +
    "#zcm .h b{display:block;font-size:17px;line-height:1.3}#zcm .h small{display:block;margin-top:2px;font-size:12px;opacity:.85;font-weight:600}" +
    "#zcm .b{overflow-y:auto;padding:14px 14px 4px;-webkit-overflow-scrolling:touch}" +
    "#zcm .p{display:flex;gap:12px;margin:0 0 10px;padding:12px;background:#fff;border:1px solid #e1edf5;border-radius:16px}" +
    "#zcm .n{flex:none;width:36px;height:36px;border-radius:12px;background:#e4f1f9;display:grid;place-items:center;font-size:18px}" +
    "#zcm .p b{display:block;font-size:13.5px;color:#0b3d5c;margin-bottom:3px}#zcm .p span{display:block;font-size:13px;line-height:1.65!important;color:#33505f}" +
    "#zcm .p.u{background:#effaf4;border-color:#bfe6d0}#zcm .p.u .n{background:#d5f2e2}" +
    "#zcm .f{display:flex;gap:10px;padding:12px 14px calc(14px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #e1edf5}" +
    "#zcm button{padding:14px;border-radius:14px;font:800 14px Inter,'Noto Sans Malayalam',sans-serif;cursor:pointer;border:1.8px solid #1380b8}" +
    "#zcm .c{flex:0 0 32%;background:#fff;color:#0b6aa3}#zcm .a{flex:1;background:linear-gradient(135deg,#1f9d60,#2bb673);border-color:#1f9d60;color:#fff;box-shadow:0 6px 14px rgba(31,157,96,.3)}";
  document.head.appendChild(css);

  var cur = null;
  function open(l, box) {
    var t = TXT[lang(l)], m = document.createElement("div");
    m.id = "zcm"; m.setAttribute("data-noi18n", ""); m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
    var IC = ["🎯", "📋", "🤝", "🔒", "👨‍👩‍👧", "✋", "✅"];
    m.innerHTML = '<div class="s"><div class="h"><div class="hi">🛡️</div><div><b>' + t.title + "</b><small>" + t.org + '</small></div></div><div class="b">' +
      t.pts.map(function (p, i) { return '<div class="p' + (i === t.pts.length - 1 ? " u" : "") + '"><div class="n">' + IC[i] + "</div><div><b>" + p[0] + "</b><span>" + p[1] + "</span></div></div>"; }).join("") +
      '</div><div class="f"><button type="button" class="c">' + t.close + '</button><button type="button" class="a">' + t.agree + "</button></div></div>";
    (document.getElementById("zgate") || document.body).appendChild(m);
    m.addEventListener("click", function (e) { if (e.target === m) m.remove(); });
    m.querySelector(".c").onclick = function () { m.remove(); };
    if (!box) { var ag = m.querySelector(".a"); ag.style.display = "none"; m.querySelector(".c").style.flex = "1"; }
    m.querySelector(".a").onclick = function () { if (box) { var cb = box.querySelector(".zc-cb"); cb.checked = true; box.classList.add("on"); box.classList.remove("bad"); box.querySelector(".zc-e").hidden = true; } m.remove(); };
  }
  document.addEventListener("click", function (e) {
    var l = e.target.closest && e.target.closest(".zc-l");
    if (l && !e.target.closest(".zc-a") && !e.target.classList.contains("zc-cb")) {
      var c = l.querySelector(".zc-cb"); c.checked = !c.checked; c.dispatchEvent(new Event("change", { bubbles: true })); return;
    }
    var a = e.target.closest && e.target.closest(".zc-a");
    if (!a) return;
    e.preventDefault(); e.stopPropagation();
    var box = a.closest(".zc-box"); open(box && box.getAttribute("data-l"), box);
  }, true);
  document.addEventListener("change", function (e) {
    if (e.target.classList && e.target.classList.contains("zc-cb")) { var b = e.target.closest(".zc-box"); b.classList.remove("bad"); b.classList.toggle("on", e.target.checked); b.querySelector(".zc-e").hidden = true; }
  });

  function fill() { [].forEach.call(document.querySelectorAll(".zc-ft"), function (a) { a.textContent = TXT.en.title; }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fill); else fill();
  window.zConsent = {
    box: function (l) {
      l = lang(l); var t = TXT[l];
      return '<div class="zc-box" data-noi18n data-l="' + l + '"><div class="zc-l"><input type="checkbox" class="zc-cb" aria-label="consent"><span>' + t.tick + '</span></div><p class="zc-e" role="alert" hidden>' + t.err + "</p></div>";
    },
    ok: function (root) {
      var b = root.querySelector(".zc-box"); if (!b) return true;
      if (b.querySelector(".zc-cb").checked) return true;
      b.classList.add("bad"); b.querySelector(".zc-e").hidden = false;
      b.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    },
    open: open
  };
})();
