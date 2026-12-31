// The management page. The database itself checks that the user is an admin (db/002-admin.sql);
// what is hidden here is hidden only for convenience.
(function () {
  "use strict";
  var $ = UI.$, $$ = UI.$$, fill = UI.fill, rows = DATA.rows;
  var page = $('[data-page="admin"]');
  var STATUS = { draft: "טיוטה", soon: "בקרוב", published: "פורסם" };
  var TYPES = { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png" }, MB = 1024 * 1024;
  var MAX = 100 * MB, STORED = 10 * MB;   // the largest image that may be chosen, and that the storage accepts

  function view(name) { $$("[data-view]", page).forEach(function (v) { v.hidden = v.getAttribute("data-view") !== name; }); }
  function fail(text) { return Promise.reject({ say: text }); }
  function date(iso) { return new Intl.DateTimeFormat("he-IL", { dateStyle: "medium" }).format(new Date(iso)); }
  // The line that reports on actions outside the forms.
  function say(text, kind) { var el = $("[data-admin-message]", page); el.textContent = text; el.hidden = !text; el.setAttribute("data-kind", kind || "ok"); }
  // Runs an action of a button: disabled meanwhile, errors shown.
  function on(button, action) {
    button.addEventListener("click", function () {
      say(""); button.disabled = true;
      Promise.resolve().then(action).catch(function (err) { say(FORMS.text(err), "error"); }).then(function () { button.disabled = false; });
    });
  }
  // A change that the database refuses without an error touches no row.
  function changed(query) { return rows(query.select()).then(function (r) { if (!r.length) throw { code: "42501" }; return r; }); }

  function ask(title, text, yes) {
    var box = $("[data-confirm]");
    fill(box, { confirmTitle: title, confirmText: text, confirmYes: yes });
    box.returnValue = "";
    box.showModal();
    return new Promise(function (done) { box.addEventListener("close", function () { done(box.returnValue === "yes"); }, { once: true }); });
  }

  // ---------- image files ----------
  function checkImage(file) {
    if (!TYPES[file.type]) return "הקובץ " + file.name + " הוא לא תמונה מסוג JPG, PNG או WebP.";
    if (file.size > MAX) return "הקובץ " + file.name + " גדול מ-100 מגה.";
    return "";
  }
  // An image that is too big for the storage is saved again as WebP, and made smaller only if that is not enough.
  function fit(file) {
    if (file.size <= STORED) return Promise.resolve(file);
    return createImageBitmap(file).then(function (image) {
      var canvas = document.createElement("canvas");
      function save(type) { return new Promise(function (done) { canvas.toBlob(done, type, 0.92); }); }
      function attempt(scale) {
        canvas.width = Math.round(image.width * scale); canvas.height = Math.round(image.height * scale);
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        return save("image/webp").then(function (blob) { return blob && blob.type === "image/webp" ? blob : save("image/jpeg"); })   // some browsers cannot write WebP
          .then(function (blob) {
            if (blob && blob.size <= STORED) { image.close(); return blob; }
            return scale > 0.05 ? attempt(scale * 0.8) : fail("אי אפשר להקטין את הקובץ " + file.name + ".");
          });
      }
      return attempt(Math.min(1, 16383 / Math.max(image.width, image.height)));   // the largest side of a WebP image
    });
  }
  function upload(bucket, folder, file) {
    var bad = checkImage(file);
    if (bad) return fail(bad);
    return fit(file).then(function (image) {
      var path = folder + "/" + crypto.randomUUID() + "." + TYPES[image.type];
      return rows(DB.storage.from(bucket).upload(path, image, { contentType: image.type, cacheControl: "31536000" })).then(function () { return path; });
    });
  }
  function removeFiles(bucket, paths) {
    paths = paths.filter(Boolean);
    return paths.length ? rows(DB.storage.from(bucket).remove(paths)) : Promise.resolve();
  }
  // Uploads the chosen image, saves the row with it, then removes the file it replaced.
  function saveWithImage(file, folder, column, old, save) {
    if (!file) return save({});
    return upload("images", folder, file).then(function (path) {
      var extra = {}; extra[column] = path;
      return save(extra).then(function (r) { return removeFiles("images", [old]).then(function () { return r; }); },
        function (err) { return removeFiles("images", [path]).then(function () { throw err; }); });
    });
  }

  // ---------- episodes ----------
  var episode = null, episodeForm;

  function listEpisodes() {
    return Promise.all([rows(DB.from("episodes").select("*, pages(count)").order("number")), rows(DB.rpc("admin_episode_views"))]).then(function (r) {
      var list = r[0], views = {};
      r[1].forEach(function (v) { views[v.episode_id] = v.views; });
      UI.renderList("admin-episode", list, function (root, e) {
        root.classList.add("is-" + e.status);
        root.classList.toggle("has-image", !!e.cover_path);
        fill(root, { cover: DATA.imageUrl(e.cover_path), number: e.number, title: e.title, status: STATUS[e.status],
          price: Number(e.price_ils) ? UI.money(e.price_ils) : "חינם", pages: e.pages[0].count === 1 ? "עמוד אחד" : e.pages[0].count + " עמודים",
          views: views[e.id] === 1 ? "צפייה אחת" : views[e.id] ? views[e.id].toLocaleString("he-IL") + " צפיות" : "אין צפיות" });
        on($("[data-edit]", root), function () { return openEpisode(e); });
        on($("[data-delete]", root), function () { return deleteEpisode(e); });
      });
      $('[data-empty="episodes"]', page).hidden = list.length > 0;
    });
  }
  function openEpisode(e) {
    var f = episodeForm.form.elements;
    episode = e;
    episodeForm.form.reset(); episodeForm.clear();
    if (e) { f.number.value = e.number; f.title.value = e.title; f.summary.value = e.summary; f.price.value = Number(e.price_ils); f.status.value = e.status; }
    fill(page, { episodeHeading: e ? "עריכת פרק " + e.number : "פרק חדש", episodeCover: e ? DATA.imageUrl(e.cover_path) : "" });
    $("[data-pages]", page).hidden = !e;
    show("episode");
    return e ? listPages() : Promise.resolve();
  }
  function saveEpisode(v, tell) {
    var row = { number: Number(v.number), title: v.title.trim(), summary: v.summary.trim(), price_ils: Number(v.price || 0), status: v.status };
    if (row.status === "published" && !(episode && episode.pages[0].count)) return fail("כדי לפרסם פרק צריך קודם להעלות עמודים. אפשר לשמור אותו כטיוטה.");
    if (row.status === "published" && !episode.published_at) row.published_at = new Date().toISOString().slice(0, 10);
    var isNew = !episode;
    return saveWithImage(v.cover, "covers", "cover_path", episode && episode.cover_path, function (extra) {
      Object.assign(row, extra);
      return changed(episode ? DB.from("episodes").update(row).eq("id", episode.id) : DB.from("episodes").insert(row));
    }).catch(function (err) { if (err.code === "23505") err.say = "כבר יש פרק עם המספר הזה."; throw err; })
      .then(function (saved) { return readEpisode(saved[0].id); })
      .then(function (e) { return Promise.all([openEpisode(e), listEpisodes()]); })
      .then(function () { tell(isNew ? "הפרק נשמר. עכשיו אפשר להעלות עמודים." : "הפרק נשמר."); });
  }
  function readEpisode(id) { return rows(DB.from("episodes").select("*, pages(count)").eq("id", id).single()); }
  // After a change of pages only: the form may hold edits that are not saved yet, so it is left alone.
  function pagesChanged() {
    return readEpisode(episode.id).then(function (e) { episode = e; return Promise.all([listPages(), listEpisodes()]); });
  }
  function deleteEpisode(e) {
    return ask("למחוק את פרק " + e.number + "?", "הפרק וכל העמודים שלו יימחקו לתמיד. כדי רק להסתיר אותו, אפשר לשנות את המצב שלו לטיוטה.", "מחיקת הפרק").then(function (yes) {
      if (!yes) return;
      return rows(DB.from("pages").select("image_path").eq("episode_id", e.id)).then(function (pages) {
        return changed(DB.from("episodes").delete().eq("id", e.id)).catch(function (err) {
          if (err.code === "23503") err.say = "הפרק הזה כבר נקנה, ולכן אי אפשר למחוק אותו. אפשר לשנות את המצב שלו לטיוטה, ואז רק מי שקנה יראה אותו.";
          throw err;
        }).then(function () { return Promise.all([removeFiles("comic-pages", pages.map(function (p) { return p.image_path; })), removeFiles("images", [e.cover_path])]); });
      }).then(listEpisodes).then(function () { say("פרק " + e.number + " נמחק."); });
    });
  }

  // ---------- the pages of the open episode ----------
  function listPages() {
    return DATA.pages(episode.id).then(function (list) {
      UI.renderList("admin-page", list, function (root, p, i) {
        fill(root, { image: p.src, number: i + 1 });
        $("img", root).alt = "עמוד " + (i + 1);
        $$("[data-move]", root).forEach(function (b) {
          var to = i + Number(b.getAttribute("data-move"));
          if (to < 0 || to >= list.length) { b.disabled = true; return; }
          on(b, function () { var ids = list.map(function (x) { return x.id; }); ids.splice(to, 0, ids.splice(i, 1)[0]); return orderPages(ids).then(listPages); });
        });
        on($("[data-remove]", root), function () {
          return ask("למחוק את עמוד " + (i + 1) + "?", "העמוד יימחק לתמיד מהפרק.", "מחיקת העמוד").then(function (yes) {
            if (!yes) return;
            return changed(DB.from("pages").delete().eq("id", p.id))
              .then(function () { return removeFiles("comic-pages", [p.path]); })
              .then(function () { return orderPages(list.filter(function (x) { return x !== p; }).map(function (x) { return x.id; })); })
              .then(pagesChanged);
          });
        });
      });
      $('[data-empty="pages"]', page).hidden = list.length > 0;
      return list;
    });
  }
  function orderPages(ids) { return rows(DB.rpc("admin_order_pages", { ep: episode.id, ids: ids })); }

  function uploadPages(files) {
    var line = $("[data-upload-message]", page), input = $("[data-upload-pages]", page);
    function tell(t, kind) { line.textContent = t; line.hidden = !t; line.setAttribute("data-kind", kind || "ok"); }
    files.sort(function (a, b) { return a.name.localeCompare(b.name, "he", { numeric: true }); });
    var bad = files.map(checkImage).filter(Boolean)[0];
    if (bad) { tell(bad, "error"); return; }
    input.disabled = true;
    rows(DB.from("pages").select("page_number").eq("episode_id", episode.id).order("page_number", { ascending: false }).limit(1)).then(function (last) {
      var number = last.length ? last[0].page_number : 0;
      return files.reduce(function (before, file, i) {
        return before.then(function () { tell("מעלה עמוד " + (i + 1) + " מתוך " + files.length); return fit(file); })
          .then(function (image) { return Promise.all([upload("comic-pages", "ep-" + episode.id, image), createImageBitmap(image)]); })
          .then(function (r) {
            return changed(DB.from("pages").insert({ episode_id: episode.id, page_number: ++number, image_path: r[0], width: r[1].width, height: r[1].height }))
              .catch(function (err) { return removeFiles("comic-pages", [r[0]]).then(function () { throw err; }); });
          });
      }, Promise.resolve());
    }).then(pagesChanged).then(function () { tell(files.length === 1 ? "העמוד הועלה." : files.length + " עמודים הועלו."); },
      // Pages that were uploaded before the failure are kept, so the list is read again here too.
      function (err) { return pagesChanged().catch(function () {}).then(function () { tell(FORMS.text(err), "error"); }); })
      .then(function () { input.disabled = false; input.value = ""; });
  }

  // ---------- characters ----------
  var character = null, characterForm;

  function listCharacters() {
    return rows(DB.from("characters").select("*").order("sort_order").order("id")).then(function (list) {
      UI.renderList("admin-character", list, function (root, c, i) {
        root.classList.toggle("has-image", !!c.image_path);
        fill(root, { image: DATA.imageUrl(c.image_path), name: c.name, role: c.role });
        on($("[data-edit]", root), function () { openCharacter(c); });
        $$("[data-move]", root).forEach(function (b) {
          var to = i + Number(b.getAttribute("data-move"));
          if (to < 0 || to >= list.length) { b.disabled = true; return; }
          on(b, function () {
            var order = list.slice(); order.splice(to, 0, order.splice(i, 1)[0]);
            return Promise.all(order.map(function (x, n) { return changed(DB.from("characters").update({ sort_order: n }).eq("id", x.id)); })).then(listCharacters);
          });
        });
        on($("[data-delete]", root), function () {
          return ask("למחוק את " + c.name + "?", "הדמות תימחק לתמיד מהאתר.", "מחיקת הדמות").then(function (yes) {
            if (!yes) return;
            return changed(DB.from("characters").delete().eq("id", c.id)).then(function () { return removeFiles("images", [c.image_path]); })
              .then(listCharacters).then(function () { say("הדמות נמחקה."); });
          });
        });
      });
      $('[data-empty="characters"]', page).hidden = list.length > 0;
    });
  }
  function openCharacter(c) {
    var f = characterForm.form.elements;
    character = c;
    characterForm.form.reset(); characterForm.clear();
    if (c) { f.characterName.value = c.name; f.role.value = c.role; f.description.value = c.description; }
    fill(page, { characterHeading: c ? "עריכת " + c.name : "דמות חדשה", characterImage: c ? DATA.imageUrl(c.image_path) : "" });
    show("character");
  }
  function saveCharacter(v, tell) {
    var row = { name: v.characterName.trim(), role: v.role.trim(), description: v.description.trim() };
    if (!character) row.sort_order = 1000;   // last
    return saveWithImage(v.image, "characters", "image_path", character && character.image_path, function (extra) {
      Object.assign(row, extra);
      return changed(character ? DB.from("characters").update(row).eq("id", character.id) : DB.from("characters").insert(row));
    }).then(function (r) { openCharacter(r[0]); tell("הדמות נשמרה."); return listCharacters(); });
  }

  // ---------- texts and links ----------
  var FIELDS = { tagline: "tagline", aboutSeries: "about_series", aboutCreators: "about_creators", businessName: "business_name",
    businessTaxId: "business_tax_id", businessAddress: "business_address", businessEmail: "business_email", businessPhone: "business_phone" };

  function loadTexts(form) {
    return rows(DB.from("site_settings").select("*").single()).then(function (s) { Object.keys(FIELDS).forEach(function (k) { form.elements[k].value = s[FIELDS[k]]; }); });
  }
  function saveTexts(v, tell) {
    var row = {};
    Object.keys(FIELDS).forEach(function (k) { row[FIELDS[k]] = v[k].trim(); });
    return changed(DB.from("site_settings").update(row).eq("id", true)).then(function () { tell("הטקסטים נשמרו."); });
  }

  var removedLinks = [];
  function addLink(l) {
    var node = $('template[data-tpl="admin-link"]').content.cloneNode(true), root = node.firstElementChild;
    if (l) root.setAttribute("data-id", l.id);
    $("[data-link-label]", root).value = l ? l.label : "";
    $("[data-link-url]", root).value = l ? l.url : "";
    $("[data-remove]", root).addEventListener("click", function () { if (l) removedLinks.push(l.id); root.remove(); });
    $('[data-list="admin-link"]', page).appendChild(node);
    return root;
  }
  function loadLinks() {
    return rows(DB.from("links").select("*").order("sort_order").order("id")).then(function (list) {
      removedLinks = [];
      $('[data-list="admin-link"]', page).textContent = "";
      list.forEach(addLink);
    });
  }
  // "name@site.com" and "www.site.com" become full addresses.
  function address(u) { u = u.trim(); return !u || /^[a-z]+:/i.test(u) ? u : (u.indexOf("@") > 0 && u.indexOf("/") < 0 ? "mailto:" : "https://") + u; }
  function saveLinks(v, tell) {
    var list = $$('[data-list="admin-link"] > *', page).map(function (root, i) {
      return { id: root.getAttribute("data-id"), row: { label: $("[data-link-label]", root).value.trim(), url: address($("[data-link-url]", root).value), sort_order: i } };
    });
    if (list.some(function (l) { return !l.row.label; })) return fail("לכל קישור צריך שם.");
    return Promise.all(list.map(function (l) { return changed(l.id ? DB.from("links").update(l.row).eq("id", l.id) : DB.from("links").insert(l.row)); })
      .concat(removedLinks.map(function (id) { return changed(DB.from("links").delete().eq("id", id)); })))
      .catch(function (err) { if (err.code === "23514") err.say = "כתובת של קישור צריכה להתחיל ב-https:// או להיות כתובת מייל."; throw err; })
      .then(loadLinks).then(function () { tell("הקישורים נשמרו."); });
  }

  // ---------- users ----------
  function listUsers() {
    var search = $("[data-user-search]", page).value.trim();
    return rows(DB.rpc("admin_users", { search: search })).then(function (list) {
      UI.renderList("admin-user", list, function (root, u) {
        var isAdmin = u.role === "admin", who = u.display_name || u.email;
        root.classList.toggle("is-admin", isAdmin); root.classList.toggle("is-blocked", u.blocked);
        fill(root, { name: who, email: u.email, role: isAdmin ? "אדמין" : "משתמש", state: u.blocked ? "חסום" : "", joined: "הצטרפות: " + date(u.created_at),
          bought: u.bought.length ? "פרקים שנקנו: " + u.bought.join(", ") : "עוד לא קנה פרקים", block: u.blocked ? "ביטול חסימה" : "חסימה" });
        var block = $("[data-block]", root), del = $("[data-delete]", root);
        block.hidden = del.hidden = isAdmin;
        on(block, function () {
          return (u.blocked ? Promise.resolve(true) : ask("לחסום את " + who + "?", "המשתמש לא יוכל להיכנס לחשבון. הפרקים שקנה נשמרים, ואפשר לבטל את החסימה בכל זמן.", "חסימה")).then(function (yes) {
            if (yes) return rows(DB.rpc("admin_block_user", { target: u.id, blocked: !u.blocked })).then(listUsers).then(function () { say(u.blocked ? "החסימה בוטלה." : "המשתמש נחסם."); });
          });
        });
        on(del, function () {
          return ask("למחוק את " + who + "?", (u.bought.length ? "המשתמש קנה פרקים, והגישה אליהם תימחק יחד עם החשבון. " : "") + "אי אפשר לשחזר חשבון שנמחק. מי שנמחק יכול להירשם שוב, אז כדי למנוע כניסה עדיף לחסום.", "מחיקת המשתמש").then(function (yes) {
            if (yes) return rows(DB.rpc("admin_delete_user", { target: u.id })).then(listUsers).then(function () { say("המשתמש נמחק."); });
          });
        });
      });
      $('[data-empty="users"]', page).hidden = list.length > 0;
    });
  }

  // ---------- parts of the page ----------
  var PANELS = { episodes: listEpisodes, characters: listCharacters, site: function () { return Promise.all([loadTexts($('[data-form="site"]', page)), loadLinks()]); }, users: listUsers };

  // One panel (a list) or one editor is visible at a time.
  function show(name) {
    $$("[data-panel]", page).forEach(function (p) { p.hidden = p.getAttribute("data-panel") !== name; });
    var tab = { episode: "episodes", character: "characters" }[name] || name;
    $$("[data-tab]", page).forEach(function (a) { if (a.getAttribute("data-tab") === tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function route() {
    var name = PANELS[location.hash.slice(1)] ? location.hash.slice(1) : "episodes";
    say(""); show(name);
    PANELS[name]().catch(function (err) { say(FORMS.text(err), "error"); });
  }

  UI.ready.then(function (ctx) {
    if (!ctx) return;
    document.title = "ניהול | עלילות דרור";
    if (!ctx.user) { location.replace("account.html?next=admin.html"); return; }
    if (!ctx.user.admin) { view("denied"); return; }
    view("panel");
    episodeForm = FORMS.onSubmit("episode", saveEpisode);
    characterForm = FORMS.onSubmit("character", saveCharacter);
    FORMS.onSubmit("site", saveTexts);
    FORMS.onSubmit("links", saveLinks);
    on($("[data-new-episode]", page), function () { return openEpisode(null); });
    on($("[data-new-character]", page), function () { openCharacter(null); });
    $$("[data-close]", page).forEach(function (b) { b.addEventListener("click", route); });
    $("[data-add-link]", page).addEventListener("click", function () { $("input", addLink(null)).focus(); });
    $("[data-upload-pages]", page).addEventListener("change", function () { if (this.files.length) uploadPages(Array.prototype.slice.call(this.files)); });
    var wait;
    $("[data-user-search]", page).addEventListener("input", function () { clearTimeout(wait); wait = setTimeout(function () { listUsers().catch(function (err) { say(FORMS.text(err), "error"); }); }, 300); });
    window.addEventListener("hashchange", route);
    route();
  });
})();
