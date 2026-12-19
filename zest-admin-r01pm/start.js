/* ZEST Admin – sign-in screens (request → ID + password, one phone per password) and the owner's "Admins" page. Loaded only by /zest-admin-r01pm/. */
(function () {
  var API = "https://lauftdyrlnhbimqokgye.supabase.co/functions/v1/zest-admin-next", K = "zestAdminTok", DK = "zestAdminDev";
  var SHEET = "https://script.google.com/macros/s/AKfycbyK73G8Mydnrxb4aGWxf1xRfEPHMXEuzoLbtSnMaquZWvnM7kyw0Eh8vWu1Srzes8pO/exec";
  var F = 'Inter,"Noto Sans Malayalam",sans-serif';
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k) || ""; if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return ""; }
  function dev() { var d = ls(DK); if (!d || d.length < 16) { var a = new Uint8Array(16); (window.crypto || window.msCrypto).getRandomValues(a); d = [].map.call(a, function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); ls(DK, d); } return d; }
  function tokOk() { var t = ls(K), e = +String(t).split(".")[0]; return !!(t && e && e > Date.now()); }
  function isOwner() { return String(ls(K)).split(".").length === 2 || ls("zestAdminRole") === "owner"; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function api(o) { o.token = ls(K); return fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(o) }).then(function (r) { return r.json().then(function (j) { j._s = r.status; return j; }); }); }

  var css = document.createElement("style");
  css.textContent = '#zst{position:fixed;inset:0;z-index:2147483640;background:#eaf4fa;overflow:auto;font-family:' + F + ';color:#14232c}' +
    '#zst .hd{padding:38px 22px 30px;text-align:center;background:linear-gradient(160deg,#0b4a7d,#1380b8 55%,#27a0dc);color:#fff;border-radius:0 0 30px 30px}' +
    '#zst .hd img{width:64px;height:64px;border-radius:18px;display:block;margin:0 auto;box-shadow:0 6px 18px rgba(0,0,0,.25)}' +
    '#zst .hd h1{margin:12px 0 4px;font:800 22px ' + F + '}#zst .hd p{margin:0;font:600 13px/1.5 ' + F + ';color:#d6efff}' +
    '#zst .tb{display:flex;background:#eaf4fa;border-radius:14px;padding:4px;margin:0 0 14px}#zst .tb button{flex:1;border:0;background:none;padding:11px 0;border-radius:11px;font:700 14px ' + F + ';color:#4a6b7c}#zst .tb button.on{background:#0b4a7d;color:#fff}' +
    '#zst .cd{margin:-18px 16px 0;background:#fff;border-radius:22px;padding:20px 18px 18px;box-shadow:0 8px 26px rgba(11,74,125,.12)}' +
    '#zst label{display:block;margin:12px 0 5px;font:700 12.5px ' + F + ';color:#3b4c57}#zst label:first-child{margin-top:0}' +
    '#zst input{width:100%;box-sizing:border-box;border:1.5px solid #d6e3ec;border-radius:13px;padding:13px 14px;font:600 15px ' + F + ';color:#14232c;background:#f8fbfd;outline:0}#zst input:focus{border-color:#1380b8;background:#fff}' +
    '#zst .go{display:block;width:100%;margin-top:18px;border:0;border-radius:999px;padding:15px;background:linear-gradient(90deg,#0b5d8f,#27a0dc);color:#fff;font:800 14.5px ' + F + ';cursor:pointer;box-shadow:0 6px 16px rgba(19,128,184,.35)}#zst .go:disabled{opacity:.6}' +
    '#zst .er{min-height:18px;margin:10px 2px 0;font:700 12.5px/1.5 ' + F + ';color:#c4213f}#zst .ok{margin:0 0 12px;padding:10px 12px;border-radius:12px;background:#e3f7ec;color:#138a52;font:700 12.5px/1.5 ' + F + '}' +
    '#zst .ln{display:block;margin:16px auto 0;border:0;background:none;color:#0b5d8f;font:700 13px ' + F + ';cursor:pointer;text-align:center}#zst .sm{display:block;margin:14px auto 0;border:0;background:none;color:#8a9aa5;font:600 11.5px ' + F + ';cursor:pointer}' +
    '#zst .nt{margin:12px 4px 0;font:600 11.5px/1.6 ' + F + ';color:#6b7d89;text-align:center}' +
    '#zst .pw{position:relative}#zst .pw button{position:absolute;right:6px;top:50%;transform:translateY(-50%);border:0;background:none;padding:8px 10px;font:700 12px ' + F + ';color:#0b5d8f;cursor:pointer}' +
    '#zst .pad{height:30px}' +
    '#zus{position:fixed;inset:0;z-index:2147483645;background:#f3f8fb;overflow:auto;font-family:' + F + ';color:#14232c}' +
    '#zus .mh{position:relative;padding:30px 22px 22px;background:linear-gradient(160deg,#3a2a00,#8a6508 45%,#f0a500);color:#fff;border-radius:0 0 28px 28px;text-align:center}#zus .mh h2{margin:0 0 4px;font:800 20px ' + F + '}#zus .mh p{margin:0;font:600 12px/1.5 ' + F + ';color:#fff3cf}' +
    '#zus .bk{position:absolute;left:14px;top:16px;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.2);color:#fff;font:700 17px Inter,sans-serif;cursor:pointer}' +
    '#zus .it{margin:10px 14px 0;background:#fff;border-radius:18px;padding:13px 14px;box-shadow:0 2px 0 #e3eaef}#zus .ih{display:flex;align-items:center;gap:8px}#zus .ih b{flex:1;min-width:0;word-break:break-all;font:800 13.5px ' + F + ';color:#0b3d5c}' +
    '#zus .ih em{flex:none;font:800 10.5px ' + F + ';font-style:normal;padding:4px 9px;border-radius:999px}#zus em.o{background:#e6ecff;color:#2f4bb5}#zus em.p{background:#fff3d6;color:#8a6508}#zus em.a{background:#e3f7ec;color:#138a52}#zus em.r{background:#fdecef;color:#c4213f}' +
    '#zus .sb{margin:6px 0 0;font:600 11.5px ' + F + ';color:#7a8b96}#zus .ia{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}#zus .ia button{border:0;border-radius:11px;padding:9px 12px;font:800 12px ' + F + ';cursor:pointer;background:#e6f3fb;color:#0b5d8f}#zus .ia .rd{background:#fff1f3;color:#b0213f}' +
    '#zus .pn{margin-top:10px;padding:12px;border-radius:14px;background:#f3f8fb}#zus .pn input{width:100%;box-sizing:border-box;border:1.5px solid #d6e3ec;border-radius:11px;padding:11px 12px;font:700 15px ui-monospace,monospace;background:#fff}' +
    '#zus .pn .ia button.g{background:linear-gradient(135deg,#27a0dc,#0b5d8f);color:#fff}#zus .nt{margin:12px 16px 0;padding:10px 12px;border-radius:12px;background:#fff6dc;color:#7a5a00;font:700 11.5px/1.6 ' + F + '}' +
    '#zus .em{margin:30px 16px;text-align:center;color:#8a9aa5;font:700 13px ' + F + '}';
  document.head.appendChild(css);

  var root;
  function box() { if (root) root.remove(); root = document.createElement("div"); root.id = "zst"; root.setAttribute("data-noi18n", ""); document.body.appendChild(root); return root; }
  function head(sub) { return '<div class="hd"><img src="/zest-admin-r01pm/adm-192.png" alt=""><h1>ZEST Admin</h1><p>' + sub + '</p></div>'; }

  function reqScreen() {
    var r = box();
    r.innerHTML = head("അഡ്മിൻ ആകാൻ അപേക്ഷിക്കൂ") + '<div class="cd"><label>പേര്</label><input id="zn" autocomplete="name" placeholder="നിങ്ങളുടെ പേര്"><label>മൊബൈൽ നമ്പർ</label><input id="zm" type="tel" inputmode="numeric" autocomplete="tel" placeholder="10 അക്ക നമ്പർ"><label>Gmail ID</label><input id="zg" type="email" inputmode="email" autocomplete="email" autocapitalize="off" placeholder="name@gmail.com"><p class="er" id="zr"></p><button class="go" id="zb" type="button">അപേക്ഷിക്കൂ</button><button class="ln" id="zl" type="button">ഇതിനകം ID ഉണ്ടോ? ലോഗിൻ ചെയ്യൂ</button></div><p class="nt">ZEST അഡ്മിൻ അംഗീകരിച്ചാൽ ID യും പാസ്‌വേഡും നിങ്ങൾക്ക് അയച്ചുതരും.</p><div class="pad"></div>';
    var $ = function (i) { return r.querySelector("#" + i); };
    $("zl").onclick = function () { loginScreen(); };
    $("zb").onclick = function () {
      var n = $("zn").value.trim(), m = $("zm").value.replace(/\D/g, ""), g = $("zg").value.trim().toLowerCase(), e = $("zr");
      if (n.length < 2) { e.textContent = "പേര് നൽകൂ"; return; }
      if (m.length < 10) { e.textContent = "10 അക്ക മൊബൈൽ നമ്പർ നൽകൂ"; return; }
      if (!/^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/.test(g)) { e.textContent = "ശരിയായ Gmail ID നൽകൂ"; return; }
      e.textContent = ""; $("zb").disabled = true;
      api({ action: "request", gmail: g }).then(function (j) {
        if (!j.ok) { $("zb").disabled = false; e.textContent = j._s === 429 ? "പല തവണ ശ്രമിച്ചു. അല്പം കഴിഞ്ഞ് നോക്കൂ" : "Gmail ID ശരിയല്ല"; return; }
        try { var b = new URLSearchParams(); b.append("form", "admin_request"); b.append("name", n); b.append("mobile", m); b.append("gmail", g); fetch(SHEET, { method: "POST", mode: "no-cors", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: b.toString() }).catch(function () {}); } catch (x) {}
        loginScreen(g, "അപേക്ഷ അയച്ചു ✅ ZEST അഡ്മിൻ അംഗീകരിച്ച ശേഷം ലഭിക്കുന്ന ID യും പാസ്‌വേഡും താഴെ നൽകൂ.");
      }).catch(function () { $("zb").disabled = false; e.textContent = "ഇന്റർനെറ്റ് കണക്ഷൻ പരിശോധിക്കൂ"; });
    };
  }
  function loginScreen(g, note, mode) {
    var su = mode === "super";
    var r = box();
    r.innerHTML = head("ലോഗിൻ") + '<div class="cd"><div class="tb"><button type="button" class="on" id="ta">Admin</button><button type="button" id="tsu">Super admin</button></div>' + (note ? '<p class="ok">' + note + '</p>' : '') + '<label>' + (su ? "Super admin" : "") + ' User ID (Gmail)</label><input id="zg" type="email" inputmode="email" autocomplete="username" autocapitalize="off" placeholder="name@gmail.com" value="' + esc(g || "") + '"><label>പാസ്‌വേഡ്</label><div class="pw"><input id="zp" type="password" autocomplete="current-password" placeholder="പാസ്‌വേഡ്"><button type="button" id="zs">കാണുക</button></div><p class="er" id="zr"></p><button class="go" id="zb" type="button">ലോഗിൻ</button><button class="ln" id="zl" type="button">← അപേക്ഷാ പേജ്</button>' + (su ? '<button class="ln" id="zsu" type="button">ആദ്യമായി ലോഗിൻ? സെറ്റപ്പ് കോഡ് ഉപയോഗിക്കൂ</button>' : '') + '</div><p class="nt">ഈ പാസ്‌വേഡ് ഒരു ഫോണിൽ മാത്രമേ പ്രവർത്തിക്കൂ.</p><div class="pad"></div>';
    var $ = function (i) { return r.querySelector("#" + i); };
    $("zl").onclick = reqScreen; $("ta").onclick = function () { loginScreen($("zg").value.trim(), null, "admin"); }; $("tsu").onclick = function () { loginScreen($("zg").value.trim(), null, "super"); }; if (su) $("zsu").onclick = function () { setupScreen($("zg").value.trim()); };
    $("zs").onclick = function () { var p = $("zp"); p.type = p.type === "password" ? "text" : "password"; $("zs").textContent = p.type === "password" ? "കാണുക" : "മറയ്ക്കുക"; };
    function go() {
      var gm = $("zg").value.trim().toLowerCase(), pw = $("zp").value, e = $("zr");
      if (!gm || !pw) { e.textContent = "ID യും പാസ്‌വേഡും നൽകൂ"; return; }
      e.textContent = ""; $("zb").disabled = true;
      api({ action: "staff_login", gmail: gm, password: pw, dev: dev() }).then(function (j) {
        $("zb").disabled = false;
        if (j.token && su && j.role !== "owner") { e.textContent = "ഈ ID Super admin അല്ല. Admin ടാബ് ഉപയോഗിക്കൂ"; return; }
        if (j.token) { ls(K, j.token); ls("zestAdminRole", j.role || "admin"); boot(); return; }
        e.textContent = j.error === "device" ? "ഈ പാസ്‌വേഡ് മറ്റൊരു ഫോണിൽ ഉപയോഗിച്ചിട്ടുണ്ട്. ZEST അഡ്മിനെ അറിയിക്കൂ." : j._s === 429 ? "പല തവണ തെറ്റി. 15 മിനിറ്റ് കഴിഞ്ഞ് ശ്രമിക്കൂ" : "ID അല്ലെങ്കിൽ പാസ്‌വേഡ് തെറ്റാണ്, അല്ലെങ്കിൽ ഇതുവരെ അംഗീകരിച്ചിട്ടില്ല";
      }).catch(function () { $("zb").disabled = false; e.textContent = "ഇന്റർനെറ്റ് കണക്ഷൻ പരിശോധിക്കൂ"; });
    }
    $("zb").onclick = go; $("zp").addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
  }

  function setupScreen(g) {
    var r = box();
    r.innerHTML = head("ആദ്യമായി ലോഗിൻ") + '<div class="cd"><label>User ID (Gmail)</label><input id="zg" type="email" inputmode="email" autocomplete="username" autocapitalize="off" placeholder="name@gmail.com" value="' + esc(g || "") + '"><label>സെറ്റപ്പ് കോഡ്</label><input id="zc" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="ലഭിച്ച കോഡ്"><label>പുതിയ പാസ്‌വേഡ് (8+ അക്ഷരം)</label><div class="pw"><input id="zp" type="password" autocomplete="new-password" placeholder="നിങ്ങളുടെ സ്വന്തം പാസ്‌വേഡ്"><button type="button" id="zs">കാണുക</button></div><p class="er" id="zr"></p><button class="go" id="zb" type="button">പാസ്‌വേഡ് സെറ്റ് ചെയ്ത് ലോഗിൻ</button><button class="ln" id="zl" type="button">← ലോഗിൻ</button></div><p class="nt">സെറ്റപ്പ് കോഡ് ഒരു തവണ മാത്രം ഉപയോഗിക്കാം, 30 മിനിറ്റ് മാത്രമേ ഉണ്ടാകൂ. ഈ ഫോണിൽ മാത്രമേ ഈ അക്കൗണ്ട് പ്രവർത്തിക്കൂ.</p><div class="pad"></div>';
    var $ = function (i) { return r.querySelector("#" + i); };
    $("zl").onclick = function () { loginScreen($("zg").value.trim()); };
    $("zs").onclick = function () { var p = $("zp"); p.type = p.type === "password" ? "text" : "password"; $("zs").textContent = p.type === "password" ? "കാണുക" : "മറയ്ക്കുക"; };
    $("zb").onclick = function () {
      var gm = $("zg").value.trim().toLowerCase(), cd = $("zc").value.trim(), pw = $("zp").value, e = $("zr");
      if (!gm || !cd) { e.textContent = "ID യും സെറ്റപ്പ് കോഡും നൽകൂ"; return; }
      if (pw.length < 8) { e.textContent = "പാസ്‌വേഡിന് കുറഞ്ഞത് 8 അക്ഷരം വേണം"; return; }
      e.textContent = ""; $("zb").disabled = true;
      api({ action: "setup", gmail: gm, code: cd, password: pw, dev: dev() }).then(function (j) {
        $("zb").disabled = false;
        if (j.token) { ls(K, j.token); ls("zestAdminRole", j.role || "admin"); boot(); return; }
        e.textContent = j._s === 429 ? "പല തവണ തെറ്റി. 15 മിനിറ്റ് കഴിഞ്ഞ് ശ്രമിക്കൂ" : "കോഡ് തെറ്റാണ് അല്ലെങ്കിൽ സമയം കഴിഞ്ഞു";
      }).catch(function () { $("zb").disabled = false; e.textContent = "ഇന്റർനെറ്റ് കണക്ഷൻ പരിശോധിക്കൂ"; });
    };
  }

  /* ---------- owner: Admins page ---------- */
  var us;
  function pwGen() { var A = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789", a = new Uint8Array(10), s = ""; crypto.getRandomValues(a); for (var i = 0; i < 10; i++) s += A[a[i] % A.length]; return s; }
  function usersPage() {
    if (us) us.remove(); us = document.createElement("div"); us.id = "zus"; us.setAttribute("data-noi18n", ""); document.body.appendChild(us);
    us.innerHTML = '<div class="mh"><button class="bk" type="button" aria-label="Back">←</button><h2>അഡ്മിൻമാർ</h2><p>അപേക്ഷകളും പാസ്‌വേഡുകളും</p></div><p class="nt">അപേക്ഷകരുടെ പേരും മൊബൈൽ നമ്പറും ZEST FORMS Sheet-ലെ "admin_request" ടാബിൽ കാണാം.</p><div id="zul"><p class="em">ലോഡ് ചെയ്യുന്നു…</p></div><div style="height:40px"></div>';
    us.querySelector(".bk").onclick = function () { us.remove(); us = null; };
    function load() {
      api({ action: "users_list" }).then(function (j) {
        var L = us && us.querySelector("#zul"); if (!L) return;
        var it = j.items || []; if (!it.length) { L.innerHTML = '<p class="em">ഇതുവരെ അപേക്ഷകൾ ഒന്നുമില്ല</p>'; return; }
        L.innerHTML = it.map(function (u, n) {
          var rl = u.role === "owner" ? '<em class="o">ഉടമ</em>' : ''; var st = u.status === "active" ? '<em class="a">സജീവം</em>' : u.status === "revoked" ? '<em class="r">ഒഴിവാക്കി</em>' : '<em class="p">അപേക്ഷ</em>';
          var sub = u.status === "active" ? (u.bound ? "📱 ഒരു ഫോണിൽ ബന്ധിപ്പിച്ചു" : "ഇതുവരെ ലോഗിൻ ചെയ്തിട്ടില്ല") : "";
          var ac = u.me ? '<button disabled style="opacity:.6">ഇത് നിങ്ങളാണ്</button>' : u.status === "active" ? '<button data-a="pw">പാസ്‌വേഡ് മാറ്റുക</button>' + (u.bound ? '<button data-a="rd">ഫോൺ റീസെറ്റ്</button>' : '') + (u.role === "owner" ? '<button data-a="ro">ഉടമ സ്ഥാനം മാറ്റുക</button>' : '<button data-a="ro">ഉടമയാക്കുക</button>') + '<button class="rd" data-a="rv">ഒഴിവാക്കുക</button>'
            : '<button data-a="pw">' + (u.status === "revoked" ? "വീണ്ടും അനുവദിക്കുക" : "അംഗീകരിച്ച് പാസ്‌വേഡ് നൽകുക") + '</button><button class="rd" data-a="dl">ഡിലീറ്റ്</button>';
          return '<div class="it" data-n="' + n + '"><div class="ih"><b>' + esc(u.gmail) + '</b>' + st + '</div>' + (sub ? '<p class="sb">' + sub + '</p>' : '') + '<div class="ia">' + ac + '</div><div class="pn-w"></div></div>';
        }).join("");
        [].forEach.call(L.querySelectorAll(".it"), function (card) {
          var u = it[+card.dataset.n];
          [].forEach.call(card.querySelectorAll("[data-a]"), function (b) { b.onclick = function () { act(card, u, b.dataset.a); }; });
        });
      }).catch(function () { var L = us && us.querySelector("#zul"); if (L) L.innerHTML = '<p class="em">ഇന്റർനെറ്റ് കണക്ഷൻ പരിശോധിക്കൂ</p>'; });
    }
    function act(card, u, a) {
      var W = card.querySelector(".pn-w");
      if (a === "pw") {
        var p = pwGen();
        W.innerHTML = '<div class="pn"><input value="' + p + '" id="pp" autocapitalize="off" spellcheck="false"><div class="ia"><button type="button" data-x="gen">പുതിയത്</button><button type="button" class="g" data-x="save">സേവ് ചെയ്യുക</button></div></div>';
        var inp = W.querySelector("#pp");
        W.querySelector('[data-x="gen"]').onclick = function () { inp.value = pwGen(); };
        W.querySelector('[data-x="save"]').onclick = function () {
          var pw = inp.value.trim(); if (pw.length < 8) { inp.style.borderColor = "#c4213f"; return; }
          api({ action: "user_approve", gmail: u.gmail, password: pw }).then(function (j) {
            if (!j.ok) { W.querySelector(".pn").insertAdjacentHTML("beforeend", '<p class="sb" style="color:#c4213f">സേവ് ആയില്ല, വീണ്ടും ശ്രമിക്കൂ</p>'); return; }
            var msg = "ZEST Admin ലോഗിൻ\nUser ID: " + u.gmail + "\nPassword: " + pw + "\n(ഈ പാസ്‌വേഡ് ഒരു ഫോണിൽ മാത്രമേ പ്രവർത്തിക്കൂ. മറ്റാർക്കും കൊടുക്കരുത്.)\nApp: " + location.origin + "/zest-admin-r01pm/";
            W.innerHTML = '<div class="pn"><p class="sb" style="color:#138a52;font-weight:800">സേവ് ചെയ്തു ✅ ഇത് ഇപ്പോൾ മാത്രമേ കാണിക്കൂ:</p><p style="margin:8px 0;font:800 15px ui-monospace,monospace;word-break:break-all">' + esc(u.gmail) + '<br>' + esc(pw) + '</p><div class="ia"><button type="button" class="g" data-x="wa">WhatsApp-ൽ അയക്കാം</button><button type="button" data-x="cp">കോപ്പി</button><button type="button" data-x="dn">ശരി, കഴിഞ്ഞു</button></div></div>';
            W.querySelector('[data-x="wa"]').onclick = function () { window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank"); };
            W.querySelector('[data-x="cp"]').onclick = function (ev) { try { navigator.clipboard.writeText(msg); ev.target.textContent = "കോപ്പി ചെയ്തു"; } catch (x) {} };
            W.querySelector('[data-x="dn"]').onclick = load;
          });
        };
      } else if (a === "rd") { api({ action: "user_reset_device", gmail: u.gmail }).then(load); }
      else if (a === "ro") { var mk = u.role !== "owner"; if (confirm(mk ? u.gmail + " നെ ഉടമയാക്കട്ടെ? ഉടമകൾക്ക് മറ്റുള്ളവരെ ചേർക്കാനും ഒഴിവാക്കാനും കഴിയും." : u.gmail + " ന്റെ ഉടമ സ്ഥാനം മാറ്റി സാധാരണ അഡ്മിൻ ആക്കട്ടെ?")) api({ action: "user_role", gmail: u.gmail, role: mk ? "owner" : "admin" }).then(load); }
      else if (a === "rv") { if (confirm(u.gmail + " ഒഴിവാക്കട്ടെ? ഉടൻ തന്നെ ലോഗൗട്ട് ആകും.")) api({ action: "user_revoke", gmail: u.gmail }).then(load); }
      else if (a === "dl") { if (confirm(u.gmail + " ഡിലീറ്റ് ചെയ്യട്ടെ?")) api({ action: "user_delete", gmail: u.gmail }).then(load); }
    }
    load();
  }

  /* ---------- boot ---------- */
  function loadAdmin(cb) { if (window.ZestAdmin) return cb(); var s = document.createElement("script"); s.src = "/zest-admin-r01pm/admin.js?v=13"; s.onload = cb; document.head.appendChild(s); }
  function start(pin) { if (root) { root.remove(); root = null; } loadAdmin(function () { pin ? ZestAdmin.login() : ZestAdmin.open(); }); }
  function boot() {
    if (root) { root.remove(); root = null; }
    if (tokOk()) loadAdmin(function () { ZestAdmin.open(); });
    else reqScreen();
  }
  window.ZestStart = { show: function () { var a = document.getElementById("zadm"); if (a) a.remove(); var p = document.querySelector(".zap-bg,.zap"); [].forEach.call(document.querySelectorAll(".zap-bg,.zap"), function (x) { x.remove(); }); ls(K, null); ls("zestAdminRole", null); reqScreen(); }, users: usersPage, owner: isOwner };
  boot();
})();
