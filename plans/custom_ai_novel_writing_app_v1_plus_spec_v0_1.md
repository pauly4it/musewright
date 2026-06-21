# V1+ Spec v0.1: Local-First AI Novel / Series Writing App

_Last updated: 2026-06-21_

## 1. Purpose

This document defines the **V1+ release** for the local-first AI novel / series writing app. V1+ begins after the MVP and V1 specs are complete. It is the bridge release between a solid local writing/canon app and the deeper V2 product. V1+ should make the app meaningfully useful for a real long-form fiction project while deliberately avoiding the full V2 scope of advanced automation, mature multi-provider routing, image generation, scriptwriting, and full research intelligence.

V1+ should focus on six outcomes:

1. Add flexible **writing modes** for different levels of planning certainty.
2. Make AI assistance more context-aware, spoiler-aware, and reusable across manuscript, outlines, bios, research, canon, and planning surfaces.
3. Introduce the first real **character knowledge ledger**, contradiction inbox, and continuity review workflow.
4. Add reading-level tracking, richer prose diagnostics, and repetition/style tools.
5. Add the first version of project/idea/progress tracking to help manage multiple writing projects.
6. Introduce provider/model architecture that can route to cloud providers, local AI, local network AI, and offline mode later, while still keeping the release practical.

## 2. Relationship to MVP and V1

### 2.1 MVP recap

The MVP establishes the minimum viable local writing loop:

- local personal app runtime;
- project container;
- manuscript editor with chapters/scenes;
- basic story bible/canon, characters, research notes, and timeline;
- OpenAI-backed AI actions through a provider abstraction seam;
- user-initiated AI completions/checks;
- no automatic manuscript/canon/research changes;
- basic backup/export and context control;
- evidence/rationale display for AI outputs.

### 2.2 V1 recap

V1 turns the MVP into a dependable writing app:

- stronger long-form editor;
- richer project workspace;
- cross-surface AI actions;
- V1 prose diagnostics;
- early continuity intelligence;
- location/timeline/character foundations;
- evidence-first AI warnings;
- local runtime/data hardening;
- OpenAI default through a task-level provider interface.

### 2.3 V1+ role

V1+ should not be treated as “V2 early.” It should complete the highest-value missing bridge capabilities that make the app feel distinctive:

- writing-mode-aware AI behavior;
- user-controlled context presets;
- reading-level and style consistency;
- knowledge-ledger basics;
- contradiction inbox and resolution workflow;
- project dashboard and idea inbox;
- initial multi-provider/local-AI plumbing;
- research mode and source/citation foundations;
- version-safe backup/restore/import foundations.

## 3. V1+ Product Thesis

V1+ should make the product feel like a **story intelligence workspace** rather than only a manuscript editor with AI commands.

A V1+ user should be able to say:

- “This story has a definitive ending; help me keep scenes moving toward it.”
- “This other project is discovery-written and open-ended; don’t over-warn me about tangents yet.”
- “Check whether this POV character knows this fact yet.”
- “Flag reading-level spikes in this chapter and suggest simpler alternatives.”
- “Track my projects and ideas so I can see what’s close to completion.”
- “Use OpenAI for now, but let me configure alternate providers/local AI without rewriting the app.”
- “Show me what evidence produced this warning, and let me mark it as intentional.”

## 4. V1+ Entry Criteria

V1+ starts after V1 has delivered:

1. Stable local app runtime on Apple Silicon Mac.
2. Reliable project persistence and backup/export.
3. Project hierarchy: book/part/chapter/scene.
4. Core manuscript editor and scene metadata.
5. Character, location, timeline, research, and canon records.
6. OpenAI-backed AI task layer behind a provider abstraction.
7. Cross-surface AI action framework.
8. Basic prose checks and continuity checks.
9. Scene/chapter summaries and project-wide search.
10. No automatic content mutation: all AI generation and edits require explicit user action/approval.

Any missing V1 P0 should be completed before V1+ features are considered stable.

## 5. V1+ Non-Goals

V1+ should **not** attempt to deliver:

- full V2 multi-provider orchestration with polished task routing UI;
- mature offline local-only AI research using local knowledge bases;
- full source-aware web research assistant;
- advanced historical plausibility checking;
- full retcon assistant;
- automated setup/payoff detection;
- full character arc automation;
- image generation;
- audio/audiobook generation;
- video generation;
- TV/movie script mode;
- production SaaS, accounts, billing, or collaboration;
- publication-quality EPUB/PDF export.

V1+ may include data-model, service, and UI seams for these, but should not delay the V1+ core release to finish them.

## 6. Core V1+ Principles

### 6.1 User-initiated AI only

AI completions, rewrites, checks, extractions, and research actions must always be initiated by the user or run as an explicitly requested review command. V1+ may queue or surface findings, but it must not silently alter manuscript text, outlines, character bios, canon, research, or metadata.

### 6.2 Suggestions are staged, never silently applied

AI-generated text or extracted facts must be staged. The user can insert, save, reject, edit, mark intentional, defer, or turn into a task.

### 6.3 Cross-surface AI is mandatory

V1 established the framework. V1+ should make it feel consistent across:

- manuscript prose;
- chapter outlines;
- scene cards;
- character bios/details;
- location profiles;
- research notes;
- story/universe background;
- canon records;
- timeline events;
- idea records.

The same core actions—suggest, continue, summarize, extract, check, explain, and brainstorm—should be available where they make sense.

### 6.4 Context scope must be visible and controllable

The user should know whether an AI request used current paragraph, scene, chapter, previous manuscript only, full manuscript, future outline, research notes, character knowledge, or author omniscient mode.

### 6.5 V1+ should introduce automation as review queues, not automatic edits

V1+ can add more detection: canon conflicts, knowledge issues, repeated openings, reading-level spikes, unresolved threads, etc. But these should appear as issues, comments, reports, or tasks—not as automatic modifications.

### 6.6 Provider-neutral architecture becomes user-configurable

MVP/V1 use OpenAI by default. V1+ should expose enough provider/model configuration that the app can begin using other providers or local endpoints without feature code knowing provider-specific details.

## 7. V1+ Release Themes

## Theme A — Writing modes and planning certainty

V1+ should support different writing styles and planning certainty levels. The app should not assume every project has a fixed ending or a detailed outline.

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1P-A1 | Add project-level writing mode setting | P0 | Supported modes: definitive ending, general story arc, known scenes/beats without clear ending, open-ended discovery. |
| V1P-A2 | Definitive ending mode | P0 | AI checks current scenes against known ending and planned character/story outcomes. |
| V1P-A3 | General story arc mode | P0 | AI can reason against a broad trajectory without requiring a fixed ending. Full arc-development support remains V2. |
| V1P-A4 | Scenes/beats mode | P1 | User can store known beats/scenes and ask AI for connections, ordering, and possible arcs. Full beat clustering is V2. |
| V1P-A5 | Open-ended discovery mode | P2 | App relaxes tangent/arc drift warnings and emphasizes exploration, alternatives, and emerging themes. |
| V1P-A6 | Mode-aware warning sensitivity | P1 | Continuity warnings stay strict; arc/tangent warnings vary by mode. |
| V1P-A7 | Mode-aware AI prompts | P1 | Suggestions should change depending on whether the user wants convergence to an ending or open exploration. |

### Acceptance criteria

- User can set a writing mode per project and change it later.
- AI responses and reports display which writing mode influenced the output.
- Definitive ending mode can store planned ending, protagonist outcome, major reversal, and target thematic endpoint.
- Open-ended mode does not constantly flag exploratory choices as tangents.
- Scenes/beats mode allows loose beat capture without requiring chapter placement.

## Theme B — Context presets and spoiler-aware AI control

