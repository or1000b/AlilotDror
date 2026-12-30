# Design brief: עלילות דרור (comic series website)

You are the designer. You own every visual decision: direction, colour, type, layout,
illustration, motion, and all HTML and CSS. The logic is already written in `js/site.js`
and the text in `js/content.js`. Do not edit those two files.

## The work
A Hebrew, right-to-left website for the comic series "עלילות דרור". A visitor should
feel the world of the comic at once, see which episodes exist, and start reading.
The logo (replaced by the client on 2026-12-29) is `assets/img/logo.webp` (1341x914, transparent),
`logo-700.webp` (700x477) and `logo-240.webp` (240x164, for small places): Hebrew letters built of
Jerusalem stone blocks, with a deep navy edge and a thin bright blue rim, over a torn, curling
parchment scroll. The square `icon-256.png` holds the same logo, for the browser tab.
Look at it before you decide anything. Do not redraw, recolour or crop it.

## Style the client asked for: BIBLICAL ISRAEL
The client rejected the first design (vintage comic print, Tel Aviv, flat cobalt shapes).
Nothing of its look may survive. The page structure and all hooks were approved and stay.

In the client's words: "Israeli-biblical design. Jerusalem stone, the calligraphy of Torah
scrolls, and other things identified with this style, without distinctly Jewish symbols
such as the Star of David or the menorah."

The client's reference is a character from the comic: `character.jpg` in the reference
folder you are given. Study it before anything else. What it shows:
- Medium: fine brown-black ink line with hatching, over warm transparent watercolour.
  Hand-drawn and painterly. Not flat vector, not thick outlines, not halftone, not neon.
- Place: a palace terrace of honey-coloured Jerusalem stone, large dressed blocks with
  chiselled margins, round arches, carved capitals, a walled ancient hill city, soft gold
  sunset over low hills.
- Materials: undyed linen, purple and deep blue wool, hammered gold with small blue and
  green stones, bronze, woven bands with zigzag, triangle and lozenge patterns, fringes,
  a kilim rug, grapes, figs, a wine jug.
- Colour: limestone, parchment, honey and old gold lead; royal purple, deep blue and
  madder red-brown are rich accents. These also meet the logo's gold, blue and violet.

Lettering: headings use real Torah-scroll (STaM) script, dark ink on parchment, in ruled
lines and columns as a scribe would set them. Body text needs a highly readable Hebrew
serif that belongs beside it.

Forbidden anywhere, including in patterns and negative space: Star of David or any
six-pointed star or hexagram, menorah, hamsa, tablets of the law, shofar, kippah, tallit,
dreidel, "chai", Torah crown or mantle, ark, the Temple, the flag, the state emblem.
Parchment, ruled columns, scribal letters, stone and scroll edges are welcome.
No divine names and no biblical verses: only the site's own words.
Nothing modern in the scenery. Avoid the cheap version of this style: no fake burnt
paper edges, no fantasy-game chrome, no papyrus clip-art, no Greek key or Egyptian motifs.

## Facts: do not invent any
Nothing is known about the plot, characters, authors, dates, awards or readers. Do not
invent them, and draw no people: the character in the reference is there for style only.
Illustrate place, material and objects. Text in [square brackets] is a placeholder and stays as is.
Fixed interface text that you write must be short, plain, natural Hebrew: no slogans, no
invented claims, no dashes used as decoration.

