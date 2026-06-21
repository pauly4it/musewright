# V1 Spec v0.1: Local-First AI Novel / Series Writing App

_Last updated: 2026-06-21_

## 1. Purpose of this Document

This document defines the **V1 build scope after the MVP is complete**. It assumes the MVP Spec v0.1 has been implemented and focuses on what must be added, hardened, expanded, or made production-quality for the first complete personal-use release.

V1 should turn the MVP from a proof of concept into a dependable local writing workspace. It should still be a **single-user, local-first personal app**, but it should be architected so V1+ can add multi-provider AI, local/LAN AI, stronger continuity automation, and offline AI modes without major refactoring.

This spec is based on the full thread context, including:

- the original desired capabilities for an AI-assisted novel/series writing app;
- the research finding that no off-the-shelf tool fully satisfies those needs;
- the PRD v0.2;
- the MVP Spec v0.1;
- the adjusted feature-scope CSV;
- the general architecture notes about local MacBook use, future home-server portability, AI-provider routing, and far-future SaaS readiness.

## 2. V1 Thesis

The MVP proves the core loop: write structured scenes, attach canon/research context, ask AI for suggestions/checks, review evidence, and preserve everything locally.

**V1 should make that loop reliable, expanded across more writing surfaces, and usable for a real novel project.**

V1 should deliver:

1. A stronger long-form manuscript editor.
2. A richer project container with story bible/canon, research, timeline, AI history, comments, and exports.
3. User-initiated AI writing support across manuscript prose, chapter outlines, scene cards, character profiles, research notes, and canon entries.
4. Better prose diagnostics: grammar, spelling, tense, POV, repetition, sentence/paragraph length, punctuation, phrasing, readability, and style-rule checks.
5. Early but useful continuity intelligence: characters, locations, timeline, dates/ages, scene purpose, setting details, and canon extraction/confirmation.
6. Evidence-first AI feedback: every significant AI claim should show source text, canon facts, assumptions, or uncertainty.
7. A local, portable, containerized app stack with backups/export and OpenAI as the default provider through a provider abstraction.

## 3. V1 Scope Principles

### 3.1 Human control remains absolute

V1 must preserve the core governance principles from MVP:

- AI completions are **never automatic**.
- AI suggestions/checks are user-initiated.
- AI never silently changes manuscript text, outlines, canon, research, summaries, or metadata.
- AI-generated text is staged until the user explicitly inserts, saves, rejects, or applies it.
- AI-extracted canon/research facts require user approval before becoming canonical.
- AI warnings can be marked resolved, ignored, intentional, uncertain, or deferred.

### 3.2 AI must be cross-surface, not manuscript-only

V1 should generalize AI assistance so the same AI action framework can operate on multiple editable surfaces:

- manuscript prose;
- chapter outlines;
- scene cards;
- character bios and traits;
- location profiles;
- story/universe background notes;
- research notes;
- canon records;
- timeline events;
- plot thread notes.

V1 does not need every advanced workflow on every surface, but the architecture and UI patterns should not treat manuscript prose as the only AI-enabled surface.

### 3.3 V1 should finish the MVP foundations

Some MVP features have basic MVP implementations and fuller V1 targets. V1 should harden and complete those foundations before pushing into heavier V1+ and V2 features.

Examples:

- project container;
- chapter/scene hierarchy;
- long-form editor;
- scene metadata;
- project writing rules;
- character profile database;
- canon entity database;
- project-level AI permissions;
- local runtime/containerization;
- portable persisted data;
- core prose checks.

### 3.4 V1 is still local-first personal software

V1 should run on the user's MacBook, especially Apple Silicon M1/M4-class machines. It should not require hosted infrastructure for the app itself.

The app may call OpenAI API for AI features, but all non-AI services should be local. The app should be easy to start, stop, update, back up, and move to another computer.

### 3.5 Provider abstraction must exist, but multi-provider routing is V1+

V1 should continue to use OpenAI as the default AI provider for speed and simplicity. However, V1 code should not hardcode OpenAI into feature logic.

V1 must define task-level AI interfaces for:

- prose checking;
- generation/completion;
- summarization;
- extraction;
- continuity review;
- research-note summarization;
- embeddings/search, if used.

V1+ will implement multi-provider routing, OpenRouter, Anthropic, Bedrock, local AI, LAN AI, and offline AI mode.

## 4. V1 Entry Criteria

V1 development starts after the MVP has delivered:

1. Local personal app runtime.
2. Project container.
3. Basic manuscript editor with chapters/scenes.
4. Basic character/canon/research records.
5. OpenAI-backed AI actions through a provider abstraction seam.
6. User-initiated AI completions and checks.
7. No automatic changes to manuscript/canon/research.
8. Basic local persistence and backup/export.
9. Basic context control.
10. Basic evidence/rationale display for AI outputs.

If any of these are incomplete, they should be treated as V1 P0 hardening work before new V1 features are built.

## 5. V1 Non-Goals

V1 should **not** attempt to deliver the full future product.

Out of scope for V1:

- full multi-provider routing UI;
- local model serving;
- LAN AI provider support;
- full offline AI mode;
- image generation;
- audio narration;
- video generation;
- TV/movie script mode;
- advanced historical plausibility checking with web research;
- source-aware web research assistant;
- full character knowledge ledger automation;
- automatic setup/payoff detection;
- retcon assistant;
- collaboration;
- cloud-hosted SaaS;
- accounts, teams, billing, usage tiers;
- production-grade mobile app;
- publication-quality EPUB/PDF formatting.

V1 can include architectural seams, basic stubs, or data models that prepare for these future capabilities, but should avoid building them prematurely.

## 6. V1 Release Themes

## Theme A — Harden the local writing workspace

