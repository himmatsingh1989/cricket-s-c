# Handoff: Cricket Strength & Conditioning App

## Overview
A mobile app for cricketers and their S&C (strength & conditioning) coaches to manage training load, readiness, and injury-risk (ACWR) throughout a season. Two user roles: **Athlete** (trains, logs sessions, checks in daily) and **Coach** (monitors squad readiness, plans the week, messages athletes). Domain concepts are cricket-specific: bowling load (balls/week), ACWR (acute:chronic workload ratio, the standard sports-science injury-risk metric), sRPE training load (session-RPE × duration), and role-specific S&C profiles (seam/spin bowler, batter, keeper, all-rounder).

## About the Design Files
The files in this bundle are **design references built in HTML** — interactive prototypes demonstrating intended look, layout, and behavior. They are not production code to copy directly. The task is to **recreate these designs in the target codebase's environment** (React Native, Flutter, SwiftUI/Kotlin native, or a PWA — whichever the team standardizes on) using that environment's own component patterns, navigation, and state management — not to port the HTML/CSS as-is. If no mobile framework exists yet for this project, choose the most appropriate one (React Native is a reasonable default given the component structure below maps cleanly to it) and implement fresh there.

## Fidelity
**High-fidelity.** Colors, typography, spacing, and copy in the HTML files are final/intended values — recreate pixel-close using the target framework's own primitives. Where a value below says "exact," treat it as a real design token, not a placeholder.

## Files in this bundle
- `Cricket Dashboard.dc.html` — 3 visual-direction explorations of the Home screen (1a Clean Light — the chosen direction, 1b Dark Terminal, 1c Editorial Bold). Reference for the direction NOT chosen only if you want to compare tone; **build from 1a's system**, described below.
- `Cricket Onboarding.dc.html` — first-run flow + sign-in.
- `Cricket Session Flow.dc.html` — the full athlete app (Home, wellness check-in, training session, exercise detail, Load, Week/history, Profile, Inbox, Settings).
- `Cricket Coach View.dc.html` — the coach app (Squad status, Week planner, athlete detail, messaging).

Open any `.dc.html` file directly in a browser to click through it.

## Design System (chosen direction: "Clean Light")

### Colors
- Background (screen): `#f6f5f2` (warm off-white)
- Background (secondary/home): `#e9e7e1`
- Card surface: `#ffffff`, shadow `0 1px 2px rgba(0,0,0,.05)`
- Primary text: `#1a1a1a`
- Secondary text: `rgba(0,0,0,.45–.55)`
- Accent / primary action (red): `#d64530`
- Accent tint background: `#fdf3f1`
- Success / safe-zone (green): `#1f9d55`, tint `#e8f5ee`
- Warning / monitor (amber): `#c58a1a` (coach view) / `#eab04a` (chart bars)
- Warning tint: `#f7efe0`
- Danger tint: `#fbeeeb`
- Neutral fill (progress tracks, disabled): `#e2ded5`, `#eceae6`, `#f0eee9`
- Borders / dividers: `#efedea`, `#e7e3db`
- Dark surfaces (headers, primary buttons, tab active state background swatch): `#1a1a1a`

### Typography
- UI/display font: **Space Grotesk** (400/500/600/700)
- Data/mono font (numbers, timers, tags, stat labels): **IBM Plex Mono** (400/500/600)
- Scale used: 62px (hero readiness number) / 40px / 34px / 27–30px (headers) / 22–23px (screen titles) / 14–16px (body/buttons) / 10–12px (labels, all-caps, letter-spacing ~0.04–0.08em)
- Buttons: 600 weight, 14–15px
- All-caps section labels use IBM Plex Mono, ~10–12px, letter-spacing 0.04–0.08em, color `rgba(0,0,0,.45–.5)`

### Shape & spacing
- Card border radius: 16–22px
- Button border radius: 14–18px (pill-ish, not fully round except icon buttons/avatars)
- Avatar/icon-button radius: 50% (circle) or 10–12px (squircle for icon tiles)
- Screen horizontal padding: 22–24px
- Card internal padding: ~15–22px
- Gaps between stacked cards: 10–14px

