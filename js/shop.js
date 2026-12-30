// The account, "my episodes", purchase, receipt and legal pages.
(function () {
  "use strict";
  var $ = UI.$, $$ = UI.$$, fill = UI.fill, onSubmit = FORMS.onSubmit;
  var page = $("[data-page]");
  var params = new URLSearchParams(location.search);

  function date(iso) { return new Intl.DateTimeFormat("he-IL", { dateStyle: "long" }).format(new Date(iso)); }
  function title(t) { document.title = t + " | עלילות דרור"; }
  // Which of the three painted covers stands in for a missing one: the same as on the home page.
  function art(ctx, ep) { return Math.max(0, ctx.site.episodes.filter(function (e) { return e.status !== "draft"; }).indexOf(ep)) % 3 + 1; }
  // Show the one [data-view] with this name.
  function view(name) { $$("[data-view]", page).forEach(function (v) { v.hidden = v.getAttribute("data-view") !== name; }); }
  // Only a page of this site may follow the sign-in.
  function nextPage() { var n = params.get("next"); return n && /^[a-z-]+\.html(\?ep=[\w-]+)?$/.test(n) ? n : "my-episodes.html"; }
  function signInUrl(next) { return "account.html?next=" + encodeURIComponent(next); }

  // ---------- pages ----------
  var pages = {
    account: function (ctx) {
      var titles = { login: "כניסה", signup: "הרשמה", reset: "איפוס סיסמה", newpass: "סיסמה חדשה" };
      var mode = titles[params.get("mode")] ? params.get("mode") : "login";
      if (ctx.user && mode !== "newpass") { location.replace(nextPage()); return; }
      function sent(email, text) { fill(page, { sentEmail: email, sentText: text }); view("sent"); $('[data-view="sent"] h1', page).focus(); }

      title(titles[mode]);
      view(mode);
      if (params.get("next")) $$('a[href*="account.html"]', page).forEach(function (a) {
        var u = a.getAttribute("href"); a.href = u + (u.indexOf("?") < 0 ? "?" : "&") + "next=" + encodeURIComponent(nextPage());
      });
      $$("[data-toggle-password]", page).forEach(function (b) {
        var input = $("input", b.closest("[data-password]"));
        b.addEventListener("click", function () {
          var show = input.type === "password";
          input.type = show ? "text" : "password";
          b.setAttribute("aria-pressed", String(show));
        });
      });
      onSubmit("login", function (v) { return ACCOUNT.signIn(v).then(function () { location.href = nextPage(); }); });
      onSubmit("signup", function (v) {
        return ACCOUNT.signUp(v).then(function (r) {
          if (r.confirm) sent(v.email, "שלחנו קישור לאישור ההרשמה. פתחו אותו כדי להיכנס לחשבון.");
          else location.href = nextPage();
        });
      });
      onSubmit("reset", function (v) {
        return ACCOUNT.sendReset(v.email).then(function () { sent(v.email, "אם המייל הזה רשום באתר, נשלח אליו קישור לבחירת סיסמה חדשה."); });
      });
      onSubmit("newpass", function (v) { return ACCOUNT.setPassword(v.password).then(function () { location.href = "my-episodes.html"; }); });
    },

    library: function (ctx) {
      if (!ctx.user) { location.replace(signInUrl("my-episodes.html")); return; }
      title("הפרקים שלי");
      fill(page, { greeting: "שלום, " + ctx.user.name, email: ctx.user.email });
      UI.renderList("owned", ctx.purchases, function (root, p) {
        var ep = p.episode, at = localStorage.getItem("alilot-dror:" + ep.id);
        root.classList.toggle("has-image", !!ep.cover);
        root.setAttribute("data-episode", art(ctx, ep));
        fill(root, {
          number: ep.number, title: ep.title, bought: "נקנה ב-" + date(p.date),
          cover: ep.cover,
          progress: at === null ? "עוד לא נפתח" : "עמוד " + (+at + 1) + " מתוך " + ep.pageCount,
          cta: +at ? "להמשך קריאה" : "קריאת הפרק"
        });
        $("[data-read]", root).href = UI.readUrl(ep);
        $("[data-receipt]", root).href = "receipt.html?id=" + encodeURIComponent(p.id);
      });
      $("[data-empty]", page).hidden = ctx.purchases.length > 0;
      $('[data-form="profile"] [name=displayName]', page).value = ctx.user.name;
      onSubmit("profile", function (v, say) {
        return ACCOUNT.rename(v.displayName).then(function () { fill(page, { greeting: "שלום, " + v.displayName.trim() }); say("השם נשמר.", "ok"); });
      });
      $("[data-sign-out]", page).addEventListener("click", function () { ACCOUNT.signOut().then(function () { location.href = "index.html"; }); });
    },

    buy: function (ctx) {
      var ep = UI.episode(params.get("ep"));
      if (!ep || ep.status !== "published" || !UI.readable(ep)) { title("הפרק לא למכירה"); view("missing"); return; }
      if (!ep.price) { location.replace(UI.readUrl(ep)); return; }
      title("קניית פרק " + ep.number);
      view("offer");
      page.classList.toggle("has-image", !!ep.cover);
      page.setAttribute("data-episode", art(ctx, ep));
      fill(page, { number: ep.number, title: ep.title, summary: ep.summary, price: UI.money(ep.price), email: ctx.user && ctx.user.email, cover: ep.cover });
      $$("[data-closed-note]", page).forEach(function (el) { el.hidden = ACCOUNT.canBuy; });
      var owned = ctx.purchases.some(function (p) { return p.episode === ep; });
      var step = owned ? "owned" : ctx.user ? "pay" : "signed-out";
      $$("[data-step]", page).forEach(function (el) { el.hidden = el.getAttribute("data-step") !== step; });
      $$("[data-read]", page).forEach(function (a) { a.href = UI.readUrl(ep); });
      $$("[data-login]", page).forEach(function (a) { a.href = signInUrl("buy.html?ep=" + ep.id); });
      $$("[data-signup]", page).forEach(function (a) { a.href = signInUrl("buy.html?ep=" + ep.id) + "&mode=signup"; });
      onSubmit("buy", function () {
        return ACCOUNT.buy(ep).then(function (p) { location.href = "receipt.html?new=1&id=" + encodeURIComponent(p.id); });
      });
    },

    receipt: function (ctx) {
      var p = ctx.purchases.filter(function (x) { return x.id === params.get("id"); })[0];
      title("אישור רכישה");
      if (!p) { view("missing"); return; }
      var ep = p.episode, b = ctx.site.business;
      view("receipt");
      fill(page, {
        heading: params.get("new") ? "הקנייה הושלמה" : "אישור רכישה",
        id: p.id, date: date(p.date), number: ep.number, title: ep.title, amount: UI.money(p.amount), email: ctx.user.email,
        businessName: b.name, businessId: b.taxId, businessAddress: b.address, businessEmail: b.email
      });
      $$("[data-read]", page).forEach(function (a) { a.href = UI.readUrl(ep); });
      $("[data-print]", page).addEventListener("click", function () { print(); });
    },

    legal: function (ctx) {
      var doc = window.LEGAL(ctx.site.business)[page.getAttribute("data-doc")];
      title(doc.title);
      fill(page, { title: doc.title, intro: doc.intro, updated: "עודכן: " + doc.updated });
      $("[data-draft]", page).hidden = !doc.draft;
      UI.renderList("toc", doc.sections, function (root, s) { var a = $("a", root); a.href = "#" + s.id; a.textContent = s.title; });
      UI.renderList("section", doc.sections, function (root, s) {
        root.id = s.id;
        fill(root, { title: s.title });
        s.body.forEach(function (part) {
          var list = Array.isArray(part), el = document.createElement(list ? "ul" : "p");
          if (list) part.forEach(function (t) { var li = document.createElement("li"); li.textContent = t; el.appendChild(li); });
          else el.textContent = part;
          $("[data-body]", root).appendChild(el);
        });
      });
      // The sections did not exist yet when the browser looked for the #part of the address.
      var target = location.hash && document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
  };

  UI.ready.then(function (ctx) { if (ctx) pages[page.getAttribute("data-page")](ctx); });
})();
