# Changelog

What changed and why. Newest first. Dates are the day the work landed on `main`.

Rimewall deploys straight from `main` to GitHub Pages — there is no staging
environment, so every entry here was live the moment it was pushed.

---

## 2027-01-02 (later) — Kraken: less lag, and arms that leave the lane

Gene: *"Kraken's super fun but it's so slow on the game makes it laggy any solution? Also hard to see where
to build with the lingering tentacles."* Both in `test/index.html` and `survival.html`.

**Measured first.** The same 156-tower maze with creeps in every lane, built once from Kraken and once from
Ice, in headless Chromium with the CPU slowed 4x. Headless has no GPU, so read the ratios, not the frame
rates.

| | work per frame | frames a second | game speed |
|---|---|---|---|
| Ice maze | 60 to 65 ms | 15 to 17 | 0.97 to 1.00 |
| Kraken maze, before | 124.5 ms | 8.1 | 0.76 |
| Kraken maze, after | 77.3 ms | 12.9 | 0.98 |

At full desktop speed the Kraken maze went from 21.1 ms of work a frame to 12.9 (Ice: 10.9 to 13.3).

- **Nothing freezes or slows the game in a match any more.** The freeze on a big slam, the slow-motion on a
  juggle, the screen shake and the board dimming were made for one arm in a hero shot; in a wall of arms
  they fired constantly. They now need `kraken.cinema = true`, which a recording sets. (Co-op never had the
  freeze or the slow-motion.)
- **A resting arm is one stamped picture, hole included**, like any other tower. The hole was five ellipses
  and a new gradient for every tower on every frame, the largest single cost. An arm leaning toward a
  creep is stamped too unless the board is zoomed in.
- **The drawing stops asking for fresh numbers.** `towerLiveStats` builds a new object on each call and the
  arms asked twice a frame each; they keep what their last step left them. The list of arms is rebuilt
  only when the board changes, and a resting arm looks at its lanes on every other step.
- **Less spray when it cannot be seen.** Zoomed out, a slam throws 40% of the droplets; the cap is 300, was
  520.
- **A phone that is falling behind gets less to draw.** Past a 30 ms average between frames the arms go
  "lite" (a fifth of the spray, no trailing copies, no shadows, simple bodies, plain pools) and come back
  under 21 ms. The fight itself is untouched.

**Seeing where to build.**

- **The arm goes back under.** A big arm lay across its lane for its whole rest, two seconds and more for
  The Kraken. It now lies there for 0.3s after the hit, sinks, and is back at its hole for the second half
  of its rise. The rest itself, and what The Kraken's call does to it, is unchanged.
- **The wet mark lasts 1 to 1.7s**, was 2.2 to 3.6. "JUGGLE" is written for chains of two and up; a single
  hit in the air was every other slam. One board flash for a volley, not one for each big arm in it.
- **Arms near a tile you have staged step back** to a quarter strength (confirm-to-build mode).

Not measured: a real phone. The numbers are from a sandbox without a GPU.

---

## 2027-01-02 — Kraken joins the combo system (test build)

Gene: *"are there unique synergies in place for kraken"*, and to building the full set: *"yes please"*.
Until now Kraken sat outside the combo system (`noCombos`). In `test/index.html` it is a full member:
**760 combo towers, 190 reactions, 346 pair signatures** (were 684, 171, 308). No existing combo tower,
reaction or signature changed.

- **Kraken-led combos are arms.** The kit has a new shape, `lane`: the tower is a `krakenslap` that the
  kraken module drives, in its partner's colour. A slam is one combo strike (`synergyStrike`) on everything
  under the arm, and the creep under the tip is its mark, so SETUP, FOLLOW-THROUGH, RALLY, the partner's
  touch and the pair signature all apply. 300g control arm, 340g damage arm, 4 cells (more with a partner
  whose touch is range).
- **Kraken's touch on a partner's tower is a toss.** Every 5th hit flicks the mark into the air for 0.5s
  (a hold like any other: bosses and hold-immune creeps stay down), where every arm hits it 35% harder.
- **19 reactions**, one per pairing, all from the shared parts: Pack Ice, Boiling Sea, Sinkhole, Depth
  Charge, Coral Bloom, Ink Cloud, Reef, Live Current, Crushing Depth, Lighthouse, Harpoon, Waterspout,
  Undertow, The Deep, Black Pearl, Bioluminescence, Cannonball, Anchor, Kelp Forest.
- **"Soaked" is retired.** An arm used to leave Water's mark as a stand-in for reactions of its own. It
  now marks as Kraken through `elementHit`, like every other tower.
- **38 pair signatures**, one on each side's primary tower of every pairing.
- A bug the first screenshot caught: the board's arm list skipped tier 100 and up, so combo arms fought
  without being drawn.

Measured with `tools/harness/ceiling.js` (a whole Survival maze of one tower, first wave that leaks) and
a copy of it that takes a combo tier. The Kraken's own top tower sits between Fire's and Ice's (leaks the
wave-50 boss, 0.4 of wave 60; Fire 0.7, Ice 0.4). The Kraken-led control arm matches Magma Bog (holds 60,
leaks 70). Ice-led with Kraken matches Steam Vent after the toss was cut from every 4th hit and 0.6s.
**The Kraken-led damage arms are the weak ones in a wall of only themselves** (Scald Lash leaks all of
wave 60, Rime Tentacle 0.6, against Frostfire Brazier's 0.3): they hit slowly and rely on other towers'
control. Raising arm damage 13% (which stays) did not change that.

Checked in desktop Chromium at phone size: all 76 towers build and fight, every pairing's reaction fires,
no page errors; the guide and Learn list them. Not checked: a real phone, two-phone co-op, a rival that
holds Kraken as one of two elements, and how any of it sounds. `survival.html` is unchanged: its Kraken
still has no combos. The Unity data is re-exported (`unity/spec`), with the task list and notes updated.

---

## 2027-01-01 (evening) — one press ranks a selection to 3

Gene: *"one press to gold cap"*. Ranks 1 to 3 cost gold; every rank after them costs lumber. The rank
button bought one rank per press, so a fresh kind took five taps to reach rank 3. In `test/index.html` and
`survival.html`:

- **One press buys every gold rank the selection has left.** Tap a tower, Select all, press: 3 taps, was 5.
  The button reads "To rank 3" (or "All to rank 3") with the whole price.
- **A short purse spreads evenly**: one rank a tower a pass, cheapest first, and a toast says what the
  rest costs.
- **That press never spends lumber.** Once every selected tower is at rank 3 the button is one lumber rank
  per press, as before. A mixed selection that cannot afford a single gold rank keeps the old press, so
  the button is not a dead end while lumber ranks are there to buy.

Measured at 390x844 on both pages: six fresh towers 000000 to 333333 for 150g with lumber untouched; 20g
across three towers gives 111 with 5g left; the ring, the tray and the command sheet carry the same label.

---

## 2027-01-01 (evening) — Kraken on the Survival co-op page

Gene: *"yes add kraken to survival"*. `survival.html` now carries the Kraken element as the test build has
it: the same six towers, numbers and module. Two places differ because that page differs.

- **The map press.** That page has no line-build and no early mouse-button return, so the aiming dial is
  asked first, for a primary press only. It also gained `cancelMapGesture()`, which the dial calls to drop
  the pan, hold or box in progress.
- **The tower row sent to a teammate.** A hand-locked aim travels at index 24, as on the test build. Index
  23 is the test build's training tick; this page sends it empty so the two pages agree on the row.

Checked in desktop Chromium at phone size: 150 s of solo Survival with one of each tower beside the lane
(arms slam, ink lands, kills, no page errors); my rows sent out and read back in as a teammate's (aim
arrives, their arms kill); the 156-arm maze; hold and drag on the dial. **Not checked: two real phones.**
A phone still on the old page draws a teammate's Kraken as an Ice tower (the existing unknown-element
fallback), so both players should reload.

---

## 2027-01-01 (later) — fewer taps on a phone, and a way out of the Shrine sheet

Gene: *"please audit the amt of clicks... selling towers, selecting all and selling or upgrading. Even exiting
the shrine is impossible if you read more details on anything, and it's currently by chance box lasso tool
that you get to go into the shrine."* Measured with real touch input at 390x844, then fixed, in both
`test/index.html` and `survival.html`. `index.html` is older code and is unchanged.

- **Selling every tower of a kind: 5 taps to 4.** Arming a batch sell raised the old Inspect panel over the
  tower tray; it covered Pause and stayed after the sale. It is no longer raised on a phone.
- **Double-tapping a tower in the main maze bought a tier or sold it.** The tray opens under the finger, so
  the second tap pressed a button. A press on the tray within 1.2s of the tap that opened it, on the same
  spot, now goes to the board instead. Measured after: nothing bought or sold at 150 to 1000ms.
