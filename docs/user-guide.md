# Bench Meter

**Measure. Train. Progress.**

Bench Meter is a mobile-friendly bench press training companion designed to help you build strength through structured programming, consistent workout logging, and manageable progression.

Rather than guessing what to lift each day or pushing every set to failure, follow prescribed weights, repetitions and effort targets, then record how the workout actually went.

## Getting started

### Install on iPhone or iPad

Bench Meter is a Progressive Web App (PWA). You can install it directly from your browser without visiting the App Store.

1. Open the deployed Bench Meter website in Safari.
2. Tap the Share button (the square with an upward arrow). Depending on your Safari layout, it may be inside the menu.
3. Scroll down and select **Add to Home Screen**.
4. Enable **Open as Web App** if offered.
5. Tap **Add**.
6. Launch Bench Meter from its new Home Screen icon.

### Install on Android

1. Open the deployed website in Chrome.
2. Tap the three-dot menu.
3. Select **Install app** or **Add to Home screen**, depending on your browser.
4. Confirm and launch from your home screen.

### Use on a computer

Open the deployed website in your browser. In supported browsers, you can also install it using the install icon in the address bar or the browser menu.

You do not need to install the app to use it. An internet connection is needed for the initial successful load; offline use is supported afterward.

## Choose your Bench Meter experience

Bench Meter offers two presentation modes within the same app:

- **Bench Meter Basic:** The original slate and sage interface, with a compact, straightforward workout dashboard.
- **Bench Meter Visual:** A high-contrast REDLINE-inspired white and red interface with athletic typography, barbell graphics, strength-club shields, goal progress, a prominent next-workout card and a segmented 12-week phase tracker.

Choose your mode during initial setup, or open **Settings → Appearance**, select Basic or Visual, and tap **Save configuration**. Existing users default to Basic. Your selection persists locally and is included in JSON backups. Both modes share the same programming, equipment settings, workout history, exports and offline support. Switching modes does not reset your plan or change prescribed loads.

Visual goal progress is based on your reported raw 1RM divided by your goal. Strength clubs reflect your current reported raw max, not assisted lifts or estimated maxes. Plan progress reflects logged sessions out of 24; partially completed sessions can count under the existing logging rules. The phase tracker distinguishes completed weeks from partially logged weeks. Recovery days are explicitly identified; there is no daily workout streak requirement.

Visual graphics use embedded SVG, CSS and bundled artwork with system font fallbacks, so no external image or font service is required.

## Your first workout

1. Review your starting bench press max and program settings.
2. Open **Home** to find your workout.
3. Review the prescribed weight, sets, repetitions and target RPE.
4. Warm up gradually before your working sets.
5. Check off each set you actually complete.
6. Enter the actual weight, repetitions and RPE (optional).
7. Rate discomfort in five areas: right shoulder, right elbow, left shoulder, left elbow and low back. Choose None, Mild, Moderate, Severe or Unknown for each area, and add session notes. Moderate or severe discomfort in any area triggers a conservative load reduction and a warning to pause aggravating pressing and seek assessment. An upward adjustment requires all five areas to be rated None. Older workouts retain their original ratings; newly tracked areas are shown as Not recorded.
8. Save the workout.

Do not check off sets you skipped or did not complete. Accurate records are more useful than perfect-looking records.

## Understanding your program

Bench Meter uses structured training blocks to develop strength while managing fatigue. The 12-week program contains 24 sessions across four phases: foundation (weeks 1–4), strength development (5–7), intensification (8–10), and peaking and retest preparation (11–12). The Program tab shows projected prescriptions for every upcoming session. Retesting is not an automatic workout; review readiness and update your max in Settings when appropriate.

A **training max** is a reference weight used to calculate training loads. It is not necessarily the same as your tested one-repetition maximum (1RM).

Future loads may adapt conservatively based on performance. Your reported max remains fixed unless reassessed and updated. Future prescriptions are projections, not guarantees; review them after a max retest or meaningful changes in performance.

### Optional bench variations

Enable board press or Sling Shot in Settings, and select your equipment. Both are disabled by default. The primary raw bench remains unchanged. Week 6 and 10 secondary sessions use board press, and week 8 uses Sling Shot when enabled and the last session has no discomfort in all five areas. Other secondary sessions remain paused bench. You can manually substitute enabled variations during weeks 5–10 before opening the logger.

| Variation | Reference range (% raw 1RM) | Starting prescription |
| --- | --- | --- |
| Board press | 80–95% | 3 × 3 @ 7 |
| Sling Shot | 85–100% | 3 × 2 @ 7 |

