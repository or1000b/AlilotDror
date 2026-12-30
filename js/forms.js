// What all the site's forms share: checking the fields, showing errors, sending once.
window.FORMS = (function () {
  "use strict";
  var $ = UI.$, $$ = UI.$$;

  // By the error codes of Supabase and of this site.
  var MESSAGES = {
    invalid_credentials: "המייל או הסיסמה לא נכונים.",
    email_not_confirmed: "צריך קודם לאשר את ההרשמה, בקישור ששלחנו למייל.",
    user_banned: "החשבון הזה חסום.",
    user_already_exists: "המייל הזה כבר רשום. אפשר להיכנס, או לאפס את הסיסמה.",
    email_address_not_authorized: "ההרשמה עוד לא פתוחה לכולם.",
    email_address_invalid: "כתובת המייל לא תקינה.",
    over_email_send_rate_limit: "נשלחו יותר מדי מיילים. נסו שוב בעוד שעה.",
    over_request_rate_limit: "היו יותר מדי ניסיונות. נסו שוב בעוד כמה דקות.",
    weak_password: "הסיסמה חלשה מדי. בחרו סיסמה ארוכה יותר.",
    same_password: "זו הסיסמה הנוכחית. בחרו סיסמה אחרת.",
    payments_closed: "הקנייה עוד לא פעילה באתר. לא נגבה כסף.",
    "42501": "אין לחשבון הזה הרשאה לפעולה הזאת."
  };
  function text(err) { return err && (err.say || MESSAGES[err.code]) || "משהו השתבש. נסו שוב."; }

  function problem(input) {
    var v = input.validity;
    if (input.type === "checkbox") return v.valueMissing ? "כדי להמשיך צריך לאשר את תנאי הרכישה." : "";
    if (v.badInput) return "צריך לכתוב מספר.";
    if (input.required && !input.value.trim()) return { email: "צריך למלא כתובת מייל.", password: "צריך למלא סיסמה.", displayName: "צריך למלא שם." }[input.name] || "צריך למלא את השדה הזה.";
    if (v.typeMismatch) return "כתובת המייל לא תקינה.";
    if (v.rangeUnderflow) return "המספר קטן מדי.";
    if (v.stepMismatch) return "המספר לא תקין.";
    if (input.minLength > 0 && input.value.length < input.minLength) return "הסיסמה צריכה להיות באורך " + input.minLength + " תווים לפחות.";
    return "";
  }
  function setError(form, input, message) {
    var el = $('[data-error-for="' + input.name + '"]', form);
    if (!el) return;
    el.id = form.getAttribute("data-form") + "-" + input.name + "-error";
    el.textContent = message; el.hidden = !message;
    if (message) { input.setAttribute("aria-invalid", "true"); input.setAttribute("aria-describedby", el.id); }
    else { input.removeAttribute("aria-invalid"); input.removeAttribute("aria-describedby"); }
  }

  // action(values, say) returns a promise. A rejection is shown as the form's message.
  function onSubmit(name, action) {
    var form = $('form[data-form="' + name + '"]');
    var inputs = $$("input[name], textarea[name], select[name]", form), button = $("[type=submit]", form), message = $("[data-form-message]", form);
    function say(t, kind) { message.textContent = t; message.hidden = !t; message.setAttribute("data-kind", kind || "ok"); }
    form.noValidate = true;
    inputs.forEach(function (i) { i.addEventListener("input", function () { if (i.hasAttribute("aria-invalid")) setError(form, i, problem(i)); }); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      say("");
      var bad = inputs.filter(function (i) { var t = problem(i); setError(form, i, t); return t; });
      if (bad.length) { bad[0].focus(); return; }
      var values = {};
      inputs.forEach(function (i) { values[i.name] = i.type === "file" ? i.files[0] : i.value; });
      button.disabled = true;
      action(values, say).catch(function (err) { say(text(err), "error"); }).then(function () { button.disabled = false; });
    });
    return { form: form, say: say, clear: function () { say(""); inputs.forEach(function (i) { setError(form, i, ""); }); } };
  }

  return { onSubmit: onSubmit, text: text };
})();
