(function () {
  "use strict";
  var S;            // the site's content, from js/data.js
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var owned = {};   // ids of the episodes this user bought
  var admin = false;

  function locked(ep) { return ep.price > 0 && !owned[ep.id] && !admin; }
  // Can be read, or bought. An admin may also preview an episode that is not published.
  function readable(ep) { return (ep.status === "published" || owned[ep.id] || admin) && (locked(ep) || ep.pageCount > 0); }
  // Where "read this episode" leads: the reader, or the purchase page if it is not bought yet.
  function readUrl(ep) { return (locked(ep) ? "buy.html?ep=" : "read.html?ep=") + encodeURIComponent(ep.id); }
  function money(n) { return new Intl.NumberFormat("he-IL", { style: "currency", currency: "ILS" }).format(n); }

  // Fill every [data-f="key"] in root. An image slot with no image is hidden.
  function fill(root, data) {
    $$("[data-f]", root).forEach(function (el) {
      var k = el.getAttribute("data-f");
      if (!(k in data)) return;
      var v = data[k];
      if (el.tagName === "IMG") {
        if (v) { el.src = v; el.hidden = false; } else { el.hidden = true; }
      } else { el.textContent = v == null ? "" : v; }
    });
  }

  function renderList(name, items, map) {
    var tpl = $('template[data-tpl="' + name + '"]');
    var box = $('[data-list="' + name + '"]');
    if (!tpl || !box) return;
    box.textContent = "";
    items.forEach(function (item, i) {
      var node = tpl.content.cloneNode(true);
      var root = node.firstElementChild;
      root.style.setProperty("--i", i);
      map(root, item, i);
      box.appendChild(node);
    });
    var section = box.closest("[data-section]");
    if (section) section.hidden = !items.length;
  }

  // Before anything loads, so that nothing appears and then vanishes.
  if (!ACCOUNT.canBuy) {
    $$("[data-account-link]").forEach(function (a) { a.hidden = true; });
    $$('a[href^="terms.html"]').forEach(function (a) { if (!a.closest("form")) a.hidden = true; });
  }

  // Parts that every page has: the footer line and the sign-in link.
  function common(user) {
    fill(document, { tagline: S.tagline });
    $$("[data-account-link]").forEach(function (a) {
      a.href = user ? "my-episodes.html" : "account.html";
      a.hidden = !user && !ACCOUNT.canBuy;
      $("[data-account-label]", a).textContent = user ? "הפרקים שלי" : "כניסה";
    });
    $$("[data-admin-link]").forEach(function (a) { a.hidden = !admin; });
  }

  function home() {
    renderList("about", S.about, function (root, t) { root.textContent = t; });

    var shown = S.episodes.filter(function (ep) { return ep.status !== "draft"; });
    renderList("episode", shown, function (root, ep) {
      var ok = ep.status === "published" && readable(ep);
      root.classList.add(ok ? "is-available" : "is-soon");
      root.classList.toggle("is-for-sale", ok && locked(ep));
      root.classList.toggle("is-owned", !!owned[ep.id]);
      root.classList.toggle("has-image", !!ep.cover);
      fill(root, {
        cta: ok && locked(ep) ? "לקניית הפרק" : "קריאת הפרק",
        number: ep.number, title: ep.title, summary: ep.summary,
        cover: ep.cover,
        status: !ok ? "בקרוב" : owned[ep.id] ? "נקנה" : ep.price ? money(ep.price) : "חינם"
      });
      var img = $("img[data-f=cover]", root);
      if (img) img.alt = "שער פרק " + ep.number;
      $$("a[data-read]", root).forEach(function (a) {
        if (ok) { a.href = readUrl(ep); a.setAttribute("aria-label", (locked(ep) ? "קניית פרק " : "קריאת פרק ") + ep.number + ": " + ep.title); }
        else { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); }
      });
    });

    renderList("character", S.characters, function (root, c) {
      root.classList.toggle("has-image", !!c.image);
      fill(root, { name: c.name, role: c.role, text: c.text, image: c.image });
      var img = $("img[data-f=image]", root);
      if (img) img.alt = c.name;
    });

    renderList("link", S.links.filter(function (l) { return l.url; }), function (root, l) {
      var a = root.matches("a") ? root : $("a", root);
      a.href = l.url; a.textContent = l.label;
    });

    var avail = shown.filter(function (ep) { return ep.status === "published" && readable(ep); });
    $$("[data-read-first]").forEach(function (a) { if (avail.length) a.href = readUrl(avail[0]); else a.hidden = true; });
  }

  // The episode in the address, or the first one that can be read.
  function askedEpisode() {
    var id = new URLSearchParams(location.search).get("ep");
    return S.episodes.filter(function (e) { return readable(e) && (!id || e.id === id); })[0];
  }

  // Counts one view per episode, browser and day. Only a number is kept (db/003-views.sql).
  function countView(ep) {
    var key = "alilot-dror:viewed:" + ep.id, today = new Date().toDateString();
    if (admin) return;
    try { if (localStorage.getItem(key) === today) return; } catch (e) { /* no storage: count it */ }
    DATA.rows(DB.rpc("record_view", { ep: ep.dbId })).then(function () { localStorage.setItem(key, today); })
      .catch(function (err) { console.warn("The view was not counted.", err); });
  }

  function reader(app, ep, images) {
    var params = new URLSearchParams(location.search);
    if (!ep || !images.length) { app.classList.add("is-missing"); document.title = "הפרק לא נמצא | " + S.title; return; }
    countView(ep);

    var total = images.length;
    var next = S.episodes.filter(function (e) { return e.number > ep.number && e.status === "published" && readable(e); })[0];
    var stage = $("[data-stage]", app);
    var range = $("[data-range]", app);
    var key = "alilot-dror:" + ep.id;
    var at = 0;

    function clamp(n) { return Math.max(0, Math.min(total - 1, n)); }
    function store(v) { try { if (v === undefined) return localStorage.getItem(key); localStorage.setItem(key, v); } catch (e) { return null; } }

    var pages = [];
    for (var i = 0; i < total; i++) {
      var fig = document.createElement("figure"), img = document.createElement("img");
      img.src = images[i].src;
      img.alt = images[i].alt || "עמוד " + (i + 1) + " מתוך " + total;
      img.loading = i < 2 ? "eager" : "lazy";
      fig.appendChild(img);
      fig.setAttribute("data-page", i + 1);
      stage.appendChild(fig);
      pages.push(fig);
    }

    fill(app, { number: ep.number, title: ep.title, total: total });
    document.title = "פרק " + ep.number + ": " + ep.title + " | " + S.title;
    if (range) { range.min = 1; range.max = total; }

    function show(n, dir) {
      at = clamp(n);
      app.setAttribute("data-dir", dir || "none");
      pages.forEach(function (p, j) {
        p.classList.toggle("is-current", j === at);
        if (j === at + 1) { var im = $("img", p); if (im) im.loading = "eager"; }
      });
      $$("[data-f=current]", app).forEach(function (el) { el.textContent = at + 1; });
      if (range) { range.value = at + 1; range.setAttribute("aria-valuetext", "עמוד " + (at + 1) + " מתוך " + total); }
      app.style.setProperty("--progress", total > 1 ? at / (total - 1) : 1);
      $$("[data-prev]", app).forEach(function (b) { b.disabled = at === 0; });
      $$("[data-next]", app).forEach(function (b) { b.disabled = at === total - 1; });
      app.classList.toggle("is-end", at === total - 1);
      store(String(at));
    }
    function go(step) {
      var to = clamp(at + step);
      if (to === at) return;
      show(to, step > 0 ? "next" : "prev");
      if (mode() === "scroll") toPage();
    }
    // Always jump: a smooth scroll passes over other pages and changes the current one on the way.
    function toPage() { pages[at].scrollIntoView({ block: "start", behavior: "instant" }); }
    function mode() { return app.getAttribute("data-mode"); }
    function setMode(m) {
      app.setAttribute("data-mode", m);
      $$("[data-set-mode]", app).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-set-mode") === m)); });
      if (m === "scroll") toPage();
    }

    $$("[data-next]", app).forEach(function (b) { b.addEventListener("click", function () { go(1); }); });
    $$("[data-prev]", app).forEach(function (b) { b.addEventListener("click", function () { go(-1); }); });
    $$("[data-set-mode]", app).forEach(function (b) { b.addEventListener("click", function () { setMode(b.getAttribute("data-set-mode")); }); });
    $$("[data-restart]", app).forEach(function (b) { b.addEventListener("click", function () { show(0, "prev"); if (mode() === "scroll") toPage(); }); });
    if (range) range.addEventListener("input", function () {
      var n = range.value - 1;
      show(n, n > at ? "next" : "prev");
      if (mode() === "scroll") toPage();
    });
    $$("[data-next-episode]", app).forEach(function (a) { if (next) a.href = readUrl(next); else a.hidden = true; });

    $$("[data-fullscreen]", app).forEach(function (b) {
      if (!document.fullscreenEnabled) { b.hidden = true; return; }
      b.addEventListener("click", function () { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); });
    });
    document.addEventListener("fullscreenchange", function () { app.classList.toggle("is-fullscreen", !!document.fullscreenElement); });

    // Hebrew comics read right to left: the left arrow moves forward.
    document.addEventListener("keydown", function (e) {
      if (e.ctrlKey || e.altKey || e.metaKey || e.target === range) return;
      var onControl = /^(BUTTON|A)$/.test(e.target.tagName);
      if (e.key === "ArrowLeft") go(1);
      else if (e.key === "ArrowRight") go(-1);
      else if (e.key === " " && mode() === "page" && !onControl) { e.preventDefault(); go(e.shiftKey ? -1 : 1); }
      else if (mode() === "page" && e.key === "Home") show(0, "prev");
      else if (mode() === "page" && e.key === "End") show(total - 1, "next");
    });

    // Swipe right moves forward, as when turning a page in a Hebrew book.
    var x0 = null, y0 = 0;
    stage.addEventListener("touchstart", function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
    stage.addEventListener("touchend", function (e) {
      if (x0 === null || mode() !== "page") return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx > 0 ? 1 : -1);
      x0 = null;
    });

    // In scroll mode the page nearest the middle of the screen is the current one.
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        if (mode() !== "scroll") return;
        es.forEach(function (en) { if (en.isIntersecting) show(pages.indexOf(en.target)); });
      }, { rootMargin: "-50% 0px -50% 0px" });
      pages.forEach(function (p) { io.observe(p); });
    }

    var asked = parseInt(params.get("page"), 10);
    show(asked ? asked - 1 : parseInt(store(), 10) || 0);
    setMode("page");
  }

  window.UI = {
    $: $, $$: $$, fill: fill, renderList: renderList, money: money, readUrl: readUrl, readable: readable,
    episode: function (id) { return S.episodes.filter(function (e) { return e.id === id; })[0]; },
    // Resolves with { site, user, purchases } once the page may be drawn, or with null if the
    // content could not be loaded. js/shop.js and js/admin.js wait for it.
    ready: Promise.all([DATA.load(), ACCOUNT.user(), ACCOUNT.purchases()]).then(function (r) {
      S = r[0];
      admin = !!r[1] && r[1].admin;
      r[2].forEach(function (p) {
        p.episode = S.episodes.filter(function (e) { return e.dbId === p.episode; })[0];
        owned[p.episode.id] = true;
      });
      if (!ACCOUNT.canBuy) S.episodes.forEach(function (ep) { if (locked(ep) && ep.status === "published") ep.status = "soon"; });
      common(r[1]);
      var app = $("[data-reader]"), ctx = { site: S, user: r[1], purchases: r[2] };
      if (!app) { if (!$("[data-page]")) home(); return ctx; }
      var ep = askedEpisode();
      if (ep && locked(ep)) { location.replace(readUrl(ep)); return ctx; }
      return (ep ? DATA.pages(ep.dbId) : Promise.resolve([])).then(function (images) { reader(app, ep, images); return ctx; });
    }).then(function (ctx) {
      document.documentElement.classList.add("is-ready");
      return ctx;
    }, function (err) {
      console.warn("The site's content could not be loaded.", err);
      document.documentElement.classList.add("is-error");
      $$("[data-load-error]").forEach(function (el) { el.hidden = false; });
      return null;
    })
  };

  // A page restored by the Back button may show an old sign-in or purchase state.
  window.addEventListener("pageshow", function (e) { if (e.persisted) location.reload(); });
})();