### Motion
- Button press: scale to 0.97–0.98 on active, ~120ms ease
- No other prescribed animation; keep transitions subtle (150ms ease) for color/background changes (toggles, tab switches, selection states)

---

## Screens / Views

### 1. Onboarding — Welcome
**Purpose:** First launch, sets tone, entry to signup or login.
**Layout:** Full-bleed dark (`#1a1a1a`) hero, content bottom-aligned. Decorative red circle bleeding off the top-right corner (`#d64530`, 260px circle, opacity .9, positioned off-canvas top-right ~-70px/-40px). Thin ring outline decoration mid-right.
**Components:**
- Kicker label "CRICKET S&C" — mono, 12px, letter-spacing .14em, color `#d64530`
- Headline "Train for the long game." — 44px/700/-.03em letter-spacing, white
- Subhead, 14px, `rgba(255,255,255,.7)`, max-width ~270px
- Primary button "Get started" — full-width, `#d64530` bg, white text, 18px radius, 17px padding, 600/15px
- Text link "Already have an account? Log in" — centered, 12.5px, underline on "Log in", `rgba(255,255,255,.55)` / white

### 2. Onboarding — Sign In
**Purpose:** Returning-user login.
**Layout:** Light background, back arrow top-left, centered vertical form.
**Components:**
- Kicker "WELCOME BACK" (red, mono, 12px)
- Headline "Log in to your training." 32px/700
- Two input-style cards (Email, Password) — white bg, 1.5px border (default `#e7e3db`, focus `#d64530`), 15px radius, label above value in mono 10px, blinking-caret indicator on focus
- "Forgot password?" right-aligned text, 12px
- Primary button "Log in →" — dark (`#1a1a1a`) bg, white text
- Divider "OR"
- Secondary button "Create a new account" — outlined, transparent bg

### 3. Onboarding — Steps (Role → Format/Level → Goals → Baseline → Summary)
**Purpose:** Personalizes the athlete's training model.
**Layout:** Shared chrome: back arrow + 5-segment progress bar (filled segments = `#d64530`, unfilled = `#e2ded5`) + step counter ("N / 5") at top. Scrollable content area. Sticky bottom CTA with gradient fade above it.

**Step 1 — Role:** Single-select list of 5 role cards (Batter, Seam bowler, Spin bowler, All-rounder, Wicket-keeper), each with name + one-line S&C rationale + radio-style selection indicator (filled circle w/ checkmark when selected). Selected card: red border + tinted bg (`#fdf3f1`).

**Step 2 — Format & Level:** Two sub-groups. "LEVEL" = 3 stacked rows (Club / State-First-class / International) with a mono hint (e.g. "full domestic season") right-aligned. "PRIMARY FORMAT" = 3-across card grid (T20 / ODI / Multi-day) each tagged with training implication (EXPLOSIVE / REPEAT EFFORT / DURABILITY).

**Step 3 — Goals:** Multi-select (max 3) pill/chip grid, 6 options (Pace & power, Sprint speed, Bowling endurance, Change of direction, Injury resilience, Core & trunk). Selected = red fill, white text, checkmark; unselected = white, dark text, "+" indicator. Helper text shows count and locks further selection at 3. CTA button disables (grey, "Pick a focus to continue") until ≥1 selected.

**Step 4 — Baseline (optional):** 3 stepper rows (CMJ height, 30m sprint, Yo-Yo IR1) — label+hint left, −/value/+ control right (dark minus button, red plus button, mono value with unit).

**Step 5 — Summary:** Checkmark badge + "You're all set" headline. Card recapping all choices (Role / Level·Format / Focus / Baseline) as label→value rows. Highlighted red card previewing first scheduled session. CTA "Enter the app →" links to the main athlete app.

