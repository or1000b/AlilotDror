# הדאטה בייס של עלילות דרור

הדאטה בייס נמצא ב-Supabase, בארגון Alilot Dror, בפרויקט `alilot-dror`. הוא הוקם מהקבצים `schema.sql`, `002-admin.sql` ואז `003-views.sql`.
**לא להריץ אותם שוב על אותו פרויקט.**

- ניהול: https://supabase.com/dashboard/project/oqfjnuwmyhkkejdlnonz
- כתובת לאתר: `https://oqfjnuwmyhkkejdlnonz.supabase.co`
- מפתח ציבורי (מותר שיופיע באתר): `sb_publishable_QcP2_rTc3C8uAE9Gzh9ZUw_qQx8yIhp`
- המפתח הסודי וסיסמת הדאטה בייס לא נשמרים בפרויקט. אם צריך סיסמה, מאפסים אותה בהגדרות הדאטה בייס ב-Supabase.

## הרשאות
בטבלה `profiles` יש לכל משתמש שדה `role`: `user` (רגיל) או `admin`.
- אדמין יכול לערוך פרקים, עמודים, דמויות, קישורים וטקסטים, להעלות תמונות, ולחסום או למחוק משתמשים.
- הדאטה בייס עצמו בודק את זה בכל פעולה. מי שאינו אדמין נחסם גם אם הוא עוקף את האתר.
- את השדה `role` אפשר לשנות רק ב-Supabase, ולא מהאתר.
- כשמוחקים משתמש, רישום המכירות שלו נשאר בלי השם והמייל.

## פרק בתשלום
- המחיר נכתב בשקלים בשדה `price_ils` של הפרק. 0 פירושו פרק חינם.
- עמודי הקומיקס נשמרים באחסון הפרטי `comic-pages`. שערים ודמויות נשמרים ב-`images`.
- עמודים מעלים רק במסך הניהול, ולא בתיקיית האתר. כל קובץ בתיקיית האתר פתוח לכולם.

## מי קנה מה
ב-SQL Editor:

```sql
-- מי קנה את פרק 2
select email, display_name, amount_ils, paid_at
from private.purchase_report where episode_number = 2 and status = 'paid';

-- אילו פרקים קנה משתמש מסוים
select episode_number, episode_title, amount_ils, paid_at
from private.purchase_report where email = 'reader@example.com' and status = 'paid';
```

## צפיות
- מסך הניהול מציג לכל פרק כמה צפיות היו לו. רק אדמין יכול לראות את המספרים.
- פתיחה של פרק נספרת פעם אחת ביום לכל דפדפן. כניסות של אדמין לא נספרות.
- נשמר רק מספר לכל פרק ויום, בטבלה `private.episode_views`, בלי לשמור מי קרא.

## מצבי רכישה
- `pending`: התשלום התחיל ועוד לא אושר. הפרק סגור.
- `paid`: שולם. הפרק פתוח לקונה.
- `refunded`: הכסף הוחזר. הפרק נסגר, ואפשר לקנות אותו שוב.
