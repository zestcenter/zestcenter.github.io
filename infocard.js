/* ZEST info card art: posts without a poster get an illustrated light-blue picture
   (topic drawing + bell + small accent) with the post's name and a subtitle at the bottom.
   Used by aicHTML() on Home and in Updates (which call window.ZestInfoArt when it is loaded). */
(function () {
  function esc(s) { return String(s || "").replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function key(p) {
    var t = String(p.body || "");
    if (p.kind === "job" || /ജോലി|ഒഴിവ്|vacanc|recruit|job|internship|ഇന്റേൺ/i.test(t)) return "job";
    if (/സ്കോളർ|scholar|വിദ്യാ|പഠന|പരീക്ഷ|exam|admission|പ്രവേശന|കോഴ്സ്|course/i.test(t)) return "edu";
    if (/പ്രവാസി|നോർക്ക|norka|pravasi|NRI|gulf|ഗൾഫ്/i.test(t)) return "pravasi";
    if (/കൃഷി|കർഷ|farm|agri/i.test(t)) return "agri";
    if (/വീട്|ഭവന|housing|house/i.test(t)) return "house";
    if (/ആരോഗ്യ|ചികിത്സ|മെഡിക്കൽ|ആശുപത്രി|രക്ത|hospital|medical|health|vaccin|fit|zumba/i.test(t)) return "health";
    if (/പെൻഷൻ|ധനസഹായ|സഹായധന|pension|loan|subsid|₹|രൂപ/i.test(t)) return "money";
    if (/വൈദ്യുതി|കറന്റ്|KSEB|power|electric/i.test(t)) return "power";
    if (/കുടിവെള്ള|വെള്ളം|water/i.test(t)) return "water";
    if (p.kind === "program") return "cal";
    return "info";
  }
  /* centre drawings, 180x150 box */
  var D = "#0B3D66", B = "#1A7FC1", L = "#C9DCEA", O = "#F2A93B", Y = "#FFD47E";
  var shadowCard = '<rect x="24" y="26" width="130" height="108" rx="12" fill="' + D + '" opacity=".12"/>';
  var ART = {
    edu: shadowCard + '<rect x="20" y="20" width="130" height="108" rx="12" fill="#fff"/><rect x="20" y="20" width="130" height="26" rx="12" fill="' + B + '"/><rect x="20" y="34" width="130" height="12" fill="' + B + '"/><rect x="34" y="28" width="66" height="9" rx="4.5" fill="#fff"/><rect x="34" y="58" width="96" height="7" rx="3.5" fill="' + B + '"/><rect x="34" y="72" width="80" height="6" rx="3" fill="' + L + '"/><rect x="34" y="85" width="88" height="6" rx="3" fill="' + L + '"/><rect x="34" y="98" width="56" height="6" rx="3" fill="' + L + '"/><polygon points="119,117 114,138 121,133 125,140 127,119" fill="#E0873A"/><polygon points="137,117 142,138 135,133 131,140 129,119" fill="#E0873A"/><circle cx="128" cy="108" r="14" fill="' + O + '"/><circle cx="128" cy="108" r="8" fill="' + Y + '"/><g transform="translate(112,0) rotate(12)"><path d="M16 19v11c8 5 20 5 28 0V19" fill="' + D + '"/><polygon points="0,14 30,2 60,14 30,26" fill="#123F6A"/><polyline points="30,14 54,17 54,30" fill="none" stroke="#FFC845" stroke-width="2.5" stroke-linecap="round"/><circle cx="54" cy="32" r="3.5" fill="#FFC845"/></g>',
    job: '<rect x="30" y="50" width="124" height="86" rx="14" fill="' + D + '" opacity=".12"/><path d="M68 44v-10a8 8 0 0 1 8-8h28a8 8 0 0 1 8 8v10" fill="none" stroke="' + D + '" stroke-width="7"/><rect x="26" y="44" width="128" height="88" rx="14" fill="' + B + '"/><rect x="26" y="44" width="128" height="36" rx="14" fill="#2B90D0"/><rect x="26" y="70" width="128" height="10" fill="#2B90D0"/><rect x="80" y="72" width="20" height="16" rx="4" fill="' + Y + '"/><rect x="40" y="100" width="56" height="7" rx="3.5" fill="#fff" opacity=".6"/><rect x="40" y="113" width="36" height="7" rx="3.5" fill="#fff" opacity=".4"/><circle cx="146" cy="40" r="18" fill="#fff"/><path d="M137 40l6 6 12-12" fill="none" stroke="#2EAE6B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
    health: shadowCard + '<rect x="20" y="20" width="130" height="108" rx="16" fill="#fff"/><path d="M73 36h24v18h18v24H97v18H73V78H55V54h18z" fill="' + B + '" stroke="' + B + '" stroke-width="6" stroke-linejoin="round"/><path d="M28 116h30l8-14 10 24 10-18 6 8h56" fill="none" stroke="#E25563" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    money: '<ellipse cx="96" cy="132" rx="66" ry="8" fill="' + D + '" opacity=".12"/><rect x="28" y="38" width="120" height="66" rx="10" fill="#2EAE6B" transform="rotate(-8 88 71)"/><rect x="34" y="46" width="120" height="66" rx="10" fill="#3CC47E"/><circle cx="94" cy="79" r="18" fill="#fff" opacity=".9"/><path d="M87 71h14M87 77h14M87 71c7 0 9 3 9 6s-2 6-9 6l9 7" fill="none" stroke="#2EAE6B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><g fill="' + O + '"><ellipse cx="140" cy="122" rx="24" ry="8"/><rect x="116" y="104" width="48" height="18"/><ellipse cx="140" cy="104" rx="24" ry="8" fill="' + Y + '"/></g>',
    house: '<ellipse cx="90" cy="134" rx="70" ry="8" fill="' + D + '" opacity=".12"/><rect x="40" y="66" width="100" height="66" rx="6" fill="#fff"/><polygon points="26,72 90,20 154,72" fill="#D9573B"/><polygon points="40,72 90,32 140,72" fill="#E9714F"/><rect x="78" y="92" width="24" height="40" rx="4" fill="' + B + '"/><rect x="50" y="82" width="20" height="18" rx="3" fill="' + L + '"/><rect x="110" y="82" width="20" height="18" rx="3" fill="' + L + '"/><rect x="116" y="30" width="12" height="24" fill="#B9452D"/>',
    agri: '<ellipse cx="90" cy="134" rx="70" ry="9" fill="#7A5A3A" opacity=".35"/><path d="M90 132V60" stroke="#2E8B57" stroke-width="7" stroke-linecap="round"/><path d="M90 92c-30 0-44-18-46-40 26 0 44 14 46 40z" fill="#3CC47E"/><path d="M90 78c26-2 40-20 40-44-24 2-40 18-40 44z" fill="#2EAE6B"/><circle cx="148" cy="30" r="16" fill="' + O + '"/><circle cx="148" cy="30" r="9" fill="' + Y + '"/>',
    power: '<ellipse cx="90" cy="136" rx="40" ry="6" fill="' + D + '" opacity=".12"/><path d="M90 16a42 42 0 0 0-24 76v18h48V92a42 42 0 0 0-24-76z" fill="#fff"/><rect x="68" y="110" width="44" height="18" rx="5" fill="' + D + '"/><path d="M96 34l-22 34h16l-6 28 24-38H92z" fill="' + O + '"/>',
    water: '<ellipse cx="90" cy="136" rx="48" ry="7" fill="' + D + '" opacity=".12"/><path d="M90 20c-22 32-40 52-40 74a40 40 0 0 0 80 0c0-22-18-42-40-74z" fill="' + B + '"/><path d="M72 92a18 18 0 0 0 18 18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>',
    cal: shadowCard + '<rect x="20" y="20" width="130" height="108" rx="14" fill="#fff"/><rect x="20" y="20" width="130" height="30" rx="14" fill="' + B + '"/><rect x="20" y="36" width="130" height="14" fill="' + B + '"/><rect x="46" y="12" width="8" height="20" rx="4" fill="' + D + '"/><rect x="116" y="12" width="8" height="20" rx="4" fill="' + D + '"/><g fill="' + L + '"><rect x="36" y="62" width="18" height="14" rx="3"/><rect x="62" y="62" width="18" height="14" rx="3"/><rect x="88" y="62" width="18" height="14" rx="3"/><rect x="114" y="62" width="18" height="14" rx="3"/><rect x="36" y="84" width="18" height="14" rx="3"/><rect x="62" y="84" width="18" height="14" rx="3"/><rect x="114" y="84" width="18" height="14" rx="3"/><rect x="36" y="106" width="18" height="14" rx="3"/><rect x="62" y="106" width="18" height="14" rx="3"/></g><rect x="88" y="84" width="18" height="14" rx="3" fill="' + O + '"/><path d="M146 92l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="' + O + '"/>',
    info: '<ellipse cx="90" cy="134" rx="62" ry="7" fill="' + D + '" opacity=".12"/><path d="M40 62h26l52-30v96L66 98H40a10 10 0 0 1-10-10V72a10 10 0 0 1 10-10z" fill="' + B + '"/><path d="M118 32v96" stroke="' + D + '" stroke-width="8" stroke-linecap="round"/><rect x="48" y="98" width="18" height="30" rx="6" fill="' + D + '"/><path d="M136 62c8 6 8 30 0 36M146 52c14 12 14 44 0 56" fill="none" stroke="' + O + '" stroke-width="5" stroke-linecap="round"/>'
  };

  var X = {
    book: '<ellipse cx="90" cy="136" rx="66" ry="7" fill="' + D + '" opacity=".12"/><path d="M90 44C70 32 44 30 24 34v86c20-4 46-2 66 10z" fill="#fff"/><path d="M90 44c20-12 46-14 66-10v86c-20-4-46-2-66 10z" fill="#EEF5FB"/><path d="M90 44v86" stroke="' + B + '" stroke-width="4"/><g stroke="' + L + '" stroke-width="5" stroke-linecap="round"><path d="M38 56h38M38 70h38M38 84h28M104 56h38M104 70h38M104 84h28"/></g><path d="M128 30v32l7-6 7 6V30z" fill="' + O + '"/>',
    laptop: '<ellipse cx="90" cy="130" rx="70" ry="7" fill="' + D + '" opacity=".12"/><rect x="38" y="30" width="104" height="72" rx="8" fill="' + D + '"/><rect x="45" y="37" width="90" height="58" rx="4" fill="#fff"/><rect x="54" y="46" width="50" height="7" rx="3.5" fill="' + B + '"/><rect x="54" y="60" width="72" height="6" rx="3" fill="' + L + '"/><rect x="54" y="72" width="44" height="6" rx="3" fill="' + L + '"/><circle cx="120" cy="80" r="9" fill="' + O + '"/><path d="M117 76v8l7-4z" fill="#fff"/><path d="M22 104h136l-10 16H32z" fill="#9FC3E0"/><rect x="76" y="106" width="28" height="5" rx="2.5" fill="#7FA9CC"/>',
    trophy: '<ellipse cx="90" cy="134" rx="50" ry="6" fill="' + D + '" opacity=".12"/><path d="M62 40H48a14 14 0 0 0 14 24M118 40h14a14 14 0 0 1-14 24" fill="none" stroke="' + O + '" stroke-width="6"/><path d="M62 28h56v32a28 28 0 0 1-56 0z" fill="' + O + '"/><path d="M90 38l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="' + Y + '"/><rect x="84" y="86" width="12" height="20" fill="#E0873A"/><rect x="62" y="106" width="56" height="22" rx="5" fill="' + D + '"/><rect x="74" y="114" width="32" height="6" rx="3" fill="' + Y + '"/>',
    mail: '<ellipse cx="90" cy="134" rx="64" ry="6" fill="' + D + '" opacity=".12"/><rect x="46" y="26" width="88" height="50" rx="6" fill="' + L + '"/><rect x="56" y="36" width="50" height="6" rx="3" fill="#fff"/><rect x="30" y="48" width="120" height="80" rx="10" fill="#fff"/><path d="M34 54l56 40 56-40" fill="none" stroke="' + B + '" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="148" cy="48" r="14" fill="#E25563"/><circle cx="148" cy="48" r="5" fill="#fff"/>',
    pin: '<path d="M22 104l40-12 52 12 44-12v34l-44 12-52-12-40 12z" fill="#D7F2E3"/><path d="M62 92v34M114 104v34" stroke="#A9DDBF" stroke-width="3"/><ellipse cx="90" cy="112" rx="16" ry="5" fill="' + D + '" opacity=".2"/><path d="M90 18a32 32 0 0 0-32 32c0 24 32 60 32 60s32-36 32-60a32 32 0 0 0-32-32z" fill="#E25563"/><circle cx="90" cy="50" r="12" fill="#fff"/>',
    phone: '<ellipse cx="90" cy="138" rx="40" ry="5" fill="' + D + '" opacity=".12"/><rect x="56" y="18" width="64" height="116" rx="12" fill="' + D + '"/><rect x="62" y="28" width="52" height="94" rx="6" fill="#fff"/><rect x="68" y="38" width="34" height="14" rx="7" fill="' + L + '"/><rect x="76" y="58" width="32" height="14" rx="7" fill="' + B + '"/><rect x="68" y="78" width="28" height="14" rx="7" fill="' + L + '"/><path d="M134 34h28a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8h-14l-10 9v-9h-4a8 8 0 0 1-8-8V42a8 8 0 0 1 8-8z" fill="#2EAE6B"/><g fill="#fff"><circle cx="138" cy="51" r="3"/><circle cx="147" cy="51" r="3"/><circle cx="156" cy="51" r="3"/></g>',
    globe: '<circle cx="90" cy="70" r="50" fill="' + B + '"/><path d="M60 42c10-6 22-4 26 4s-6 14-2 22-10 14-18 8-14-22-6-34z" fill="#3CC47E"/><path d="M106 58c10-4 22 2 24 12s-6 22-16 24-14-10-12-18-6-14 4-18z" fill="#3CC47E"/><ellipse cx="90" cy="70" rx="22" ry="50" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/><path d="M40 70h100" stroke="#fff" stroke-opacity=".35" stroke-width="3"/><path d="M90 120v10" stroke="' + D + '" stroke-width="6"/><rect x="62" y="128" width="56" height="8" rx="4" fill="' + D + '"/>',
    gift: '<ellipse cx="90" cy="136" rx="62" ry="6" fill="' + D + '" opacity=".12"/><rect x="36" y="64" width="108" height="68" rx="8" fill="#E25563"/><rect x="30" y="48" width="120" height="22" rx="6" fill="#F06B78"/><rect x="82" y="48" width="16" height="84" fill="' + Y + '"/><path d="M90 48c-10-20-34-22-34-8s24 8 34 8zM90 48c10-20 34-22 34-8s-24 8-34 8z" fill="' + O + '"/>',
    shield: '<ellipse cx="90" cy="138" rx="40" ry="5" fill="' + D + '" opacity=".12"/><path d="M90 16l52 18v36c0 34-24 54-52 64-28-10-52-30-52-64V34z" fill="' + B + '"/><path d="M90 28l40 14v28c0 26-18 42-40 50z" fill="#2B90D0"/><path d="M68 74l15 15 30-30" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>',
    plane: '<path d="M20 126a12 12 0 0 1 20-10 16 16 0 0 1 30 6h4a8 8 0 0 1 0 16H26a8 8 0 0 1-6-12z" fill="#fff"/><path d="M118 34a10 10 0 0 1 17-7 13 13 0 0 1 24 5h2a7 7 0 0 1 0 14h-38a7 7 0 0 1-5-12z" fill="#fff" opacity=".9"/><g transform="rotate(-20 90 76)"><polygon points="82,76 104,34 118,34 108,76" fill="' + D + '"/><polygon points="82,76 104,118 118,118 108,76" fill="' + D + '"/><polygon points="36,76 28,54 40,54 54,76" fill="' + D + '"/><rect x="26" y="66" width="132" height="20" rx="10" fill="' + B + '"/><g fill="#fff"><circle cx="134" cy="76" r="3"/><circle cx="122" cy="76" r="3"/><circle cx="110" cy="76" r="3"/><circle cx="98" cy="76" r="3"/><circle cx="86" cy="76" r="3"/></g></g>',
    growth: '<ellipse cx="90" cy="136" rx="66" ry="6" fill="' + D + '" opacity=".12"/><g fill="' + O + '"><rect x="30" y="104" width="30" height="28"/><rect x="74" y="86" width="30" height="46"/><rect x="118" y="66" width="30" height="66"/></g><g fill="' + Y + '"><ellipse cx="45" cy="104" rx="15" ry="5"/><ellipse cx="89" cy="86" rx="15" ry="5"/><ellipse cx="133" cy="66" rx="15" ry="5"/></g><path d="M28 80l34-26 22 14 50-42" fill="none" stroke="#2EAE6B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M118 24h18v18" fill="none" stroke="#2EAE6B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>',
    clipboard: '<ellipse cx="90" cy="138" rx="52" ry="5" fill="' + D + '" opacity=".12"/><rect x="40" y="24" width="100" height="110" rx="10" fill="#C98A4B"/><rect x="48" y="34" width="84" height="94" rx="4" fill="#fff"/><rect x="70" y="16" width="40" height="18" rx="6" fill="' + D + '"/><circle cx="62" cy="56" r="6" fill="#2EAE6B"/><rect x="74" y="53" width="46" height="6" rx="3" fill="' + L + '"/><circle cx="62" cy="80" r="6" fill="#2EAE6B"/><rect x="74" y="77" width="40" height="6" rx="3" fill="' + L + '"/><circle cx="62" cy="104" r="6" fill="' + O + '"/><rect x="74" y="101" width="46" height="6" rx="3" fill="' + L + '"/>',
    target: '<ellipse cx="84" cy="136" rx="46" ry="5" fill="' + D + '" opacity=".12"/><circle cx="84" cy="78" r="52" fill="#fff"/><circle cx="84" cy="78" r="38" fill="#E25563"/><circle cx="84" cy="78" r="25" fill="#fff"/><circle cx="84" cy="78" r="12" fill="#E25563"/><path d="M84 78l58-58" stroke="' + D + '" stroke-width="6" stroke-linecap="round"/><path d="M142 20l-2 16 12-4 4-14z" fill="' + O + '"/>'
  };
  for (var xk in X) ART[xk] = X[xk];
  ART.pravasi = X.plane;
  /* which drawings may stand for a topic, best first; a section never shows one drawing twice */
  var PREF = {
    edu: ["edu", "book", "laptop", "trophy", "clipboard", "target"],
    job: ["job", "laptop", "clipboard", "target", "trophy"],
    pravasi: ["pravasi", "globe", "phone", "shield"],
    health: ["health", "shield", "phone"],
    money: ["money", "growth", "gift", "shield"],
    house: ["house", "pin", "shield"],
    agri: ["agri", "growth", "globe"],
    power: ["power", "phone"],
    water: ["water", "globe"],
    cal: ["cal", "pin", "trophy", "target", "mail"],
    info: ["info", "mail", "phone", "clipboard", "pin", "globe"]
  };
  var ALL = ["info", "mail", "clipboard", "phone", "pin", "globe", "book", "laptop", "target", "trophy", "gift", "shield", "growth", "cal", "edu", "job", "money", "health", "house", "agri", "power", "water", "pravasi"];
  var used = {}, seen = {}, tick = false;
  function pick(p, k) {
    if (!tick) { tick = true; setTimeout(function () { used = {}; tick = false; }, 0); }
    var id = p.id != null ? String(p.id) : "", c = id && seen[id], i, a;
    if (c && !used[c]) a = c;
    for (i = 0; !a && i < PREF[k].length; i++) if (!used[PREF[k][i]]) a = PREF[k][i];
    for (i = 0; !a && i < ALL.length; i++) if (!used[ALL[i]]) a = ALL[i];
    if (!a) a = PREF[k][0];
    used[a] = 1; if (id) seen[id] = a;
    return a;
  }
  /* small accent bubble on the right */
  var ACC = {
    edu: ['#FFE2A8', '<path d="M9 8h6M9 11h6M9 8c3 0 4 1.5 4 3s-1 3-4 3l4 3" fill="none" stroke="#C8862A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'],
    money: ['#FFE2A8', '<path d="M9 8h6M9 11h6M9 8c3 0 4 1.5 4 3s-1 3-4 3l4 3" fill="none" stroke="#C8862A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'],
    job: ['#D7F2E3', '<path d="M12 4l2.4 5 5.6.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.6-.8z" fill="#2EAE6B"/>'],
    health: ['#FDE1E4', '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="#E25563"/>'],
    house: ['#FFE2A8', '<circle cx="9" cy="12" r="4" fill="none" stroke="#C8862A" stroke-width="2"/><path d="M13 12h7M17 12v3M20 12v2" stroke="#C8862A" stroke-width="2" stroke-linecap="round"/>'],
    agri: ['#D7F2E3', '<path d="M6 18c0-7 5-12 13-12 0 8-5 13-13 12zM6 18l6-6" fill="#2EAE6B" stroke="#1E7D4B" stroke-width="1.5" stroke-linecap="round"/>'],
    power: ['#FFE2A8', '<path d="M13 3L6 13h5l-1 8 7-10h-5z" fill="#E0973A"/>'],
    water: ['#D9ECFA', '<path d="M12 4c-3 4.5-6 7.5-6 10.5a6 6 0 0 0 12 0C18 11.5 15 8.5 12 4z" fill="#1A7FC1"/>'],
    cal: ['#FFE2A8', '<path d="M12 4l2.4 5 5.6.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.6-.8z" fill="#E0973A"/>'],
    info: ['#D9ECFA', '<circle cx="12" cy="12" r="9" fill="#1A7FC1"/><path d="M12 11v6M12 7.5v.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>'],
    pravasi: ['#D9ECFA', '<circle cx="12" cy="12" r="8" fill="none" stroke="#1A7FC1" stroke-width="2"/><path d="M4 12h16M12 4c3 3 3 13 0 16M12 4c-3 3-3 13 0 16" fill="none" stroke="#1A7FC1" stroke-width="1.6"/>']
  };
  function clean(s) { return String(s || "").replace(/[*_~`]/g, "").replace(/^[\s••\-–—:🔹🔸▪️◼️🟢✅👉📢📌🔴⭕️]+/u, "").trim(); }
  function lines(body) {
    return String(body || "").split(/\n+/).map(clean).filter(function (x) { return x && !/^(zest|zest for peace|zest centre|zest center)$/i.test(x); });
  }
  function hero(p) {
    var k = key(p), a = ACC[k], art = pick(p, k), ls = lines(p.body), t = ls[0] || "ZEST", s = ls[1] && ls[1] !== t ? ls[1] : "";
    if (t.length > 70) t = t.slice(0, 68) + "…";
    return '<div class="aic zic">' +
      '<svg class="zic-bg" viewBox="0 0 360 236" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<defs><linearGradient id="zicg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8F3FC"/><stop offset="1" stop-color="#CFE4F4"/></linearGradient></defs>' +
        '<rect width="360" height="236" fill="url(#zicg)"/><circle cx="-80" cy="-40" r="100" transform="translate(100 60)" fill="#DCEBF7"/><circle cx="350" cy="40" r="60" fill="#B9D9F0" opacity=".8"/>' +
        '<path d="M150 196C210 168 290 176 360 150" fill="none" stroke="#7FB2D8" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 10"/>' +
        '<path d="M64 24l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" fill="#fff"/><path d="M262 28l2 7 7 2-7 2-2 7-2-7-7-2 7-2z" fill="#fff"/><path d="M44 128l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff" opacity=".8"/>' +
        '<g transform="translate(92 8)">' + ART[art] + '</g>' +
        '<g transform="translate(18 50)"><circle cx="29" cy="31" r="29" fill="#0B3D66" opacity=".1"/><circle cx="29" cy="29" r="29" fill="#fff"/><g transform="translate(15 15) scale(1.17)"><path d="M12 2a6 6 0 0 0-6 6v4.5L4 16h16l-2-3.5V8a6 6 0 0 0-6-6z" fill="#1A7FC1"/><circle cx="12" cy="19.5" r="2.5" fill="#1A7FC1"/></g></g>' +
        '<g transform="translate(290 92)"><circle cx="27" cy="29" r="27" fill="#0B3D66" opacity=".1"/><circle cx="27" cy="27" r="27" fill="#F3F8FC"/><g transform="translate(14 14) scale(1.08)"><circle cx="12" cy="12" r="10" fill="' + a[0] + '"/>' + a[1] + '</g></g>' +
      '</svg>' +
      '<div class="zic-sh"></div>' +
      '<div class="zic-tx"><span class="zic-ln"></span><b>' + esc(t) + '</b>' + (s ? '<small>' + esc(s) + '</small>' : '') + '</div>' +
    '</div>';
  }
  var css = '.aic.zic{position:absolute;inset:0;display:block;overflow:hidden;container-type:inline-size;background:#CFE4F4}' +
    '.zic .zic-bg{position:absolute;inset:0;width:100%;height:100%;display:block}' +
    '.zic .zic-sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,40,64,0) 36%,rgba(14,40,64,.6) 62%,rgba(14,40,64,.96) 100%)}' +
    '.zic .zic-tx{position:absolute;left:5.5cqw;right:5.5cqw;bottom:4.5cqw;display:flex;flex-direction:column;gap:1.4cqw;text-align:left}' +
    '.zic .zic-ln{width:12cqw;height:4px;border-radius:2px;background:linear-gradient(90deg,#F2C14E,#6FB6E6)}' +
    '.zic b{margin:0;font:800 clamp(14px,6.6cqw,26px)/1.22 "Noto Sans Malayalam","Anek Malayalam",Inter,sans-serif;color:#fff;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
    '.zic small{font:600 clamp(11px,3.7cqw,14px)/1.4 "Noto Sans Malayalam",Inter,sans-serif;color:#E4EEF6;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}';
  var st = document.createElement("style"); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  window.ZestInfoArt = hero;
})();
/* Newspaper-cutting look for posts without a poster (Dec 2026): a blurred collage of news
   in the back, with the post pasted on top as a news cutting (black + red headline, 2 columns). */
(function () {
  function esc(s) { return String(s || "").replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function clean(s) { return String(s || "").replace(/[*_~`]/g, "").replace(/^[\s••\-–—:🔹🔸▪️◼️🟢✅👉📢📌🔴⭕️]+/u, "").trim(); }
  function lines(b) { return String(b || "").split(/\n+/).map(clean).filter(function (x) { return x && !/^(zest|zest for peace|zest centre|zest center)$/i.test(x); }); }
  function kind(p) { var t = String(p.body || ""); if (p.kind === "job" || /ജോലി|ഒഴിവ്|job|PSC/i.test(t)) return "job"; if (p.kind === "program") return "prog"; if (/സ്കോളർ|പരീക്ഷ|exam|scholar|കോഴ്സ്|വിദ്യാ|പഠന/i.test(t)) return "edu"; return "info"; }
  var HW = {
    edu: ["സ്കോളർഷിപ്പ് പരീക്ഷ", "പ്രവേശന പരീക്ഷ", "ഫലം പ്രഖ്യാപിച്ചു", "അപേക്ഷ ക്ഷണിച്ചു", "പുതിയ കോഴ്സുകൾ", "വിദ്യാർത്ഥികൾക്ക് അവസരം", "ക്ലാസുകൾ ആരംഭിക്കുന്നു", "റാങ്ക് ലിസ്റ്റ്", "പരീക്ഷാ തീയതി"],
    job: ["PSC വിജ്ഞാപനം", "ഒഴിവുകൾ", "അപേക്ഷ ക്ഷണിച്ചു", "റാങ്ക് ലിസ്റ്റ്", "നിയമനം", "ഇന്റർവ്യൂ", "തൊഴിൽ മേള", "താൽക്കാലിക നിയമനം", "അവസാന തീയതി"],
    prog: ["ഉദ്ഘാടനം", "പരിപാടി", "ക്യാമ്പ്", "ആഘോഷം", "മത്സരം", "സംഗമം", "ക്ലാസ്", "പരിശീലനം", "പ്രദർശനം"],
    info: ["അറിയിപ്പ്", "പദ്ധതി", "ധനസഹായം", "അപേക്ഷ", "പുതിയ നിയമം", "സർക്കാർ", "പഞ്ചായത്ത്", "ആനുകൂല്യം", "ശ്രദ്ധിക്കുക"]
  };
  var CL = ["#111", "#ED0101", "#0E49B5", "#111", "#111", "#ED0101", "#111", "#0E49B5", "#111"], n = 0;
  function collage(k) {
    var w = HW[k] || HW.info, h = "";
    for (var i = 0; i < 12; i++) h += '<div class="c c' + i + '"><em style="color:' + CL[(i + n) % CL.length] + '">' + w[(i + n) % w.length] + '</em>' + (i % 3 == 1 ? '<span class="ph"></span>' : '') + '<i></i></div>';
    return h;
  }
  function ew(x) { return esc(x).replace(/\//g, '/<wbr>'); }
  function news(p) {
    var ls = lines(p.body), t = ls[0] || "ZEST", k = kind(p); n++;
    var w = t.split(/\s+/), h = Math.ceil(w.length / 2), t1 = w.slice(0, h).join(" "), t2 = w.slice(h).join(" ");
    var rows = ls.slice(1); if (!rows.length) rows = [t];
    var body = rows.map(function (r) { var m = r.match(/^([^:：]{2,26})[:：]\s*(.+)$/); return '<span class="ln">' + (m ? '<span class="zlbl">' + esc(m[1]) + ':</span> ' + ew(m[2]) : ew(r)) + '</span>'; }).join("");
    return '<div class="aic zic zpF zpG" data-zfs><div class="bg">' + collage(k) + '</div><div class="dim"></div>' +
      '<div class="cut" style="transform:rotate(' + (n % 2 ? -1.2 : 1) + 'deg)"><span class="tp"></span>' +
      '<h3><span>' + esc(t1) + '</span> ' + (t2 ? '<em>' + esc(t2) + '</em>' : '') + '</h3>' +
      '<p class="l">' + body + '</p></div></div>';
  }
  var S = ":root body .zpG.zpG.zpG.zpG.zpG";
  var css = '@font-face{font-family:ZAnek;src:url(/fonts/anek-ml.woff2) format("woff2");font-weight:100 800;font-stretch:75% 125%;font-display:swap;unicode-range:U+0D00-0D7F,U+200C-200D,U+25CC}' +
    '@font-face{font-family:ZAnek;src:url(/fonts/anek-lat.woff2) format("woff2");font-weight:100 800;font-stretch:75% 125%;font-display:swap;unicode-range:U+0000-00FF,U+2013-2014,U+2018-201D,U+20B9}' +
    '.aic.zic.zpG{position:absolute;inset:0;display:block;overflow:hidden;container-type:size;background:#EDEAE3!important}' +
    '.z3im:has(.zpG){height:auto!important;aspect-ratio:4/3!important}' +
    '.zpG .bg{position:absolute;inset:-6%;display:grid;grid-template-columns:1.2fr 1fr 1.1fr 1fr;grid-template-rows:1fr 1.1fr 1fr;gap:4px;padding:4px;filter:blur(1.1px);transform:rotate(-2deg) scale(1.06)}' +
    '.zpG .c{background:#FAF8F3;padding:5px 6px;overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,.15);display:flex;flex-direction:column;gap:3px}' +
    S + ' .c em{font:900 clamp(10px,3.4cqw,14px)/1.15 "Noto Sans Malayalam",sans-serif!important;font-style:normal!important}' +
    '.zpG .c i{flex:1;min-height:10px;background:repeating-linear-gradient(180deg,rgba(0,0,0,.42) 0 1.4px,transparent 1.4px 4.5px)}' +
    '.zpG .c .ph{height:40%;background:linear-gradient(135deg,#8a8a8a,#c9c9c9);flex:none}' +
    '.zpG .c0{grid-column:1/3}.zpG .c4{grid-row:2/4}' +
    '.zpG .dim{position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(0,0,0,.05),rgba(20,20,20,.3))}' +
    '.zpG .cut{position:absolute;left:7%;right:7%;top:11%;bottom:-30%;overflow:hidden;background:#FCFCFA;padding:9px 10px 0;box-shadow:0 12px 26px rgba(0,0,0,.42);clip-path:polygon(0 1.4%,6% 0,14% 1.4%,24% .3%,36% 1.4%,48% 0,60% 1.4%,72% .3%,84% 1.4%,94% 0,100% 1.2%,100% 100%,0 100%)}' +
    '.zpG .cut:after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(rgba(0,0,0,.035) .7px,transparent .9px) 0 0/2.5px 2.5px;mix-blend-mode:multiply}' +
    '.zpG .tp{position:absolute;top:-4px;left:50%;width:56px;height:16px;margin-left:-28px;background:rgba(147,197,253,.75);transform:rotate(-4deg);z-index:1}' +
    S + ' h3{position:relative;margin:0 0 7px;padding:0;font-family:ZAnek,"Noto Sans Malayalam",sans-serif!important;font-weight:800!important;font-stretch:75%!important;font-size:clamp(18px,7.8cqw,34px)!important;line-height:1.06!important;letter-spacing:-.01em;text-align:center;color:#121212;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}' +
    S + ' h3 span{color:#121212;font:inherit!important}' +
    S + ' h3 em{font:inherit!important;font-style:normal!important;color:#ED0101}' +
    S + ' p.l{position:relative;margin:0;column-count:2;column-gap:10px;column-rule:1px solid #bbb;font-family:ZAnek,"Noto Sans Malayalam",sans-serif!important;font-weight:400!important;font-stretch:88%!important;font-size:clamp(7.5px,2.55cqw,10.5px)!important;line-height:1.42!important;color:#222;text-align:left;hyphens:manual}' +
    S + ' p.l,' + S + ' p.l .ln{text-align:left!important;text-align-last:left!important;word-spacing:0!important;letter-spacing:0!important}' +
    S + ' p.l .ln{display:block!important;margin:0 0 3px;break-inside:avoid-column;overflow-wrap:break-word}' +
    S + ' p.l .ln .zlbl{font:inherit!important;font-weight:800!important;color:#0b3d5c!important;font-size:inherit!important}';
  var st = document.createElement("style"); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  window.ZestInfoArt = news;
})();
