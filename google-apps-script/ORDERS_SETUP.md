# Order Now — backend setup (Google Apps Script)

The website's "Place order" button sends orders to the same Apps Script that
runs the waitlist. This guide switches it on. About 10 minutes.

> Until this is done, the **live** order form can't work. Staging is safe:
> it never sends anything and shows a fake `GUTE-TEST` order instead.

## 1. Paste the new code
1. Open script.google.com → your existing waitlist project.
2. Select all in `Code.gs`, delete, paste the full `google-apps-script/Code.gs`
   from the repo. Save.

## 2. Check the settings at the top of Code.gs
Edit the block marked **ORDER SETTINGS**:
- `ITEMS` prices, `COUNTIES`, `WEEKLY_CAP` (placeholders right now)
- `VENMO`, `ZELLE`, `NOTIFY_TO` (where "new order" alerts go)

Keep `ITEMS` and `COUNTIES` matching `_data/shop.js` on the website.

## 3. Turn on the automations (once)
1. In the function dropdown pick **installTriggers** → Run.
2. Approve the permission prompts. It needs Sheets + "send email as you".
   This creates:
   - an **Orders** tab in the waitlist spreadsheet (Status dropdown included)
   - an **edit trigger**: set Status to **Paid** → customer gets
     "Payment received, delivery by …"
   - an **hourly trigger**: Unpaid after 48 h → **Released** + email

## 4. Test
1. Pick **testOrder** → Run. Check: a `GUTE-1001` row in Orders, a confirmation
   email in your inbox, and a "New GÜTE order" alert at `NOTIFY_TO`.
2. Change that row's Status to **Paid** → you should get the payment email.
3. Delete the test row. (The next real order will be GUTE-1002. To restart at
   1001: Project Settings → Script Properties → delete `ORDER_SEQ`.)

## 5. Re-deploy (required for the website to use the new code)
Deploy → **Manage deployments** → pencil (edit) → Version: **New version** →
Deploy. Same URL, so nothing changes on the website.

## Day to day
- New order → you get an alert email. The customer has the order number and
  Venmo/Zelle details.
- Money arrives (check the note for the order number) → set Status **Paid**.
- After delivery → set Status **Delivered**.
- Unpaid orders release themselves after 48 h and free up the weekly cap.
- Weekly cap counts Unpaid + Paid + Delivered packs in the current week
  (holiday box = 6 packs).

## Notes
- Emails send from the Google account that owns the script, as "GÜTE", with
  replies going to contact@thegutecompany.com. Limit ≈ 100 emails/day.
- The script re-prices every order itself; the website total is display only.
- The Venmo button links to `venmo.com/gutefoods?txn=pay&amount=…&note=GUTE-####`.
  Test it once on your phone: it should open Venmo with the amount and note filled.