V1+ should make context selection an explicit user-facing capability, not just an internal prompt decision.

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1P-B1 | Context presets | P0 | Saved presets for paragraph, scene, chapter, previous-only, full manuscript, future outline allowed, author omniscient, character knowledge only, and research mode. |
| V1P-B2 | Current paragraph mode | P0 | Narrow line-editing context. |
| V1P-B3 | Current scene mode | P0 | Scene-aware edits, completions, and consistency checks. |
| V1P-B4 | Previous manuscript only mode | P0 | Prevent future spoilers during drafting/review. |
| V1P-B5 | Full manuscript mode | P0 | For continuity and developmental review using retrieval/summaries. |
| V1P-B6 | Future outline allowed mode | P0 | AI may use planned future outline and should label when it does. |
| V1P-B7 | Author omniscient mode | P0 | AI can use all available manuscript/canon/outline/research context. |
| V1P-B8 | Character knowledge only mode | P0 | AI answers from a selected character’s knowledge state. V1+ version may be limited to manually tracked knowledge fields. |
| V1P-B9 | Research mode, initial | P1 | AI prioritizes stored research notes and citation fields. Full source-aware assistant is V2. |
| V1P-B10 | Context preview | P0 | User can inspect a summary/list of what context will be sent before an AI action. |

### Acceptance criteria

- Every AI action shows the selected context preset.
- The app warns when future outline/full manuscript context might reveal spoilers.
- Context presets are reusable across manuscript, outline, character, research, and canon surfaces.
- Character knowledge mode never intentionally includes future-only facts unless the user switches to author omniscient mode.

## Theme C — AI writing assistance maturity

V1+ should make AI writing support significantly more useful without making it automatic.

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1P-C1 | Continue from cursor, matured | P0 | User-initiated only; uses selected context preset and length control. |
| V1P-C2 | Multiple continuation options | P0 | Generate multiple choices with labels, tradeoffs, and likely consequences. |
| V1P-C3 | Character-grounded suggestions | P0 | Use character profiles, behavior, knowledge fields, and relationships where available. |
| V1P-C4 | Action suggestions | P0 | Suggest plausible character actions with motivation and scene consequence. |
| V1P-C5 | Style-grounded suggestions | P0 | Use approved style samples/basic style fingerprint when available. |
| V1P-C6 | Spoiler leakage control | P0 | Respect context preset and character/reader/author boundaries. |
| V1P-C7 | Suggestion rationale | P0 | Each option explains why it fits character, scene, arc, style, and mode. |
| V1P-C8 | Conflict/tension suggestions | P1 | Suggest ways to increase tension without creating random tangents. |
| V1P-C9 | Save AI suggestions as alternatives | P2 | Save unused options as linked alternatives, not manuscript text. |
| V1P-C10 | Branch comparison, initial | P2 | Compare saved alternatives at a lightweight level. Full branch analysis is V2. |

### Acceptance criteria

- AI completions never appear unless explicitly requested.
- Generated text is staged and can be inserted, saved as alternative, copied, regenerated, or discarded.
- Each suggestion includes rationale and context preset metadata.
- The user can ask for options in manuscript prose, outlines, scene cards, character bios, research notes, and idea records.

## Theme D — Reading level, readability, and prose consistency

V1+ should add the requested reading-level tracking and deepen V1 prose feedback.

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1P-D1 | Story-level reading level | P0 | Track readability across the whole story/manuscript. |
| V1P-D2 | Chapter-level reading level | P0 | Compare chapters against project baseline/target. |
| V1P-D3 | Scene-level reading level | P0 | Identify localized complexity spikes. |
| V1P-D4 | Complex word deviation detection | P0 | Flag unusually complex words relative to project/scene reading level. |
| V1P-D5 | Simpler synonym suggestions | P0 | Offer simpler alternatives while preserving context and character voice. |
| V1P-D6 | Readability/rhythm diagnostics, matured | P0 | Expand V1 diagnostics into dashboards and inline review. |
| V1P-D7 | Punctuation and dialogue punctuation, matured | P1 | Improve dialogue punctuation checks. |
| V1P-D8 | Narrative style mismatch, matured | P1 | Detect wording mismatches against project style settings. |
| V1P-D9 | Awkward phrasing alternatives, matured | P1 | Offer voice-preserving alternatives. |
| V1P-D10 | Passive voice, adverb, filler, weak wording checks | P2 | Continue as advisory checks with project customization. |

### Acceptance criteria

- User can set a target audience/reading level per project.
- Reading-level deviations are visible at story/chapter/scene levels.
- Complex-word suggestions respect character dialogue, foreign language terms, period vocabulary, and project dictionary.
- User can dismiss a reading-level warning as intentional.

## Theme E — Repetition beyond words and style fingerprint foundations

V1+ should start detecting repeated writing moves, not just repeated words.

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1P-E1 | Repeated gesture detection | P1 | Track gestures such as shrugging, smiling, looking away, jaw clenching. |
| V1P-E2 | Repeated body-language beat detection | P1 | Track repeated physical/emotional beats. |
| V1P-E3 | Repeated scene opening detection | P0 | Initial report for repeated starts. Full pattern analysis is V2. |
| V1P-E4 | Repeated scene ending detection | P0 | Initial report for repeated endings. Full alternatives are V2. |
| V1P-E5 | Approved style samples | P3 | User can mark polished text as style reference. |
| V1P-E6 | Style metrics | P1 | Track sentence length, paragraph rhythm, dialogue density, interiority, description density. Full fingerprint is V2. |
| V1P-E7 | Style drift alerts, initial | P1 | On-demand drift check against approved samples. |
| V1P-E8 | Generation style lock, initial | P2 | Use approved style samples in prompts. Full robust lock is V2. |

### Acceptance criteria

- Repetition reports show exact locations and allow intentional motif/character-habit marking.
- Approved style samples are distinct from rough draft text.
- AI generation can optionally use selected approved style samples.

## Theme F — Character knowledge ledger and character consistency

V1+ should introduce the first meaningful character knowledge system. The full automated knowledge engine is V2, but V1+ should be usable.

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1P-F1 | Character knowledge tracking | P0 | Track what a character knows by scene. V1+ can begin as manual + AI-assisted extraction. |
| V1P-F2 | Knows field | P0 | First-class field/state for known facts. |
| V1P-F3 | Cannot know yet field | P0 | Prevent obvious premature knowledge leaks. Full automation is V2. |
| V1P-F4 | Learns field | P1 | Track what a character learns in a scene. |
| V1P-F5 | Hides field | P2 | Track secrets/concealed facts. |
| V1P-F6 | Believes field, initial | P3 | Track false beliefs at a basic level; fuller belief timeline is V2. |
| V1P-F7 | Suspects field, initial | P3 | Track suspicions separate from knowledge. |
| V1P-F8 | Knowledge timeline, initial | P0 | View knowledge changes by character and scene. Full timeline intelligence is V2. |
| V1P-F9 | Character trait extraction, matured | P1 | Extract traits from manuscript into approval queue. |
| V1P-F10 | Behavior tracking, matured | P0 | Track major actions, promises, behavior, and changes. |
| V1P-F11 | Action consistency checking, matured | P0 | Flag likely contradictions against traits/behavior. |
| V1P-F12 | Motivation consistency checking, matured | P0 | Identify actions lacking motivation. |
| V1P-F13 | Relationship consistency tracking, matured | P1 | Track relationship state changes at a basic level. |
| V1P-F14 | Out-of-character alerts, matured | P0 | Surface evidence-backed OOC alerts. |
| V1P-F15 | Character introduction tracking | P2 | Track first appearances and crowded introductions. |

### Acceptance criteria

- A user can open a character and see known/learned/hidden/cannot-know facts.
- A scene review can flag when POV/dialogue appears to reference facts the character should not know.
- Knowledge warnings include evidence and can be marked intentional, false positive, or resolved.
- Character consistency checks cite profile facts and prior behavior.

## Theme G — Contradiction inbox, issue resolution, and evidence

V1+ should provide a central workflow for reviewing warnings, rather than scattering them across the app.

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1P-G1 | Central contradiction inbox | P0 | Contains canon, continuity, knowledge, setting, timeline, and style warnings. |
| V1P-G2 | Evidence view | P0 | Show conflicting passages, canon facts, research notes, or assumptions. |
| V1P-G3 | Resolution options | P0 | Resolve, ignore, mark intentional, defer, turn into task, update canon, or edit source. |
| V1P-G4 | Severity levels | P1 | Basic low/medium/high severity. Full impact-weighted severity is V2. |
| V1P-G5 | Downstream impact view, initial | P1 | Show likely impacted passages/facts. Full impact graph is V2. |
| V1P-G6 | Evidence snippets | P0 | Every major warning must include supporting text. |
| V1P-G7 | User correction loop | P0 | User corrections influence future checks in the project. |
| V1P-G8 | Confidence labels | P2 | High/medium/low confidence. Full source/evidence weighting is V2. |
| V1P-G9 | Assumption labels | P2 | Label assumptions used in AI reasoning. |

