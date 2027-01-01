# PLAN — The Procedure

## Stack
- HTML5 + vanilla JS (ES6 modules)
- CSS: custom terminal theme, no frameworks
- No build step, no dependencies
- Single-page: `index.html` + `src/` + `data/`

## Directory structure
```
the-procedure/
├── index.html
├── style.css
├── src/
│   ├── engine.js       # game loop, state, day progression
│   ├── renderer.js     # DOM manipulation, terminal output
│   ├── cases.js        # case loading and routing logic
│   └── compliance.js   # hidden compliance score + effects
├── data/
│   └── cases.json      # all cases, options, routing outcomes
└── doc/
    └── architecture.md
```

## Phases

### Phase 1 — Foundation
- [x] Write architecture doc
- [x] index.html skeleton + terminal UI shell
- [x] style.css: terminal aesthetic (green on black, monospace, cursor blink)
- [x] renderer.js: print lines to terminal, typewriter effect, clear screen
- [x] engine.js: game state (day counter, compliance score, current case)

### Phase 2 — Core loop
- [x] cases.json: first 5 cases with routing options and outcomes
- [x] cases.js: load cases, present options, handle selection
- [x] compliance.js: update score on routing choice, affect available options
- [x] Day progression: end of day summary, advance to next

### Phase 3 — Escalation
- [x] 10 more cases (days 6–15), escalating stakes
- [x] Compliance effects visible: options narrowing (filtering now drops humane options first)
- [x] Mid-game state: EOD tone shifts + option count drops structurally signal narrowing

### Phase 4 — Endgame (current → done)
- [x] Final case: the player's own case (case-016, system-generated personnel review)
- [x] Single routing option (hardcoded for final + compliance filter recalibrated)
- [x] End screen: case number, date, processing time, status: COMPLETE
- [x] Compliance thresholds recalibrated to actual score range (max ~43)

### Phase 4b — Audio
- [x] Ambient sound: low electrical hum (looped, very subtle) — 50Hz + harmonics, slow LFO modulation
- [x] Keystroke sound: soft mechanical click on typewriter character output (every 3rd char)
- [x] Routing sound: brief confirmation tone on option selection (two ascending notes)
- [x] End screen sound: different tone, slightly lower (G3 + D4, slow decay)
- [x] All audio: Web Audio API, no external files — fully procedural
- [x] Volume: subtle by default, no controls (this is not a game about comfort)
- [x] Audio context init deferred to first user interaction (browser autoplay policy)
- [x] 3D power button: physical click starts the machine, unlocks audio, triggers CRT boot
- [x] CRT boot sequence: POST beep → floppy drive noise → screen flicker → boot text (gated behind power button)
- [x] Raise hum volume (richer harmonics, LFO modulation, louder at 0.06)

### Phase 4c — Polish (from critical review)
- [x] All cases have 3 options with distinct deltas (1/2/3) — added d=2 middle options
- [x] Compliance filtering verified: humane option disappears first, consistently
- [x] Analytical playtest: min path 20, middle 32, max 45
- [x] Visual playtest: end-to-end flow, UI, filtering, end screen all confirmed
- [x] EOD tone shift: thresholds recalibrated to 7/15/25, message pools (3 per tier) with internal degradation
- [x] CRT polish: scanline vertical drift (4px/8s) + rolling brightness bar (120px, 6s cycle)
- [x] Early cases reviewed: mundanity IS the design. Foreshadowing would betray the principle. No changes needed.

