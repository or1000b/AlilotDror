// Reads the site's content from the database.
window.DATA = (function () {
  "use strict";
  // The rows of a database answer, or a rejected promise with its error.
  function rows(query) { return query.then(function (r) { if (r.error) throw r.error; return r.data; }); }
  function imageUrl(path) { return path ? DB.storage.from("images").getPublicUrl(path).data.publicUrl : ""; }
  function paragraphs(text) { return text.split(/\n\s*\n/).filter(function (t) { return t.trim(); }); }

  function episode(e) {
    return {
      id: String(e.number), dbId: e.id, number: e.number, title: e.title, summary: e.summary, status: e.status,
      price: Number(e.price_ils), cover: imageUrl(e.cover_path), pageCount: e.pages[0].count   // pages this visitor may open
    };
  }

  return {
    rows: rows,
    imageUrl: imageUrl,

    load: function () {
      return Promise.all([
        rows(DB.from("site_settings").select("*").single()),
        rows(DB.from("episodes").select("*, pages(count)").order("number")),
        rows(DB.from("characters").select("*").order("sort_order").order("id")),
        rows(DB.from("links").select("*").order("sort_order").order("id"))
      ]).then(function (r) {
        var s = r[0];
        return {
          title: s.title, tagline: s.tagline,
          about: paragraphs(s.about_series).concat(paragraphs(s.about_creators)),
          business: { name: s.business_name, taxId: s.business_tax_id, address: s.business_address, email: s.business_email, phone: s.business_phone },
          episodes: r[1].map(episode),
          characters: r[2].map(function (c) { return { name: c.name, role: c.role, text: c.description, image: imageUrl(c.image_path) }; }),
          links: r[3]
        };
      });
    },

    // [{ id, path, src, alt }] in reading order. The addresses work for six hours.
    pages: function (dbId) {
      return rows(DB.from("pages").select("*").eq("episode_id", dbId).order("page_number")).then(function (list) {
        if (!list.length) return [];
        return rows(DB.storage.from("comic-pages").createSignedUrls(list.map(function (p) { return p.image_path; }), 6 * 3600)).then(function (urls) {
          return list.map(function (p, i) { return { id: p.id, path: p.image_path, src: urls[i].signedUrl, alt: p.alt_text }; });
        });
      });
    }
  };
})();