V1 should make the editor and project system feel like a real writing app rather than a prototype.

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1-A1 | Upgrade project container from MVP to full V1 project workspace | P0 | Project includes manuscript, canon, research, timeline, AI history, comments, settings, prompts, backups, and exports. |
| V1-A2 | Support book / part / chapter / scene hierarchy with safe reordering | P0 | MVP may have chapters/scenes; V1 should support full hierarchy and drag/drop or equivalent safe movement. |
| V1-A3 | Improve long-form editor reliability and usability | P0 | Editor must handle novel-scale drafts without lag, data loss, or broken formatting. |
| V1-A4 | Expand scene metadata | P0 | POV, location, date/time, story order, characters present, purpose, tone, conflict, outcome, status. |
| V1-A5 | Add split-view workspace | P0 | Manuscript + AI panel, notes, character profile, research, timeline, or location. |
| V1-A6 | Add inline comments and AI notes | P1 | Notes attach to scenes/text ranges and do not mutate manuscript. |
| V1-A7 | Add version history baseline | P2 | Scene/chapter/project snapshots, restore, simple compare. Full diff polish can wait. |

### Acceptance criteria

- A user can open a project and see manuscript, story bible, research, timeline, and AI activity from one workspace.
- A user can create, rename, reorder, and delete books/parts/chapters/scenes without corrupting links, summaries, or metadata.
- The app clearly distinguishes story order from manuscript order.
- Scene metadata is visible, editable, searchable, and available to AI context assembly.
- Split view supports at least manuscript + AI panel and manuscript + canon/research side panel.
- No editor action silently destroys or rewrites user text.

## Theme B — Complete V1 local/runtime/data foundations

V1 should make the app easy to run locally and safe to depend on for real writing.

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1-B1 | Local Mac personal-use runtime hardening | P0 | Clear start/stop/update commands. Works on Apple Silicon MacBook. |
| V1-B2 | Containerized or isolated app stack | P0 | Docker/containers preferred where feasible. Avoid breaking unrelated apps/projects. |
| V1-B3 | Portable persisted data directory | P0 | All project data/assets/settings are in a user-configurable, movable directory. |
| V1-B4 | Project-level AI permissions | P0 | Choose whether a project can use cloud AI. |
| V1-B5 | Export everything baseline | P3 initial, V1+ full | V1 should at least export Markdown/JSON/project archive enough for safety. |
| V1-B6 | Plain-text backup baseline | P2 | Markdown/JSON backup for manuscript and structured data. |
| V1-B7 | Redaction controls baseline | P3 initial | Allow excluding sensitive notes/fields from cloud AI context, even if simple. |
| V1-B8 | Single-user-first architecture with SaaS seams | P2 | Do not overbuild SaaS, but avoid assumptions that make users/accounts impossible later. |

### Acceptance criteria

- User can back up a project and restore it on another machine.
- User can inspect where data is stored.
- User can export manuscript and structured project data to human-readable files.
- App services can be started/stopped without manual dependency installation beyond documented setup.
- The app can run without cloud-hosted app infrastructure.
- Cloud AI use can be disabled per project.

## Theme C — Generalize AI actions across writing surfaces

V1 should make AI assistance feel like a project-aware tool, not a chat box attached only to the manuscript.

### Surfaces requiring AI-action support in V1

| Surface | V1 AI actions |
|---|---|
| Manuscript scene/chapter | Continue, suggest dialogue/action/scene progression, check prose, check POV/tense, summarize, extract facts. |
| Chapter outline | Suggest what could happen, expand outline, generate multiple beat options, check against planned arc. |
| Scene card | Suggest purpose/conflict/outcome, generate beats, flag missing purpose. |
| Character profile | Suggest traits, summarize behavior, extract facts, generate dialogue examples, check consistency. |
| Location profile | Extract setting facts, suggest missing sensory/layout details, connect to scenes. |
| Research note | Summarize, extract key facts, mark uncertainty, link to scenes/entities. |
| Canon record | Suggest fields, detect conflict, propose related links. |
| Timeline event | Summarize event, identify dependencies, link to scenes/characters. |

### Requirements

| ID | Requirement | Priority | Notes |
|---|---|---:|---|
| V1-C1 | Cross-context AI writing surfaces | P0 | AI actions must be reusable across editable record types. |
| V1-C2 | AI output insertion controls | P0 | Copy, insert, save as note, save as alternative, discard. |
| V1-C3 | Current paragraph context mode | P1 | Narrow edits and phrasing suggestions. |
| V1-C4 | Current scene context mode | P1 | Scene-aware suggestions/checks. |
| V1-C5 | Current chapter context mode | P1 | Chapter pacing/checking. Full V1 target. |
| V1-C6 | Previous manuscript only mode | P1 | Basic no-future-content control. Full strictness is V1+. |
| V1-C7 | Full manuscript mode | P1 | Use summaries/retrieval if full manuscript is too large. |
| V1-C8 | Future outline allowed mode | P1 | Must visibly disclose when future outline is used. |
| V1-C9 | Author omniscient mode | P1 | Can use all selected project context. |
| V1-C10 | Character knowledge only mode baseline | P3 | Basic selected-character context, but full ledger enforcement is V1+. |

### Acceptance criteria

- The same AI panel/pattern can be launched from manuscript, outline, character, location, research, and canon screens.
- AI output is never inserted automatically.
- Generated output includes context-scope disclosure.
- User can see or inspect what context category was used, even if not every token is shown.
- AI actions have consistent buttons: copy, insert/apply where appropriate, save as note, save as alternative, discard.
- Any application of AI output requires explicit user action.

## Theme D — V1 AI writing assistance

V1 should provide useful, controlled creative assistance without pretending to replace the writer.

### Requirements