- **The Shrine sheet.** Its tabs, and Close with them, stay on screen while it scrolls. The bottom bar closes
  it. The tap that closes it no longer builds a tower. A box or lasso now opens the ordinary tower tray, so
  the sheet only appears from the menu.
- **Labels.** Buttons whose label carries an icon printed the SVG source, including the press that starts
  spending lumber. Fixed.
- **Small ones.** The tray's close button closes the tray, and so does letting go of the tower. With SELECT
  armed, a tap on one of your towers selects it and a tap on open ground turns SELECT off. The sell confirm
  lapses after 4 real seconds, not 4 game seconds, so it no longer hangs while paused. In `survival.html` the
  locked second-element tab now opens UPGRADES (already so in the test build).

Not changed: ranking a kind to its gold cap is still one press per rank, and closing "How to play" still
leaves the match paused until you press resume. Everything above was checked in desktop Chromium at phone
size, not on a real phone.

---

## 2027-01-01 — Kraken, a new element in the test build

Gene: *"the towers are straight up krakens that slap down... the higher level towers will be taller and slap
down hard."* Then, with two real wave-45 mazes: *"the shadow needs to somehow fill into those lanes."*

**Test build only (`test/index.html`).** Not in `survival.html`, not in the store build.

- **Arms follow lanes.** A Kraken tower does not shoot. Its arm drops into the lane beside it and lies along
  it, round the corners, for as many cells as it is tall. It never lands on a tower, so nothing about where
  you may build changes. The last cells are the tip: twice the damage.
- **Six arms.** Lash (2 cells, throws), Grasper (3, grips for 1.5s), Sweeper (3, drags back up the lane),
  Ink Maw (4, ink that slows 35% and makes creeps take 25% more from everything), Breaker (5, shockwave
  through walls, hot goo for 4s) and The Kraken (7, hot goo for 6s, wakes every tired arm within 6 cells).
- **Juggle.** A thrown creep hit again before it lands takes 35% more a hit, up to four. A creep that has
  landed cannot be thrown again for about 2 seconds, so a wall of arms cannot hold one for ever.
- **It aims itself.** An arm strikes into whichever lane beside it a creep enters first. Arms near each other
  come down one after another instead of all at once. To lock one, hold it and drag toward a lane; let go on
  the arm for Auto. In co-op the locked side is sent to teammates.
- **Soaked.** What an arm hits carries Water's mark, so a second element sets off its Water reaction.
- **Cheap to draw.** Resting arms are stamped from cached pictures and arms off screen are skipped: 156 arms
  in a packed maze cost about 3 to 4 ms a frame on a desktop. A phone is not measured.

Not done: combo towers with other elements (the race is marked `noCombos`, and
`test/synergy-specialists.test.cjs` now expects 21 elements with 19 holding combos), anything against fliers
beyond the three biggest arms, balance (every number is a first guess), sound checked on a real phone, and a
two-phone co-op test. An opponent's arms are not drawn on the mirror view in versus. The Unity spec was
re-exported and now lists Kraken as the 21st element.

---

## 2026-09-10 (later) — a second element you can actually buy, and a dojo you can manage

### "How do you purchase a second race" — on a phone, you could not

It costs **2 lumber (500g each, so 1000g)** and it lived in a dropdown plus a
"License 2nd element" button in the **desktop side panel** — the panel the arena
layout hides. So on a phone there was no way to buy one, and nothing on screen
said the option existed. That is not a discoverability problem, it is a missing
feature on the layout most of the play happens on.

Licensing is now one path both layouts call, and **TOOLS carries it on the
phone**: `⚗ 2nd element · 2🪵`, showing your lumber count against the price.
Once you hold two, the same card becomes the build-line switch.

### 36 blades, 6 rungs, 18 presses

*"With ninja I had to make so many and it was impossible to easily and quickly
group towers to upgrade or imbue them."*

Measured on a played-looking dojo — 36 blades spread across all six rungs.
**Select all** groups by race **and tier**, which is right for a power ladder
where the rung *is* the tower, and wrong for Ninja, whose rungs are a weapon
rack. Covering that board took six separate selections at three presses each,
and you had to hunt down one blade of every rung yourself first.

**Pressing Select all again now widens to the whole element.** Level and imbue
already accept mixed groups — levelling charges each tower its own price — so:

    tap a blade, press Select all   ->  5 selected (its rung)
    press it again                  -> 36 selected (every blade you own)
    covering all 36 blades          ->  3 presses, was 18
    one LEVEL press                 -> 36/36 levelled for 752g
    one IMBUE press                 -> 36/36 imbued

The ring button says which it will do: `ALL 5` for the rung, then `+31` in green
when the next press takes the rest.

### Box and lasso are on the rail, not behind a drawer

They lived in TOOLS: open the drawer, tap the tool, drag — and the drawer sat
over the ground you were dragging across. **SELECT** is now a left-rail button.
One tap arms the box, a second swaps to the lasso, a third puts it away.

### Ninja was priced like a ladder race and is not one

*"Very strong early but weak later unless you're upgrading it."*

Exactly right, and the cause is that **levels are worth +15% to everyone**. That
suits a race whose rungs cost real money and whose levels are a top-up. Ninja's
rungs are flat-priced at 5g and levelling *is* its entire power curve — and
linear +15% over eight levels is only ×2.2.

Gold per dps on one cell, against the field:

| budget | Ninja before | Ninja now | field range |
|---|---|---|---|
| 10g | 0.13 | 0.13 | 0.63 – 2.27 |
| 80g | 0.64 | 0.35 | 0.80 – 3.56 |
| 200g | 1.14 | 0.53 | 0.62 – 2.93 |
| 400g | **1.98** | **0.81** | 0.57 – 1.55 |

The defect was the ceiling: a fully-levelled blade stopped at **194 dps for
~385g** and had nowhere to put another coin, while the field bought 550–690 dps
for 400g. A race can now set what a level is worth the way it already sets how
many it gets and what they cost; Ninja's is +55%. Ceiling **194 → 476 dps**.

**Two things to be straight about.** Ninja is now the best value at every budget
up to 200g, which it was not before — the justification is that it covers
roughly a thirteenth of the area of a 5.5-reach tower and touches nothing
outside one or two cells, but that is an argument, not a measurement. And the
tier list **cannot see this change at all**: it reads towers at their base rung
with no levelling, which is why Ninja's score is 0.59 before and after. The
regression is likewise unmoved (median wave 12) because that bot builds wide,
not tall. Judging a level curve needs a real game.

---

## 2026-09-10 — a mis-tap can no longer delete a base, and splash stops reaching the sky

### The base that got sold

*"Ive sold an entire base when selected all instead of upgrading all of them."*

Two separate faults, and the first one is mine from the previous pass — I fixed
the side panel and left the two surfaces a phone actually uses.

**The buttons moved.** Both the wisp inspect panel and the command sheet put
their four actions *underneath* a block of prose whose height depends on the
tower: its description, its special blurb, its next-tier line. Every action
re-renders that panel, and a tier upgrade rewrites all three at once. Tap Tier
repeatedly to walk a batch up the ladder and one of those taps lands a row
lower, on Sell. Measured on the laptop side panel: after one batch upgrade the
sell button moved 9px, because the tier button's label re-wrapped and changed
its row height.

Every tower surface now puts its actions **above** anything that can reflow, on
**fixed-height grid rows**. Three surfaces, one rule: nothing that changes size
sits above a button.

**And selling a batch now asks.** One tower still sells on a single press — that
one has the full-refund grace behind it. More than one arms instead, says how
many and what they are worth, and waits 4s for a second press. The undo pill
existed the whole time and is a 12-second race a person in a fight will lose;
that is not a safety net. A mis-tap must not be able to delete a base, and now
it cannot.

`tools/harness/sellguard.js` checks both halves on both layouts: that no button
moves across a batch upgrade, and that one press of Sell with eight towers
selected sells nothing.

    PHONE    buttons that MOVED under the finger: none
             one press of Sell with 8 selected: 9 -> 9 towers (armed)
    LAPTOP   buttons that MOVED under the finger: none
             one press of Sell with 8 selected: 9 -> 9 towers (armed)

### Splash does not reach a flier any more

*"For air it's my understanding splash is only against land units, except coil
from electricity which was splash vs air, and tech is good vs air too."*

Splash was hitting air like anything else — no check at all. That quietly made
every splash element a competent anti-air answer and left the towers built for
the job with nothing to be better at. Air is immune to splash now, with one
exception: **Coil Dynamo**, which already carried `airBonus 1.6` and the label
"the dedicated anti-air tower", and now actually splashes — a 1.4-cell arc, the
only blast in the game that goes up.