### Acceptance criteria

- The inbox is filterable by issue type, severity, status, scene/chapter, and entity.
- The user can mark contradictions as intentional so they do not repeatedly reappear.
- Resolutions are persisted and auditable.
- AI warnings without evidence are treated as low-confidence suggestions, not hard errors.

## Theme H — Intentional exceptions

V1+ should support intentional creative choices so AI review does not become noisy or authoritarian.

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1P-H1 | Intentional lie marker | P2 | Character-stated falsehoods can be marked intentional. |
| V1P-H2 | Intentional POV shift marker | P2 | Experimental or planned POV shifts can be marked intentional. |
| V1P-H3 | Intentional setting contradiction marker | P1 | Setting contradictions can be marked as clue/unreliable narration. |
| V1P-H4 | Intentional anachronism marker | P1 | Alt-history or stylized anachronisms can be allowed. |
| V1P-H5 | Intentional motif marker | P2 | Repeated phrases/images/gestures can be marked as motif. |

### Acceptance criteria

- Intentional exceptions are linked to issue, passage, scene, or canon entity.
- Intentional exceptions can be scoped: passage, scene, chapter, character, location, project.
- Exceptions reduce repeated warnings without disabling entire checker categories.

## Theme I — Story/canon continuity and early retcon support

V1+ should deepen canon intelligence but stop short of the full V2 retcon assistant.

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1P-I1 | Canon conflict detection | P0 | Detect conflicts between manuscript text and approved canon. Full automation matures in V2. |
| V1P-I2 | Auto-extract canon facts, matured | P0 | Extraction from scenes/chapters into approval queue. |
| V1P-I3 | Canon confirmation workflow, matured | P0 | Approve/edit/reject/mark uncertain/merge extracted facts. |
| V1P-I4 | Scene-specific context retrieval, matured | P0 | Retrieve relevant canon for a scene or AI action. |
| V1P-I5 | Spoiler-aware canon context, matured | P0 | Respect author/reader/character knowledge scopes. |
| V1P-I6 | Canon versioning, initial | P1 | Track canon changes. Full version/rollback/impact graph is V2. |
| V1P-I7 | Changed fact detection, initial | P1 | Detect when a canonical fact changes and create an issue/task. |
| V1P-I8 | Affected passage search, initial | P1 | Search for likely impacted passages after a fact change. |
| V1P-I9 | Retcon impact detection, limited | P3 | Lightweight impact hints, not full retcon assistant. |

### Acceptance criteria

- Extracted canon facts do not become canon until approved.
- Canon conflict alerts appear in the contradiction inbox with evidence.
- Changed canon facts can trigger a search for affected passages.
- Spoiler-aware context differentiates author-known, reader-known, and character-known facts at least at a basic level.

## Theme J — Timeline, continuity, and setting intelligence

V1+ should improve continuity checks across timeline, characters, settings, and physical context.

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1P-J1 | Story timeline, matured | P0 | Timeline supports chronological vs manuscript order and links to scenes. |
| V1P-J2 | Character availability tracking, matured | P0 | Flag simultaneous or implausible appearances. |
| V1P-J3 | General continuity alerts, initial | P0 | Central continuity checks for dates, locations, knowledge, injuries, clothing, objects, relationships. Full coverage is V2. |
| V1P-J4 | Event dependency tracking, matured | P1 | Track prerequisites and missing event dependencies. |
| V1P-J5 | Location profile database, matured | P0 | Richer location profile fields and AI context availability. |
| V1P-J6 | Setting description extraction, matured | P1 | Extract setting facts into approval queue. |
| V1P-J7 | Environment consistency checking | P2 | Flag contradictory descriptions of places. |
| V1P-J8 | Time-of-day consistency, initial | P2 | Basic checks for obvious lighting/time conflicts. Full plausibility is V2. |
| V1P-J9 | Weather/season consistency, matured | P2 | Basic metadata/reporting. |
| V1P-J10 | Sensory detail tracking, matured | P2 | Track sensory detail usage by scene/location. |
| V1P-J11 | Scene blocking clarity, initial | P3 | On-demand review for confusing staging. Full layout-aware checks are V2. |

### Acceptance criteria

- Timeline view can show manuscript order and story order.
- Character availability conflicts are visible in the contradiction inbox.
- Location facts can be extracted and confirmed like other canon facts.
- Environment consistency warnings show both conflicting passages.

## Theme K — Pacing, structure, arcs, threads, and developmental review

V1+ should add useful developmental intelligence without pretending to be a full human developmental editor.

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1P-K1 | Scene purpose classifier, matured | P0 | Classify scene purpose and flag missing/unclear purpose. |
| V1P-K2 | Pacing diagnostics, matured | P0 | Report slow sections, exposition density, action/dialogue imbalance, and repeated beats. |
| V1P-K3 | Pacing report | P0 | A consolidated report for scene/chapter/act. |
| V1P-K4 | Chapter break suggestions | P1 | Suggest breakpoints with rationale. |
| V1P-K5 | Reader hook analysis | P1 | Assess chapter endings for forward momentum. |
| V1P-K6 | Tension curve, initial | P1 | Manual or AI-estimated tension values. Full interactive curve is V2. |
| V1P-K7 | Emotional arc curve, initial | P0 | Initial emotional intensity/character state tracking. Full analysis V2. |
| V1P-K8 | Theme tracking, initial | P0 | Manual/AI-assisted theme tags. Full theme analysis V2. |
| V1P-K9 | Theme report, initial | P0 | Basic report on theme occurrences and gaps. Full report V2. |
| V1P-K10 | Structure model support, initial | P1 | Optional template/checklist support. Full customizable templates V2. |
| V1P-K11 | Tangent detection, initial | P1 | Mode-aware tangent warnings. Full automation V2. |
| V1P-K12 | Unresolved thread tracking | P1 | Track questions, promises, mysteries, conflicts, and emotional beats. |
| V1P-K13 | Setup/payoff linking, initial | P1 | Manual setup/payoff links. Detection is V2. |
| V1P-K14 | Missing payoff alerts, initial | P1 | Initial alerts for manually tracked setups. Full automatic detection V2. |
| V1P-K15 | Unprepared payoff alerts, initial | P1 | Initial review for major events lacking setup. Full detection V2. |
| V1P-K16 | Relationship arc tracking, initial | P1 | Basic relationship state/arc tracking. Full automation V2. |
| V1P-K17 | Subplot tracking, initial | P2 | Manual subplot records and scene links. |
| V1P-K18 | Unnecessary character detection, initial | P2 | Review minor character roles. Full automation V2. |
| V1P-K19 | Overstuffed chapter alerts, matured | P2 | Warn about too many new characters/details/locations. |

### Acceptance criteria

- Scene cards can show purpose, conflict, outcome, thread links, and arc relevance.
- User can run a pacing/developmental review by scene, chapter, or act.
- The app can track unresolved threads and manual setup/payoff links.
- Developmental warnings are advisory and mode-aware.

## Theme L — Project tracking, ideas, and workflow motivation

V1+ should begin helping manage multiple projects and early-stage ideas.

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1P-L1 | Project status and progress dashboard | P0 | Track project status, progress, word count, last edited, draft state. Full motivation signals mature in V2. |
| V1P-L2 | Idea inbox | P0 | Capture simple ideas not yet projects or linked to existing projects. |
| V1P-L3 | Progress motivation signals, initial | P0 | Show projects close to completion, stalled projects, next-step suggestions. |
| V1P-L4 | Draft status per section | P1 | Section-level status visible in dashboard and project views. |
| V1P-L5 | Revision task generation | P2 | Convert issues/reports into tasks. |
| V1P-L6 | Per-scene checklist | P2 | Track line edit, continuity check, research verification, etc. |

### Acceptance criteria

- User can create an idea without creating a full project.
- User can promote an idea to a project or link it to an existing project.
- Dashboard shows all projects with status/progress metadata.
- Issues from contradiction inbox or reports can become tasks.

## Theme M — Research, citations, foreign language, and reference foundations

