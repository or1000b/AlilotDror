// The site's database. The key is the public one: what each visitor may do is decided by
// the rules in db/. The secret key must never appear here.
window.DB = supabase.createClient(
  "https://oqfjnuwmyhkkejdlnonz.supabase.co",
  "sb_publishable_QcP2_rTc3C8uAE9Gzh9ZUw_qQx8yIhp"
);