**Tech is the anti-air element.** Bolt Turret (8g) and Longshot Nest (25g) both
take +50% against anything airborne: cheap enough to be what you buy when the
air wave is announced, rather than a tier you had to plan for. Rocket Rack stays
ground-only, because a rocket volley into a blast radius is exactly the thing
that should not hit a flier.

### Lower rungs answer what their element cannot

*"The lower tiers can be balanced by strength against certain armor types or
units such as fortified or air should be the fix."*

Better than handing everyone splash until they all play alike. A tower can now
carry its **own** class multipliers on top of its race matrix, so a cheap early
rung is the thing you buy to cover your element's blind spot:

| rung | cost | element's problem | what the rung does |
|---|---|---|---|
| Stone · Cairn | 10g | Crush is 0.65 into light — swarms shred it | **+light ×1.55** |
| Ice · Snowball Launcher | 40g | Frost is 0.55 into fortified | **+fortified ×1.6** |
| Tech · Rocket Rack | 85g | Pierce is 0.4 into fortified, 0.6 into heavy | **+fortified ×1.9, +heavy ×1.5** |

Every card shows it — `attackProfileText` prints the race matrix and then
"this tower: +fortified ×1.9", so the reason to buy the rung is on the rung.

---

**Measured:** the ten-race regression is unchanged at a median of wave 12.5,
which is expected — that bot barely reaches these rungs and meets few fliers
before it dies. These changes are situational by design, and the tier list
cannot see them either: it measures one tower against nine grounded wave-one
creeps, so anti-air and anti-plate specialties are invisible to it. Judging
these needs a fight with air and fortified in it, which is a person's job.


---

## 2026-09-09 (night) — Poison and Beam get an answer to a crowd, and a tap clears the board

### The two elements that could only ever hit one creep

Measured, Poison and Beam touched **exactly one creep at every rung of their
ladders** — the only two elements in the game with no crowd answer at all, which
is what put them bottom of the tier list. Both now have one, written to match
what their cards already claimed:

| | first tower hitting 2+ | was | widest | was |
|---|---|---|---|---|
| Poison | Blightspire **50g** | never | **9** | 1 |
| Beam | Prism Lance **100g** | never | **3** | 1 |

**Poison** keeps its venom either way — venom is race-keyed, so a poison tower
poisons whatever its special says. Blightspire bursts, Mirelobber's sludge
splashes, and Miasma Vent chokes a wide stretch of lane. All three were already
described that way; only the code disagreed.

**Beam** gets a new special, `beamline`: the ray burns everything it passes
through on the way to its mark, at 45%. *"Cuts a line across the lane"* was
printed on Starcutter's card. A line catches a lane rather than a blob, which is
why its measured width is 3 where a splash tower's is 9 — that is the shape of
the thing, not a shortfall. `beamLineR` is 0.55 cells, so it catches the lane it
is aimed down and not the next one over.

| | before | after |
|---|---|---|
| Poison | **C** | **B** |
| Beam | **C** | **B** |

### The tier list was rigged to always have a bottom two

`tierOf` cut S/A/B/C by **rank position** — `i < 2 ? S : i < 5 ? A : i < 8 ? B :
C` — so exactly two elements sat in C no matter how even the roster became.
Buffing the bottom two just pushed two others down, forever. It cuts on **score
thresholds** now, so a balanced roster can be all A and B with C empty, and C
means "measurably behind the field" rather than "came last".

### Tapping clears the board

*"Clicking on a current unit or an area outside of the selected units or action
should clear the board and allow you to see more — currently it's blocking
spaces to build."*

The inspect panel is most of a phone screen and it sits over the cells you are
trying to build on. A bare-board tap used to drop the selection and close the
rail drawer only, leaving the wisp panel and the command sheet covering the
ground. It now puts all of them away. And tapping the tower you already have
selected lets go of it — checked *after* the double-tap window, so tapping twice
quickly still selects every like tower; this is the slower second tap, which is
a person saying "I'm done here, show me the map".

Verified on both layouts: selection cleared, ring down, panels closed.

---

### Where the roster stands

    S   Fire        0.87
    A   Earth 0.67   Crystal 0.67   Electricity 0.58
    B   Poison 0.46  Gravity 0.41   Beam 0.32
    C   Ice 0.29     Tech 0.19      Stone 0.17

**The gap is Fire, not the bottom.** Fire scores 0.87 against a field whose next
best is 0.67: crowd damage on all six rungs from a 10g tower, and it outlives
everything else by three waves. Chasing it by buffing the other nine is how a
roster ends up homogenised — every element with cheap splash and nothing to tell
them apart. The lever worth pulling next is Fire's, and that is a decision, not
a defect, so it is left alone here.

Ice, Tech and Stone now sit in C on the threshold scale. All three share a death
wave of 11, and that column is 25% of the score while being the least
trustworthy input on the board — the regression bot builds ~22 towers and barely
leaves tier 1, so it under-reads exactly the elements whose answer lives higher
up the ladder. Before buffing those three, the honest move is a better measure
of survival than that bot.


---

## 2026-09-09 (later) — the panel that rebuilt itself under your finger

*"When I upgrade I keep selling instead, buttons seem misaligned."* Both halves
of that were one bug, and it was measurable.

### Upgrade sold your tower because the buttons were replaced mid-press

The frame loop calls `renderTowerDetails()` every 0.2s while a tower is
selected, and that function assigned `innerHTML` unconditionally — so **all four
buttons were destroyed and rebuilt five times a second**, under whatever finger
happened to be on them. Measured on both layouts: the Sell node did not survive
1.2 seconds of ticking.

Worse, the tier button was rendered *only when a tier was available*, so the row
**collapsed** when it went away and Sell slid up into the space Upgrade had been
occupying. Press Upgrade, have the row rebuilt and shortened between press and
release, let go onto Sell.

Structure and state are now separate. Markup is rebuilt only when something
structural changes; when only gold moved, the labels and disabled flags are
patched on the buttons already there. `renderCommandSheet` has worked this way
for a while — the same guard, arrived at the same way. The tier button is always
present, greyed to "Max tier" when there is nothing to buy, so the grid cannot
shift. The same vanishing chip is fixed in the phone sheet.

| | before | after |
|---|---|---|
| Sell button survives 1.2s of ticking | **no** | **yes** |
| Button heights | 35px and 52px | **50px, all four** |
| Button widths | 246px and 120px | **119px, all four** |

`.td-actions` is a fixed 2×2 grid now, and Sell sits diagonally opposite
Upgrade — the furthest apart two cells can be.

### The four options ring the tower on phones now

*"On the laptop there's 4 options around a tower when you click it — why can't
that surface on mobile as well?"* Because of one line: `renderRing()` returned
early on touch, on the reasoning that "actions live in the bar". The bar is a
different screen's worth of scrolling from the tower you just tapped.

The ring is the right surface for a thumb — fixed angular slots, and the one
tower UI here that already had a stable signature guard. It now draws on touch,
with **56px targets** (46 on desktop) on a wider **68px radius** so a thumb
clears the tower and its neighbours. Measured after the change: **12 tower
actions reachable on a phone after tapping a tower**, four of them ringing the
tower itself.

### A hold no longer sells

Resting a thumb on your own tower for 0.65s **sold it outright**, with a 3s undo
between you and a lost tower. A tap held a moment too long is not a decision. A
hold now selects the tower and raises the ring; sell is still one press away, on
a labelled button, beside the other three.

### Upgrade all says what the gold bought

It always upgraded as many as you could afford, cheapest first — it just
reported the number it managed, so "Upgraded 7 towers" after selecting 20 read
as a bug rather than as the purse running out. Both batch upgrades now name the
shortfall: *"Upgraded 7 of 20 for 340g. 13 left — 890g short of the rest,"* with
a toast carrying the same number.

### Income pays what it says

Above 200 income every payout was compressed by `^0.75`, so a number you had
spent thousands building kept quietly under-paying, and the gap widened the
longer a match ran. `INCOME_EXP` is 1: **every level now pays in full, measured
from 50 to 3,200.**

The trade is real and is why the compression existed — uncapped, sending beats a
pure builder's wall by about 6× at wave 40 rather than 3.4×. If sends run away,
the lever is creep HP or send prices, not a hidden haircut on a number the HUD
is quoting at you. Moving that one constant back to `.75` restores the old curve.

### Stone and Gravity can hit a group now

Measured by standing each tower beside a packed lane and counting who lost HP —
not by guessing from the special's name:

| | first tower hitting 2+ | was | widest | was |
|---|---|---|---|---|
| Gravity | Gravity's Pull **50g** | 150g | **9** | 5 |
| Stone | Monolith **100g** | 350g | **9** | 2 |

