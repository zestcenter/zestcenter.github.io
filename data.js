/* ZEST app data: posts and gallery are read from small files on the website CDN
   (zestforpeace.com/data/posts.json, gallery.json – written by the bot within ~2 minutes of a Telegram post)
   instead of asking the database each time. If the file can't be read, the normal database request is used. */
(function () {
  var of = window.fetch;
  if (!of || window.__zestData) return;
  window.__zestData = 1;
  var HOST = "lauftdyrlnhbimqokgye.supabase.co", SRC = "https://zestforpeace.com/data/";
  var memo = {};
  function snap(t) {
    var b = Math.floor(Date.now() / 60000), k = t + b;
    if (!memo[k]) {
      memo[k] = of(SRC + t + ".json?m=" + b, { credentials: "omit" })
        .then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (j) { if (!j || !j.rows) throw 0; return j.rows; });
      memo[k].catch(function () { delete memo[k]; });
    }
    return memo[k];
  }
  function cmp(a, op, v) {
    if (a == null) return false;
    var x = Date.parse(a), y = Date.parse(v);
    if (isNaN(x) || isNaN(y)) { x = String(a); y = String(v); }
    return op === "gte" ? x >= y : op === "gt" ? x > y : op === "lte" ? x <= y : op === "lt" ? x < y : false;
  }
  /* turn the database query into a filter on the file; null = not something we can answer */
  function plan(u) {
    var p = u.searchParams, f = [], sel = null, ord = null, lim = 0, ok = true;
    p.forEach(function (v, k) {
      if (!ok) return;
      if (k === "select") { sel = v; }
      else if (k === "order") { var m = /^(\w+)\.(asc|desc)$/.exec(v); if (m) ord = m; else ok = false; }
      else if (k === "limit") { lim = parseInt(v, 10) || 0; }
      else if (k === "published") { if (v !== "eq.true") ok = false; }
      else if (k === "kind" || k === "id") {
        var m2 = /^in\.\((.*)\)$/.exec(v), e = /^eq\.(.*)$/.exec(v);
        if (m2) { var s = m2[1].split(","); f.push(function (r) { return s.indexOf(String(r[k])) >= 0; }); }
        else if (e) { var q = e[1]; f.push(function (r) { return String(r[k]) === q; }); }
        else ok = false;
      }
      else if (k === "created_at" || k === "event_date" || k === "last_date") {
        var c = /^(gte|gt|lte|lt)\.(.*)$/.exec(v);
        if (c) f.push(function (r) { return cmp(r[k], c[1], c[2]); }); else ok = false;
      }
      else ok = false;
    });
    if (!ok) return null;
    return function (rows) {
      var out = rows.filter(function (r) { return f.every(function (fn) { return fn(r); }); });
      if (ord) {
        var key = ord[1], dir = ord[2] === "desc" ? -1 : 1;
        out.sort(function (a, b) { var x = a[key] || "", y = b[key] || ""; return x < y ? -dir : x > y ? dir : 0; });
      }
      if (lim) out = out.slice(0, lim);
      if (sel && sel !== "*" && sel.indexOf("(") < 0) {
        var cols = sel.split(",");
        out = out.map(function (r) { var o = {}; cols.forEach(function (c) { o[c] = r[c] === undefined ? null : r[c]; }); return o; });
      }
      return out;
    };
  }
  window.fetch = function (input, init) {
    try {
      var url = typeof input === "string" ? input : input && input.url;
      var method = (init && init.method) || (input && typeof input !== "string" && input.method) || "GET";
      if (url && method.toUpperCase() === "GET" && url.indexOf(HOST) >= 0) {
        var u = new URL(url), t = u.pathname === "/rest/v1/posts" ? "posts" : u.pathname === "/rest/v1/gallery" ? "gallery" : null;
        var run = t && plan(u);
        if (run) {
          var self = this, args = arguments;
          return snap(t).then(function (rows) {
            return new Response(JSON.stringify(run(rows)), { status: 200, headers: { "content-type": "application/json" } });
          }, function () { return of.apply(self, args); });
        }
      }
    } catch (e) {}
    return of.apply(this, arguments);
  };
})();