### 4. Athlete — Home
**Purpose:** Daily landing screen; readiness + today's plan at a glance.
**Layout:** Header row: date (mono, small) + greeting (23px/600) on left; notification bell (white circle, red unread dot) + avatar (dark circle, initials) on right — both tappable.
**Components (top to bottom):**
- **Readiness card** (white, 22px radius): label "READINESS" + status pill (colored bg/text, e.g. green "▲ optimal" / amber "● moderate" / red "▼ low"), big number (62px) + note text, then a 3-column stat row (Sleep hrs, HRV ms, Soreness /10) separated by a top border. Entire card is tappable → opens Wellness Check-in.
- **Today's Session card** (red `#d64530` bg, white text, decorative translucent circle top-right): session type + duration (mono caps), title (22px/600), exercise preview line, and a white pill "Start →" + exercise count. Tappable → Session Overview.
- **Workload row** — two side-by-side cards: "WORKLOAD ACWR" (big number + horizontal safe-zone gauge with a dot marker + status text) and "BALLS · 7D" (big number + 7-bar mini histogram, most-recent bar highlighted red).

### 5. Athlete — Wellness Check-in
**Purpose:** Daily subjective readiness input; recomputes the Home readiness score.
**Layout:** Back arrow + date. Headline "How's the body?" Four question cards (Sleep quality, Muscle soreness, Energy, Mood), each a 1–5 tap-scale row (filled dark squares for selected-and-below, else light grey) with a hint label (e.g. "poor → great"). Live-updating "Projected readiness" card (big number, color-coded, note text) reacts instantly to taps. CTA "Set readiness →" commits and returns to Home with updated values.
**Scoring formula used in prototype:** `readiness = round(((sleep + energy + mood + (6 - soreness)) / 20) * 100)`. Bands: ≥80 optimal/green, ≥60 moderate/amber, else low/red.

### 6. Athlete — Session Overview
**Purpose:** Preview and enter today's/any workout.
**Layout:** Back to Home. Block/day label (red, mono), session title (30px/700), one-line coaching intent. Vertical list of exercise rows — each: numbered badge (green if all sets done, red if in-progress, neutral otherwise), name + scheme + tag (mono caps), and a status label ("✓ done" / "n/total" / set count). Tapping a row jumps into that exercise. Sticky CTA: "Begin session →" (or "Resume session →" once any set is logged).