Fire answers a group from a 10g tower. Gravity paid fifteen times that for its
first answer, and Stone was the only element in the game with essentially none —
one rung in six, at 350g, reaching two bodies. `gravslam` pulses now, so
Gravity's Pull is where the element starts working; `gravPulseCap` goes 5 → 8 so
a pulse matches a splash; and Monolith does what its description already
promised. Crit stays Stone's identity on T0, T1 and T4.

Entry prices for crowd damage now span **10g–100g across all ten elements**,
where they spanned 10g–350g. On the value table Gravity goes 0.74 → **0.64** and
Stone 0.71 → **0.65**.

**Honest negative:** the ten-race regression did not move — Stone and Gravity
still die on wave 11, median still 12.5. That bot builds ~22 towers and barely
reaches the rungs that changed, which is exactly why its death wave is not a
difficulty rating. The buffs are measurable in what the towers do; whether they
are felt is a question for a person playing, not for that bot.

---

*Harness note: Playwright's `touchscreen.tap` does not deliver pointer events to
the page in this headless setup, which made a perfectly working mobile board
report zero selections and nearly got filed as a game bug. `towertap.js`
dispatches the pointer pair the game listens for instead. Two probes now exist
because of it — the instrument has to be proven to speak before its silence
means anything.*


---

## 2026-09-09 — four defects an outside review found, and the gravity paradox closed

An external agent review of `8670b68` returned five findings. Three were
measurably true, one was true and **bigger than it was filed as**, and one is a
design decision that belongs to Gene. Every claim below was re-measured here
before anything was changed — `tools/harness/verify.js` is that check, kept so
the next review can be audited the same way.

### The computer never bought a second-tier tower. Any of them.

Filed as "the regression benchmark is invalid, document it." It is not a
benchmark problem. `updateAlly` is the same code that runs **the computers a
person plays against**, so this was a live difficulty defect: the "very hard
computer" for solo mode was a tier-0 spammer.

The gate is `aiBreadthTarget()` — build wide first, then tall. Its own comment
says the target must rise slower than the build rate "or widening becomes
permanent by another route," and then it shipped rising **three a wave against a
measured build rate of 3.6.** From a standing start of 16 the gap closed at 0.6 a
wave, putting the crossover near wave 27 — past where every bot dies. Measured
consequence, every race, every run:

| | towers built | tier spread |
|---|---|---|
| before | 36 | **100% tier 0** |
| after | 26 | 21×T0, 4×T1, 1×T2 |

Slope is now 1, which crosses at wave 6 exactly as the comment always claimed,
and `AI_BREADTH_LAST_WAVE = 8` ends breadth on a clock so a future change to
build rate or tower cost cannot quietly reopen the trap. The rival now spends on
quality: peak towers across the ten-race regression fell 31 → 22 while tiers
rose.

### Endless restarted the table instead of continuing it

Past wave 25 the wave list loops, and it looped at **double the weakest creep.**
Wave 26 was a 3,500 HP Pathfinder wave immediately after wave 25's 124,308 HP
boss — a **35.5× collapse** that cleared in half a second and handed back several
free waves before the ×1.04 late ramp caught up. Doubling was never going to
bridge a gap the table itself opens ~170-fold.

`WAVE_LOOP_MULT` is now derived from the span the table actually covers — the
wave load it ends on over the load it opens with, counting the ×2.4 role weight a
juggernaut carries, which a first attempt missed and left a 5.75× step.

| boundary | before | after |
|---|---|---|
| wave 24 → 26 | 35.5× drop | **1.04×** |
| wave 49 → 51 | 35.5× drop | **1.04×** |

Wave 27 now exceeds wave 24, so the curve keeps climbing through the seam.
Derived rather than typed, so re-tuning the wave list keeps endless continuous
for free. The hand-authored waves 1–25 are untouched: wave 1 still clears in
3.5s.

### A teammate leaving ended the match for everyone

`msg.t === 'bye'` called `endMatch('victory')` on **any** departure. In a 2v2 that
meant whoever dropped ended the match for all four — and if the leaver was your
own teammate, the room was handed a *victory* for losing a player.

A departure now frees the seat first (`mpReleaseSeat`) and ends the match only
when a side has actually run out of people. Closing the seat rather than
converting it to `ai` is deliberate: nothing spawns a bot mid-match, so an `ai`
seat would be a board that never builds and never leaks, quietly holding the
side's lifeforce up. `tools/harness/mpbye.js` drives two real clients onto one
team against computers and pulls one out:

    before  Gene's match ended the moment Abdy left
    after   Gene still playing, Abdy's seat closed, camera moved off his board

A 1v1 still ends in victory, because releasing the only foe seat empties the
half — verified in the same script.

### The wave counter promised twenty waves

The table has **25** entries; the HUD read `WAVE 07/20` and the last five waves
of a run counted past their own total. Now `/${WAVES.length}`.

---

### Left open, because it is a design call, not a bug

Gravity measures 2nd best value per gold (0.74) yet ties for the worst death wave
(11). That contradiction has been open for a while; two earlier fixes moved
neither number. It is now explained, and the explanation is a **price**:

| | first tower with crowd damage | cost |
|---|---|---|
| Fire | T0 Kindler (`smallsplash`) | **10g** |
| Gravity | T2 Psi Emitter (`warppulse`) | **150g** |

Fire hits groups from its opening tower. Gravity is single-target until 150g a
tower, so it is single-target for the entire early and mid game. That is also why
the two harnesses disagreed and neither was wrong: `race.js` prices the T2+
pulses and sees a strong race, `regress.js` mostly ever sees T0 and T1 and finds
a weak one. They were measuring different halves of the game.

Whether gravity's opening tier should touch a second body is a change to the
race's identity, so it is Gene's call rather than a fix to slip in.

---

*Not adopted: the review's send-target exploit (round-robin `mpSendTarget` trusts
the sender's `target`). Real, but it needs a modified client, and this is a game
Gene plays with Abdy. Host migration remains unbuilt — if the host drops, nobody
simulates the computers.*


---

## 2026-09-08 (evening) — a cooldown on the chance-based holds, and cards you can read

### No wall can hold a creep still any more
*"Maybe some of these % based skills should have low cooldowns on how often they
can proc, to balance."* Right, and here is the number. Several specials fire on
a percentage and stop a creep dead — Electricity's stasis, Earth's stun — and
**only Gravity's had a cooldown.** With 26 tier-5 towers against one creep over
45 seconds, the share of time it could not move at all:

| element | held, before | held, after | slowed |
|---|---|---|---|
| Electricity | **27.6%** | 8.9% | 0% |
| Earth | **21.8%** | 11.8% | 0% |
| Gravity | 11.7% | 12.7% | 22.9% |
| Ice | 8.2% | 8.2% | 10.7% |

Gravity, the only one that was capped, held a creep *least* — a fair part of why
it felt weak beside the others. A creep is now immune to a **new** chance-based
hold for 0.5s after the last one ends (`TRAIT.holdCD`). Deterministic holds you
paid for and aimed — pause, paralyze, entangle — are **not** gated, because
those are the entire point of their tower.

The ten-race regression is unmoved (median death wave 12.5, every race
identical), which is the ideal outcome: it removed a degenerate lock without
changing who wins. Caveat worth stating: the regression bot is a crude proxy and
may simply not exploit stasis the way a person would.

### Gravity shoves once, and shoves properly
*"Gravity should push it back in the direction of the last checkpoint 2-5
squares, and maybe only once per creep."* It moved 1.5 cells **and** reset the
creep's checkpoint so the flag had to be crossed again — a far larger effect
than it looked, and one a wall could apply repeatedly until a creep never
arrived. The distance is the effect now: 2 to 5 cells, once in a creep's life,
and a blocked roll pays out as the slow.

### You can see what you are buying
*"I find it hard to see the details of each tower before build; there should be
clearly defined percent chance skills on what they do and how often."*

The pre-build card was one cramped line then whatever sentence the blurb table
held. It is a labelled grid now: damage per shot, firing rate as shots a second
**and** as a cooldown, damage per second, range in cells, gold per point of dps,
and whether it can hit air — then the armour matrix, then the special with its
odds and its rate.

The descriptions were worse than vague. Half said "may stun" or "fires
continuously" with no number. The numbers present had been typed by hand and had
drifted from the tunables. **Two keys did not match the special they described**
(`pierce4` against `pierce`, `airbonus` against `skyhunter`) so those towers
showed nothing at all. And **fifteen specials had no entry whatsoever**,
including every Gravity tier, poison, beam, snipe, focus, resonate, overcharge,
discharge, shatter, splinter and entangle. Every line is generated from the live
`TRAIT` values now, so it cannot drift, and all 31 are covered.

### "rng" meant range
It collides with the random number generator every player has heard of. Every
surface says **range** now.