V1+ should not try to become a full web research product yet, but should lay the foundation.

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1P-M1 | Research-to-scene linking, matured | P0 | Link research notes/facts to scenes and canon entities. |
| V1P-M2 | Research mode, initial | P1 | AI prioritizes stored research notes. Full source-aware assistant V2. |
| V1P-M3 | Source-aware research assistant, initial | P1 | Basic cited-answer workflow may rely on user-provided sources/notes. Full web research V2. |
| V1P-M4 | Period language checker, initial | P1 | On-demand obvious anachronism/slang checks. Full research-backed checker V2. |
| V1P-M5 | Historical plausibility against notes, initial | P2 | Check against stored notes, not full web fact base. |
| V1P-M6 | Image/visual reference boards, initial | P2 | Store visual references; image generation remains V2. |
| V1P-M7 | Human development research notes | P2 | Store and link notes for coming-of-age/human development topics. |
| V1P-M8 | Location research notes | P2 | Store and link geography, architecture, transportation, dialect, law, weather notes. |
| V1P-M9 | Citation management, initial | P3 | Basic citation/source fields. Full citation propagation V2. |
| V1P-M10 | Foreign names spelling support, matured | P0 | Accept names such as Aleksander without false correction. |
| V1P-M11 | Native word/swear support, initial | P2 | Allow character/project-specific foreign vocabulary. |
| V1P-M12 | Non-native English dialogue support, initial | P2 | Character language profile; full speech generation V2. |

### Acceptance criteria

- Research notes can be linked to scenes, characters, locations, and canon facts.
- Stored research facts can be included in AI context.
- Foreign names and accepted foreign words are treated as project vocabulary.
- The app differentiates cited research, uncited notes, AI inferences, and user-authored canon.

## Theme N — Provider, local AI, privacy, and portability

V1+ should introduce the first user-facing provider/model controls and local/offline foundations while keeping OpenAI as the default.

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1P-N1 | Provider abstraction seam, completed | P0 | V1+ should complete the seam begun in MVP/V1. |
| V1P-N2 | Task-specific provider routing, initial | P0 | User can assign specific task classes to specific providers/models. Full routing V2. |
| V1P-N3 | Multi-provider cloud support, initial | P0 | Add at least one additional cloud or aggregator option beyond OpenAI, or equivalent adapter support. Full provider set V2. |
| V1P-N4 | Local on-device AI support, initial | P0 | Add support for local model endpoint or local inference adapter. Full local AI V2. |
| V1P-N5 | Local network AI support, initial | P1 | Support LAN endpoint configuration. |
| V1P-N6 | Full offline AI mode, initial | P1 | Offline writing mode already exists; V1+ should allow local-only AI where configured. Full offline research limitations must be explicit. |
| V1P-N7 | Model selection UI | P0 | Choose model/provider per task class or action. |
| V1P-N8 | No-training policy tracking | P0 | Store/display provider data-use notes. Full policy-aware warnings V2. |
| V1P-N9 | Local-first storage, completed | P0 | All project data remains local and portable. |
| V1P-N10 | Backup and restore, completed | P0 | Restore complete project data on another machine. |
| V1P-N11 | Export everything, completed | P0 | Export manuscript, canon, research, timeline, prompts, issues, assets metadata, AI history as practical. |
| V1P-N12 | Plain-text backup, matured | P1 | Markdown/JSON backups for human-readable safety. |
| V1P-N13 | Backup merge/import reconciliation, initial | P1 | Begin handling duplicate/conflicting imports. Full reconciliation V2. |
| V1P-N14 | Offline writing mode, matured | P2 | App remains usable without network. |

### Acceptance criteria

- OpenAI remains the default provider, but task calls do not depend on OpenAI-specific code paths.
- User can configure at least one non-default provider endpoint or adapter slot.
- User can disable cloud AI per project.
- Offline/local mode clearly explains limitations, especially for research.
- Backup/restore includes manuscript, canon, research, issues, prompts, settings, and AI history metadata.

## Theme O — Views and navigation

V1+ should improve navigation for complex projects without building the full V2 visual system.

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1P-O1 | Corkboard view | P2 | Visual scene card arrangement. |
| V1P-O2 | Beat view | P1 | Scene beat list and AI beat suggestions. |
| V1P-O3 | Timeline board, initial | P2 | Basic visual timeline. Full interactive timeline V2. |
| V1P-O4 | Parallel timelines, initial | P2 | Basic filtered tracks by character/subplot/location. Full view V2. |
| V1P-O5 | Project-wide search, matured | P1 | Search across manuscript, canon, research, issues, AI history, and ideas. |
| V1P-O6 | Import manuscript, matured | P2 | Import text/Markdown/DOCX if feasible. |
| V1P-O7 | Import existing notes/story bible, initial | P2 | CSV/Markdown/JSON import mapping. Full importer V3. |
| V1P-O8 | Standard manuscript format | P3 | Basic formatting/export preset. |

### Acceptance criteria

- User can switch between manuscript, corkboard, timeline, research, dashboard, and issue inbox without losing context.
- Search results identify source type and location.
- Imported content can be reviewed before becoming canon/project data.

## 8. V1+ UX Flows

### Flow 1 — Set up a project with a definitive ending

1. User creates or opens a project.
2. User selects **Definitive Ending Mode**.
3. User records planned ending, protagonist final state, key reversal, and major outcome.
4. User drafts or outlines a chapter.
5. User asks: “Does this chapter move toward the ending?”
6. App runs an arc-aware review using selected context.
7. App returns findings with evidence, assumptions, and possible bridging beats.

### Flow 2 — Discovery drafting without over-warning

1. User selects **Open-Ended Discovery Mode**.
2. User writes exploratory scenes and ideas.
3. User asks for next-scene options.
4. App suggests multiple possibilities and labels tradeoffs.
5. App does not aggressively flag tangents unless continuity/canon errors occur.

### Flow 3 — Character knowledge check

1. User opens a scene with POV character selected.
2. User runs “Check character knowledge.”
3. App compares text against known/learned/cannot-know fields.
4. App flags possible knowledge leaks in the contradiction inbox.
5. User marks the warning resolved, intentional, false positive, or updates knowledge/canon.

### Flow 4 — Reading-level review

1. User sets target reading level/audience.
2. User runs story/chapter/scene reading-level report.
3. App shows reading-level deviations and complex words.
4. User asks for simpler alternatives.
5. Suggestions are staged and do not alter text until inserted.

### Flow 5 — Provider routing setup

1. User opens AI settings.
2. OpenAI is default for all tasks.
3. User adds a local or alternate endpoint.
4. User assigns summarization or prose checks to the alternate provider.
5. App logs provider/model used for each AI action.

### Flow 6 — Contradiction resolution

1. User runs a continuity review.
2. App creates issues in contradiction inbox.
3. User opens one issue and sees evidence snippets.
4. User chooses: update canon, mark intentional, create task, ignore, or edit source passage.
5. App records the resolution and adjusts future warnings.

## 9. V1+ Data Model Additions

V1+ should add or mature these entities/fields.

### Project

- writing_mode;
- target_reading_level;
- target_audience/content profile, if not already present;
- provider_routing_config;
- local/offline AI settings;
- project_status;
- progress metadata;
- backup/export metadata.

### Idea

- title;
- description;
- tags;
- status;
- linked_project;
- source/context;
- AI suggestions/alternatives;
- promoted_to_project flag.

### Character knowledge record

- character_id;
- scene_id or timeline_event_id;
- knows[];
- learns[];
- hides[];
- cannot_know_yet[];
- believes[];
- suspects[];
- evidence/source;
- status/uncertainty.

### Issue / contradiction

- issue_id;
- issue_type;
- severity;
- confidence;
- status;
- affected_entities;
- affected_scenes;
- evidence_snippets;
- assumptions;
- resolution_type;
- intentional_exception_id;
- created_by_ai_action;
- provider/model metadata.

### Context preset

- preset_id;
- name;
- allowed_context_types;
- spoiler_policy;
- research_policy;
- character_knowledge_policy;
- max_context strategy;
- default AI action settings.

### Provider/model config

- provider_id;
- provider_type;
- endpoint;
- auth reference;
- supported task classes;
- privacy/no-training notes;
- local/cloud flag;
- offline capable flag;
- default model;
- cost/latency metadata, optional.

### Reading-level report

- scope type: story/chapter/scene;
- readability metrics;
- target comparison;
- complex word list;
- suggested alternatives;
- accepted/ignored state.