| ID | Requirement | Priority | V1 behavior |
|---|---|---:|---|
| V1-D1 | Continue from cursor | P2 | Generate next line/paragraph/beat from selected context. |
| V1-D2 | Multiple continuation options | P2 | Return multiple choices, not one default answer. |
| V1-D3 | Character-grounded suggestions | P2 | Use selected character profile, scene state, and basic traits. |
| V1-D4 | Plot-grounded suggestions | P2 | Use outline/planned arc/prior scenes/future outline if allowed. Full V1 target. |
| V1-D5 | Scene progression suggestions | P2 | Suggest escalation, turn, resolution, or transition. Full V1 target. |
| V1-D6 | Dialogue suggestions | P1 | Generate multiple dialogue options with tone/intent labels. Full character speech profiles come later. |
| V1-D7 | Action suggestions | P1 | Suggest what a character might do next with consequences. |
| V1-D8 | Generation length control | P1 | Choose line, paragraph, beat, scene fragment, outline expansion. Full scene draft can wait. |
| V1-D9 | Suggestion rationale | P1 | Explain why each suggestion fits context. Evidence-rich rationale is V1+. |
| V1-D10 | Style-grounded suggestions | P1 | Use manually selected style sample/project style rules. Full style fingerprint is V1+. |
| V1-D11 | Conflict/tension suggestions | P3 | Optional generation mode for tension ideas. |
| V1-D12 | Spoiler leakage control baseline | P3 | Basic previous-only/future-allowed toggles. Full enforcement is V1+. |

### UX requirements

When the user asks for ideas, the app should prefer **option sets** over a single continuation.

Example output structure:

1. Option A — direct confrontation.
2. Option B — evasive deflection.
3. Option C — physical action interrupts the conversation.
4. Option D — reveal partial truth.
5. Option E — delay the conflict and raise tension.

Each option should include:

- proposed text or beat;
- tone/intent;
- why it fits;
- possible consequence;
- whether it relies on future outline or spoiler context.

### Acceptance criteria

- User can request options from manuscript, outline, scene card, and character screens.
- AI suggestions do not auto-append to text.
- User can insert only selected option(s).
- Options clearly distinguish prose text from planning notes.
- Suggestions respect selected context mode.

## Theme E — V1 prose feedback and line-editing support

V1 should substantially improve prose feedback beyond the MVP while staying advisory.

### Requirements

| ID | Requirement | Priority | V1 behavior |
|---|---|---:|---|
| V1-E1 | Verb tense consistency | P0 | Complete V1 target: project tense rules drive checks. |
| V1-E2 | POV consistency | P0 | Complete V1 target: scene POV metadata drives checks. |
| V1-E3 | Project-configurable writing rules | P0 | Tense, POV, style, dialogue style, strictness, genre, audience/content profile. |
| V1-E4 | Grammar checking | P1 | Complete V1 target: scene/chapter grammar checks with accept/reject suggestions. |
| V1-E5 | Spelling and typo detection | P1 | Respect character names, invented terms, project vocabulary, basic foreign names. |
| V1-E6 | Repeated word detection | P1 | Detect repeats within paragraph/scene/chapter/project. |
| V1-E7 | Repeated phrase detection | P1 | Detect echoes, sentence openings, repeated descriptions/metaphors/dialogue beats. |
| V1-E8 | Sentence length analysis | P1 | Flag unusually long/choppy/monotonous patterns. |
| V1-E9 | Paragraph length analysis | P1 | Flag dense or mismatched paragraph lengths. |
| V1-E10 | Punctuation/dialogue punctuation | P1 | Basic dialogue punctuation checks. Full sophistication V1+. |
| V1-E11 | Narrative style mismatch | P1 | Compare wording to project rules/style samples. Full style fingerprint later. |
| V1-E12 | Awkward phrasing alternatives | P1 | Suggest alternatives without flattening voice. |
| V1-E13 | Passive voice detection | P1 | Advisory only; user can ignore/mark intentional. |
| V1-E14 | Adverb overuse detection | P1 | Especially dialogue tags/action beats. |
| V1-E15 | Dialogue tag issues | P1 | Basic excessive/confusing tag detection. Full tone-aware check later. |
| V1-E16 | Filler and weak wording detection | P1 | Identify vague intensifiers, hedging, weak phrases. |
| V1-E17 | Readability and rhythm diagnostics | P1 | Track readability, rhythm, flow, density, prose complexity. |
| V1-E18 | Foreign names spelling support | P2 | Avoid false corrections for accepted names like Aleksander. |
| V1-E19 | Repeated gesture detection | P1 | Identify repeated gestures such as shrugging, smiling, looking away. |
| V1-E20 | Repeated body-language beat detection | P1 | Identify repeated facial/body beats. |

### Operating behavior

V1 should support at least these modes:

- **Draft Mode:** minimal interruptions; suggestions only on request.
- **Line Edit Mode:** active prose feedback.
- **Continuity Mode:** suppress prose suggestions and focus on canon/continuity.
- **Developmental Edit Mode:** available as early mode but may be partial; focuses on arc/pacing/structure/scene purpose.

### Acceptance criteria

- User can run line-edit checks at scene and chapter levels.
- User can filter issues by category.
- Suggestions show original text, proposed change, reason, severity, and confidence/assumption label where applicable.
- No suggestion is applied without explicit user action.
- User can mark false positives or intentional style choices.

## Theme F — Characters, locations, and early continuity intelligence

V1 should begin turning story bible data into useful writing intelligence. This is not yet full automated continuity policing, but it should be meaningfully better than static notes.

### Character requirements

| ID | Requirement | Priority | V1 behavior |
|---|---|---:|---|
| V1-F1 | Character profile database | P0 | Complete V1 target: structured profiles with names, aliases, age, appearance, traits, wants/needs, flaws, voice, relationships, secrets. |
| V1-F2 | Behavior tracking | P1 | Track what characters did/said/promised/learned/hid. V1 may be manual + AI-suggested. |
| V1-F3 | Action consistency checking | P1 | On-demand check against traits/prior behavior. |
| V1-F4 | Out-of-character alerts | P1 | Possible OOC behavior/dialogue with evidence. |
| V1-F5 | Character trait extraction | P1 | Extract traits from manuscript and suggest additions. |
| V1-F6 | Dialogue voice tracking baseline | P1 | Store dialogue samples and detect obvious mismatches. Full voice model later. |
| V1-F7 | Motivation consistency checking | P1 | Flag missing motivation based on goals/fears/relationships. |
| V1-F8 | Relationship consistency tracking baseline | P1 | Track relationship states and changes manually/with AI suggestions. |
| V1-F9 | Character arc tracking baseline | P1 | Store intended arcs and run basic checks. Full arc evaluation later. |
| V1-F10 | Character introduction tracking | P1 | First-appearance list and crowded-introduction warnings. |

