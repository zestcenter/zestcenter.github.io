/* ZEST Gallery – photos/videos posted in the Telegram group with #ഗാലറി.
   Home section (app only) + full gallery page + photo viewer + video player. */
(function () {
  if (window.ZestGallery) return;
  var ML = !!(window.ZestLang && ZestLang.get && ZestLang.get() === "ml");
  function T(m, e) { return ML ? m : e; }
  var API = "https://lauftdyrlnhbimqokgye.supabase.co/rest/v1/gallery?select=id,kind,title,body,event_date,event_date_end,yt_id,vertical,created_at,gallery_photos(url,tg_message_id)&published=eq.true&order=created_at.desc&limit=80";
  var KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxhdWZ0ZHlybG5oYmltcW9rZ3llIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM5ODQ4MTEsImV4cCI6MjEwOTU2MDgxMX0.ysNN5nbJrBevp6SNiyVMB0RUhsdJrUli0dn5FRKD8qk";
  var CK = "zestGal1", ITEMS = [];
  var F = '"Noto Sans Malayalam",Inter,system-ui,sans-serif';
  var MON = ML ? ["ജനുവരി", "ഫെബ്രുവരി", "മാർച്ച്", "ഏപ്രിൽ", "മേയ്", "ജൂൺ", "ജൂലൈ", "ഓഗസ്റ്റ്", "സെപ്റ്റംബർ", "ഒക്ടോബർ", "നവംബർ", "ഡിസംബർ"] : ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var ML = ["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"];
  var MS = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
  function dd(d) { if (!d) return ""; var p = d.split("-"); return +p[2] + " " + MS[+p[1] - 1] + " " + p[0]; }
  function meta(it) { var sb = String(it.body || "").split("\n")[0].trim(); if (!sb && !it.event_date) return ""; return '<div class="zg-sr">' + (sb ? '<span class="zg-sub">' + esc(sb) + '</span>' : "<span></span>") + (it.event_date ? (function (d, e) { var t = d[1] + ' ' + d[0]; if (e && e[0]) t += e[1] === d[1] ? '-' + e[0] : '-' + e[1] + ' ' + e[0]; return '<span class="zg-cal"><i>' + d[2] + '</i><b>' + t + '</b></span>'; })(dd(it.event_date).split(" "), it.event_date_end ? dd(it.event_date_end).split(" ") : null) : "") + '</div>'; }
  function meta0(it) { return it.event_date ? '<span class="zg-meta">' + dd(it.event_date) + '</span>' : ""; }
  function dt(d) { if (!d) return ""; var p = d.split("-"); return +p[2] + " " + MON[+p[1] - 1] + " " + p[0]; }
  function mk(d) { var x = new Date(d); return MON[x.getMonth()] + " " + x.getFullYear(); }
  function photos(it) { return (it.gallery_photos || []).slice().sort(function (a, b) { return a.tg_message_id - b.tg_message_id; }).map(function (p) { return p.url; }); }
  function thumb(it) { return "https://i.ytimg.com/vi/" + it.yt_id + (it.vertical ? "/oardefault.jpg" : "/maxresdefault.jpg"); }
  function ready(it) { return it.kind === "video" ? !!it.yt_id : photos(it).length > 0; }

  var css = document.createElement("style");
  css.textContent =
    '#zgh{order:98;padding:26px 16px 22px;font-family:' + F + ';color:#0b2a3d;display:none}html.zapp[data-zt=home] #zgh.on{display:block}' +
    '#zgh .tg,#zgal .tg{display:flex;align-items:center;gap:9px;font:500 15px ' + F + ';color:#3d5361}#zgh .tg i{width:12px;height:12px;border-radius:50%;border:3px solid #1380b8;box-shadow:inset 0 0 0 2px #fff,inset 0 0 0 6px #1380b8}' +
    '#zgh h2{margin:6px 0 14px;font:800 calc(21px*var(--zfz,1))/1.3 ' + F + ';white-space:nowrap;color:#0b2a3d}' +
    '.zg-tabs{display:flex;gap:20px;white-space:nowrap;border-bottom:2px solid #dbe9f2;margin-bottom:14px}.zg-tabs button{all:unset;cursor:pointer;padding:0 2px 10px;font:800 15px ' + F + ';color:#7a90a0;position:relative}' +
    '.zg-tabs button.on{color:#0b3d5c}.zg-tabs button.on:after{content:"";position:absolute;left:0;right:0;bottom:-2px;height:3px;border-radius:3px;background:linear-gradient(90deg,#1380b8,#3fa7d6)}' +
    '.zg-rh{display:flex;align-items:center;margin:6px 0 12px}.zg-rh span{display:inline-flex;align-items:center;gap:8px;padding:6px 14px 6px 10px;border-radius:999px;background:linear-gradient(90deg,#e3f1fa,#f4f9fc);font:800 14.5px ' + F + ';color:#0b3d5c}.zg-rh span:before{content:"";width:4px;height:16px;border-radius:4px;background:linear-gradient(#3fa7d6,#1380b8)}' +
    '.zg-rw{position:relative}.zg-ar{all:unset;cursor:pointer;position:absolute;right:-4px;top:calc(50% - 30px);width:36px;height:36px;border-radius:50%;background:#fff;color:#1380b8;display:grid;place-items:center;font:800 22px/1 Inter,sans-serif;padding-bottom:2px;box-sizing:border-box;box-shadow:0 8px 18px -6px rgba(11,61,92,.45);z-index:3}.zg-ar[hidden]{display:none}' +
    '.zg-rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 18px;margin:0 -2px;scrollbar-width:none}.zg-rail::-webkit-scrollbar{display:none}' +
    '.zg-ac{flex:0 0 66%;scroll-snap-align:start;border-radius:20px;background:#fff;box-shadow:0 14px 26px -18px rgba(11,42,61,.6);overflow:hidden;cursor:pointer}' +
    '.zg-vc{flex:0 0 66%;scroll-snap-align:start;border-radius:20px;background:#fff;box-shadow:0 14px 26px -18px rgba(11,42,61,.6);overflow:hidden;cursor:pointer}' +
    '.zg-cv{position:relative;aspect-ratio:4/5;background:#0b2a3d;overflow:hidden}.zg-cv.v{aspect-ratio:16/9}.zg-cv.vt{aspect-ratio:9/16}.zg-vc.h{flex-basis:80%}.zg-rail{align-items:flex-start}' +
    '.zg-cv.v .b,.zg-cv.vt .b,.zg-cv.vc .b{display:none}.zg-cv.vt img,.zg-cv.vc img{object-fit:cover}.zg-cv.vc{transition:aspect-ratio .25s}.zg-cv iframe{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;border:0;z-index:3}.zg-on .t{display:none}.zg-on .zg-pl{display:none}' +
    '.zg-cv .b{position:absolute;inset:-14px;background:center/cover;filter:blur(16px) brightness(.8)}.zg-cv img{position:relative;display:block;width:100%;height:100%;object-fit:contain}.zg-cv.v img{object-fit:cover}' +
    '.zg-cnt{position:absolute;right:10px;top:10px;padding:4px 10px;border-radius:999px;background:rgba(11,42,61,.62);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);color:#fff;font:700 11px Inter,sans-serif;z-index:2}' +
    '.zg-dots{position:absolute;left:0;right:0;bottom:10px;display:flex;justify-content:center;gap:5px;z-index:2}.zg-dots i{width:6px;height:6px;border-radius:9px;background:rgba(255,255,255,.55);transition:width .2s}.zg-dots i.on{width:18px;background:#fff}' +
    '.zg-pl{position:absolute;left:50%;top:50%;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;background:rgba(255,255,255,.3);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);display:grid;place-items:center;box-shadow:0 0 0 6px rgba(255,255,255,.14);z-index:2}' +
    '.zg-pl:before{content:"";margin-left:4px;border-left:16px solid #fff;border-top:10px solid transparent;border-bottom:10px solid transparent}' +
    '.zg-tx{padding:9px 11px 11px}.zg-tx b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font:800 13px/1.35 ' + F + ';color:#0b2a3d}.zg-tx small{display:block;margin-top:3px;font:600 11.5px Inter,' + F + ';color:#6a8494}' +
    '.zg-more{display:flex;justify-content:center;margin-top:6px}.zg-more button{all:unset;cursor:pointer;padding:11px 20px;border-radius:999px;background:#fff;border:1.5px solid #cfe2ef;font:800 13px ' + F + ';color:#1380b8;box-shadow:0 8px 16px -12px rgba(11,61,92,.5)}' +
    /* full page */
    '#zgal{position:fixed;inset:0;z-index:2147483300;background:#f4f9fc;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:' + F + ';color:#0b2a3d;padding-bottom:40px}' +
    '#zgal .zg-hero{height:190px;position:relative;background:linear-gradient(140deg,#1380b8,#0b3d5c);border-radius:0 0 30px 30px;color:#fff;overflow:hidden;padding-top:env(safe-area-inset-top)}' +
    '#zgal .zg-hero:before{content:"";position:absolute;right:-60px;top:-60px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(63,167,214,.6),transparent 70%)}' +
    '#zgal .ill{position:absolute;right:22px;top:58px;display:flex}#zgal .ill span{width:72px;height:88px;border-radius:12px;background:#fff center/cover;border:4px solid #fff;box-shadow:0 12px 20px -8px rgba(0,0,0,.4)}' +
    '#zgal .ill span:nth-child(1){transform:rotate(-12deg) translate(14px,10px)}#zgal .ill span:nth-child(2){transform:rotate(8deg);z-index:1}' +
    '#zgal .x{all:unset;cursor:pointer;position:absolute;right:16px;top:calc(14px + env(safe-area-inset-top));width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.2);display:grid;place-items:center;font-size:15px;z-index:2}' +
    '#zgal h1{position:absolute;left:20px;bottom:64px;margin:0;font:800 26px ' + F + '}#zgal .zg-hero p{position:absolute;left:20px;bottom:40px;margin:0;font:600 13px ' + F + ';opacity:.85}' +
    '#zgal .seg{position:relative;margin:-22px 16px 0;display:flex;background:#fff;border-radius:18px;padding:5px;box-shadow:0 12px 24px -16px rgba(11,61,92,.55);z-index:2}' +
    '#zgal .seg button{all:unset;cursor:pointer;flex:1;text-align:center;padding:11px 0;border-radius:13px;font:800 14px ' + F + ';color:#5d7a8c}#zgal .seg button.on{background:linear-gradient(135deg,#1380b8,#0b3d5c);color:#fff}' +
    '#zgal .mh{display:flex;align-items:center;gap:8px;margin:18px 18px 10px;font:800 13.5px ' + F + ';color:#0b3d5c}#zgal .mh:after{content:"";flex:1;height:1px;background:#d6e6f0}' +
    '#zgal .emp{margin:40px 24px;text-align:center;color:#6a8494;font:600 14px/1.6 ' + F + '}' +
    '.zg-post{margin:0 14px 16px;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 14px 28px -20px rgba(11,42,61,.6)}' +
    '.zg-car{position:relative}.zg-sl{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.zg-sl::-webkit-scrollbar{display:none}.zg-sl .zg-cv{flex:0 0 100%;scroll-snap-align:center;cursor:zoom-in}' +
    '.zg-nx{all:unset;cursor:pointer;position:absolute;top:50%;width:30px;height:30px;margin-top:-15px;border-radius:50%;background:rgba(255,255,255,.88);display:grid;place-items:center;font:800 16px Inter,sans-serif;color:#0b3d5c;z-index:2}.zg-nx.r{right:10px}.zg-nx.l{left:10px}.zg-nx[hidden]{display:none}' +
    '.zg-post .zg-tx{padding:13px 15px 15px}.zg-post .zg-tx b{font-size:16px}.zg-post .zg-tx small{font-size:12px}' +
    '.zg-body{margin-top:8px;font:500 13.5px/1.6 ' + F + ';color:#33495a;white-space:pre-line;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.zg-post.open .zg-body{display:block}' +
    '.zg-mr{all:unset;cursor:pointer;margin-top:4px;font:800 13px ' + F + ';color:#1380b8}' +
    '.zg-th{display:none;gap:6px;padding:12px 15px 0;overflow-x:auto;scrollbar-width:none}.zg-post.open .zg-th{display:flex}.zg-th span{flex:0 0 52px;height:52px;border-radius:10px;background:center/cover;cursor:pointer}.zg-th span.on{box-shadow:0 0 0 2.5px #1380b8}' +
    '.zg-vg{display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:row dense;gap:10px;margin:0 14px 14px}.zg-vg .zg-vrow{grid-column:1/-1;margin:0}' +
    '.zg-vt{position:relative;border-radius:18px;overflow:hidden;cursor:pointer;box-shadow:0 14px 26px -18px rgba(11,42,61,.6)}.zg-vt .zg-cv{aspect-ratio:9/16}.zg-vt .zg-cv .b{display:none}.zg-vt .zg-cv img{object-fit:cover}' +
    '.zg-vt .zg-pl{width:44px;height:44px;margin:-22px 0 0 -22px}.zg-vt .t{position:absolute;left:0;right:0;bottom:0;padding:28px 11px 11px;background:linear-gradient(transparent,rgba(6,20,30,.85));color:#fff;z-index:2}.zg-vt .t b{display:block;font:800 13px/1.35 ' + F + '}.zg-vt .t small{display:block;margin-top:2px;font:600 11px Inter,' + F + ';opacity:.85}' +
    '.zg-vrow{margin:0 14px 14px;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 14px 26px -18px rgba(11,42,61,.6);cursor:pointer}' +
    /* viewer + player */
    '#zgv{position:fixed;inset:0;z-index:2147483400;background:#06141e;color:#fff;display:flex;flex-direction:column;font-family:' + F + '}' +
    '#zgv .bar{display:flex;justify-content:space-between;align-items:center;padding:calc(16px + env(safe-area-inset-top)) 18px 0;font:700 13px Inter,sans-serif}#zgv .bar button{all:unset;cursor:pointer;width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.14);display:grid;place-items:center}' +
    '#zgv .sl{flex:1;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;align-items:center}#zgv .sl::-webkit-scrollbar{display:none}#zgv .sl img{flex:0 0 100%;max-height:100%;object-fit:contain;scroll-snap-align:center}' +
    '#zgv .cap{padding:12px 20px 4px}#zgv .cap b{font:800 16px ' + F + '}#zgv .cap small{display:block;margin-top:3px;color:#9cc0d6;font:600 12px Inter,' + F + '}' +
    '#zgv .th{display:flex;justify-content:center;gap:8px;padding:12px 0 calc(20px + env(safe-area-inset-bottom));overflow-x:auto}#zgv .th span{flex:0 0 44px;height:44px;border-radius:10px;background:center/cover;opacity:.45;cursor:pointer}#zgv .th span.on{opacity:1;box-shadow:0 0 0 2px #fff}' +
    '#zgv .zgvid{flex:1;display:flex;align-items:center;justify-content:center;min-height:0}#zgv iframe{position:static!important;inset:auto!important;width:100%;aspect-ratio:16/9;border:0}#zgv.vv iframe{height:calc(100vh - 230px);width:auto;max-width:92vw;aspect-ratio:9/16;border-radius:14px}';
  document.head.appendChild(css);
  /* final design (professional cards, title on blue shade, uniform video tiles) */
  var css2 = document.createElement("style"); css2.textContent = "#zgh .zg-ar[hidden]{display:none!important}#zgh .zg-cv img,#zgal .zg-cv img{object-fit:cover!important}#zgh .zg-ac,#zgh .zg-vc{flex:0 0 42%!important;position:relative}#zgh .zg-cv{aspect-ratio:3/4!important}#zgh .zg-vc.zg-on .zg-cv{aspect-ratio:9/16!important}.zg-tx small,.zg-post .zg-body,.zg-post .zg-mr,.zg-post .zg-th,.zg-post .zg-nx,.zg-dots{display:none!important}.zg-on .zg-tx{display:none}#zgh .zg-pl,#zgal .zg-pl{width:40px;height:40px;margin:-20px 0 0 -20px}#zgh .zg-cnt,#zgal .zg-cnt{font-size:10px;padding:3px 8px;top:8px;right:8px}#zgal{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:max-content;grid-auto-flow:row dense;column-gap:10px;row-gap:10px;padding:0 14px 40px;align-content:start}#zgal .zg-hero,#zgal .seg,#zgal .mh,#zgal .emp{grid-column:1/-1}#zgal .zg-hero{margin:0 -14px}#zgal .seg{margin:-22px 2px 0!important}#zgal .mh{margin:12px 4px 2px!important}#zgal .zg-post{margin:0!important;position:relative;border-radius:16px}#zgal .zg-post .zg-cv{aspect-ratio:3/4!important}#zgal .zg-post.zg-on{grid-column:1/-1}#zgal .zg-post.zg-on .zg-cv{aspect-ratio:var(--ar,16/9)!important}#zgh .zg-tx b,#zgal .zg-post .zg-tx b{display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.7em}#zgh .zg-ac,#zgh .zg-vc,#zgal .zg-post{position:relative;background:#fff!important;border-radius:14px!important;overflow:hidden;box-shadow:0 1px 2px rgba(11,42,61,.08),0 4px 14px -6px rgba(11,42,61,.18)!important;border:1px solid #e6eef4}#zgh .zg-cv,#zgal .zg-post .zg-cv{border-radius:0!important}#zgh .zg-tx,#zgal .zg-post .zg-tx{position:static!important;padding:9px 11px 11px!important;background:#fff}#zgh .zg-tx b,#zgal .zg-post .zg-tx b{font:700 12.5px/1.35 \"Noto Sans Malayalam\",Inter,sans-serif!important;color:#0b2a3d!important;min-height:2.7em!important}.zg-meta{display:block;margin-top:4px;font:600 10.5px/1 Inter,\"Noto Sans Malayalam\",Inter,sans-serif;color:#7b8f9c;letter-spacing:.02em}#zgh .zg-cnt,#zgal .zg-cnt{background:rgba(11,42,61,.72)!important;border-radius:6px!important;font:700 10px Inter!important;padding:3px 7px!important;top:8px!important;right:8px!important}#zgh .zg-pl,#zgal .zg-pl{left:auto!important;top:auto!important;right:8px!important;bottom:8px!important;margin:0!important;width:30px!important;height:30px!important;background:rgba(11,42,61,.72)!important;box-shadow:none!important;backdrop-filter:none!important}#zgh .zg-pl:before,#zgal .zg-pl:before{border-left-width:10px!important;border-top-width:6px!important;border-bottom-width:6px!important;margin-left:3px!important}#zgh .zg-rh span{background:none!important;padding:0!important;font:700 13px \"Noto Sans Malayalam\",Inter,sans-serif!important;color:#3d5361!important}#zgh .zg-rh span:before{display:none!important}#zgh .zg-ar{width:30px!important;height:30px!important;font-size:18px!important;box-shadow:0 2px 8px rgba(11,42,61,.2)!important}#zgal .zg-hero{height:auto!important;background:#fff!important;color:#0b2a3d!important;border-radius:0!important;padding:22px 18px 14px!important;border-bottom:1px solid #e6eef4}#zgal .zg-hero:before,#zgal .ill{display:none!important}#zgal .zg-hero h1,#zgal .zg-hero p{position:static!important}#zgal .zg-hero h1{font:800 21px \"Noto Sans Malayalam\",Inter,sans-serif!important}#zgal .zg-hero p{margin-top:2px!important;font:500 12.5px \"Noto Sans Malayalam\",Inter,sans-serif!important;color:#6a8494;opacity:1!important}#zgal .x{background:#f0f5f9!important;color:#0b3d5c!important;top:18px!important}#zgal .seg{margin:12px 2px 0!important;box-shadow:none!important;background:#eef4f8!important;border-radius:12px!important;padding:4px!important}#zgal .seg button{border-radius:9px!important;font-size:13px!important;padding:9px 0!important}#zgal .seg button.on{background:#fff!important;color:#0b3d5c!important;box-shadow:0 1px 4px rgba(11,42,61,.15)}#zgal{background:#f6f9fb!important}#zgal .mh{font:700 12px \"Noto Sans Malayalam\",Inter,sans-serif!important;color:#6a8494!important;margin:14px 2px 0!important}#zgh .zg-ac,#zgh .zg-vc{flex:0 0 62%!important}#zgh .zg-ac,#zgh .zg-vc,#zgal .zg-post{border-radius:14px 14px 0 0!important}#zgh .zg-cnt,#zgal .zg-cnt{font:700 8.5px Inter!important;padding:2px 5px!important;border-radius:4px!important;top:6px!important;right:6px!important;background:rgba(11,42,61,.6)!important}#zgh .zg-pl,#zgal .zg-pl{left:50%!important;top:50%!important;right:auto!important;bottom:auto!important;margin:-22px 0 0 -22px!important;width:44px!important;height:44px!important;background:rgba(11,42,61,.55)!important;box-shadow:0 0 0 3px rgba(255,255,255,.35)!important}#zgh .zg-pl:before,#zgal .zg-pl:before{border-left-width:14px!important;border-top-width:9px!important;border-bottom-width:9px!important;margin-left:4px!important}#zgh .zg-tx,#zgal .zg-post .zg-tx{position:absolute!important;left:0;right:0;bottom:0;padding:34px 11px 10px!important;background:linear-gradient(180deg,rgba(11,61,92,0),rgba(11,61,92,.72) 45%,rgba(9,52,80,.95))!important;z-index:2;pointer-events:none;border:0}#zgh .zg-tx b,#zgal .zg-post .zg-tx b{color:#fff!important;min-height:0!important}#zgh .zg-tx .zg-meta,#zgal .zg-tx .zg-meta{color:#cfe6f5!important}#zgh .zg-pl,#zgal .zg-pl{margin-top:-34px!important}.zg-on .zg-tx{display:none}.zg-more1,#zgal .zg-post .zg-nx.r{position:absolute;right:7px;top:50%;width:22px!important;height:22px!important;margin-top:-11px!important;border-radius:50%;background:rgba(255,255,255,.88)!important;color:#0b3d5c!important;display:grid!important;place-items:center;font:800 15px/1 Inter,sans-serif!important;font-style:normal;padding-bottom:2px;box-sizing:border-box;z-index:3;pointer-events:none;box-shadow:0 2px 6px rgba(0,0,0,.25)}#zgal .zg-post .zg-nx.r{pointer-events:auto;margin-top:-28px!important}#zgal .zg-post .zg-nx.r[hidden]{display:none!important}#zgh .zg-more1{margin-top:-28px!important}.zg-meta{font:700 10px/1 Inter,sans-serif!important;letter-spacing:.06em!important;margin-top:5px!important}#zgal .zg-more1{display:none!important}#zgh .zg-tx b,#zgal .zg-post .zg-tx b{font-size:10.5px!important;line-height:1.3!important}.zg-meta{font-size:8.5px!important;margin-top:3px!important;letter-spacing:.07em!important}#zgh .zg-tx,#zgal .zg-post .zg-tx{padding:28px 10px 8px!important}#zgh .zg-more1,#zgal .zg-post .zg-nx.r{width:15px!important;height:15px!important;margin-top:-7.5px!important;font-size:10px!important;padding-bottom:1px;background:rgba(255,255,255,.8)!important;box-shadow:0 1px 3px rgba(0,0,0,.25)!important;right:6px!important}#zgh .zg-more1{margin-top:-24px!important}#zgal .zg-post .zg-nx.r{margin-top:-24px!important}#zgh .zg-ar{width:34px!important;height:34px!important;right:-2px!important;border-radius:50%!important;background:linear-gradient(135deg,#1380b8,#0b3d5c)!important;color:#fff!important;font-size:0!important;box-shadow:0 6px 14px -4px rgba(11,61,92,.55)!important;border:2px solid #fff!important}#zgh .zg-ar:before{content:\"\";width:8px;height:8px;border-top:2.5px solid #fff;border-right:2.5px solid #fff;transform:rotate(45deg);margin-left:-3px}#zgh .zg-ar{display:grid!important;place-items:center!important;padding:0!important;overflow:visible!important}#zgh .zg-ar:before{content:\"\"!important;width:14px!important;height:14px!important;border:0!important;transform:none!important;margin:0!important;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 5l7 7-7 7'/%3E%3C/svg%3E\") center/contain no-repeat;animation:zgNudge 1.6s ease-in-out infinite}#zgh .zg-ar:after{content:\"\";position:absolute;inset:-2px;border-radius:50%;border:2px solid rgba(19,128,184,.55);animation:zgRing 1.6s ease-out infinite;pointer-events:none}@keyframes zgNudge{0%,100%{transform:translateX(0)}50%{transform:translateX(3px)}}@keyframes zgRing{0%{transform:scale(1);opacity:.9}100%{transform:scale(1.45);opacity:0}}#zgh .zg-more1,#zgal .zg-post .zg-nx.r{font-size:0!important;display:grid!important;place-items:center!important;padding:0!important}#zgh .zg-more1:before,#zgal .zg-post .zg-nx.r:before{content:\"\";width:8px;height:8px;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230b3d5c' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 5l7 7-7 7'/%3E%3C/svg%3E\") center/contain no-repeat}#zgh .zg-ar{width:27px!important;height:27px!important;border-width:1.5px!important}#zgh .zg-ar:before{width:11px!important;height:11px!important}#zgh .zg-sr,#zgal .zg-sr{display:flex;align-items:center;gap:6px;margin-top:1px}#zgh .zg-sub,#zgal .zg-sub{flex:1;min-width:0;font:500 9.5px/1.25 \"Noto Sans Malayalam\",Inter,sans-serif;color:#e6f2fa;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#zgh .zg-sr .zg-meta,#zgal .zg-sr .zg-meta{flex:none;margin:0!important;padding:3px 6px 2px;border-radius:4px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.28);color:#fff!important;font-size:7.5px!important}#zgh .zg-tx b,#zgal .zg-post .zg-tx b{line-height:1.2!important}#zgh .zg-tx,#zgal .zg-post .zg-tx{padding-bottom:7px!important}#zgal .zg-sub{white-space:normal!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical}#zgal .zg-sr{align-items:flex-end}#zgh .zg-tx,#zgal .zg-post .zg-tx{padding-right:54px!important}.zg-cal{position:absolute;right:9px;bottom:9px;width:38px;border-radius:6px;overflow:hidden;background:#fff;box-shadow:0 3px 8px rgba(0,0,0,.35);text-align:center;font-family:Inter,sans-serif}.zg-cal:before,.zg-cal:after{content:\"\";position:absolute;top:-1px;width:2px;height:5px;border-radius:2px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.15)}.zg-cal:before{left:10px}.zg-cal:after{right:10px}.zg-cal i{display:block;font:800 6.5px/1 Inter,sans-serif;font-style:normal;letter-spacing:.04em;color:#fff;background:linear-gradient(180deg,#ef4b4b,#d32f2f);padding:5px 0 3px}.zg-cal b{display:block;font:800 17px/1 Inter,sans-serif;color:#0b2a3d;padding:3px 0 4px}#zgal .zg-sr{align-items:center}#zgh .zg-tx .zg-cal b,#zgal .zg-post .zg-tx .zg-cal b{display:block!important;font:800 17px/1 Inter,sans-serif!important;color:#0b2a3d!important;padding:3px 0 4px;min-height:0!important;-webkit-line-clamp:unset}.zg-cal{width:30px!important;right:8px!important;bottom:8px!important;border-radius:5px!important}.zg-cal:before{left:7px!important}.zg-cal:after{right:7px!important}.zg-cal:before,.zg-cal:after{width:1.5px!important;height:4px!important}.zg-cal i{font-size:5.5px!important;padding:4px 0 2px!important;background:linear-gradient(180deg,#1a8fcc,#0b5a87)!important;letter-spacing:.02em!important}#zgh .zg-tx .zg-cal b,#zgal .zg-post .zg-tx .zg-cal b{font-size:13px!important;padding:2px 0 3px!important;color:#0b3d5c!important}#zgh .zg-tx,#zgal .zg-post .zg-tx{padding-right:44px!important}.zg-cal{width:32px!important}.zg-cal:before,.zg-cal:after{height:4.5px!important;top:-2px!important;background:#e6f2fa!important}.zg-cal{width:25px!important;border-radius:4px!important;right:9px!important;bottom:9px!important}.zg-cal:before{left:6px!important}.zg-cal:after{right:6px!important}.zg-cal:before,.zg-cal:after{width:1.5px!important;height:3.5px!important}.zg-cal i{font-size:4.6px!important;padding:3px 0 1.5px!important;letter-spacing:0!important}#zgh .zg-tx .zg-cal b,#zgal .zg-post .zg-tx .zg-cal b{font-size:10.5px!important;padding:1.5px 0 2px!important}#zgh .zg-tx,#zgal .zg-post .zg-tx{padding-right:40px!important}.zg-cal{width:40px!important;border-radius:4px!important}.zg-cal:before{left:8px!important}.zg-cal:after{right:8px!important}.zg-cal i{font:400 6.5px/1 Inter,sans-serif!important;letter-spacing:.08em!important;padding:3.5px 0 2px!important}#zgh .zg-tx .zg-cal b,#zgal .zg-post .zg-tx .zg-cal b{font:800 9.5px/1 Inter,sans-serif!important;letter-spacing:.02em;padding:3px 0 3.5px!important;white-space:nowrap}#zgh .zg-tx,#zgal .zg-post .zg-tx{padding-right:56px!important}.zg-cal{width:auto!important;min-width:34px;border-radius:3px!important;right:9px!important;bottom:9px!important;overflow:visible!important}.zg-cal i{border-radius:3px 3px 0 0}.zg-cal b{border-radius:0 0 3px 3px;background:#fff}.zg-cal:after{display:none!important}.zg-cal:before{left:5px!important;right:5px!important;width:auto!important;top:-2.5px!important;height:5px!important;border-radius:0!important;box-shadow:none!important;background:linear-gradient(180deg,#ffffff,#a9c0cf) 0% 0/2px 100% no-repeat,linear-gradient(180deg,#ffffff,#a9c0cf) 33.33% 0/2px 100% no-repeat,linear-gradient(180deg,#ffffff,#a9c0cf) 66.66% 0/2px 100% no-repeat,linear-gradient(180deg,#ffffff,#a9c0cf) 100% 0/2px 100% no-repeat!important;z-index:2}.zg-cal i{font:400 5.5px/1 Outfit,Inter,sans-serif!important;letter-spacing:.14em!important;padding:4px 0 2px!important}#zgh .zg-tx .zg-cal b,#zgal .zg-post .zg-tx .zg-cal b{font:500 7.5px/1 Outfit,Inter,sans-serif!important;letter-spacing:.06em!important;padding:3px 5px 3.5px!important;white-space:nowrap}#zgh .zg-tx,#zgal .zg-post .zg-tx{padding-right:62px!important}.zg-cal{min-width:0!important}.zg-cal i{padding:5.5px 0 1.5px!important;letter-spacing:.1em!important}#zgh .zg-tx .zg-cal b,#zgal .zg-post .zg-tx .zg-cal b{padding:3px 4px 3.5px!important;letter-spacing:.04em!important}.zg-cal:before{left:4px!important;right:4px!important}#zgh .zg-tx,#zgal .zg-post .zg-tx{padding-right:50px!important}.zg-cal{transform:scale(.8);transform-origin:100% 100%}#zgh .zg-tx,#zgal .zg-post .zg-tx{padding-right:44px!important}#zgh .zg-tx b,#zgal .zg-post .zg-tx b{color:#fff3d6!important;margin-bottom:-1px;position:relative;top:1px}#zgh .zg-tx,#zgal .zg-post .zg-tx{padding-top:40px!important;background:linear-gradient(180deg,rgba(6,36,58,0),rgba(6,36,58,.9) 38%,rgba(4,28,46,1))!important}#zgh .zg-ac,#zgh .zg-vc{flex:0 0 74.4%!important}#zgh .zg-ac .zg-cnt,#zgal .zg-post .zg-cnt{font:600 6.5px/1 Inter,sans-serif!important;padding:2px 4px 1.5px!important;border-radius:3px!important;top:6px!important;right:6px!important;word-spacing:-1.5px;background:rgba(6,36,58,.55)!important}#zgh .zg-cv{aspect-ratio:4/5!important}#zgal .zg-post .zg-cv{aspect-ratio:4/5!important}#zgh .zg-ac,#zgh .zg-vc,#zgal .zg-post{border-radius:14px!important}#zgh .zg-tx b{font-size:12.5px!important}#zgal .zg-post .zg-tx b{font-size:11px!important}#zgh .zg-sub{font-size:11px!important}#zgal .zg-sub{font-size:9.5px!important}#zgh .zg-ac .zg-cnt,#zgal .zg-post .zg-cnt{font-size:8.5px!important;padding:3px 5px 2.5px!important;border-radius:4px!important}#zgh .zg-more1,#zgal .zg-post .zg-nx.r{width:20px!important;height:20px!important;margin-top:-24px!important;background:linear-gradient(135deg,#bfe7ff,#7cc8f2)!important;box-shadow:0 2px 8px rgba(6,36,58,.35)!important;overflow:visible!important}#zgh .zg-more1:before,#zgal .zg-post .zg-nx.r:before{width:9px!important;height:9px!important;animation:zgNudge 1.4s ease-in-out infinite}#zgh .zg-more1:after,#zgal .zg-post .zg-nx.r:after{content:'';position:absolute;inset:-3px;border-radius:50%;border:2px solid rgba(191,231,255,.8);animation:zgRing 1.6s ease-out infinite;pointer-events:none}"; document.head.appendChild(css2);

  function load(cb) {
    try { var c = JSON.parse(localStorage.getItem(CK) || "null"); if (c && c.length) { ITEMS = c; cb(); } } catch (e) {}
    fetch(API, { headers: { apikey: KEY, Authorization: "Bearer " + KEY } }).then(function (r) { return r.ok ? r.json() : null; }).then(function (rows) {
      if (!rows) return; ITEMS = rows.filter(ready); try { localStorage.setItem(CK, JSON.stringify(ITEMS.slice(0, 40))); } catch (e) {} cb();
    }).catch(function () {});
  }
  function list(kind) { return ITEMS.filter(function (i) { return i.kind === kind; }); }

  function cover(src, cls, extra) { return '<div class="zg-cv' + (cls ? " " + cls : "") + '"><div class="b" style="background-image:url(\'' + esc(src) + '\')"></div><img loading="lazy" src="' + esc(src) + '" alt="" onerror="if(/oardefault/.test(this.src))this.src=this.src.replace(\'oardefault\',\'hqdefault\');else if(/maxresdefault/.test(this.src))this.src=this.src.replace(\'maxresdefault\',\'mqdefault\')">' + (extra || "") + '</div>'; }
  function dots(n, a) { if (n < 2) return ""; var h = ""; for (var i = 0; i < Math.min(n, 8); i++) h += '<i' + (i === a ? ' class="on"' : '') + '></i>'; return '<div class="zg-dots">' + h + '</div>'; }

  /* ---------- home section ---------- */
  var homeTab = "photo";
  function home() {
    var s = document.getElementById("zgh");
    if (!s) { s = document.createElement("section"); s.id = "zgh"; s.setAttribute("data-noi18n", ""); s.setAttribute("data-zfs", ""); var anchor = document.getElementById("zsg-home"); if (anchor) anchor.before(s); else document.body.appendChild(s); }
    var ph = list("photo"), vd = list("video");
    if (!ph.length && !vd.length) { s.classList.remove("on"); return; }
    s.classList.add("on");
    var pc = ph.slice(0, 8).map(function (it) { var p = photos(it); return '<div class="zg-ac" data-id="' + it.id + '">' + cover(p[0], "", '<span class="zg-cnt">1 / ' + p.length + '</span>' + (p.length > 1 ? '<i class="zg-more1">›</i>' : '') + dots(p.length, 0)) + '<div class="zg-tx"><b>' + esc(it.title) + '</b>' + meta(it) + '</div></div>'; }).join("");
    var vc = vd.slice(0, 8).map(function (it) { return '<div class="zg-vc" data-id="' + it.id + '">' + cover(thumb(it), "vc", '<i class="zg-pl"></i>') + '<div class="zg-tx"><b>' + esc(it.title) + '</b>' + meta(it) + '</div></div>'; }).join("");
    function row(t, label, cards) { return '<div class="zg-rh"><span>' + label + '</span></div><div class="zg-rw"><div class="zg-rail">' + cards + '</div><button type="button" class="zg-ar" aria-label="Next">›</button></div>'; }
    s.innerHTML = '<div class="tg"><i></i>' + T("ZEST ഗാലറി", "ZEST Gallery") + '</div><h2>' + T("ZEST-ലെ ദൈനംദിന കാഴ്ചകൾ", "Everyday moments at ZEST") + '</h2>' +
      (ph.length ? row("photo", T("ഫോട്ടോകൾ", "Photos"), pc) : '') + (vd.length ? row("video", T("വീഡിയോകൾ", "Videos"), vc) : '') +
      '<div class="zg-more"><button type="button">' + T("ഗാലറി മുഴുവൻ കാണാം →", "Open full gallery →") + '</button></div>';
    s.querySelectorAll(".zg-rw").forEach(function (w) {
      var r = w.querySelector(".zg-rail"), a = w.querySelector(".zg-ar");
      function chk() { a.hidden = r.children.length < 2 || r.scrollLeft + r.clientWidth >= r.scrollWidth - 8; }
      a.onclick = function () { var c = r.firstElementChild; r.scrollBy({ left: c ? c.offsetWidth + 12 : r.clientWidth * .7, behavior: "smooth" }); };
      r.addEventListener("scroll", function () { clearTimeout(r._t); r._t = setTimeout(chk, 80); }, { passive: true }); chk();
    });
    s.querySelectorAll(".zg-ac").forEach(function (c) { c.onclick = function () { var it = byId(c.getAttribute("data-id")); viewer(it, 0); }; });
    s.querySelectorAll(".zg-vc").forEach(function (c) { c.onclick = function () { playIn(c); }; });
    s.querySelector(".zg-more button").onclick = function () { open(ph.length ? "photo" : "video"); };
  }
  function byId(id) { for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].id === id) return ITEMS[i]; }

  /* ---------- full page ---------- */
  var tab = "photo";
  function open(t) {
    stopInline();
    if (t) tab = t;
    var w = document.getElementById("zgal"); if (!w) { w = document.createElement("div"); w.id = "zgal"; w.setAttribute("data-noi18n", ""); w.setAttribute("data-zfs", ""); document.body.appendChild(w); push("zgal", function () { var x = document.getElementById("zgal"); if (x) x.remove(); }); }
    render(w);
  }
  function render(w) {
    stopInline();
    var ph = list("photo"), vd = list("video"), items = tab === "photo" ? ph : vd, h = "", last = "";
    var pics = ph.slice(0, 2).map(function (it) { return photos(it)[0]; });
    items.forEach(function (it) {
      var m = mk(it.created_at); if (m !== last) { h += '<div class="mh">' + m + '</div>' + ''; last = m; }
      if (tab === "photo") {
        var p = photos(it);
        h += '<div class="zg-post" data-id="' + it.id + '"><div class="zg-car"><div class="zg-sl">' + p.map(function (u) { return cover(u); }).join("") + '</div>' +
          (p.length > 1 ? '<span class="zg-cnt">1 / ' + p.length + '</span>' + (p.length > 1 ? '<i class="zg-more1">›</i>' : '') + dots(p.length, 0) + '<button type="button" class="zg-nx l" hidden>‹</button><button type="button" class="zg-nx r">›</button>' : '') + '</div>' +
          (p.length > 1 ? '<div class="zg-th">' + p.map(function (u, i) { return '<span data-i="' + i + '" class="' + (i ? "" : "on") + '" style="background-image:url(\'' + esc(u) + '\')"></span>'; }).join("") + '</div>' : '') +
          '<div class="zg-tx"><b>' + esc(it.title) + '</b>' + meta(it) +
          (it.body ? '<div class="zg-body">' + esc(it.body) + '</div><button type="button" class="zg-mr">' + T("കൂടുതൽ", "More") + '</button>' : (p.length > 1 ? '<button type="button" class="zg-mr">' + T("എല്ലാ ഫോട്ടോകളും", "All photos") + '</button>' : '')) + '</div></div>';
      } else {
        /* every video sits in the same 4:5 card as the photo posts; on play it takes its real shape */
        h += '<div class="zg-post zg-vp" data-id="' + it.id + '">' + cover(thumb(it), "vc", '<i class="zg-pl"></i>') + '<div class="zg-tx"><b>' + esc(it.title) + '</b>' + meta(it) + (it.body ? '<div class="zg-body">' + esc(it.body) + '</div>' : '') + '</div></div>';
      }
    });
    w.innerHTML = '<div class="zg-hero"><button type="button" class="x" aria-label="Close">✕</button><div class="ill">' + pics.map(function (u) { return '<span style="background-image:url(\'' + esc(u) + '\')"></span>'; }).join("") + '</div><h1>' + T("ZEST ഗാലറി", "ZEST Gallery") + '</h1><p>' + T("ZEST-ലെ ദൈനംദിന കാഴ്ചകൾ", "Everyday moments at ZEST") + '</p></div>' +
      '<div class="seg"><button type="button" data-t="photo" class="' + (tab === "photo" ? "on" : "") + '">' + T("ഫോട്ടോകൾ", "Photos") + '</button><button type="button" data-t="video" class="' + (tab === "video" ? "on" : "") + '">' + T("വീഡിയോകൾ", "Videos") + '</button></div>' +
      (h || '<div class="emp">' + T("ഇവിടെ ഇതുവരെ ഒന്നും ചേർത്തിട്ടില്ല.", "Nothing here yet.") + '</div>');
    w.querySelector(".x").onclick = back;
    w.querySelectorAll(".seg button").forEach(function (b) { b.onclick = function () { tab = b.getAttribute("data-t"); render(w); w.scrollTop = 0; }; });
    w.querySelectorAll(".zg-post:not(.zg-vp)").forEach(wirePost);
    w.querySelectorAll(".zg-vp").forEach(function (r) { r.onclick = function () { playIn(r); }; });
  }
  function wirePost(el) {
    var it = byId(el.getAttribute("data-id")), sl = el.querySelector(".zg-sl"), n = sl.children.length, cnt = el.querySelector(".zg-cnt"), cur = 0;
    var dts = el.querySelectorAll(".zg-dots i"), th = el.querySelectorAll(".zg-th span"), L = el.querySelector(".zg-nx.l"), R = el.querySelector(".zg-nx.r");
    function go(i) { sl.scrollTo({ left: i * sl.clientWidth, behavior: "smooth" }); }
    function upd() {
      var i = Math.round(sl.scrollLeft / Math.max(1, sl.clientWidth)); if (i === cur) return; cur = i;
      if (cnt) cnt.textContent = (i + 1) + " / " + n;
      dts.forEach(function (d, k) { d.classList.toggle("on", k === Math.min(i, dts.length - 1)); });
      th.forEach(function (t, k) { t.classList.toggle("on", k === i); });
      if (L) L.hidden = i === 0; if (R) R.hidden = i === n - 1;
    }
    sl.addEventListener("scroll", function () { clearTimeout(sl._t); sl._t = setTimeout(upd, 60); }, { passive: true });
    if (R) R.onclick = function (e) { e.stopPropagation(); go(Math.min(n - 1, cur + 1)); };
    if (L) L.onclick = function (e) { e.stopPropagation(); go(Math.max(0, cur - 1)); };
    th.forEach(function (t) { t.onclick = function () { go(+t.getAttribute("data-i")); }; });
    sl.querySelectorAll(".zg-cv").forEach(function (c, i) { c.onclick = function () { viewer(it, i); }; });
    var mr = el.querySelector(".zg-mr");
    if (mr) mr.onclick = function () { var o = el.classList.toggle("open"); mr.textContent = o ? T("കുറച്ച് കാണിക്കുക", "Show less") : (it.body ? T("കൂടുതൽ", "More") : T("എല്ലാ ഫോട്ടോകളും", "All photos")); };
  }

  /* ---------- photo viewer ---------- */
  function viewer(it, start) {
    if (!it) return; var p = photos(it), v = document.createElement("div"); v.id = "zgv"; v.setAttribute("data-noi18n", "");
    v.innerHTML = '<div class="bar"><span class="n">' + (start + 1) + ' / ' + p.length + '</span><button type="button" aria-label="Close">✕</button></div><div class="sl">' + p.map(function (u) { return '<img src="' + esc(u) + '" alt="">'; }).join("") + '</div>' +
      '<div class="cap"><b>' + esc(it.title) + '</b>' + meta(it) + '</div>' +
      (p.length > 1 ? '<div class="th">' + p.map(function (u, i) { return '<span data-i="' + i + '" class="' + (i === start ? "on" : "") + '" style="background-image:url(\'' + esc(u) + '\')"></span>'; }).join("") + '</div>' : '<div class="th"></div>');
    document.body.appendChild(v); push("zgv", function () { v.remove(); });
    var sl = v.querySelector(".sl"), n = v.querySelector(".n"), th = v.querySelectorAll(".th span");
    requestAnimationFrame(function () { sl.scrollLeft = start * sl.clientWidth; });
    sl.addEventListener("scroll", function () { var i = Math.round(sl.scrollLeft / Math.max(1, sl.clientWidth)); n.textContent = (i + 1) + " / " + p.length; th.forEach(function (t, k) { t.classList.toggle("on", k === i); }); }, { passive: true });
    th.forEach(function (t) { t.onclick = function () { sl.scrollTo({ left: +t.getAttribute("data-i") * sl.clientWidth, behavior: "smooth" }); }; });
    v.querySelector(".bar button").onclick = back;
  }
  /* ---------- inline play: the video plays inside its own card; only one at a time ---------- */
  var PLAYING = null;
  function stopInline() { if (!PLAYING) return; var cv = PLAYING.querySelector(".zg-cv"); if (cv && PLAYING._h != null) { cv.innerHTML = PLAYING._h; cv.style.aspectRatio = ""; } PLAYING.classList.remove("zg-on"); PLAYING = null; }
  function playIn(card) {
    var it = byId(card.getAttribute("data-id")); if (!it || PLAYING === card) return;
    stopInline(); var cv = card.querySelector(".zg-cv"); card._h = cv.innerHTML; cv.style.aspectRatio = it.vertical ? "9/16" : "16/9";
    cv.insertAdjacentHTML("beforeend", '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(it.yt_id) + '?autoplay=1&playsinline=1&rel=0&modestbranding=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="' + esc(it.title) + '"></iframe>');
    card.classList.add("zg-on"); PLAYING = card;
  }
  /* ---------- video player ---------- */
  function player(it) {
    if (!it) return; var v = document.createElement("div"); v.id = "zgv"; v.setAttribute("data-noi18n", ""); if (it.vertical) v.className = "vv";
    v.innerHTML = '<div class="bar"><span></span><button type="button" aria-label="Close">✕</button></div><div class="zgvid"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(it.yt_id) + '?autoplay=1&playsinline=1&rel=0&modestbranding=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="' + esc(it.title) + '"></iframe></div><div class="cap" style="padding-bottom:calc(30px + env(safe-area-inset-bottom))"><b>' + esc(it.title) + '</b>' + meta(it) + (it.body ? '<small style="white-space:pre-line;color:#cfe3ef;margin-top:8px">' + esc(it.body) + '</small>' : '') + '</div>';
    document.body.appendChild(v); push("zgv", function () { v.remove(); });
    v.querySelector(".bar button").onclick = back;
  }

  /* back button closes the top layer */
  var STACK = [];
  function push(k, close) { STACK.push(close); try { history.pushState({ zg: k }, ""); } catch (e) {} }
  window.addEventListener("popstate", function () { var c = STACK.pop(); stopInline(); if (c) c(); });
  function back() { if (STACK.length) history.back(); }

  window.ZestGallery = { open: open, refresh: function () { load(home); } };
  load(home);
})();