### Research fact / citation

- source reference;
- citation metadata;
- confidence/uncertainty;
- linked scenes/entities;
- factual claim text;
- user confirmation state.

## 10. Technical Architecture Notes

### 10.1 AI task routing

V1+ should introduce an AI task router that maps task classes to providers/models:

- generation/completion;
- line edit/prose checks;
- summarization;
- extraction;
- continuity review;
- embeddings/search;
- research/citation tasks;
- classification/scoring;
- local-only tasks.

The task router should support a default provider and per-task overrides. It should log provider/model, timestamp, context preset, prompt template, and output metadata for reproducibility and debugging.

### 10.2 Local and LAN AI

V1+ should support at least an initial adapter pattern for local AI:

- local HTTP endpoint;
- OpenAI-compatible local API;
- optional provider-specific adapters;
- model capability registration;
- clear error messages when local model lacks capability/context length.

Full local AI quality/performance optimization is V2.

### 10.3 Context assembly

Context assembly should be provider-neutral and surface-neutral. It should accept:

- target surface and selection;
- context preset;
- writing mode;
- relevant canon/entities;
- summaries;
- research notes;
- issue history;
- allowed spoiler scope;
- provider/model constraints.

It should produce a context package with a visible user summary and an internal payload.

### 10.4 Backup, restore, and merge

V1+ should provide reliable restore and basic import reconciliation. Merge should begin as conservative:

- never silently overwrite newer data;
- detect duplicate projects/entities;
- show conflicts;
- allow keep local, keep imported, duplicate, or skip;
- log merge decisions.

Full sophisticated merge is V2.

### 10.5 Event and issue logging

AI actions, generated outputs, issue creation, issue resolution, canon changes, imports, exports, and backup/restore should create audit events. This is valuable for personal debugging now and future SaaS/collaboration later.

## 11. V1+ Milestones

### Milestone 1 — Planning modes and context control

- Writing mode setting.
- Context presets.
- Context preview.
- Mode-aware AI action behavior.
- Future outline/no-spoiler/author omniscient modes.

### Milestone 2 — Reading level and prose intelligence

- Story/chapter/scene reading-level metrics.
- Complex word detection and synonym suggestions.
- Mature readability/rhythm diagnostics.
- Repetition beyond words basics.
- Style sample foundation.

### Milestone 3 — Knowledge and contradiction workflow

- Character knowledge fields.
- Initial knowledge timeline.
- Contradiction inbox.
- Evidence view.
- Resolution options.
- Intentional exception markers.

### Milestone 4 — Continuity/canon and developmental review

- Canon conflict detection.
- Mature extraction/confirmation workflow.
- Pacing report and scene purpose classifier.
- Unresolved thread tracking.
- Initial setup/payoff links.
- Timeline/availability improvements.

### Milestone 5 — Project dashboard and research foundations

- Project status/progress dashboard.
- Idea inbox.
- Research-to-scene linking.
- Period language and historical plausibility against stored notes.
- Foreign name/word support.

### Milestone 6 — Provider/local/offline and portability

- Model selection UI.
- Task-specific provider routing initial.
- Alternate cloud provider/adapter slot.
- Local AI endpoint support initial.
- Local network endpoint support initial.
- Backup/restore and export-everything completion.
- Basic import/merge reconciliation.

## 12. Acceptance Criteria Summary

V1+ is complete when:

1. Projects can use different writing modes and AI behavior changes appropriately.
2. AI actions can use explicit context presets and show what context was used.
3. AI writing remains user-initiated and staged across all surfaces.
4. Reading-level reports exist for story, chapter, and scene, with complex-word alternatives.
5. Character knowledge ledger basics exist and can flag obvious knowledge leaks.
6. Contradiction inbox centralizes warnings and supports evidence/resolution/intentional states.
7. Canon extraction/confirmation/conflict workflows are usable.
8. Pacing, scene purpose, unresolved threads, and initial setup/payoff tracking exist.
9. Project dashboard and idea inbox exist.
10. Research notes can link to scenes/entities and basic citations/uncertainty are stored.
11. Foreign names/native words are supported by project vocabulary/language profiles.
12. Provider routing and model selection exist at an initial level beyond OpenAI-only assumptions.
13. Local/offline modes and backup/restore/export are robust enough to move a project to another machine.
14. No AI feature silently changes manuscript, canon, research, outlines, or metadata.

## 13. V1+ Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| V1+ becomes too broad | Release stalls | Keep V2-only features explicitly out of scope; build initial/manual versions. |
| AI warnings become noisy | User stops trusting app | Central inbox, severity, confidence, intentional exceptions, correction loop. |
| Context presets confuse users | AI feels unpredictable | Use visible context preview and clear mode labels. |
| Multi-provider support causes refactor risk | Later V2 work slows | Complete provider/task abstraction before adding many providers. |
| Local AI quality is poor | User misattributes poor results to app | Label provider/model used and explain local/offline limitations. |
| Reading-level checks over-simplify prose | Literary style is harmed | Make checks advisory; respect dialogue, period terms, foreign words, and intentional exceptions. |
| Research checks overclaim accuracy | Factual errors enter canon | Require citations/notes/confidence; label stored research vs AI inference. |
| Project data portability gets complex | User risks losing work | Treat backup/restore/export as P0 and test migrations early. |

## 14. Open Questions

1. Which non-OpenAI provider should be the first V1+ adapter: Anthropic, OpenRouter, Amazon Bedrock, or local OpenAI-compatible endpoint?
2. Should local AI support target Ollama, LM Studio, llama.cpp server, OpenAI-compatible endpoints generally, or another first adapter?
3. Which readability metrics should be shown by default: Flesch-Kincaid, Dale-Chall, SMOG, custom project baseline, or a simplified composite?
4. Should reading-level targets apply differently to narration vs dialogue?
5. Should project dashboard include writing streaks/nudges, or avoid behavior that feels gamified?
6. How should the app store citations: simple URL/source notes in V1+, or structured CSL/Zotero-like metadata?
7. How strict should knowledge-ledger checks be before the full V2 automation exists?
8. Should contradiction inbox include prose/style warnings, or only canon/continuity/story warnings?
9. Should V1+ include lightweight visual timeline/corkboard, or defer most visualization until V2?
10. How should backup merge handle conflicting AI histories and issue statuses?

## 15. Appendix A — Detailed V1+ Feature Rows from Adjusted Scope CSV

The table below includes features whose adjusted initial implementation is V1+ or whose full implementation target is V1+. It preserves the detailed feature-scope context so the CSV remains traceable to this spec.

### AI Governance / UX

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AI-GOV-004 | Cross-context AI writing surfaces | V1 | P0 | V1+ | P0 | Complete/mature from earlier implementation toward: Unified AI assistant available from all major editable content surfaces with context-sensitive prompts and scopes. | AI context control; content model; no auto changes |

### AI Provider Architecture

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AI-ARCH-002 | Provider abstraction seam | MVP | P0 | V1+ | P0 | Complete/mature from earlier implementation toward: Provider abstraction supports multiple cloud, router, local, and LAN providers without major refactor. | OpenAI default; model profiles |
| AI-ARCH-003 | Task-specific provider routing | V1+ | P0 | V2 | P0 | Route specific AI feature categories to specific providers/models. | Provider abstraction seam; model profiles |
| AI-ARCH-004 | Multi-provider cloud support | V1+ | P0 | V2 | P1 | Add configurable support for OpenAI plus at least one other direct provider or OpenRouter. | Provider abstraction seam; task-specific routing |
| AI-ARCH-005 | Local on-device AI support | V1+ | P0 | V2 | P1 | Allow selected features to use a local on-device model if available. | Provider abstraction seam; offline mode |
| AI-ARCH-006 | Local network AI support | V1+ | P1 | V2 | P1 | Allow selected features to target an AI server on the local network. | Home server deployment; task routing |
| AI-ARCH-007 | Full offline AI mode | V1+ | P1 | V2 | P0 | Support no-cloud operation using only local AI and local project knowledge where configured. | Local AI support; local storage; research workspace |