### Location and setting requirements

| ID | Requirement | Priority | V1 behavior |
|---|---|---:|---|
| V1-F11 | Location profile database | P0 | Structured location records with description, layout notes, sensory details, constraints. |
| V1-F12 | Setting description extraction | P1 | Extract setting facts from prose and suggest additions. |
| V1-F13 | Physical continuity tracking baseline | P2 | Manual object/character location tracking for important entities. Full automation later. |
| V1-F14 | Weather and season consistency baseline | P3 | Manual metadata + simple conflict checks. |
| V1-F15 | Sensory detail tracking baseline | P3 | Basic report for repeated/missing senses by location. |

### Timeline and continuity requirements

| ID | Requirement | Priority | V1 behavior |
|---|---|---:|---|
| V1-F16 | Story timeline | P0 | Chronological event tracking, even for nonlinear manuscripts. Initial V1; full V1+ visualization later. |
| V1-F17 | Manuscript order vs story order | P0 | Complete V1 target: separate manuscript position from in-world chronology. |
| V1-F18 | Dates and ages tracking | P0 | Track dates, ages, birthdays, service dates, elapsed time. Full advanced checks later. |
| V1-F19 | Event dependency tracking baseline | P2 | Manual dependencies between events/scenes. |
| V1-F20 | Character availability tracking baseline | P2 | Basic conflicts based on time/location/scene presence. |
| V1-F21 | Object timeline baseline | P2 | Manual object/event tracking. Full automation later. |

### Acceptance criteria

- A user can create/edit character and location records and link them to scenes.
- AI can suggest but not automatically commit extracted traits/facts.
- A scene can be reviewed against selected characters, location, timeline, and project rules.
- Timeline view distinguishes manuscript order from story order.
- Dates/ages are visible and can be checked for obvious inconsistencies.
- Early continuity warnings appear as reviewable issues with evidence.

## Theme G — Canon extraction, confirmation, and context retrieval

V1 should formalize the canon loop: extract possible facts, stage them, let user confirm, and make confirmed facts available to AI.

### Requirements

| ID | Requirement | Priority | V1 behavior |
|---|---|---:|---|
| V1-G1 | Canon entity database | P0 | Complete V1 target: characters, locations, events, objects, organizations, rules, research facts, themes, plot threads, vocabulary. |
| V1-G2 | Scene-specific context retrieval | P1 | Retrieve canon relevant to current scene. Full quality V1+. |
| V1-G3 | Spoiler-aware canon context | P1 | Distinguish author-known, character-known, reader-known facts at a basic level. |
| V1-G4 | Auto-extract canon facts | P1 | Detect possible facts and stage them. |
| V1-G5 | Canon confirmation workflow | P1 | Approve/edit/reject/mark uncertain extracted facts. |
| V1-G6 | Vocabulary/style canon baseline | P1 | Project names, invented terms, foreign names/words, preferred spellings. |

### Acceptance criteria

- AI-extracted facts are stored in a review queue.
- User can approve, edit, reject, or mark uncertain.
- Confirmed canon facts can be used in context retrieval.
- A fact has origin metadata: manual, extracted from passage, imported, or generated.
- A fact can be linked to the scene/passage/research note that supports it.

## Theme H — Scene purpose, pacing, and developmental reports

V1 should provide early developmental insight, with fuller arc/structure intelligence deferred to V1+ and V2.

### Requirements

| ID | Requirement | Priority | V1 behavior |
|---|---|---:|---|
| V1-H1 | Chapter word count tracking | P1 | Complete V1 target: counts by chapter, scene, act, POV, book. |
| V1-H2 | Scene length tracking | P1 | Complete V1 target: identify length outliers. |
| V1-H3 | Scene purpose classifier | P1 | Classify/flag whether scenes advance plot, character, relationship, world, mystery, theme, setup/payoff. |
| V1-H4 | Chapter break suggestions | P1 | Suggest possible breaks based on tension, reveal, emotional turn, transition. |
| V1-H5 | Pacing diagnostics | P0 | Identify slow sections, repetitive beats, exposition, action/dialogue imbalance. |
| V1-H6 | Reader hook analysis | P1 | Evaluate chapter endings for forward momentum. |
| V1-H7 | Overstuffed chapter alerts | P3 | Basic counts of new characters/locations/details/plot turns. |
| V1-H8 | Pacing report | P1 | Report slow/fast sections and action/dialogue/exposition balance. |
| V1-H9 | Character report | P1 | Character presence and dialogue distribution; deeper arc checks later. |
| V1-H10 | Setting report | P1 | Location usage, sensory detail, obvious continuity issues. |
| V1-H11 | Plot report | P1 | Scene purpose, conflict, stakes, unresolved threads at a basic level. |
| V1-H12 | Manuscript health report | P1 | Combine top issues by category/severity. |

### Acceptance criteria

- A user can run a report for a scene, chapter, act, or full project where feasible.
- Reports are issue-oriented and link to exact scenes/passages.
- Reports distinguish metrics from AI interpretation.
- Reports can produce revision tasks or notes, but do not modify content automatically.

## Theme I — Summaries and project memory

V1 should maintain scene and chapter summaries because they are necessary for context retrieval, long-manuscript AI workflows, and continuity checks.

### Requirements

| ID | Requirement | Priority | V1 behavior |
|---|---|---:|---|
| V1-I1 | Scene summaries | P0 | Maintain scene summaries for retrieval/AI context. |
| V1-I2 | Chapter summaries | P1 | Maintain chapter summaries for recap/arc/context. |
| V1-I3 | Summary approval/change tracking | P1 | AI summaries can be generated or updated, but user can edit/approve them. |
| V1-I4 | Summary context use | P0 | Summaries are used when full text is too long for AI context. |