### 7. Athlete — Active Exercise
**Purpose:** Log sets in real time during a workout.
**Layout:** Back to exercise list + live elapsed-time pill (mono, top right). Thin 6-segment progress strip (one per exercise in session; green = complete, red = current, grey = upcoming). Exercise tag/number (red, mono), name (27px/700), coaching cue.
- **"How to · technique" card** (dark, tappable) — muscles + tempo preview, opens the Exercise Detail sheet (see #8).
- **Set table** — header row (SET / TARGET / LOAD), then one row per set: number, target reps, load, and a tap-to-toggle circular checkbox. Tapping a set toggles complete/incomplete and (if turning on) auto-starts a 2:00 rest countdown. Next un-done row is highlighted (light red tint); done rows fade + green check.
- **Stat row** — "Sets done n/total" and a **live Rest timer** card (tap to start/stop a 2:00 countdown; turns red while counting).
- CTA: "Next exercise →" or, on the last exercise, "Finish session" / "Finish session ✓" once all sets logged.

### 8. Athlete — Exercise Detail (technique sheet)
**Purpose:** Coaching reference for the current exercise.
**Layout:** Full-screen overlay. Dark video-hero placeholder (236px, play-button glyph, decorative circles, close ✕ top-left) — represents an embedded technique video. Below: tag + name, a 2-up stat row (Target muscles / Tempo notation e.g. "3-0-1"), a green-tinted "Why it matters for cricket" callout (cricket-specific rationale — e.g. Nordic curl reduces hamstring injury risk for sprinting/bowling), a numbered **How to perform** step list (3–4 steps), and a **Common faults** list (red-tinted rows with ✕ icon). Sticky "Back to set" CTA.

### 9. Athlete — Session Complete
**Purpose:** Post-workout summary; captures subjective effort.
**Layout:** Green checkmark badge, "Session complete" headline. Stat card: Duration, Sets completed, Session RPE (8/10 in prototype — ideally an interactive 1–10 picker in production), and **sRPE training load** (RPE × minutes, shown in AU — arbitrary units, the standard sports-science load unit) in red mono. Green-tinted card shows the ACWR shift (e.g. "1.08 → 1.11 · still in the safe zone"). CTA "Done" → Home.

### 10. Athlete — Load tab
**Purpose:** Workload/injury-risk trends.
**Layout:** Header + "well managed" status pill. **ACWR trend card**: big current value, safe-zone note, an 8-week bar chart with a shaded safe-zone band (dashed lines) overlaid; bars colored by risk (greyscale normal, amber approaching, red over). **Acute (7d) vs Chronic (28d)** load pair (AU). **Bowling load** weekly bar chart (balls/week), most recent bar highlighted. **Wellness · 7 days** 4-up stat row (Sleep, HRV avg, Soreness, Readiness).

### 11. Athlete — Week tab (history)
**Purpose:** This week's training at a glance + medium-term trends.
**Layout:** Header with weekly AU total. **Selectable load histogram** — 7 tappable day columns (letter + date badge below each bar); bar height = relative load, today = dashed red outline, rest day = flat muted bar, selected day = red/dark highlight. **Selected-day detail card** below (dark or red or white depending on state) shows day name, tag, session name, and a coach-style note. **Performance · 6 weeks** section — 3 rows (CMJ height, 30m sprint, ACWR), each with current value, delta vs 6 weeks ago, and a small 6-bar sparkline.

### 12. Athlete — Profile
**Purpose:** Identity + long-term progress.
**Layout:** Full-screen overlay from tapping the Home avatar. Dark header (decorative red circle) with ✕ close, "⚙ Settings" link, avatar + name + role/squad. **Current Phase** card (e.g. "Pre-Season · Block 2 wk 3/4") + **Injury-free streak** card (dark, big day count, "▲ personal best"). **Personal bests** list — 4 rows (Trap-bar deadlift, CMJ, 30m sprint, Yo-Yo IR1), each with date set, value, delta, and a progress bar. **This season** stat card (sessions completed, total AU logged, avg weekly ACWR).

### 13. Athlete — Inbox
**Purpose:** Notifications: coach messages, alerts, reminders, achievements.
**Layout:** Back arrow, "Inbox" title, "Mark all read" action (mono, red; becomes "All read" once all read). List of notification cards, each: colored icon tile (by type — coach=dark, alert=green tint, session=red tint, PB=amber tint, load=blue-grey tint), title + relative timestamp, body text, and an unread red dot. Tapping a card marks it read (dot disappears, card background dims from white to `#f0eee9`).

### 14. Athlete — Settings
**Purpose:** Preferences and account.
**Layout:** Back to Profile. **Notifications** section — 4 toggle rows (Session reminders, Load & readiness alerts, Coach messages, Achievements) with iOS-style switches (red when on). **Units** — 2-option segmented card picker (Metric / Imperial) showing example units. **Connected devices** — Whoop / Garmin rows with connection status and Connect/Disconnect action. **Account** — email, squad, and a red "Log out" link (returns to onboarding).

### 15. Coach — Squad status
**Purpose:** Daily triage of the whole squad's readiness/risk.
**Layout:** Header "Squad status" + week label. **Filter chip row** — 4 tappable summary tiles (Squad total / Ready-green / Monitor-amber / Flagged-red counts); tapping filters the list below; active filter shows filled/tinted state.
**Player list** — sorted worst-risk-first (red → amber → green, then ascending readiness within tier). Each row: avatar-initials tile (color-coded by flag), name + role tag, a status note (e.g. "ACWR spike · high bowling load"), and readiness number + ACWR value on the right, with a colored left-border accent matching flag status. Tapping a row opens the **Player Detail sheet** (bottom sheet, dims background): avatar/name/role/status pill, 3-stat row (Readiness/ACWR/Balls 7d), a colored **Recommendation** callout specific to that athlete's situation, and "Close" / "Message athlete" buttons.

### 16. Coach — Message composer
**Purpose:** Direct message an athlete, informed by their risk status.
**Layout:** Full-screen overlay from "Message athlete." Header: back arrow, athlete avatar/name/status. Scrollable thread area showing an auto-generated "AUTO · LOAD ALERT" system bubble (context/rationale specific to the athlete's flag) and any sent message (right-aligned, red bubble). **Quick reply templates** — 3 chip options tailored to the athlete's flag tier (e.g. red → "Take today as recovery — no bowling"; green → "Green light — full session today"); tapping a template loads it into the input. Input row + circular send button (enabled/red once text present).

### 17. Coach — Week planner
**Purpose:** Plan/inspect the squad's week and who's doing what each day.
**Layout:** Tab-switch (Squad / Planner) at the bottom of the coach app. Header shows avg AU/athlete for the week. **7 day-cards**, each: weekday+date, divider, session name + context, a load bar (green/amber/red by % of a defined ceiling), the day's total load, and a flagged-athlete count (or "rest"/"all clear"). Today is outlined red. Tapping a day selects it (dark highlight) and populates the **roster list** below — who's training that day and any individually modified plan (e.g. "pulled," "tempo swap," "full").

---

## Interactions & Behavior summary
- All primary navigation is tap/click-driven, no gestures required (though swipe-to-go-back would be natural on native).
- Session logging: tapping a set toggles done/undone and auto-starts a 120s rest countdown (real countdown timer, updates every second); tapping the rest card again cancels it.
- Elapsed session time: a live-updating stopwatch starts on entering Session Overview or an exercise, stops on session completion.
- Wellness check-in recomputes a readiness score live from 4 sliders/tap-scales as described in Screen 5.
- Inbox/notification read-state and settings toggles are simple local boolean state (no animation beyond the toggle knob position).
- Coach quick-reply templates are content-driven off the athlete's current flag (red/amber/green) — recommend implementing as a lookup table keyed by risk tier, not per-athlete hardcoding.
- Squad list sort: primary key = risk tier rank (red < amber < green), secondary key = ascending readiness score (worst first).

## State Management (suggested)
- **Athlete app:** current screen/tab, selected exercise index, per-exercise per-set completion (array of booleans), session start timestamp, rest-timer remaining seconds + interval handle, wellness answers (4 ints 1–5) + derived readiness, week-selected-day index, inbox read-ids set, settings booleans, selected units, device connection booleans.
- **Onboarding:** current step index, selected role/level/format, selected goals (max-3 set), baseline numeric values, signin form focus/values.
- **Coach app:** active tab (squad/planner), squad filter, selected athlete index (drives detail sheet + composer), planner selected day index, composer draft text + sent message.
- **Cross-app:** in production, session completion should write to a shared data layer (sRPE load, updated ACWR) that both the athlete Load/Week views and the coach Squad/Planner views read from — the prototype hardcodes these as static/derived numbers per screen.

## Design Tokens
See "Design System" section above for the full color, type, radius, and spacing scale.

## Assets
No external image/icon assets — all icons in the prototype are either inline SVG (nav glyphs) or simple CSS shapes/emoji-free glyphs. The video-hero in Exercise Detail is a placeholder (no real asset) — production will need real technique video per exercise. No logo asset was designed; "CRICKET S&C" is set in type only.

## Data model note
Sample content (exercise names, athlete names, load numbers) in the prototype is illustrative, not real. A production build needs: an exercise library (name, tag, muscle groups, tempo, cue text, steps, faults, video URL), per-athlete daily wellness logs, per-session set logs, and a load-calculation service (sRPE, ACWR, acute/chronic rolling windows) — the prototype's numbers are just plausible static values for these.