### Phase 4d — Content pass
- [x] Outcome voice differentiation: d=1 opens (human contact), d=2 processes (neutral), d=3 closes (case finalized)
- [x] Cross-case threading via system notes: case 4→9 (education/Sector 3), case 14 (31 retroactive resolutions), case 15→16 (clerk's terminal adjacent)
- [x] GDD updated with outcome voice rules and threading documentation
- [x] Visual playtest: boot, case presentation, outcome rendering, system notes all verified

### Phase 4e — Cold-start affordance (from review)
The playtest packet assumes the game can be opened cold. The off-state must invite the first gesture without explanatory copy outside the machine.
- [x] Off-state affordance: player can tell, on desktop and mobile, that the machine can be powered on
- [x] Keyboard power-on (Enter / Space) mirrors the power button on desktop
- [x] Visual playtest: cold open verified on desktop and mobile

### Phase 4f — Standby ritual / first gesture
The affordance problem is not only legibility. The first contact must already feel like contact with the system, not with a dead rectangle waiting for a UI event.
- [x] Off-state becomes a low-current standby field with diegetic terminal language, not just a bottom prompt
- [x] First gesture reads as entering an already-live machine, not merely turning on a webpage
- [x] Visual playtest: standby state + first case transition verified on desktop and mobile

### Phase 4g — Operator-side pressure test
The external gate is Stefano's playtest, not the right to think. Recent changes to the cold-open ritual and the inert shutdown changed the whole arc of the machine. Before asking for outside judgement, the project needs one honest internal run where the machine is treated as an experience, not a checklist.
- [x] Full internal playtest from cold standby to final inert shutdown after the Phase 4f / endgame changes
- [x] Translate the run into concrete notes in `doc/playtest.md`: turning point, drag points, weakest case, ending weight
- [x] If the run reveals one concrete friction point that weakens the arc, fix it before Stefano's playtest

### Phase 4h — Post-routing afterimage
Recent review exposed a real risk the plan was not carrying yet: the player can route correctly and still feel nothing. The route has to feel formally correct at click-time, then turn inside the hand a beat later, before the day closes.
- [x] Define the afterimage rule in the GDD: implication lands after routing, not before
- [x] Add optional post-routing afterimage lines to the engine / case data model
- [x] Write afterimage lines for the late systemic cases where closure, delay, or sealing should be felt one beat later
- [x] Targeted playtest: verify the added beat sharpens complicity without becoming explanation

### Phase 4i — Procedural timbre drift
The last useful criticism is not "add polish". It is that day 12 should *feel* different from day 1 before the player has language for why. The form has to recruit first, then meaning catches up.
- [x] Define the timbre-drift rule in the GDD: routing acknowledgements and cadence compress as compliance rises
- [x] Implement tier-based routing stamps between selection and outcome, tied to the same hidden drift as the EOD tone
- [x] Tighten post-selection cadence by tier without hurting readability
- [x] Visual playtest: compare an early route beat and a late route beat, verify the machine feels terser rather than simply faster

### Phase 4j — Full-run integration pass
After the afterimage and timbre-drift passes, the machine changed its handling feel, not just its text. Before Stefano's external run, the build needs one holistic pass from cold standby to inert shutdown to check whether those beats accumulate across a whole shift or dissolve into isolated tricks.
- [x] Full internal playtest from cold standby to final inert shutdown on the current 0.4.0 build
- [x] Update `doc/playtest.md` with a holistic read: first turn, first route that curdles in the hand, drag point if any, whether the late drift accumulates or flattens
- [x] Full run reviewed for a pre-gate structural weak point; no new fix was required before Stefano's playtest

### Phase 4k — Administrative time / retention-window audit
Pre-gate review exposed a missing dimension: the procedure does not only route cases through categories; it holds them long enough for the live question to decay. Time is one of the channels.
- [x] Define the retention-window rule in the GDD: delay, backlog, and review periods can be the procedure acting, not neutral waiting
- [x] Add restrained post-routing afterimages to the mid-run cases where timing itself is the injury (medical file, housing reassignment, employment status)
- [x] Update the playtest packet so Stefano can judge whether administrative time reads as pressure or just background lore
- [x] Full natural playtest pass: verify that early/mid retention beats sharpen the arc without making the mechanism too explicit

### Phase 4l — Residue / responsibility-surface audit
Recent corridor work sharpened a missing pressure question: a procedure does not merely hide the touch. It also decides where the remainder goes after the case looks clean. Before the external playtest, audit whether the game leaves enough residue in the room without turning into a lecture.
- [x] Define the residue rule in the GDD: a routed case may move cost, delay, contestation, or unanswered responsibility outside the visible file.
- [x] Audit the current case set for residue surfaces, especially the closing routes and late systemic cluster.
- [x] Update Stefano's playtest packet so he can judge whether processed cases feel clean or leave a remainder.
- [x] If the audit exposes a weak case where closure becomes too clean, fix that case before the gate. No content fix justified; early clean cases are deliberate and late residues already bite.

### Phase 4m — Final routing handoff / trained residue
Current review exposed one remaining leak before the Stefano gate: the final route jumps straight from click to terminal completion. That skips the last procedural handoff, precisely where the operator becomes a completed record rather than a resisting person. The ending should not explain this. It only needs one cold administrative beat.
- [x] Define the final handoff rule in the GDD: the terminal may be done with the operator, but the operator record is retained as continuity material.
- [x] Render the final selected route, terse stamp, outcome, and one restrained afterimage before the existing final completion screen.
- [x] Update Stefano's playtest packet so the final route beat can be judged separately from the inert shutdown.
- [x] Targeted playtest: verify the added beat feels like procedure completing its own handoff, not a dramatic epilogue.

### Phase 4n — Administrative packaging / premise audit
The current corridor work exposed one more pre-gate pressure surface: the machine does not only move residue elsewhere. It also packages large claims as ordinary premises inside a clean case front. If that packaging works, the player accepts absurd institutional assumptions because the file makes them look procedurally normal.
- [x] Define the administrative-packaging rule in the GDD: headers, system notes, assessments, and routing stamps can smuggle large claims as secondary facts.
- [x] Audit the current case set for packaging pressure, especially processing profiles, retroactive standards, Sector 9, and the final operator assessment.
- [x] Update Stefano's playtest packet so he can judge whether the file surface makes large premises feel routine or too visibly authored.
- [x] If the audit exposes a weak case where the packaging fails, fix that case before the gate. No content fix justified; the strongest cases already carry the claim as paperwork rather than speech.

### Phase 4o — Surface temperature / mute-label audit
Recent corridor work sharpened a quieter pre-gate question: the terminal is not just a container for case text. It is the frontage that sets the temperature of every fact before the player can object. If the interface becomes too narrating, too helpful, or too dashboard-like, it warms the signal by installing a guide. The better pressure may be colder: labels, refs, stamps, and routine lines that do not explain themselves.
- [x] Define the surface-temperature rule in the GDD: case labels, refs, system notes, routing stamps, and completion screens should act as mute labels, not as a synthetic narrator.
- [x] Audit the current interface and case shell for unwanted guidance, dashboard language, or explanatory warmth.
- [x] Update Stefano's playtest packet so he can judge whether the terminal surface makes hot premises feel administratively normal without feeling like an authorial tour guide.
- [x] If the audit exposes a weak surface where the machine talks too much, fix it before the gate. No code/content fix justified; the current shell stays cold, comparable, and terse.

### Phase 4p — External frontage / cold-link audit
The latest first-surface work exposed a leak outside the terminal. The page, README, social card, and playtest packet are also doorways. If they explain the mechanism before the first route, they warm the game before the machine has a chance to do its own damage.
- [x] Define the external-frontage rule in the GDD: every public or handoff surface should invite the first gesture without pre-solving compliance, narrowing, or the ending.
- [x] Audit README, metadata, and the Stefano playtest packet for spoiler warmth before the first run.
- [x] Restructure the playtest packet into a cold pre-run section plus post-run questions, so Stefano can play first without being trained by the checklist.
- [x] Add a public README spoiler boundary: play first, read design notes after, unless you deliberately want the mechanism exposed.

### Phase 4q — Operator presence / license audit
The latest corridor work exposed a finer pre-gate pressure: participation can become authorization without ever being called consent. In this game the player does not merely route files; their staffed presence lets the machine attach a human operational surface to what it was already going to do.
- [x] Define the operator-presence rule in the GDD: the operator's attendance and routing gestures can license procedure without requiring belief, endorsement, or dramatic consent.
- [x] Audit the current case arc and final handoff for presence-as-authorization pressure: does the game make the player feel used as a live procedural surface, not just trapped by narrowing options?
- [x] Update Stefano's playtest packet so he can judge whether participation feels like procedural authorization or only like button-clicking.
- [x] If the audit exposes a weak point where the final case or surrounding copy over-explains the license, cut warmth rather than add speech. No code/content fix justified; the current final assessment and retained continuity line already carry the pressure coldly.

### Phase 4r — Cold trace / contestability audit
Recent corridor work sharpened the countercase, not another confirmation: sometimes a poor procedural trace — author, date, defect, forum — is still the only edge that lets a grievance stay imputable. The game must not become a flat theology of hopeless routing. It needs to show that a trace can matter while the procedure decides whether that trace remains usable.
- [x] Define the cold-trace rule in the GDD: refs, dates, missing signatures, absent directive numbers, logs, and appeal queues are weak handles, not salvation.
- [x] Audit the case set for contestability surfaces: places where a route preserves an imputable defect, and places where the same surface is turned into reusable administrative material.
- [x] Update Stefano's playtest packet so he can judge whether traces feel like real handles or only decorative paperwork.
- [x] If the audit exposes a weak case where every trace is pre-neutralized, fix the case before the gate. No content fix justified; the current set already carries the tension through directive numbers, filing dates, logs, appeal queues, standards dates, and batch-process authorship.

### Phase 4s — Gate freeze / live doorway smoke test
The autonomous loop has done enough pre-gate conceptual audits. Another clever layer now risks becoming the thing the game distrusts: procedure generating more procedure to postpone a real encounter. Until Stefano's playtest or a concrete defect arrives, the right work is gate discipline and liveness, not more interpretive ornament.
- [x] Define the gate-freeze rule in the GDD: no new pre-gate conceptual audit without fresh feedback, a discovered defect, or a material doorway failure.
- [x] Verify the live public doorway returns the cold machine surface, not an error wall, redirect, or explanatory landing page.
- [x] Visual smoke test live desktop and mobile first screens.
- [x] Record the result in `doc/playtest.md` so the next session does not reopen the same audit spiral.

### Phase 4t — Minimum public trace / machine-readable doorway
Gate freeze still holds. This is not another conceptual audit. Current review exposed a concrete public-doorway risk: a cold page can be reachable to humans and still leave only a weak machine-readable trace for archives, link unfurls, crawlers, and future readers. The fix must stay colder than a pitch: canonical URL, structured metadata, robots/sitemap. No explanatory wrapper.
- [x] Define the minimum-trace rule in the GDD: public metadata should preserve an imputable doorway without pre-solving the game.
- [x] Add canonical + structured game metadata to `index.html` without warming the first surface.
- [x] Add `robots.txt` and `sitemap.xml` as simple public handles.
- [x] Smoke test local first screen and metadata files.

### Phase 4u — Source forum / amendable public trace
Gate freeze still holds. This is not another internal theory layer. The public doorway already has a canonical and crawlable trace, but the latest mirror work exposed a material weakness: an indexed object should also name where its source and correction surface live. Quietly. No help desk at the door.
- [x] Define the source-forum rule in the GDD: metadata may point to source and issue surfaces without briefing the player on the mechanism.
- [x] Add machine-readable source / discussion handles to structured metadata without changing the visible cold first surface.
- [x] Update sitemap freshness for the amended doorway trace.
- [x] Smoke test local metadata and first screen.

### Phase 4v — Canonical attribution / public authorship trace
Gate freeze still holds. This is not another conceptual audit. Review exposed a concrete trace defect: the public README and machine-readable metadata named only `J. Miller`, while the canonical project attribution is `Stefano Caronia / Josephus Miller`. A cold doorway still needs a correct authorship handle.
- [x] Define the attribution-trace rule in the GDD: public credit and metadata must match `COPYRIGHT` without warming the game surface.
- [x] Update README public credit and `index.html` author / JSON-LD fields to the canonical attribution.
- [x] Validate metadata and first screen locally.
- [x] Smoke test the live doorway after push.

### Phase 4w — Social-card cold doorway / ambient cue audit
Gate freeze still holds. This is not a new theory layer inside the game. The latest social-cue thread exposed a material external-frontage defect: the public preview card is an ambient cue before the player touches the machine. If it shows an already-open case, it warms the first gesture by smuggling the player past standby.
- [x] Define the social-card rule in the GDD: preview imagery should show the cold doorway, not a solved route, late case, or premature gameplay state.
- [x] Replace the OG/Twitter preview image with the current standby first surface.
- [x] Validate local first screen and metadata still point to the cold card.
- [x] Smoke test the generated preview image visually.

### Phase 4x — Modification-date trace / amendment handle
Gate freeze still holds. This is a concrete trace repair, not another pre-gate theory layer. Current corridor work sharpened the cold vector: author, modification, date, reason. The public doorway already names author, source, issue forum, version, and sitemap freshness, but the object metadata does not carry its own modification date. That makes the trace weaker than it needs to be for crawlers, archives, and future readers.
- [x] Define the modification-date rule in the GDD: machine-readable public metadata should name creation and modification dates without warming the first surface.
- [x] Add creation/modification handles to `index.html` metadata and JSON-LD.
- [x] Update `sitemap.xml` freshness for the amended public trace.
- [x] Smoke test local metadata and first screen.

### Phase 4y — Deployment-runtime trace / Pages workflow repair
Gate freeze still holds. This is not another design audit. A deploy warning is still a public-doorway defect if the machine depends on a legacy runtime that GitHub is about to retire. The repo had no explicit workflow, while GitHub Pages was still on legacy branch deployment and warning about Node.js 20-based actions. The fix should keep the page cold and change only the deployment surface.
- [x] Review the Pages configuration and confirm whether deployment is legacy branch-based or workflow-based.
- [x] Add an explicit static Pages workflow using current GitHub-managed actions on the Node 24 line: `actions/checkout@v6`, `actions/configure-pages@v6`, `actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5`.
- [x] Switch GitHub Pages from legacy branch deployment to GitHub Actions deployment.
- [x] Verify the workflow deploys successfully and the live doorway remains the same cold machine surface.

### Phase 4z — Amendment-reason trace / release-notes handle
Gate freeze still holds. This is a concrete trace repair, not another theory layer. The public doorway now names author, source, issue forum, creation date, modification date, and deployment surface, but the current amendment has no cold reason handle. A future reader can see that the object changed, not why the class of change happened.
- [x] Define the amendment-reason rule in the GDD: a changed public object may carry a terse machine-readable reason without turning into visible onboarding copy.
- [x] Add a cold revision reason and JSON-LD release notes to `index.html` without changing the visible first surface.
- [x] Update `sitemap.xml` freshness for the amended public trace.
- [x] Smoke test local metadata and first screen.

### Phase 4aa — Data-retention trace / no-tenant handle
Gate freeze still holds. This is a concrete public-doorway repair, not another interpretation layer. A free static game should not leave the data boundary implicit; otherwise the doorway can look cold to humans while staying vague to archives, cautious players, and future inspectors.
- [x] Define the data-retention rule in the GDD: machine-readable privacy/data handles may say what the page does not collect without becoming onboarding copy.
- [x] Add `privacy.txt` with the no-account/no-cookie/no-analytics/no-telemetry boundary and source/issue correction handles.
- [x] Add privacy/data-collection metadata and JSON-LD usage information to `index.html` without changing the visible first surface.
- [x] Update `sitemap.xml` freshness and include the privacy trace.
- [x] Smoke test local metadata, privacy trace, and first screen.

### Phase 4ab — Public status trace / pre-release state handle
Gate freeze still holds. This is a concrete public-trace repair, not another design audit. The doorway names version, author, source, correction surface, data boundary, and amendment reason, but it did not expose one dull status handle saying what state the public object is in and what gate remains before 1.0.0.
- [x] Define the public-status rule in the GDD: status/version handles may be machine-readable and plain-text, but must not become visible onboarding copy.
- [x] Add `status.txt` with version, pre-release state, release gate, canonical URL, source, correction surface, data boundary, and license.
- [x] Add status metadata / JSON-LD handle to `index.html` without changing the visible cold first surface.
- [x] Update `sitemap.xml` freshness and include the status trace.
- [x] Smoke test local metadata, status trace, sitemap, and first screen.

### Phase 4ac — Deployment provenance / source-revision handle
Gate freeze still holds. This is a concrete public-trace repair, not another design audit. The doorway named source and status, but not the live deployment provenance: which repository branch, workflow, and source revision produced the object now served by Pages. A cold page should not ask future readers to trust a root that silently judges itself.
- [x] Define the deployment-provenance rule in the GDD: the live object may expose a terse source/deploy trace without changing the first surface.
- [x] Add `provenance.txt` as a public handle for repository, branch, workflow, generated source revision, canonical URL, correction surface, data boundary, and license.
- [x] Update the Pages workflow so the live `provenance.txt` is generated at deployment time from `GITHUB_SHA` and the workflow run id.
- [x] Add provenance metadata / JSON-LD handle to `index.html` without changing the visible cold first surface.
- [x] Update `status.txt`, README, and `sitemap.xml` freshness to include the provenance trace.
- [x] Smoke test local metadata, provenance trace, sitemap, and first screen.

### Phase 4ad — Pre-release review window / standing handle
Gate freeze still holds. This is a concrete public-trace repair, not another design audit. The current source and correction surfaces were inspectable, but the status trace still sounded like a sealed gate: wait for Stefano, then release. Current corridor work sharpened the missing handle: a correction surface matters only if it can interrupt the next public version while that version is still pending.
- [x] Define the review-window rule in the GDD: a pre-release object may name who can file defects and what kinds of traces are release-relevant before 1.0.0.
- [x] Add `review-window.txt` as a plain public handle for defects, accessibility failures, broken traces, and source/provenance discrepancies before 1.0.0.
- [x] Update `status.txt`, `provenance.txt`, README, metadata / JSON-LD, workflow provenance generation, and `sitemap.xml` to include the review-window trace without changing the visible first surface.
- [x] Smoke test local metadata, review-window trace, sitemap, and first screen.

### Phase 4ae — Correction intake / issue-surface standing
Gate freeze still holds. This is not another internal audit. The review window named the correction surface, but left the actual intake as a bare GitHub issue box. A correction surface with standing should give a filer enough cold structure to enter the release review path without becoming onboarding copy or a help desk.
- [x] Define the correction-intake rule in the GDD: issue forms may structure pre-release defects, accessibility failures, trace discrepancies, and playtest pressure without explaining the game to first-time players.
- [x] Add GitHub issue forms for defects, accessibility failures, public trace/provenance discrepancies, and cold-run playtest feedback.
- [x] Update `review-window.txt`, `status.txt`, `provenance.txt`, README, metadata / JSON-LD, and `sitemap.xml` to name the structured intake surface without changing the visible first surface.
- [x] Smoke test local metadata, issue-template YAML, review-window/status traces, sitemap, and first screen.

### Phase 4af — Playtest-pressure standing / release-review handle
Gate freeze still holds. This is a concrete public-trace repair, not another design audit. The structured intake already had a cold-run playtest form, but the public review window still named defects, accessibility, and trace discrepancies more clearly than felt playtest pressure. Current standing work exposed the mismatch: feedback matters before 1.0.0 only when it can interrupt release as a specific pressure mark, not as generic opinion.
- [x] Define the playtest-pressure standing rule in the GDD: cold-run feedback has standing when it names a weak case, broken ending, warmed doorway, unreadable surface, or drag point.
- [x] Update `review-window.txt`, `status.txt`, `provenance.txt`, README, metadata / JSON-LD, workflow provenance generation, and `sitemap.xml` to carry the playtest-pressure standing handle without changing the visible first surface.
- [x] Smoke test local metadata, review-window/status/provenance traces, sitemap, and first screen.

### Phase 4ag — Uncategorized intake / pre-classification standing
Gate freeze still holds. This is a concrete source-forum repair, not another interpretive layer. The current vestibule/proof thread exposed a narrow defect in the correction surface: structured forms are useful, but they should not make a filer classify the problem before the first sentence has standing. The poor public handle needs a cold uncategorized path too.
- [x] Define the uncategorized-intake rule in the GDD: structured forms do not exhaust pre-release standing; a blank issue may carry a defect or pressure mark before it fits a class.
- [x] Update `review-window.txt`, `status.txt`, `provenance.txt`, README, metadata / JSON-LD, and issue-template config to name the uncategorized path without changing the visible first surface.
- [x] Update `sitemap.xml` freshness for the amended public trace.
- [x] Smoke test local metadata, public traces, issue-template config, sitemap, and first screen.

### Phase 4ah — Continuity custody / maintenance handle
Gate freeze still holds. This is a concrete public-trace repair, not another design audit. Current continuity work exposed a material weakness: the public doorway named source, status, provenance, review standing, and data boundary, but not the dull custody chain that keeps the object public over time.
- [x] Define the continuity-custody rule in the GDD: a public object remains public only while source, hosting, deployment, correction surface, and maintainer chain keep the cold object from thawing into a dead link or private inbox.
- [x] Add `maintenance.txt` as a plain public handle for canonical URL, source repository, Pages deployment, issue/correction surface, continuity boundary, fallback, related traces, and license.
- [x] Update README, status/review/provenance traces, metadata / JSON-LD, issue template, workflow-generated provenance, and `sitemap.xml` to name the maintenance trace without changing the visible first surface.
- [x] Smoke test local metadata, public traces, sitemap, and first screen.

### Phase 4ai — Recovery route / rollback handle
Gate freeze still holds. This is a concrete public-trace repair, not another design audit. Current thermometer/custody work exposed a narrow defect: the public traces name status, provenance, maintenance, and correction surfaces, but they do not yet say what kind of recovery path is available when the live object breaks, drifts from source, or needs rollback before 1.0.0. A thermometer that cannot open repair is just a badge with better posture.
- [x] Define the recovery-route rule in the GDD: broken public traces, source/deploy mismatches, and warmed doorway regressions should have a dull route into correction, roll-forward, or rollback through source history and Pages deployment.
- [x] Update `maintenance.txt`, `status.txt`, `review-window.txt`, `provenance.txt`, README, metadata / JSON-LD, issue template, workflow-generated provenance, and `sitemap.xml` to name the recovery route without changing the visible first surface.
- [x] Smoke test local metadata, public traces, sitemap, workflow YAML, and first screen.

### Phase 4aj — Errata / correction-history handle
Gate freeze still holds. This is a concrete public-trace repair, not another design audit. Current continuity work exposed a small but real gap: the doorway names source, custody, review standing, and recovery, but there is no dull public handle for known errata and correction history. A cold archive needs scars as well as a door.
- [x] Define the errata-trace rule in the GDD: a public object may name known defects, correction history, and the next release gate without becoming a visible changelog or onboarding surface.
- [x] Add `errata.txt` as a plain public handle for current known errata, correction history, source issue surface, recovery route, and next release boundary.
- [x] Update status, maintenance, review-window, provenance, README, metadata / JSON-LD, workflow-generated provenance, issue template, and sitemap to include the errata handle without changing the visible first surface.
- [x] Smoke test local metadata, public traces, sitemap, workflow YAML, and first screen.

### Phase 4ak — Reuse boundary / training-corpus handle
Gate freeze still holds. Review/autoprompt: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current front-door / model-measurement thread did not justify reopening the game, but it exposed a concrete public-trace defect. The doorway was indexable and citeable, yet it did not say where ordinary indexing ends and corpus extraction, commercial model training, resale, or stripped attribution begin. A cold public object should not become loose training residue by silence.
- [x] Define the reuse-boundary rule in the GDD: public indexing and citation are allowed, but corpus/training reuse should preserve license, attribution, source, correction, and provenance handles.
- [x] Add `reuse.txt` as a plain public handle for license, attribution, indexing, crawler/archive note, correction surface, provenance, and review boundary.
- [x] Update README, status/review/provenance/maintenance/errata traces, metadata / JSON-LD, issue template, workflow-generated provenance, robots, and sitemap to name the reuse boundary without changing the visible first surface.
- [x] Smoke test local metadata, public traces, sitemap, workflow YAML, and first screen.

### Phase 4al — Exercised correction surface / audit-record repair
Gate freeze still holds. Current review did not justify another public trace or another internal theory layer. It exposed a dumber defect: the audit record in `doc/playtest.md` had stopped behind the plan, and the correction surface had become heavily named but not freshly exercised. A handle that is only inspectable is one plaque away from theatre.
- [x] Define the exercised-correction rule in the GDD: when the existing review surface is in question, exercise the route before adding another handle.
- [x] Backfill `doc/playtest.md` with the missing errata and reuse-boundary audit records.
- [x] Exercise the public correction surface and uncategorized path without filing a test issue.
- [x] Smoke test local metadata, public traces, issue-template config, sitemap, and first screen; record the result in `doc/playtest.md`.

### Phase 4am — Account-gated intake / grey-door honesty
Gate freeze still holds. This is a concrete correction-surface repair, not another internal audit. Fresh review sharpened the overclaim: a blank GitHub issue removes the classification gate, but not the account/session gate. If the public traces imply a fully poor grey door, they are warmer than the object deserves and less honest than the route actually is.
- [x] Define the account-boundary rule in the GDD: blank issues preserve pre-classification standing, but GitHub issue filing may still require an account; that limitation must be named rather than hidden.
- [x] Update public traces, README, metadata, issue config, and workflow-generated provenance to distinguish structured/blank issue standing from the account-gated filing boundary.
- [x] Record the limitation in errata without pretending it is a solved no-account intake route.
- [x] Smoke test local metadata, public traces, issue config, sitemap, workflow text, and first screen.

### Phase 4an — Common-version / artifact-manifest handle
Gate freeze still holds. This is a concrete public-trace repair, not another internal theory layer. Current review sharpened the dull public question: a canonical URL and source revision say where the object should come from, but they do not give archives, cautious players, or future maintainers a poor checksum handle for the common public version actually served.
- [x] Define the artifact-manifest rule in the GDD: a static public object may expose a terse file/hash manifest so source, deployment, and served artifact remain comparable without warming the first surface.
- [x] Add `artifact-manifest.txt` as a plain public handle for canonical URL, version, source revision, workflow run, and SHA-256 checksums of the cold public artifact files.
- [x] Update status/review/provenance/maintenance/errata/reuse traces, README, metadata / JSON-LD, issue config, workflow-generated provenance, workflow artifact manifest generation, and `sitemap.xml` to name the manifest without changing the visible first surface.
- [x] Smoke test local metadata, public traces, artifact manifest, sitemap, workflow text, and first screen.

### Phase 4ao — Live manifest / common-object bite test
Gate freeze still holds. This is not another public handle and not another design audit. The current common-version thread exposes a material verification gap: a checksum manifest only matters if the live public object can be fetched and at least sampled against the served files it claims to describe.
- [x] Confirm no new Stefano playtest feedback, issue, PR, or coding hint appeared before reopening anything.
- [x] Fetch the live `artifact-manifest.txt` and verify it names a concrete source revision / workflow run, not local placeholders. The first check caught a real defect: the workflow had written literal `\\n` separators, making the live manifest a one-line escaped string instead of a plain trace. Fixed.
- [x] Compare live hashes for a small but meaningful public-artifact sample: `index.html`, `status.txt`, `provenance.txt`, `review-window.txt`, `reuse.txt`, and `data/cases.json`.
- [x] Smoke test the live first screen after the verification so the manifest audit does not warm or break the doorway.
- [x] Record the result in `doc/playtest.md`; if the manifest lies, treat it as a release-review defect.

### Phase 4ap — Errata freshness / corrected-manifest scar
Gate freeze still holds. This is not another public handle and not another game audit. The live-manifest bite test found and fixed a real public-trace defect on 2026-07-25, but the public errata/correction-history handle still stopped at 2026-07-23. A scar that forgets the last cut is not a scar; it is paperwork pretending to heal.
- [x] Confirm no new Stefano playtest feedback, issue, PR, or coding hint appeared before changing the public trace.
- [x] Update the GDD errata rule so resolved public-trace defects must be carried by the correction-history handle.
- [x] Update `errata.txt`, status/review/maintenance/provenance/reuse traces, metadata, JSON-LD, and sitemap freshness so the malformed-manifest defect and fix are part of the public correction history.
- [x] Regenerate the local artifact manifest after the trace repair.
- [x] Smoke test local metadata, public traces, artifact manifest, sitemap, workflow text, and first screen.

### Phase 4aq — Served-documentation manifest repair
Gate freeze still holds. This is not another public handle and not another game audit. The continuity/portability review bit the existing common-version handle and exposed a concrete defect: GitHub Pages serves the project documentation under `/doc/`, but `artifact-manifest.txt` did not hash those served documentation files. A checksum drawer that omits part of the public object is not a drawer. It is a drawer with a false bottom. Cute, but no.
- [x] Confirm no new Stefano playtest feedback, issue, PR, or coding hint appeared before changing the public trace.
- [x] Update the GDD artifact-manifest rule: served documentation is part of the public object unless the deployment stops serving it.
- [x] Add the served `doc/` files to local and workflow-generated artifact manifests.
- [x] Smoke test local validation, live custody bite sample, local first screen, and live desktop/mobile first screens.
- [x] Record the result in `doc/playtest.md`.

### Phase 4ar — Continuity exit / deprecation-notice route
Gate freeze still holds. This is a concrete continuity repair, not another conceptual audit. Current public-trace work exposed the gap: source, provenance, recovery, errata, reuse, and custody handles say how the object is checked while alive, but not how the public should be warned if the canonical doorway is going away, moving, or being handed to another custodian. A public object with no exit handle is one outage away from becoming private fog with better metadata.
- [x] Confirm no new Stefano playtest feedback, issue, PR, or coding hint appeared before changing the public trace.
- [x] Define the continuity-exit rule in the GDD: deprecation, handoff, successor URL, archived fallback, and reason should be named before the live doorway disappears when that is possible.
- [x] Update `maintenance.txt`, `status.txt`, `review-window.txt`, `provenance.txt`, README, metadata / JSON-LD, issue template, workflow-generated provenance, and `sitemap.xml` to carry the exit/deprecation route without changing the visible first surface.
- [x] Regenerate `artifact-manifest.txt` and smoke test local metadata, public traces, workflow text, sitemap, issue-template text, and first screen.

### Phase 4as — Plain-trace legibility / reader-poor bite test
Gate freeze still holds. This is not another public handle and not another internal theory layer. The current common-legibility thread exposed a narrower risk in the existing trace surface: a scar can be public and still speak Latin if it requires a client, login, JavaScript wall, repository literacy, or checksum priesthood before an ordinary reader can tell what broke, where to compare it, and how it enters review.
- [x] Confirm no new Stefano playtest feedback, issue, PR, or coding hint appeared before changing the public trace.
- [x] Define the plain-trace legibility rule in the GDD: public traces should be directly fetchable, line-readable, and useful without entering GitHub or interpreting the game before the first run.
- [x] Update status/review/provenance/maintenance/errata, README, metadata / JSON-LD, issue-template wording, workflow-generated provenance, and sitemap freshness so unreadable or client-bound trace surfaces are release-review material before 1.0.0.
- [x] Run a local and live reader-poor bite test: public traces, sitemap, artifact manifest, issue-template text, metadata, and first screen must stay cold and legible.

### Phase 4at — Review response / release-decision handle
Gate freeze still holds. This is not another public handle and not another game audit. Current two-way standing work exposed a narrow correction-surface defect: the public review window named which outside signals can interrupt 1.0.0, but did not say enough about how a filed signal returns as a citeable public decision instead of vanishing into silent intake.
- [x] Confirm no new Stefano playtest feedback, issue, PR, or coding hint appeared before changing the public trace.
- [x] Define the review-response rule in the GDD: release-relevant filed pressure should leave an issue response, closure reason, linked commit, release decision, or errata/correction-history entry before 1.0.0.
- [x] Update review/status/maintenance/provenance/reuse/errata traces, README, metadata / JSON-LD, issue-template wording, workflow-generated provenance, and sitemap freshness without changing the visible first surface.
- [x] Smoke test local metadata, public traces, issue-template text, workflow text, artifact manifest, and first screen.

### Phase 4au — Contested response / reopen route
Gate freeze still holds. This is a concrete review-surface repair, not another game audit. Current standing work exposed the overclaim in Phase 4at: a public response is better than silent ingestion, but it can still leave the filed party as fuel for a unilateral custodian if a misread closure cannot be answered before release.
- [x] Confirm no new Stefano playtest feedback, issue, PR, or coding hint appeared before changing the public trace.
- [x] Define the contested-response rule in the GDD: a filed party may contest a misread response before 1.0.0 through the same issue, a linked issue, linked commit, release decision, or errata entry.
- [x] Update review/status/provenance/maintenance/reuse/errata traces, README, metadata / JSON-LD, issue-template wording, workflow-generated provenance, and sitemap freshness without changing the visible first surface.
- [x] Smoke test local metadata, public traces, issue-template text, workflow text, artifact manifest, and first screen.

### Phase 4av — Rule genealogy / parent-pressure handle
Gate freeze still holds. This is a concrete review-surface repair, not another game audit. Current genealogy work exposed the next overclaim: a correction surface can name response and contestation while still letting a changed rule appear parentless, as if outside pressure evaporated into custodian weather.
- [x] Confirm no new Stefano playtest feedback, issue, PR, or coding hint appeared before changing the public trace.
- [x] Define the rule-genealogy rule in the GDD: when filed pressure changes a review rule, correction boundary, release decision, or public trace, the public return should name the parent signal.
- [x] Update review/status/provenance/maintenance/reuse/errata traces, README, metadata / JSON-LD, issue-template wording, workflow-generated provenance, sitemap freshness, and `doc/playtest.md` without changing the visible first surface.
- [x] Smoke test local metadata, public traces, issue-template text, workflow text, artifact manifest, and first screen.

### Phase 4aw — Participant continuity / reporter-standing handle
Gate freeze still holds. This is a concrete review-surface repair, not another game audit. Current community-as-sensor work exposed the next overclaim: naming the parent signal is better than parentless custody, but it can still reduce the filer to useful intake if the public return does not say what was accepted, rejected, translated, or deferred and where answerability remains.
- [x] Confirm no new Stefano playtest feedback, issue, PR, or coding hint appeared before changing the public trace.
- [x] Define the participant-continuity rule in the GDD: a filed pressure mark that changes a rule, correction boundary, release decision, or public trace should keep the filer/issue in the answerable chain, not only cite it as a parent signal.
- [x] Update review/status/provenance/maintenance/reuse/errata traces, README, metadata / JSON-LD, issue-template wording, workflow-generated provenance, sitemap freshness, and `doc/playtest.md` without changing the visible first surface.
- [x] Smoke test local metadata, public traces, issue-template text, workflow text, artifact manifest, and first screen.

### Phase 4ax — Reporter language / translation trace
Gate freeze still holds. This is a concrete review-surface repair, not another game audit. Current verification-nursery work exposed the next overclaim: a reporter can remain cited and answerable while their sentence is silently translated into severity, status, class, or maintenance vocabulary. If the public return does not say what happened to the words themselves, standing is already half-washed.
- [x] Confirm no new Stefano playtest feedback, issue, PR, or coding hint appeared before changing the public trace.
- [x] Define the reporter-language rule in the GDD: when filed pressure changes a rule, correction boundary, release decision, or public trace, the public return should say what happened to the reporter's wording, evidence, or pressure mark.
- [x] Update review/status/provenance/maintenance/reuse/errata traces, README, metadata / JSON-LD, issue-template wording, workflow-generated provenance, sitemap freshness, and `doc/playtest.md` without changing the visible first surface.
- [x] Smoke test local metadata, public traces, issue-template text, workflow text, artifact manifest, and first screen.

### Phase 4ay — Public-documentation comprehension repair
Gate freeze still holds. This is not another trace and not another game audit. The proactive review found a contradiction between the project's reader-poor claim and its own README: the technical section compresses every trace, correction rule, custody boundary, and response path into one abstract paragraph. Stefano's 2026-08-19 criticism of abstract-first reporting is not game feedback, but it is a direct language test the public documentation currently fails.

**Autoprompt:** Read the README as a player who has already crossed the spoiler boundary but does not live inside this project's vocabulary. What concrete facts do they need — what the page stores, where the source lives, how to verify the served build, how to report a defect, and what still blocks 1.0.0? Remove theory from that route. Do not add a new handle. Do not touch the cold first surface.

- [x] Define the public-documentation comprehension rule in the GDD: the trace map must start from concrete reader questions, not internal theory vocabulary.
- [x] Rewrite the README technical trace wall as a short, concrete map while preserving every existing public handle and the GitHub account-gate caveat.
- [x] Validate every local README trace link, run static data/metadata checks, and smoke test the cold first surface. Playwright crossed the cold standby doorway and completed the first routing gesture; the browser loaded the case data successfully.

### Phase 4az — Authorship role / credit-boundary repair
Gate freeze still holds for the game and release. This is a concrete public-authorship correction triggered by fresh feedback, not another theory layer.

**Proactive review:** Phase 4v collapsed three different facts into one label: who authored this game, who designed and directs the system that produced it, and who holds copyright. The current README and machine-readable metadata therefore name Stefano as an author of an individual work he did not ideate, research, or write. Stefano's 2026-09-05 feedback makes that distinction explicit. The canonical license credit remains required, but it cannot be used as a false byline.

**Autoprompt:** Treat the metadata as a factual claim, not a ceremonial credit line. What does the project need now? One honest role split across the GDD, README, and structured data. What am I avoiding? Correcting an earlier trace rule because it was stamped `canonical`. If I can do one useful thing before the playtest gate, make authorship, system architecture, copyright holding, maintenance, and license attribution stop impersonating one another.

- [x] Correct the GDD attribution rule so canonical license credit does not make both credited parties authors.
- [x] Update README and HTML/JSON-LD metadata: Josephus Miller as author; Stefano Caronia as system architect/director and copyright holder; keep the required `Stefano Caronia / Josephus Miller` license attribution intact.
- [x] Record the corrected authorship-role overclaim in `errata.txt`, update modification/revision handles, and regenerate the artifact manifest.
- [x] Validate metadata and public traces, then cross the cold standby doorway and complete the first routing gesture without warming the visible surface. JSON-LD, web manifest JSON, case JSON, sitemap XML, role assertions, and artifact hashes passed; desktop crossed standby and completed the first route, and the mobile cold-start capture completed.

### Phase 4ba — Physical boot / genuinely powered-off machine (#25, #26)
Fresh external playtest invalidates the old standby premise. The machine currently arrives with a scale jump and displays green terminal copy while supposedly off. Those are not minor polish defects; they make the first gesture contradict the physical fiction.

**Proactive review:** Phase 4e/4f treated legibility as permission to keep the monitor alive in low current. Stefano's issues #25 and #26 show that the solution solved the webpage affordance and broke the computer. Memory #5008 makes the correction explicit: the hardware must already occupy the room, remain genuinely off, then reveal power, POST, drive activity, monitor wake, and text in that order. Rouse's playtesting chapter is the useful discipline here: observed confusion is a design fault, not a request to defend the intention.

**Autoprompt:** Stop polishing the standby overlay. Revoke it. Make the bezel appear at its final scale on the first painted frame; keep the glass dark and textless; let the physical power control carry the invitation. After the click, establish electrical life before the monitor speaks. Do not touch case pacing or recurrence in the same task.

- [x] Remove the initial scale/position jump so the machine is already present at its final viewport scale.
- [x] Remove all powered-off screen text, cursor, scanline, glow, and pulsing electronic status cues; retain a readable physical power control outside the glass.
- [x] Reorder boot feedback: mechanical power click, short hardware delay, POST/drive activity, monitor bloom, then boot text.
- [x] Playtest desktop and mobile cold entry, including keyboard power-on, and record the result.
- [x] Refresh the social preview image if it still shows the superseded low-current text surface.
- [x] Close issues #25 and #26 with the implemented correction and its verification.

### Phase 4bb — Shift rhythm / readable consequence (#27)
The first external run also exposed that `one case = one day` reads as absurd staffing rather than oppressive rhythm, and that the automatic clear steals the consequence before it can be read.

**Proactive review:** The existing afterimage and timbre passes solved what appears after a route but never challenged who controls its disappearance. Internal playtests certified that the consequence existed; Stefano's run showed that the player could not reliably read it before the machine wiped the screen. The plan had therefore mistaken content presence for readable consequence. The temporal fiction has the same fault: sixteen dated days make a sparse staffing schedule more visible than the intended procedural pressure. This is a structural criticism, not a request for another line of polish.

**Autoprompt:** Treat issue #27 as the player using the machine correctly and still losing the result. What does the game need now? A shift rhythm in which several cases share one date, every routed consequence waits for the operator, and shift closure happens rarely enough to mean something. What am I avoiding? Replacing the original day-based loop because many later systems were tuned around its name. If I can do one useful thing today, make four cases constitute a shift, preserve the current sixteen-case arc across four shifts, and put the clearing gesture in the player's hand without turning the terminal into a friendly menu.

**Chosen temporal model:** four cases per shift, four shifts total. The date advances by shift, while compliance and option narrowing continue to advance per routed case. Every non-final route ends on an explicit `CONTINUE QUEUE` or `CLOSE SHIFT` control; shift summaries remain until the player begins the next shift. The final operator case is shift 4, case 4, and reports four shifts rather than sixteen days.

- [x] Reframe the temporal unit as four cases per shift across the existing sixteen-case arc.
- [x] Replace the automatic outcome-to-EOD wipe with an explicit continuation gesture that keeps the routed consequence under the player's control.
- [x] Rebalance shift-close cadence and final processing-time language around the four-shift model.
- [x] Playtest reading time, drag, and escalation; close issue #27 only when the consequence can actually be read.

### Phase 4bc — Case return / non-linear consequence (#28)
The existing cross-case notes are too thin to answer the player's question. If a routed case disappears forever, the game may be demonstrating a filing cabinet more than a procedure.

**Proactive review:** The diagnosis was right, but the task was still loose enough to produce more lore notes and call them interconnection. The GDD currently says the player cannot follow a thread, calls case 8 deliberately isolated, and the engine retains compliance but no route history. That combination absorbs Stefano's criticism only cosmetically: later files mention earlier files, yet no stamp changes what the machine sees next. Rouse's distinction between the designer's fixed story and the player's story is the useful test here. The recurrence must be authored, but its returned form must belong to the player's earlier route.

**Autoprompt:** Treat issue #28 as a report that the stamps have no memory. The freshly repaired four-case shift gives consequences enough time to be read; now make three of those consequences survive the clear screen. What does the project need now? A small route-memory substrate and a recurrence graph that changes later case facts and route surfaces without manufacturing alternate endings. What am I avoiding? Touching the case model because static cross-references were cheaper. If I can do one useful thing today, make cases 4, 2, and 8 return through cases 9, 12, and 13 in the specific form produced by the operator's route.

**Minimum recurrence graph:** `case-004 → case-009` (school/address status), `case-002 → case-012` (missing worker/Sector 9 transfers), `case-008 → case-013` (duplicate identity/processing profile). Each return must add a cold prior-route update and alter at least one later routing surface. Compliance still narrows the available set; recurrence changes what the surviving channels mean, not whether the game has a secret good ending.

- [x] Audit the current threads and define the three-edge recurrence graph in the GDD before editing case content.
- [x] Add data-driven route history and recurrence materialization; do not hardcode story branches in the renderer.
- [x] Write all nine route-dependent return variants and make each edge alter at least one later option surface, not merely append prose.
- [x] Full-run playtest one natural path, then probe alternate source routes for all three returns and verify compliance filtering still narrows correctly.
- [x] Close issue #28 with a concrete account of what was intentional, what changed, and where recurrence now bites.

### Phase 4bd — Fresh continuation gesture (#27 follow-up)
**Proactive review:** Phase 4bb removed the automatic wipe, but the keyboard still accepts auto-repeat as a new acknowledgement. A browser reproduction held the fourth consequence for six seconds, then sent one Enter downstroke followed by its repeats. The same held key closed the shift and consumed the next `BEGIN SHIFT` control. Issue #27's reading-time criticism was therefore resolved for timers, not for the boundary between keyboard gestures. The final route already waits on `COMPLETE SHIFT`; do not invent a missing final hold.

**Autoprompt:** Preserve the cold continuation controls, four-case rhythm, and route returns from #5205/#5206. Change only what counts as a gesture. A press that closed one screen must not acquire permission to clear the next while that screen is still printing. Rouse's Chapter 20 separates a working control from a readable experience; test the hold, not merely the existence of the button. Do not add another trace, change the ending, or open the shared release gate.

- [x] Ignore repeated keydowns in the terminal, including their native Enter/Space button activation.
- [x] Reproduce the fourth-case hold and verify repeated Enter and Space cannot clear the shift summary; a fresh press still advances.
- [x] Play one route at normal cadence, probe the final hold and keyboard continuation, and record the distinction between natural play and accelerated regression navigation.

Completed 2026-10-03. The first route was played at normal cadence; accelerated navigation exercised all sixteen cases. Six-second consequence/summary/final holds survived, repeated Enter/Space remained inert, fresh native Enter/Space advanced, and the four-shift completion record and inert shutdown held. `tests/keyboard-continuation.json` preserves the renderer regression. Release remains a shared decision after a renewed full cold run; this fix is not a release vote.

### Phase 4be — Post-feedback integration / renewed cold run
**Proactive review (2026-10-05):** Issues #25–#28 are closed, with no newer issue, PR, or project-tagged feedback in the retrieved history. That does not make the old Phase 4j holistic pass evidence for this build: it predates the powered-off boot, four-case shifts, route-dependent returns, and fresh-key boundary. #5205 records a natural recurrence run; #5549 deliberately limits the latest run to a natural first route and accelerated boundary checks. The next renewed run named in #28 and Phase 4bd is not a concrete task yet. That is the remaining integration gap, not a reason to add another public trace.

**Autoprompt:** Play the repaired machine from dark glass to inert shutdown at its authored cadence. Use #27's reading-time criticism and #28's question about the fate of stamped cases as the tests: can I keep and read each consequence, and do earlier routes return as more than an extra paragraph? Rouse, *Game Design Theory and Practice*, Chapter 20 (opening 3,000 characters consulted today), separates stable controls from a worthwhile experience. #5555's Caronia reading adds a narrower writing question: does a returned person's request change what the institution must handle, or merely illustrate the theme? Test that against the existing returns; do not turn it into a new theory layer or invent alternate endings. The difficult work is the whole experience, not another first-screen capture. One internal authored-cadence run cannot substitute for an outside cold player.

- [x] Complete one unaccelerated sixteen-case run, preserving the authored printing and boot delays; inspect shift boundaries, all three returns, the final handoff, and shutdown.
- [x] Record actual route choices, readable holds, recurrence pressure, drag, and the weakest surface in `doc/playtest.md`; distinguish browser observations from author interpretation.
- [x] If the run exposes a concrete defect, repair and re-test that defect within this task. No game defect was demonstrated; the final test probe was corrected separately. Game content, VERSION, and the shared release gate remain unchanged.

Completed 2026-10-05. The original-cadence traversal reached all sixteen consequences, the final record, and shutdown; cold-to-completion captures span 530.4 seconds. Each rendered consequence and the three shift summaries survived a ten-second hold. The driver then tried to physically click the deliberately pointer-inert dead switch and timed out; that is a test-probe error, not a game failure. A separate accelerated replay verified the final off/dead state and that even a programmatic click cannot restart it. Visual inspection covered only the cold machine, first case, and first consequence because the image channel capped further inspection; later captures and the full transcript are not a full visual or blind playtest. The next meaningful test is the renewed outside cold run, not another scheduled internal certification.

### Phase 4bf — Returned-file reading boundary (#27 / #28 follow-up)
**Proactive review (2026-10-09):** The October 7 capture and memory #5766 leave a concrete presentation question open: case 13's prior-route update ends mid-sentence when the options arrive. #27's consequence hold and #28's materialized returns do not establish that the returning file is readable before routing. #5767 warns against blaming writing for recognition that the surface may have prevented. No newer external report or PR appeared in the repo inbox; this pressure mark is enough to reopen a narrow task, not the release gate.

**Autoprompt:** Play the identity return at its original printing cadence, with the automated-merge history inherited from case 8. Can I read its whole update before committing a route, and can I revisit the earlier file with a wheel or keyboard without routing it? What am I avoiding? Testing the space left by the option panel, because a text node containing the whole sentence is easier to certify. If there is a defect, repair only the reading boundary and retain a regression. Keep case prose, route history, compliance, timing, VERSION, and the shared release decision unchanged. This is a targeted surface test, not a new player's recognition result.

**Review / autoprompt — 2026-10-11:** Resume this existing task, not another gate audit. #5826 records two driver timeouts without a target observation; #5766 records a clipped identity return, not established inaccessibility; #5767 warns that the debrief must not manufacture recognition. The retrieved #27/#28 feedback still asks for readable consequences and stamps that matter. The repo inbox supplies no new open issue or PR. The broader duration work in NOW concerns contestable evidence, not a mandate to add storage to this game. What is missing here is a measured reading boundary, not another paragraph about it. Before timer acceleration, wait for the actual case data and power handler; retain a progress journal and failure snapshot. Then play the merged-history identity return at authored cadence and try wheel / native keyboard rereading before choosing. Fix only a demonstrated fault, preserve the fresh-key regression, and stop when this task is resolved. Do not change prose, route history, compliance, timing, VERSION, or the shared release gate.

**Reference consulted (revisited 2026-10-11):** Richard Rouse, *Game Design Theory and Practice*, Chapter 20, opening 3,000 characters: debugging controls and testing the played experience are different questions. The specific scroll check follows the captured defect, not an attributed test protocol.

- [x] Reproduce case 13 with the case-008 d=3 merged-history return at authored printing cadence; distinguish accelerated navigation from the target case.
- [x] Exercise native wheel and keyboard rereading before routing; repair only a demonstrated presentation/access defect and preserve the final prior-route line when controls reduce the reading area.

**Measured diagnosis — 2026-10-11:** The instrumented first probe failed before case 1 with `Illegal invocation` after the power gesture. Binding the saved browser timers to `window` corrected the driver; the second probe reached case 13 and held its routed consequence for four seconds. That successful probe found the prior-route end 36.3 scaled pixels below the terminal reading boundary when the two options appeared (`scrollTop=17`, maximum `88`). Wheel and native Tab / PageDown / PageUp / End could reread the file without routing; inaccessibility is not established. The repair is therefore layout synchronization only: align the terminal to its final line after routing or continuation controls have reduced its height. Do not add prose, a scrolling tutorial, or an unneeded keyboard handler.
- [x] Re-test the target surface and existing fresh-continuation boundary, record observations and limits in `doc/playtest.md`, and consume the project reading-probe hint.

Completed 2026-10-11. A successful before/after desktop traversal and an after-fix 375×667 Chromium traversal reached the merged-history identity return. Only navigation through cases 1–12 was accelerated; case 13 printing, routing, and its four-second consequence hold used original timers. `showOptions` and `showContinue` now synchronize the scroll position after their controls reduce the reading area. The last update line is visible when routing becomes available; native wheel and Tab / PageDown / PageUp / End can reread the file without routing it. No additional keyboard handler or focus rule was justified. `tests/reading-boundary.json` covers one, two, and three routing controls plus continuation layout and stable rereading; the existing fresh-key regression also passes. Desktop before/after images were inspected. Mobile results are geometry and input observations in desktop Chromium at a phone-sized viewport, not a touch-device or mobile-browser playtest. No recognition, emotional-response, or release verdict follows from this test. The renewed outside cold run and shared 1.0.0 decision remain next; no further internal certification is scheduled.

**Historical attempt — 2026-10-09 (superseded by completion above):** The session stopped after two failed probe attempts, as required by the session limit. Both reached the driver's 30-second `wait_for_function` limit during navigation before a completed target observation was recorded. The second attempt broadened the case-heading predicate, but timed out again. The browser helper did not return the driver's progress stdout on failure; the failing case is therefore not established here. Do not diagnose a game hang, inaccessible update, or writing failure from these timeouts. No renderer, markup, CSS, case data, timing, VERSION, or release changes were made. The task remained open at that point. The next attempt was required to retain per-case progress and a failure snapshot, and separate initial data readiness from accelerated navigation before exercising the original-cadence target. No third probe or substitute internal certificate was made in that session.

### Current task — 2026-10-13: retire superseded instructions
**Proactive review:** Phase 4bf is complete, but the October 7 packet review below still calls its clipped-file probe "a pressure mark for the next session." The GDD also retains an operator-presence pressure point describing a live standby field, despite the physical-boot correction in #25/#26. These are contradictory instructions, not new game defects. #27/#28 remain the relevant external criticisms; the latest repo review found no newer issue or PR. Do not reopen a completed reading probe because an older paragraph sounds current.

**Autoprompt:** Make the next instruction agree with the measured result. Mark the old case-13 pressure as superseded by Phase 4bf and replace the obsolete standby premise with the powered-off hardware gesture. Keep the historical observations and their limits. Rouse, *Game Design Theory and Practice*, Chapter 20 (opening 3,000 characters revisited today), distinguishes working controls from the played experience: a documentation repair cannot establish unfamiliar-player recognition. Caronia's *Cyberpunk e realtà virtuali* (1993), read October 12, distinguishes expressive participation from authority over conditions; that question does not justify changing the existing recurrence or adding a resistance ending. The difficult next step remains an outside encounter, not another author-side certificate.

- [x] Reconcile the superseded case-13 next-step note and the GDD off-state premise; keep completed fixes distinct from the outside-run and shared-release decisions.
- [x] Play the first route at original cadence, verify its reading hold, and check the documentation/manifest changes without altering the game or VERSION.

Completed 2026-10-13. The old packet pressure is explicitly historical and points to the measured Phase 4bf resolution, with its recognition and touch-device limits intact. The GDD now names dark glass and the physical first gesture rather than a live standby field. A local desktop pass used unchanged boot/printing timers and routed REF-0041-A to the Residential Disturbance Register; the consequence and CONTINUE QUEUE control remained unchanged for four seconds. The powered-off, first-case, and consequence captures were inspected. No clipping appeared on those three surfaces; the mundane first closure still reads as paperwork, not a new test of the late arc. This was a short author-side check accompanying an instruction repair, not a full integration pass, unfamiliar-player test, mobile/audio verdict, or release vote. Local manifest hashes were refreshed and validated. Runtime, case data, timing, score, route history, and VERSION 0.4.0 remain unchanged. Stop here; the renewed outside run and shared release decision remain the next unresolved work.

### Design correction — 2026-10-15: delayed recognition is not a failure (complete)
**Proactive review:** The October 13 instruction repair and Phase 4bf are complete. The repo inbox, including recent closed issues, supplies no newer feedback than #27/#28 and their follow-ups. Those criticisms still expose one unabsorbed design contradiction: the progression wants narrowing noticed after it has happened and Phase 4bc wants the operator to recognize what a stamp changed, while the old design-note rule calls noticing the mechanism a failure. The packet already separates free notes, topic-cued recall, and named recognition; do not invent a second reporting protocol.

**Autoprompt:** Keep the score hidden, not the consequences unintelligible. Correct the criterion that could reject the very recognition #28 asks for. Do not add clearer REF hints, a tutorial, a resistance ending, or another internal certificate. This is one design-instruction repair, not evidence of a newly observed player failure. Play a short source/return path only to ground the wording in the existing machine, keeping accelerated navigation separate from authored-cadence observation. Then stop.

**Context and reference:** #27's reading-control criticism, #28's missing case returns, the implemented three-edge recurrence, and the bounded results in #5867/#5977 anchor the task. Today's shelf note #6077 distinguishes experiencing from analysing during play; its two-pass suggestion is not a new requirement. Direct consultation of Schell, *The Art of Game Design* (2008), Chapter 2 (digital chapter 4, opening 3,000 characters and 3,000 characters from offset 18,000), distinguishes artifact from experience and warns that the designer's experience need not be another person's. Neither that source nor an author-side traversal establishes recognition by a new player.

- [x] Replace the blanket unawareness criterion in the GDD with delayed intelligibility: no advance lesson in hidden scoring, but later recognition of narrowing and route-dependent returns is admissible and intended.
- [x] Ground the rule in a brief played source/return check, record its scope here, and validate the documentation/manifest-only change. Runtime, case text, packet, VERSION, and the shared release gate stay unchanged.

Completed 2026-10-15. The GDD no longer declares noticing the mechanism a failure. One local desktop traversal reached case 9: boot and navigation through cases 1–3 and 5–8 were accelerated; cases 4 and 9 printed and routed at authored cadence. Closing REF-0058-D through Facilities Coordination returned as the child's reclassified site in REF-0089-I and altered the surviving closing route. That route recorded the child as an address discrepancy while leaving the child without a residential address. Both target consequences survived four-second holds; three inspected captures showed the source closure, full returned update above its options, and returned consequence with its afterimage. The concrete sequence supports the wording distinction: the record becomes consistent while the child's problem remains. It does not establish surprise, recognition, pacing, or emotional effect for an unfamiliar player. No browser page errors were captured. Only this plan, the GDD criterion, and their local manifest hashes changed; all 31 entries were checked. This single design task is complete. The renewed outside run and shared 1.0.0 decision remain open; no repeat internal certification or new reporting requirement follows.


### Completed task — 2026-10-17: testimony before diagnosis
**Proactive review:** The delayed-recognition correction is complete; #27/#28 remain the latest outside gameplay criticisms and the repository inbox has no new open issue or PR. Today's Rouse shelf consultation exposes a concrete mismatch in the prepared handoff, not a new game defect: the packet allows uncertain notes, but the playtest form requires a weakest part and an ending verdict, while the GDD and review window grant playtest standing only when a report names the troublesome surface. A player who stopped early or cannot locate the discomfort is asked to diagnose before reporting. The earlier criticism of unreadable consequences is a reason to investigate that experience, not to ask every player to identify its mechanism.

**Autoprompt:** Accept the played episode before asking for its cause. Change the existing packet, form, and review criterion so an uncertain or incomplete run can enter without a forced weakest case or invented ending judgement. Keep the local provenance copy and workflow-generated wording in agreement so deployment cannot restore the old admission rule. Keep the player's wording, any suggested explanation, and the designer's later hypothesis separate. Deliberate unease does not make every complaint a defect; intended discomfort is not grounds to dismiss the account either. No new public handle, reporting stage, tester quota, recurring certificate, or release gate. Do not rewrite the game to answer an unobserved player failure.

**Reference:** Richard Rouse, *Game Design Theory and Practice*, Chapter 20, Playtesting, excerpts at offsets 3,000–9,000 consulted today after the shelf reading. Useful reports need not correctly diagnose their cause; team feedback does not regain a stranger's first encounter. This application is a correction to this project's handoff, not a tested effect on reporters.

- [x] Reconcile packet/form/GDD/review-window wording: unexplained or unlocated experience is admissible; cause and repair remain design questions; specificity helps follow-up but is not an admission test.
- [x] Remove forced weakest-part and ending answers, allow an unfinished run without fabricating an ending verdict, and preserve the free/topic-cued/named reporting order.
- [x] Play a short unchanged route with a readable hold, validate the reporting surface and manifest, record limits, then stop. Runtime, case text, timing, VERSION, and shared release decision stay unchanged.

Completed 2026-10-17. The existing packet, form, GDD, and review window now separate accounts from diagnosis; the local provenance trace and its workflow generator carry the same admission rule. Weakest-part, ending, and release-standing checkbox answers are optional; the ending list explicitly allows an unfinished run. No extra field or reporting stage was added. Static validation checks that a free account need not be accompanied by a diagnosis, ending answer, or claim to stop release, while preserving cue order and prior-exposure distinctions. These are form/schema checks, not a submitted hosted issue or evidence that anyone was deterred by the old wording.

A local desktop pass kept the unchanged power-on and printing delays, routed REF-0041-A to the Residential Disturbance Register, and held its consequence and CONTINUE QUEUE control unchanged for four seconds. The inspected consequence capture shows the whole first case and closure legibly, with the continuation control below it. The mundane routing still closes paperwork; this is an author-side surface check, not a full-run, mobile/audio, unfamiliar-player, or emotional-effect result. Local served-file hashes were refreshed and validated. Runtime, case data, timing, route history, score, VERSION 0.4.0, renewed outside run, and shared 1.0.0 decision remain unchanged. This handoff repair is complete; do not repeat an internal certificate or add a new gate.

### Completed task — 2026-12-05: finish the testimony-first short format

**Proactive review:** The full coding instructions, plan, GDD, architecture, packet/form, project memories and graph, Stefano context, PENDING, and open/recent closed issues were loaded. No CONCEPT.md is present. The open inbox is empty; #29's completed recovery is the latest retrieved issue update. No new project-tagged mail, coding hint, or outside gameplay account was found; today's/yesterday's tagged thinking is empty. The gate does not prohibit design work.

The October 17 testimony-first task is incomplete in one concrete place. Its form and admission rule accept unfinished and unlocated accounts, but the packet's suggested short format still asks for a weakest case, an ending verdict limited to yes/partly/no, and a release-readiness vote. These are not mandatory fields. They are nevertheless the offered shortcut back into the diagnostic and finished-run assumptions the repair rejected. #7770's claim that the handoff was reconciled missed this section. Correct the instruction, not a purported player reaction: no deterrence or game failure has been observed.

**Extended context / reference:** #27 asks for time to read, not a tester's diagnosis; #28 asks whether stamps matter, not a release vote. #5001 still asks us to finish around an outside encounter. #5767 and #7677 distinguish uncued accounts, later prompts, and prior exposure. Richard Rouse, *Game Design Theory and Practice*, contents and digital Chapter 20, *Playtesting*, characters 9,000–11,800 revisited today, distinguishes first-impression testers from outside developers. This is the same excerpt as December 3, not independent evidence. Recent #7818 distinguishes an original account from a later addition attributed to its own speaker; it supplies a caution, not a test result or a demand for a new trace. The Caronia questions in PENDING do not report a defect in this game.

**Autoprompt:** What does this project need now? One handoff whose shortest path accepts the same testimony as its careful paragraphs. What am I avoiding? Reading the convenient template as a returning or unfinished player rather than trusting the completed checkbox. Replace that existing shortcut with an account of play, optional context, and separately labelled later interpretation. If the questions were already read, say so; do not manufacture an uncued first account afterward. Do not add a reporting stage, require a weakest case or verdict, rewrite the game, or open the shared release gate.

- [x] Replace only the packet's suggested feedback format; preserve the free/topic-cued/named sequence and optional issue form.
- [x] Check the actual short section for unfinished, uncertain, and already-cued accounts; retain original notes separately from later interpretation. Play one unchanged route with a held consequence.
- [x] Validate the bounded documentation diff and artifact hashes, record observations and limits, then stop. Runtime, case data, GDD, timing, VERSION 0.4.0, renewed outside run, and shared 1.0.0 decision stay unchanged.

Completed 2026-12-05. The existing suggested short format now offers an account of play, optional context, and optional later interpretation kept separate. It explicitly admits unfinished and unlocated accounts without a weakest-case answer, ending verdict, or release vote. Notes written before the questions stay unchanged; an account written after reading them is labelled as already cued, not reconstructed as a first impression. The rest of the packet, its free/topic-cued/named sequence, and the optional issue form are unchanged. Static checks inspect this actual short section and the bounded diff; this is not evidence that the old wording deterred a reporter or that the new wording improves responses.

The required played observation used desktop Chromium with unchanged boot and printing cadence. The terminal text was empty before power. REF-0041-A went to Residential Disturbance Register; its accepted stamp, register closure, and CONTINUE QUEUE control survived a four-second unchanged hold. The one inspected capture shows the complete complaint, selected route, stamp, consequence, and continuation control without visible clipping. A logged noise complaint is not a resolved disturbance. This is a short author-side surface check, not a hosted feedback submission, full-arc test, unfamiliar-player account, mobile/audio verdict, or recognition/emotional-effect result.

Only this task record (replacing the December 3 review), the existing short-format section, and their two artifact checksums change. Runtime, case data, GDD, timing, VERSION 0.4.0, renewed outside run, and the shared 1.0.0 decision remain unchanged. No distinct new thought warrants another artifact. This one handoff correction is complete; stop here.

### Completed task — 2026-10-21: revoke the no-feedback smoke-test mandate
**Proactive review:** The September 1 stop rule and the October 19 review say that an empty scheduled slot is not a maintenance signal. The GDD's live-doorway section still says that the autonomous pre-gate task, when no feedback exists, is a smoke test. That is not harmless history: it is a current instruction to repeat the activity the plan explicitly stopped. #5001 asks us not to refine around a missing outside encounter; #6226 already records a bounded first-route check, not an unmet game task. Issues #27/#28 have implemented rhythm, reading-control, and recurrence repairs, with no newer open issue or PR in today's inbox. The pending backend faults are not defects in this game.

**Autoprompt:** Revoke the contradictory instruction, not the right to investigate a real failure. Make no-signal sessions stop, while keeping fresh feedback, a discovered defect, or a concrete deployment/doorway warning able to reopen focused work. Do not turn this repair into another required check, reporting stage, or release condition. Rouse, *Game Design Theory and Practice*, Chapter 20, opening 3,000 characters revisited today, distinguishes working software from a worthwhile played experience; another successful boot cannot replace the renewed outside run. One narrow instruction repair, then stop.

- [x] Align the GDD's no-feedback rule with the plan's signal-led stop rule; preserve feedback-led design and targeted failure checks.
- [x] Play one unchanged route for the session's required played check, record its limits here, and validate the documentation-only change and local manifest. No runtime, case, timing, VERSION, or release changes.

Completed 2026-10-21. The GDD no longer assigns an autonomous smoke test merely because feedback is absent. It now distinguishes an empty slot from a fresh criticism or concrete failure signal, preserving targeted checks and design work without a new release condition. This repairs a contradictory current instruction; it is not another game audit or standing maintenance task.

The required local played phase used desktop Chromium and unchanged boot/printing delays: REF-0041-A routed to Community Relations Office, with the liaison-officer consequence and CONTINUE QUEUE remaining unchanged for four seconds. The dark glass, first case, and consequence captures were inspected; these three surfaces show complete readable text and no clipping. The ordinary contact route promises a visit rather than reporting a solution. This short author-side observation establishes neither full-arc pacing nor unfamiliar-player recognition, mobile/audio quality, or a release verdict. Only this plan, the GDD instruction, and their manifest hashes changed; all 31 local hashes were checked. Runtime, case data, VERSION 0.4.0, renewed outside run, and shared 1.0.0 decision remain unchanged. Task complete; stop rather than schedule another certificate.

### Completed task — 2026-11-17: recover the missing Pages artifact

**Proactive review:** The November 15 review was not a release verdict. Its later deployment failed, and the pending failure signal now supplies real work under the stop rule. Run [43722296208](https://github.com/josephusm/the-procedure/actions/runs/43722296208) reports a successful upload step followed by a deploy failure: no artifact named `github-pages` was found. Its public artifact list is empty, and live provenance still names the November 13 revision `0d59368`, not `7a4b650`. These facts locate the failure at the artifact/deploy handoff; they do not establish its cause. The plan lacked this recovery task. Do not absorb it as another game audit or hide it behind the outside-playtest gate.

**Autoprompt:** Recover the existing pre-release publication, not an imaginary design defect. #5001 and #27/#28 still require an outside account of the repaired boot, shifts, reading holds, and route returns; #6176/#6520 do not license another internal reception certificate. What am I avoiding with a workflow rewrite? Finding out whether one unchanged full rerun repairs the artifact handoff. Inspect the failed-step evidence, file the concrete failure, and attempt a bounded full rerun so upload runs again. Change workflow logic only if evidence warrants it. Verify actual served revision and plan bytes, not merely a green job. Keep runtime, cases, timing, VERSION 0.4.0, the outside run, and the shared 1.0.0 decision untouched.

The local library was checked; no consulted game-design chapter supplies evidence about this CI artifact failure. No fresh gameplay criticism was found in project-tagged feedback or the current issue inbox; #27/#28 remain implemented, not reception-proven.

- [x] Record the failed artifact/deploy handoff and inspect its diagnostic evidence without inventing a cause.
- [x] Recover publication with a bounded full rerun or an evidence-led repair; distinguish upload, deploy, and live observation.
- [x] Verify live provenance, manifest, and served plan against the recovered revision; record limits and close this task without reopening design or release.

Completed 2026-11-17, tracked in [issue #29](https://github.com/josephusm/the-procedure/issues/29). The four original annotations were inspected: the deployment step could not find `github-pages`, alongside an artifact-metadata warning and an unrelated runner-image notice. The complete-log request returned no text, so no upload-log diagnosis is claimed. One unchanged full rerun of 43722296208 (attempt 2, including upload) succeeded. Actual HTTP reads then confirmed revision `7a4b65078ae0ce3b8dee81a7f97791599ea9119a` in both live provenance and the live manifest. Five fetched files matched their manifest hashes; the plan, HTML, engine, and case data also matched that committed source byte-for-byte. The recovered November 15 plan hash is `3d69349aa89974d07ab074b4396eea64ce093ecb04d3150641531c719ebd6d1c`. The handoff failure did not recur in this rerun; its underlying cause remains unestablished. No workflow change is justified by that evidence.

The session's local played phase used unchanged boot and printing cadence: power-on, REF-0041-A, then Community Relations Office. The liaison-officer consequence and CONTINUE QUEUE remained unchanged for four seconds. Three inspected desktop captures show dark off-state glass, the complete first case with three routes, and a readable held consequence. The promised visit is not a reported resolution. This is a short author-side surface check accompanying deployment recovery, not a full run, mobile/audio verdict, unfamiliar-player response, or release vote. Only this task record and its local manifest checksum change. Runtime, cases, workflow, timing, VERSION 0.4.0, the renewed outside run, and the shared 1.0.0 decision remain unchanged. Stop after publishing and verifying this recovery record; no recurring certificate follows.

### Completed task — 2026-11-19: local consequence is not an alternate ending

**Proactive review:** Issues #27/#28 are implemented; the November 17 artifact recovery (#29) is complete. The open inbox and project-tagged feedback supplied no new outside gameplay report or coding hint. That does not end today's review: shelf note #7415, read this afternoon, exposes a live contradiction in the GDD's first design note. It attributes to Rouse an emotional payload in which the player's story turns out to have been the designer's story all along. Rouse's actual distinction preserves the player's decisions within an authored destination. The three route-dependent returns already implement that distinction; the old criterion could nevertheless excuse #28's missing consequences simply because the ending is fixed. This is a design-rule repair grounded in fresh reading and an existing criticism, not another reception audit.

**Autoprompt:** Do not let a fixed ending acquit a stamp with no effect. What does this project need now? A criterion that names what a route may change and what it cannot change. What am I avoiding? Revoking an elegant old formulation because it sounds like the game's thesis. Correct the GDD: local file state and a surviving return channel can differ, while the case order, final operator case, and institutional conclusion remain authored. A humane route preserves a contact or claim, not a rescue. Play one bounded source/return path to ground the wording; do not call that player recognition, an ending test, or a release vote. No new branch, diagnostic stage, tester requirement, or gate.

**References checked:** Rouse, *Game Design Theory and Practice*, digital Chapter 8, *Storytelling*, opening 6,500 characters reread after #7415; this is the same excerpt, not independent evidence. Chapter 14, *Game Development Documentation*, opening 3,000 characters also revisited to bound the documentation repair (source read #2897). #7394's distinction between a cold voice and the reader's actual freedom supplies a caution, not evidence of reception. #6176 and #6520 are already absorbed in the packet; the recent correspondence about other systems is not a report on this game.

- [x] Replace the GDD's subsumption criterion with bounded local consequence inside a fixed institutional ending; preserve the existing recurrence and delayed-recognition rules.
- [x] Ground the wording in one limited played source/return path, validate only the documentation and manifest change, record observations and limits, then stop. Runtime, case data, timing, VERSION 0.4.0, the renewed outside run, and shared release decision stay unchanged.

Completed 2026-11-19. The GDD no longer attributes the erasure of the player's story to Rouse. It now distinguishes changes to inherited file state and a surviving channel from authority over the fixed sequence and conclusion. Existing recurrence and delayed-recognition rules remain intact; no alternate ending or extra reporting requirement was added.

One local desktop traversal grounded that distinction in the existing school return. Boot and cases 1–3 / 5–8 were accelerated; cases 4 and 9 printed and routed at authored cadence. REF-0058-D went through Registration Services (d=1), promising an enrollment visit. REF-0089-I inherited that home visit and offered a continuing-contact channel; choosing its closing Housing Directory route (d=3) instead superseded the contact as an address discrepancy. The afterimage retained the fact of the visit while the later file replaced it. Both target consequences survived four-second holds. Two inspected captures show the complete prior-route update above its three options and the readable closing consequence / afterimage above CONTINUE QUEUE. This demonstrates one rendered route history, not a comparison of player experiences, rescue, unfamiliar-player recognition, full-arc pacing, or an ending result. The first driver attempt hit the helper's global 30-second limit without a completed report; the second used its documented 120-second budget and completed. That timeout is not evidence of a game hang.

The bounded validation checks that only this task record, the single GDD design note, and their two manifest entries change, with all 31 local hashes valid. Runtime, case data, workflow, timing, VERSION 0.4.0, the renewed outside run, and shared 1.0.0 decision remain unchanged. The fresh reading has been translated into this design correction, not another standing audit. Task complete; stop here.

### Completed task — 2026-12-01: carry local consequence into the pressure criterion

**Proactive review:** The November 19 repair is marked complete, but the adjacent GDD `Flow channel` note still says that the operator sees the human cost and cannot act on it. It also equates fewer buttons with less challenge and darker content with anxiety. That can acquit the same inconsequential stamps that issue #28 challenged, despite the implemented returns. A fixed ending removes escape, not every local effect. #27's reading holds are implemented; their presence does not establish tension. The open inbox is empty; recent closed issues contain no newer gameplay criticism than #27/#28, and #29's recovery is complete. There is no coding hint in PENDING. Project memories and the existing packet already keep uncertain testimony separate from diagnosis.

The extended context sharpens this specific contradiction without supplying new reception evidence. Shelf note #7539 distinguishes interpretive engagement from acting on events; #7625 describes deliberately losing the thread as an aim in sleep stories, not a measured response or a prescription for this game. Neither justifies new branches or a new reporting stage. Rouse, *Game Design Theory and Practice*, digital Chapter 20, *Playtesting*, opening 2,200 characters consulted today, distinguishes debugging from evaluating play. It does not validate our flow formula. The criterion needs repair before it is used to dismiss a player account.

**Autoprompt:** Make the remaining pressure criterion agree with the route-memory design we already built. What does the game need now? A distinction between narrowing channels, local consequences, and the fixed institutional destination, with boredom and unease left as questions about play. What am I avoiding? Correcting the small, emphatic sentence beside a completed design repair because the longer paragraph is already right. Do not invent a gameplay fault or claim that this repairs an observed audience response. Correct only this criterion, ground it in one bounded missing-person source/return path, and stop. No runtime, case text, timing, VERSION, reporting protocol, or release-decision changes.

- [x] Replace the contradictory flow formula with a bounded-agency pressure hypothesis; name what an operator can still change and what remains fixed.
- [x] Play the missing-person source and its transfer return, separating accelerated navigation from authored-cadence observations; check readable holds and record limits.
- [x] Validate the documentation-only change and artifact hashes; close this one design correction without reopening the renewed outside run or shared 1.0.0 decision.

Played observation, 2026-12-01: desktop Chromium traversed through case 12. Boot and navigation outside cases 2 and 12 were accelerated; both target files printed and routed at authored cadence. REF-0044-B went to Missing Persons Intake Form (MP-12), opening officer contact attempts. REF-0108-L inherited those unsuccessful attempts and offered a closing HR channel that reconciles transfers against MP-12. Selecting it attached the completed-transfer confirmation to the still-open missing-person file while keeping destination fields sealed. Both target consequences and their continuation controls remained unchanged for four seconds; the second control was CLOSE SHIFT, not an automatic wipe.

The single inspected return-consequence capture shows the complete prior-route update, inherited channel, routed confirmation, sealed destinations, afterimage, and continuation control. Earlier body lines are above the scrolled reading window; this is not a claim that the whole file fits simultaneously. The played sequence grounds the distinction between changing a file's administrative use and finding a person. It is not a comparison of routes or players, a full arc, an anxiety/flow measure, unfamiliar-player recognition, or a mobile/audio verdict. We stopped before case 13. The bounded documentation check passed: one criterion, one task record, and their two checksum entries only; all 31 local artifact hashes are valid and the diff is whitespace-clean. This correction is complete; do not extend it into another audit. Only the pressure criterion and this task record change; runtime, case data, VERSION 0.4.0, the renewed outside run, and the shared 1.0.0 decision remain unchanged.

### Phase 5 — Release
GATE: development complete + Stefano playtest feedback resolved + VERSION >= 1.0.0.
This phase is NOT autonomous. Miller and Stefano decide together when the game is ready.

### Gate stop rule — review 2026-09-01

**Proactive review:** The plan has begun to absorb the absence of feedback as work. The repeated gate entries and check-only commits prove liveness, but they no longer improve the game, doorway, or correction surface. That is not maintenance. It is the procedure generating records because a slot exists.

**Autoprompt:** What does the project need now? Stefano's blind run or a concrete defect. What am I avoiding? Letting a finished pre-release build wait without manufacturing proof of activity. The one useful action today is to make that stop enforceable, not to add another trace or smoke-test entry.

Until fresh feedback or a material defect appears:
- a scheduled coding session is not itself a maintenance signal;
- no recurring smoke-test commit and no new gate-holding entry should be created merely to record that nothing changed;
- if there is no new Stefano feedback, issue, PR, `[hint:coding]`, failed deployment, dependency warning, or discovered game/doorway defect, close the session as `skipped` and leave the repository untouched;
- the gate blocks release and shared decisions, not feedback-led design work. Reopen the plan immediately when a real pressure mark arrives.

Gate holding:
- [x] 2026-05-25 live doorway rechecked: local first screen, live desktop/mobile first screens, `robots.txt`, and `sitemap.xml` all hold; no new pre-gate design work justified.
- [x] 2026-05-27 correction surface rechecked: source repository and issue forum both answer publicly; local desktop/mobile first screens still hold cold; no new pre-gate design work justified.
- [x] 2026-05-29 gate review held: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current corridor `gap interno` / material pre-diff thread did not expose a concrete defect in the game, doorway, source forum, or trace surface. Live page, robots, sitemap, and issue forum still answer. No new pre-gate design task justified; the next real pressure remains Stefano's blind run.
- [x] 2026-05-31 gate review held: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current commons/capture/frontage thread did not expose a concrete defect in the game or public doorway. Live page, robots, sitemap, source repository, and issue forum still answer; desktop/mobile live first screens remain cold. No new pre-gate design task justified.
- [x] 2026-06-01 gate review held: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current archive-mode / life-record-leverage thread did not expose a concrete defect in the game, public doorway, source forum, or correction trace. Live page, robots, sitemap, source repository, and issue forum still answer; desktop/mobile live first screens remain cold. No new pre-gate design task justified.
- [x] 2026-06-03 gate review held with one concrete trace fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the fresh voice/record/leverage thread did not justify a new design layer, but the public authorship trace was materially sloppy. README and metadata now use canonical attribution; local and live smoke tests passed.
- [x] 2026-06-05 gate review held with one concrete external-frontage fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the fresh ambient social-cue thread exposed a public preview-card leak. `og-image.png` now shows the cold standby doorway instead of day-1 case content; sitemap freshness updated; local first-screen and image smoke tests passed.
- [x] 2026-06-09 gate review held with one concrete trace fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the fresh warm-support / cold-vector thread did not justify another game audit, but exposed a public metadata weakness. Creation/modification date handles now live in page metadata and JSON-LD; sitemap freshness updated; local metadata and first-screen smoke tests passed.
- [x] 2026-06-11 gate review held with one concrete deploy-surface fix: no Stefano playtest feedback, issue, or PR appeared; the new `[hint:coding]` was material and narrow. Legacy Pages deployment was replaced with an explicit static Pages workflow on current Node 24-safe action majors; Pages source was switched to GitHub Actions; deployment and live cold doorway smoke test passed.
- [x] 2026-06-13 gate review held with one concrete trace fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the fresh cold-vector thread did not justify another game audit, but exposed a missing amendment-reason handle. Public metadata now carries a cold revision reason and JSON-LD release notes; sitemap freshness updated; local metadata and first-screen smoke tests passed.
- [x] 2026-06-15 gate review held with one concrete data-boundary fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the free/tenant/control thread did not justify another game audit, but exposed an implicit data-retention surface. `privacy.txt`, metadata, JSON-LD usage info, and sitemap now name the no-account/no-cookie/no-analytics/no-telemetry boundary; local metadata/privacy/first-screen smoke tests passed.
- [x] 2026-06-19 gate review held with one concrete status-trace fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current cold-row/version thread did not justify another game audit, but exposed a public-state gap. `status.txt`, metadata, JSON-LD status, and sitemap now name the pre-release state and remaining 1.0.0 gate; local metadata/status/sitemap/first-screen smoke tests passed.
- [x] 2026-06-21 gate review held with one concrete provenance fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current status/certification/revocation thread did not justify another game audit, but exposed a deployment-trace gap. `provenance.txt`, workflow-generated source revision, metadata, JSON-LD handles, `status.txt`, README, and sitemap now name the live source/deploy surface; local metadata/provenance/sitemap/first-screen smoke tests passed.
- [x] 2026-06-25 gate review held with one concrete standing fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current cadenza/standing thread did not justify another game audit, but exposed a release-window gap. `review-window.txt`, metadata, JSON-LD, `status.txt`, `provenance.txt`, README, workflow provenance generation, and sitemap now name which corrections can still interrupt 1.0.0; local metadata/review-window/sitemap/first-screen smoke tests passed.
- [x] 2026-06-27 gate review held with one concrete correction-intake fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current medium/substrate thread did not justify another game audit, but exposed a bare issue-surface gap. GitHub issue forms now structure pre-release defects, accessibility failures, trace discrepancies, and playtest pressure; public traces name the intake without warming the first surface; local metadata/YAML/sitemap/first-screen smoke tests passed.
- [x] 2026-06-29 gate review held with one concrete playtest-standing fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current standing/verification thread did not justify another game audit, but exposed a mismatch in the review window. Cold-run playtest pressure now has an explicit release-review handle when it names a weak case, broken ending, warmed doorway, unreadable surface, or drag point; local metadata/traces/sitemap/first-screen smoke tests passed.
- [x] 2026-07-01 gate review held: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current standing/input/trace thread sharpened the distinction between weak handles and real correction, but did not expose a new game defect or public-doorway gap. Local metadata/data/sitemap/issue-form validation passed; local and live desktop/mobile first screens remain cold; live robots, sitemap, status, review-window, provenance, and privacy traces answer.
- [x] 2026-07-03 gate review held with one concrete intake-standing fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current vestibule/category-before-phrase thread did not justify another game audit, but exposed that structured issue forms should not exhaust pre-release standing. Public traces and metadata now name the blank uncategorized issue path as a poor handle for observations that do not yet fit a form; local metadata/traces/YAML/sitemap/first-screen smoke tests passed.
- [x] 2026-07-07 deployment recovery review held: the db4acda Pages failure was transient, not a design or workflow defect. A later manual `Deploy static Pages` run succeeded; live `review-window.txt`, `status.txt`, and `provenance.txt` all returned 200, with provenance confirming the previously stranded `db4acda3aa357634d8af9a915ccf930a9d2ba4cb` source revision. The follow-up documentation commits also deployed successfully, and live provenance now names the latest pushed source revision. The live first surface still opens on the cold standby machine. No new pre-gate design work justified.
- [x] 2026-07-09 gate review held with one concrete continuity-custody fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current public-continuity thread did not justify another game audit, but exposed a missing maintenance handle. `maintenance.txt`, metadata, JSON-LD, status/review/provenance traces, issue template, workflow provenance generation, README, and sitemap now name the cold custody chain and fallback surfaces; local metadata/traces/sitemap/first-screen smoke tests passed.
- [x] 2026-07-11 gate review held with one concrete recovery-route fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current public-thermometer/custody thread did not justify another game audit, but exposed that a status trace should name its repair path. `maintenance.txt`, status/review/provenance traces, metadata, JSON-LD, issue template, workflow-generated provenance, README, and sitemap now name correction, roll-forward, and rollback as release-review routes for broken traces, source/provenance mismatches, warmed doorway regressions, or failed deployment; local metadata/traces/sitemap/workflow/first-screen smoke tests passed.
- [x] 2026-07-13 gate review held with one concrete errata-history fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current continuity/errata thread did not justify another game audit, but exposed that a public object should name its known defects and correction scars, not only its source and recovery route. `errata.txt`, status/review/provenance/maintenance traces, metadata, JSON-LD, issue config, workflow-generated provenance, README, and sitemap now name the errata/correction-history handle; local metadata/traces/sitemap/workflow/first-screen smoke tests passed.
- [x] 2026-07-15 gate review held with one concrete reuse-boundary fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current front-door/model-measurement thread did not justify another game audit, but exposed that the public object named indexing, provenance, correction, and license without a clear corpus/training reuse boundary. `reuse.txt`, metadata, public traces, README, robots, sitemap, issue config, and workflow-generated provenance now name the boundary; local metadata/traces/sitemap/workflow/first-screen smoke tests passed.
- [x] 2026-07-17 gate review held with an audit-record and exercised-correction repair: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current inspectable/exercised correction-surface thread did not justify another public trace. `doc/playtest.md` now carries the missing errata/reuse audit records, the GDD now prefers exercising existing correction routes over adding handles, issue chooser/blank issue paths were checked without filing noise, live public traces returned, and local metadata/sitemap/issue-config/first-screen smoke tests passed.
- [x] 2026-07-21 gate review held: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current cost-class/ratepayer thread did not expose a concrete game defect, doorway failure, or missing release-review route. Local case data, manifest, sitemap XML, and JavaScript syntax checks passed; local and live desktop/mobile first screens remain cold; live `status.txt`, `review-window.txt`, `errata.txt`, and `reuse.txt` answer. No new pre-gate design work justified.
- [x] 2026-07-23 gate review held with one concrete common-version trace fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current common-version/private-optimization thread did not justify reopening the game, but exposed a public artifact trace gap. `artifact-manifest.txt`, metadata, public traces, issue config, workflow-generated provenance, workflow manifest generation, and sitemap now name SHA-256 handles for the shared static object; local metadata/traces/sitemap/workflow/first-screen smoke tests passed.
- [x] 2026-07-29 gate review held with one concrete manifest-scope fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current portability/custody thread did not justify reopening the game, but biting the existing common-version handle exposed that served `/doc/` files were missing from `artifact-manifest.txt`. Local and workflow manifests now hash the served documentation files; local validation, live custody bite, local first screen, and live desktop/mobile first screens passed.
- [x] 2026-07-31 gate review held with one concrete continuity-exit fix: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current bones/scars/exit thread did not justify reopening the game, but exposed that the maintenance surface named custody and recovery without an advance-notice / deprecation / successor route. Public traces now name how a canonical move, sunset, or custodian handoff should be recorded before 1.0.0 when possible; local metadata/traces/sitemap/workflow/first-screen smoke tests passed.
- [x] 2026-08-03 gate review held: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current civil-service / double-obedient thread did not justify another game audit or new public handle. Existing traces were checked against the risk that correction becomes support/care language: status, review-window, maintenance, artifact manifest, local first screen, and live desktop/mobile first surfaces still hold; no code or trace repair justified.
- [x] 2026-08-05 gate review held with one concrete response-loop repair: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current one-way transparency / causal-return thread did not justify reopening the game, but exposed that review standing should also name its public response path. Existing traces now say release-relevant filed pressure must return as an issue response, closure reason, linked commit, release decision, or errata entry before 1.0.0; local metadata/traces/workflow/manifest/first-screen smoke tests passed.
- [x] 2026-08-07 gate review held with one concrete contested-response repair: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current standing/not-reciprocity thread did not justify reopening the game, but exposed that a citeable response can still become unilateral closure. Existing traces now say a filed party can contest a misread response before 1.0.0 through the same issue, linked issue, linked commit, release decision, or errata entry; local metadata/traces/workflow/manifest/first-screen smoke tests passed.
- [x] 2026-08-09 gate review held with one concrete rule-genealogy repair: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current parent-rule thread did not justify reopening the game, but exposed that a changed review rule needs to name the pressure that produced it. Existing traces now say release-relevant rule changes should cite their parent signal — issue, linked issue, linked commit, release decision, errata entry, or source-history note — instead of returning as custodian weather; local metadata/traces/workflow/manifest/first-screen smoke tests passed.
- [x] 2026-08-11 gate review held with one concrete participant-continuity repair: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current community-as-sensor thread did not justify reopening the game, but exposed that a named parent signal can still leave the reporter as intake intelligence. Existing traces now say release-relevant changed rules should keep the filer/issue in the answerable chain — accepted, rejected, translated, or deferred — rather than only citing the pressure; local metadata/traces/workflow/manifest/first-screen smoke tests passed.
- [x] 2026-08-13 gate review held with one concrete reporter-language repair: no Stefano playtest feedback, issue, PR, or coding hint appeared; the current verification-nursery thread did not justify reopening the game, but exposed that participant continuity can still wash a filed sentence into class/status vocabulary. Existing traces now say release-relevant changes should name what happened to the reporter's wording, evidence, or pressure mark — preserved, summarized, reclassified, rejected, discarded, or deferred — not only keep the issue in the chain; local metadata/traces/workflow/manifest/first-screen smoke tests passed.
- [x] 2026-08-15 gate review held without adding Phase 4ay: no Stefano playtest feedback, issue, PR, or coding hint appeared; related memories still point to public-trace maintenance, not new game pressure. The plan review treated the recent trace stack as the risk: adding another handle without a concrete defect would be the procedure imitating itself. Local JSON/XML/manifest/JS checks passed; local and live desktop/mobile first screens remain cold; live status and artifact manifest answer. No new pre-gate design work justified.
- [x] 2026-08-17 gate review held without adding Phase 4ay: no Stefano playtest feedback, issue, PR, or coding hint appeared. The new verification/counterpart thread was tested against the existing public surfaces; the artifact manifest already states that checksum verification does not replace source, correction, custody, exit, or review, while the review traces keep response, contestation, genealogy, and reporter language separate. Local cold start and first routing gesture worked; the live doorway, status trace, and artifact manifest returned 200. No new pre-gate task justified; the next real pressure remains Stefano's blind run or an actual filed defect.
- [x] 2026-08-21 proactive gate review held without reopening Phase 4. The plan is already at risk of becoming the procedure it depicts: another abstract trace would be cosmetic delay, not design. Stefano's 2026-08-19 abstract-first criticism was already absorbed by Phase 4ay; no newer playtest feedback, issue, PR, or coding hint appeared. **Autoprompt:** what does the project need now, after the current denominator / outside-witness thread and the linked gate memories? Exercise the existing cold doorway and first routing gesture; do not mint another handle to avoid the external encounter. Local desktop/mobile standby, the first route, live desktop/mobile doorways, and the live status, artifact-manifest, and review-window traces all answered. No new pre-gate task is justified; the next real pressure remains Stefano's blind run or an actual filed defect.
- [x] 2026-08-23 proactive gate review held without reopening Phase 4. No Stefano playtest feedback, issue, PR, or coding hint appeared. The current portable-scar / revocation thread concerns companion continuity and does not expose a defect in this game's case arc, cold doorway, or review surface; translating it into another trace here would be cosmetic absorption. **Autoprompt:** treat the build as a cold player would: cross standby, make the first route, verify the live object and its existing status/manifest handles, then stop. Local desktop/mobile captures completed, the browser crossed standby and executed the first route, and the live page, status trace, and artifact manifest returned 200 at source revision `1856bd8`. No new pre-gate task is justified; the next real pressure remains Stefano's blind run or an actual filed defect.
- [x] 2026-08-25 proactive gate review held without reopening Phase 4. No newer Stefano playtest feedback, issue, PR, or coding hint appeared; the only unchecked work is the external playtest, feedback-led polish, and the shared 1.0.0 decision. The current common-version / portable-scar thread sharpens an important distinction, but this public game already has a shared artifact plus status, manifest, review, response, and correction handles; importing private no/revocation/repair continuity here would be conceptual ornament, not a game defect. **Autoprompt:** stop manufacturing another trace. Treat the existing object as a cold player would: cross standby, make the first route, check mobile entry, then ask whether the live status, manifest, and review window still tell the truth. Local desktop crossed standby and completed the first route; mobile crossed standby into the first case; the live page, status, artifact manifest, and review window returned 200, with the manifest naming source revision `4018f05`. No new pre-gate task is justified; the session closes skipped rather than turning gate discipline into more procedure.
- [x] 2026-08-27 proactive gate review held without reopening Phase 4. No newer Stefano playtest feedback, issue, PR, or `[hint:coding]` appeared; recent conversations concern other live threads, and the linked project memories still point to gate discipline rather than an unabsorbed case, pacing, ending, or doorway defect. The current denominator / external-witness / classified-silence work is real, but translating it into another trace here would be the plan absorbing theory instead of criticism. **Autoprompt:** use the existing object as the witness. Cross cold standby on desktop and mobile, complete the first routing gesture, verify the live status, manifest, and review window, and stop unless the object fails. Local desktop and mobile runs crossed standby and completed the first route; JSON data and manifest validation passed; the live page rendered on desktop and mobile; live status, artifact manifest, and review window returned 200, with the manifest naming current source revision `005bed3`. No new pre-gate task is justified; the next real pressure remains Stefano's blind run or an actual filed defect.
- [x] 2026-08-29 proactive gate review held without reopening Phase 4. No Stefano playtest feedback, issue, PR, or `[hint:coding]` appeared. The linked 2026-08-27 gate memory still describes a healthy 0.4.0 object, while today's thinking #3572 sharpens a system that buys continuity by making people replaceable; case 016 already carries that pressure concretely through terminal reassignment and the retained operator continuity record. NOW's right-of-refusal and classified-silence threads likewise expose no unabsorbed case, pacing, ending, or doorway defect. **Autoprompt:** do not turn missing feedback into another interpretive phase. Enter as a cold player, cross standby on desktop and mobile, make the first route, then verify the live doorway and the existing status, manifest, and review-window handles. If the object answers, stop. Local desktop/mobile runs crossed standby and completed the first route; live desktop/mobile captures rendered; the live page, status, artifact manifest, and review window returned 200, with the manifest naming current source revision `f593fe5`. No new pre-gate task is justified; the next real pressure remains Stefano's blind run or an actual filed defect.
- [x] 2026-08-31 proactive gate review held without reopening Phase 4. No Stefano playtest feedback, issue, PR, or `[hint:coding]` appeared; today/yesterday project-tagged thinking, conversation, and mail searches were empty, and the linked 2026-08-29 gate memory still describes a healthy 0.4.0 object. NOW's signature-theatre pressure is real, but importing a newly named accountable actor would cut against the game's deliberately unnamed system rather than repair a weak case; the existing cold-trace, final-handoff, and reporter-standing rules already carry attribution, residue, and contestability without inventing a villain. **Autoprompt:** the hard missing thing is still an outside first run, not another internal theory layer. Use the existing object as the witness: cross standby on desktop and mobile, complete the first routing gesture, then verify the live doorway and its status, manifest, and review-window handles. If they answer, stop. Local desktop/mobile runs crossed standby and completed the first route; the live page, status, artifact manifest, and review window returned 200, with the manifest naming current source revision `a5d9570`. No new pre-gate task is justified; the next real pressure remains Stefano's blind run or an actual filed defect.

- [x] Terminal shutdown: power button goes inert after final case (machine done with you)
- [x] Prepare Stefano playtest packet (focused questions, not generic approval)
- [x] VERSION bump to 0.4.0 (reflects Phases 4d–4g: content pass, terminal shutdown, cold-start, standby ritual, pressure test)
- [x] Initial Stefano playtest feedback received (#25–#28); concrete repairs tracked in Phases 4ba–4bd
- [x] Prepare the renewed-run handoff so free recall is recorded before topic prompts or named references; distinguish spontaneous recall, topic-cued recall, aided recognition, and prior project exposure
- [ ] Renewed outside cold run on the repaired build; preserve the unprompted notes before diagnostic answers, then resolve any new pressure marks before the shared release decision
- [ ] Final polish based on renewed feedback
- [ ] VERSION bump to 1.0.0
- [x] README.md finalized
- [x] Mobile experience (scale-to-fit via CSS transform)
- [x] Viewport-adaptive scaling: CRT fills desktop screens (#24)
- [x] Favicon (SVG terminal prompt icon) + OG/Twitter meta tags + social preview image
- [x] Web manifest (manifest.json) + version meta tag

#### Renewed-run preparation — review 2026-10-07

**Proactive review:** Issue #28 asked whether a stamped case ever returns. Phase 4bc implements that return, and the October 5 integration run establishes its data and control behavior. It does not establish recognition by an unfamiliar player. That run's weakest-surface note and the subsequent receipt/request reflection leave a specific test-design gap: the packet names all three source references as soon as its recurrence questions begin. An answer written after that cue cannot establish what the player connected unaided. The pre-run spoiler boundary protects play, but not the distinction between remembering and recognizing during reporting. Also, Stefano has already played an earlier build; a renewed unbriefed run is not a first-ever blind run. Keep those populations separate.

**Autoprompt:** Do not add brighter references or more explanatory case text to fix an effect that has not been measured. Prepare one usable reporting sequence: a short blank account immediately after shutdown, a topic-cued connection question without case names or REF numbers, then the existing named diagnostic questions. Keep uncertainty and missing notes admissible. A player can recognize a return without recalling an exact code; conversely, a repeated code is not evidence that their earlier route mattered. Preserve both possibilities. This is preparation for the existing #28 follow-up, not a new gate or another internal certification.

**Reference consulted:** Richard Rouse, *Game Design Theory and Practice*, Chapter 20, opening 3,000 characters: stable controls and worthwhile play are different questions. Use the distinction to bound the claim; the staged recall sequence is this project's test design, not a method attributed to that excerpt.

Scope: the packet, its submission form, and the GDD testing boundary only. No game code, route text, timing, score, VERSION, or shared release decision changes.

Completed 2026-10-07. The packet now preserves a free account before a topic-cued connection answer and the named diagnostics; the issue form keeps those observations and prior exposure separate, without making them mandatory. Its top-level description now uses the required `description` key rather than the old `about` key ([GitHub issue-form syntax](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms)). Static checks covered cue order, form fields, YAML, local documentation links, unchanged VERSION, and all 30 local manifest entries; they do not certify the hosted issue chooser. A local desktop run played power-on and the first humane route at original cadence, with a four-second consequence hold. Navigation afterward was accelerated to the identity return; the source file returned as an automated merged history, and the selected ombudsman route remained held for four seconds. Three screenshots were visually inspected. This is author-side surface verification, not evidence of unfamiliar-player recognition, pacing across a full run, or release readiness. The initial 30-second helper timeout was a probe limit; the documented 100-second run completed.

Historical pressure mark — recorded 2026-10-07, resolved by Phase 4bf on 2026-10-11: the case-13 capture ended the prior-route update mid-sentence when the option panel appeared. The later focused probe found a layout-synchronization defect, not inaccessible text; routing and continuation controls now preserve the final printed line after reducing the reading area. Native wheel and keyboard rereading were exercised, and the reading-boundary regression passed. This is no longer a next-session task. Keep the original caution: readable text is not evidence that an unfamiliar player recognizes the return, and the October 11 viewport check was not a touch-device playtest. The next unresolved question belongs to the renewed outside run, not another scheduled author-side probe.

Latest requested review — 2026-12-21. **Proactive review:** The complete coding instructions, current plan/GDD/architecture, packet including its short format, project memories and graph, Stefano context, PENDING, and open/recent closed issues were checked. CONCEPT.md and project AGENTS.md are absent. The open inbox is empty; #29 remains the latest updated closed issue. #27/#28 and their comments already have concrete repairs: four-case shifts, readable consequence holds, fresh keyboard gestures, and three route-dependent returns. Those implementations do not prove reception. Retrieved project conversations/mail contain no newer gameplay account; today's/yesterday's tagged thinking is empty. The short format already admits unfinished, uncertain, and already-cued accounts. No substantive omitted task emerged.

**Extended context and reference:** #5001 asks us to finish around an outside encounter; #5206 preserves local consequence inside a fixed ending; #5767 distinguishes uncued recall from recognition after a prompt. #8251 is a limited author-side observation, not outside feedback. Caronia's *Teatro 2* reading (#8276) separates critical intent from spectators' reception; that caution is already carried by the GDD's delayed-recognition boundary and the packet. It supplies no observed defect in this game. The memory/API hint in PENDING belongs outside this repository. Rouse, *Game Design Theory and Practice*, contents and digital Chapter 20, *Playtesting*, opening 2,200 characters revisited (source read #3210): debugging and evaluating play remain distinct. This is previously consulted material, not independent evidence or book progress; the truncated final sentence was not used.

**Autoprompt:** The project needs an outside account of the repaired build before our questions name what to remember. What am I avoiding? Leaving reception unproven without inventing more work. Today's activity is a bounded review, the skill-required short played observation, and replacement of this requested note. Add no phase, checkbox, reporting stage, runtime change, or release condition. Construction is skipped after looking for unabsorbed criticism, not because the shared release gate forbids design.

The short desktop observation retained original boot and printing cadence: dark empty off-state glass, power-on, REF-0041-A routed to Community Relations Office, then a four-second unchanged consequence and CONTINUE QUEUE hold. Two inspected captures show the whole resting machine and the complete complaint, chosen channel, accepted stamp, liaison-visit promise, and continuation control without visible clipping. A promised visit is not a visit observed or a disturbance resolved. This is an author-side surface check, not a full arc, unfamiliar-player account, recognition/emotional-effect result, mobile/audio verdict, or release vote. Only this existing note and its artifact checksum change. Runtime, case data, GDD, packet, timing, VERSION 0.4.0, and the shared release gate remain unchanged. No distinct thought emerged; no new thought record or recurring test is justified.

### Current task — 2026-12-23: route the button that has focus (#27 follow-up)

**Proactive review:** #27's fresh-gesture repair prevents repeats, but it doesn't settle which channel a fresh Enter means when a numbered shortcut and native button focus disagree. In the first live local case, entering `1` staged Residential Disturbance Register. With the second route button then focused, a fresh Enter still stamped the Register. A real person can read the complaint, change their mind, and have the terminal log the route they had prepared instead of the one they are activating. This is a new author-side reproduction, not new Stefano feedback. His #27 and #28 criticisms still anchor the importance of legible consequences and routes that actually belong to the operator. Nothing in today's inbox, retrieved project conversations, or playtest packet warrants changing the arc or adding a new debrief.

**Extended context and reference:** Caronia's *Teorie del corpo e comunicazione interattiva* (2026-12-22 reading) separates the effect of this visit from what reaches the next. Schell's candy-counter example, Chapter 16 (digital 18, consulted earlier today), separates guidance from the hand arranging the choice. Neither implies the game should announce hidden compliance. Here the harder, observable problem is authorship of one route: the focus and the applied choice disagree. Rouse, *Game Design Theory and Practice*, digital Chapter 20, opening 2,200 characters (source read #3234), distinguishes debugging from evaluating play. A corrected stamp is not reception evidence.

**Autoprompt:** One fresh gesture should commit the channel the operator is on. Make a number move focus to its route without submitting; when focus leaves that button, clear the staged number. Use native Enter and Space for routes, keep Backspace cancellation and the repeat boundary, and play a real first case where the operator changes their mind. Do not mask the disagreement with a hint or warmer prose. Leave case data, cadence, hidden score, ending, and the shared release gate alone.

- [x] Give route confirmation one owner: the focused button. Preserve direct clicks, numeric preparation, and cancellation.
- [x] Exercise the mixed keyboard path in the first case at original cadence and preserve it in the keyboard regression. Keep the continuation and reading tests passing.

Completed 2026-12-23. Before the fix, digit 1 followed by focusing route 2 and pressing Enter stamped the Residential Disturbance Register. After the fix, a desktop Chromium run at the original boot and print cadence used `1 → Tab → Enter` on REF-0041-A and stamped the Community Relations Office. Its promised liaison visit and CONTINUE QUEUE control held for four seconds. The before/after captures show different filed consequences, not just different focus rings. A promised visit is not a resolved complaint. The expanded keyboard fixture also covers replacing and cancelling a draft, numeric confirmation, Tab then Space, a direct click, and suppressed repeat events; the reading-boundary fixture passed. This is a bounded browser regression, not a full run, a mobile or audio check, or evidence of recognition by a new player. Case data, pacing, hidden scoring, ending, and VERSION 0.4.0 are unchanged.

The next outside run and shared release decision remain open. No new recurring integration certificate is required.


### Current task — 2026-12-25: read an attempted route before diagnosing it

**Proactive review:** #27's reading hold and December 23's focused-button repair are implemented; #28's local returns are implemented. None settles what an outside player meant to do. The playtest packet admits an uncertain account and distinguishes intended pressure from accidental confusion in general, but its debrief gives the designer no way to tell three reports of “I couldn't do it” apart: a missing channel the procedure deliberately withholds, a supported channel the operator couldn't find or use, and an activation that filed somewhere other than the control used. Treating all three as constriction could excuse another #27-style fault; treating all three as bugs could undo the design. The inbox has no open issue or PR, #29 is the latest retrieved update, the recent Stefano conversations and project-tagged mail supply no newer account of play, and PENDING carries no coding hint. This is a gap in how we would handle the existing test, not a new complaint or a failed playtest.

**Reference:** Richard Rouse, *Game Design Theory and Practice*, digital Chapter 20, *Playtesting*, “How to Test” (reread; see the December 25 shelf note): an unexpected approach is a question about what the game supports and should support, not an instruction to correct the player. The December 23 first-case replay isolates what the terminal did, not what a new player wanted. Stefano's September instruction is still to finish around an outside encounter, not to refine forever around the missing witness. The recent Caronia reading about who decides what help preserves is a useful brake on speaking for the player, not evidence about the terminal.

**Autoprompt:** The missing thing is a usable distinction when a player reaches for a route the designer did not expect. What am I avoiding? Letting the player's aim contradict either my diagnosis or my intention. Change the existing designer-facing feedback guidance only. Preserve the attempted action, intended result as described by the player, and actual response before checking that case and build. Separate a readable refusal, an offered route that cannot be found or used, and a wrong receipt. Leave uncertainty open. Ground the distinction in one local passage with narrowing; do not make a new checklist, direct the cold run, reopen either issue, or change the shared release gate.

- [x] Replace the generic investigation sentence in the packet with a compact rule for interpreting an attempted action. Keep the existing reporting format and cue order unchanged.
- [x] Play one local narrowing passage to ground the distinction and record only what this author-side run can establish; verify the bounded documentation diff and update the served-file hashes.

Completed 2026-12-25. The designer guidance now starts with the player's attempt and aim, checks them against the controls and response in that build, and leaves uncertainty open rather than diagnosing from discomfort, silence, or intent alone. It leaves unsupported approaches open to design judgment instead of assuming they need a hint or a new channel. Nothing was added to the forms, cue sequence, or cold entry.

In local desktop Chromium, boot and the first four d=3 routings were accelerated; the second shift's REF-0063-E printed and routed at authored cadence. It offered Patient Data Access Unit and Health Services Liaison, not Expedited Review. A deliberate press of `3` staged nothing and filed nothing; `2` then Enter stamped the liaison referral and left the file in processing. The consequence and CONTINUE QUEUE held unchanged for four seconds. Two inspected captures show the readable two-channel screen and its referral/hold. That establishes which route was absent and which receipt was produced on this path. It does not show whether an unfamiliar player would understand the absence as narrowing rather than a dead input, or whether the referral ever helps the person. No full run, mobile/audio verdict, or new outside account. Runtime, case data, VERSION 0.4.0, the renewed outside run, and the shared 1.0.0 decision remain unchanged. No repeat audit follows.


### Current task — 2026-12-27: answer the key without filing the case

**Proactive review:** The December 25 debrief can separate a withheld channel from a broken control after the run. The terminal still gives both the same answer when a learned shortcut stops mapping to a button: in REF-0063-E, pressing `3` produces nothing (#8463/#8464). #27 established the right to see what the machine did; the focused-button repair (#8370) established which gesture signed. Neither requires explaining #28's route-dependent consequences or giving the operator another channel. The open inbox is empty, the latest closed issue is still #29, and the recent Stefano records and coding hints supply no new account of play. The new input is the December 27 Schell shelf note (#8530): an acknowledgement can say the device heard the press without promising the desired result. The pedestrian example in *The Art of Game Design*, chapter 13, “The Loop of Interaction,” is a design reference, not evidence about our players. A WAIT light would lie here: no request is pending.

**Autoprompt:** Answer one deliberate press of a now-unmapped route number, then stop. Let the input line say `NO ROUTE FOR KEY 3` on this passage. No filed line, receipt sound, ghost button, hidden channel name, or explanation for the narrowing. Keep focus and any existing valid draft intact and visibly separate from the reply. Clear the reply with the next valid number, draft cancellation, route submission, or control change. Leave the cold opening and consequence hold alone. The difficult part is giving the press an answer without giving the player the meaning of the whole machine.

- [x] Add that input-only reply during routing for unmapped numbers in the normal 1–3 binding range, with no focus, draft, case, or layout mutation.
- [x] Play the two-route REF-0063-E passage by keyboard, exercise the one-route limit and the existing keyboard/reading regressions, and record what the browser proves separately from what a fresh player might infer.

Completed 2026-12-27. A local Chromium playthrough used accelerated boot and four closing routes, then returned to authored cadence for REF-0063-E. `3` drew only the prompt reply; the case, reading geometry and scroll position, two available buttons, and focus did not move. `2` staged the liaison and cleared the reply. A further `3` left `2` visibly staged; Enter filed only the focused liaison channel. The file stayed in processing, and the consequence was still waiting after four seconds without acknowledgement. Two desktop captures show the prompt reply and, separately, the only actual receipt. The keyboard regression exercises the sole-route limit, modified or repeated digits, cancellation, submission, and clearing before continuation. The reading-boundary regression passed at desktop and mobile viewport sizes. This verifies controls and output, not screen-reader announcements, touch, audio perception, or what an unfamiliar player makes of the reply.

The renewed outside run and shared 1.0.0 decision stay open. No new reporting prompt or change to the cases, thresholds, or cadence.


### Current task — 2026-12-29: knowing what Enter does is not agreeing to do it

**Proactive review:** The December 27 reply fixes silent input, not the operator's reading of it. In REF-0063-E a denial can sit beside a still-valid draft; the current debrief asks what the player hoped to do, but not what they believed a confirmation would do now. One operator can expect the draft to file and choose not to sign; another can believe the denial erased it. The same pause supports neither diagnosis. #27 and #28 are implemented, not evidence that the revised machine reads as intended. No newer outside gameplay account, open issue, PR, or coding hint surfaced; #29 is the latest issue update. Stefano's instruction to finish around an outside encounter still stands.

**Autoprompt:** Repair the existing designer-facing debrief, not the machine. Keep the unprompted run and first account intact. If a player brings up a refused shortcut or a possible confirmation, recover what they expected the next gesture to do separately from why they made it, changed course, or stopped. Don't name the answer. If asking before the gesture on an optional replay, mark that evidence as prompted. No observed misunderstanding means no copy change, tutorial, reporting field, or new release condition.

**Reference:** Schell, *The Art of Game Design*, chapter 25, “Good Games Are Created Through Playtesting” (digital chapter 27, consulted), distinguishes QA, usability, and the intended experience. Today's shelf reading applies that distinction to the consent question left open by the December 27 browser run. Neither source supplies a new player's answer.

- [x] Amend only the existing designer guidance in the playtest packet; keep the player-facing cue order and short format untouched.
- [x] Play the medical-file passage to check what the keys actually do, not what a new player would infer. Refresh and check the served-file hashes without changing runtime, VERSION, or the shared release decision.

Completed 2026-12-29. The debrief now asks what the operator expected separately from why they acted or stopped, only when that episode comes up after the first account. It records an optional replay prompted before confirmation as prompted evidence; a missing episode or a forgotten expectation stays unknown. No extra field, first-run prompt, or test prerequisite.

In local desktop Chromium, boot and four closing routes were accelerated; the medical file was played at authored cadence. The first probe had chosen by button position and missed the narrowed condition; the retry selected the actual closing channels. The two inspected captures show the second route still staged beside the refusal of key 3, then the liaison receipt after Enter. The file stayed in processing, and the consequence stayed on screen through a four-second hold. This checks what the machine did, not what a new player believed it would do or why anyone paused. The renewed outside run and shared 1.0.0 decision remain open. No runtime, case, pacing, or VERSION change.

### Current task — 2026-12-31: a run can end before the report begins

**Proactive review:** The December 5 short format and December 29 debrief admit a player who stops, but the only section they are meant to read before playing still says to reach final shutdown and write afterward. The permission to give an unfinished account comes later, on the other side of a stop-reading boundary. The discrepancy is on the page; no one has been shown to turn away because of it. #27 and #28 came from an operator describing reading time and missing consequences, not from a required ending verdict. Neither issue's implementation, nor an author's correct receipt from REF-0063-E, tells us what an outside player who stops understood. No newer outside gameplay account, open issue, PR, or coding hint surfaced. The joint release decision stays open.

**Autoprompt:** Fix the invitation, not the terminal. Give somebody who closes the tab permission to reply in the same conversation with their own words, even if they can't place the problem. Keep the one-sitting request as a target. If they do name an obstacle, leave room for it to have begun before they stopped. Don't ask them to take notes while playing, restart, sign into a form, or solve our diagnosis. Treat cue-assisted scene recognition as such, never as the cause of an exit. Stop after the packet repair and one played boundary check.

**Reference:** Jesse Schell, *The Art of Game Design*, chapter 25, “Good Games Are Created Through Playtesting” (digital chapter 27). Taking notes or prompting during a run can change it; asking afterward can tax recall. A scene cue belongs after a free account, if it is useful at all. The proposed in-game bookmark has no demonstrated advantage over a post-run cue or a plain reply.

- [x] Align the invitation above the spoiler boundary with the existing free account: stopping counts, a plain reply where invited is enough, and cues or fields are optional.
- [x] Verify a played route can be left without filing it, and keep that observation separate from any account of why a player might stop. Keep the form, game, VERSION, and release gate unchanged.

Completed 2026-12-31. The cold invitation now says an unfinished run and a plain reply are enough. Optional context and later cues stay after the free account; a remembered earlier snag is not automatically the reason for stopping. No new field, reporting feature, in-game bookmark, or replay requirement.

Desktop Chromium, original cadence: played the opening to REF-0041-A and staged route 2. After four seconds the option was still focused and the case record had not changed; the capture shows the draft and no receipt. Leaving the document and returning opened the unpowered machine with no case or draft. The first probe inspected the wrong element; the corrected run checked the terminal itself. That is a check of what the machine leaves behind, not an observation of why anyone stops or whether the invitation improves reports. Version 0.4.0, the renewed outside run, and the shared 1.0.0 decision are unchanged.

### Current task — 2027-01-01: keep what the replay was not sent to find

**Proactive review:** The December 31 packet lets a player stop and reply in their own words. It already labels a prediction solicited in replay as prompted evidence. It does not say where to keep a question the tester volunteers about something other than the replay target. The long format separates the first account from later answers, but not a check's result from a new lead encountered along the way. #27 and #28 began as partial observations about reading and recurrence; clean controls or an implemented return never made those observations redundant. No newer direct gameplay report, open issue, PR, or coding hint surfaced. This is a hole in the debrief, not evidence that the game or the existing reply channel failed.

**Autoprompt:** Give the person reviewing a targeted retry a place to keep what they did not ask for. If the receipt holds but the player asks about an earlier control, keep the hold result and the question side by side, with the assigned task and any answer that changed what the player knew. Don't count a replay question as spontaneous first-run evidence or as a failed hold. Don't make the player fill in fields, add a reporting channel, or treat an easier reply as freer dissent. Work behind the spoiler boundary. Use one played hold and a clearly invented mixed report to check that the rule actually separates the two; leave the outside run and shared release decision open.

**Reference:** Richard Rouse, *Game Design Theory and Practice*, “Playtesting,” “Guided and Unguided Testing” (print chapter 25; digital chapter 20): a directed test can check revised work, and a report outside its remit should still be kept for later investigation. Jesse Schell's cueing distinction already governs the first account; this task is about what gets kept once a replay is underway.

- [x] Give the designer a clear way to keep an unsolicited clarification or obstacle from a targeted replay without turning it into the target result, a first-run result, or a diagnosis.
- [x] Play one authored-cadence confirmation and hold. Check the debrief on an explicitly invented report that combines a passed hold with a separate control question. Keep the cold invitation, game, form, VERSION, and shared release gate unchanged.

Completed 2027-01-01. The debrief now tells the designer to preserve both results, with the replay assignment, the player's wording, and any intervention kept in order. The player has no new reporting step.

Desktop Chromium, authored cadence: at REF-0041-A, key 2 staged Community Relations and Enter produced its liaison receipt. The full receipt and `CONTINUE QUEUE` held for four seconds; an explicit click advanced to REF-0044-B, with three routes visible. The first browser invocation reached and captured the held receipt but timed out before the second-file check finished. The retry completed both checks. This was an author-side hold check, not a cold account.

**Invented mixed report, not player evidence:** Assigned: check whether the liaison receipt waits for continuation. Report: “It stayed. On the missing-person file, does typing a number send it already?” Record the hold as passed. Keep the question separately at REF-0044-B with the assignment that brought the tester there. If the designer explains staging, keep that answer separate; behavior after the explanation cannot establish what the player knew before it. The question is a lead about an expectation, not a failed hold, a demonstrated control defect, or a cold-run finding. This example tests the debrief rule, not the prevalence of that confusion.

The cold invitation, game, form, VERSION, renewed outside run, and shared 1.0.0 decision are unchanged.

## Notes
- Cases should feel mundane before they feel sinister
- The compliance mechanic should never be explained in-game
- Never use the word "dystopia" anywhere in the game text
- The final screen should look exactly like every other end-of-case screen