### Acceptance criteria

- Scene and chapter summaries are visible/editable.
- AI can suggest summary updates after content changes.
- User approval is required before replacing an existing user-edited summary.
- AI context assembly can use summaries and shows that summaries were included.

## Theme J — Research workspace v1

V1 should make research notes useful and linkable, but not yet attempt fully automated source-aware web research.

### Requirements

| ID | Requirement | Priority | V1 behavior |
|---|---|---:|---|
| V1-J1 | Research workspace | P2 initial, P1 full | Store notes, sources, images, citations, links, excerpts, summaries. |
| V1-J2 | Research-to-scene linking | P1 | Attach facts/notes to scenes and canon entities. |
| V1-J3 | Research uncertainty markers | P2 | Mark confirmed, likely, uncertain, disputed, needs verification. |
| V1-J4 | Research note summarization | P1 | User-initiated summaries/extraction from research notes. |
| V1-J5 | Research as AI context | P1 | Selected research notes can be included in AI checks/suggestions. |

### Non-goals for V1 research

- Web browsing/search as an integrated app feature.
- Automated historical plausibility checks using live sources.
- Citation-quality ranking.
- Image reference search.

### Acceptance criteria

- A user can create research notes with source/citation fields.
- Research notes can link to scenes, characters, locations, objects, and timeline events.
- AI can summarize a research note or extract key facts into a review queue.
- AI output clearly indicates when research notes were used as context.

## Theme K — Prompt workflows, model profiles, and OpenAI default

V1 should turn one-off prompts into reusable workflows while still using OpenAI by default.

### Requirements

| ID | Requirement | Priority | V1 behavior |
|---|---|---:|---|
| V1-K1 | OpenAI API default provider | P0 | Complete V1 target: default provider/model config for AI features. |
| V1-K2 | Provider abstraction | P0 | Ensure all AI calls go through task/provider interface. |
| V1-K3 | Saved prompts | P2 | Reusable custom prompts/checks. |
| V1-K4 | Prompt templates | P2 | Built-in templates for continuity, POV, tense, next beats, research summaries. |
| V1-K5 | Model profiles baseline | P2 | Different task settings/config entries, even if all route to OpenAI in V1. |

### Acceptance criteria

- No UI feature calls OpenAI directly outside the AI provider layer.
- User can configure OpenAI key/model centrally.
- Prompt templates are stored as data, not hardcoded throughout the app.
- At least several built-in templates exist for common tasks.
- Model profile records exist, preparing V1+ multi-provider routing.

## Theme L — Evidence, confidence, exceptions, and issue management

V1 should increase trust by showing why the app says something.

### Requirements

| ID | Requirement | Priority | V1 behavior |
|---|---|---:|---|
| V1-L1 | Evidence snippets | P0 | Every significant warning includes source text/canon facts when available. |
| V1-L2 | Confidence labels | P1 | High/medium/low confidence on AI-detected issues. |
| V1-L3 | Assumption labels | P1 | AI identifies assumptions it made. |
| V1-L4 | User correction loop | P0 | Mark issue as intentional/false positive/resolved/deferred. |
| V1-L5 | Intentional setting contradiction marker | P3 | Mark contradictions as clue/unreliable narration. |
| V1-L6 | Intentional motif marker | P3 | Mark repeated phrase/image/gesture as motif. |
| V1-L7 | Issue history | P1 | Keep prior AI findings and resolution state. |

### Acceptance criteria

- Significant AI warnings have evidence or are labeled as inference.
- User can resolve/ignore/mark intentional.
- Resolved intentional issues should not repeatedly reappear unchanged.
- Issue state is preserved through backups/export.

## Theme M — Complex structure support baseline

V1 should make nonlinear and multi-POV projects possible, but advanced analysis can wait.

### Requirements

| ID | Requirement | Priority | V1 behavior |
|---|---|---:|---|
| V1-M1 | Nonlinear storytelling baseline | P1 | Scene has manuscript order and story order/date. |
| V1-M2 | Multi-character POV baseline | P1 | Scene POV field and POV-based filtering/checking. |
| V1-M3 | Flashback support baseline | P3 | Scene type = flashback with story date and POV. |

### Acceptance criteria

- Timeline and manuscript views do not collapse nonlinear works into one ordering.
- POV checks use the scene's declared POV.
- User can filter scenes by POV character.
- Flashbacks can be represented without breaking chronology.

## Theme N — Export and backup

V1 should support enough export/backup to avoid lock-in and protect the user's work.

### Requirements

| ID | Requirement | Priority | V1 behavior |
|---|---|---:|---|
| V1-N1 | DOCX export baseline | P2 | Export manuscript for external review. Full formatting can improve later. |
| V1-N2 | Markdown export | P0 | Export manuscript in readable plain text/Markdown. |
| V1-N3 | JSON export | P0 | Export story bible/canon/research/timeline/issues/settings. |
| V1-N4 | Project archive export | P1 | Export a restorable project bundle. |
| V1-N5 | Restore/import from backup | P1 | Restore a V1 project archive on another machine. |

### Acceptance criteria

- User can export manuscript without proprietary lock-in.
- User can export structured data in a documented format.
- User can restore an exported project archive into a fresh app instance.
- Export includes AI history/issues where feasible.

## 7. V1 Information Architecture

V1 should support the following top-level navigation:

1. **Projects Dashboard**
   - Open project.
   - Create project.
   - Project status/progress summary if available.
   - Backup/export entry points.

2. **Manuscript**
   - Book/part/chapter/scene tree.
   - Editor.
   - Scene metadata.
   - Scene card.
   - AI panel.
   - Comments/issues.

3. **Outline / Scene Cards**
   - Chapter and scene cards.
   - Purpose/conflict/outcome fields.
   - AI brainstorm actions.

4. **Characters**
   - Character list.
   - Character profile.
   - Traits, wants/needs, secrets, relationships.
   - Behavior notes.
   - Dialogue samples.
   - AI character actions.

