# MY Tracker v5.2.1

A private, offline-first personal finance tracker for life between **Singapore 🇸🇬 and Malaysia 🇲🇾**. It's one HTML file that installs on iPhone, iPad and Android like a native app. All your data stays on your device.

## What's inside

| Area | What it does |
|---|---|
| **Dual currency** | Record in SGD, MYR or 14 other currencies. Flip the header between **S$ SGD** and **RM MYR** to see everything in one currency. You can set a manual rate, or override the rate on a single entry (e.g. a money-changer rate). |
| **Always-current rate** | The app re-checks the live rate automatically: when it opens, every 15 minutes while open, when you switch back to it, when your phone comes back online, and every time you tap **+**. The Add screen shows a green **● live · time** tag. If you're offline, it shows a warning instead. Rates come from Coinbase, with ExchangeRate-API and Frankfurter/ECB as backups. Obviously wrong data is rejected. |
| **🔒 Locked rates** | Every entry **saves the exact rate and time it was recorded with**. Later rate changes never touch past entries, totals, charts or exports. Back-dated entries use the official rate for that date. Editing an entry keeps its locked rate unless you change it yourself. |
| **Quick add** | Built-in calculator keys (`12.50+8`), Today/Yesterday chips, and a frequent-categories row. Typing a past description (e.g. "Tesco") fills in its category, payment method and currency for you. The country is set automatically from the currency. |
| **🇸🇬🇲🇾 Smart categories** | New descriptions are categorised from Singapore and Malaysia shop names and words: NTUC, Sheng Siong, Lotus's, 99 Speedmart, Grab, GrabFood, MRT, Petronas, Causeway/VEP, JomParking, TNB, SP Group, Unifi, Singtel, Watsons, Tealive, Kumon, *tadika*, *yuran*, *cukai pintu*, *duit raya*, *zakat*, IRAS/LHDN and many more. Meals become breakfast, lunch or dinner by the time of day. Your own history always wins, and a category you pick yourself is never changed. |
| **⇄ Transfers & refunds** | Money you move — Savings Transfer, Investment or a **⇄ Transfer** between your own accounts (e.g. S$1,000 out of DBS, RM3,150 into Maybank, with the rate you got vs the market) — is shown as *moved*, never as spending, and keeps both bank balances right. A **refund** lowers spending in the category it came from. *Saved* = income − spending on every screen. |
| **💳 Credit cards** | Add a card once — name, colour, the **statement day** (e.g. the 20th) and the days you get to pay (Singapore banks usually give 25, Malaysian banks about 20; both adjustable). When you pay **by card**, pick the card in Add: what you owe goes up and your bank balance doesn't move yet. Each card shows what you owe, the last statement and what's **left to pay**, the **due date** (with a reminder on Home when it's close), how much of your limit you're using, this cycle's spending by category and the last 6 statements. **Pay** fills in a transfer from your bank; when the statement is paid you get a tick. Purchases count as spending on the day you buy; paying the bill only settles them (it isn't spending again, or *moved*), so nothing is counted twice. Net worth counts what you owe as a debt. No card numbers are needed. |
| **🧾 Claims (money you'll get back)** | Paid for a work trip, a client lunch or a clinic visit you'll claim from insurance? Turn on **🧾 I'll claim this back** when you add it and say who pays you back (Work, Client, Insurance…). While you wait it is **not your spending** (budgets and insights leave it out), your bank or card balance still shows the money went out, and Net worth shows it as **To claim back** — money owed to you. When the money comes back, open **Plan → Claims**, tick what was paid (one payout can cover several claims), enter the amount, date and account. Got back less? Only the difference counts as your spending. |
| **📅 Upcoming entries** | Add a bill or plan ahead with a future date: it's listed as **Upcoming** and counted (spending, budget, balances) only from that day. The month-end forecast already includes it. |
| **👁 Hide amounts** | One tap at the top blurs every amount — handy in public. |
| **Payment methods** | Card, Cash, eWallet (GrabPay, Touch 'n Go, ShopeePay…), Bank and **QR Pay** (PayNow, DuitNow, SGQR). Imports recognise these names too. |
| **Home** | A greeting for the time of day, spent this month, savings ring, budget bar with a "where you should be today" marker, safe-to-spend per day, month-end forecast, smart insight pills, Singapore vs Malaysia split, top categories, upcoming bills, your credit cards (what you owe and the next bill) and recent entries. |
| **History** | Searches all years at once (name, note, category or amount). Filter by type, country or category, or switch between the current month and all time. Tap an entry to edit, duplicate or delete it (with Undo). |
| **Insights** | Month / 3M / 6M / 12M / Year / All time. KPIs compared like-for-like with the previous period, income vs spending chart, category breakdown with change indicators, Singapore vs Malaysia and paid-in currency, daily spending calendar, weekday pattern, top places, largest expenses, payment methods, year-on-year line and a 5-year table. |
| **Plan** | Monthly budget and category budgets with pace tracking and optional **roll-over** (what you don't spend is added to next month; overspending is taken off), 50·30·20 check (Needs / Wants / Save), monthly savings target, savings goals with dates, recurring bills and income that **post themselves automatically** (weekly, every 2 weeks, monthly, every 3 months, every 6 months or yearly) with subscription totals and **price-rise alerts** (e.g. "Netflix went up 21%"), claims you're waiting for, a 12-month savings forecast, and a "what if I cut wants by X%" slider. Before your pay arrives, percentages use your usual pay instead of showing alarming numbers. |
| **Excel = full backup** | The **.xlsx export is a complete, restorable backup** with 18 sheets: Summary, Transactions (every field, including each entry's locked rate and its time), Monthly, By category × month, Category × year, Yearly, Budgets, Goals, Recurring, Loans, Loan events, Profile & tax, Tax payments, Accounts, Net worth, Categories, Settings and Rates. **Restore from Excel** rebuilds everything: transactions, budgets, goals, recurring items, loans, accounts and net-worth history, your profile and tax set-aside, custom categories and settings. You can edit or add rows in Excel before restoring. JSON and CSV backups also work. |
| **Forecast** | Recurring bills and income follow their own schedule. Everyday spending is based on your typical month, with one-off spikes capped, and seasonal patterns are only used when they repeat across two years. A December bonus seen last year is included, labelled. You get a likely (~80%) range band, a month-by-month table and goal dates. Back-tested on 5 years of data: 6-month savings forecast within 0.1–7% of actual. |
| **Insights** | Spending-pace chart vs last month and budget, 3-month moving average, savings-rate trend, category sparklines (compared like-for-like on day of month), unusual purchases, exchange-rate effect on your MYR/SGD spending, and bill detection ("Looks like a regular bill — Track"). |
| **Your profile** | Salary before tax, pay day, bonus, work pass or CPF, and children. Your salary is added automatically on pay day. Everything can be changed in **Settings → Your profile**. |
| **🧾 Income tax set-aside** | Singapore tax is paid once a year, so the app estimates your bill using IRAS resident rates and your reliefs (earned income, children at S$4,000 each, spouse, life insurance, SRS). It puts the right amount aside every pay day, so your savings figures are after tax. It uses the salary you actually recorded, shows a full breakdown, and has **Mark bill as paid** for when your Notice of Assessment arrives. |
| **🏦 Loans & debts** | House, renovation, car, personal and study loans, in MYR or SGD, from a bank or from family. Rates can be **fixed**, **floating** (base rate such as Maybank's SBR + your agreed spread), or **fixed first, then floating**. Record each rate change on its effective date, and the app re-sizes the instalment (or the tenure) the way your bank does; **If SBR changes** shows what ±0.25–1% would do. Supports reducing-balance loans (daily or monthly rest; basic term, semi-flexi or full flexi) and flat-rate loans (Rule of 78, reducing-balance or no early-settlement rebate). The balance goes down with each instalment, and instalments can post to spending automatically until the loan ends. You get the debt-free date, interest still to pay, the effective rate of a flat-rate loan, lock-in penalties and a settle-early quote. |
| **💰 Net worth & plan** | **Insights → Net worth & plan.** Add your bank accounts (SGD and MYR), investments and EPF once. Accounts marked *follows my spending* then move by themselves with the income and spending you record in their currency; money recorded as *Investment* moves into your investments, and *Savings Transfer* stays yours. Correct any balance from your bank app whenever you like. You see net worth (minus your loans), savings you can use, how much you've saved since you started, a 5/10/20-year forecast with a likely range and milestone dates, a goal by a date (with the monthly amount needed), an emergency-fund check, **extra money: loan or invest?** (what S$500 a month does in each after 10 years), and a **pay-day plan** that splits a usual month into tax, loans, bills, needs, wants and savings — and can set your budgets in one tap. Month-end snapshots build a real history. |
| **What if I pay more?** | A slider for extra monthly payments and a box for a one-off lump sum show how much sooner you'd be debt-free and how much interest you'd save. **Park / withdraw** handles money in flexi loans. **Got extra cash?** ranks your loans by what each 1,000 saves you a year. |
| **Kids & family** | Monthly cost per child (also in RM), with School, Tuition, Childcare and other categories. |
| **Security** | Strict Content-Security-Policy: only the app's own code can run, and network access is limited to the three rate services. Everything read from backup files is cleaned and validated. Tested against a deliberately malicious backup file. |
| **Capacity** | Uses IndexedDB. Tested with up to 200,000 transactions (about 20 years of heavy use). See the table below. |

## Files

| File | Needed? | Purpose |
|---|---|---|
| `index.html` | **Yes** | The whole app |
| `sw.js` | Recommended | Lets the app open offline |
| `manifest.webmanifest`, `icon-192.png`, `icon-512.png` | Recommended | Install icon for Android, iPhone and desktop |
| `README.md` | Optional | This page |

## Updating your GitHub Pages site

1. **Before updating, open your current app → Settings → Back up (full)** (called *Export JSON* in the very first version). This keeps a safety copy of your data.
2. In your repository, choose **Add file → Upload files**. Upload the 6 app files (`index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `README.md`). Then click **Commit changes**. Never upload a setup file or a backup.
3. Wait 1–3 minutes, then open the app **from the same Home Screen icon as before**. You'll see *Updated to v5.2.1 ✓* and **Settings** shows the new version at the bottom (e.g. *MY Tracker v5.2.1*); if it still shows the old one, close the app fully and open it again. Your old records, budgets, name and savings goal **move across automatically**. You'll see a "Moved N transactions…" message.
   - Old entries marked 🔁 "recurring" become *paused* recurring items under **Plan → Recurring**. Switch on the ones you want, and they'll post automatically from then on.
4. Optional: go to **Settings → Back up (full)** and save the new-format backup to iCloud Drive.

> **New Home Screen icon (v5.1):** iPhone keeps the old icon of an app you already added — the app itself updates, the picture doesn't. To get the happy mandarin: **back up first** (Settings → Back up (full) → save to iCloud Drive), then press and hold the old icon → **Remove App** → **Delete from Home Screen** (this also removes the copy of your data inside it), open your app address in Safari → **Share** → **Add to Home Screen**, open it and **Restore / import → Replace all** with the backup. Prefer not to? Keep the old icon; everything else still updates.

> Moving to a **new repository or address** opens an empty app there. Back up first, then restore the backup in the new app.

> On iPhone, the Home Screen app and Safari have **separate storage**. Always use the same one. To move data between them, back up in one and restore in the other.

## Your personal setup file (keep it private)

The personal setup file (`MY-Tracker-setup-….json`) is sent separately. It pre-fills your profile, the monthly tax set-aside, and empty entries for your loans. It is **not** part of the app. Don't upload it to GitHub, because your GitHub Pages repo is public. This is also why your personal figures aren't built into the app's code.

To use it, save it to iCloud Drive. Then open the app and go to **Settings → Restore / import**, pick the file and tap **Apply**. Finish the two loans on **Plan → Loans & debts** by adding the details from your latest statements.

## Your data — where it lives

- **On your device only.** Records are saved in the app's own on-device database (IndexedDB). Nothing is uploaded, and there is no account or server. The only internet traffic is fetching public exchange rates.
- **Each device and browser keeps its own copy.** Your iPhone, your iPad, Safari and Chrome each hold separate data, and there is no sync between them. Use one main device. To move data, use **Back up → Restore**.
- **Your data is lost if** you delete the Home Screen app, clear the browser's website data, or lose the device without a backup. Back up monthly (Excel or JSON) to iCloud Drive. The app reminds you after 30 days.
- **Capacity** (tested): about 30 MB for 100,000 records. Browsers allow several GB, so storage space isn't a concern for decades of use.

| Records | Real-life equivalent | Open app | Slowest page | Excel backup / restore |
|---|---|---|---|---|
| 22,000 | 5 yrs × 12/day | 0.3–0.7 s | 0.1 s | 0.6 s / 0.9 s |
| 103,000 | 10 yrs × 28/day | 1.3 s | 0.25 s | 9 MB file · 4 s / 3 s |
| 200,000 | 20 yrs × 27/day | 2.4 s | 0.5 s | 17 MB file · 8 s / 9 s |

- **Self-test:** go to **Settings → Run self-test** on any device to check storage, saving, Excel and JSON restore, rates, offline mode and speed right there. Tap **Copy report** to share the results.
- The old Notion sync was removed because it sent your secret Notion token through a public third-party proxy (corsproxy.io). Use the Excel/CSV export instead.

## Requirements

- **iPhone / iPad:** iOS / iPadOS **16.4 or newer** is recommended (needed to *restore* from Excel; JSON/CSV restore works on older versions). Best used from the Home Screen.
- **Android (e.g. Samsung):** Chrome or Samsung Internet from 2023 onwards. Install with ⋮ → **Add to Home screen → Install** (steps in **Settings → Install as an app**).
- **Chrome / Edge / Safari on a computer:** any version from 2023 onwards.

## Changelog

**v5.2.1** (iPhone fix)
- **Date fields fit on iPhone:** in the loan form, *As at*, *Loan ends* and *Lock-in until* spilled over the next field or past the screen edge on iPhone. They now stay in their boxes (same fix for every date field); "Original amount" is now labelled *Borrowed* so the two fields line up.
- **Islamic home financing tip:** enter the **effective profit rate** (e.g. SBR + 0.85%), not the ceiling profit rate — the ceiling rate and the bank's "sale price" are only the contract's maximum.

**v5.2.0** (full check-up · claims · budget roll-over · more repeats)
- **Every number checked, every feature linked (自洽):** a separate calculator now re-works every total from your entries and compares it with each screen — Home, History (every day), Insights (every category and calendar day), budgets, both credit cards (every statement), every account, net worth, the emergency fund and the Excel sheets. Adding, editing and deleting an entry moves every screen by exactly that amount. Tested with 20 years of data (33,000 entries: opens in about half a second) and with dates up to 2040, including leap days.
- **Claims:** mark expenses you'll get back (work, client, insurance). Not your spending while you wait; shown as *To claim back* in Net worth; mark them paid back in **Plan → Claims** — only a difference counts.
- **Budget roll-over:** switch it on per budget; unspent money carries into next month, overspending is taken off.
- **More repeats:** every 2 weeks, every 3 months, every 6 months (plus weekly, monthly, yearly). The app also spots these in your history, shows what your subscriptions cost a month and a year, and warns when a price goes up.
- **Upcoming entries** (dated after today) now count from their date, so Home, History and Net worth always agree.
- **Before pay day** the savings ring and the 50·30·20 check use your usual pay (no more "−1431% saved").
- **One "usual month"**: the Pay-day plan, the 12-month forecast and the net-worth forecast now use the same income and spending.
- **Fixed:** tapping Save quickly two or three times could save the same entry (or account) twice; the Excel export counted credit-card bill payments as "moved"; the Excel net-worth column now says *Loans & card bills*; text with old dates (tax year, bank base rate, CPF ceiling) updated.
- **Built to last:** your data now carries a format number so future updates convert it safely; a newer version's data is never overwritten by an older copy of the app; a daily safety copy of your settings; after each update you'll see "Updated to v5.2.0 ✓". The in-app check (*Settings → Check the app*) adds a claims step and shows recent errors if anything ever goes wrong.

**v5.1.0** (warm apricot look · happy mandarin icon)
- **A warmer, happier look, all in one tone:** soft apricot buttons, **+** and **Save** (with dark-brown text so they stay easy to read), apricot highlights for what you've selected, warm links, an apricot ring and bar on Home, charts and the daily-spending calendar in matching oranges, a warm off-white background in light mode and a warm-dark card on Home.
- **New Home Screen icon:** a smiling mandarin — it also greets you on the welcome card and sits at the bottom of Settings. (iPhone only shows a new icon after you add the app to the Home Screen again — see *Updating your GitHub Pages site*.)
- New cards get an **Apricot** colour (with dark lettering) as the first choice; Settings icons and the welcome list use warmer colours; warnings are now yellow so they never look like buttons.
- Same features, numbers and data as 5.0.0; every screen re-checked for readable contrast in light and dark mode.

**v5.0.0** (credit cards · see-through tab bar · a warmer app)
- **💳 Credit cards.** Add your cards under **Plan → Credit cards** (or straight from Add when you pick *Card*). Pick the card when you pay by card. Each card shows what you owe, the statement amount and what's left to pay, the due date, this cycle's spending by category and the last 6 statements; Home reminds you when a bill is due within a week or late. **Pay** fills in a transfer from your bank, and the statement shows *Paid ✓* once it's covered. The statement day and days to pay are yours to set (the 31st means the last day of shorter months). Card purchases are spending on the day you buy; the bill payment only settles them — not spending again and not *moved* — so nothing is counted twice. Net worth, savings you can use and the emergency fund count what you owe.
- **See-through tab bar**, like iOS 26: your screen shows through the glass. It shrinks to a small pill while you scroll down and comes back when you scroll up or tap it.
- **Warm & calm:** a greeting for the time of day, kind words when you save (with what's left for today if you have a budget), a tick that draws itself, and a small celebration only at real milestones — your first entry, a month under budget, a card statement paid in full, a savings goal reached.
- **Settings** has colourful iPhone-style icons and a *Credit cards* row; the *Install* row says when the app is already installed.
- **Larger iPhone text sizes:** choices wrap onto a second line instead of being cut short (e.g. *Singapore*, *Monthly*), and Home tiles show full amounts.
- **Fixes:** refunding an *Investment* entry now takes the money back out of your investments account; the Net worth figures fit small phones at the largest text size; the *Today* tile lines up with its neighbour; blue text in dark mode is easier to read.
- Your entries and backups are unchanged. Excel, JSON and CSV backups now also keep your cards and which card paid for each purchase.

**v4.9.1** (new icon)
- **New Home Screen icon:** your savings ring with a rising line on Apple indigo — no letters, crisp on light and dark wallpapers. The iPhone now reads it from a real image file, so it always shows up when you add the app to your Home Screen.

**v4.9.0** (iPhone look & feel)
- **Looks and moves like an iPhone app.** Large page titles that tuck into a frosted bar as you scroll; Apple's indigo, greys and grouped backgrounds; hairline dividers; rounded numerals like Wallet and Fitness; a Liquid-Glass tab bar with its own **+** button; switches, segmented controls and alerts in the iOS style; true black in dark mode.
- **Gestures:** swipe an entry left to **Duplicate** or **Delete** (swipe all the way to delete, with Undo); **pull any sheet down** to close it; the page steps back behind sheets like iOS cards; a light haptic tap on save and delete on iPhone.
- **Every sheet has Save at the top right** (above the keyboard), Close at the top left.
- **Home Highlights** replace the scrolling pills: short sentences you can read in full, with a symbol and a chevron when they lead somewhere.
- **Text size follows your iPhone** (Settings → Display & Brightness → Text Size), within limits that keep every screen tidy.
- Calmer screens: no decoration that doesn't carry meaning, fewer emoji in controls, generous spacing, larger tap areas.

**v4.8.0** (fairer totals + transfers)
- **One meaning for every total.** *Spent* is what you used up. Money you **move** — Savings Transfer, Investment and the new transfers — is no longer counted as spending, on every screen, in budgets, the 50·30·20 check, forecasts, Net worth and the Excel export. Home shows it on its own line (*S$X moved, not spent*), Insights has *Moved, not spent*, History has a *⇄ Moved* filter. *Net* is now called *Saved* (income − spending).
- **⇄ Transfer** (new tab in Add): from one account to another. For SGD → MYR type what left and what arrived; the app shows the rate you got against the market rate, and both bank balances stay right (no more fixing Maybank by hand). Optional fee is recorded as spending (*Transfer & FX Fees*). Transfers can repeat monthly.
- **Refunds** (*↩ This is a refund* in Add): money back lowers spending in the category it came from instead of counting as income.
- **Hide amounts** (👁 at the top): blurs every amount on every page — handy on the MRT. Stays on until you tap it again.
- **Planned pay rise** (Settings → Your profile): the new salary and the month it starts. Forecasts and the tax estimate use it from that month, and it becomes your salary automatically then.
- **Goals that follow your bank & cash balances** (e.g. an emergency fund): progress is the same figure as Net worth.
- **Plan quick-jumps**: Budget · Savings · Tax · Loans · Recurring · Forecast.
- Easier-to-read grey text (passes the WCAG AA contrast check in light and dark mode); pinch-to-zoom on every phone; Net worth page about twice as fast on mid-range phones. New self-test check: *Spending vs money moved*.
- Old entries and backups are unchanged and still open; old *Refund / Cashback* income entries stay as income.

**v4.7.1** (pre-launch polish)
- Turning *Follows my spending* on or off (or changing an account's type or currency) now keeps today's balance instead of jumping back to the last figure you typed.
- Net worth updates instantly when the exchange rate changes; snapshots imported from a backup are picked up straight away.
- Faster Net worth & plan screen (about 40 ms with 5 years of records, 130 ms with 20 years).
- Sheet subtitles no longer tuck under the title bar; the forecast legend shows the dashed forecast line; balances show with thousands separators; Loans has its own icon.

**v4.7.0**
- **Net worth & plan** (Insights): accounts for bank & cash, investments, retirement (EPF) and other assets, in SGD, MYR or USD. Balances follow the income and spending you record (per currency) until you correct them; Investment entries move into your investments; Savings Transfers stay yours.
- Net worth, savings you can use, saved since you started (and this year), change since last month-end, and a history of month-end snapshots (earlier months estimated from your records and loan schedules).
- Forecast for 5, 10 or 20 years with a likely range, milestones (turning positive, round numbers, debt-free) and the assumptions shown; loan instalments drop out of the forecast when each loan ends.
- **Your goal**: a target by a date — on track, or the extra you need each month.
- **Emergency fund**: months of essential spending your cash covers (target 3–12 months).
- **Extra money: loan or invest?** — investing vs savings vs paying each loan faster, after 5/10/20 years, with the sure return of each loan and how much sooner you'd be debt-free.
- **Pay-day plan**: tax set-aside, loans, bills, everyday needs, wants and savings (emergency fund → dated goals → invest or extra loan payment), checked against 50·30·20, and **Use as my budgets**.
- Home shows a net-worth tile; Settings has *Savings & net worth*; the setup card includes it. Excel and JSON backups include accounts, goal, assumptions and history. New self-test check: *Net worth maths*.

**v4.6.1** (pre-launch check)
- Final health check: real security policy on iPhone, iPad and Samsung profiles, Singapore/Malaysia time zones, offline start, upgrade from v4.5 with all data kept, calendar edge cases (midnight, pay day 31 in February, leap year, year-end), 200,000-record stress test and Excel files opened in a separate spreadsheet library.
- More keywords: coffee / *teh*, laundry / *dobi*, diesel and EV charging. “Car rental” is no longer filed as Rent.

**v4.6.0**
- **Smart categories for Singapore and Malaysia:** over 500 shop names and local words pick the category for new descriptions (groceries, Grab/taxi, delivery, MRT/bus, petrol, toll/VEP, parking, utilities, telco, kids, *angpao*, *zakat*, tax, insurance and more). Meals are filed as breakfast, lunch or dinner by the time of day.
- **QR Pay** payment method (PayNow / DuitNow / SGQR). Payment options are now compact tiles that fit small phones.
- New categories: **Helper / Cleaning** and **Property Tax & Fees** (*cukai pintu*, quit rent, S&CC, maintenance fee).
- Imports map payment names like PayNow, DuitNow, GrabPay, Touch 'n Go, Visa and GIRO.
- **Install as an app** now has iPhone/iPad and Android/Samsung steps, picks the right one for your device, and offers **Install now** in Chrome when available.
- Checked on 360-pixel-wide phones (every page and sheet), with random-tap stress tests and the full regression suite in Chrome and Safari's engine.

**v4.5.0**
- **Fixed + floating rates:** loans can be fixed, floating (base rate + spread, e.g. Maybank SBR 2.75% + your spread), or fixed for the first years and then floating. The rate and instalment shown are always today's.
- **Rate changed:** record a new SBR (or rate) with its effective date and, if the bank's letter gives one, the new instalment. Otherwise the app re-sizes the instalment so the loan still ends on time, or keeps the instalment and moves the end date — whichever your bank does. Past months keep the old rate. Forecasts use the new instalment from its date.
- **If SBR changes:** −0.25%, +0.25%, +0.5% and +1% buttons show the new instalment (or end date) and the change in total interest.
- **Family loans:** a loan from parents or friends, at a low rate or interest-free, with a fixed monthly repayment that posts to spending.
- **Car loans** default to reducing balance (Malaysia's 2026 hire-purchase rules); flat rate is still available for older agreements.
- Editing a loan now starts from today's balance, rate and instalment, so nothing is double-counted. Updating the balance keeps the latest rate.
- Daily-rest loans: new instalments are sized on the average month (365.25 / 12 days), so they end in the agreed month.
- The app asks search engines not to list it. The Excel backup has new loan columns (rate type, base rate, spread, fixed period, loan end, rate changes) and still restores exactly.
- Re-importing a setup file updates loans you haven't finished yet; finished loans are never overwritten.

**v4.4.0**
- **Profile:** salary before tax, pay day, bonus, work pass or CPF, children. Salary posts automatically on pay day, and older salary entries are linked so forecasts never count them twice.
- **Singapore income-tax set-aside:**
  - Uses the IRAS resident rates from YA2024 onwards, with no rebate for YA2026. Non-residents pay the higher of 15% or resident rates.
  - Covers reliefs, capped at S$80,000: earned income relief, child relief (S$4,000 per child, and the children don't need to be Singapore citizens or live in Singapore), spouse, life insurance and SRS. CPF relief applies to citizens and PRs.
  - Saves monthly toward the next bill's due date, with **Mark as paid** and **Undo**.
  - Warns you if you try to record the tax bill as spending as well.
- **Loans & debts:**
  - Loan types: reducing-balance (daily or monthly rest; term, semi-flexi or full flexi) and flat-rate (Rule of 78, reducing or no rebate). Lock-in penalties and settlement fees are included.
  - Instalments post automatically until the loan ends. The tools for paying more are listed in the feature table above.
  - Balances can be updated from a statement. A rate change carries the balance over exactly.
- **Insights:** a projected debt payoff chart and next-12-months interest vs principal, plus the Kids & family cost per child.
- **Backups:** Excel adds Loans, Loan events, Profile & tax and Tax payments sheets, plus new Recurring columns. JSON keeps everything. All of these round-trip exactly.
- **Checks against known answers:**
  - IRAS tax band totals.
  - A standard 35-year annuity (RM500k at 4% = RM2,214/month).
  - Extra-payment and lump-sum schedules, checked against an independent calculation.
  - The Rule of 78 rebate example.
  - Flat-rate effective rate.
- **Fixes:** very large numbers (over a million) now keep full precision in Excel. A paused or adopted series never back-posts missed months.

**v4.3.0**
- **Safari engine tested:** full run in WebKit (the engine inside Safari): all pages, add/edit/delete/undo, locked live rates, offline warning, Excel and JSON round trip of 22,282 records with 0 differences, data still there after a full app restart, self-test all OK, no console errors.
- **Built for years of data:** Excel export and restore now stream, so even 200,000 records never need a giant block of memory. Repeated text is stored once in memory.
- **iPhone/iPad reliability:** if iOS drops the database connection while the app sleeps, the app reconnects and retries automatically. A slow start never silently switches to a different store (no split data).
- **Two tabs/windows stay in sync:** a change in one shows up in the other automatically.
- **New Settings → Run self-test** with a copyable report.
- **Fixes:** an entry with a hidden category now shows that category when edited. Larger backups are no longer rejected, while damaged or unsafe files still are.

**v4.2.0**
- **Restore from Excel.** The .xlsx export is now a full backup. Tested round trips (Excel, Excel re-saved by another spreadsheet app, JSON, CSV, and "Replace all") on 22,285 records with 0 differences. Edited and added rows import correctly.
- Restoring onto an empty app (e.g. a new phone) brings back every setting exactly.
- **Forecast v2:** fixed bills vs everyday spending, robust baselines, two-year seasonality, likely range band, month table, goal dates. No double-counting of bills already set up as recurring. One-off big purchases are no longer extrapolated into the month-end forecast.
- **New charts:** spending pace, savings-rate trend, moving average, category sparklines, exchange-rate effect, unusual spending, regular-bill suggestions.
- **Security:** hashed Content-Security-Policy, no-referrer, sanitised imports, and cross-checks on rates (a jump over 3% must be confirmed by a second source; each currency is bounds-checked).
- **Performance:** every page draws in about 0.13 s or less with 44,000 records.

**v4.1.0**
- The live rate now refreshes automatically: when the app opens, every 15 minutes while it's open, when you return to it, when you're back online, and each time you tap +. If a new rate arrives while the Add screen is open, it updates on the spot.
- Every entry saves its rate's source and time ("live · 18 Nov 2026, 16:30"). This shows as a 🔒 tag when you edit an entry, and in the new "Rate locked" column in Excel/CSV exports.
- Back-dated entries and catch-up recurring entries use the official rate for their own date (weekends use Friday's rate).
- Entries brought over from the v3 draft had no rate. Each one now gets the official rate for its own date, set once.
- Coinbase is now the primary rate source, with ExchangeRate-API and Frankfurter/ECB as backups. Rates that are clearly wrong are rejected before they can be saved.

**v4.0.0**
- Rebuilt for real dual-currency use: per-entry locked FX rates, SGD/MYR totals across everything, live rates, a manual rate option and per-entry rate overrides.
- Storage moved from localStorage (~5 MB limit) to IndexedDB, with automatic migration of the v3 data.
- Fixed: "today" used UTC, so entries made between 00:00–08:00 SGT were dated the previous day.
- Fixed: SGD and MYR spending were kept in separate silos and never combined.
- Fixed: if the Chart.js CDN failed to load, the whole app broke. Charts are now built in, with no external libraries.
- Fixed: the service worker was registered from a blob URL, which browsers block, so offline mode never worked.
- Fixed: negative daily totals were shown without a minus sign.
- Fixed: the 50/30/20 card only showed targets and never measured your actual spending.
- New: recurring auto-posting, goals, forecasts, the what-if slider, calendar heatmap, year-on-year view, multi-sheet Excel export, CSV import, custom categories, Undo delete, and Auto/Light/Dark theme.