---

## 2026-09-08 (later) — the leak, the light show, and gravity's wasted procs

### Everything leaked in a room, and it was a counting bug
Offline, a half is one board that several defenders share, so it takes a batch
of creeps **per seat**. In a room each person has their **own copy** of the half
with only their own towers on it — and it was still spawning a batch per
team-mate. Gene and Abdy were each facing the whole team's wave with half a
team's wall.

Your board gets one batch now. The team still meets the same total; it is spread
across their boards instead of stacked on each one. The host's north half keeps
a batch per bot seat, because there the bots really do share one board.

### The board viewer opened on the wrong board
Watching defaulted to an *enemy* seat, so *"allies should see what maze I'm
building"* read as broken when the feature was there and pointed the wrong way.
It opens on a team-mate's board when you have one.

### The wave vanished into its own light show
*"I love the projectile effects, especially Electricity — but it's hard to see
the wave moving once they get in due to all the yellow."* And then: *"that's not
just Electricity, Poison too and some others."*

Creeps are painted first, then projectiles, then effects — so a dense volley
buries the thing you are trying to read. **The happy medium is not dimmer
effects**, which are the best part of the game. It is a thin pass *after* them
that redraws only each creep's rim and health pip: a few pixels a body, so the
volley keeps all of its brightness and the wave still reads through it.

Sends were also drawn in `#ffd86b` — the exact yellow Electricity fires — so a
wave of sends disappeared into an Electricity wall's own tracers. Sends are
magenta now, which collides with no element and reads immediately as "this one
was sent at you".

### Gravity was throwing its procs away
Every gravity hit rolls an impulse, and displacements are gated by a 3s
per-creep and 3.5s per-tower cooldown so a wall cannot hold a creep in a
permanent pushback lock. Fair. But a roll that landed on a displacement while a
cooldown was running **simply returned** — no shove, no stun, and no slow
either. On the mid tiers 45% of rolls are displacements and on the capstone 70%
are, so a large share of what gravity did was nothing at all.

Which is why a race that measures as the **second best value per gold in the
game** — 0.74 gold per point of crowd dps, behind only Fire at 0.58 — dies as
early as the worst. A blocked impulse falls back to the slow now: the lock stays
impossible, the proc stops being wasted. Measured over 24 towers and 60 seconds:
of 134 rolls, 20.9% displace, 73.1% slow, and 6.0% do nothing, against roughly
30% doing nothing before.