5. **Locations / World**
   - Location profiles.
   - Setting details.
   - Sensory details.
   - Linked scenes.

6. **Timeline**
   - Story timeline.
   - Manuscript order vs story order.
   - Dates/ages.
   - Events and dependencies.

7. **Research**
   - Research notes.
   - Sources/citations/uncertainty.
   - Links to scenes/entities.

8. **Canon / Story Bible**
   - Unified entity database or categorized views.
   - Review queue for extracted facts.
   - Vocabulary/project dictionary.

9. **AI / Prompts / Models**
   - OpenAI provider config.
   - Model profiles baseline.
   - Prompt templates.
   - Saved prompts.
   - AI usage/history.

10. **Issues / Reports**
    - Prose issues.
    - Continuity issues.
    - Canon suggestions.
    - Report history.
    - Resolved/ignored/intentional items.

11. **Settings / Backup / Export**
    - Project settings.
    - Data directory.
    - Backup/restore.
    - Export options.
    - Cloud AI permission.

## 8. Core V1 User Stories

### Writing and editing

1. As a writer, I can open a project and continue drafting a scene without seeing distracting AI suggestions unless I ask for them.
2. As a writer, I can switch from Draft Mode to Line Edit Mode and ask the app to review a scene for grammar, spelling, tense, POV, repetition, sentence length, and paragraph length.
3. As a writer, I can accept or reject individual suggestions without the app changing my manuscript automatically.
4. As a writer, I can view a scene beside the relevant character profile, location profile, research note, or AI panel.

### AI brainstorming

5. As a writer, I can ask for five options for what should happen next in a scene.
6. As a writer, I can ask for chapter-outline ideas, not just prose continuation.
7. As a writer, I can ask what a character might say next and get multiple options with tone, intent, and rationale.
8. As a writer, I can ask for ideas using only previous manuscript context so future spoilers do not leak.

### Canon and continuity

9. As a writer, I can create character and location profiles and link them to scenes.
10. As a writer, I can ask the app to extract possible character traits, setting facts, or canon facts from a scene.
11. As a writer, I can approve, edit, reject, or mark uncertain any extracted fact.
12. As a writer, I can see why the app thinks a character action may be inconsistent.
13. As a writer, I can mark a flagged contradiction as intentional so it does not keep bothering me.

### Timeline and structure

14. As a writer, I can place scenes in manuscript order and story order separately.
15. As a writer, I can track dates, ages, and timeline events.
16. As a writer, I can run a pacing report for a chapter or act.
17. As a writer, I can see whether a chapter ending has a weak hook.

### Research

18. As a writer, I can store research notes with sources, citations, uncertainty, and links to scenes/entities.
19. As a writer, I can ask AI to summarize a research note or extract key facts, but nothing becomes canon until I approve it.
20. As a writer, I can include selected research notes in an AI review.

### Data safety

21. As a writer, I can back up my entire project.
22. As a writer, I can restore my project on another machine.
23. As a writer, I can export manuscript text and structured project data to open formats.
24. As a writer, I can disable cloud AI for a project.

## 9. V1 Data Model Additions / Hardening

V1 should harden or add these entities. Exact database/storage design is implementation-specific, but the conceptual model should exist.

### Project

Fields:

- id;
- name;
- description;
- status;
- created/updated timestamps;
- data directory path;
- default writing mode;
- default AI provider profile;
- cloud AI permission;
- export/backup settings.

### Manuscript hierarchy

Entities:

- book;
- part;
- chapter;
- scene;
- beat, optional/baseline.

Scene fields:

- manuscript order;
- story order/date;
- scene type;
- POV character;
- location;
- characters present;
- timeline event links;
- summary;
- purpose;
- conflict;
- outcome;
- tone;
- status;
- word count;
- AI/context metadata.

### Canon entity

Types:

- character;
- location;
- timeline event;
- object;
- organization;
- rule;
- vocabulary term;
- plot thread;
- theme;
- research fact.

Common fields:

- id;
- type;
- name;
- aliases;
- description;
- fields JSON/schema-specific details;
- source/origin;
- confidence/uncertainty;
- linked scenes;
- linked research;
- created/updated timestamps;
- user-approved status.

### AI action

Fields:

- id;
- action type;
- source surface;
- selected context mode;
- provider/model profile;
- prompt/template id;
- input references;
- output;
- rationale;
- assumptions;
- evidence references;
- user disposition: inserted, saved, discarded, rejected, applied, converted to task, etc.;
- created timestamp.

### Issue / finding

Fields:

- id;
- category;
- severity;
- confidence;
- source surface;
- linked passage/entity;
- evidence snippets;
- suggested fix;
- status: open, resolved, ignored, intentional, deferred, false positive;
- user notes;
- created/updated timestamps.

### Research note

Fields:

- id;
- title;
- body;
- source URL/citation;
- source type;
- uncertainty status;
- linked scenes/entities;
- extracted facts;
- images/assets references;
- AI summaries;
- created/updated timestamps.

### Summary

Fields:

- id;
- target type: scene/chapter/book/project;
- target id;
- summary text;
- generated vs user-edited;
- source version/hash;
- approved status;
- created/updated timestamps.

## 10. V1 AI Action Catalog

V1 should implement these AI actions using a reusable action framework.

### Generation / brainstorming actions

| Action | Surfaces | Output |
|---|---|---|
| Continue from cursor | Manuscript | Multiple prose/beat options. |
| Suggest next scene beats | Manuscript, scene card, outline | Beat options with rationale. |
| Suggest dialogue | Manuscript, character profile | Dialogue options by tone/intent. |
| Suggest action | Manuscript, scene card | Character action options with consequences. |
| Expand outline | Chapter outline, scene card | Detailed beats or scene plan. |
| Improve character bio | Character profile | Suggested traits, contradictions, voice details. |
| Improve location profile | Location profile | Missing details, sensory details, constraints. |
| Brainstorm research questions | Research note, scene | Questions to research before writing. |

### Analysis / checking actions

