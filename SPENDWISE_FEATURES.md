# SpendWise — Features, Explained

A plain-English reference for every feature in the app, with one worked example per feature. Open this when you're unsure what something does or how the maths works.

---

## The core idea, in one sentence

Most expense trackers **record what you spent.** SpendWise **rewards what you didn't spend** — by turning avoided habits into saved money that moves automatically to goals you care about.

---

## The one mechanic to understand first: a "clean day"

A **clean day** = a day you didn't do a habit you're trying to cut.

**On your screen:** you have a habit card (say, *Smoking*). The card has one button: **Mark clean day.**

1. You tap it → the button becomes a filled checkmark.
2. Your streak counter goes up by 1.
3. Money (auto-calculated from the habit's weekly cost) moves to a named goal.

**The money math:**

```
per clean day = weekly cost ÷ 7
```

**Example — smoking habit:**
- Weekly smoking cost: **₹1,400**
- One clean day = 1,400 ÷ 7 = **₹200** moved to your "New Phone" goal
- 30 clean days in a month = **₹6,000 saved** toward the phone, plus a **30-day streak**

That's the whole product in one interaction. Every other feature either supports this loop or helps you understand how it's going.

---

## The 5 tabs, feature by feature

### 1 · Dashboard — "Am I okay this week?"

The home screen. Answers *"am I okay this week?"* in under a second and puts the next action one tap away.

| Feature | What it does | Example |
|---|---|---|
| **Weekly budget ring** | A circle showing how much of your weekly budget is spent, with a % badge. Turns green / amber / red as you use more of it. | Budget ₹5,000. Spent ₹3,200. Ring is **64% filled, amber.** |
| **Remaining + daily allowance** | Shows how much is left AND breaks it down into "spend ₹X today." | Remaining ₹1,800 · 3 days left in the week → **"You can spend ₹600 today."** |
| **Period toggle** (Week / Month / Custom) | Recalculates total, transaction count and daily average for the chosen range. The ring itself always tracks the current week. | Tap **"This Month"**: shows **₹18,400 across 43 transactions · avg ₹425/day.** |
| **Insight banner** | The single most important thing to know today, tinted by urgency. | *"You've used 75% of this week's budget by Tuesday — ease off food delivery."* |
| **Today's expenses** | A quick peek at what you spent today. | *"Coffee ₹120 · Auto ₹85 · Groceries ₹540"* |
| **Last-week summary shortcut** | Appears on the first day of the week to encourage a weekly review. | Monday morning card: *"Last week: ₹4,200 of ₹5,000 → ₹800 saved."* |
| **Expandable + button** | One + button that expands to three options: Add Expense, New Habit, New Goal. Stays disabled until you set a budget. | New user sees *"Set your first budget"*; + is greyed out until a budget exists. |

**Why it works:** One glance at the ring colour tells you where you stand. The daily allowance turns a vague "₹1,800 remaining" into an actionable "you can spend ₹600 today."

---

### 2 · History — "Where did my money go?"

The full record. Kept separate from the Dashboard so each screen does one job.

| Feature | What it does | Example |
|---|---|---|
| **Grouped by time** | Expenses bucketed into Today / Yesterday / This Week / Older, each with its own subtotal. | *"Today ₹620 · Yesterday ₹980 · This Week ₹4,100 · Older ₹12,400"* |
| **Summary strip** | Top of the list: count, total and top category for the current view. | *"43 transactions · ₹18,400 · top category Food (32%)"* |
| **Search** | A single field across notes, categories and amounts. | Type *"zomato"* → lists every Zomato order you logged. |
| **Category filter chips** | Horizontal strip to narrow the list. | Tap *"Food"* → list filters to just food expenses. |
| **Readable times** | Timestamps in human form, never raw dates. | *"Today 4:30 PM"* · *"Yesterday 9:15 AM"* · *"Monday"* · *"15 Oct"* |
| **Edit and delete** | Tap any row to edit. Swipe left to delete, or long-press for a context menu with confirmation. | Swipe left on a ₹240 coffee entry → **Delete** appears. |
| **Two empty states** | A welcome message on first use; *"No matches · Clear filters"* when a filter hides everything. | Filter by *Travel* in a month with zero travel spend → **"No matches · Clear filters"** button appears. |

**Why it works:** Grouping matches how people actually think about recent spending ("yesterday", "this week") rather than raw dates. Search + filters mean nothing ever feels lost.

---

### 3 · Avoid & Save — "Change my habits"

Two parts in one tab, switched via a segmented control: **Habits** and **Goals.** The + button changes meaning based on which part is open.

#### Habits sub-tab

| Feature | What it does | Example |
|---|---|---|
| **Habits headline** | Your total yearly savings potential across all habits, shown large. | *"You could save ₹72,000/year"* |
| **Quit or Reduce** | Each habit has a target — either Quit (target = ₹0) or Reduce (target < current). | Smoking: **Quit** (target ₹0/week, current ₹1,400/week). Coffee: **Reduce** (target ₹200, current ₹700). |
| **Habit card** | Name, current streak, weekly savings, and the one-tap **"Mark clean day"** button. | *"Smoking · 🔥 12-day streak · ₹1,400/wk · [ Mark clean day ]"* |
| **Habit detail screen** | Current streak, longest streak, total saved, milestone ring (7 / 14 / 30 / 60 / 100 days), days to next milestone. | *"Longest 23 days · Saved so far ₹2,400 · Next milestone 30 (18 days to go)"* |
| **Presets** | Common habits are one tap to add — no typing. | New Habit → **Smoking · Alcohol · Food Delivery · Coffee · Soft Drinks · +Custom** |

**The habit maths:**

```
weekly savings  = current spend − target spend
monthly savings = weekly × 4.33
yearly savings  = weekly × 52
per clean day   = weekly ÷ 7
```

**Example — coffee habit (reduce, not quit):**
- Current ₹700/week, Target ₹200/week (keep Monday treat, drop the rest)
- Weekly savings = 700 − 200 = **₹500**
- Monthly = 500 × 4.33 = **₹2,165**
- Yearly = 500 × 52 = **₹26,000**
- Per clean day = 500 ÷ 7 ≈ **₹71** added to your goal

#### Goals sub-tab

| Feature | What it does | Example |
|---|---|---|
| **Goals headline** | Total saved across all goals + overall progress bar. | *"₹18,400 saved across 3 goals · 42% overall"* |
| **Goal card** | Icon, estimated completion date, % progress, current vs target amount. | *"📱 New Phone · ₹8,200 of ₹20,000 · 41% · ETA 12 Mar"* |
| **Goal detail** | Contribution history (streak-fed and manual), plus an **Add contribution** button. | *"₹200 — Habit · 14 Dec · Smoking clean day"* + a **+ Add contribution** CTA |
| **Presets** | Common goals ready to tap. | New Goal → **New Phone · Laptop · Vacation · Emergency Fund · +Custom** |

**Why the whole tab works:** The first thing you see is what you **gain** (₹72,000/year), not what you **lose** (no smoking). One tap moves both your streak and your goal.

---

### 4 · Insights — "What should I do differently?"

Data turned into advice. A range picker at the top (This Week / 30 Days / All Time) recalculates everything on screen.

| Feature | What it does | Example |
|---|---|---|
| **Summary card** | Total spend for the range + top category with its share. | *"This Week: ₹4,300 · Food is 38%"* |
| **Insight cards** | Written as sentences, ordered by urgency (warnings first). | *"You spent 75% of your budget by Tuesday — try to stay under ₹400 for the rest of the week."* |
| **Category breakdown** | Spend per category, sorted, each with its share. | *"Food 38% · Travel 22% · Shopping 14% · Groceries 12% · …"* |
| **14-day trend chart** | Day-by-day line/bar of spending — spot spikes and patterns. | See the spike on Friday the 15th (ordered food delivery twice). |
| **This week vs. last week** | Totals and per-category change. | *"This week ₹4,300 (↑ 18%) · Food ↑ 42% · Travel ↓ 12%"* |
| **Spent vs. saved** | Side-by-side: money spent, potential savings, actual savings. | *"Spent ₹18,400 · Potential ₹6,000 · Actual ₹4,200"* |
| **Weekly / monthly summaries** | Budget, spent, remaining, highest single expense, savings, goal progress — with previous-month navigation. | *"Nov 2026: Budget ₹20,000 · Spent ₹17,800 · Highest ₹2,400 Zomato order · Saved ₹3,800."* |

**Insight triggers** — the conditions that make the app surface a card:

| Colour | Type | Condition |
|---|---|---|
| 🔴 | **Warning** | Burn rate: 75% of the weekly budget used in the first 1–3 days |
| 🟡 | **Info** | One category is over 40% of the week, or up 25% on last week |
| 🔵 | **Info** | A habit could save ₹2,000 or more a month |
| 🟢 | **Positive** | Goal ETA shifted earlier, or a streak milestone reached |

**Example — a warning fires:**
It's Tuesday. Weekly budget ₹5,000. You've spent ₹3,900 (78%). The app shows:
*🔴 "You've burned through 78% of this week's budget by Tuesday — aim to stay under ₹220/day for the rest of the week."*

---

### 5 · Settings — "Make it yours, keep control"

| Feature | What it does | Example |
|---|---|---|
| **Start of week** | Sunday / **Monday (default)** / Saturday. Changes every weekly calculation in the app. | Switch Monday → Sunday → the ring resets on Sunday mornings instead of Monday. |
| **Currency** | INR / USD / EUR / GBP / JPY / SGD / AED. Symbols and number formats adapt. | Switch to USD: ₹ becomes $, formatting changes from ₹1,400 to $1,400.00. |
| **Manage categories** | 8 defaults you can rename or adjust. | Rename *Food* → *Food & Dining*; add *Subscriptions* if you need it. |
| **Export and import** | CSV or JSON export, JSON import. | Export everything to a CSV for your CA at year-end; import back after a phone change. |

---

## All the formulas, in one place

```
per clean day        = weekly savings ÷ 7
weekly savings       = current spend − target spend
monthly savings      = weekly × 4.33
yearly savings       = weekly × 52
daily allowance      = remaining budget ÷ days left in the week
budget-used %        = spent ÷ budget × 100
```

### A full worked example — smoking + coffee + a goal

**Setup:**
- Smoking: current ₹1,400/wk, target ₹0 (**Quit**)
- Coffee: current ₹700/wk, target ₹200/wk (**Reduce**)
- Goal: **New Phone (₹20,000)**

**Per-day potential:**
- Smoking clean day = ₹1,400 ÷ 7 = **₹200**
- Coffee clean day = ₹500 ÷ 7 ≈ **₹71**
- Both clean on the same day = ₹200 + ₹71 = **₹271** → to New Phone

**Over 30 days (assuming both habits clean every day):**
- Smoking contribution: ₹200 × 30 = **₹6,000**
- Coffee contribution: ₹71 × 30 = **₹2,130**
- **Total this month: ₹8,130** toward the New Phone
- ETA at this pace (₹20,000 ÷ ₹271/day) ≈ **74 days to full phone**

**What the app surfaces on the Dashboard in this scenario:**
- 🟢 Insight banner: *"You're saving ~₹8,000/month at this pace — New Phone in about 74 days."*
- Streak milestone card at 7 / 14 / 30 days on either habit.
- Monday morning: *"Last week — ₹1,400 toward goals · 7-day Smoking streak kept."*

---

## Glossary — common terms in this app

| Term | What it means |
|---|---|
| **Clean day** | A day you didn't do a habit you're trying to cut. One tap marks it. |
| **Habit** | Something you spend on regularly that you're trying to Quit or Reduce. |
| **Goal** | A named savings target (e.g. *New Phone*, *Trip to Goa*). |
| **Streak** | Number of consecutive clean days on a specific habit. |
| **Milestone** | A streak threshold (7 / 14 / 30 / 60 / 100 days) that unlocks a visible reward. |
| **Burn rate** | How fast you're spending through this week's budget. |
| **Weekly budget** | The amount you set as your spending cap for a week. The Dashboard ring tracks this. |
| **Daily allowance** | Remaining budget ÷ days left in the week — the number you can safely spend today. |
| **Potential savings** | What you'd save if every day was clean on every habit. |
| **Actual savings** | What you've actually saved, based on the clean days you marked. |
| **ETA** | Estimated date you'll hit a goal, based on your current contribution rate. |

---

## Design decisions worth knowing (for anyone asking "why?")

- **The + button is disabled until you set a budget.** Intentional. The first thing a new user needs to do is set a budget; nothing else is useful before that. The disabled button is a tutorial without a tutorial.
- **Dashboard and History are separate tabs.** Dashboard answers *"am I okay this week?"* (one number); History answers *"where did my money go?"* (a list). Mixing them clutters both screens.
- **"What you gain" is the Habits headline, not "what you cut."** The tab opens with your yearly savings potential, not with a list of things you can't do. Loss aversion, flipped into gain framing.
- **Smoking, alcohol, delivery, coffee, soft drinks are the presets.** All five cost health as well as money, so each clean day counts twice — you save ₹ AND your body thanks you.
- **One tap = two wins.** Marking a clean day grows your streak AND funds your goal in the same gesture. One tap, two reinforcements.
- **The ring stays weekly, even when the Dashboard view switches to Month / Custom.** The ring is the "how am I doing right now?" signal; monthly data is for reflection, not action. A caption explains this so the user doesn't think the ring is wrong.

---

That's the whole app, in the order a user meets it. If any specific feature still feels opaque, point at it and I'll go deeper on just that one.