The app starts at the lower end, rounds to 5 lb and applies any negative load adjustment. The upper end is a reference, not a target to reach automatically. Equipment assistance varies; reduce load if effort exceeds the target. Use a competent spotter and safety arms. Advanced supramaximal overload is not automatically prescribed. Any non-None or missing discomfort rating in the latest session blocks overload substitutions. Stop aggravating pressing if pain occurs.

Variation performance is shown separately in Progress and equipment is recorded in History and exports. Assisted or partial-range sets cannot increase the raw training offset or contribute to the raw estimated max. Pain can still reduce the raw offset. Existing backups remain compatible.

### Reading a prescription

For example, **175 lb × 8 @ 7** means lift 175 pounds for eight repetitions, aiming for an RPE of 7. The number after the @ symbol is the effort target, not an additional repetition count.

### What is RPE?

**Rating of Perceived Exertion (RPE)** describes how hard a set feels. In strength training, it is commonly estimated using **Reps in Reserve (RIR)** — how many additional repetitions you believe you could complete with good form.

| RPE | Reps in reserve | How it feels |
| --- | --- | --- |
| 10 | 0 | Maximum effort |
| 9 | 1 | Very hard |
| 8 | 2 | Challenging |
| 7 | 3 | Moderate effort |
| 6 | About 4 | Comfortable effort |
| 5 or below | About 5 or more | Easy effort |

Lower RPE values are less precise. Half-point ratings, where supported, can describe effort between whole-number ratings.

**Example:** If your prescription is 175 lb × 8 @ 7, finish the eighth rep with approximately three good repetitions left in reserve.

- Could have done three more? Log RPE 7.
- Could have done only one more? Log RPE 9.
- Could have done no more? Log RPE 10.
- Could have done five or more? Log approximately RPE 5 or lower.

Record your actual effort, not the prescribed target. RPE is subjective and improves with practice. You do not need to train to failure to measure it.

### Why effort matters

Strength fluctuates with sleep, nutrition, stress and accumulated fatigue. RPE helps put your completed weights and repetitions into context. The objective is to apply enough training stimulus to improve while retaining the ability to recover.

## Navigating Bench Meter

| Tab | Purpose |
| --- | --- |
| Home | Find and log your workout. |
| Program | Review your training prescriptions. |
| Progress | Review your strength and training trends. |
| History | Review completed workout records. |
| Settings | Manage app settings and check for updates. |

## Your data and backups

Bench Meter is local-first. Training data is stored locally in your browser or installed web app, associated with the website origin. There is no cloud synchronization.

- **JSON export:** Use for backups and restoring your training state.
- **CSV export:** Use for analysis in a spreadsheet; it is not a full restore backup.

Export a JSON backup regularly, especially before switching devices, clearing browser data, or reinstalling. Keep it somewhere safe outside the app. Clearing website data or changing the hosting address may make existing records inaccessible. Do not assume your phone and computer share training history.

## App updates

Open **Settings → Check for updates** while connected to the internet. Follow any update prompts and reopen the app if necessary. Keep a current JSON backup before updating.

If installation or offline access is not working, verify that you are opening the deployed HTTPS website rather than a downloaded HTML file. Browser support and installation menus can vary.

## Training safely

Use appropriate warm-ups, good technique, and a spotter or properly adjusted safety arms when benching. Stop aggravating movements and do not push through sharp or worsening pain. Review pain and progression before continuing. Bench Meter is a training aid, not a medical assessment tool.

## Hosting and development

Bench Meter is a static PWA with no build step. Deploy the application folder to an HTTPS static host such as GitHub Pages.

For GitHub Pages, configure the repository's Pages settings to publish the branch and folder containing the application, then use the published HTTPS URL to access and install it.

For local desktop testing, run the following from the application directory:

```sh
python -m http.server 8000
```

Open http://localhost:8000 in your browser. Localhost is useful for development; use the deployed HTTPS address for installation on your phone.

## REDLINE visual artwork (v1.3.1)

Visual mode uses a locally bundled photographic hero at `assets/redline-hero.webp` (recommended 1200 × 600, no embedded text). Keep this file in the assets directory: it is required by the offline precache. The goal remains dynamic. Visual mode hides the header logo, uses inline navigation icons and refined strength shields; Basic mode and the installed app icon remain unchanged. The artwork is cached for offline use after a successful service worker installation. No external image service is required.