| Action | Surfaces | Output |
|---|---|---|
| Check tense | Scene/chapter | Issues with evidence and suggested rewrites. |
| Check POV | Scene/chapter | POV violations/head-hopping/narrator knowledge issues. |
| Check grammar/spelling | Scene/chapter | Line-level suggestions. |
| Check repetition | Scene/chapter/project | Repeated words/phrases/gestures/body beats. |
| Check readability/rhythm | Scene/chapter | Metrics and flagged deviations. |
| Check character consistency | Scene/character | Potential OOC or motivation issues. |
| Check setting consistency | Scene/location | Possible setting contradictions. |
| Check pacing | Scene/chapter/act | Slow/fast sections and imbalance. |
| Check scene purpose | Scene/chapter | Purpose classification and missing-purpose warnings. |

### Extraction / memory actions

| Action | Surfaces | Output |
|---|---|---|
| Summarize scene | Scene | User-reviewable summary. |
| Summarize chapter | Chapter | User-reviewable summary. |
| Extract character traits | Scene/chapter | Candidate character facts. |
| Extract setting details | Scene/chapter | Candidate location facts. |
| Extract canon facts | Scene/chapter/research | Candidate canon facts. |
| Extract research facts | Research note | Candidate research/canon facts with uncertainty. |

## 11. V1 Screens and UX Requirements

### 11.1 Projects dashboard

V1 behavior:

- list projects;
- show status, last edited date, word count, backup status;
- create/open/archive project;
- access backup/export.

### 11.2 Manuscript workspace

V1 behavior:

- tree/sidebar for book/part/chapter/scene;
- editor area;
- scene metadata panel;
- comments/issues panel;
- AI panel;
- split-view support;
- mode selector: Draft, Line Edit, Continuity, Developmental.

### 11.3 AI panel

V1 behavior:

- shows selected action;
- shows context mode;
- shows selected surface;
- allows user to choose options/count/length;
- displays output cards/options;
- displays rationale/evidence/assumptions;
- explicit actions: copy, insert/apply, save as note, save as alternative, discard.

### 11.4 Story bible / canon workspace

V1 behavior:

- browse by entity type;
- create/edit entities;
- link scenes/research;
- view extracted-fact review queue;
- approve/edit/reject/mark uncertain;
- vocabulary/project dictionary.

### 11.5 Character workspace

V1 behavior:

- character profiles;
- traits/background/wants/needs/flaws/voice/relationships/secrets;
- behavior notes;
- dialogue samples;
- AI actions for extracting traits, suggesting profile details, and checking dialogue/action consistency.

### 11.6 Location/world workspace

V1 behavior:

- location profiles;
- layout/sensory details/constraints;
- linked scenes;
- setting fact extraction;
- basic setting consistency checks.

### 11.7 Timeline workspace

V1 behavior:

- timeline event list;
- manuscript order/story order distinction;
- scene dates;
- ages/dates calculations;
- filters by character/location/scene.

### 11.8 Research workspace

V1 behavior:

- notes with citations/sources;
- uncertainty markers;
- links to scenes/entities;
- AI summarize/extract actions.

### 11.9 Issues/reports workspace

V1 behavior:

- list findings from prose checks, continuity checks, extraction queues, and reports;
- filter by category/severity/status;
- resolve/ignore/intentional/defer;
- navigate to source text/entity.

## 12. Architecture Requirements

### 12.1 Local app architecture

V1 should continue to support a local architecture such as:

- local web app served from containerized backend;
- frontend in browser or desktop wrapper;
- local database/file store;
- local assets directory;
- optional background worker for AI jobs/reports.

Specific technology choices are outside this spec, but the architecture must support:

- portable project data;
- backup/restore;
- future home-server deployment;
- future multi-user SaaS seams;
- AI provider abstraction;
- queueable AI jobs;
- audit/history of AI actions.

### 12.2 Data portability

V1 must not trap user data in opaque storage.

Minimum V1 export formats:

- Markdown/plain text for manuscript;
- JSON for structured project/canon/research/timeline/issues;
- assets folder for images/files;
- project archive bundle.

### 12.3 AI provider abstraction

V1 should define internal task categories such as:

- `generate_text`;
- `analyze_text`;
- `extract_facts`;
- `summarize`;
- `embed` / `retrieve`, if used;
- `classify_issue`.

Even if all tasks route to OpenAI in V1, each task should receive:

- provider profile;
- model profile;
- context package;
- prompt template;
- output schema expectation;
- logging/audit metadata.

### 12.4 Job execution

Some V1 AI checks/reports may take time. V1 should support asynchronous local jobs where useful:

- run check;
- show progress/status;
- let user continue writing;
- store results in issue/report history.

This is local async processing, not background delivery outside the app.

## 13. Permissions, Privacy, and Safety

V1 should include:

- project-level cloud AI allowed/blocked setting;
- visible provider/model used for each AI action;
- redaction/exclude-from-AI flag baseline;
- context preview or context summary before sending to provider;
- local-first data storage;
- export/backup;
- no hidden training or data-sharing claims beyond what the configured provider supports.

The app should not claim that OpenAI/Anthropic/etc. will not train on data unless the exact API/provider terms are known and surfaced accurately in the provider settings.

## 14. V1 Quality Bar

V1 should be good enough that a user can start a real novel project and trust it not to lose data or corrupt work.

### Functional quality bar

- Project can be used across multiple sessions.
- Editor handles long scenes/chapters.
- AI actions are repeatable and logged.
- Suggestions are not auto-applied.
- Canon extraction requires approval.
- Backups/restores work.
- Exports are human-readable.

### AI quality bar

- AI outputs must identify context mode.
- Significant claims must include rationale/evidence or be labeled inferential.
- The app must distinguish between errors, suggestions, possible issues, and creative alternatives.
- False-positive handling must exist.
- User corrections should reduce repeated noise for the same issue.

### UX quality bar

- Drafting remains low-friction.
- AI does not constantly interrupt Draft Mode.
- Line Edit / Continuity / Developmental modes are clearly distinct.
- The user always knows whether they are editing manuscript text, canon, research, or AI suggestions.