### AI context control

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SF-001 | Current paragraph mode | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Context preview and reliable isolation. | Prompt/context presets |
| SF-002 | Current scene mode | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Automatic relevant canon inclusion. | Scene metadata |
| SF-004 | Previous manuscript only mode | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Reader/character knowledge boundaries. | Spoiler control |
| SF-005 | Full manuscript mode | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Evidence-backed full manuscript retrieval. | Search/summaries |
| SF-006 | Future outline allowed mode | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Spoiler-labeled future knowledge usage. | Writing modes |
| SF-008 | Author omniscient mode | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Evidence/assumption-labeled omniscient mode. | Evidence display |
| SF-009 | Research mode | V1+ | P1 | V2 | P0 | Research-note context mode. | Citation management |
| SF-007 | Character knowledge only mode | V1 | P3 | V1+ | P0 | Complete/mature from earlier implementation toward: Strict knowledge ledger enforcement. | Knowledge ledger |

### AI writing assistance

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PF-071 | Style-grounded suggestions | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Approved style fingerprint. | Context control; story bible; style fingerprint |
| PF-073 | Action suggestions | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Checked against motivation, physical continuity, arc. | Context control; story bible; style fingerprint |
| PF-078 | Suggestion rationale | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Evidence-backed rationale citing canon/prior scenes. | Context control; story bible; style fingerprint |
| PF-067 | Continue from cursor | V1 | P2 | V1+ | P0 | Complete/mature from earlier implementation toward: Selectable context scope, style, character, plot constraints. | Context control; story bible; style fingerprint |
| PF-068 | Multiple continuation options | V1 | P2 | V1+ | P0 | Complete/mature from earlier implementation toward: Options labeled by tone, consequence, risk, arc impact. | Context control; story bible; style fingerprint |
| PF-069 | Character-grounded suggestions | V1 | P2 | V1+ | P0 | Complete/mature from earlier implementation toward: Automatic relevant character context and knowledge filtering. | Context control; story bible; style fingerprint |
| PF-075 | Conflict/tension suggestions | V1 | P3 | V1+ | P1 | Complete/mature from earlier implementation toward: Arc/relationship/genre-aware tension suggestions. | Context control; story bible; style fingerprint |
| PF-076 | Spoiler leakage control | V1 | P3 | V1+ | P0 | Complete/mature from earlier implementation toward: Reader/character/author knowledge scopes by scene. | Context control; story bible; style fingerprint |

### Arc distance

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SF-029 | Planned ending field | V1+ | P1 | V1+ |  | Manual ending notes. | Writing modes |
| SF-030 | Current trajectory inference | V1+ | P1 | V2 | P0 | On-demand analysis. | Arc consistency |
| SF-031 | Drift warnings | V1+ | P1 | V2 | P0 | On-demand drift checks. | Writing modes |

### Architecture / Runtime

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ARCH-004 | Backup and restore | MVP | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Scheduled backups, restore validation, and backup inventory. | Portable data directory; version history |
| ARCH-005 | Backup merge / import reconciliation | V1+ | P1 | V2 | P1 | Detect duplicate/imported projects and basic conflicts during restore/import. | Backup and restore; version history; canon versioning |

### Beta personas

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OF-013 | Target reader personas | V1+ | P1 | V2 | P2 | On-demand persona feedback. | Genre/audience settings |
| OF-014 | Editor personas | V1 | P1 | V1+ | P1 | Complete/mature from earlier implementation toward: Preset review modes with rubrics. | Operating modes |

### Branching/alternatives

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SF-070 | Save AI suggestions as alternatives | V1+ | P2 | V2 | P1 | Save outputs as notes/options. | AI suggestions |
| SF-071 | Branch comparison | V1+ | P2 | V2 | P2 | Manual branch labels. | Writing modes |

### Character knowledge ledger

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SF-010 | Knows field | V1+ | P0 | V1+ |  | Manual notes. | Timeline |
| SF-015 | Cannot know yet field | V1+ | P0 | V2 | P0 | Manual cannot-know notes. | POV/spoiler |
| SF-014 | Learns field | V1+ | P1 | V1+ |  | Manual scene learning notes. | Timeline |
| SF-013 | Hides field | V1+ | P2 | V1+ |  | Manual secrets field. | Setup/payoff |
| SF-011 | Believes field | V1+ | P3 | V2 | P0 | Manual field. | Character arcs |
| SF-012 | Suspects field | V1+ | P3 | V2 | P1 | Manual field. | Knowledge tracking |

### Character tracking

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PF-034 | Character knowledge tracking | V1+ | P0 | V2 | P0 | Manual knowledge notes for secrets. | Story bible; timeline; AI context |
| PF-028 | Character trait extraction | V1 | P1 | V1+ | P1 | Complete/mature from earlier implementation toward: Continuous extraction queue with approval. | Story bible; timeline; AI context |
| PF-029 | Behavior tracking | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Automatic event extraction and behavior ledger. | Story bible; timeline; AI context |
| PF-031 | Action consistency checking | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Automatic alerts using traits, history, motivation, scene context. | Story bible; timeline; AI context |
| PF-032 | Motivation consistency checking | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Automatic motivation gap alerts. | Story bible; timeline; AI context |
| PF-033 | Relationship consistency tracking | V1 | P1 | V1+ | P1 | Complete/mature from earlier implementation toward: Relationship state timeline and contradiction alerts. | Story bible; timeline; AI context |
| PF-036 | Out-of-character alerts | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Automatic OOC alerts with severity/resolution. | Story bible; timeline; AI context |
| PF-037 | Character introduction tracking | V1 | P1 | V1+ | P2 | Complete/mature from earlier implementation toward: Crowding and consolidation suggestions. | Story bible; timeline; AI context |

### Complex structures

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PF-139 | Multi-genre stories | V1+ | P3 | V2 | P2 | Multiple genre tags/rules. | See feature area dependencies |

### Contradiction inbox

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SF-016 | Central contradiction inbox | V1+ | P0 | V2 |  | Simple issue list. | Canon conflicts |
| SF-018 | Evidence view | V1+ | P0 | V2 |  | Evidence snippets. | Search |
| SF-019 | Resolution options | V1+ | P0 | V2 |  | Resolve/ignore. | Retcon assistant |
| SF-017 | Severity levels | V1+ | P1 | V2 |  | Manual/AI severity. | Evidence |
| SF-020 | Downstream impact view | V1+ | P1 | V2 | P0 | Affected-scene search. | Retcon assistant |

### Developmental reports

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OF-011 | Theme report | V1+ | P0 | V2 | P2 | Manual theme report. | Theme tracking |
| OF-007 | Pacing report | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Ranked issues with revision suggestions. | Pacing diagnostics |
| OF-009 | Setting report | V1 | P1 | V1+ | P2 | Complete/mature from earlier implementation toward: Continuity and sensory report by location. | Location profiles |

### Evidence/confidence

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SF-050 | Evidence snippets | V1+ | P0 | V2 | P0 | Snippets in warnings. | Contradiction inbox |
| SF-052 | User correction loop | V1+ | P0 | V1+ |  | Mark issue intentional/ignored. | Intentional exceptions |
| SF-049 | Confidence labels | V1+ | P2 | V2 | P0 | Basic labels. | AI outputs |
| SF-051 | Assumption labels | V1+ | P2 | V2 | P1 | Textual assumption labels. | Context control |

### Export

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OF-027 | Standard manuscript format | V1+ | P3 | V1+ |  | Basic preset. | DOCX export |

### Foreign language

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PF-126 | Foreign names spelling support | V1 | P2 | V1+ | P0 | Complete/mature from earlier implementation toward: Language/culture-aware name variants. | See feature area dependencies |
| PF-127 | Native word/swear support | V1+ | P2 | V2 | P1 | Accepted vocabulary by project/character. | See feature area dependencies |
| PF-128 | Non-native English dialogue support | V1+ | P2 | V2 | P0 | Manual language profile. | See feature area dependencies |

### Import

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SF-074 | Import manuscript | MVP | P1 | V1+ | P2 | Complete/mature from earlier implementation toward: DOCX import and auto chapter detection. | Editor |
| SF-075 | Import existing notes/story bible | V1+ | P2 | V3 | P3 | CSV/Markdown import. | Story bible |

