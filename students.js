/* ZEST Students Corner – Revision Planner v2 (data stays on this phone) */
(function () {
  if (window.ZestRev) return;
  function KEYF() { return window.ZestPK ? ZestPK("zestRevPlan") : "zestRevPlan"; }
  var DAY = 864e5;
  function load() { try { return mig(JSON.parse(localStorage.getItem(KEYF()) || "null")); } catch (e) { return null; } }
  function save(p) { try { localStorage.setItem(KEYF(), JSON.stringify(p)); } catch (e) {} }
  function d0(d) { var x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
  function iso(d) { d = new Date(d); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function parse(s) { var a = String(s).split("-"); return new Date(+a[0], a[1] - 1, +a[2]); }
  function add(k, n) { return iso(new Date(parse(k).getTime() + n * DAY + 3 * 36e5)); }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var MS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var WD = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  var DN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], DNS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var E_ = { MS: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], MF: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], DN: DN.slice(), DS: DNS.slice(), WD: ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"] };
  var M_ = { MS: ["ജനു", "ഫെബ്രു", "മാർ", "ഏപ്രി", "മേയ്", "ജൂൺ", "ജൂലൈ", "ഓഗ", "സെപ്", "ഒക്ടോ", "നവം", "ഡിസം"], MF: ["ജനുവരി", "ഫെബ്രുവരി", "മാർച്ച്", "ഏപ്രിൽ", "മേയ്", "ജൂൺ", "ജൂലൈ", "ഓഗസ്റ്റ്", "സെപ്റ്റംബർ", "ഒക്ടോബർ", "നവംബർ", "ഡിസംബർ"], DN: ["ഞായർ", "തിങ്കൾ", "ചൊവ്വ", "ബുധൻ", "വ്യാഴം", "വെള്ളി", "ശനി"], DS: ["ഞായർ", "തിങ്കൾ", "ചൊവ്വ", "ബുധൻ", "വ്യാഴം", "വെള്ളി", "ശനി"], WD: ["ഞായർ", "തിങ്കൾ", "ചൊവ്വ", "ബുധൻ", "വ്യാഴം", "വെള്ളി", "ശനി"] };
  function setL() { var L = (window.ZestSec && !ZestSec.get()) ? M_ : E_; MS = L.MS; MFULL = L.MF; DN = L.DN; DNS = L.DS; WD = L.WD; }
  var COL = ["#f2a516", "#25b46a", "#1380b8", "#8e6be8", "#e8344e", "#0b5d8f", "#c2185b", "#00897b"];
  function fmt(d) { d = new Date(d); return d.getDate() + " " + MS[d.getMonth()]; }
  function fmtW(k) { var d = parse(k); return DNS[d.getDay()] + ", " + fmt(d); }
  function todayK() { return iso(new Date()); }
  function dd(a, b) { return Math.round((parse(b) - parse(a)) / DAY); }

  /* old plans (one exam date, hard list) → v2 (date per subject, important + tough) */
  function mig(p) {
    if (!p) return p;
    if (p.v !== 2) {
      p.v = 2;
      p.subjects = (p.subjects || []).map(function (s) { return { name: s.name, n: s.n, date: s.date || p.date, imp: s.imp || [], hard: s.hard || [] }; });
    }
    p.done = p.done || {}; p.part = p.part || {}; p.skip = p.skip || {}; p.pull = p.pull || {}; p.notes = p.notes || [];
    return p;
  }
  function stuName() { try { var d = JSON.parse(localStorage.getItem("zestProfiles") || "null"); if (d && d.list) { var c = d.list.filter(function (x) { return x.id === d.cur; })[0]; if (c && c.n) return c.n; } } catch (e) {} return ""; }

  /* ---------- planning ---------- */
  function allItems(p) {
    var out = [];
    p.subjects.forEach(function (s, si) { for (var c = 1; c <= s.n; c++) out.push({ id: si + "-" + c, s: si, c: c, u: s.hard.indexOf(c) >= 0 ? 2 : 1, imp: s.imp.indexOf(c) >= 0, hard: s.hard.indexOf(c) >= 0 }); });
    return out;
  }
  function revDay(s) { return add(s.date, -1); }
  /* day-by-day plan from today: each subject must finish before the day before its own exam (that day = revision) */
  function schedule(p) {
    var tk = todayK(), items = allItems(p), map = {}, over = false;
    var pend = {};
    items.forEach(function (it) {
      if (p.done[it.id]) return;
      if (p.subjects[it.s].date <= tk) return;
      var u = p.part[it.id] ? 1 : it.u;
      (pend[it.s] = pend[it.s] || []).push({ it: it, u: u, rest: !!p.part[it.id] });
    });
    var last = p.subjects.reduce(function (m, s) { return s.date > m ? s.date : m; }, tk);
    function studyDaysLeft(si, from) { var s = p.subjects[si], n = 0; for (var k = from; k < revDay(s); k = add(k, 1)) if (p.off !== parse(k).getDay() && !isRev(k)) n++; return n; }
    function isRev(k) { return p.subjects.some(function (s) { return revDay(s) === k && s.date > tk; }); }
    function isExam(k) { return p.subjects.filter(function (s) { return s.date === k; }); }
    for (var k = tk; k < last; k = add(k, 1)) {
      var day = map[k] = { items: [], rev: [], exam: isExam(k), off: false };
      p.subjects.forEach(function (s, si) { if (revDay(s) === k && s.date > tk) day.rev.push(si); });
      if (day.rev.length) continue;
      if (p.off === parse(k).getDay()) { day.off = true; continue; }
      var cap = p.hours;
      if (k === tk) {
        items.forEach(function (it) { if (p.done[it.id] === tk) cap -= p.part[it.id] ? 1 : it.u; else if (p.part[it.id] && p.part[it.id].d === tk) cap -= 0.5; });
        (p.pull[tk] || []).forEach(function (id) {
          Object.keys(pend).forEach(function (si) { pend[si] = pend[si].filter(function (x) { if (x.it.id === id) { day.items.push(x); cap -= x.u; return false; } return true; }); });
        });
      }
      var guard = 0;
      while (cap > 0 && guard++ < 50) {
        var best = -1, bu = -1;
        Object.keys(pend).forEach(function (si) {
          if (!pend[si].length || revDay(p.subjects[si]) <= k) return;
          var q = pend[si].filter(function (x) { return !(k === tk && (p.skip[x.it.id] === tk || (p.part[x.it.id] && p.part[x.it.id].d === tk))); });
          if (!q.length) return;
          var units = pend[si].reduce(function (a, x) { return a + x.u; }, 0), dl = Math.max(1, studyDaysLeft(+si, k));
          var urg = units / dl;
          if (urg > bu) { bu = urg; best = si; }
        });
        if (best < 0) break;
        var idx = pend[best].findIndex(function (x) { return !(k === tk && (p.skip[x.it.id] === tk || (p.part[x.it.id] && p.part[x.it.id].d === tk))); });
        var x = pend[best].splice(idx, 1)[0];
        day.items.push(x); cap -= x.u;
      }
    }
    /* anything that did not fit: squeeze into the last study day before that subject's revision */
    Object.keys(pend).forEach(function (si) {
      pend[si].forEach(function (x) {
        over = true;
        var k = add(revDay(p.subjects[si]), -1); if (k < tk) k = tk;
        (map[k] = map[k] || { items: [], rev: [], exam: [], off: false }).items.push(x);
      });
    });
    return { map: map, over: over };
  }
  function streak(p) {
    var days = {}; Object.keys(p.done).forEach(function (id) { days[p.done[id]] = 1; }); Object.keys(p.part).forEach(function (id) { days[p.part[id].d] = 1; });
    var k = todayK(), n = 0; if (!days[k]) k = add(k, -1);
    while (days[k] || (p.off === parse(k).getDay() && n)) { if (days[k]) n++; k = add(k, -1); if (n > 400) break; }
    return n;
  }

  /* ---------- UI ---------- */
  var css = document.createElement("style");
  css.textContent = '.zrv{position:fixed;inset:0;z-index:2147483646;background:#f2f7fb;overflow:auto;font-family:Inter,"Noto Sans Malayalam",sans-serif;color:#1c2a32;transform:translateY(100%);transition:transform .3s ease}.zrv.on{transform:none}.zrv *{box-sizing:border-box}.zrv .hd.zhx{position:relative;display:block;padding:34px 22px 24px;background:linear-gradient(160deg,#0b3d5c,#1380b8 65%,#3fa7d6);color:#fff;border-radius:0 0 28px 28px;text-align:center;overflow:hidden;box-shadow:none}.zrv .hd.zhx::after{content:"";position:absolute;right:-50px;top:-50px;width:170px;height:170px;border-radius:50%;background:rgba(255,255,255,.08)}.zrv .hd.zhx .zhimg{position:relative;z-index:1;display:block;width:86%;max-width:360px;height:auto;aspect-ratio:780/320;margin:30px auto 0;border-radius:20px;box-shadow:0 10px 24px rgba(0,0,0,.25);border:3px solid rgba(255,255,255,.6);background:#e6f3fb}.zrv .hd.zhx h2{margin:12px 0 4px;font:800 22px Inter,"Noto Sans Malayalam",sans-serif;color:#fff}.zrv .hd.zhx p{margin:0;font:600 12.5px Inter,"Noto Sans Malayalam",sans-serif;color:#cfe6f5}.zrv .hd.zhx .zx{position:absolute;right:14px;top:14px;z-index:2;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:#fff;font:700 17px Inter,sans-serif;cursor:pointer}.zrv .hd.zhx .zsecx{position:absolute;left:16px;top:18px;z-index:3;margin:0;width:auto;height:auto;border-radius:10px;background:#e3f2fb;color:#0b5d8f;font:800 11.5px/1 Inter,sans-serif;box-shadow:0 2px 6px rgba(0,0,0,.12)}.zrv .hd{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;padding:14px 16px;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.05)}.zrv .hd b{font:800 18px Inter,sans-serif;color:#0b5d8f}.zrv .hd button{width:36px;height:36px;border-radius:50%;border:0;background:#eef3f6;font:700 17px Inter;color:#3c4d57;cursor:pointer}.zrv .wrap{max-width:30rem;margin:0 auto;padding:6px 0 40px}.zrv .bx{margin:14px;padding:14px;border-radius:18px;background:#fff;border:1px solid #d7e8f2}.zrv h5{margin:0 0 10px;font:800 13px Inter,sans-serif;color:#0b3d5c}.zrv label{display:block;font:800 10px Inter,sans-serif;letter-spacing:.06em;color:#6a8796;margin:8px 0 5px}.zrv input{width:100%;padding:11px 12px;border-radius:12px;border:1.5px solid #cfe3ef;font:700 14px Inter,sans-serif;color:#1c2a32;background:#fff}.zrv input:focus{outline:none;border-color:#1380b8}.zrv .row{display:flex;gap:8px}.zrv .row>*{flex:1}.zrv .sub{padding:10px;border-radius:14px;background:#f6fafd;border:1px solid #e1edf4;margin-bottom:8px;position:relative}.zrv .sub .x{position:absolute;top:6px;right:8px;border:0;background:none;font:800 16px Inter;color:#9db8c8;cursor:pointer}.zrv .add{width:100%;padding:11px;border-radius:12px;border:2px dashed #9ec9e2;background:none;font:800 13px Inter,sans-serif;color:#1380b8;cursor:pointer}.zrv .ch{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.zrv .ch button{min-width:0;padding:11px 2px;border-radius:12px;border:1.5px solid #cfe3ef;background:#fff;font:800 12px Inter,sans-serif;color:#3c4d57;cursor:pointer}.zrv .ch button.on{border-color:#1380b8;background:#eef6fb;color:#0b5d8f}.zrv .own{display:flex;align-items:center;gap:2px;min-width:0;padding:0;border-radius:12px;border:1.5px solid #cfe3ef;background:#fff}.zrv .own.on{border-color:#1380b8;background:#eef6fb}.zrv .own input,.zrv .own select{flex:1;min-width:0;width:100%;border:0;background:transparent;padding:10px 0 10px 9px;font:800 12px Inter,sans-serif;text-align:center;color:#1c2a32;-webkit-appearance:none;appearance:none}.zrv .own input:focus,.zrv .own select:focus{outline:none}.zrv .own span{padding-right:8px;font:800 10.5px Inter,sans-serif;color:#6a8796;white-space:nowrap}.zrv .go{display:block;width:calc(100% - 28px);margin:14px;padding:14px;border:0;border-radius:14px;background:linear-gradient(135deg,#0a70a8,#3fa7d6);color:#fff;font:800 15px Inter,sans-serif;cursor:pointer}.zrv .err{margin:0 14px;color:#c0392b;font:700 12px Inter,sans-serif}.zrv .big{margin:14px;padding:16px;border-radius:20px;background:linear-gradient(155deg,#1380b8,#0b3d5c);color:#fff}.zrv .big .k{font:800 10.5px Inter,sans-serif;letter-spacing:.06em;color:#bfe3f5}.zrv .big .v{font:900 30px/1.1 Inter,sans-serif;margin-top:6px}.zrv .big .v small{font:700 13px Inter,sans-serif;color:#d8eefa}.zrv .big .g{display:flex;gap:8px;margin-top:12px}.zrv .big .g div{flex:1;padding:9px 4px;border-radius:12px;background:rgba(255,255,255,.14);text-align:center}.zrv .big .g b{display:block;font:900 17px Inter,sans-serif}.zrv .big .g span{font:700 9.5px Inter,sans-serif;color:#d8eefa}.zrv .sec{margin:16px 16px 4px;font:800 14px Inter,sans-serif;color:#0b3d5c}.zrv .task{display:flex;align-items:center;gap:11px;margin:8px 14px;padding:12px;border-radius:14px;background:#fff;border:1px solid #d7e8f2;cursor:pointer}.zrv .task .ck{width:26px;height:26px;border-radius:8px;border:2px solid #9db8c8;flex:none;display:grid;place-items:center;font:900 14px Inter;color:#fff}.zrv .task.done .ck{background:#25b46a;border-color:#25b46a}.zrv .task.done b{text-decoration:line-through;color:#8a9ba5}.zrv .task b{display:block;font:800 14px Inter,sans-serif}.zrv .task small{font:600 11px Inter,sans-serif;color:#6a8796}.zrv .task .tg{margin-left:auto;padding:4px 8px;border-radius:999px;background:#fff4dc;color:#8a5a00;font:800 9.5px Inter,sans-serif;white-space:nowrap}.zrv .dot{width:8px;align-self:stretch;border-radius:4px;flex:none}.zrv .note{margin:12px 14px;padding:11px 12px;border-radius:14px;font:700 12px/1.45 Inter,sans-serif}.zrv .note.w{background:#fff8e8;border:1px solid #f6dca0;color:#7a5200}.zrv .note.g{background:#e6f7ee;border:1px solid #9fdcb8;color:#16653a}.zrv .wk{margin:6px 14px;display:grid;grid-template-columns:repeat(7,1fr);gap:5px}.zrv .wk div{padding:7px 0;border-radius:10px;background:#fff;border:1px solid #d7e8f2;text-align:center;font:800 9.5px Inter,sans-serif;color:#52636d}.zrv .wk div b{display:block;font:900 13px Inter,sans-serif;color:#1c2a32}.zrv .wk .ok{background:#e6f7ee;border-color:#9fdcb8}.zrv .wk .mis{background:#fdecee;border-color:#f3b5be}.zrv .wk .td{background:#1380b8;border-color:#1380b8;color:#fff}.zrv .wk .td b{color:#fff}.zrv .wk .off{opacity:.45}.zrv .pg{margin:10px 14px;padding:12px 14px;border-radius:16px;background:#fff;border:1px solid #d7e8f2}.zrv .pg .r{display:flex;align-items:center;gap:10px;margin:7px 0;font:700 12px Inter,sans-serif}.zrv .pg .r span{width:90px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.zrv .pg .bb{flex:1;height:8px;border-radius:4px;background:#e6eef3;overflow:hidden}.zrv .pg .bb i{display:block;height:100%;border-radius:4px}.zrv .pg em{font-style:normal;width:38px;text-align:right;color:#0b5d8f;font-weight:800}.zrv .lnk{display:flex;gap:8px;margin:16px 14px}.zrv .lnk button{flex:1;padding:11px;border-radius:12px;border:0;background:#eaf4fa;font:800 12px Inter,sans-serif;color:#0b5d8f;cursor:pointer}.zrv .lnk button.rd{background:#fdecee;color:#c0392b}.zrv .up{margin:4px 14px;padding:10px 12px;border-radius:12px;background:#fff;border:1px solid #e1edf4;display:flex;justify-content:space-between;font:700 12px Inter,sans-serif;color:#3c4d57}.zrv .up b{color:#0b5d8f}' +
    '.zrv .rvh{position:relative;min-height:250px;border-radius:0 0 30px 30px;overflow:hidden;background:#dfeefa url(/img/photo/revision.webp?v=1) center/cover}.zrv .rvh:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,61,92,0) 0,rgba(11,61,92,.45) 35%,rgba(8,40,62,.95) 75%)}' +
    '.zrv .rvh .zx{position:absolute;top:14px;right:14px;z-index:2;width:38px;height:38px;border-radius:50%;border:0;background:rgba(11,61,92,.55);color:#fff;font:700 17px Inter,sans-serif;cursor:pointer}' +
    '.zrv .rvh .pf{position:absolute;top:14px;left:14px;z-index:2;display:flex;align-items:center;gap:8px;border:0;background:rgba(255,255,255,.92);border-radius:999px;padding:4px 12px 4px 4px;font:800 13px Inter,sans-serif;color:#0b3d5c;cursor:pointer}.zrv .rvh .pf i{font-style:normal;width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#1e90cf,#0b5d8f);color:#fff;display:grid;place-items:center;font-size:13px}' +
    '.zrv .rvh .in{position:relative;z-index:2;padding:118px 18px 16px;color:#fff}.zrv .rvh .hi{font:800 23px/1.25 Inter,"Noto Sans Malayalam",sans-serif}.zrv .rvh .ex{font:600 12.5px Inter,sans-serif;opacity:.92;margin-top:3px}' +
    '.zrv .rvh .ps{display:flex;gap:7px;margin-top:10px;flex-wrap:wrap}.zrv .rvh .ps span{background:rgba(255,255,255,.16);border-radius:12px;padding:6px 10px;font:700 11.5px Inter,sans-serif}.zrv .rvh .ps b{font-size:15px;margin-right:3px}' +
    '.zrv .rvh .pb{margin-top:10px;height:6px;border-radius:3px;background:rgba(255,255,255,.25)}.zrv .rvh .pb i{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#f5b301,#3fa7d6)}' +
    '.zrv .s2{margin:18px 16px 8px;font:800 12px Inter,sans-serif;letter-spacing:.06em;color:#5d707c;display:flex;justify-content:space-between}.zrv .s2 em{font-style:normal;color:#1380b8}' +
    '.zrv .tt{display:flex;gap:8px;margin:0 16px;overflow-x:auto;padding-bottom:2px}.zrv .tt div{flex:1 0 96px;background:#fff;border-radius:14px;padding:10px;border:1px solid #e3edf3}.zrv .tt .nx{border:2px solid #f0a500}.zrv .tt .ov{opacity:.5}.zrv .tt small{display:block;font:800 10px Inter,sans-serif;color:#7a8b96}.zrv .tt .nx small{color:#b26a00}.zrv .tt b{display:block;font:800 14px Inter,sans-serif;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.zrv .tt span{font:700 11px Inter,sans-serif;color:#7a8b96}' +
    '.zrv .rvcd{display:block;overflow:visible;margin:14px 16px 0;background:#fff;border-radius:22px;padding:16px;border:1px solid #e3edf3;box-shadow:0 10px 24px -16px rgba(11,61,92,.35)}' +
    '.zrv .rvfc{display:flex;flex-direction:row;gap:14px;align-items:center}.zrv .rg{flex:none;width:112px;height:112px;border-radius:50%;display:grid;place-items:center;border:0;cursor:pointer;padding:0}.zrv .rg div{width:92px;height:92px;border-radius:50%;background:#fff;display:grid;place-items:center;text-align:center;font:800 22px Inter,sans-serif;color:#0b3d5c}.zrv .rg small{display:block;font:700 9.5px Inter,sans-serif;color:#7a8b96;margin-top:2px}' +
    '.zrv .rvfc .i{flex:1;min-width:0}.zrv .lb{font:800 10.5px Inter,sans-serif;letter-spacing:.07em;color:#1380b8}.zrv .rvfc h3{margin:4px 0 2px;font:800 18px Inter,sans-serif;color:#0b2a3d}.zrv .sm{font:600 11.5px Inter,sans-serif;color:#7a8b96}' +
    '.zrv .fb{display:flex;gap:6px;margin-top:10px}.zrv .fb button{flex:1;padding:9px 0;border-radius:12px;border:0;font:800 12px Inter,sans-serif;cursor:pointer}.zrv .fb .d{background:#e6f6ee;color:#1f8f5f}.zrv .fb .p{background:#fff4e0;color:#b26a00}.zrv .fb .n{background:#eef3f6;color:#5d707c}' +
    '.zrv .th{display:flex;justify-content:space-between;font:800 15px Inter,sans-serif}.zrv .th span{color:#1380b8;font-size:13px}' +
    '.zrv .bar{display:flex;height:42px;border-radius:14px;overflow:hidden;margin-top:12px;background:#eef3f6}.zrv .bar div{display:flex;align-items:center;justify-content:center;font:800 11px Inter,sans-serif;color:#fff;white-space:nowrap;overflow:hidden;min-width:0}.zrv .bar .r{background:repeating-linear-gradient(45deg,#fff4e0 0 6px,#fdebc8 6px 12px);color:#b26a00}' +
    '.zrv .bl{display:flex;justify-content:space-between;font:700 10.5px Inter,sans-serif;color:#7a8b96;margin-top:6px}' +
    '.zrv .it{display:flex;align-items:center;gap:10px;margin-top:10px;padding:11px;border-radius:14px;background:#f8fbfd;border:1px solid #e3edf3;cursor:pointer}.zrv .it .dt{width:10px;height:10px;border-radius:50%;flex:none}.zrv .it b{flex:1;min-width:0;font:800 13.5px Inter,sans-serif}.zrv .it small{display:block;font:600 11.5px Inter,sans-serif;color:#7a8b96;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.zrv .tg2{display:flex;background:#eef3f6;border-radius:999px;padding:3px;flex:none}.zrv .tg2 span{padding:6px 9px;border-radius:999px;font:800 11px Inter,sans-serif;color:#7a8b96}.zrv .tg2 .o1{background:#1f8f5f;color:#fff}.zrv .tg2 .o2{background:#f0a500;color:#fff}' +
    '.zrv .sug{margin-top:12px;border-radius:16px;padding:12px;background:linear-gradient(135deg,#e6f5fd,#d3ebf9);border:1px dashed #1380b8;display:flex;align-items:center;gap:10px;cursor:pointer;width:100%;text-align:left;font-family:inherit}.zrv .sug b{flex:1;font:800 13px Inter,sans-serif;color:#0b3d5c}.zrv .sug small{display:block;font:600 11.5px Inter,sans-serif;color:#4a5f6c}.zrv .sug em{font-style:normal;font:800 22px Inter,sans-serif;color:#1380b8;width:40px;height:40px;border-radius:50%;background:#fff;display:grid;place-items:center;flex:none}' +
    '.zrv .nb{margin:14px 16px 0;display:flex;align-items:center;gap:12px;background:#fff;border-radius:18px;padding:12px 14px;border:1px solid #e3edf3;cursor:pointer;width:calc(100% - 32px);text-align:left;font-family:inherit}.zrv .nb .ic{width:40px;height:40px;border-radius:12px;background:#fff4e0;display:grid;place-items:center;font-size:20px;flex:none}.zrv .nb b{flex:1;font:800 14px Inter,sans-serif;color:#0b2a3d}.zrv .nb small{display:block;font:600 11.5px Inter,sans-serif;color:#7a8b96}.zrv .nb em{font-style:normal;font:800 12px Inter,sans-serif;color:#1380b8}' +
    '.zrv .flt{display:flex;gap:7px;margin:0 16px 4px;overflow-x:auto;padding-bottom:4px}.zrv .flt button{flex:none;padding:7px 12px;border-radius:999px;background:#fff;border:1px solid #e3edf3;font:800 12px Inter,sans-serif;color:#5d707c;cursor:pointer}.zrv .flt .on{background:#0b3d5c;color:#fff;border-color:#0b3d5c}' +
    '.zrv .rvcl{margin:0 16px}.zrv .rvcl .it{margin-top:7px;background:#fff}' +
    '.zrv .bg{font:800 10px Inter,sans-serif;padding:3px 7px;border-radius:999px;flex:none}.zrv .bg.ok{background:#e6f6ee;color:#1f8f5f}.zrv .bg.pt{background:#fff4e0;color:#b26a00}.zrv .bg.nd{background:#eef3f6;color:#7a8b96}' +
    '.zrv .days{display:flex;gap:8px;overflow-x:auto;margin:0 16px;padding-bottom:4px}.zrv .dc{flex:none;width:118px;background:#fff;border-radius:16px;padding:10px;border:1px solid #e3edf3}.zrv .dc.of{opacity:.55}.zrv .dc .w{font:800 11px Inter,sans-serif;color:#7a8b96}.zrv .dc .w b{font-size:18px;color:#0b2a3d;margin-left:4px}.zrv .dc .m{margin-top:8px;display:flex;flex-direction:column;gap:5px}.zrv .dc .m span{font:700 11.5px Inter,sans-serif;padding:5px 7px;border-radius:8px;background:#eef6fb;color:#0b5d8f}.zrv .dc .m .rs{background:#fff4e0;color:#8a5a00}.zrv .dc .m .rv{background:#efe9ff;color:#5b3fc4}.zrv .dc .m .xm{background:#fde8ec;color:#c8102e}.zrv .dc .m .of{background:#eef3f6;color:#5d707c}' +
    '.zrv .ovl{position:fixed;inset:0;z-index:5;background:rgba(11,42,61,.5);display:flex;align-items:flex-end}.zrv .sh{width:100%;max-height:92vh;overflow:auto;background:#fff;border-radius:26px 26px 0 0;padding:16px 18px 26px}.zrv .sh .gr{width:40px;height:5px;border-radius:3px;background:#d3e3ee;margin:0 auto 14px}.zrv .sh h3{margin:0;font:800 17px Inter,sans-serif}.zrv .sh p.q{margin:3px 0 14px;color:#7a8b96;font:600 12.5px Inter,sans-serif}' +
    '.zrv .op{display:flex;gap:12px;align-items:center;width:100%;padding:13px;border-radius:16px;border:1.5px solid #e3edf3;margin-bottom:10px;background:#fff;text-align:left;font:700 14px Inter,sans-serif;color:#0b2a3d;cursor:pointer}.zrv .op i{font-style:normal;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:16px;flex:none}.zrv .op small{display:block;font:600 11.5px Inter,sans-serif;color:#7a8b96}.zrv .op.on{border-color:#f0a500;background:#fffaf0}.zrv .op.on1{border-color:#1f8f5f;background:#f0faf4}' +
    '.zrv .sh textarea{width:100%;min-height:64px;padding:11px;border-radius:12px;border:1.5px solid #f0dcb0;font:600 13.5px Inter,"Noto Sans Malayalam",sans-serif;color:#0b2a3d;resize:vertical}.zrv .qc{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 12px}.zrv .qc button{padding:6px 10px;border-radius:999px;border:0;background:#fff4e0;color:#8a5a00;font:700 11.5px Inter,sans-serif;cursor:pointer}' +
    '.zrv .inb{margin:2px 0 12px;border:1.5px dashed #f0a500;border-radius:14px;padding:11px;background:#fffaf0}.zrv .inb div{font:800 12.5px Inter,sans-serif;color:#8a5a00;margin-bottom:6px}.zrv .inb textarea{border-color:#f0dcb0;min-height:52px}' +
    '.zrv .sv{display:block;width:100%;padding:13px;border-radius:999px;background:linear-gradient(135deg,#e6f5fd,#bfe3f6);color:#0b5d8f;font:800 15px Inter,sans-serif;border:1px solid #bfe3f6;cursor:pointer}' +
    '.zrv .ntb{display:flex;gap:8px;margin:14px 16px 0;overflow-x:auto}.zrv .ntb button{flex:none;padding:8px 14px;border-radius:999px;background:#fff;border:1px solid #e3edf3;font:800 12.5px Inter,sans-serif;color:#5d707c;cursor:pointer}.zrv .ntb .on{background:#0b3d5c;color:#fff;border-color:#0b3d5c}' +
    '.zrv .nch{margin:14px 16px 0}.zrv .nch h4{margin:0 0 8px;font:800 13px Inter,sans-serif;color:#5d707c;display:flex;align-items:center;gap:8px}.zrv .nt{position:relative;background:#fff;border-radius:16px;padding:12px 38px 12px 14px;margin-bottom:8px;border-left:4px solid #f0a500;font:600 13.5px/1.5 Inter,"Noto Sans Malayalam",sans-serif;box-shadow:0 4px 12px -8px rgba(11,61,92,.3);white-space:pre-wrap}.zrv .nt small{display:block;color:#9aa9b3;font-size:11px;font-weight:600;margin-top:4px}.zrv .nt button{position:absolute;right:8px;top:8px;border:0;background:none;color:#b8c7d1;font-size:15px;cursor:pointer}' +
    '.zrv .fab{position:fixed;right:18px;bottom:22px;z-index:3;padding:14px 18px;border:0;border-radius:999px;background:linear-gradient(135deg,#1e90cf,#0b5d8f);color:#fff;font:800 14px Inter,sans-serif;box-shadow:0 12px 24px -10px rgba(11,61,92,.6);cursor:pointer}' +
    '.zrv .nhd{background:linear-gradient(135deg,#0b3d5c,#1380b8);color:#fff;padding:18px 18px 16px;border-radius:0 0 26px 26px;display:flex;align-items:center;gap:10px}.zrv .nhd b{flex:1;font:800 17px Inter,sans-serif}.zrv .nhd small{display:block;font:600 12px Inter,sans-serif;opacity:.85}.zrv .nhd button{width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:#fff;font:700 16px Inter;cursor:pointer}' +
    '.zrv .chl{display:flex;flex-direction:column;gap:6px;margin-top:10px}.zrv .chr{display:flex;align-items:center;gap:6px;padding:7px 8px;border-radius:12px;background:#fff;border:1px solid #e3edf3}.zrv .chr .n{width:26px;height:26px;border-radius:8px;background:#e6f3fb;color:#0b5d8f;display:grid;place-items:center;font:800 12px Inter,sans-serif;flex:none}.zrv .chr b{flex:1;font:600 13px Inter,sans-serif;color:#33434d}' +
    '.zrv .tb2{padding:5px 9px;border-radius:999px;font:800 10.5px Inter,sans-serif;border:1.5px solid #e3edf3;color:#9aa9b3;background:#fff;cursor:pointer}.zrv .tb2.i.on{border-color:#1380b8;color:#0b5d8f;background:#e6f3fb}.zrv .tb2.h.on{border-color:#e0567a;color:#c8102e;background:#fde8ec}.zrv .lg2{margin-top:8px;font:600 11.5px Inter,sans-serif;color:#7a8b96}' +
'.zrv .wzh{position:relative;background:linear-gradient(160deg,#0b3d5c,#1380b8 70%,#3fa7d6);color:#fff;padding:20px 20px 26px;border-radius:0 0 30px 30px;overflow:hidden}.zrv .wzh::after{content:"";position:absolute;right:-40px;top:-40px;width:150px;height:150px;border-radius:50%;background:rgba(255,255,255,.08)}.zrv .wzx{position:absolute;right:14px;top:14px;z-index:2;width:30px;height:30px;border-radius:10px;border:1.5px solid rgba(255,255,255,.9);background:rgba(19,128,184,.6);color:#fff;font:800 14px/1 Inter,sans-serif;cursor:pointer}.zrv .wzs{font:700 12px Inter,sans-serif;color:#cfe6f5;letter-spacing:.05em;text-transform:uppercase}.zrv .wzs b{color:#fff}.zrv .wzp{display:flex;gap:6px;margin:10px 40px 14px 0}.zrv .wzp i{flex:1;height:5px;border-radius:3px;background:rgba(255,255,255,.25)}.zrv .wzp i.on{background:#f5b301}.zrv .wze{font-size:34px;line-height:1}.zrv .wzh h2{margin:8px 0 4px;font:800 21px/1.3 Inter,"Noto Sans Malayalam",sans-serif;color:#fff;position:relative;z-index:1}.zrv .wzh p{margin:0;font:600 12.5px Inter,"Noto Sans Malayalam",sans-serif;color:#cfe6f5;position:relative;z-index:1}' +
    '.zrv .wzc,.zrv .wzc2{margin:16px 16px 0}.zrv .wzc{background:#fff;border-radius:22px;padding:18px;border:1px solid #e3edf3;box-shadow:0 10px 24px -18px rgba(11,61,92,.4)}.zrv .wzc2{display:flex;flex-direction:column;gap:14px}.zrv label{display:block;font:800 10.5px Inter,sans-serif;letter-spacing:.06em;color:#7a8b96;margin:0 0 6px}.zrv .wzi,.zrv .sub input,.zrv .sub select,.zrv .wzc select,.zrv .own input{width:100%;padding:13px 14px;border-radius:14px;border:1.5px solid #dbe8f0;background:#f8fbfd;font:700 15px Inter,"Noto Sans Malayalam",sans-serif;color:#0b2a3d;outline:0}.zrv .wzi:focus,.zrv .sub input:focus{border-color:#1380b8;background:#fff}.zrv .wzq{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.zrv .wzq.sm{margin-top:10px}.zrv .wzq button{padding:8px 13px;border-radius:999px;border:1.5px solid #cfe3f0;background:#eef6fb;color:#0b5d8f;font:800 12.5px Inter,"Noto Sans Malayalam",sans-serif;cursor:pointer}.zrv .wzq.sm button{padding:6px 10px;font-size:11.5px;background:#fff}' +
    '.zrv .sub{position:relative;background:#fff;border-radius:22px;padding:16px;border:1px solid #e3edf3;border-left:6px solid var(--ac,#1380b8);box-shadow:0 10px 24px -18px rgba(11,61,92,.4)}.zrv .sbh{display:flex;align-items:center;gap:10px;margin-bottom:12px}.zrv .sbn{width:28px;height:28px;border-radius:9px;color:#fff;display:grid;place-items:center;font:800 13px Inter,sans-serif;flex:none}.zrv .sbt{flex:1;min-width:0;font:800 15px Inter,"Noto Sans Malayalam",sans-serif;color:#0b2a3d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.zrv .sub .x{width:28px;height:28px;border-radius:9px;border:0;background:#fde8ec;color:#c8102e;font:800 12px Inter;cursor:pointer}.zrv .row2{display:flex;gap:10px;margin-top:14px}.zrv .row2>div{flex:1;min-width:0}.zrv .row2 .s-d{min-width:0;padding:13px 8px;font-size:13.5px}.zrv .row2>div:first-child{flex:1.25}.zrv .stp{display:flex;align-items:center;gap:6px}.zrv .stp button{width:36px;height:46px;flex:none;border-radius:12px;border:1.5px solid #cfe3f0;background:#eef6fb;color:#0b5d8f;font:800 20px Inter;cursor:pointer}.zrv .stp input{text-align:center;padding:13px 2px;min-width:44px;flex:1;width:auto}.zrv .stp input::-webkit-inner-spin-button{display:none}.zrv .mk{margin-top:14px;border-top:1px dashed #dbe8f0;padding-top:12px}.zrv .mk summary{font:800 12px Inter,"Noto Sans Malayalam",sans-serif;color:#1380b8;cursor:pointer;list-style:none}.zrv .mk summary::-webkit-details-marker{display:none}.zrv .add{width:100%;padding:15px;border-radius:18px;border:2px dashed #9ccbe6;background:#f4fafe;color:#1380b8;font:800 14px Inter,"Noto Sans Malayalam",sans-serif;cursor:pointer}' +
    '.zrv .hg{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.zrv .hg button,.zrv .hg .own{display:flex;flex-direction:column;align-items:center;gap:2px;padding:14px 8px;border-radius:18px;border:2px solid #dbe8f0;background:#f8fbfd;font-family:Inter,sans-serif;cursor:pointer}.zrv .hg em{font-style:normal;font-size:26px}.zrv .hg b{font:800 18px Inter,sans-serif;color:#0b2a3d}.zrv .hg b span{font-size:12px;color:#7a8b96}.zrv .hg small{font:700 11.5px Inter,"Noto Sans Malayalam",sans-serif;color:#7a8b96}.zrv .hg .on{border-color:#1380b8;background:#e6f3fb;box-shadow:0 8px 18px -10px rgba(19,128,184,.7)}.zrv .hg .own{cursor:default}.zrv .hg .own input{text-align:center;padding:6px;font-size:18px;width:70px;font-weight:800}' +
    '.zrv .ch{display:flex;flex-wrap:wrap;gap:8px}.zrv .ch>button{flex:1 0 70px;padding:11px 6px;border-radius:14px;border:1.5px solid #dbe8f0;background:#f8fbfd;font:800 13px Inter,"Noto Sans Malayalam",sans-serif;color:#33434d;cursor:pointer}.zrv .ch>button.on{border-color:#1380b8;background:#e6f3fb;color:#0b5d8f}.zrv .own2{flex:1 0 100px}.zrv .own2.on select{border-color:#1380b8;background:#e6f3fb}.zrv .own2 select{padding:11px 8px;font-size:13px}' +
    '.zrv .sum h5{margin:0 0 12px;font:800 13px Inter,"Noto Sans Malayalam",sans-serif;color:#5d707c}.zrv .st3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center}.zrv .st3 div{background:linear-gradient(160deg,#e6f5fd,#d3ebf9);border-radius:16px;padding:12px 4px}.zrv .st3 b{display:block;font:800 26px Inter,sans-serif;color:#0b5d8f}.zrv .st3 small{display:block;margin-top:2px;font:700 10.5px/1.25 Inter,"Noto Sans Malayalam",sans-serif;color:#5d707c}' +
    '.zrv .err{margin:12px 16px 0;color:#c8102e;font:700 13px Inter,sans-serif;text-align:center;min-height:0}.zrv .wzb{position:sticky;bottom:0;display:flex;gap:10px;padding:14px 16px 20px;margin-top:10px;background:linear-gradient(180deg,rgba(242,247,251,0),#f2f7fb 35%)}.zrv .wzb button{padding:15px;border-radius:999px;font:800 15px Inter,"Noto Sans Malayalam",sans-serif;cursor:pointer;border:0}.zrv .nx2{flex:1;background:linear-gradient(135deg,#1e90cf,#0b5d8f);color:#fff;box-shadow:0 12px 22px -10px rgba(11,93,143,.7)}.zrv .bk2{flex:none;padding:15px 22px!important;background:#fff;border:1.5px solid #cfe3f0!important;color:#0b5d8f}' +
    '.zrv .done-all{margin:14px 16px 0;padding:16px;border-radius:20px;background:#e6f7ee;border:1px solid #9fdcb8;color:#16653a;font:700 13.5px/1.5 Inter,sans-serif;text-align:center}' +
    '.zrv .wzh2{padding:18px 16px 0}.zrv .wzr{display:flex;justify-content:space-between;align-items:center}.zrv .wzr .wzs{font:800 13px Inter,"Noto Sans Malayalam",sans-serif;color:#0b3d5c;letter-spacing:0;text-transform:none}.zrv .wzr .wzs b{color:#0b3d5c}.zrv .wzr .wzx{position:static;width:30px;height:30px;border-radius:10px;border:0;background:#fff;color:#0b3d5c;box-shadow:0 2px 8px rgba(11,61,92,.18)}.zrv .wzpath{display:flex;align-items:center;margin:14px 6px 0}.zrv .wzpath b{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font:800 14px Inter,sans-serif;background:#d4e6f3;color:#fff;flex:none}.zrv .wzpath b.on{background:linear-gradient(135deg,#1e90cf,#0b5d8f);box-shadow:0 4px 12px rgba(19,128,184,.45)}.zrv .wzpath b.done{background:#25b46a}.zrv .wzpath i{flex:1;height:5px;border-radius:5px;background:#d4e6f3;margin:0 4px}.zrv .wzpath i.on{background:linear-gradient(90deg,#25b46a,#1380b8)}.zrv .wzhero{position:relative;margin-top:16px;padding:18px;border-radius:24px;background:linear-gradient(135deg,#1380b8,#0b3d5c);color:#fff;overflow:hidden;display:flex;justify-content:space-between;align-items:flex-end;gap:8px}.zrv .wzhero::after{content:"";position:absolute;right:-30px;top:-30px;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.1)}.zrv .wzhero .wzt{position:relative;z-index:1;min-width:0}.zrv .wzhero h2{margin:0;font:800 20px/1.3 Inter,"Noto Sans Malayalam",sans-serif;color:#fff}.zrv .wzhero p{margin:5px 0 0;font:600 12.5px Inter,"Noto Sans Malayalam",sans-serif;color:#cfe6f5}.zrv .wzhero .wze{font-size:46px;line-height:1;flex:none;position:relative;z-index:1}' +
    '.zrv .wzq.ex{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:0}.zrv .wzq.ex button.qx{display:flex;align-items:center;gap:8px;padding:11px 10px;border-radius:18px;border:2.5px solid transparent;background:var(--tb,#eef6fb);color:#0b3d5c;font:800 13px Inter,"Noto Sans Malayalam",sans-serif;text-align:left}.zrv .wzq.ex button.qx i{font-style:normal;font-size:22px;width:38px;height:38px;border-radius:12px;background:#fff;display:grid;place-items:center;flex:none;box-shadow:0 3px 8px rgba(11,61,92,.1)}.zrv .wzq.ex button.qx.s{border-color:#1380b8;box-shadow:0 6px 14px -8px rgba(19,128,184,.8)}.zrv .wzq.ex button.qx:last-child:nth-child(odd){grid-column:1/-1}.zrv .wzc .wzi{border:2px dashed #b9d8ea;background:#f6fafd;font-size:13px;padding:13px 10px}.zrv .sub{background:color-mix(in srgb,var(--ac,#1380b8) 9%,#fff)}.zrv .hg button:nth-child(1){background:#e6f7ee}.zrv .hg button:nth-child(2){background:#fff4dc}.zrv .hg button:nth-child(3){background:#e6f3fb}.zrv .mk summary{display:flex;align-items:center;gap:8px;padding:12px 14px;border-radius:14px;border:1.5px solid #1380b8;background:#e6f3fb;color:#0b5d8f;box-shadow:0 3px 0 rgba(19,128,184,.25)}.zrv .mk summary::after{content:"\\25BE";margin-left:auto;font-size:18px;line-height:1;transition:transform .2s}.zrv .mk[open] summary::after{transform:rotate(180deg)}.zrv .mk{border-top:0;padding-top:4px}.zrv .chl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.zrv .chr{flex-direction:column;align-items:center;gap:6px;padding:8px 4px 9px;border-radius:14px}.zrv .chr b{flex:none;font-size:12.5px}.zrv .chr .tp{display:flex;gap:6px}.zrv .tb2{width:40px;height:38px;padding:0;font-size:19px;border-radius:12px;filter:grayscale(1);opacity:.5}.zrv .tb2.on{filter:none;opacity:1}.zrv .lg2.lgt{margin:0 0 8px;font-size:11.5px}.zrv .wzb{padding:8px 16px 14px;gap:8px}.zrv .wzb button{padding:0!important;height:50px}.zrv .bk2{flex:none;width:96px;font-size:14px!important}.zrv .nx2{height:50px;font-size:16px;box-shadow:0 12px 24px -10px rgba(11,93,143,.75)}';
  css.textContent += '.zrv .wzh2{padding:14px 16px 0}.zrv .wzr .wzs{font-size:12px}.zrv .wzr .wzx{width:28px;height:28px;border-radius:9px;font-size:13px}.zrv .wzpath{margin:10px 8px 0}.zrv .wzpath b{width:28px;height:28px;font-size:12px;background:#cfe3f0}.zrv .wzpath b.on{background:linear-gradient(135deg,#1e90cf,#0b5d8f);box-shadow:0 3px 9px rgba(19,128,184,.4)}.zrv .wzpath b.done{background:#0b5d8f}.zrv .wzpath i{height:4px;background:#cfe3f0}.zrv .wzpath i.on{background:#1380b8}' +
    '.zrv .wzhero{margin-top:12px;padding:14px 16px;border-radius:20px}.zrv .wzhero h2{font-size:17px;line-height:1.3}.zrv .wzhero p{font-size:11.5px}.zrv .wzhero .wze{font-size:36px}' +
    '.zrv .wzc,.zrv .wzc2{margin:12px 16px 0}.zrv .wzc{padding:14px;border-radius:20px}.zrv label{font-size:10px}' +
    '.zrv .wzq.ex button.qx{background:#eef6fb!important;border:2px solid #dbeaf4;font-size:12.5px;padding:9px;border-radius:16px}.zrv .wzq.ex button.qx i{width:32px;height:32px;font-size:18px;border-radius:10px;background:#fff}.zrv .wzq.ex button.qx.s{border-color:#1380b8;background:#e1f0fa!important}' +
    '.zrv .wzi,.zrv .sub input,.zrv .sub select,.zrv .wzc select,.zrv .own input{padding:11px 12px;font-size:14px;border-radius:12px}.zrv .wzc .wzi{font-size:12.5px}' +
    '.zrv .sub{--ac:#1380b8!important;background:#fff;border-radius:20px;padding:14px;border-left-width:5px}.zrv .sbn{background:linear-gradient(135deg,#1e90cf,#0b5d8f)!important;width:26px;height:26px;font-size:12px;border-radius:8px}.zrv .sbt{font-size:14px}.zrv .row2{margin-top:10px}.zrv .stp button{width:34px;height:42px;font-size:18px}.zrv .row2 .s-d{font-size:13px;padding:11px 8px}.zrv .add{padding:12px;font-size:13px;border-radius:16px}' +
    '.zrv .mk summary{padding:10px 12px;font-size:11.5px;border-radius:12px;box-shadow:none}.zrv .mk summary::after{font-size:15px}' +
    '.zrv .chr{background:#f6fafd;border:1px solid #dbeaf4}.zrv .chr b{font-size:12px;color:#0b3d5c}.zrv .tb2{width:36px;height:34px;font-size:16px;border-radius:10px}.zrv .tb2.i.on{border-color:#1380b8;background:#e1f0fa}.zrv .lg2.lgt{font-size:11px;line-height:1.4}' +
    '.zrv .hg button:nth-child(n),.zrv .hg .own{background:#eef6fb;border:2px solid #dbeaf4;padding:12px 8px}.zrv .hg .on{border-color:#1380b8;background:#e1f0fa!important}.zrv .hg b{font-size:17px}.zrv .hg em{font-size:22px}.zrv .hg small{font-size:11px}.zrv .ch>button{font-size:12.5px;padding:10px 6px}' +
    '.zrv .sum h5{font-size:12px}.zrv .st3 b{font-size:22px}.zrv .st3 small{font-size:10px}' +
    '.zrv .wzb{padding:8px 16px 14px}.zrv .wzb button{height:46px;font-size:14px}.zrv .nx2{height:46px;font-size:14px;box-shadow:0 8px 18px -8px rgba(11,93,143,.7)}.zrv .bk2{width:88px;font-size:13px!important}';
  css.textContent += '.zrv .mk{margin-top:12px;padding-top:0;border:0}.zrv .mk summary{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:14px;border:1.5px solid #cfe3f0;background:#f4faff;box-shadow:none;list-style:none}.zrv .mk[open] summary{border-color:#1380b8;background:#e8f3fb}.zrv .mk summary .mki{width:32px;height:32px;border-radius:10px;background:#fff;display:grid;place-items:center;font-size:17px;box-shadow:0 2px 6px rgba(11,61,92,.12);flex:none}.zrv .mk summary .mkt{display:flex;flex-direction:column;min-width:0;flex:1}.zrv .mk summary .mkt b{font:700 12px/1.3 Inter,"Noto Sans Malayalam",sans-serif;color:#0b3d5c}.zrv .mk summary .mkt small{font:600 10px Inter,"Noto Sans Malayalam",sans-serif;color:#7a8b96;margin-top:1px}.zrv .mk summary .mkc{display:flex;gap:4px}.zrv .mk summary .mkc i{font:800 10.5px Inter,sans-serif;font-style:normal;padding:3px 7px;border-radius:999px;background:#fff;color:#0b3d5c;border:1px solid #cfe3f0}.zrv .mk summary::after{content:"\\25BE";margin-left:2px;width:22px;height:22px;border-radius:50%;background:#1380b8;color:#fff;display:grid;place-items:center;font-size:13px;flex:none}' +
    '.zrv .mkl{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0 8px}.zrv .mkl span{padding:7px 9px;border-radius:12px;background:#f4faff;border:1px solid #dbeaf4;display:flex;flex-direction:column}.zrv .mkl span:last-child{background:#fff4f6;border-color:#f6d3da}.zrv .mkl b{font:800 11.5px Inter,"Noto Sans Malayalam",sans-serif;color:#0b3d5c}.zrv .mkl small{font:600 10px/1.3 Inter,"Noto Sans Malayalam",sans-serif;color:#6a8796;margin-top:1px}' +
    '.zrv .chl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:0}.zrv .chr{flex-direction:column;align-items:center;gap:5px;padding:7px 4px 8px;border-radius:14px;background:#fff;border:1.5px solid #dbeaf4;transition:background .15s,border-color .15s}.zrv .chr.hi{background:#e8f3fb;border-color:#1380b8}.zrv .chr.hh{background:#fff1f4;border-color:#e0567a}.zrv .chr.hi.hh{background:linear-gradient(135deg,#e8f3fb 50%,#fff1f4 50%);border-color:#8a5a9a}' +
    '.zrv .wzb{justify-content:center;gap:10px}.zrv .wzb button,.zrv .nx2,.zrv .bk2{flex:none!important;width:auto!important;height:auto!important;min-height:0!important;padding:5px 14px!important;font-size:10.5px!important;font-weight:800!important;border-radius:999px!important;box-shadow:none!important;gap:4px}.zrv .nx2{background:linear-gradient(135deg,#1E90CF,#0B5D8F)!important;color:#fff!important}.zrv .bk2{background:#fff;border:1px solid #cfe3f0!important;color:#0b5d8f!important}' +
    '.zrv .add{width:auto;display:block;margin:2px auto 0;padding:7px 16px;font-size:10.5px;border-radius:999px;border-width:1.5px}.zrv .hg .own input{width:84px;font-size:13px;padding:7px 4px}.zrv .hg .own input::placeholder{font-size:12px;font-weight:700;color:#0b5d8f;opacity:.8}.zrv .hg .own em{font-size:22px}';
  css.textContent += '.zrv .wzhero{margin-top:10px;padding:10px 14px;border-radius:16px}.zrv .wzhero h2{font-size:15px;margin:0 0 2px}.zrv .wzhero p{font-size:11px}.zrv .wzhero .wze{font-size:28px}' +
    '.zrv .hg{gap:8px}.zrv .hg button:nth-child(n),.zrv .hg .own{padding:8px 6px;gap:1px;border-radius:14px;min-height:0}.zrv .hg em{font-size:17px;line-height:1.1}.zrv .hg b{font-size:15px}.zrv .hg b span{font-size:11px}.zrv .hg small{font-size:10.5px}.zrv .hg .own small{display:none}.zrv .hg .own input{width:92px;font-size:12px;padding:5px 6px;border-radius:999px}' +
    '.zrv .ch{gap:6px}.zrv .ch>button{padding:7px 4px!important;font-size:12px!important;border-radius:12px!important;flex:1 0 60px}.zrv #rv-oc{padding:8px 10px!important;font-size:12.5px!important;border-radius:12px!important;margin-top:6px}' +
    '.zrv .sum h5{margin-bottom:8px}.zrv .st3{gap:6px}.zrv .st3 div{padding:8px 4px!important;border-radius:12px!important}.zrv .st3 b{font-size:17px!important}.zrv .st3 small{font-size:9.5px!important}.zrv .wzc,.zrv .wzc2{margin:10px 16px 0}.zrv .wzc{padding:12px}';
  css.textContent += '.zrv .dofl{display:block;margin-top:16px}.zrv .dof{position:relative;margin-top:6px}.zrv .dof select#rv-oc{width:100%;appearance:none;-webkit-appearance:none;border:1px solid #e3edf3;border-radius:999px;padding:10px 40px 10px 18px!important;background:#fff!important;color:#0b3d5c!important;font:800 13px Inter,"Noto Sans Malayalam",sans-serif!important;box-shadow:0 6px 16px -6px rgba(11,61,92,.28)}.zrv .dof:after{content:"";position:absolute;right:18px;top:50%;width:7px;height:7px;border:solid #1380b8;border-width:0 2.5px 2.5px 0;transform:translateY(-70%) rotate(45deg);pointer-events:none}.zrv .dof select option{color:#0b3d5c;background:#fff}' +
    '.zrv .st3{display:grid!important;grid-template-columns:1fr 1fr 1fr;gap:10px!important;background:none!important;border:0!important;padding:2px 2px 6px!important;overflow:visible}.zrv .st3 div{background:#fff!important;border:1px solid #edf3f7;border-radius:20px!important;padding:12px 4px 10px!important;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:3px;box-shadow:0 8px 18px -8px rgba(11,61,92,.3)}.zrv .st3 i{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:19px;margin-bottom:3px}.zrv .st3 b{font-size:22px!important;line-height:1;color:#0b5d8f}.zrv .st3 small{font-size:10px!important;line-height:1.25;text-align:center;min-height:25px;color:#5d707c;padding:0 3px}';
  document.head.appendChild(css);

  var el, tick;
  function shell(title, sub) {
    if (!el) { el = document.createElement("div"); el.className = "zrv"; el.setAttribute("role", "dialog"); document.body.appendChild(el); }
    clearInterval(tick);
    el.innerHTML = '<div class="hd zhx"><button class="zx" aria-label="Close">✕</button><img class="zhimg" src="/img/photo/revision.webp?v=1" alt=""><h2>' + title + '</h2><p>' + (sub || "Plan what to study each day till the exam") + '</p></div><div class="wrap"></div>';
    el.querySelector(".hd .zx").onclick = close;
    open1();
    return el.querySelector(".wrap");
  }
  function open1() { requestAnimationFrame(function () { el.classList.add("on"); }); document.documentElement.style.overflow = "hidden"; }
  function close() { if (!el) return; try { if (window.ZestSec && localStorage.getItem("zestSecEn") == null) ZestSec.set(false); } catch (e) {} clearInterval(tick); el.classList.remove("on"); document.documentElement.style.overflow = (window.ZestCornerRefresh && ZestCornerRefresh()) ? "hidden" : ""; }

  /* ---------- setup (3-step wizard) ---------- */
  function setup(old) {
    var w = shell("New revision plan", "");
    var hd0 = el.querySelector(".hd"); if (hd0) hd0.style.setProperty("display", "none", "important");
    var p = old ? JSON.parse(JSON.stringify(old)) : { exam: "", subjects: [{ name: "", n: "", date: "", imp: [], hard: [] }], hours: 2, off: -1 };
    var subs = p.subjects.map(function (s) { return { name: s.name, n: s.n, date: s.date || "", imp: (s.imp || []).slice(), hard: (s.hard || []).slice() }; });
    if (!subs.length) subs.push({ name: "", n: "", date: "", imp: [], hard: [] });
    var minD = iso(new Date(Date.now() + 2 * DAY)), step = 1, errMsg = "";
    var EXQ = ["Term Exam", "Model Exam", "Public Exam", "Class Test", "Unit Test"];
    var SQ = ["Maths", "Physics", "Chemistry", "Biology", "English", "Malayalam", "Hindi", "Social Science"];
    function cnt(s) { var a = s.imp.length, b = s.hard.length; return (a ? '<i class="ci">⭐ ' + a + '</i>' : '') + (b ? '<i class="ch2">🔥 ' + b + '</i>' : ''); }
    function chips(s, i) {
      var n = Math.min(60, Math.max(0, Math.round(+s.n || 0))); if (!n) return '';
      var h = '<div class="mkl"><span><b>⭐ Important</b><small>Comes again in revision</small></span><span><b>🔥 Tough</b><small>Gets more time</small></span></div><div class="chl">';
      for (var c = 1; c <= n; c++) { var im = s.imp.indexOf(c) >= 0, hd = s.hard.indexOf(c) >= 0;
        h += '<div class="chr' + (im ? ' hi' : '') + (hd ? ' hh' : '') + '"><b><span>Ch.</span> ' + c + '</b><div class="tp"><button type="button" aria-label="Important" class="tb2 i' + (im ? ' on' : '') + '" data-s="' + i + '" data-c="' + c + '" data-k="imp">⭐</button><button type="button" aria-label="Tough" class="tb2 h' + (hd ? ' on' : '') + '" data-s="' + i + '" data-c="' + c + '" data-k="hard">🔥</button></div></div>'; }
      return h + '</div>';
    }
    function grab() {
      var e = w.querySelector("#rv-ex"); if (e) p.exam = e.value.trim();
      w.querySelectorAll(".sub").forEach(function (b, i) { subs[i].name = b.querySelector(".s-n").value.trim(); subs[i].n = b.querySelector(".s-c").value; subs[i].date = b.querySelector(".s-d").value; });
    }
    function validOK() { return subs.filter(function (s) { return s.name && +s.n > 0; }); }
    function stage() {
      var t = [["🎯", "Which exam are you preparing for?", "Tap to pick one"], ["📚", "What will you study?", "Add your subjects, chapters and exam dates"], ["⏰", "How much can you study daily?", "We'll plan your days around this"]][step - 1];
      var dots = ""; for (var d = 1; d <= 3; d++) dots += (d > 1 ? '<i class="' + (d <= step ? 'on' : '') + '"></i>' : '') + '<b class="' + (d < step ? 'done' : d === step ? 'on' : '') + '">' + (d < step ? '✓' : d) + '</b>';
      return '<div class="wzh2"><div class="wzr"><div class="wzs"><span>Step</span> <b>' + step + ' / 3</b></div><button type="button" class="wzx" aria-label="Close">✕</button></div><div class="wzpath">' + dots + '</div><div class="wzhero"><div class="wzt"><h2>' + t[1] + '</h2><p>' + t[2] + '</p></div><div class="wze">' + t[0] + '</div></div></div>';
    }
    function body1() {
      var EI = ["📘", "📝", "🏆", "✏️", "📒"], EB = ["#e6f3fb", "#fff4dc", "#e6f7ee", "#fde8f1", "#f0eaff"];
      return '<div class="wzc"><div class="wzq ex">' + EXQ.map(function (x, k) { return '<button type="button" class="qx' + (p.exam === x ? ' s' : '') + '" style="--tb:' + EB[k] + '"><i>' + EI[k] + '</i><span>' + x + '</span></button>'; }).join("") + '</div><input id="rv-ex" class="wzi" placeholder="If it\'s something else, write it here" value="' + esc(p.exam) + '" style="margin-top:12px"></div>';
    }
    function body2() {
      var h = '<div class="wzc2">';
      subs.forEach(function (s, i) {
        var col = COL[i % COL.length], n = Math.min(60, Math.max(0, Math.round(+s.n || 0)));
        h += '<div class="sub" data-i="' + i + '" style="--ac:' + col + '"><div class="sbh"><span class="sbn" style="background:' + col + '">' + (i + 1) + '</span><b class="sbt">' + (s.name ? esc(s.name) : 'New subject') + '</b>' + (subs.length > 1 ? '<button class="x" type="button" aria-label="Remove">✕</button>' : '') + '</div>' +
          '<label>SUBJECT</label><input class="s-n" placeholder="e.g. Maths" value="' + esc(s.name) + '">' +
          (s.name ? '' : '<div class="wzq sm">' + SQ.map(function (x) { return '<button type="button" class="qs">' + x + '</button>'; }).join("") + '</div>') +
          '<div class="row2"><div><label>CHAPTERS</label><div class="stp"><button type="button" class="mn" aria-label="Less">−</button><input class="s-c" type="number" inputmode="numeric" min="1" max="60" placeholder="0" value="' + esc(s.n) + '"><button type="button" class="pl" aria-label="More">+</button></div></div>' +
          '<div style="flex:1.2"><label>📅 EXAM DATE</label><input class="s-d" type="date" min="' + minD + '" value="' + esc(s.date) + '"></div></div>' +
          (n ? '<details class="mk"' + ((s.imp.length || s.hard.length) ? ' open' : '') + '><summary><span class="mki">⭐</span><span class="mkt"><b>Mark important &amp; tough chapters</b><small>Optional</small></span><span class="mkc" data-s="' + i + '">' + cnt(s) + '</span></summary>' + chips(s, i) + '</details>' : '') + '</div>';
      });
      return h + '<button class="add" type="button" id="rv-add">＋ Add subject</button></div>';
    }
    function body3() {
      var H = [[1, "🌱", "Light"], [2, "🌿", "Balanced"], [3, "🌳", "Focused"]], ok = validOK(), ch = ok.reduce(function (a, s) { return a + Math.round(+s.n); }, 0);
      var first = ok.map(function (s) { return s.date; }).filter(Boolean).sort()[0], dl = first ? Math.max(0, dd(todayK(), first)) : 0;
      return '<div class="wzc"><div class="hg" id="rv-h">' + H.map(function (x) { return '<button type="button" data-h="' + x[0] + '"' + (p.hours === x[0] ? ' class="on"' : '') + '><em>' + x[1] + '</em><b>' + x[0] + ' <span>' + (x[0] > 1 ? 'hrs' : 'hr') + '</span></b></button>'; }).join("") +
        '<div class="own' + ([1, 2, 3].indexOf(p.hours) < 0 ? ' on' : '') + '"><em>✏️</em><input id="rv-hc" type="number" inputmode="numeric" min="1" max="12" placeholder="Other" value="' + ([1, 2, 3].indexOf(p.hours) < 0 ? p.hours : '') + '"><small>hrs</small></div></div>' +
        '<label class="dofl">DAY OFF (optional)</label><div class="dof"><select id="rv-oc"><option value="-1"' + (p.off < 0 ? ' selected' : '') + '>None</option>' + [0, 1, 2, 3, 4, 5, 6].map(function (o) { return '<option value="' + o + '"' + (p.off === o ? ' selected' : '') + '>' + DN[o] + '</option>'; }).join("") + '</select></div></div>' +
        '<div class="wzc sum"><h5>Your plan at a glance</h5><div class="st3"><div><i style="background:#e3f1fb">📚</i><b>' + ok.length + '</b><small>Subjects</small></div><div><i style="background:#e4f6ec">📖</i><b>' + ch + '</b><small>Chapters</small></div><div><i style="background:#fff1dc">⏳</i><b>' + (first ? dl : '–') + '</b><small>Days to first exam</small></div></div></div>';
    }
    function draw() {
      var y = el.scrollTop;
      w.innerHTML = stage() + (step === 1 ? body1() : step === 2 ? body2() : body3()) +
        '<div class="err" id="rv-err">' + errMsg + '</div><div class="wzb">' + (step > 1 ? '<button type="button" class="bk2" id="rv-bk">‹ Back</button>' : '') + '<button type="button" class="nx2" id="rv-go">' + (step < 3 ? 'Next ›' : '✨ Make my plan') + '</button></div>';
      el.scrollTop = y; errMsg = "";
      w.querySelector(".wzx").onclick = close;
      var bk = w.querySelector("#rv-bk"); if (bk) bk.onclick = function () { grab(); step--; draw(); el.scrollTop = 0; };
      w.querySelectorAll(".qx").forEach(function (b) { b.onclick = function () { w.querySelector("#rv-ex").value = b.querySelector("span").textContent.trim(); w.querySelectorAll(".qx").forEach(function (o) { o.classList.toggle("s", o === b); }); }; });
      w.querySelectorAll(".qs").forEach(function (b) { b.onclick = function () { grab(); var i = +b.closest(".sub").dataset.i; subs[i].name = b.textContent; draw(); }; });
      w.querySelectorAll(".s-n").forEach(function (inp) { inp.oninput = function () { var t = inp.closest(".sub").querySelector(".sbt"); t.textContent = inp.value.trim() || "New subject"; }; });
      w.querySelectorAll(".s-c").forEach(function (inp) { inp.onchange = function () { grab(); draw(); }; });
      w.querySelectorAll(".stp button").forEach(function (b) { b.onclick = function () { grab(); var i = +b.closest(".sub").dataset.i, v = Math.round(+subs[i].n || 0) + (b.classList.contains("pl") ? 1 : -1); subs[i].n = String(Math.min(60, Math.max(0, v)) || ""); draw(); }; });
      w.querySelectorAll(".tb2").forEach(function (b) { b.onclick = function () { grab(); var s = subs[+b.dataset.s], a = s[b.dataset.k], c = +b.dataset.c, x = a.indexOf(c); if (x >= 0) a.splice(x, 1); else a.push(c); b.classList.toggle("on"); var r = b.closest(".chr"); r.classList.toggle("hi", s.imp.indexOf(c) >= 0); r.classList.toggle("hh", s.hard.indexOf(c) >= 0); var k = b.closest(".sub").querySelector(".mkc"); if (k) k.innerHTML = cnt(s); }; });
      var ad = w.querySelector("#rv-add"); if (ad) ad.onclick = function () { grab(); subs.push({ name: "", n: "", date: "", imp: [], hard: [] }); draw(); setTimeout(function () { var l = w.querySelectorAll(".sub"); l[l.length - 1].scrollIntoView({ behavior: "smooth", block: "center" }); }, 50); };
      w.querySelectorAll(".sub .x").forEach(function (b) { b.onclick = function () { grab(); subs.splice(+b.closest(".sub").dataset.i, 1); draw(); }; });
      w.querySelectorAll("#rv-h button").forEach(function (b) { b.onclick = function () { p.hours = +b.dataset.h; draw(); }; });
      var hc = w.querySelector("#rv-hc"); if (hc) hc.oninput = function () { var v = Math.round(+hc.value); if (v >= 1 && v <= 12) { p.hours = v; w.querySelectorAll("#rv-h button").forEach(function (b) { b.classList.remove("on"); }); hc.parentNode.classList.add("on"); } };
      var oc = w.querySelector("#rv-oc"); if (oc) oc.onchange = function () { p.off = +this.value; };
      w.querySelector("#rv-go").onclick = function () {
        grab();
        var tk = todayK();
        if (step === 1) { if (!p.exam) { errMsg = "Please enter the exam name"; draw(); return; } step = 2; draw(); el.scrollTop = 0; return; }
        var ok = validOK();
        if (step === 2) {
          if (!ok.length) { errMsg = "Add at least one subject with number of chapters"; draw(); return; }
          var bad = ok.filter(function (s) { return !s.date || s.date <= tk; })[0];
          if (bad) { errMsg = "Please choose a future exam date for " + bad.name; draw(); return; }
          step = 3; draw(); el.scrollTop = 0; return;
        }
        var plan = {
          v: 2, exam: p.exam, hours: p.hours, off: p.off, created: (old && old.created) || tk,
          done: (old && old.done) || {}, part: (old && old.part) || {}, skip: (old && old.skip) || {}, pull: (old && old.pull) || {}, notes: (old && old.notes) || [],
          subjects: ok.map(function (s) { var n = Math.min(60, Math.max(1, Math.round(+s.n))); function f(a) { return a.filter(function (x) { return x >= 1 && x <= n; }); } return { name: s.name, n: n, date: s.date, imp: f(s.imp), hard: f(s.hard) }; })
        };
        plan.date = plan.subjects.reduce(function (m, s) { return s.date > m ? s.date : m; }, "");
        save(plan); view(true);
      };
    }
    draw();
  }

  /* ---------- popup: done / partly / couldn't ---------- */
  function sheet(p, it, after) {
    var s = p.subjects[it.s], st = p.done[it.id] ? "d" : p.part[it.id] ? "p" : "", tk = todayK();
    var ov = document.createElement("div"); ov.className = "ovl";
    ov.innerHTML = '<div class="sh"><div class="gr"></div><h3>' + esc(s.name) + ' · <span>Ch.</span> ' + it.c + '</h3><p class="q">How much did you study?</p>' +
      '<button class="op' + (st === "d" ? ' on1' : '') + '" data-v="d"><i style="background:#e6f6ee">✓</i><div>Fully done<small>Chapter complete</small></div></button>' +
      '<button class="op' + (st === "p" ? ' on' : '') + '" data-v="p"><i style="background:#fff4e0">½</i><div>Partly done<small>The rest moves to the next day</small></div></button>' +
      '<div class="pw" style="display:' + (st === "p" ? 'block' : 'none') + '"><textarea class="pn" placeholder="What did you finish? e.g. Exercise 5.1 and 5.2">' + esc(p.part[it.id] ? p.part[it.id].note : "") + '</textarea><div class="qc"><button>About half</button><button>Theory only</button><button>Problems only</button></div></div>' +
      '<button class="op" data-v="n"><i style="background:#eef3f6">✗</i><div>Couldn\'t study today<small>Move this chapter to another day</small></div></button>' +
      '<div class="inb"><div>📒 Important note (optional)</div><textarea class="in2" placeholder="A formula, a point to remember…"></textarea></div>' +
      (st ? '<button class="op" data-v="u" style="justify-content:center;color:#7a8b96">↺ Mark as not studied</button>' : '') +
      '<button class="sv">Save</button></div>';
    var v = st;
    function pick(x) { v = x; ov.querySelectorAll(".op").forEach(function (b) { b.classList.remove("on", "on1"); if (b.dataset.v === x) b.classList.add(x === "d" ? "on1" : "on"); }); ov.querySelector(".pw").style.display = x === "p" ? "block" : "none"; }
    ov.querySelectorAll(".op").forEach(function (b) { b.onclick = function () { pick(b.dataset.v); }; });
    ov.querySelectorAll(".qc button").forEach(function (b) { b.onclick = function () { var t = ov.querySelector(".pn"); t.value = (t.value ? t.value + ", " : "") + b.textContent; }; });
    ov.onclick = function (e) { if (e.target === ov) ov.remove(); };
    ov.querySelector(".sv").onclick = function () {
      if (v === "d") { p.done[it.id] = tk; }
      else if (v === "p") { delete p.done[it.id]; p.part[it.id] = { d: tk, note: ov.querySelector(".pn").value.trim() }; }
      else if (v === "n") { delete p.done[it.id]; p.skip[it.id] = tk; }
      else if (v === "u") { delete p.done[it.id]; delete p.part[it.id]; delete p.skip[it.id]; }
      var nt = ov.querySelector(".in2").value.trim(); if (nt) p.notes.push({ s: it.s, c: it.c, t: nt, d: tk });
      if (p.timer && p.timer.id === it.id && v && v !== "u") p.timer = null;
      save(p); ov.remove(); after();
    };
    el.appendChild(ov);
  }

  /* ---------- notes ---------- */
  function notes(p, tab) {
    clearInterval(tick);
    el.innerHTML = '<div class="nhd"><b>📒 Important notes<small>Read these before the exam – all in one place</small></b><button aria-label="Back">✕</button></div><div class="wrap"></div>';
    el.querySelector(".nhd button").onclick = function () { view(false); };
    var w = el.querySelector(".wrap");
    if (tab == null) tab = p.notes.length ? p.notes[p.notes.length - 1].s : "all";
    var cnt = p.subjects.map(function (s, si) { return p.notes.filter(function (n) { return n.s === si; }).length; });
    var h = '<div class="ntb">' + p.subjects.map(function (s, si) { return '<button data-t="' + si + '"' + (tab === si ? ' class="on"' : '') + '>' + esc(s.name) + ' · ' + cnt[si] + '</button>'; }).join("") + '<button data-t="all"' + (tab === "all" ? ' class="on"' : '') + '>All · ' + p.notes.length + '</button></div>';
    var list = p.notes.map(function (n, i) { n._i = i; return n; }).filter(function (n) { return tab === "all" || n.s === tab; });
    if (!list.length) h += '<div class="note g" style="margin:16px">No notes yet. While studying, write important points here – formulas, dates, things to remember.</div>';
    var groups = {}; list.forEach(function (n) { var k = n.s + "-" + n.c; (groups[k] = groups[k] || []).push(n); });
    Object.keys(groups).sort(function (a, b) { var x = a.split("-"), y = b.split("-"); return x[0] - y[0] || y[1] - x[1]; }).forEach(function (k) {
      var g = groups[k], s = p.subjects[g[0].s];
      h += '<div class="nch"><h4><span class="dt" style="width:9px;height:9px;border-radius:50%;background:' + COL[g[0].s % COL.length] + '"></span>' + esc(s ? s.name : "") + ' · <span>Ch.</span> ' + g[0].c + '</h4>' + g.map(function (n) { return '<div class="nt">' + esc(n.t) + '<small>' + fmt(parse(n.d)) + '</small><button data-i="' + n._i + '" aria-label="Delete">🗑</button></div>'; }).join("") + '</div>';
    });
    w.innerHTML = h + '<div style="height:90px"></div>';
    el.insertAdjacentHTML("beforeend", '<button class="fab">＋ Add note</button>');
    w.querySelectorAll(".ntb button").forEach(function (b) { b.onclick = function () { notes(p, b.dataset.t === "all" ? "all" : +b.dataset.t); }; });
    w.querySelectorAll(".nt button").forEach(function (b) { b.onclick = function () { if (confirm("Delete this note?")) { p.notes.splice(+b.dataset.i, 1); save(p); notes(p, tab); } }; });
    el.querySelector(".fab").onclick = function () {
      var si0 = tab === "all" ? 0 : tab, ov = document.createElement("div"); ov.className = "ovl";
      ov.innerHTML = '<div class="sh"><div class="gr"></div><h3>＋ Add a note</h3><p class="q">Choose the subject and chapter</p><div class="row"><div style="flex:2"><label>SUBJECT</label><select class="ns" style="width:100%;padding:11px;border-radius:12px;border:1.5px solid #cfe3ef;font:700 14px Inter,sans-serif;background:#fff">' + p.subjects.map(function (s, si) { return '<option value="' + si + '"' + (si === si0 ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join("") + '</select></div><div><label>CHAPTER</label><input class="nc" type="number" inputmode="numeric" min="1" value="1"></div></div><label>NOTE</label><textarea class="nx" style="border-color:#cfe3ef" placeholder="Write the important point…"></textarea><div style="height:12px"></div><button class="sv">Save note</button></div>';
      ov.onclick = function (e) { if (e.target === ov) ov.remove(); };
      ov.querySelector(".sv").onclick = function () {
        var t = ov.querySelector(".nx").value.trim(); if (!t) { ov.querySelector(".nx").focus(); return; }
        var si = +ov.querySelector(".ns").value, c = Math.max(1, Math.min(p.subjects[si].n, Math.round(+ov.querySelector(".nc").value || 1)));
        p.notes.push({ s: si, c: c, t: t, d: todayK() }); save(p); ov.remove(); notes(p, si);
      };
      el.appendChild(ov);
    };
    el.scrollTop = 0;
  }

  /* ---------- main view (v3: Date / Subject / View all) ---------- */
  var TAB = "s", SELD = null, SELS = -1, OPN = false, OPE = false;
  var MFULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var IC = {
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>', trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/>',
    play: '<path d="M7 4l13 8-13 8z"/>', pause: '<path d="M8 4v16M16 4v16"/>', check: '<path d="M20 6L9 17l-5-5"/>', half: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 010 18z" fill="currentColor"/>',
    note: '<path d="M5 3h11l4 4v14H5z"/><path d="M9 12h7M9 16h7"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0z"/><path d="M17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>', flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-9z"/>',
    moon: '<path d="M20 14A8 8 0 0110 4a8 8 0 1010 10z"/>', chev: '<path d="M9 6l6 6-6 6"/>', rep: '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 013-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 01-3 3H3"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>', layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>', list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', skip: '<path d="M5 4l10 8-10 8z"/><path d="M19 5v14"/>'
  };
  function ic(n, c) { return '<svg class="pi' + (c ? ' ' + c : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[n] + '</svg>'; }
  var pcss = document.createElement("style");
  pcss.textContent = '.zrv .pz{padding:0 0 8px;font-family:Inter,"Noto Sans Malayalam",sans-serif;color:#0f2a3d}.zrv .pi{width:16px;height:16px;flex:none;vertical-align:-3px}.zrv .pi.s{width:13px;height:13px}.zrv .pz button{font-family:inherit;cursor:pointer}' +
    '.zrv .pz-top{display:flex;align-items:center;gap:8px;padding:16px 16px 6px}.zrv .pz-top .tt2{flex:1;min-width:0}.zrv .pz-top small{display:block;font:600 11.5px Inter,sans-serif;color:#6a8296}.zrv .pz-top h1{margin:1px 0 0;font:800 20px/1.25 Inter,"Noto Sans Malayalam",sans-serif;color:#0f2a3d}' +
    '.zrv .pz-ib{width:36px;height:36px;border-radius:12px;border:1px solid #d5e3ee;background:#fff;color:#35566e;display:grid;place-items:center;padding:0}.zrv .pz-ib.r{color:#c8102e}.zrv .pz-ib.cl{background:#1380b8;border-color:#1380b8;color:#fff}' +
    '.zrv .pz-fc{margin:10px 16px 0;border-radius:20px;padding:16px;background:linear-gradient(135deg,#0b5d8f,#1380b8);color:#fff;box-shadow:0 12px 24px -14px rgba(11,93,143,.7)}.zrv .pz-fc .r1{display:flex;justify-content:space-between;align-items:center;gap:10px}.zrv .pz-fc .lb2{font:600 11.5px Inter,sans-serif;opacity:.85}.zrv .pz-fc h3{margin:3px 0 0;font:800 16px/1.3 Inter,"Noto Sans Malayalam",sans-serif}.zrv .pz-fc .tm{font:800 28px/1 Inter,sans-serif;font-variant-numeric:tabular-nums}' +
    '.zrv .pz-fc .bt{display:flex;gap:5px;margin-top:12px;align-items:center}.zrv .pz-fc .bt button{display:inline-flex;align-items:center;gap:5px;padding:5px 9px;border-radius:999px;border:0;background:rgba(255,255,255,.18);color:#fff;font:800 11px Inter,sans-serif}.zrv .pz-fc .bt .st{background:#fff;color:#0b5d8f}.zrv .pz-fc .bt .ib{margin-left:auto;padding:5px 8px}' +
    '.zrv .pz-fc .gb{margin-top:12px;height:6px;border-radius:3px;background:rgba(255,255,255,.25);overflow:hidden}.zrv .pz-fc .gb i{display:block;height:100%;border-radius:3px;background:#fff}.zrv .pz-fc .gl{margin-top:6px;font:600 11px Inter,sans-serif;opacity:.9}.zrv .pz-fc p{margin:6px 0 0;font:600 13px/1.5 Inter,"Noto Sans Malayalam",sans-serif}' +
    '.zrv .pz-tabs{display:flex;margin:14px 0 0;border-bottom:1px solid #d5e3ee;position:sticky;top:0;background:#f2f7fb;z-index:2}.zrv .pz-tabs button{flex:1;display:flex;align-items:center;justify-content:center;gap:4px;padding:12px 2px;white-space:nowrap;border:0;background:none;color:#6a8296;font:700 12px Inter,"Noto Sans Malayalam",sans-serif;border-bottom:2.5px solid transparent;margin-bottom:-1px}.zrv .pz-tabs .on{color:#1380b8;border-color:#1380b8}' +
    '.zrv .pz-mh{display:flex;align-items:center;justify-content:space-between;padding:14px 16px 0;font:700 12px Inter,sans-serif;color:#6a8296}.zrv .pz-mh b{font:800 14px Inter,sans-serif;color:#0f2a3d}.zrv .pz-mh button{border:0;background:none;color:#6a8296;font:700 12px Inter,sans-serif;display:flex;align-items:center;gap:3px;padding:2px 0}.zrv .pz-mh .pv .pi{transform:rotate(180deg)}' +
    '.zrv .pz-ds{display:flex;gap:8px;overflow-x:auto;padding:10px 16px 6px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}.zrv .pz-ds::-webkit-scrollbar{display:none}.zrv .pz-d{flex:none;width:52px;height:76px;border-radius:16px;border:1px solid #d5e3ee;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#0f2a3d;padding:0;scroll-snap-align:center}' +
    '.zrv .pz-d b{font:800 18px/1 Inter,sans-serif}.zrv .pz-d span{font:600 11px Inter,sans-serif;color:#6a8296}.zrv .pz-d i{width:5px;height:5px;border-radius:50%;background:transparent;margin-top:2px}.zrv .pz-d i.s{background:#1380b8}.zrv .pz-d i.v{background:#9aa9b3}.zrv .pz-d i.e{background:#e8a317}' +
    '.zrv .pz-d.on{background:linear-gradient(160deg,#1e90cf,#0b5d8f);border-color:#0b5d8f;color:#fff;width:58px;height:84px;box-shadow:0 8px 16px -8px rgba(11,93,143,.7)}.zrv .pz-d.on span{color:#d3eaf6}.zrv .pz-d.on i.s,.zrv .pz-d.on i.v,.zrv .pz-d.on i.e{background:#fff}' +
    '.zrv .pz-sm{display:flex;align-items:center;justify-content:space-between;margin:12px 16px 0;font:700 12.5px Inter,sans-serif;color:#4b6a80}.zrv .pz-sm b{color:#0f2a3d}.zrv .pz-h2{margin:14px 16px 8px;font:800 15px Inter,"Noto Sans Malayalam",sans-serif;color:#0f2a3d;display:flex;justify-content:space-between;align-items:center}.zrv .pz-h2 em{font:700 11.5px Inter,sans-serif;font-style:normal;color:#1380b8}' +
    '.zrv .pz-tl{margin:0 16px;position:relative}.zrv .pz-tl:before{content:"";position:absolute;left:11px;top:14px;bottom:14px;border-left:2px dashed #b9d3e5}.zrv .pz-ti{position:relative;display:flex;gap:12px;margin-bottom:9px}.zrv .pz-ti .cr{flex:none;width:24px;height:24px;border-radius:50%;background:#fff;border:2px solid #b9d3e5;display:grid;place-items:center;margin-top:12px;z-index:1;color:#fff}' +
    '.zrv .pz-ti.dn .cr{background:#1f8f5f;border-color:#1f8f5f}.zrv .pz-ti.pt .cr{background:#f0a500;border-color:#f0a500}.zrv .pz-ti.now .cr{border-color:#1380b8;box-shadow:0 0 0 4px rgba(19,128,184,.18)}.zrv .pz-ti .cr .pi{width:12px;height:12px;stroke-width:3}' +
    '.zrv .pz-c{flex:1;min-width:0;background:#e4f2fb;border:1px solid #cfe6f5;border-radius:14px;padding:10px 12px;display:flex;align-items:center;gap:8px;text-align:left;width:100%;color:#0f2a3d}.zrv .pz-ti.now .pz-c{background:#d7ecf9;border-color:#9fcdea}.zrv .pz-c.prv{background:#eef1f5;border-color:#dfe5ec}.zrv .pz-c.pex{background:#fdf3de;border-color:#f0dcae}.zrv .pz-c.prs{background:#f7fafc;border-color:#e3ebf2}' +
    '.zrv .pz-c .mn{flex:1;min-width:0}.zrv .pz-c .mn b{display:block;font:800 14px/1.3 Inter,"Noto Sans Malayalam",sans-serif}.zrv .pz-c .sb{display:flex;align-items:center;gap:6px;margin-top:3px;font:500 11.5px Inter,"Noto Sans Malayalam",sans-serif;color:#4b6a80;flex-wrap:wrap}.zrv .pz-c .sb .dt{width:7px;height:7px;border-radius:50%;flex:none}.zrv .pz-c .sb span{display:inline-flex;align-items:center;gap:4px}' +
    '.zrv .pz-c .go{flex:none;padding:4px 10px;border-radius:999px;border:0;background:linear-gradient(135deg,#1E90CF,#0B5D8F);color:#fff;font:800 10px Inter,sans-serif}.zrv .pz-tg{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:999px;font:700 10.5px Inter,"Noto Sans Malayalam",sans-serif;background:#fff6e0;color:#a86a00;border:1px solid #f0dcae;white-space:nowrap}.zrv .pz-tg.r{background:#fdecee;color:#b3203a;border-color:#f3c5cc}.zrv .pz-tg .pi{width:11px;height:11px}' +
    '.zrv .pz-gap{height:14px}.zrv .pz-ac{display:flex;align-items:center;gap:10px;margin:8px 16px 0;width:calc(100% - 32px);background:#fff;border:1px solid #d5e3ee;border-radius:14px;padding:11px 12px;text-align:left;color:#0f2a3d}.zrv .pz-ac .ni{width:32px;height:32px;border-radius:10px;background:#e4f2fb;color:#1380b8;display:grid;place-items:center;flex:none}.zrv .pz-ac b{flex:1;font:800 14px Inter,"Noto Sans Malayalam",sans-serif}.zrv .pz-ac b small{display:block;margin-top:1px;font:500 11.5px Inter,"Noto Sans Malayalam",sans-serif;color:#6a8296}.zrv .pz-ac em{color:#1380b8;transition:transform .2s}.zrv .pz-ac.on em{transform:rotate(90deg)}.zrv .pz-ac+.pz-nt,.zrv .pz-ac+.pz-ex{margin-top:8px}.zrv .pz-nt{margin:0 16px;display:flex;flex-direction:column;gap:8px}.zrv .pz-n{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #d5e3ee;border-radius:14px;padding:10px 12px;width:100%;text-align:left;color:#0f2a3d}.zrv .pz-n .ni{width:32px;height:32px;border-radius:10px;background:#e4f2fb;color:#1380b8;display:grid;place-items:center;flex:none}.zrv .pz-n b{flex:1;font:800 13.5px Inter,"Noto Sans Malayalam",sans-serif}.zrv .pz-n b small{display:block;margin-top:1px;font:500 11.5px Inter,"Noto Sans Malayalam",sans-serif;color:#6a8296}.zrv .pz-n em{font:800 11px Inter,sans-serif;font-style:normal;color:#1380b8;display:flex;align-items:center;gap:3px}' +
    '.zrv .pz-ex{margin:0 16px 10px;background:#fff;border:1px solid #d5e3ee;border-radius:16px;padding:12px 14px}.zrv .pz-ex.nx{background:#fffaf0;border-color:#f0dcae}.zrv .pz-ex .xtt{display:flex;align-items:center;gap:10px}.zrv .pz-ex .xtt .xti{width:34px;height:34px;border-radius:11px;background:#e4f2fb;color:#1380b8;display:grid;place-items:center;flex:none}.zrv .pz-ex.nx .xti{background:#fdf3de;color:#b87400}.zrv .pz-ex .xtt b{flex:1;font:800 14px Inter,"Noto Sans Malayalam",sans-serif}.zrv .pz-ex .xtt b small{display:block;font:500 11.5px Inter,sans-serif;color:#6a8296;margin-top:1px}' +
    '.zrv .pz-ex .dl{text-align:right;font:800 20px/1 Inter,sans-serif;color:#0b5d8f}.zrv .pz-ex .dl small{display:block;font:600 10.5px Inter,"Noto Sans Malayalam",sans-serif;color:#6a8296;margin-top:3px}.zrv .pz-ex .pb2{height:6px;border-radius:3px;background:#e3edf3;margin-top:10px;overflow:hidden}.zrv .pz-ex .pb2 i{display:block;height:100%;border-radius:3px;background:#1380b8}.zrv .pz-ex .fo{display:flex;justify-content:space-between;margin-top:6px;font:600 11px Inter,"Noto Sans Malayalam",sans-serif;color:#6a8296}' +
    '.zrv .pz-top .tt2{position:relative}.zrv .pz-top .zsecx{position:absolute;left:128px;top:-12px;margin:0;transform:scale(.8);transform-origin:left center}.zrv .pz-top .zsecx i:nth-child(2){font-size:14px;padding:4px 10px}' +
    '.zrv .pz-top{position:relative;display:block;padding:0;border-radius:0 0 28px 28px;overflow:hidden;background:#0b3d5c;margin-bottom:12px}.zrv .pz-top .pz-hi{display:block;width:100%;height:auto;aspect-ratio:780/430;object-fit:cover}' +
    '.zrv .pz-top:before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(6,34,54,.35) 0%,rgba(6,34,54,0) 28%,rgba(6,34,54,.25) 55%,rgba(6,34,54,.7) 78%,rgba(6,34,54,.92) 100%);pointer-events:none}' +
    '.zrv .pz-top .tt2{position:static;flex:none;min-width:0}.zrv .pz-top h1{position:absolute;z-index:3;left:20px;right:20px;bottom:33px;margin:0;font:800 22px/1.25 Inter,"Noto Sans Malayalam",sans-serif;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.35)}.zrv .pz-top h1:before{content:"";display:block;width:36px;height:4px;border-radius:4px;margin-bottom:8px;background:linear-gradient(90deg,#ffc44d,#3fa7d6)}' +
    '.zrv .pz-top small{position:absolute;z-index:3;left:20px;right:20px;bottom:14px;font:500 12.5px/1.3 Inter,"Noto Sans Malayalam",sans-serif;color:#e3f1fa}' +
    '.zrv .pz-top .pz-ib{position:absolute;z-index:4;top:12px;width:34px;height:34px;border-radius:11px;border:0;background:rgba(11,61,92,.55);color:#fff;backdrop-filter:blur(4px)}.zrv .pz-top .pz-ib.r{color:#ffb3bd}.zrv .pz-top .pz-ib.cl{right:14px;background:rgba(11,61,92,.55);border:0}.zrv .pz-top #rv-del{right:56px}.zrv .pz-top #rv-ed{right:98px}' +
    '.zrv .pz-top .zsecx{z-index:4;left:14px;top:14px;transform:scale(.85)}' +
    '.zrv .pz-fc{margin:4px 16px 0;padding:2px 0 14px 16px;background:none;box-shadow:none;border-radius:0;color:#0f2a3d;position:relative}.zrv .pz-fc:before{content:"";position:absolute;left:0;top:4px;bottom:16px;width:4px;border-radius:4px;background:linear-gradient(180deg,#ffc44d,#1380b8)}' +
    '.zrv .pz-fc .lb2{display:flex;align-items:center;gap:6px;font:800 10.5px Inter,"Noto Sans Malayalam",sans-serif;letter-spacing:.6px;text-transform:uppercase;color:#1380b8;opacity:1}.zrv .pz-fc .lb2:before{content:"";width:7px;height:7px;border-radius:50%;background:#2fbf71;box-shadow:0 0 0 0 rgba(47,191,113,.5);animation:zpfp 1.8s infinite}@keyframes zpfp{70%{box-shadow:0 0 0 7px rgba(47,191,113,0)}100%{box-shadow:0 0 0 0 rgba(47,191,113,0)}}' +
    '.zrv .pz-fc h3{margin:4px 0 0;font:800 18px/1.3 Inter,"Noto Sans Malayalam",sans-serif;color:#0f2a3d}.zrv .pz-fc h3 span{color:#1380b8}.zrv .pz-fc .tm{font:800 30px/1 Inter,sans-serif;color:#0b5d8f;letter-spacing:.5px}' +
    '.zrv .pz-fc .bt button{background:#e8f1f8;color:#35566e;padding:7px 12px;font-size:12px}.zrv .pz-fc .bt .st{background:#1380b8;color:#fff;box-shadow:0 6px 14px -6px rgba(19,128,184,.7)}' +
    '.zrv .pz-fc{padding-left:0;margin:2px 16px 0}.zrv .pz-fc:before{display:none}.zrv .pz-fc .zrow{display:flex;align-items:center;gap:14px}.zrv .pz-fc .zcl{position:relative;width:104px;height:104px;flex:none;filter:drop-shadow(0 8px 12px rgba(19,128,184,.22))}.zrv .pz-fc .zcl svg{width:100%;height:100%;display:block;overflow:visible}.zrv .pz-fc .zcl .tm{position:absolute;left:0;right:0;top:57px;transform:translateY(-50%);text-align:center;font:800 16px/1 Inter,sans-serif;color:#0b3d5c;letter-spacing:0}' +
    '.zrv .pz-fc .zfx{min-width:0;flex:1}.zrv .pz-fc .zch{display:inline-block;margin-top:7px;padding:4px 12px;border-radius:999px;background:linear-gradient(135deg,#ffe3a3,#ffd166);color:#7a4b00;font:800 12px Inter,"Noto Sans Malayalam",sans-serif}' +
    '.zrv .pz-fc .bt{margin-top:14px}.zrv .pz-fc .bt .st{padding:8px 16px;font-size:12.5px}' +
    '.zrv .pz-fc .zrow{align-items:center;gap:10px}.zrv .pz-fc .zled{flex:none;width:128px;padding:5px;border-radius:12px;background:linear-gradient(180deg,#e3e6eb,#a9afb9);box-shadow:0 8px 16px -8px rgba(30,40,60,.55),inset 0 1px 0 rgba(255,255,255,.8)}.zrv .pz-fc .zlv{background:#0a0505;border-radius:7px;padding:7px 4px 5px;box-shadow:inset 0 2px 6px rgba(0,0,0,.9)}.zrv .pz-fc .zlv svg{display:block;width:100%;height:auto}.zrv .pz-fc .zlv .on{fill:#ff2b2b;filter:drop-shadow(0 0 2.5px rgba(255,40,40,.75))}.zrv .pz-fc .zlv .off{fill:#2a0b0b}' +
    '.zrv .pz-fc .lb2{justify-content:space-between}.zrv .pz-fc .lb2:before{display:none}.zrv .pz-fc .zfn{width:26px;height:26px;border-radius:9px;border:0;background:#e8f1f8;color:#35566e;display:grid;place-items:center;padding:0;margin:-4px 0 -4px auto}.zrv .pz-fc .zfn svg{width:14px;height:14px}.zrv .pz-fc .zfx h3{font-size:17px}.zrv .pz-fc .zch{margin-top:5px}.zrv .pz-fc .bt{margin-top:10px;gap:4px;flex-wrap:nowrap}.zrv .pz-fc .bt button{padding:6px 6px;font-size:10.5px;gap:3px}.zrv .pz-fc .bt .st{padding:6px 8px;font-size:11px}.zrv .pz-fc .zrow{padding-right:0}.zrv .pz-fc .zfx{padding-bottom:6px}.zrv .pz-fc .bt svg{width:12px;height:12px}' +
    '.zrv .pz-fc.zk{margin:2px 16px 0;padding:0}.zrv .pz-fc.zk .zhd{display:flex;align-items:center;gap:8px;margin-bottom:10px}.zrv .pz-fc.zk .zhl{flex:1;min-width:0}.zrv .pz-fc.zk .lb2{justify-content:flex-start}.zrv .pz-fc.zk .zch{margin:0;flex:none}.zrv .pz-fc.zk .zfn{margin:0;flex:none}.zrv .pz-fc.zk h3{font-size:19px}' +
    '.zrv .pz-fc .zdev{padding:12px 12px 12px;border-radius:26px 26px 30px 30px;background:linear-gradient(180deg,#2b2d31,#121315);box-shadow:0 14px 24px -12px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.12)}' +
    '.zrv .pz-fc .zscr{padding:10px 12px 8px;border-radius:16px;background:linear-gradient(180deg,#b9c5a9,#a2b194);box-shadow:inset 0 3px 8px rgba(30,45,30,.45),inset 0 -1px 0 rgba(255,255,255,.25)}.zrv .pz-fc .zlv{background:none;padding:0;box-shadow:none;border-radius:0}.zrv .pz-fc .zlv svg{display:block;width:100%;height:auto}.zrv .pz-fc .zlv .on{fill:#1e2a24;filter:none}.zrv .pz-fc .zlv .off{fill:rgba(30,42,36,.08)}' +
    '.zrv .pz-fc .zdev .bt{display:flex;gap:10px;margin-top:12px}.zrv .pz-fc .zdev .bt button{flex:1;justify-content:center;gap:5px;padding:11px 4px;border-radius:15px;border:0;background:linear-gradient(180deg,#e1e2e1,#b9bbba);color:#2b2d31;font:800 12.5px Inter,"Noto Sans Malayalam",sans-serif;box-shadow:0 3px 0 #7d7f7e,0 6px 8px rgba(0,0,0,.35)}.zrv .pz-fc .zdev .bt button:active{transform:translateY(2px);box-shadow:0 1px 0 #7d7f7e}.zrv .pz-fc .zdev .bt .st{flex:1.25;background:linear-gradient(180deg,#f3f3f2,#c9cbca);padding:11px 4px;font-size:12.5px}.zrv .pz-fc .zdev .bt svg{width:14px;height:14px}' +
    '.zrv .pz-fc.zk .gb{margin-top:14px}' +
    '.zrv .pz-fc .zled{width:132px;padding:6px;border-radius:16px;background:linear-gradient(180deg,#2b2d31,#121315);box-shadow:0 10px 18px -10px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.12)}.zrv .pz-fc .zlv{padding:7px 6px 5px;border-radius:10px;background:linear-gradient(180deg,#b9c5a9,#a2b194);box-shadow:inset 0 3px 8px rgba(30,45,30,.45)}.zrv .pz-fc .zlv .on{fill:#1e2a24;filter:none}.zrv .pz-fc .zlv .off{fill:rgba(30,42,36,.08)}' +
    '.zrv .pz-fc .zled{width:164px;padding:8px 8px 10px;border-radius:18px}.zrv .pz-fc .zfx{align-self:flex-start;padding-top:2px}.zrv .pz-fc .zfx h3{font-size:21px;line-height:1.2;margin-top:6px;overflow-wrap:break-word}.zrv .pz-fc .zch{margin-top:8px;font-size:13px;padding:5px 13px}' +
    '.zrv .pz-fc .zled .bt{display:flex;gap:6px;margin-top:9px}.zrv .pz-fc .zled .bt button{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:7px 0 6px;border-radius:12px;border:0;background:linear-gradient(180deg,#e1e2e1,#b9bbba);color:#2b2d31;font:800 10px Inter,"Noto Sans Malayalam",sans-serif;box-shadow:0 2px 0 #7d7f7e,0 4px 6px rgba(0,0,0,.35)}.zrv .pz-fc .zled .bt button:active{transform:translateY(2px);box-shadow:0 0 0 #7d7f7e}.zrv .pz-fc .zled .bt .st{flex:1.15;background:linear-gradient(180deg,#f3f3f2,#c9cbca)}.zrv .pz-fc .zled .bt svg{width:15px;height:15px}' +
    '.zrv .pz-fc.fk{margin:6px 16px 0;padding:0}.zrv .pz-fc.fk .zhd{display:flex;align-items:center;gap:8px;margin-bottom:12px}.zrv .pz-fc.fk .zhl{flex:1;min-width:0}.zrv .pz-fc.fk .lb2{justify-content:flex-start}.zrv .pz-fc.fk h3{font-size:17px;line-height:1.25;margin-top:4px}.zrv .pz-fc.fk h3 .zch,.zrv .pz-fc.fk h3 .zch span{color:#7a4b00}.zrv .pz-fc.fk .zch{display:inline-block;margin:0 0 0 6px;vertical-align:2px;font-size:10.5px;padding:3px 10px}.zrv .pz-fc.fk .zfn{margin:0;flex:none;align-self:flex-start}' +
    '.zrv .pz-fc .zfl{display:flex;align-items:center;gap:5px}.zrv .pz-fc .zfl .c{flex:1;position:relative;height:60px;border-radius:14px;background:linear-gradient(#2d3d56 0,#2d3d56 calc(50% - 1px),#0d1522 calc(50% - 1px),#0d1522 calc(50% + 1px),#243248 calc(50% + 1px));color:#fff;display:grid;place-items:center;padding:0 0 9px;font:800 25px/1 Inter,sans-serif;font-variant-numeric:tabular-nums;box-shadow:0 10px 16px -9px rgba(10,20,40,.75),inset 0 1px 0 rgba(255,255,255,.12)}.zrv .pz-fc .zfl .c small{position:absolute;bottom:4px;font-size:7px;left:0;right:0;text-align:center;font:700 9px Inter,sans-serif;letter-spacing:1.4px;color:#8fa6c4}.zrv .pz-fc .zfl i{font:800 20px Inter,sans-serif;color:#9fb4d0;font-style:normal;margin-top:-6px}' +
    '.zrv .pz-fc.fk .bt{display:grid;grid-template-columns:1.35fr 1fr 1fr;gap:8px;margin-top:14px}.zrv .pz-fc.fk .bt button{display:flex;align-items:center;justify-content:center;gap:6px;padding:12px 0;border-radius:15px;border:0;background:#e8f1f8;color:#35566e;font:800 12px Inter,"Noto Sans Malayalam",sans-serif;box-shadow:none}.zrv .pz-fc.fk .bt .st{background:linear-gradient(135deg,#1380b8,#1b5fd1);color:#fff;box-shadow:0 8px 14px -8px rgba(19,128,184,.8)}.zrv .pz-fc.fk .bt svg{width:15px;height:15px}.zrv .pz-fc.fk .gb{margin-top:14px}' +
    '.zrv .pz-fc .zr1{display:flex;align-items:center;justify-content:space-between;gap:10px}.zrv .pz-fc .zr1 .zfl{flex:none;gap:3px}.zrv .pz-fc .zr1 .zfl .c{flex:none;width:50px;height:44px;border-radius:10px;font-size:19px;padding:0 0 8px}.zrv .pz-fc .zr1 .zfl .c small{font-size:6px;bottom:3px;letter-spacing:1px}.zrv .pz-fc .zr1 .zfl i{font-size:15px;margin-top:-4px}' +
    '.zrv .pz-fc .zst{flex:none;align-self:center;width:84px;display:flex;align-items:center;justify-content:center;gap:4px;height:30px;border:0;border-radius:10px;background:linear-gradient(135deg,#1380b8,#1b5fd1);color:#fff;font:800 11px Inter,"Noto Sans Malayalam",sans-serif;box-shadow:0 5px 10px -6px rgba(19,128,184,.8)}.zrv .pz-fc .zst svg{width:11px;height:11px}.zrv .pz-fc .zr1{align-items:center;min-height:44px}.zrv .pz-fc .zr1 .zfl{height:44px;align-items:center}.zrv .pz-fc.fk .bt{grid-template-columns:1fr 1fr;margin-top:8px}.zrv .pz-fc.fk .bt button{padding:10px 0}' +
    '.zrv .pz-fc .gb{background:#dbe8f1}.zrv .pz-fc .gb i{background:linear-gradient(90deg,#1380b8,#3fa7d6)}.zrv .pz-fc .gl{color:#6a8296;opacity:1}.zrv .pz-fc p{color:#35566e}' +
    '.zrv .pz-sl{display:grid;gap:12px;padding:6px 16px 0}.zrv .pz-sc{position:relative;display:block;width:100%;text-align:left;border:0;border-radius:22px;padding:13px 14px 12px;color:#fff;cursor:pointer;overflow:hidden;box-shadow:0 8px 20px rgba(60,60,120,.16);font-family:inherit;min-height:92px}' +
    '.zrv .pz-sc:active{transform:scale(.98)}.zrv .pz-sc b{display:block;font-size:15px;font-weight:800;max-width:62%}.zrv .pz-sc .ztk{display:block;margin-top:2px;font-size:12px;font-weight:600;opacity:.95}.zrv .pz-sc .ztk span{font-weight:500;opacity:.9}' +
    '.zrv .pz-sc .zbar{display:block;height:6px;border-radius:8px;background:rgba(255,255,255,.35);margin:9px 72px 0 0;overflow:hidden}.zrv .pz-sc .zbar i{display:block;height:100%;border-radius:8px;background:#fff}.zrv .pz-sc .zpc{position:absolute;right:16px;bottom:11px;font-size:11px;font-weight:700}' +
    '.zrv .pz-sc .zdl{display:block;margin-top:6px;font-size:10.5px;font-weight:600;opacity:.92}.zrv .pz-sc .zbk{position:absolute;right:16px;top:10px;width:52px;height:52px;display:block;filter:drop-shadow(0 6px 8px rgba(0,0,0,.22))}.zrv .pz-sc .zbk svg{width:100%;height:100%;display:block;overflow:visible}' +
    '.zrv .pz-ov{margin:14px 16px 0;background:#fff;border:1px solid #e1ebf3;border-radius:20px;padding:14px 16px;box-shadow:0 4px 14px rgba(11,37,64,.05)}.zrv .pz-ov .ovt{font-weight:800;font-size:13px;color:#0b2540}.zrv .pz-ov .ovr{display:flex;justify-content:space-around;margin-top:10px;text-align:center}.zrv .pz-ov b{display:block;font-size:20px;font-weight:800;color:#0b2540}.zrv .pz-ov small{font-size:11px;color:#6b7c8d}' +
    '.zrv .pz-bk{margin-left:16px!important;display:inline-flex;align-items:center;gap:4px;border:0;background:#fff;border:1.5px solid #d6e0ea;border-radius:999px;padding:7px 14px 7px 8px;font:700 13px inherit;color:#1380b8;margin:2px 0 12px;cursor:pointer}.zrv .pz-bk svg{width:18px;height:18px;transform:rotate(180deg)}' +
    '.zrv .pz-chips{display:flex;gap:8px;overflow-x:auto;padding:12px 16px 4px}.zrv .pz-chips::-webkit-scrollbar{display:none}.zrv .pz-chips button{flex:none;display:flex;align-items:center;gap:6px;padding:7px 13px;border-radius:999px;border:1px solid #d5e3ee;background:#fff;color:#35566e;font:700 12.5px Inter,"Noto Sans Malayalam",sans-serif}.zrv .pz-chips .on{background:#1380b8;border-color:#1380b8;color:#fff}.zrv .pz-chips .dt{width:8px;height:8px;border-radius:50%}' +
    '.zrv .pz-pc{margin:10px 16px 0;background:#fff;border:1px solid #d5e3ee;border-radius:16px;padding:14px}.zrv .pz-pc .r1{display:flex;justify-content:space-between;align-items:center}.zrv .pz-pc h3{margin:0;font:800 16px Inter,"Noto Sans Malayalam",sans-serif}.zrv .pz-pc .pzbig{font:800 22px/1 Inter,sans-serif;color:#0b5d8f}.zrv .pz-pc .pzbig small{font:600 11px Inter,sans-serif;color:#6a8296;margin-left:3px}.zrv .pz-pc .pb2{height:6px;border-radius:3px;background:#e3edf3;margin-top:10px;overflow:hidden}.zrv .pz-pc .pb2 i{display:block;height:100%;background:#1380b8}.zrv .pz-pc .fo{display:flex;gap:12px;flex-wrap:wrap;margin-top:8px;font:600 11.5px Inter,"Noto Sans Malayalam",sans-serif;color:#4b6a80}.zrv .pz-pc .fo span{display:inline-flex;align-items:center;gap:4px}' +
    '.zrv .pz-cl{margin:0 16px;display:flex;flex-direction:column;gap:7px}.zrv .pz-r{display:flex;align-items:center;gap:11px;background:#fff;border:1px solid #d5e3ee;border-radius:14px;padding:10px 12px;width:100%;text-align:left;color:#0f2a3d}.zrv .pz-r .rd{width:22px;height:22px;border-radius:50%;border:2px solid #b9d3e5;display:grid;place-items:center;flex:none;color:#fff}.zrv .pz-r.dn .rd{background:#1f8f5f;border-color:#1f8f5f}.zrv .pz-r.pt .rd{background:#f0a500;border-color:#f0a500}.zrv .pz-r .rd .pi{width:12px;height:12px;stroke-width:3}.zrv .pz-r b{flex:1;font:800 13.5px Inter,"Noto Sans Malayalam",sans-serif}.zrv .pz-r b small{display:block;font:500 11px Inter,"Noto Sans Malayalam",sans-serif;color:#6a8296;margin-top:1px}' +
    '.zrv .pz-mb{margin:10px 16px 6px;display:inline-block;padding:5px 12px;border-radius:8px;background:#35566e;color:#fff;font:700 11px Inter,sans-serif;letter-spacing:.8px}.zrv .pz-dg{margin:0 16px 4px}.zrv .pz-dh{display:flex;align-items:center;gap:12px;margin:12px 0 8px}.zrv .pz-bd{width:54px;height:54px;border-radius:15px;background:#fff;border:1px solid #d5e3ee;display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 20px/1 Inter,sans-serif;color:#0f2a3d;flex:none}.zrv .pz-bd em{font:700 9.5px Inter,sans-serif;font-style:normal;letter-spacing:.8px;color:#6a8296;margin-bottom:3px}' +
    '.zrv .pz-dg.today .pz-bd{background:#1380b8;border-color:#1380b8;color:#fff;box-shadow:0 6px 14px rgba(19,128,184,.3)}.zrv .pz-dg.today .pz-bd em{color:#d3eaf6}.zrv .pz-dg.exam .pz-bd{background:#fdf3de;border-color:#f0dcae;color:#a86a00}.zrv .pz-dg.exam .pz-bd em{color:#b87400}.zrv .pz-dg.off .pz-bd{background:#f4f7fa;color:#8a9db0}.zrv .pz-fd{font:700 14px Inter,sans-serif;color:#0f2a3d}.zrv .pz-dg.today .pz-fd{color:#1380b8}.zrv .pz-xp{display:inline-block;margin-top:3px;font:600 11.5px Inter,"Noto Sans Malayalam",sans-serif;color:#a86a00;background:#fdf3de;border:1px solid #f0dcae;border-radius:999px;padding:2px 10px}' +
    '.zrv .pz-dc{margin-left:26px;border-left:2px solid #d5e3ee;padding-left:14px;display:flex;flex-direction:column;gap:8px}.zrv .pz-dg.today .pz-dc{border-color:#1380b8}.zrv .pz-dg.exam .pz-dc{border-color:#e8c97c}.zrv .pz-dc .pz-c{padding:10px 12px}' +
    '.zrv .pz-note{margin:12px 16px 0}.zrv .pz-bt2{display:flex;justify-content:center;margin:14px 16px 0}.zrv .pz-bt2 button{display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:999px;border:0;background:linear-gradient(135deg,#1E90CF,#0B5D8F);color:#fff;font:800 11px Inter,"Noto Sans Malayalam",sans-serif}' +
    '.zrv .pz-sug{margin:12px 16px 0;width:calc(100% - 32px);border-radius:14px;padding:11px 12px;background:#e4f2fb;border:1px dashed #1380b8;display:flex;align-items:center;gap:10px;text-align:left;color:#0f2a3d}.zrv .pz-sug b{flex:1;font:800 13px Inter,"Noto Sans Malayalam",sans-serif}.zrv .pz-sug b small{display:block;font:500 11.5px Inter,"Noto Sans Malayalam",sans-serif;color:#4b6a80;margin-top:2px}.zrv .pz-sug em{width:24px;height:24px;border-radius:50%;background:#1380b8;color:#fff;display:grid;place-items:center;font-style:normal}';
  document.head.appendChild(pcss);

  function mins(u) { return u * 60 + " min"; }
  function wdE(k) { return DN[parse(k).getDay()]; }

  /* subject icons (picked from the subject name) */
  var ICN = (function () {
    var sh = '<ellipse cx="36" cy="64" rx="24" ry="4" fill="rgba(0,0,0,.18)"/>', V = function (x) { return '<svg viewBox="0 0 72 72" aria-hidden="true">' + sh + x + '</svg>'; };
    var pen = function (t) { return '<g transform="' + t + '"><rect x="51" y="0" width="9" height="30" rx="2" fill="#FBC93D"/><rect x="51" y="0" width="3" height="30" rx="1.5" fill="#F4A91D"/><rect x="51" y="-5" width="9" height="6" rx="2" fill="#F28B9B"/><rect x="51" y="0" width="9" height="2.4" fill="#C9CED8"/><path d="M51 30h9l-4.5 9z" fill="#F4D3A4"/><path d="M54.300 36.200h2.400l-1.200 2.800z" fill="#2B2B36"/></g>'; };
    var gb = function (c, d, g, f) { return '<rect x="12" y="8" width="44" height="54" rx="6" fill="' + c + '"/><rect x="12" y="8" width="9" height="54" rx="4" fill="' + d + '"/><path d="M44 8h8v18l-4-3-4 3z" fill="#FBC93D"/><circle cx="35" cy="38" r="14" fill="#fff" opacity=".95"/><text x="35" y="46" text-anchor="middle" font-size="19" font-weight="800" fill="' + c + '" font-family="' + f + '">' + g + '</text>'; };
    var M = {};
    M.def = V('<path d="M12 24L19 16H56L49 24Z" fill="#F6F2E8"/><path d="M49 24L56 16V50L49 58Z" fill="#DDD6C6"/><rect x="12" y="24" width="37" height="34" rx="4" fill="#27407F"/><rect x="12" y="24" width="7" height="34" rx="3" fill="#1D3265"/><rect x="22" y="32" width="22" height="13" rx="3" fill="#fff" opacity=".92"/><rect x="25" y="36" width="12" height="2.200" rx="1.100" fill="#27407F" opacity=".7"/><rect x="25" y="40" width="8" height="2.200" rx="1.100" fill="#27407F" opacity=".45"/><path d="M40 24h6v13l-3-2.500L40 37z" fill="#E4572E"/>' + pen("rotate(38 52 24)"));
    var bt = ''; [[20, 31], [31, 31], [42, 31], [20, 40], [31, 40], [42, 40], [20, 49], [31, 49], [42, 49]].forEach(function (p, i) { bt += '<rect x="' + p[0] + '" y="' + p[1] + '" width="9" height="7" rx="2" fill="' + (i % 3 === 2 ? "#F28B3B" : "#EEF1F8") + '"/>'; });
    M.math = V('<rect x="14" y="8" width="40" height="53" rx="6" fill="#2B3A67"/><rect x="19" y="13" width="30" height="13" rx="3" fill="#BFE8D4"/><text x="46" y="23" text-anchor="end" font-size="10" font-weight="800" fill="#2B3A67" font-family="monospace">3.14</text>' + bt + '<path d="M60 10l1.800 4.200 4.200 1.800-4.200 1.800L60 22l-1.800-4.200L54 16l4.200-1.800z" fill="#FBC93D"/>');
    M.eng = V('<rect x="10" y="8" width="46" height="54" rx="6" fill="#2D7DD2"/><rect x="10" y="8" width="9" height="54" rx="4" fill="#1F5FA8"/><text x="38" y="42" text-anchor="middle" font-size="24" font-weight="800" fill="#fff" font-family="Inter,sans-serif">Aa</text><path d="M44 8h8v16l-4-3-4 3z" fill="#FBC93D"/><rect x="26" y="49" width="22" height="3" rx="1.500" fill="#fff" opacity=".6"/>');
    M.mal = V(gb("#1F9D6B", "#157A52", "അ", "'Noto Sans Malayalam',sans-serif"));
    M.hin = V(gb("#E8793A", "#C25E24", "अ", "'Noto Sans Devanagari','Noto Sans',sans-serif"));
    M.ara = V(gb("#0E8F9E", "#0A6B77", "ع", "'Noto Naskh Arabic','Noto Sans Arabic',sans-serif"));
    M.sci = V('<rect x="26" y="5" width="20" height="5" rx="2.500" fill="#8A97B5"/><path d="M29 10h14v13l17 31q3 8-5 8H17q-8 0-5-8l17-31z" fill="#DDEBFA" stroke="#6B8AB8" stroke-width="2" stroke-linejoin="round"/><path d="M19 44h34l7 12q2 6-4 6H16q-6 0-4-6z" fill="#3DBE8B"/><circle cx="30" cy="50" r="3" fill="#fff" opacity=".8"/><circle cx="42" cy="54" r="2.200" fill="#fff" opacity=".8"/><circle cx="37" cy="34" r="2" fill="#7FD6B1"/><circle cx="34" cy="26" r="1.500" fill="#7FD6B1"/>');
    M.phy = V('<g fill="none" stroke="#fff" stroke-width="3" opacity=".95"><ellipse cx="36" cy="34" rx="25" ry="10"/><ellipse cx="36" cy="34" rx="25" ry="10" transform="rotate(60 36 34)"/><ellipse cx="36" cy="34" rx="25" ry="10" transform="rotate(120 36 34)"/></g><circle cx="36" cy="34" r="6.500" fill="#FBC93D"/><circle cx="36" cy="34" r="6.500" fill="none" stroke="#F4A91D" stroke-width="1.500"/><g fill="#27407F" stroke="#fff" stroke-width="2"><circle cx="61" cy="34" r="3.500"/><circle cx="23.500" cy="55.600" r="3.500"/><circle cx="23.500" cy="12.400" r="3.500"/></g>');
    M.che = V('<rect x="8" y="52" width="56" height="8" rx="3" fill="#27407F"/><g transform="rotate(-12 24 30)"><rect x="17" y="6" width="14" height="46" rx="7" fill="#E6F0FB" stroke="#6B8AB8" stroke-width="1.800"/><path d="M18 32h12v13a6 6 0 0 1-12 0z" fill="#F2685A"/></g><rect x="40" y="10" width="14" height="44" rx="7" fill="#E6F0FB" stroke="#6B8AB8" stroke-width="1.800"/><path d="M41 30h12v17a6 6 0 0 1-12 0z" fill="#FBC93D"/><circle cx="47" cy="24" r="2" fill="#fff"/><circle cx="50" cy="17" r="1.500" fill="#fff"/>');
    M.bio = V('<path d="M34 42Q16 40 12 20Q32 20 34 42z" fill="#3DBE6B"/><path d="M38 38Q56 36 60 16Q40 16 38 38z" fill="#7BDB8F"/><path d="M34 42Q26 34 14 22" stroke="#2E8B57" stroke-width="1.500" fill="none"/><rect x="34" y="36" width="4" height="24" rx="2" fill="#2E8B57"/><ellipse cx="36" cy="60" rx="20" ry="6.500" fill="#8B5E3C"/><ellipse cx="36" cy="58.500" rx="20" ry="5.500" fill="#A67348"/>');
    M.his = V('<rect x="16" y="14" width="40" height="42" fill="#F3E3BD"/><rect x="10" y="8" width="52" height="10" rx="5" fill="#D9B779"/><rect x="10" y="52" width="52" height="10" rx="5" fill="#D9B779"/><g stroke="#B8924A" stroke-width="2" stroke-linecap="round"><path d="M23 26h26M23 32h26M23 38h16"/></g><circle cx="47" cy="45" r="7" fill="#D6453D"/>');
    M.geo = V('<circle cx="36" cy="32" r="23" fill="#3D8BE8"/><path d="M22 20q8-6 14 0t0 10q-8 6-14 0zM42 34q10-2 14 6-4 10-12 8zM24 40q6 2 4 10-8-2-4-10z" fill="#5CC27A"/><g fill="none" stroke="#fff" stroke-width="1.500" opacity=".4"><ellipse cx="36" cy="32" rx="10" ry="23"/><path d="M13 32h46"/></g><path d="M10 46Q36 70 62 46" fill="none" stroke="#27407F" stroke-width="3" stroke-linecap="round"/><rect x="26" y="60" width="20" height="4" rx="2" fill="#27407F"/>');
    M.com = V('<rect x="6" y="10" width="60" height="38" rx="5" fill="#27407F"/><rect x="10" y="14" width="52" height="30" rx="2" fill="#0F1E3D"/><text x="36" y="35" text-anchor="middle" font-size="17" font-weight="800" fill="#5CE1A9" font-family="monospace">&lt;/&gt;</text><rect x="30" y="48" width="12" height="9" fill="#8A97B5"/><rect x="21" y="56" width="30" height="5" rx="2.500" fill="#A9B4CE"/>');
    M.eco = V('<g><rect x="42" y="38" width="9" height="20" rx="2" fill="#fff" opacity=".85"/><rect x="53" y="26" width="9" height="32" rx="2" fill="#fff" opacity=".95"/><rect x="31" y="46" width="9" height="12" rx="2" fill="#fff" opacity=".7"/></g><path d="M30 34L44 22l8 6 12-14" fill="none" stroke="#FBC93D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M57 12h8v8" fill="none" stroke="#FBC93D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><g><rect x="6" y="48" width="22" height="7" rx="3.500" fill="#E3A21A"/><ellipse cx="17" cy="48" rx="11" ry="4" fill="#FBC93D"/><rect x="6" y="40" width="22" height="7" rx="3.500" fill="#E3A21A"/><ellipse cx="17" cy="40" rx="11" ry="4" fill="#FBC93D"/><ellipse cx="17" cy="32" rx="11" ry="4" fill="#FBC93D"/><rect x="6" y="32" width="22" height="7" fill="#E3A21A"/><ellipse cx="17" cy="32" rx="11" ry="4" fill="#FBC93D"/></g>');
    M.art = V('<path d="M36 8C18 8 6 20 6 34s12 26 26 26c5 0 6-4 3-7s-1-8 5-8h8c8 0 16-4 16-12C64 20 52 8 36 8z" fill="#F6E3C4"/><circle cx="22" cy="28" r="5" fill="#E8344E"/><circle cx="36" cy="20" r="5" fill="#FBC93D"/><circle cx="50" cy="26" r="5" fill="#2D7DD2"/><circle cx="20" cy="42" r="5" fill="#3DBE6B"/><g transform="rotate(35 56 40)"><rect x="53" y="22" width="5" height="26" rx="2.500" fill="#8B5E3C"/><rect x="52" y="46" width="7" height="5" fill="#C9CED8"/><path d="M52 51h7l-3.500 9z" fill="#E8344E"/></g>');
    M.spo = V('<circle cx="36" cy="34" r="24" fill="#fff"/><path d="M36 22l9 6.500-3.500 10.500h-11L27 28.500z" fill="#2B2F45"/><path d="M36 22V11M45 28.500l10-4M41.500 39l7 8.500M30.500 39l-7 8.500M27 28.500l-10-4" stroke="#2B2F45" stroke-width="2.500" stroke-linecap="round"/><g fill="#2B2F45"><path d="M46 12l9 5-3 8-8-1z" opacity=".85"/><path d="M14 20l8-6 4 7-6 5z" opacity=".85"/><path d="M52 44l5-5 4 8-6 4z" opacity=".85"/><path d="M12 42l6-2 3 8-7 3z" opacity=".85"/></g><circle cx="36" cy="34" r="24" fill="none" stroke="#C9CED8" stroke-width="1.500"/>');
    var R = [[/social|സാമൂഹ്യ|civic|politic|geog|ഭൂമിശാസ്ത്ര|ഭൂമി/, "geo"], [/math|കണക്ക്|ഗണിത|algebra|geometr/, "math"], [/malayalam|മലയാളം/, "mal"], [/english|ഇംഗ്ലീഷ്/, "eng"], [/hindi|ഹിന്ദി/, "hin"], [/physic|ഭൗതിക/, "phy"], [/chem|രസതന്ത്ര/, "che"], [/bio|ജീവശാസ്ത്ര|zoolog|botan/, "bio"], [/histor|ചരിത്ര/, "his"], [/comput|\bit\b|ഐടി|ഐ ടി|കമ്പ്യൂട്ടർ|program/, "com"], [/econ|account|business|commerce|ധനതത്വ|കൊമേഴ്സ്|കൊമേഴ്‌സ്|അക്കൗണ്ട്/, "eco"], [/\bart|draw|paint|ചിത്ര/, "art"], [/\bpe\b|sport|physical ed|കായിക/, "spo"], [/science|ശാസ്ത്ര/, "sci"]];
    return function (name) { var n = String(name || "").toLowerCase(); for (var i = 0; i < R.length; i++) if (R[i][0].test(n)) { var k = R[i][1]; return M[k === "eng" ? "eng" : k] || M.def; } return M.def; };
  })();
  function view(fresh) {
    setL();
    var p = load(); if (!p) { setup(); return; }
    if (!el) { el = document.createElement("div"); el.className = "zrv"; el.setAttribute("role", "dialog"); document.body.appendChild(el); }
    clearInterval(tick);
    var tk = todayK(), all = allItems(p);
    var subsBy = p.subjects.map(function (s, si) { return { s: s, si: si }; }).sort(function (a, b) { return a.s.date < b.s.date ? -1 : 1; });
    var nextS = subsBy.filter(function (x) { return x.s.date >= tk; })[0];
    var doneN = all.filter(function (it) { return p.done[it.id]; }).length;
    var sc = schedule(p), today = sc.map[tk] || { items: [], rev: [], exam: [], off: false };
    var last = p.subjects.reduce(function (m, s) { return s.date > m ? s.date : m; }, tk);
    if (!SELD || SELD < tk || SELD > last) SELD = tk;
    if (SELS >= p.subjects.length) SELS = -1;
    var byId = {}; all.forEach(function (it) { byId[it.id] = it; });
    function nCnt(si) { return p.notes.filter(function (n) { return n.s === si; }).length; }
    function tItemsFor(k) {
      var out = [];
      if (k === tk) {
        all.forEach(function (it) { if (p.done[it.id] === tk || (p.part[it.id] && p.part[it.id].d === tk)) out.push({ it: it, u: it.u, k: p.done[it.id] === tk ? "dn" : "pt" }); });
      }
      ((sc.map[k] || {}).items || []).forEach(function (x) { if (!out.some(function (y) { return y.it.id === x.it.id; })) out.push({ it: x.it, u: x.u, rest: x.rest, k: "" }); });
      return out;
    }
    var cur = null;
    if (nextS) { cur = tItemsFor(tk).filter(function (x) { return !x.k; })[0]; if (today.rev.length || (today.off && !cur)) cur = null; }
    /* ---- header ---- */
    var h = '<div class="pz"><div class="pz-top"><img class="pz-hi" src="/img/photo/revision.webp?v=1" alt=""><div class="tt2"><small>My study plan</small><h1>Revision Plan</h1></div>' +
      '<button class="pz-ib" id="rv-ed" aria-label="Edit plan">' + ic("edit") + '</button><button class="pz-ib r" id="rv-del" aria-label="Delete plan">' + ic("trash") + '</button><button class="pz-ib cl" id="rv-x" aria-label="Close">' + ic("x") + '</button></div>';
    if (!nextS) {
      h += '<div class="done-all">🎉 All your exams are over!<br>You finished ' + doneN + ' of ' + all.length + ' chapters. Make a new plan for your next exam.</div></div>';
      el.innerHTML = h; open1(); el.scrollTop = 0; wire(); return;
    }
    /* ---- focus card ---- */
    var H = p.hours, used = 0;
    all.forEach(function (it) { if (p.done[it.id] === tk) used += p.part[it.id] ? 1 : it.u; else if (p.part[it.id] && p.part[it.id].d === tk) used += 0.5; });
    var gpct = Math.min(100, Math.round(used / H * 100)), freeMin = Math.max(0, Math.round((H - used) * 60));
    var tm = null;
    if (cur) {
      tm = p.timer && p.timer.id === cur.it.id ? p.timer : { id: cur.it.id, left: cur.u * 3600, run: false };
      var cs = p.subjects[cur.it.s];
      h += '<div class="pz-fc fk"><div class="zhd"><div class="zhl"><div class="lb2">Now studying</div><h3>' + esc(cs.name) + ' <span class="zch"><span>Chapter</span> ' + cur.it.c + (cur.rest ? ' (rest)' : '') + '</span></h3></div><button class="zfn" id="rv-fn" aria-label="Notes">' + ic("note", "s") + '</button></div>' +
        '<div class="zr1"><div class="zfl" id="rv-tt">' + flip(tLeft(tm)) + '</div><button class="zst" id="rv-tm">' + ic("play", "s") + '<span id="rv-ts">Start</span></button></div>' +
        '<div class="bt"><button data-a="d">' + ic("check", "s") + '<span>Done</span></button><button data-a="p">' + ic("half", "s") + '<span>Partly</span></button></div>';
    } else if (today.rev.length) {
      h += '<div class="pz-fc"><div class="r1"><div><div class="lb2">Today</div><h3>Full revision</h3></div></div><p>' + today.rev.map(function (si) { var s = p.subjects[si]; return esc(s.name) + ' – exam tomorrow' + (s.imp.length ? ' · focus on <span>Ch.</span> ' + s.imp.join(", ") : ''); }).join("<br>") + '</p>';
    } else if (today.exam.length) {
      h += '<div class="pz-fc"><div class="r1"><div><div class="lb2">Today</div><h3>Exam day</h3></div></div><p>' + today.exam.map(function (s) { return esc(s.name); }).join(", ") + ' exam. All the best!</p>';
    } else if (today.off && !tItemsFor(tk).length) {
      h += '<div class="pz-fc"><div class="r1"><div><div class="lb2">Today</div><h3>Day off</h3></div></div><p>Rest well today.</p>';
    } else {
      h += '<div class="pz-fc"><div class="r1"><div><div class="lb2">Today</div><h3>Today\'s plan is done</h3></div></div>';
    }
    h += '<div class="gb"><i style="width:' + gpct + '%"></i></div><div class="gl">Today\'s goal · ' + (Math.round(used * 10) / 10) + ' / ' + H + ' hrs</div></div>';
    if (fresh) h += '<div class="note g pz-note">✓ Your plan is ready. Each subject finishes before its own exam, the day before each exam is for revision, and tough chapters get more time.</div>';
    if (sc.over) h += '<div class="note w pz-note">⚠️ Some chapters do not fit in your study time. Try to study a little extra each day.</div>';
    if (!cur && !today.rev.length && !today.exam.length) {
      var nk = Object.keys(sc.map).filter(function (k) { return k > tk && sc.map[k].items.length; }).sort()[0], nx = nk && sc.map[nk].items[0];
      if (nx) h += '<button class="pz-sug" data-pull="' + nx.it.id + '"><b>' + (freeMin ? 'You still have ' + hm(freeMin) + ' free' : 'Today\'s plan is done!') + '<small>Start ' + (dd(tk, nk) === 1 ? 'tomorrow' : fmtW(nk)) + '\'s ' + esc(p.subjects[nx.it.s].name) + ' · <span>Ch.</span> ' + nx.it.c + ' now?</small></b><em>' + ic("plus", "s") + '</em></button>';
    }
    /* ---- tabs ---- */
    h += '<div class="pz-tabs"><button data-t="d"' + (TAB === "d" ? ' class="on"' : '') + '>' + ic("cal") + '<span>Date</span></button><button data-t="s"' + (TAB === "s" ? ' class="on"' : '') + '>' + ic("layers") + '<span>Subject</span></button><button data-t="a"' + (TAB === "a" ? ' class="on"' : '') + '>' + ic("list") + '<span>View all</span></button></div>';

    function card(x, k, isCur) {
      var s = p.subjects[x.it.s], col = COL[x.it.s % COL.length], tg = (x.it.imp ? '<span class="pz-tg">' + ic("star") + '<span>Important</span></span>' : '') + (x.it.hard ? '<span class="pz-tg r">' + ic("flame") + '<span>Tough</span></span>' : '');
      return '<button class="pz-c" data-id="' + x.it.id + '"><div class="mn"><b><span>Ch.</span> ' + x.it.c + (x.rest ? ' (rest)' : '') + '</b><div class="sb"><span class="dt" style="background:' + col + '"></span><span>' + esc(s.name) + '</span><span>' + ic("clock", "s") + '<span>' + mins(x.u) + '</span></span></div></div>' + (isCur ? '<span class="go" id="rv-go1">Start</span>' : tg) + '</button>';
    }
    function dayCards(k, plain) {
      var d = sc.map[k] || { items: [], rev: [], exam: p.subjects.filter(function (s) { return s.date === k; }), off: false }, out = "";
      function row(cls, crx, c) { return plain ? c : '<div class="pz-ti ' + cls + '"><div class="cr">' + crx + '</div>' + c + '</div>'; }
      d.exam.forEach(function (s) { out += row("", "", '<div class="pz-c pex"><div class="mn"><b>Exam</b><div class="sb"><span class="dt" style="background:' + COL[p.subjects.indexOf(s) % COL.length] + '"></span><span>' + esc(s.name) + '</span></div></div><span style="color:#b87400">' + ic("trophy") + '</span></div>'); });
      d.rev.forEach(function (si) { var s = p.subjects[si]; out += row("", "", '<div class="pz-c prv"><div class="mn"><b>Revision</b><div class="sb"><span class="dt" style="background:' + COL[si % COL.length] + '"></span><span>' + esc(s.name) + '</span><span>' + ic("rep", "s") + '<span>Exam tomorrow</span></span></div></div></div>'); });
      var its = tItemsFor(k);
      its.forEach(function (x) { var isC = cur && x.it.id === cur.it.id && k === tk; out += row(x.k || (isC ? 'now' : ''), x.k === "dn" ? ic("check") : x.k === "pt" ? ic("half") : '', card(x, k, isC)); });
      if (!out && d.off) out = row("", "", '<div class="pz-c prs"><span style="color:#8a9db0">' + ic("moon") + '</span><div class="mn"><b style="font-weight:600">Rest day</b></div></div>');
      return { html: out, n: its.filter(function (x) { return !x.k; }).length, min: its.reduce(function (a, x) { return a + x.u * 60; }, 0), items: its };
    }
    function kind(k) { var d = sc.map[k], hasEx = p.subjects.some(function (s) { return s.date === k; }); return hasEx ? "e" : d && d.rev.length ? "v" : d && d.items.length ? "s" : ""; }
    function acc(key, open, icn, title, sub) { return '<button class="pz-ac' + (open ? ' on' : '') + '" data-acc="' + key + '"><span class="ni">' + ic(icn) + '</span><b>' + title + (sub ? '<small>' + sub + '</small>' : '') + '</b><em>' + ic("chev", "s") + '</em></button>'; }
    function notesList() {
      var tot = p.notes.length;
      return '<div class="pz-gap"></div>' + acc("n", OPN, "note", "Important notes", tot ? tot + (tot > 1 ? ' notes' : ' note') : 'No notes yet') + (OPN ? '<div class="pz-nt">' + p.subjects.map(function (s, si) {
        var c = nCnt(si); return '<button class="pz-n" data-ns="' + si + '"><span class="ni">' + ic("note") + '</span><b>' + esc(s.name) + '<small>' + (c ? c + (c > 1 ? ' notes' : ' note') : 'No notes yet') + '</small></b><em>' + (c ? ic("chev", "s") : ic("plus", "s") + '<span>Add</span>') + '</em></button>';
      }).join("") + '</div>' : '');
    }
    if (TAB === "d") {
      var ks = []; for (var k = tk; k <= last && ks.length < 120; k = add(k, 1)) ks.push(k);
      var sd = parse(SELD), pm = new Date(sd.getFullYear(), sd.getMonth() - 1, 1), nm = new Date(sd.getFullYear(), sd.getMonth() + 1, 1);
      h += '<div class="pz-mh"><button class="pv" data-mv="-1">' + ic("chev", "s") + '<span data-noi18n>' + MFULL[pm.getMonth()] + '</span></button><b id="pz-mt" data-noi18n>' + MFULL[sd.getMonth()] + ' ' + sd.getFullYear() + '</b><button data-mv="1"><span data-noi18n>' + MFULL[nm.getMonth()] + '</span>' + ic("chev", "s") + '</button></div>';
      h += '<div class="pz-ds" id="pz-ds">' + ks.map(function (k) { var d = parse(k); return '<button class="pz-d' + (k === SELD ? ' on' : '') + '" data-k="' + k + '"><b>' + d.getDate() + '</b><span data-noi18n>' + DNS[d.getDay()] + '</span><i class="' + kind(k) + '"></i></button>'; }).join("") + '</div>';
      var dc = dayCards(SELD), pend = dc.items.filter(function (x) { return !x.k; }).length;
      h += '<div class="pz-sm"><span>Pending <b>' + pend + (pend === 1 ? ' task' : ' tasks') + '</b></span><span>Total <b>' + dc.min + ' min</b></span></div>';
      h += '<div class="pz-h2">' + (SELD === tk ? "Today's Schedule" : '<span data-noi18n>' + fmtW(SELD) + '</span>') + '</div>';
      h += '<div class="pz-tl">' + (dc.html || '<div class="pz-ti"><div class="cr"></div><div class="pz-c prs"><div class="mn"><b style="font-weight:600">Nothing planned</b></div></div></div>') + '</div>';
      h += notesList();
      var up = subsBy.filter(function (x) { return x.s.date >= tk; });
      h += acc("e", OPE, "trophy", "Upcoming exams", up.length + (up.length === 1 ? ' exam' : ' exams')) + (!OPE ? '' : up.map(function (x, i) {
        var s = x.s, n = dd(tk, s.date), tot = s.n, dn = all.filter(function (it) { return it.s === x.si && p.done[it.id]; }).length;
        return '<div class="pz-ex' + (i === 0 ? ' nx' : '') + '"><div class="xtt"><span class="xti">' + ic("trophy") + '</span><b>' + esc(s.name) + '<small><span data-noi18n>' + DNS[parse(s.date).getDay()] + ', ' + fmt(parse(s.date)) + '</span></small></b><div class="dl">' + n + '<small>' + (n === 1 ? 'day left' : 'days left') + '</small></div></div><div class="pb2"><i style="width:' + Math.round(dn * 100 / tot) + '%"></i></div><div class="fo"><span>' + dn + '/' + tot + ' chapters</span><span>Revision <span data-noi18n>' + fmt(parse(revDay(s))) + '</span></span></div></div>';
      }).join("")) ;
    } else if (TAB === "s") {
      if (SELS < 0) {
        var SG = [["#4C5BD4", "#8793F0"], ["#0E9F8E", "#52C7B8"], ["#E8793A", "#F6AE76"], ["#D6457A", "#F08DB0"], ["#2D7DD2", "#6DB3F2"], ["#7B4FD6", "#AE8BF0"], ["#2F9E5F", "#74CB98"], ["#C9902B", "#EFC269"]];
        var totC = 0, totD = 0;
        h += '<div class="pz-sl">' + p.subjects.map(function (s, si) {
          var dn = all.filter(function (it) { return it.s === si && p.done[it.id]; }).length, pc = Math.round(dn * 100 / s.n), g = SG[si % SG.length], sd = dd(tk, s.date);
          totC += s.n; totD += dn;
          return '<button class="pz-sc" data-si="' + si + '" style="background:linear-gradient(135deg,' + g[0] + ',' + g[1] + ')"><span class="zbk">' + ICN(s.name) + '</span><b>' + esc(s.name) + '</b><span class="ztk">' + dn + ' / ' + s.n + ' <span>chapters</span></span><span class="zbar"><i style="width:' + pc + '%"></i></span><span class="zpc">' + pc + '%</span>' +
            '<span class="zdl">' + (sd >= 0 ? sd + (sd === 1 ? ' day left' : ' days left') : 'Exam over') + '</span></button>';
        }).join("") + '</div>';
        h += '<div class="pz-ov"><div class="ovt">Overall progress</div><div class="ovr"><div><b>' + p.subjects.length + '</b><small>Subjects</small></div><div><b>' + totC + '</b><small>Total chapters</small></div><div><b>' + totD + '</b><small>Completed</small></div></div></div>';
      } else {
      var S = p.subjects[SELS], sdn = all.filter(function (it) { return it.s === SELS && p.done[it.id]; }).length, sn = dd(tk, S.date);
      h += '<button class="pz-bk" data-back="1">' + ic("chev", "s") + '<span>Subjects</span></button>';
      h += '<div class="pz-pc"><div class="r1"><h3>' + esc(S.name) + '</h3><div class="pzbig">' + sdn + '/' + S.n + '<small>chapters</small></div></div><div class="pb2"><i style="width:' + Math.round(sdn * 100 / S.n) + '%"></i></div><div class="fo">' +
        (sn >= 0 ? '<span>' + ic("trophy", "s") + '<span>' + sn + (sn === 1 ? ' day left' : ' days left') + '</span></span>' : '<span>' + ic("check", "s") + '<span>Exam over</span></span>') + '<span>' + ic("cal", "s") + '<span><span data-noi18n>' + DNS[parse(S.date).getDay()] + ', ' + fmt(parse(S.date)) + '</span></span></span>' + (sn > 0 ? '<span>' + ic("rep", "s") + '<span>Revision <span data-noi18n>' + fmt(parse(revDay(S))) + '</span></span></span>' : '') + '</div></div>';
      h += '<div class="pz-h2">Chapters</div><div class="pz-cl">' + all.filter(function (it) { return it.s === SELS; }).map(function (it) {
        var st = p.done[it.id] ? 'dn' : p.part[it.id] ? 'pt' : '', tg = (it.imp ? '<span class="pz-tg">' + ic("star") + '<span>Important</span></span>' : '') + (it.hard ? '<span class="pz-tg r">' + ic("flame") + '<span>Tough</span></span>' : '');
        return '<button class="pz-r ' + st + '" data-id="' + it.id + '"><span class="rd">' + (st === 'dn' ? ic("check") : st === 'pt' ? ic("half") : '') + '</span><b><span>Ch.</span> ' + it.c + (p.part[it.id] && p.part[it.id].note ? '<small>' + esc(p.part[it.id].note) + '</small>' : '') + '</b>' + tg + '</button>';
      }).join("") + '</div>';
      var c0 = nCnt(SELS);
      h += '<div class="pz-h2"><span>Important notes</span></div><div class="pz-nt"><button class="pz-n" data-ns="' + SELS + '"><span class="ni">' + ic("note") + '</span><b>' + esc(S.name) + '<small>' + (c0 ? c0 + (c0 > 1 ? ' notes' : ' note') : 'No notes yet') + '</small></b><em>' + (c0 ? ic("chev", "s") : ic("plus", "s") + '<span>Add</span>') + '</em></button></div>';
      }
    } else {
      var lastMo = -1;
      for (var k2 = tk; k2 <= last; k2 = add(k2, 1)) {
        var dcx = dayCards(k2, true); if (!dcx.html) continue;
        var d2 = parse(k2), exs = p.subjects.filter(function (s) { return s.date === k2; }), dgk = k2 === tk ? 'today' : exs.length ? 'exam' : (sc.map[k2] && sc.map[k2].off && !sc.map[k2].items.length && !sc.map[k2].rev.length) ? 'off' : '';
        if (d2.getMonth() !== lastMo) { lastMo = d2.getMonth(); h += '<div class="pz-mb" data-noi18n>' + MFULL[lastMo].toUpperCase() + ' ' + d2.getFullYear() + '</div>'; }
        h += '<div class="pz-dg ' + dgk + '"><div class="pz-dh"><span class="pz-bd"><em data-noi18n>' + MS[d2.getMonth()].toUpperCase() + '</em>' + d2.getDate() + '</span><div><div class="pz-fd" data-noi18n>' + DN[d2.getDay()] + '</div>' + (exs.length ? '<span class="pz-xp">' + exs.map(function (s) { return esc(s.name); }).join(", ") + ' exam</span>' : '') + '</div></div><div class="pz-dc">' + dcx.html + '</div></div>';
      }
    }
    h += '<p class="zpvn" style="margin:18px 16px 24px;padding:10px 12px;border-radius:12px;background:#eef6fb;color:#3c5566;font:600 11.5px/1.5 Inter,\'Noto Sans Malayalam\',sans-serif;text-align:center">🔒 Your plan and notes are saved only on this phone. ZEST does not store them anywhere.</p></div>';
    el.innerHTML = h; open1();
    wire();

    function re() { var y = el.scrollTop; view(false); el.scrollTop = y; }
    function wire() {
      var q = function (s) { return el.querySelector(s); };
      q("#rv-x").onclick = close;
      q("#rv-ed").onclick = function () { clearInterval(tick); setup(p); };
      q("#rv-del").onclick = function () { if (confirm("Delete this revision plan and its notes?")) { try { localStorage.removeItem(KEYF()); } catch (e) {} setup(); } };
      if (!nextS) return;
      el.querySelectorAll(".pz-tabs button").forEach(function (b) { b.onclick = function () { TAB = b.dataset.t; if (TAB === "s") SELS = -1; view(false); el.scrollTop = 0; }; });
      el.querySelectorAll("[data-id]").forEach(function (t) { t.onclick = function (e) { if (e.target.id === "rv-go1") return; sheet(p, byId[t.dataset.id], re); }; });
      el.querySelectorAll("[data-acc]").forEach(function (t) { t.onclick = function () { if (t.dataset.acc === "n") OPN = !OPN; else OPE = !OPE; re(); }; });
      el.querySelectorAll("[data-ns]").forEach(function (t) { t.onclick = function () { notes(p, +t.dataset.ns); }; });
      el.querySelectorAll("[data-si]").forEach(function (t) { t.onclick = function () { SELS = +t.dataset.si; re(); el.scrollTop = 0; }; });
      el.querySelectorAll("[data-back]").forEach(function (t) { t.onclick = function () { SELS = -1; re(); el.scrollTop = 0; }; });
      el.querySelectorAll(".pz-d").forEach(function (t) { t.onclick = function () { SELD = t.dataset.k; re(); }; });
      var ds = q("#pz-ds");
      if (ds) {
        var on = ds.querySelector(".on"); if (on) ds.scrollLeft = on.offsetLeft - (ds.clientWidth - on.offsetWidth) / 2;
        el.querySelectorAll("[data-mv]").forEach(function (b) { b.onclick = function () {
          var sd2 = parse(SELD), tg = new Date(sd2.getFullYear(), sd2.getMonth() + (+b.dataset.mv), 1), tkk = iso(tg), cand = null;
          ds.querySelectorAll(".pz-d").forEach(function (d) { if (!cand && d.dataset.k >= tkk && parse(d.dataset.k).getMonth() === tg.getMonth()) cand = d; });
          if (!cand && +b.dataset.mv < 0) cand = ds.querySelector(".pz-d");
          if (cand) { SELD = cand.dataset.k; re(); }
        }; });
      }
      var sg = q(".pz-sug"); if (sg) sg.onclick = function () { (p.pull[tk] = p.pull[tk] || []).push(sg.dataset.pull); Object.keys(p.pull).forEach(function (k) { if (k < tk) delete p.pull[k]; }); save(p); re(); };
      var fn = q("#rv-fn"); if (fn) fn.onclick = function () { notes(p, cur.it.s); };
      if (cur) {
        var cid = cur.it.id;
        el.querySelectorAll(".pz-fc .bt button[data-a]").forEach(function (b) { b.onclick = function () { if (b.dataset.a === "d") { p.done[cid] = tk; p.timer = null; save(p); re(); } else sheet(p, byId[cid], re); }; });
        var tmB = q("#rv-tm");
        tmB.onclick = function () { var t = p.timer && p.timer.id === cid ? p.timer : { id: cid, left: cur.u * 3600, run: false }; if (t.run) { t.left = tLeft(t); t.run = false; } else { t.at = Date.now(); t.run = true; } p.timer = t; save(p); paint(); };
        var g1 = q("#rv-go1"); if (g1) g1.onclick = function (e) { e.stopPropagation(); tmB.click(); el.scrollTop = 0; };
        var paint = function () {
          var t = p.timer && p.timer.id === cid ? p.timer : { left: cur.u * 3600, run: false }, l = tLeft(t), tot = cur.u * 3600;
          q("#rv-tt").innerHTML = flip(l); q("#rv-ts").textContent = t.run ? 'Pause' : (l < tot ? 'Resume' : 'Start');
          tmB.querySelector("svg").innerHTML = t.run ? IC.pause : IC.play;
          if (t.run && l <= 0) { t.run = false; t.left = 0; save(p); try { navigator.vibrate && navigator.vibrate(400); } catch (e) {} }
        };
        paint(); tick = setInterval(function () { if (!document.body.contains(tmB)) return clearInterval(tick); paint(); }, 1000);
      }
    }
  }

  /* red 7-segment LED timer */
  var SGM = { 0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc", 5: "afgcd", 6: "afgedc", 7: "abc", 8: "abcdefg", 9: "abcdfg" };
  function led(sec) {
    var h = Math.min(99, Math.floor(sec / 3600)), m = Math.floor(sec % 3600 / 60), x = sec % 60, str = ("0" + h).slice(-2) + ("0" + m).slice(-2) + ("0" + x).slice(-2);
    var W = 30, Hh = 60, t = 6, oy = 12, out = "", P = function (pts, on) { return '<polygon points="' + pts.map(function (q) { return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" ") + '" class="' + (on ? "on" : "off") + '"/>'; };
    function hs(x1, x2, y, on) { return P([[x1, y], [x1 + t / 2, y - t / 2], [x2 - t / 2, y - t / 2], [x2, y], [x2 - t / 2, y + t / 2], [x1 + t / 2, y + t / 2]], on); }
    function vs(x, y1, y2, on) { return P([[x, y1], [x + t / 2, y1 + t / 2], [x + t / 2, y2 - t / 2], [x, y2], [x - t / 2, y2 - t / 2], [x - t / 2, y1 + t / 2]], on); }
    var ox = 6;
    for (var i = 0; i < 6; i++) {
      var d = SGM[str.charAt(i)], on = function (k) { return d.indexOf(k) > -1; }, x0 = ox, y0 = oy, g = 1.5;
      out += hs(x0 + t / 2 + g, x0 + W - t / 2 - g, y0 + t / 2, on("a")) + hs(x0 + t / 2 + g, x0 + W - t / 2 - g, y0 + Hh / 2, on("g")) + hs(x0 + t / 2 + g, x0 + W - t / 2 - g, y0 + Hh - t / 2, on("d")) +
        vs(x0 + t / 2, y0 + t / 2 + g, y0 + Hh / 2 - g, on("f")) + vs(x0 + W - t / 2, y0 + t / 2 + g, y0 + Hh / 2 - g, on("b")) +
        vs(x0 + t / 2, y0 + Hh / 2 + g, y0 + Hh - t / 2 - g, on("e")) + vs(x0 + W - t / 2, y0 + Hh / 2 + g, y0 + Hh - t / 2 - g, on("c"));
      ox += W + 6;
      if (i === 1 || i === 3) { out += '<rect x="' + ox + '" y="' + (oy + 16) + '" width="6" height="6" class="on"/><rect x="' + ox + '" y="' + (oy + Hh - 22) + '" width="6" height="6" class="on"/>'; ox += 16; }
    }
    return '<svg viewBox="0 0 ' + (ox) + ' 84" aria-hidden="true"><g transform="skewX(-6) translate(8 0)">' + out + '</g></svg>';
  }

  function flip(sec) {
    var h = Math.min(99, Math.floor(sec / 3600)), m = Math.floor(sec % 3600 / 60), x = sec % 60, p2 = function (n) { return ("0" + n).slice(-2); };
    return '<div class="c">' + p2(h) + '<small>HOUR</small></div><i>:</i><div class="c">' + p2(m) + '<small>MIN</small></div><i>:</i><div class="c">' + p2(x) + '<small>SEC</small></div>';
  }
  function tLeft(t) { return Math.max(0, Math.round(t.run ? t.left - (Date.now() - t.at) / 1000 : t.left)); }
  function mm(s) { var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ":" + ("0" + m).slice(-2) : m) + ":" + ("0" + x).slice(-2); }
  function hm(min) { var h = Math.floor(min / 60), m = Math.round(min % 60); return ((h ? h + " hr " : "") + (m ? m + " min" : "")).trim(); }

  document.addEventListener("zsecchange", function () { try { if (el && el.classList.contains("on") && load() && typeof view === "function" && el.querySelector(".pz-tabs")) { var y = el.scrollTop; view(false); el.scrollTop = y; } } catch (e) {} });
  window.ZestRev = { open: function () { try { if (window.ZestSec && localStorage.getItem("zestSecEn") == null) ZestSec.set(true); } catch (e) {} TAB = "s"; SELD = null; SELS = -1; OPN = false; OPE = false; load() ? view(false) : setup(); }, close: close };
})();