## Technical rules
- Static files only. They must work by double-clicking index.html (file://): no fetch, no
  ES modules, no build step, no CDN, no frameworks.
- `<html lang="he" dir="rtl">`. Use CSS logical properties.
- Fonts: a STaM font for display is supplied; body from Google Fonts with a Hebrew subset. Declare only the family names
  and weights in CSS custom properties, and list them in DESIGN.md. Do NOT link to Google;
  the font files are added to `css/fonts.css` separately, so just link that file.
- Artwork: painted raster images in the reference's medium for scenery and stone, saved in
  `assets/img/`; inline SVG for icons and small ornaments.
- Works from 360px to 1920px wide with no horizontal scroll. Touch targets of 44px or more.
- WCAG AA contrast, visible keyboard focus, a skip link, `prefers-reduced-motion` honoured.
- Content must be visible without JavaScript animation: never hide content until scroll.
- Style only through classes and the hooks below.

## Files you create
`css/style.css` (tokens, base, shared components), `index.html` + `css/home.css`,
`read.html` + `css/reader.css`, and SVG files in `assets/img/`.
Each page ends with `<script src="js/content.js"></script><script src="js/site.js"></script>`.
Favicon: `assets/img/icon-256.png`.

## Hooks that js/site.js needs
`data-f="x"` means the script fills that element with the text of field x.
An `<img data-f>` starts with `hidden`; the script shows it only when an image exists.
Every `<template>` holds exactly one root element. The script sets `--i` (index) on it.

### index.html
- `data-f="tagline"`
- `<a data-read-first>`: link to the first readable episode
- `<section data-section>` with an element `data-list="about"` and
  `<template data-tpl="about">` (the root element receives a paragraph of text)
- `<section data-section>` with `data-list="episode"` and `<template data-tpl="episode">`
  containing data-f: number, title, summary, status, and `<img data-f="cover" hidden>`;
  plus `<a data-read>`. The root gets class `is-available` or `is-soon`, and `has-image`
  when a cover exists. Design a drawn cover for episodes with no image. Unreadable
  episodes lose their href and get aria-disabled="true". There are 3 now, maybe 30 later.
- `<section data-section>` with `data-list="character"` and
  `<template data-tpl="character">` containing data-f: name, role, text and
  `<img data-f="image" hidden>`. Root gets `has-image`. Design a neutral empty portrait
  that is clearly "no picture yet", not a figure.
- `<section data-section>` with `data-list="link"` and `<template data-tpl="link">`
  (root is an `<a>` or contains one). The script hides this section when no links exist,
  so the page must also look finished without it.

### read.html (the comic reader)
- One wrapper `data-reader`. State the script sets on it: `data-mode="page"` or
  `"scroll"`, `data-dir="next"|"prev"|"none"`, `--progress` from 0 to 1, and the classes
  `is-end`, `is-missing` (episode not found: show a message and a link home, hide the
  rest), `is-fullscreen`.
- `data-stage`: the script adds one `<figure data-page="n">` per page; the current one has
  `is-current`. In page mode show only the current one, fitted to the viewport. In scroll
  mode show all of them stacked. A real page is an `<img>` inside the figure, usually a
  tall portrait about 2:3, but it may be wide.
- `<template data-tpl="demo-page">`: root is a `<figure>` that stands in for a missing
  comic page, 2:3 portrait, with `data-f="page"` for its number. The script sets
  `data-variant` to 1, 2 or 3 on it: design three different empty panel layouts. It must
  say clearly that this is a sample page.
- Buttons `data-next`, `data-prev`, `data-fullscreen`, `data-restart`, and two buttons
  `data-set-mode="page"` and `data-set-mode="scroll"` (the script sets aria-pressed).
- `<input type="range" data-range>` with an aria-label.
- data-f: number, title, current, total. `<a data-next-episode>`. A link back home.
- Hebrew comics read right to left: "next" is on the LEFT and its arrow points left;
  "previous" is on the right and points right. The range fills from right to left.
- The comic page is the star. Keep the controls quiet and the background calm.

# Part 2: account, purchase and legal pages

The home page and the reader are approved work: same world, same tokens, same components.
The new pages are quieter than the home page. People come here to do one thing: sign in,
pay, find an episode, read a rule. Clear form first, scenery second. The painted art that
exists in `assets/img/` may be reused; new art is optional.
All the logic is written: `js/account.js`, `js/shop.js`, `js/legal.js`. Do not edit any file in `js/`.

## Every new page
- Same `<head>` pattern as index.html (fonts.css, style.css, then the page's own CSS file).
- Same header and footer markup as index.html, with links going to `index.html#episodes` etc.
- The page's main element: `<main id="main" data-page="NAME">`. One `<h1>` per visible view.
- Scripts at the end, in this order: `js/content.js`, `js/account.js`, `js/site.js`, `js/shop.js`
  (on the two legal pages `js/legal.js` goes before `js/shop.js`).
- Elements with `hidden` below start hidden in the HTML; the script shows them.
- `data-f="key"` elements are filled with text (or `src` for img; an empty image stays hidden).
- Text given below in "quotes" is final. Use it exactly and add no other sentences.
- Demo strip on account, library, buy and receipt pages, near the top of main, calm but
  impossible to miss: `<p data-demo-note hidden>`
  "הדגמה: האתר עוד לא מחובר להרשמה או לתשלום. לא נגבה כסף, ואין להזין סיסמה אמיתית."

## Header and footer on all pages (index.html too)
- Header: `<a data-account-link href="account.html">` with a small person icon and
  `<span data-account-label>כניסה</span>`. The label becomes "הפרקים שלי" after sign-in, so
  the header must hold both at 360px without clipping or overflow. The "התחילו לקרוא"
  button stays on index.html only.
- Footer, second group: "תנאי רכישה" → terms.html, "ביטול עסקה" → terms.html#cancel,
  "מדיניות פרטיות" → privacy.html.

## Episode card on index.html: two new states
The script adds `is-for-sale` (costs money, not bought) or `is-owned` (bought) next to `is-available`.
- `data-f="status"` now shows "חינם", a price such as "12.90 ₪", "נקנה" or "בקרוב".
  The price must be easy to notice.
- The words "קריאת הפרק" inside `.episode-card__cta-avail` need `data-f="cta"` on their span;
  the script changes them to "לקניית הפרק".

## Form components (css/style.css, used by several pages)
Field: a visible `<label>` above the input, input at least 48px high and 16px text or larger,
error line under it: `<p data-error-for="NAME" hidden></p>`; the script sets `aria-invalid` on
the input. Email and password inputs are `dir="ltr"` with text aligned to the right.
Password field: wrapper `[data-password]` holding the input and
`<button type="button" data-toggle-password aria-pressed="false" aria-label="הצגת הסיסמה">` (eye icon, two states).
Form message: `<p data-form-message role="status" hidden>`; `data-kind` is "error" or "ok".
Checkbox with a label that holds links. Submit buttons have a clear disabled look.

## account.html (css/account.css), data-page="account"
Five views, one visible at a time: `<section data-view="NAME">`; all but login start `hidden`.
- login: h1 "כניסה". `<form data-form="login">`: email "מייל" (autocomplete email), password "סיסמה"
  (current-password), submit "כניסה". Links: "שכחתי סיסמה" → account.html?mode=reset;
  "עוד אין לכם חשבון?" + "הרשמה" → account.html?mode=signup.
- signup: h1 "הרשמה". Line: "חשבון נדרש רק כדי לקנות פרקים. פרקים חינם פתוחים לכולם."
  `<form data-form="signup">`: displayName "שם תצוגה" (maxlength 60, nickname), email "מייל", password "סיסמה"
  (new-password, minlength 8, visible hint "8 תווים לפחות"), submit "הרשמה".
  Under it: "בהרשמה אתם מסכימים לתנאי הרכישה ולמדיניות הפרטיות." with links to terms.html and privacy.html.
  "כבר יש לכם חשבון?" + "כניסה" → account.html
- reset: h1 "איפוס סיסמה". "כתבו את המייל שאיתו נרשמתם, ונשלח קישור לבחירת סיסמה חדשה."
  `<form data-form="reset">`: email, submit "שליחת קישור". "חזרה לכניסה" → account.html
- sent: `<h1 tabindex="-1">` "בדקו את המייל". `data-f="sentText"`, `data-f="sentEmail"` (dir ltr). "חזרה לכניסה" → account.html
- newpass: h1 "סיסמה חדשה". `<form data-form="newpass">`: password (new-password, minlength 8, same hint), submit "שמירת הסיסמה".
Every input is `required`, and `type="email"` / `type="password"` as fits.

## my-episodes.html (css/library.css), data-page="library"
- h1 "הפרקים שלי", `data-f="greeting"`.
- `[data-list="owned"]` with `<template data-tpl="owned">` (one root element): cover `img[data-f="cover"]` and a painted
  placeholder exactly as on the home cards (root gets `has-image`; root has data-episode="1|2|3", use the
  matching cover-ep0N.webp), "פרק" + `data-f="number"`, `data-f="title"`, `data-f="bought"`, `data-f="progress"`,
  `<a data-read>` with `<span data-f="cta">`, `<a data-receipt>` "אישור רכישה".
  It must look right with one episode as well as with ten.
- `[data-empty] hidden`: "עוד לא קניתם פרקים." + link "לרשימת הפרקים" → index.html#episodes
- Account box, h2 "פרטי החשבון": `data-f="email"` (dir ltr), `<form data-form="profile">`: displayName "שם תצוגה"
  (required, maxlength 60), submit "שמירה"; `<button type="button" data-sign-out>` "יציאה מהחשבון".

## buy.html (css/shop.css), data-page="buy"
- `<section data-view="offer" hidden>`: the episode (cover as above, data-episode and has-image are on main;
  "פרק" + number; h1 `data-f="title"`; summary; `data-f="price"` large) and beside it one box that shows
  one of three steps, each `<div data-step="NAME" hidden>`:
  - signed-out: "כדי לקנות צריך חשבון, כדי שהפרק יישמר אצלכם." `<a data-login>` "כניסה", `<a data-signup>` "הרשמה"
  - owned: "הפרק הזה כבר שלכם." `<a data-read>` "קריאת הפרק"
  - pay: h2 "סיכום הזמנה"; rows: "פרק" + number and title, "חשבון" + `data-f="email"` (dir ltr),
    "סך הכול" + `data-f="price"`; "תשלום חד-פעמי, בלי מנוי." Then a clearly unfinished slot (dashed, muted):
    "כאן יופיע טופס התשלום של חברת הסליקה." Then `<form data-form="buy">`: checkbox name="terms" required,
    label "קראתי את תנאי הרכישה והביטול ואני מסכים/ה להם." with a link to terms.html, submit "לתשלום".
- `<section data-view="missing" hidden>`: h1 "הפרק הזה לא למכירה כרגע" + "לרשימת הפרקים" → index.html#episodes

## receipt.html (css/shop.css), data-page="receipt"
- `<section data-view="receipt" hidden>`: h1 `data-f="heading"`. A document-like sheet: "מספר הזמנה" id, "תאריך" date,
  "פרק" number + title, "סכום" amount, "חשבון" email (dir ltr), then "המוכר": businessName, businessId,
  businessAddress, businessEmail. Note: "זה אישור רכישה, לא חשבונית מס. [כאן יבוא הסבר על הקבלה הרשמית.]"
  Actions: `<a data-read>` "קריאת הפרק" (main), `<button type="button" data-print>` "הדפסה", link "הפרקים שלי".
  Print stylesheet: only the sheet, black on white, one page.
- `<section data-view="missing" hidden>`: h1 "אישור הרכישה לא נמצא" + "הפרקים שלי" → my-episodes.html

## terms.html and privacy.html (one css/legal.css), data-page="legal", data-doc="terms" / "privacy"
Same markup in both. h1 `data-f="title"` (also write the title in the HTML: "תנאי רכישה וביטול" / "מדיניות פרטיות"),
`data-f="intro"`, `data-f="updated"`, `<p data-draft hidden>` "טיוטה. הנוסח עוד לא אושר על ידי עורך דין."
- `<nav aria-label="בעמוד הזה">` with `<ul data-list="toc">`, `<template data-tpl="toc"><li><a></a></li></template>`
- `[data-list="section"]` with `<template data-tpl="section"><section><h2 data-f="title"></h2><div data-body></div></section></template>`;
  the script puts plain `<p>` and `<ul><li>` in data-body.
Long text for reading: body font, comfortable line length, sticky header must not cover a heading
reached from the list (scroll-margin). Links to the other document at the end.

# Part 3: live content and the management page

The site now reads its content from a database (`js/data.js`), so every page is empty for a
moment, and may fail to load. Script order at the end of every page:
`js/vendor/supabase.js`, `js/config.js`, `js/data.js`, `js/account.js`, `js/site.js`, then the page's own.

## Loading and failure, all pages
- `<html>` gets the class `is-ready` when the page is drawn, or `is-error` if the content could not be
  loaded. Until then keep the layout calm: no jump of the footer into view, no flash of empty frames.
  Nothing may blink if loading takes under about 300ms. Respect prefers-reduced-motion.
- First inside `<main>` on every page (in read.html inside the reader, above the stage):
  `<p data-load-error role="alert" hidden>` "האתר לא נטען כרגע. בדקו את החיבור לאינטרנט ורעננו את העמוד."
- `<a data-admin-link href="admin.html" hidden>` "ניהול": in the header of every page that has the account
  link, shown only to the manager. At 360px it may move to the second row. Nothing may be clipped.

## admin.html (css/admin.css), data-page="admin"
A work tool for one person, the comic's author, who is not technical. Same world (stone wall, parchment,
ink) but the calmest page of the site: dense enough to work in, very clear, no decoration that costs
space. It must be fully usable at 360px too. Same header and footer as the other pages.
Scripts: the common ones, then `js/forms.js`, `js/admin.js`.

`<section data-view="denied" hidden>`: h1 "אין הרשאה" , "העמוד הזה פתוח רק למנהל האתר." , link "לעמוד הבית" → index.html
`<section data-view="panel" hidden>`: h1 "ניהול האתר", then
- `<nav aria-label="ניהול">` with four links: `<a data-tab="episodes" href="#episodes">` "פרקים", `characters` "דמויות",
  `site` "טקסטים וקישורים", `users` "משתמשים". The script sets `aria-current="page"` on the open one.
- `<p data-admin-message role="status" hidden>`; `data-kind` is "ok" or "error". Must be seen even when the
  button that caused it is far down the list (sticky or similar).
- Six parts, `<div data-panel="NAME" hidden>`, one visible at a time:

1. `episodes`: h2 "פרקים", `<button type="button" data-new-episode>` "פרק חדש". `[data-list="admin-episode"]` with
   `<template data-tpl="admin-episode">` (one root element): `img[data-f="cover"]` small, `data-f="number"`, `data-f="title"`,
   `data-f="status"`, `data-f="price"`, `data-f="pages"`; buttons `data-edit` "עריכה", `data-delete` "מחיקה".
   Root gets has-image and is-draft / is-soon / is-published: the three must be told apart by more than colour.
   `<p data-empty="episodes" hidden>` "עוד אין פרקים."
2. `episode` (the editor): h2 `data-f="episodeHeading"`, `<button type="button" data-close>` "חזרה לרשימה".
   `<form data-form="episode">`: number "מספר הפרק" (type number, min 1, step 1, required), title "שם הפרק" (required),
   summary "תקציר" (textarea), price "מחיר בשקלים" (type number, min 0, step 0.01, hint "0 = חינם"),
   status "מצב" (select: draft "טיוטה, רק אתם רואים", soon "בקרוב, בלי עמודים", published "פורסם, פתוח לקוראים"),
   cover "תמונת שער" (type file, accept="image/webp,image/jpeg,image/png", hint "לא חובה. תמונה לאורך, עד 10 מגה.")
   with the present cover `img[data-f="episodeCover"]`, submit "שמירת הפרק".
   `<div data-pages hidden>`: h3 "עמודי הפרק"; `<input type="file" multiple data-upload-pages accept="image/webp,image/jpeg,image/png">`
   with a big clear label "העלאת עמודים" and hint "אפשר לבחור כמה קבצים יחד. הסדר נקבע לפי שם הקובץ: 1, 2, 3. עד 10 מגה לעמוד.";
   `<p data-upload-message role="status" hidden>` (data-kind); `[data-list="admin-page"]` with `<template data-tpl="admin-page">`:
   `img[data-f="image"]` whole page visible, `data-f="number"`, buttons `data-move="-1"` (aria-label "להקדים את העמוד"),
   `data-move="1"` (aria-label "לאחר את העמוד"), `data-remove` (aria-label "מחיקת העמוד"). Hebrew order: page 1 is on the right,
   so "earlier" points right. `<p data-empty="pages" hidden>` "עוד אין עמודים בפרק."
3. `characters`: h2 "דמויות", `data-new-character` "דמות חדשה"; `[data-list="admin-character"]`, template `admin-character`:
   `img[data-f="image"]`, `data-f="name"`, `data-f="role"`, buttons `data-move="-1"` (aria-label "להעלות ברשימה"), `data-move="1"`
   (aria-label "להוריד ברשימה"), `data-edit` "עריכה", `data-delete` "מחיקה". `data-empty="characters"` "עוד אין דמויות."
4. `character` (editor): h2 `data-f="characterHeading"`, `data-close` "חזרה לרשימה". `<form data-form="character">`:
   characterName "שם" (required), role "תפקיד בסיפור", description "תיאור" (textarea), image "תמונה" (file, same accept, hint "עד 10 מגה.")
   with `img[data-f="characterImage"]`, submit "שמירת הדמות".
5. `site`: h2 "טקסטים וקישורים". `<form data-form="site">`: tagline "משפט הפתיחה", aboutSeries "על הסדרה" (textarea),
   aboutCreators "על היוצרים" (textarea), one hint "שורה ריקה מתחילה פסקה חדשה."; then fieldset, legend "פרטי העסק", hint
   "מופיעים באישור הרכישה, בתנאי הרכישה ובמדיניות הפרטיות.": businessName "שם העסק", businessTaxId "מספר עוסק", businessAddress "כתובת",
   businessEmail "מייל לפניות" (type text), businessPhone "טלפון"; submit "שמירת הטקסטים".
   `<form data-form="links">`: h3 "קישורים", hint "קישור בלי כתובת לא מוצג באתר."; `[data-list="admin-link"]`, template `admin-link`: two labelled
   inputs without a name attribute, `data-link-label` "שם" and `data-link-url` "כתובת" (dir ltr), wrapped by their `<label>`, and
   `<button type="button" data-remove>` "הסרה"; `<button type="button" data-add-link>` "קישור נוסף"; submit "שמירת הקישורים".
6. `users`: h2 "משתמשים", `<input type="search" data-user-search>` with label "חיפוש לפי שם או מייל". `[data-list="admin-user"]`, template
   `admin-user`: `data-f="name"`, `data-f="email"` (dir ltr, may be long), `data-f="role"`, `data-f="state"` (often empty), `data-f="joined"`,
   `data-f="bought"`; buttons `<button type="button" data-block><span data-f="block"></span></button>`, `data-delete` "מחיקה".
   Root gets is-admin / is-blocked. `data-empty="users"` "לא נמצאו משתמשים."
Every form has `<p data-form-message role="status" hidden>` near its submit button, and `<p data-error-for="NAME" hidden>` under each named field.
- Deleting is never the most prominent button of a row. Real dialog for confirming, last in `<main>`:
  `<dialog data-confirm aria-labelledby="confirm-title"><form method="dialog"><h2 id="confirm-title" data-f="confirmTitle"></h2><p data-f="confirmText"></p>`
  buttons `<button value="no" autofocus>` "ביטול" and `<button value="yes"><span data-f="confirmYes"></span></button>` (danger look).