### Intentional exceptions

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SF-056 | Intentional anachronism marker | V1+ | P1 | V2 | P2 | Exception to historical check. | Historical plausibility |
| SF-053 | Intentional lie marker | V1+ | P2 | V1+ |  | Intentional marker. | Contradiction inbox |
| SF-054 | Intentional POV shift marker | V1+ | P2 | V1+ |  | Scene/chapter exception. | POV checker |
| SF-055 | Intentional setting contradiction marker | V1 | P3 | V1+ | P1 | Complete/mature from earlier implementation toward: Link to mystery/foreshadowing thread. | Setup/payoff |
| SF-057 | Intentional motif marker | V1 | P3 | V1+ | P2 | Complete/mature from earlier implementation toward: Motif tracking with frequency/payoff. | Theme/repetition |

### Manuscript editor

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PF-008 | Split view workspace | V1 | P0 | V1+ | P1 | Complete/mature from earlier implementation toward: Custom multi-pane layouts and saved workspaces. | Story bible; research; context control |
| PF-005 | Inline comments and AI notes | V1 | P1 | V1+ | P1 | Complete/mature from earlier implementation toward: Threaded comments with category, severity, evidence, resolve/ignore status. | Contradiction inbox; real-time feedback |
| PF-007 | Draft status per section | V1+ | P1 | V2 | P1 | Status field on scene/chapter. | Project progress dashboard |
| PF-006 | Version history | V1 | P2 | V1+ | P1 | Complete/mature from earlier implementation toward: Diff view, named versions, restore, and AI summary of changes. | Retcon assistant; export |
| PF-009 | Project-wide search | MVP | P2 | V1+ | P1 | Complete/mature from earlier implementation toward: Semantic + keyword search with filters by entity/source/status. | Story bible; research; contradiction evidence |

### Operating modes

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SF-042 | Draft mode | V1 | P0 | V1+ | P0 | Complete/mature from earlier implementation toward: Deferred review queue and custom quiet settings. | Editor |
| SF-043 | Line edit mode | V1 | P0 | V1+ | P0 | Complete/mature from earlier implementation toward: Dedicated mode with inline suggestions/reports. | Prose feedback |
| SF-044 | Continuity mode | V1 | P0 | V1+ | P0 | Complete/mature from earlier implementation toward: Dedicated mode with contradiction inbox. | Continuity |
| SF-046 | Research mode | V1+ | P1 | V2 | P0 | Research context mode. | Research |
| SF-047 | Revision mode | V1+ | P1 | V2 | P0 | Revision checklist. | Version history |
| SF-048 | Series mode | V1+ | P1 | V2 | P0 | Shared series canon. | Series canon |
| SF-045 | Developmental edit mode | V1 | P3 | V1+ | P0 | Complete/mature from earlier implementation toward: Dedicated mode with reports/prioritized issues. | Arc/pacing |

### Pacing / structure

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PF-061 | Pacing diagnostics | V1 | P0 | V1+ | P0 | Complete/mature from earlier implementation toward: Ranked revision suggestions and trends. | Scene metadata; arc tracking |
| PF-063 | Emotional arc curve | V1+ | P0 | V2 | P2 | Manual emotion tags/chart. | Scene metadata; arc tracking |
| PF-060 | Chapter break suggestions | V1 | P1 | V1+ | P1 | Complete/mature from earlier implementation toward: Automatic candidate breaks with rationale/pacing impact. | Scene metadata; arc tracking |
| PF-062 | Tension curve | V1+ | P1 | V2 | P1 | Manual/AI-estimated scene tension. | Scene metadata; arc tracking |
| PF-064 | Reader hook analysis | V1 | P1 | V1+ | P1 | Complete/mature from earlier implementation toward: Hook strength scoring and rationale. | Scene metadata; arc tracking |
| PF-065 | Scene purpose classifier | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: AI classifier and missing/redundant purpose alerts. | Scene metadata; arc tracking |
| PF-066 | Overstuffed chapter alerts | V1 | P3 | V1+ | P2 | Complete/mature from earlier implementation toward: Cognitive-load warnings and split/trim suggestions. | Scene metadata; arc tracking |

### Privacy/model controls

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SF-058 | Local-first storage | MVP | P0 | V1+ | P0 | Complete/mature from earlier implementation toward: Portable project bundles/backups. | Export |
| SF-060 | Model selection | V1+ | P0 | V2 | P0 | Provider/model selection. | Model profiles |
| SF-061 | No-training policy tracking | V1+ | P0 | V2 | P1 | Provider metadata notes. | Model selection |
| SF-063 | Offline writing mode | MVP | P1 | V1+ | P2 | Complete/mature from earlier implementation toward: Offline queue for AI tasks and local checks. | Local storage |
| SF-065 | Plain-text backup | V1 | P2 | V1+ | P1 | Complete/mature from earlier implementation toward: Automatic backups. | Export |
| SF-064 | Export everything | V1 | P3 | V1+ | P0 | Complete/mature from earlier implementation toward: Full project archive import/export. | Local-first |

### Project tracking

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PF-123 | Project status and progress dashboard | V1+ | P0 | V2 | P0 | Dashboard with status/word count/last edit. | See feature area dependencies |
| PF-124 | Idea inbox | V1+ | P0 | V2 | P1 | Idea list with tags. | See feature area dependencies |
| PF-125 | Progress motivation signals | V1+ | P0 | V2 | P2 | Progress percentages and next-task fields. | See feature area dependencies |

### Prompt workflows

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OF-033 | Context presets | V1+ | P0 | V2 | P0 | Basic context choices. | AI context control |
| OF-030 | Saved prompts | V1 | P2 | V1+ | P1 | Complete/mature from earlier implementation toward: Prompt library with variables/context presets. | Context control |
| OF-031 | Prompt templates | V1 | P2 | V1+ | P1 | Complete/mature from earlier implementation toward: Configurable templates by mode/project type. | Saved prompts |

### Reading level

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PF-119 | Story-level reading level | V1+ | P0 | V1+ |  | Whole-manuscript readability score. | See feature area dependencies |
| PF-120 | Chapter-level reading level | V1+ | P0 | V1+ |  | Chapter stats. | See feature area dependencies |
| PF-121 | Scene-level reading level | V1+ | P0 | V1+ |  | Scene stats. | See feature area dependencies |
| PF-122 | Complex word deviation and synonyms | V1+ | P0 | V1+ |  | Complex outlier detection. | See feature area dependencies |

### Real-time writing feedback

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PF-012 | Punctuation and dialogue punctuation | V1 | P1 | V1+ | P1 | Complete/mature from earlier implementation toward: Dialogue-aware punctuation and style rules. | Editor; project settings |
| PF-015 | Narrative style mismatch | V1 | P1 | V1+ | P1 | Complete/mature from earlier implementation toward: Project-wide style mismatch alerts. | Editor; project settings |
| PF-020 | Awkward phrasing alternatives | V1 | P1 | V1+ | P1 | Complete/mature from earlier implementation toward: Voice-preserving alternatives with rationale. | Editor; project settings |
| PF-021 | Passive voice detection | V1 | P1 | V1+ | P2 | Complete/mature from earlier implementation toward: Context-aware passive review with intentional exceptions. | Editor; project settings |
| PF-022 | Adverb overuse detection | V1 | P1 | V1+ | P2 | Complete/mature from earlier implementation toward: Contextual alternatives and disable/ignore rules. | Editor; project settings |
| PF-024 | Filler and weak wording detection | V1 | P1 | V1+ | P2 | Complete/mature from earlier implementation toward: Project-specific weak wording based on style and reading level. | Editor; project settings |
| PF-025 | Readability and rhythm diagnostics | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Reading-level deviation alerts and rhythm recommendations. | Editor; project settings |

### Repetition beyond words

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SF-039 | Repeated scene opening detection | V1+ | P0 | V2 | P2 | Opening report. | Scene cards |
| SF-040 | Repeated scene ending detection | V1+ | P0 | V2 | P2 | Ending report. | Hook analysis |
| SF-037 | Repeated gesture detection | V1 | P1 | V1+ | P1 | Complete/mature from earlier implementation toward: Context-aware alerts/alternatives. | Repetition |
| SF-038 | Repeated body language beat detection | V1 | P1 | V1+ | P1 | Complete/mature from earlier implementation toward: Character-specific pattern analysis. | Character traits |