## 15. V1 Test Plan

### 15.1 Regression test project

Create or maintain a test writing project containing known issues:

- tense drift;
- POV violation;
- character contradiction;
- missing motivation;
- repeated phrases;
- repeated gestures;
- setting contradiction;
- nonlinear timeline;
- flashback;
- multi-POV scenes;
- date/age inconsistency;
- object movement issue;
- chapter pacing issue;
- weak chapter hook;
- spelling with foreign name like Aleksander;
- research note with uncertain fact.

### 15.2 Core acceptance tests

| Area | Test |
|---|---|
| Editor | Create project, chapters, scenes; write/edit/reorder without data loss. |
| AI generation | Generate multiple next-scene options; insert only selected option. |
| AI governance | Verify AI never auto-inserts text or auto-updates canon. |
| Context control | Run same AI action with current scene vs previous-only vs full manuscript and confirm context labels. |
| Prose checking | Detect tense/POV/repetition/spelling/grammar issues in sample scene. |
| Character consistency | Flag obvious OOC action with evidence from profile/prior scenes. |
| Canon extraction | Extract a character/location fact and require approval. |
| Timeline | Track story order vs manuscript order and basic age/date calculation. |
| Research | Link research note to scene and include it in AI context. |
| Backup/restore | Export project archive and restore into clean app instance. |
| Cloud AI permission | Disable cloud AI and verify OpenAI calls are blocked for that project. |

## 16. V1 Milestones

### Milestone 1 — Foundation hardening

- Project container V1.
- Editor V1.
- Scene hierarchy and metadata.
- Local runtime/container docs.
- Portable data directory.
- Backup/export baseline.

### Milestone 2 — AI action framework

- Cross-surface AI action framework.
- OpenAI default provider config.
- Provider abstraction.
- Context modes.
- Output insertion controls.
- AI history logging.

### Milestone 3 — Prose and writing assistance

- Line edit mode.
- Tense/POV/grammar/spelling/repetition/sentence/paragraph checks.
- Continue/suggest dialogue/action/scene progression.
- Prompt templates and saved prompts baseline.

### Milestone 4 — Canon and character/location intelligence

- Character/location profiles.
- Canon database V1.
- Fact extraction queue.
- Canon confirmation workflow.
- Basic character consistency and setting checks.

### Milestone 5 — Timeline, pacing, reports, and polish

- Timeline/story vs manuscript order.
- Dates/ages baseline.
- Scene purpose classifier.
- Pacing diagnostics/reports.
- Issues/reports workspace.
- Final regression test project pass.

## 17. V1 Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| V1 scope becomes too broad | Delays usable release | Keep V1 focused on foundations and partial baselines; defer full automation to V1+/V2. |
| AI suggestions feel generic | User loses trust | Use scene/canon/context modes, rationale, multiple options, and style samples. |
| Too many false-positive warnings | App becomes annoying | Draft Mode quiet defaults, issue filters, confidence labels, and intentional/ignore states. |
| Data portability is underbuilt | User may not trust app with real work | Prioritize export/backup/restore early in V1. |
| Provider abstraction overengineering | Slows development | Implement simple internal task interface; only OpenAI provider in V1. |
| Canon extraction pollutes story bible | Bad canon undermines AI | Require user approval and evidence for extracted facts. |
| Long manuscripts exceed model context | AI misses details | Use scene/chapter summaries and retrieval instead of full-text brute force. |
| Future SaaS concerns overcomplicate local app | MVP/V1 becomes bloated | Preserve seams but do not build accounts/collaboration/billing now. |

## 18. Open Questions for V1

1. Should the V1 editor be Markdown-first, rich-text-first, or hybrid?
2. Should the local app run as browser-based localhost, desktop wrapper, or native Mac app shell?
3. What database/storage should be used for local portability and future server migration?
4. Should embeddings/retrieval be implemented in V1 or deferred to V1+?
5. How much of grammar/spelling should rely on AI versus deterministic/local libraries?
6. Should scene/chapter summaries be auto-suggested after edits or only generated on request?
7. Should version history be full text snapshots, diff-based, or Git-like file history?
8. How visible should token/cost estimates be in V1?
9. Should V1 support importing existing Markdown/DOCX manuscripts, or is that V1+?
10. How should project vocabulary handle foreign words, names, invented terms, and deliberate misspellings?

## 19. V1 Definition of Done

V1 is complete when a user can:

1. Run the app locally on a MacBook using documented setup.
2. Create and manage a novel/series project.
3. Write in a stable long-form editor with book/part/chapter/scene hierarchy.
4. Define scene metadata, characters, locations, canon, timeline events, and research notes.
5. Use AI actions across manuscript, outline, character, location, research, and canon surfaces.
6. Generate multiple user-initiated writing options with rationale.
7. Run prose checks for tense, POV, grammar, spelling, repetition, sentence/paragraph length, phrasing, and readability.
8. Extract possible canon facts and approve/reject them.
9. Run early character, setting, pacing, and scene-purpose reviews.
10. See evidence, confidence, assumptions, and issue status for AI findings.
11. Prevent cloud AI use for a project.
12. Back up, export, and restore project data.
13. Continue drafting without AI interruptions in Draft Mode.

## 20. Boundary Between V1 and V1+

V1+ should build on V1 by deepening intelligence and provider flexibility. The following should generally wait for V1+ unless they are needed as thin foundations in V1:

- multi-provider routing UI;
- Anthropic / Bedrock / OpenRouter / local AI providers;
- full offline AI mode;
- robust character knowledge ledger;
- stronger contradiction inbox;
- retcon assistant baseline;
- setup/payoff tracker baseline;
- writing modes for definitive/general/open-ended endings;
- reading-level deviation tracking;
- project status/idea inbox;
- deeper foreign-language support;
- advanced style fingerprint;
- stronger developmental reports;
- series-mode hardening.

V1 should prepare for those features, but not attempt to complete them.