Two new instruments: `race.js` (value per gold per element, adjusted for the
armour matrix) and `grav.js` (what gravity's rolls actually become).

---

## 2026-09-08 — every field, and the numbers that were lying

### The whole tower and creep, not just its position
*"Put them all."*

The snapshot carried four numbers for a tower and six for a creep — enough to
place a shape and nothing else. So a watched tower never fired its beam, never
shook while creeps chewed it, never showed its build scaffold; a watched creep
never froze, never got slammed, never carried a shield. Every field the two
renderers actually read now travels: level, bolt, build progress, under-attack,
block damage, the live beam target and his own tower key (so the motif jitter is
identical to what he sees); and for creeps, real hit points, armour, class,
speed, slow, frost and stacks, frozen, stun, stasis, knock and its direction,
shield, venom, regen, burning, boss.

**Clocks were the one thing that could not be sent raw.** Every animation is
written as `until > simTime`, and two clients' `simTime` differ — so durations
go over as *seconds remaining* and are rebased on arrival. Send them raw and
every effect is either permanently on or permanently expired.

**What it costs.** Widening the rows took a heavy late game (90 towers, 70
creeps) from 7.5KB a snapshot to 24 KB/s, which is too much for a public relay.
Two changes brought it back: the rarely-set fields moved to the end of each row
and trailing zeroes are trimmed, so a settled tower travels as five numbers
instead of fourteen; and the tower list is sent only when it actually changes,
since towers move only when somebody builds. Measured: **3.5KB a snapshot,
~11.5 KB/s at the worst case, and a fraction of that in a normal one.**

### The tooltips were lying, and it was my fault
*"Tool tips for creeps were not updated."*

`CREEP_HP_SCALE` was applied at spawn and nowhere else, so every health number
the game showed you was about half of what actually walked out of the gate — a
wave banner reading 38 HP against a creep with 76. Send cards were worse: they
printed the raw ladder value, ignoring both the scale and the growth a send
accrues during a Classic match.

There is a harness for it now (`tools/harness/tips.js`) which spawns the creep
each card describes and compares. Every row matches, including the World Titan
at 32,904 — that one needed the display to round in the same *order* the spawn
does, or the biggest rungs disagreed with themselves by a point.

---

## 2026-09-07 (night, latest) — his board, drawn properly, and tappable

*"I want to be able to see his cool tower effects and I still can't see what his
units do by clicking on them. What is so hard about it, do we need another
software?"*

No other software, and nothing here was hard. The mirror was drawn by a **second,
much worse renderer** written years apart from the real one: a rounded square
with a race letter for a tower, a circle with a symbol for a creep. That is why
a team-mate's board looked nothing like the game he was playing — not because
the data was missing, but because the drawing code was a sketch.

The snapshot already carries everything `drawTower` and `drawCreep` need. The
watched board now rebuilds plain objects at mirrored coordinates and hands them
to **the same two functions that draw your own board**, so an Ice tower looks
like an Ice tower, a Beam fires its ray, a tier-5 is the size of a tier-5, and
air units hover over their shadows. The sketch renderer is gone.

And it is tappable. There was nothing to tap up there before — it was paint —
so you could watch someone build something and never learn what it was. Tapping
a tower on the watched board opens the same inspect card your own towers get:
name, damage, dps, range, tier, armour matrix and what its special does. Tapping
a creep gives its class and health share, with a note that exact hit points are
not sent over the wire.

Verified across two clients: a known board pushed to the viewer rebuilds at the
right mirrored cells, a tap on the tower returns the tower that is actually
there ("Whiteout Spire"), and the real renderers accept the rebuilt objects
without throwing.

---

## 2026-09-07 (night, later) — a watched board that looks alive

*"It's still hard to see all the effects. Why can't me and Abdy share a live
experience of the game? Is it too hard to do that?"*

Not too hard. It was that the only thing crossing the wire was **positions** —
tower squares and creep dots, three times a second. Every tracer, burst, damage
number and death puff is generated locally from events the other client never
heard about, so a team-mate's board rendered as a spreadsheet while their actual
game was full of combat.

So the events are sent now: shots, impacts, kills and leaks, as compact arrays
alongside the snapshot, capped at 36 per message so a hundred-tower wall cannot
flood the relay. The viewer replays them in mirrored coordinates as tracers
flying the arc the real projectile flew, impact rings that scale with the blast,
kill puffs and leak pulses.

**This is replay, not simulation.** Nothing downstream reads it, so it cannot
desync a match — which is exactly why it is the right tier to build first.

Verified across two clients: the host emits one of each kind, and the guest,
watching that seat, produces all four with the shot mirrored to the cell it
should be (a shot from 4,60 arrives at 47,13 on a 51×73 board).

### Why not go further, for now
Three tiers exist and this is the middle one.

| tier | what you get | cost |
|---|---|---|
| positions only (before) | shapes moving | free |
| **events replayed (now)** | combat you can read | small, no desync risk |
| every client simulates every board | the real thing, identical everywhere | 4× the CPU on a phone, a fixed timestep, an input-delay queue, and a desync ends the match |

The third tier is genuinely possible — the simulation is already driven by a
seeded PRNG and already steps at a near-fixed 1/30 — but a 2v2 means simulating
four boards per client, and the per-creep A\* is already the thing that gates
the board size. That is a project, not an evening. This gets most of the feel
for none of the risk.

---

## 2026-09-07 (night) — three things the first live 2v2 found

Gene and Abdy played the first real team game. Everything below is from that.

### One player going down is not a defeat
*"Abdy got a defeat icon whereas I can still play."* The leak handler ended the
match on **one client's own lifeforce**, so the first person to hit zero got a
defeat card while their side was still fighting. A side loses, not a person.

### Lifeforce is one pool a side, the same size for both
*"The lives should not be 200 vs 300 in a 2v3."* It was the sum of the seats, so
a bigger team simply started with more to lose — a handicap nobody chose. Both
sides now start on the lifeforce setting and share it, whatever size they are.

The pool is derived from leak **counts** rather than a decrementing number: each
client publishes only what leaked on its own board, and the pool is the setting
minus every count on that side. Two clients leaking in the same instant
therefore cannot double-subtract, and a late message cannot drift the total.
Measured across two clients: 100/100 at the start, 60/100 after one player
leaks 40 with that player still playing, 0/100 and over on both when the pool
is emptied, and 100 vs 100 in a 2v3.

### The lobby was rewriting itself under your finger
*"It's hard to adjust the seats, the portion keeps disappearing."* Every roster
message from the host re-rendered the whole lobby, which destroyed the
`<select>` you were in the middle of using — so a slot you had just set snapped
back and an open dropdown vanished. It rebuilds only when the roster changes
shape, never while a control inside it has focus, and puts focus back
afterwards. Verified: the same DOM node, the same value, still focused, after a
roster arrives.

The watch strip had the same bug and worse — `renderHud` runs five times a
second and it rewrote its own markup every time, so a chip was destroyed under
your finger between touch and click. Its handler is delegated now and only the
lifeforce numbers are patched in place. This is the third time this exact bug
has appeared in this file; if a control lives inside something a timer redraws,
assume it is broken until proven otherwise.

A closed slot also dimmed its whole row, including the dropdown you need in
order to reopen it. Only the name dims now.

---

## 2026-09-07 (evening) — teams, a real lobby, and a scoreboard

### Watch any board in the room, including the computers'
There is one place to show another board — the top half of your own screen —
and the drawing code read a single `mp.snap`, which held whichever client sent
a picture most recently. A team-mate's snapshots arrived and were stored and
then never drawn, because nothing said which board you wanted. And the
computers' board was never published at all: it exists only on the host, so an
AI side was invisible to everyone, the host included.

A strip above the wave bar now lists every seat in the room in its lane colour
with its lifeforce. Tap one to put that board up top. Your own chip is a label
rather than a choice. The host publishes the bots' board too, flipped into
south-half coordinates first — snapshots travel in the sender's own frame, and
without the flip a bot board arrives upside down.

The rival chip also used to be named after whoever said hello, which in a team
room is your own team-mate: the HUD read "GENE 200" for the enemy side while
Gene was on my team. It names the other side now.


### Two people can play on one team
The multiplayer protocol carried exactly one opponent, in scalars: `oppName`,
`oppRace`, `oppLives`, `oppIncome` and a single snapshot. A third client's
arrival simply overwrote the second one's, and no message said who it came
from — so two people on a team had nowhere to exist.

What did **not** change is the thing that makes this safe: every client
simulates only its own board and everyone else is a mirror. That was already
true for 1v1 and it generalises with no lockstep, because there is no shared
simulation to desync. What was added is identity.

- **Peers are a map**, keyed by session, and every message names its sender.
- **Seats, not sessions, are the address.** A seat can be a computer and a
  computer has no client, so messages address `north:1` rather than a session.
  That is what lets a room mix people and bots on either side.
- **A send goes to one seat.** It used to be broadcast and spawned by whoever
  heard it, so in a team match one purchase landed on every enemy board — and
  before targeting existed, on your own teammate. The sender picks one enemy
  seat round-robin and names it.
- **The host runs the computers.** Otherwise a bot's board exists in as many
  versions as there are clients and its lifeforce has no single value. The host
  alone spawns the far half's waves, runs its AI and broadcasts its lifeforce.
- **Team lifeforce is the sum of the seats**, and a side is out when every seat
  on it is out. A pair has twice the lifeforce and twice the wave load, so it is
  not a solo player with a spare life bar.

Verified by driving two real clients in one browser over the BroadcastChannel
transport — the same path the game falls back to when the relay is blocked:
both land in the lobby with the same roster, the host starts them on one shared
seed, Gene takes Purple/west and Abdy Orange/east, both agree the sides are 200
lifeforce each, and a send from either lands on the host's north half (+2) and
on nobody's south half. No page errors.

**Not claimed:** three or more clients, and reconnection. The protocol is shaped
for both, but neither is tested.

### A lobby with slots you can actually set
It used to open on the *last line* of `startBattle()`, after the terrain, the
rival and every ally had already been built — so it could show you the match but
never change it — and it was skipped entirely in multiplayer, which is the one
place a lobby is for.

There was also no seat object anywhere in the file. A "seat" was an index into
the allies array, only index 0 could ever be a person, and the count came from a
menu dropdown read at match start.

- One record per slot: who holds it (you / computer / open / closed), what they
  play, and the lane they hold. Each half carries its own list, so the sides can
  differ in size.
- **A seat is a colour is a place.** RED/BLUE/TEAL and PURPLE/YELLOW/ORANGE were
  already painted on the board and wired to nothing. A seat wears its lane's
  colour in the lobby, on the board label and on the dashed route. One a side
  holds the whole half; two split the edges; three take a lane each.
- `seatZone` replaces `allyZone`, which only ever returned west or east — a
  third defender used to collide onto the second one's flank, which is why 3v3
  was in the menu but not really in the game.
- Wave batches are counted per half rather than from one shared number.

### Solo rules
One player against one computer is a different game from a team match, so when
the lobby is down to one a side it offers to play it as a duel: sends only, no
neutral waves, rival at brutal. On by default, and a checkbox.

### A score, and a board to rank it on
Every finished run is scored from the row it already writes: 1000 a wave, 3 a
kill, economy for income and gold actually spent, 3000 × lifeforce still
standing, 900 × waves per minute, 4000 for a win, −40 a leak, times the handicap
you chose. Runs rank only inside a bracket — mode, side size, and the date for a
daily — so a survival grind never competes with a duel.

Ordering, on five worked cases: a fast brutal win at wave 9 (31,354) beats a
survival grind to wave 27 (29,336) beats a clean defeat at wave 14 (20,367); the
same wave-14 run scores less when it takes 40 minutes (19,694) and much less
when it leaks 95 lives instead of 39 (15,858).

The board reads the match-log pool that already merges your log with anything
imported, so it needs no server: **Copy JSON** on one phone and **Import log** on
another puts two people on one board. It sits at the top of Records, and the
match summary prints your score and rank.

### Fortified sends, so a wall built for the wrong thing can be punished
Twenty-one rungs on the ladder and exactly one was fortified — the World Titan,
15,000g at Shrine 5 — so for the whole early and mid game there was no way to
attack the armour class most walls fold to. Eight of the ten elements are weak
to it; only Stone (×1.50) and Earth (×1.55) want to meet one.

Four rungs added, one per shrine level: **Hoverbarge** (140g), **Ram Hulk**
(1,450g), **Siege Hulk** (4,500g), **Bastion** (9,200g). They are slow, which is
what they pay for the armour.

| send | price | class | easiest for | hardest for | spread |
|---|---|---|---|---|---|
| Fang Outrider | 126g | medium | Fire 1,234 | Stone 1,542 | 1.25× |
| **Hoverbarge** | 140g | fortified | Earth 918 | **Tech 3,557** | **3.87×** |

That spread is the widest in the ladder and the whole point: at the same price
the medium rung is the same problem for everybody and the fortified rung is a
different problem depending on what they built. Send cards print the armour
class now, which they never did.

### Creep HP rides the same scale as the purse
`ECON_SCALE` doubled the gold when the board went from 32 to 51 columns, on the
sound argument that a maze only bites when you can finish a row of it. But gold
buys DPS as well as wall, and creep HP never moved — so every wave met roughly
twice the guns it had been tuned against. Gene: *"I had 120 gold at wave two
which seems OP."*

Seconds of sustained fire the whole purse needs to clear a wave (lower = easier):

| | wave 1 | wave 4 | wave 9 | wave 15 |
|---|---|---|---|---|
| tuned reference | 3.0 | 8.9 | 8.0 | 11.1 |
| after the resize | 1.7 | 5.5 | 5.3 | 6.6 |
| **now** | **3.5** | **11.1** | **10.7** | **15.3** |

`CREEP_HP_SCALE = ECON_SCALE` restores every gold-to-HP relationship at any
board width. `WAVE_PRESSURE` is a separate dial for making the game harder
without touching the purse.

### Four bugs Gene reported, all confirmed
- **Routes were unreadable.** Both lanes of a half were drawn the same colour,
  on top of each other along the run they share into the door, with no
  direction — so the overlay read as one dashed loop and told you nothing. Each
  lane now carries its map colour, the two are nudged apart on whichever axis
  they share, and an arrowhead every nine cells points the way. Routes default
  on.
- **Mirrored creeps drew in the wrong place.** `drawOpponentMirror` mirrored
  towers with `COLS`/`ROWS` but creeps with the literals `32` and `49` — the old
  board's size — so on the 51×73 board every mirrored creep landed ~20 cells off.
- **Income read as delayed, three reasons.** The "+N" that floats when income
  pays was pinned to the middle of the *old* board, which on this one is in the
  rival's half. Skirmish had no income countdown at all. And wave rollover paid
  a second lump on its own clock. All three fixed; the income chip carries the
  seconds to the next payout in every mode.
- **One tap picks a race.** Tapping a card only previewed it; you had to find
  "Fight as Fire" underneath and press that too, so people walked into the lobby
  as whatever they picked last time.

### A harness, in the repo
`tools/harness/` drives the real game in real Chrome and prints numbers instead
of impressions: `econ.js` (gold in vs wave HP per wave), `sends.js` (effective
HP per element per rung), `regress.js` (each element played by the ally AI on
the player's purse — a yardstick between builds, not a claim about human play),
`lobby.js`, `mp2.js` (two clients, one room), `board.js`, `shot.js`. See its
README. Headless Chrome's `--window-size=390` actually lays out at ~500px, so
phone screenshots need Playwright's mobile emulation — that one cost an
afternoon.

---

## 2026-09-07 (later still)

### Classic Wars could not be won. Not "was hard to win" — could not.
Three full 1v1 runs, twenty minutes each, both sides building constantly and
sending everything they could afford: **every one ended 100 lives to 100 lives
with zero leaks in either direction.** 549 towers, ~95 sends, Shrine 5, and
nothing ever got through.

Skirmish scales its pressure — `waveDefFor` doubles creep HP every loop of the
wave table. Classic has no waves, so the only pressure in the mode was a send
ladder frozen at its printed stats forever, while the wall it had to beat
compounded all match. The gap that produces:

- **World Titan — the 15,000g top of the ladder, 12,000 HP, 24 armour — dies to
  twenty tier-2 fire towers.** About 1,900g of wall.
- Across the ladder an attacker pays **1.5× to 3.7×** what the defender pays to
  stop it. No income curve converts that into a leak.

**Sends now double in HP on a timer in Classic, the way waves double on a loop
in Skirmish.** Every 150 seconds. With it the rival actually gets ground down —
finishing on 31 / 82 / 50 lives across three runs where it previously finished
on 100 every time.

That number is a first calibration off a noisy measurement, and it is honest to
say so: the rival's race is drawn at random and single runs swing hard. It also
only fixes half the problem. First blood still lands around minute 13, because
an exponential is slowest exactly when both walls are small. Closing the
1.5–3.7× attack-to-defence gap is the other half, and that wants real play to
tune rather than a simulated builder.

Skirmish is untouched — the growth applies only in Classic, and the ten-race
regression is unmoved (median death wave 45, was 46).

### "First" was shooting the first mob of the wave, not the one closest to the ship
Abdy reported this twice and I twice said targeting checked out. He was right and
I was wrong. `creepProgress` scored a creep as `cpIndex * 1000 + pathStep` —
where `pathStep` is that creep's index into **its own current path**. It resets
to 1 on every re-path, and every tower you place re-paths every creep. So
seconds after any build the entire wave scored identically and the sort fell
through to array order, which is spawn order.

Progress is now counted as steps **remaining** to the next checkpoint, which is
stable across re-paths and is what "closest to the ship" actually means. Verified
with six creeps strung out along the route: "first" picks the one with five steps
left, not the one that spawned first.

---

## 2026-09-07 (later)

### A bigger board — 51 × 73, and the door is now a hole in the world's edge
The map is 51 columns by 34 rows of ground per side, up from 32 × 23. Two and a
half times the ground, with a proportional massif in the middle, both lanes
converging on a wide open band, and the exit moved to the very edge of the
board: the last two rows are solid rock with a three-cell mouth cut through them
on the centre column, and the creeps walk straight into it.

**Every map coordinate now derives from three constants** — `COLS`,
`HALF_ROWS`, `RIVER_ROWS`. There used to be about twenty literal row and column
ranges scattered through terrain, routing, rendering, the rival's build zones,
the ally zones and the multiplayer mirror, which is why the board had never been
resized in the first place. `CELL` derives too, so the canvas backing store
stays around 4M pixels at any width (and still resolves to the original 24 at 32
columns).

**Two things broke on the bigger board, and neither was the obvious one.**

- **Short-range races stopped working entirely.** Stone opens at range 3.9 and
  Earth at 3.2. The old lanes were 10 cells wide, so any tower in a lane covered
  it and the order you laid the comb in barely mattered. Widen the lanes and
  that stops being true: laying the comb in raw row order put most of Stone's
  wall out of reach of anything walking. It leaked from **wave 2** and died at
  **wave 8 no matter how much gold it was given** — the wall was real, it just
  could not touch the creeps. The comb is now walked from the creep route
  outward, which fixed every race at once: Stone 8 → 27.
- **The purse was sized for the old board.** A maze only bites when you can
  finish a row of it, and a row is as long as the board is wide. Gold now scales
  as `(COLS / 32) ^ 1.5` — fitted to one measured point, not derived: at 51
  columns the ten-race median death wave came out 20 at ×1, 26 at ×1.5 and 42 at
  ×2, and `(51/32)^1.5 = 2.01`.

Result: median death wave **46** against the old board's 41, and nothing below
27 where the old board's worst race managed 16. Every race is playable.

### Why not 101 × 60
That was the ask, and it was built and measured before being turned down. It
fails three independent budgets:

| board | cells | cell @1× | A\* | sim/step | repaint | comb row |
|---|---|---|---|---|---|---|
| 32 × 51 (old) | 1,632 | 9.7px | 1.02ms | 0.39ms | 1.9ms | 29 |
| **51 × 73 (now)** | **3,723** | **5.9px** | **3.46ms** | **0.42ms** | **3.4ms** | **48** |
| 101 × 125 | 12,625 | 3.1px | 21.9ms | 3.80ms | 48.3ms | 98 |

- **You could not see it.** 101 columns across a 311px phone is a 3.1px cell —
  smaller than the old board's cell at *maximum* zoom.
- **You could not play it.** A tower placement invalidates every creep's path
  and each one re-runs A\*: ~30 creeps × 22ms is a **660ms freeze on every
  build**, on a desktop.
- **It was not a game.** A 98-tower comb row against a 29-tower one dropped the
  median death wave from 41 to 11.

What actually gates a wider board is the per-creep A\*, not the canvas and not
the screen. A flow field — one BFS per goal, then O(1) per creep — is the thing
that would unlock it.

### Zoom that fits the board it is on
The ceiling was a flat 3×, chosen when the board was 32 wide. It derives from
the board now, so a cell can always reach a thumb-sized ~26px on the narrowest
phone: 5× here, and a match opens at 3.1× framing your own ground rather than at
a whole-board overview you cannot build on. Landmark labels counter-scale with
the camera, so "SOUTH SHRINE" no longer renders five times life size.

Verified placing a tower by tapping the board at 1×, 1.8×, 2.6×, 3.5× and 5×.

---

## 2026-09-07

### The new sidebars gave the board back, and three-quarters of your taps
The rails moved every control off the map, which was right — but the way they
were built took the board apart. Four separate faults, each measured:

- **Three out of four taps on a rail button did nothing.** `renderHud()` runs
  every 200ms and rewrote both rails' `innerHTML` from scratch each time. A
  phone tap lasts 80–150ms, so a good share of presses had their button
  destroyed and recreated between finger-down and finger-up — and a browser
  fires no click at all when that happens. Measured with a realistic 130ms
  press: **BUILD opened 4 times out of 16.** The rails are now diffed and only
  rewritten when the markup actually changed, and their handlers are delegated
  to the containers so no rebuild can leave a dead button. **16 out of 16.**
- **The drawer was cutting the board to 172px.** It was a flex sibling, so
  opening it shrank the map — and because the board is width-limited on a
  phone, losing width loses height too. It now overlays the map's right edge
  and closes itself the moment you pick a tower, so the board is one fixed
  width for the whole match. The left rail went 58px → 46px as well: **292px
  of board → 307px, and no longer 172px while a drawer is open.**
- **A zoomed camera lurched whenever the viewport resized.** `frameBase` (the
  unzoomed board rect) was recomputed while the pan offsets were left in the
  old coordinate space. Panned into a corner at 2.6× and opening a drawer moved
  the view **9.3 cells**. A refit now remembers which part of the board is under
  the middle of the screen and puts it back: **0.00 cells.** Same fix covers
  rotation, the keyboard, and iOS collapsing its URL bar.
- **One-finger pan overshot.** The drag itself tracked the finger exactly, but
  the momentum after it was enormous: friction of `.98` per frame glided for
  **3.6 seconds**, and the gate to trigger it was so low that a deliberate 48px
  drag coasted a further **153px**. So the cell you had lined up was never the
  cell under your finger when you tapped. A flick now has to be a real flick
  (850 px/s, up from 250), it settles in 0.7s instead of 3.6, and putting a
  finger down stops the board on the spot.

Building by tapping the board is verified placing at 1×, 1.8× and 2.6×.

---

## 2026-09-05 (later)

### The rival learns your maze — and judges the lesson before trusting it
Matches now record the strategy behind them: the maze you laid **in the order
you laid it**, the tier you had reached by each wave, and when you bought sends.
Flat number tuples, so a 202-tower match costs ~2.5KB.

From those, a per-element **playbook** — the cells you favour, weighted toward
the games that went best. Three games minimum before an element has one.

**What the measurements said, and why the design changed twice.** Adopting a
human's build order wholesale made the rival *worse* (ice's median death wave
12 → 10). So it became a blend, with the hand-built flag-distance order as the
spine. Re-measured with a funded rival: fire and tech unchanged, ice 47 → 26.
Still worse. A human's order carries their mistakes as well as their skill, and
the rival only affords the first stretch of it.

So it no longer takes the lesson on faith. Each match records which plan it ran
(centre / sides / learned) and how that plan did; the next match picks the plan
with the better record, exploring 18% of the time. Seeded with a bad lesson it
picks centre 87% of the time; with a good one it picks learned 87%.

### Rival difficulty
Gold turned out to be the only thing limiting the rival — tier 0–1 wall, ~43
towers, ~200g peak purse. Multiplying its income moved median survival from
wave 12 to past 47. **Relaxed 0.7× / Normal 1.0× / Hard 1.7× / Brutal 2.6×**,
default Normal so nothing changes unless you choose it.

### AI teammates — 3v3 with two people, or one
Team size used to scale one thing: creep batches. 3v3 tripled the load on a half
with a single defender and said nothing about it. Every seat a person does not
fill is now an ally that **funds itself** — own income, own sends, own kills
paying its own purse. Verified: allies laid 46–55 towers each and spent 0g of
the player's gold, and never sealed a lane. Your ship fell at wave 7 with allies
vs 4 without at 2v2.

A squad roster on the home screen shows who is holding each half.

---

## 2026-09-05

### Frost rebuilt: a real ramp, a real freeze, a snowball launcher
Frost opened at 50%, stepped **1%** per stack and capped at 70% — thirty hits on
one creep bought twenty points of slow. Worse, the movement code capped every
slow at 80%, *below* the top of Ice's own ramp, so the last stretch bought
nothing at all.

- Ramp is now **40% on the first hit, +5% every hit after**.
- The **twelfth hit freezes the creep solid** — an actual halt, not a slow.
  Lasts 1.2s, clears the stacks, then 3.5s immunity so no wall can perma-lock.
- **Bosses cannot be hard-frozen**; they take an 80% slow instead.
- **Frostbite**: 14% chance per hit for 75% bonus damage.
- The ramp is shared across the whole wall, and nova/snowball splash carries it,
  so a splash hit builds toward a freeze exactly like a direct one.
- Slow ceiling raised 80 → 92 so the top of the ramp is worth reaching.
- Tier scaling removed from the slow and the bite chance — it meant a Frostflick
  actually opened at 22% and stepped 2.7%, so the card lied to every tier below
  the top one.
- **Hailslinger → Snowball Launcher.** It was described as chilling "whole
  lanes" while firing single-target bolts. Now a 1.5-radius splash at 45% that
  frosts everything caught in the burst — the early AoE the line never had.
- Frost ring thickens as the ramp climbs; frozen creeps wear a spiked ice shell.

### Bolt mods for the tech line and every Laser Cannon
Tech was the only line with no passive at all — bolt throwers with raw numbers
while every other race carried an element. A bolt buys **one borrowed element
per tower**:

| Bolt | Effect |
|---|---|
| Ice | 30% slow for 1.5s on every hit |
| Fire | +20% of the hit as burn damage over 3s |
| Toxic | 60% slow and a 10% venom that can never land the killing blow |
| Piercing | +10% range and fire rate, plus 10% damage that ignores armour **and** the class matrix — identical against every armour type, non-lethal, does not stack |

One per tower, swappable for the fee again, and it survives a tier upgrade.
Deliberately weaker than the races that own each effect — a bolt buys the
flavour, not the race. Priced at 40% of the tier cost: at 60% the gold-per-damage
search never bought one, because another 8g turret always won. Bolts are what you
buy when you are out of **cells**, not out of gold.

New shared **non-lethal** damage mode floors a creep at 1 HP, so chip damage
never steals a kill or a bounty from the tower that earned it.

### Send income now says what it pays
The ledger was correct all along — every purchase path credits income and the
25s clock pays exactly what the HUD promises. The **mobile** send chip was
printing the raw ladder number while the HUD paid the compressed one, so at 2000
income an Idol Bearer advertised "+450" and moved the readout by 185. All four
surfaces (desktop card, quick-send tooltip, mobile chip, purchase log line) now
share one helper. Trimmed figures render amber.

### Sells are undoable, and undo stopped dying early
- **Selling was the only irreversible move in the game.** Now undoable for 12s,
  restoring tier, level, kills and priority exactly. The window closes early if
  you spend the gold or rebuild on the cell.
- The undo pill, wisp badge, bar chip and ESC each reimplemented undo, and three
  tested "under construction" — 1.2s for a tier-0 tower — while the full refund
  lasts 8s. The button went dead with your refund still owed. All four now share
  one path.

### Double-tap anywhere resets a stuck view
The map had its own double-tap zoom, but a page zoom strands you on the *chrome*,
where double-tap did nothing and the only escape was a reset button inside the
map you could no longer reach. Reset now drops focus, re-asserts the viewport,
clears map zoom and pan, closes sheets, modals and staged ghosts, and scrolls to
top.

### Match log and race audit
Every finished match records itself — race, wave, kills, leaks, gold earned and
spent, peak income, bolts fitted. The **Records** tab rolls it up per race. The
column that matters is **first leak**: the average wave a race first loses a
life on locates a weakness far better than a win rate does.

---

## 2026-09-04

- **Survival mode** — one player, no rival, creeps only.
- A **mazeable pocket at the ship**, set from the traced map export: notch at
  columns 12–18, rows 46–48, two-cell gate.
- **The rival never upgraded once.** A `cost * 8 > gold` rule locked it at tier 0
  — it reached wave 20 with 202 tier-0 towers. Now it goes wide first, then
  upgrades above a gold float.

## 2026-09-03

- **Poison reworked**: full bolt damage plus a single venom pool every poison
  tower feeds, unlimited stacking, duration refreshed on every hit.
- Poison had silently lost its armour-class weakness — DoT ticks carry no tower,
  so the class matrix never applied. Its spread was the flattest of any race
  (1.5×); now 3.2×.
- **Gravity's effects were too rare to see.** Loosened the guard.
- `towers.html` — a reference page that reads the live build, with the data baked
  in so it renders with no network call at all.
- **Service worker was turning a transient 404 into a permanent one** — a
  resolved 404 is not a rejection, and every navigation was being cached as the
  app shell.
- Retired a HUD contract that fired on every render. It compared child `top`
  values, and under `align-items:center` a 54px brand sits 21px above a 13px
  label *on the same row* — so it reported a three-row stack on every phone. It
  was never happening. **If a contract fires on every render, suspect the
  contract.**

## 2026-09-02

- **Every tower declares a special, every race has a weakness.** Nine towers
  declared none; two had real but undeclared mechanics.
- **Earth rebuilt** around splash as its primary identity, mostly melee range,
  with one long-range entangler that prioritises bosses.
- **Gravity rebuilt as a ladder** instead of one kit repeated six times, with
  five distinct impact outcomes (slow, knock up, knock down, pushback, push
  forward) and a falloff that took a pulse from 108 damage to 25.
- **Crystal ignored armour *and* the class matrix** — a strength with no matching
  weakness anywhere, which is why it kept measuring best-in-class. Chaos now
  means what it says: it ignores the armour *value* only.
- **Beam** — a tenth race that never stops firing.
- Death-payload sends (heal-on-death, shield-on-death).
- Particle kill switch for lag; crits in their own colour.
- **The iOS zoom trap fixed at its source**: Safari force-zooms on any control
  under 16px and has ignored `user-scalable=no` since iOS 10.
- Creeps scale with team size — 1 batch per player.
- **The income snowball.** Every send paid for itself in 100–235s then printed
  forever; a 50/50 sender ended wave 40 with 25,839g of wall against a pure
  builder's 4,147g. Income above a soft cap is now compressed.

## 2026-08-30

- PWA: service worker, hardened manifest, OG share image.
- Spoiler-free copy-result share.
- **The rival was starving itself to zero towers.**
- `CLAUDE.md` and a SessionStart hook that warns when the checkout is behind
  `origin/main` — after commit `d851689` wrote the whole file back from a stale
  checkout and deleted 160 lines, 24 of them another session's work, with no
  conflict and no warning.

---

## House rules

- No Warcraft III assets, extracted or redistributed. Original code and art only.
- Dependency-free and buildless. That is a feature, not an accident.