### Research support

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PF-091 | Source-aware research assistant | V1+ | P1 | V2 | P0 | Cited research mode saving notes. | Citation management |
| PF-092 | Research-to-scene linking | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Bidirectional links between research and scenes/canon. | Research workspace |
| PF-097 | Period language checker | V1+ | P1 | V2 | P1 | Obvious anachronism check. | Foreign-language support |
| PF-093 | Historical plausibility against notes | V1+ | P2 | V2 | P0 | On-demand check. | Research mode |
| PF-094 | Image / visual reference boards | V1+ | P2 | V2 | P1 | Manual image attachments. | Image generation |
| PF-095 | Human development research | V1+ | P2 | V2 | P2 | Manual notes. | Character arcs; audience |
| PF-096 | Location research | V1+ | P2 | V2 | P1 | Manual notes. | Setting tracking |
| PF-099 | Citation management | V1+ | P3 | V2 | P0 | Citation fields. | Research assistant |

### Retcon assistant

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SF-021 | Changed fact detection | V1+ | P1 | V2 | P0 | Detect edits. | Canon versioning |
| SF-022 | Affected passage search | V1+ | P1 | V2 | P0 | Semantic search. | Search |

### Scene / setting tracking

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PF-038 | Location profile database | V1 | P0 | V1+ | P0 | Complete/mature from earlier implementation toward: Structured profiles with layouts, sensory details, research, extracted facts. | Location profiles; research; timeline |
| PF-039 | Setting description extraction | V1 | P1 | V1+ | P1 | Complete/mature from earlier implementation toward: Continuous extraction queue. | Location profiles; research; timeline |
| PF-040 | Environment consistency checking | V1+ | P2 | V1+ |  | On-demand check against location profile. | Location profiles; research; timeline |
| PF-042 | Time-of-day consistency | V1+ | P2 | V2 | P1 | Manual time-of-day metadata. | Location profiles; research; timeline |
| PF-044 | Historical/location plausibility | V1+ | P2 | V2 | P0 | On-demand check against stored research. | Location profiles; research; timeline |
| PF-043 | Weather and season consistency | V1 | P3 | V1+ | P2 | Complete/mature from earlier implementation toward: Continuity checks and optional climate research. | Location profiles; research; timeline |
| PF-046 | Sensory detail tracking | V1 | P3 | V1+ | P2 | Complete/mature from earlier implementation toward: Scene-aware sensory balance and repetition suggestions. | Location profiles; research; timeline |
| PF-047 | Scene blocking clarity | V1+ | P3 | V2 | P1 | On-demand blocking review. | Location profiles; research; timeline |

### Scene cards

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OF-006 | Beat view | V1+ | P1 | V1+ |  | Manual beat list. | AI completion |
| OF-005 | Corkboard view | V1+ | P2 | V1+ |  | Basic card reorder. | Scene cards |

### Setup/payoff

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SF-026 | Missing payoff alerts | V1+ | P1 | V2 | P0 | Unresolved report. | Unresolved threads |
| SF-027 | Unprepared payoff alerts | V1+ | P1 | V2 | P1 | Manual review. | Arc tracking |
| SF-024 | Setup detection | V1+ | P2 | V2 | P0 | Manual tags + AI suggestions. | Thread tracking |
| SF-025 | Payoff detection | V1+ | P2 | V2 | P0 | Manual links. | Setup detection |

### Story / arc tracking

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PF-088 | Theme tracking | V1+ | P0 | V2 | P2 | Manual theme tags/report. | Developmental reports |
| PF-080 | Structure model support | V1+ | P1 | V2 | P1 | Selectable templates/checklists. | Genre templates |
| PF-082 | Tangent detection | V1+ | P1 | V2 | P1 | On-demand tangent review. | Scene purpose |
| PF-084 | Unresolved thread tracking | V1+ | P1 | V1+ |  | Manual plot thread list. | Setup/payoff |
| PF-085 | Setup / payoff linking | V1+ | P1 | V2 | P0 | Manual links. | Thread tracking |
| PF-087 | Relationship arc tracking | V1+ | P1 | V2 | P1 | Manual relationship timeline. | Relationship consistency |
| PF-083 | Unnecessary character detection | V1+ | P2 | V2 | P2 | Minor character/function report. | Character intro tracking |
| PF-089 | Subplot tracking | V1+ | P2 | V2 | P1 | Manual subplot list/links. | Timeline; threads |

### Story bible / canon

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PF-103 | Canon conflict detection | V1+ | P0 | V2 | P0 | On-demand conflict check. | Contradiction inbox |
| PF-101 | Auto-extract canon facts | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Continuous extraction queue with confidence. | Canon confirmation |
| PF-102 | Canon confirmation workflow | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Bulk review, merge duplicates, link evidence. | Auto-extraction |
| PF-104 | Canon versioning | V1+ | P1 | V2 | P1 | Basic canon change history. | Retcon assistant |
| PF-105 | Scene-specific context retrieval | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Automatic relevant context with override. | AI context control |
| PF-106 | Spoiler-aware canon context | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Reader/character/author knowledge scopes. | Knowledge ledger |

### Style fingerprint

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SF-034 | Style metrics | V1+ | P1 | V2 | P1 | Basic metrics. | Reading level |
| SF-035 | Style drift alerts | V1+ | P1 | V2 | P1 | On-demand drift check. | Approved samples |
| SF-036 | Generation style lock | V1+ | P2 | V2 | P0 | Prompt-based guidance. | AI writing |
| SF-033 | Approved style samples | V1+ | P3 | V1+ |  | Manual sample selection. | AI generation |

### Summarization/memory

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SF-067 | Scene summaries | V1 | P0 | V1+ | P0 | Complete/mature from earlier implementation toward: Auto-updated approved summaries. | Context control |
| SF-068 | Chapter summaries | V1 | P1 | V1+ | P0 | Complete/mature from earlier implementation toward: Auto-maintained summaries with evidence. | Scene summaries |
| SF-069 | Full manuscript summary | V1+ | P2 | V1+ |  | Manual/AI full summary. | Chapter summaries |

### Timeline / continuity

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PF-048 | Story timeline | V1 | P0 | V1+ | P0 | Complete/mature from earlier implementation toward: AI event extraction and visual timeline. | Timeline; story bible; contradiction inbox |
| PF-054 | Knowledge timeline | V1+ | P0 | V2 | P0 | Manual major-secret notes. | Timeline; story bible; contradiction inbox |
| PF-056 | General continuity alerts | V1+ | P0 | V2 | P0 | On-demand scene/chapter continuity check. | Timeline; story bible; contradiction inbox |
| PF-051 | Event dependency tracking | V1 | P2 | V1+ | P1 | Complete/mature from earlier implementation toward: AI-suggested dependencies and missing prerequisite warnings. | Timeline; story bible; contradiction inbox |
| PF-053 | Character availability tracking | V1 | P2 | V1+ | P0 | Complete/mature from earlier implementation toward: Automatic availability conflicts. | Timeline; story bible; contradiction inbox |
| PF-057 | Retcon impact detection | V1+ | P3 | V2 | P0 | Affected-scene search. | Timeline; story bible; contradiction inbox |

### Visual boards

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OF-022 | Character reference boards | V1+ | P1 | V2 | P1 | Manual images. | Image generation |
| OF-023 | Location reference boards | V1+ | P1 | V2 | P1 | Manual images. | Research/images |

### Visual timeline

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OF-001 | Timeline board | V1+ | P2 | V2 | P1 | Basic timeline list/calendar. | Timeline events |
| OF-002 | Parallel timelines | V1+ | P2 | V2 | P1 | Multiple tracks/filters. | Character availability |

### Workflow/tasks

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SF-072 | Revision task generation | V1+ | P2 | V1+ |  | Manual tasks linked to issues. | Project tracking |
| SF-073 | Per-scene checklist | V1+ | P2 | V1+ |  | Manual checklist. | Draft status |

### Writing modes

| ID | Feature | Initial | Initial Priority | Full | Full Priority | V1+ Implementation Notes | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PF-115 | Definitive ending mode | V1+ | P0 | V1+ |  | Mode setting and arc checks. | See feature area dependencies |
| PF-116 | General story arc mode | V1+ | P0 | V2 | P0 | Mode setting and broad arc notes. | See feature area dependencies |
| PF-117 | Scenes/beats without clear ending mode | V1+ | P1 | V2 | P1 | Beat collection mode. | See feature area dependencies |
| PF-118 | Open-ended discovery mode | V1+ | P2 | V2 | P1 | Loose project mode. | See feature area dependencies |
