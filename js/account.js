// Users and purchases, through Supabase.
window.ACCOUNT = (function () {
  "use strict";
  var rows = DATA.rows, current;

  // Links in emails can lead back only to a site that is online, not to files on a computer.
  function back(mode) { return /^http/.test(location.protocol) ? new URL("account.html" + mode, location.href).href : undefined; }

  // { id, email, name, admin } or null
  function user() {
    return current || (current = DB.auth.getSession().then(function (r) {
      var session = r.data.session;
      if (!session) return null;
      return rows(DB.from("profiles").select("display_name, role").eq("id", session.user.id).maybeSingle()).then(function (p) {
        if (!p) return DB.auth.signOut({ scope: "local" }).then(function () { return null; });   // the account was deleted
        return { id: session.user.id, email: session.user.email, name: p.display_name, admin: p.role === "admin" };
      });
    }));
  }

  return {
    // No payment company is connected yet. When there is one, buy() starts the payment.
    // While false, visitors see no sign-in link and no purchase terms, and paid episodes as "soon".
    // account.html itself still works, so the admin can sign in there.
    canBuy: false,
    buy: function () { return Promise.reject({ code: "payments_closed" }); },

    user: user,

    // Resolves with { confirm: true } if the user must first open a link sent by email.
    signUp: function (d) {
      return rows(DB.auth.signUp({ email: d.email.trim(), password: d.password, options: { data: { display_name: d.displayName.trim() }, emailRedirectTo: back("") } })).then(function (r) {
        if (r.user && r.user.identities && !r.user.identities.length) throw { code: "user_already_exists" };
        return { confirm: !r.session };
      });
    },
    signIn: function (d) { return rows(DB.auth.signInWithPassword({ email: d.email.trim(), password: d.password })); },
    signOut: function () { return DB.auth.signOut({ scope: "local" }); },
    sendReset: function (email) { return rows(DB.auth.resetPasswordForEmail(email.trim(), { redirectTo: back("?mode=newpass") })); },
    setPassword: function (password) { return rows(DB.auth.updateUser({ password: password })); },
    rename: function (name) {
      return user().then(function (u) { return rows(DB.from("profiles").update({ display_name: name.trim() }).eq("id", u.id)); });
    },

    // [{ id, episode (its database id), amount, date }], newest first
    purchases: function () {
      return user().then(function (u) {
        if (!u) return [];
        return rows(DB.from("purchases").select("*").eq("user_id", u.id).eq("status", "paid").order("paid_at", { ascending: false })).then(function (list) {
          return list.map(function (p) { return { id: String(p.id), episode: p.episode_id, amount: Number(p.amount_ils), date: p.paid_at }; });
        });
      });
    }
  };
})();
