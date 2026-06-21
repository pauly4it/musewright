# PRD v0.2: Local-First AI Novel / Series Writing App

_Last updated: 2026-06-21_

## 1. Executive Summary

This product is a **local-first, AI-assisted writing environment for novels and series**. It should combine a long-form writing editor, structured manuscript hierarchy, story bible/canon database, research workspace, continuity and arc analysis, and user-initiated AI assistance. The key differentiator is that the AI is not a generic chatbot bolted onto a document editor; it should operate with project context, story canon, character knowledge, reader/author spoiler boundaries, research notes, and user-defined writing mode.

The initial product is a **personal-use app running locally on a MacBook**. It should be easy to run, isolated from unrelated projects, portable across machines, and designed so it can later move to a Linux/macOS home server. Far beyond V3, it may become a hosted SaaS with user accounts, collaboration, permissions, and usage/billing tiers, so the architecture should avoid choices that would make that impossible later.

## 2. Thread Context Captured

This PRD incorporates the full context from the discussion:

- The original need was for an AI-assisted fiction-writing tool that can provide prose feedback, continuity tracking, character/setting/story arc awareness, story-grounded completions, and source-aware background research.
- Research into existing tools found that no off-the-shelf product fully meets the need. Existing tools cover fragments: prose diagnostics, story bible, AI drafting, developmental reports, worldbuilding, or research, but not the combined canon-aware, local-first, human-controlled workflow.
- The product should support novels and series first, with later support for TV/movie scripts, images, audio/audiobook, video, publishing/export, collaboration, and eventual SaaS readiness.
- AI writing features must apply across **all editable creative surfaces**: manuscript prose, chapter outlines, scene cards, character bios, story/universe background, research notes, canon records, object/location/organization pages, and later scripts/media prompts. AI assistance must not be hardcoded only to story prose.
- AI writing completions must **never be automatic**. The user must explicitly initiate generation. The app should also avoid automatic changes to manuscript, canon, research, or outlines; AI-generated changes should be suggested, staged, and approved by the user.
- MVP/V1 should default to **OpenAI API** to speed development and testing, but all AI calls should go through an abstraction seam so V1+ can route tasks to OpenAI, Anthropic, Amazon Bedrock, OpenRouter, local on-device AI, local network AI, or offline local-only modes.
- The app should run locally on a MacBook at first, be containerized or similarly isolated, persist data in a portable local directory, and support backup/restore/migration without losing text, canon, research, generated assets, AI history, or issue state.
- Future SaaS is not part of MVP/V1/V2/V3 delivery, but the app should be designed so later cloud hosting, accounts, collaboration permissions, and usage metering can be added without a full rewrite.

## 3. Product Vision

Create a writing environment that helps a novelist build, draft, revise, and maintain a complex story world while preserving human authorship. The app should help answer questions like:

- Does this sentence violate my tense, POV, or reading-level target?
- Is this character acting, speaking, and developing consistently?
- Does this scene fit the planned arc, or is it a tangent?
- Does this character know this fact yet?
- Did I contradict a setting, object, relationship, timeline, or research fact?
- What could happen next in this chapter, and what are multiple plausible options?
- How should this chapter outline, character bio, or research note be developed further?
- Is this historical, cultural, technological, or language detail plausible for the time/place?
- Which projects are close to completion, stalled, or still just ideas?

## 4. Target User and Deployment Assumptions

### Primary user

A single writer creating novels or series who wants strong AI assistance but wants to remain in control of authorship, canon, privacy, and data portability.

### Initial deployment

- Local personal-use app on MacBook, targeting Apple Silicon machines such as M1 or M4.
- Browser-based local web app, desktop wrapper, or native shell are all possible; the MVP decision remains open.
- OpenAI API is the default AI provider for MVP/V1.
- All non-AI service components should be easy to run locally without breaking unrelated apps/projects.

### Medium-term deployment

- Move the same project data and app stack to a Linux or macOS home server.
- Support local network AI endpoints and potentially local model servers.

### Far-future deployment

- SaaS version hosted by the user/developer on AWS, Cloudflare, a VPS, or similar.
- User accounts, permissions, collaboration, usage metering, and paid tiers are post-V3/future, not near-term product scope.

## 5. Problem Statement

Current writing tools do not solve the full workflow. They tend to be one of the following:

- prose checkers that do not understand fiction canon;
- AI drafting tools that generate text but do not reliably track continuity;
- story bible/worldbuilding tools that store facts but do not actively reason over them;
- developmental analysis tools that analyze drafts but do not serve as a live writing environment;
- research tools that are not integrated with scenes, canon, and character knowledge;
- generic chatbots that require manual context assembly and do not maintain durable project memory.

The desired app needs to unify these into a coherent writing system while remaining local-first, portable, and human-controlled.

## 6. Goals

1. Provide a pleasant long-form writing environment for novels and series.
2. Make AI assistance available across manuscript text, outlines, bios, research, story bible entries, and other project documents.
3. Track canon, continuity, character knowledge, character behavior, relationships, settings, objects, timeline, research facts, story arcs, and setup/payoff.
4. Provide user-initiated AI completions and brainstorming with multiple options and rationale.
5. Provide prose feedback for tense, POV, grammar, spelling, punctuation, sentence/paragraph length, repetition, phrasing, reading level, and project style.
6. Support multiple writing modes: definitive ending, general arc, known scenes/beats without clear ending, and open-ended discovery.
7. Keep AI suggestions advisory; manuscript/canon changes require explicit user acceptance.
8. Start simple with OpenAI API but avoid provider lock-in.
9. Store data locally and portably, with backup/restore/migration as first-class requirements.
10. Keep architecture compatible with later home-server and eventual SaaS/collaboration evolution.

## 7. Non-Goals and Guardrails

- MVP is not a cloud SaaS, does not require accounts, and does not require collaboration.
- MVP does not require local AI execution, but it must have an architecture seam that makes later local AI feasible.
- AI must not automatically continue, rewrite, insert, delete, or alter manuscript text.
- AI must not automatically alter canon, research notes, character profiles, or project settings without user approval.
- Research answers must distinguish cited facts, stored research notes, AI inferences, and assumptions.
- Media generation, scripts, publishing workflows, collaboration, and SaaS operations must not delay the core writing/canon/AI foundation.

## 8. Core Product Principles

- **Human-in-control:** AI proposes; the user decides.
- **Local-first:** project data belongs to the user and can be moved/backed up.
- **Context-visible AI:** the app should show or summarize what context the AI used.
- **Spoiler-aware:** author, reader, and character knowledge must be separable.
- **Evidence-based warnings:** continuity and research warnings should cite manuscript snippets, canon facts, or sources.
- **Cross-surface AI:** AI works in prose, outlines, bios, research, canon, and planning—not just story text.
- **Incremental intelligence:** early versions can be on-demand/manual; later versions add richer automation and review queues, still without auto-changing content.
- **Provider-neutral architecture:** OpenAI can be the first provider, not the only design path.

## 9. Product Pillars

### 9.1 Manuscript and project workspace

A project contains books, parts, chapters, scenes, beats, outlines, notes, story bible/canon, research, timelines, generated assets, AI history, and issue/contradiction state.

### 9.2 AI writing and ideation across surfaces

AI assistance should work for:

- manuscript prose;
- chapter and scene outlines;
- scene cards and beats;
- character bios and traits;
- location/object/organization/rule entries;
- story/universe background;
- background research notes;
- project ideas and planning;
- future image/audio/script prompts.

### 9.3 Real-time and on-demand prose feedback

The app should check grammar, spelling, punctuation, verb tense, POV, sentence length, paragraph length, repetition, wording mismatches, awkward phrasing, passive voice, adverbs, dialogue tags, filler words, rhythm, and reading level.

### 9.4 Character/canon/continuity intelligence

The app should maintain a structured story bible with characters, locations, events, objects, organizations, rules, vocabulary, themes, plot threads, research facts, and series-level canon. It should track character traits, behavior, motivation, knowledge, relationship state, voice, and arc.

### 9.5 Timeline, scene, and setting tracking

The app should distinguish manuscript order from story chronology, support nonlinear stories and flashbacks, track dates/ages/travel/object possession, and flag continuity conflicts with evidence.

### 9.6 Story, arc, and pacing support

The app should track planned arcs, writing modes, scene purpose, chapter/scene length, pacing, tension, emotional arcs, tangents, unresolved threads, setup/payoff, and relationship/character development.

### 9.7 Research grounding

Research should be stored as structured notes with citations, uncertainty, images/references, and links to scenes/entities. Research mode should prefer source-backed information and clearly mark assumptions.

### 9.8 Portability, privacy, and provider control

The app should support local-first storage, project-level AI permissions, offline writing, export/import, provider abstraction, model routing, and redaction/context controls.

## 10. Release Roadmap Summary

| Version | Feature count | P0 | P1 | P2 | P3 | Scope theme |
|---|---:|---:|---:|---:|---:|---|
| MVP | 35 | 19 | 13 | 3 | 0 | Local personal app foundation: editor, scene structure, basic canon, core prose checks, OpenAI default, local storage, user-controlled AI. |
| V1 | 93 | 11 | 50 | 20 | 12 | Practical writing workflow: richer editor, timelines, reports, character/location extraction, cross-surface AI, summaries, modes, and broader writing assistance. |
| V1+ | 103 | 31 | 35 | 29 | 8 | First major intelligence layer: writing modes, knowledge ledger, contradiction inbox, reading-level tracking, provider/local AI expansion, project dashboard, retcon/search groundwork. |
| V2 | 53 | 3 | 13 | 12 | 25 | Advanced story development: guided idea building, name generation, mature retcon/setup-payoff, images, speech profiles, scripts, filters, genre/template depth, home-server path. |
| V3 | 10 | 0 | 3 | 4 | 3 | Advanced media and future readiness: audiobook/video, collaboration/publishing/SaaS seams, advanced export/media workflows. |

## 11. Feature Area Coverage by Release

| Feature area | MVP | V1 | V1+ | V2 | V3 |
|---|---:|---:|---:|---:|---:|
| AI Governance / UX | 4 | 1 | 0 | 0 | 0 |
| AI Provider Architecture | 2 | 0 | 5 | 0 | 0 |
| AI context control | 0 | 8 | 1 | 0 | 0 |
| AI writing assistance | 0 | 12 | 0 | 0 | 0 |
| Arc distance | 0 | 0 | 3 | 1 | 0 |
| Architecture / Runtime | 4 | 0 | 1 | 1 | 0 |
| Beta personas | 0 | 1 | 1 | 1 | 0 |
| Branching/alternatives | 0 | 0 | 2 | 0 | 0 |
| Character knowledge ledger | 0 | 0 | 6 | 0 | 0 |
| Character speech/audio | 0 | 0 | 0 | 4 | 1 |
| Character tracking | 1 | 9 | 1 | 0 | 0 |
| Complex structures | 0 | 3 | 1 | 0 | 0 |
| Content filters | 0 | 0 | 0 | 7 | 0 |
| Contradiction inbox | 0 | 0 | 5 | 0 | 0 |
| Developmental reports | 0 | 5 | 1 | 0 | 0 |
| Evaluation harness | 0 | 0 | 0 | 0 | 1 |
| Evidence/confidence | 0 | 0 | 4 | 0 | 0 |
| Export | 0 | 1 | 1 | 1 | 2 |
| Foreign language | 0 | 1 | 2 | 0 | 0 |
| Future SaaS Readiness | 0 | 1 | 0 | 2 | 1 |
| Genre templates | 0 | 0 | 0 | 5 | 0 |
| Idea development | 0 | 0 | 0 | 4 | 0 |
| Image generation | 0 | 0 | 0 | 13 | 2 |
| Import | 1 | 0 | 1 | 0 | 0 |
| Intentional exceptions | 0 | 2 | 3 | 0 | 0 |
| Manuscript editor | 5 | 3 | 1 | 0 | 0 |
| Name generation | 0 | 0 | 0 | 3 | 0 |
| Operating modes | 0 | 4 | 3 | 0 | 0 |
| Pacing / structure | 2 | 5 | 2 | 0 | 0 |
| Privacy/model controls | 3 | 3 | 2 | 0 | 0 |
| Project tracking | 0 | 0 | 3 | 0 | 0 |
| Prompt workflows | 0 | 3 | 1 | 0 | 0 |
| Publishing support | 0 | 0 | 0 | 1 | 0 |
| Reading level | 0 | 0 | 4 | 0 | 0 |
| Real-time writing feedback | 9 | 8 | 0 | 0 | 0 |
| Repetition beyond words | 0 | 2 | 2 | 1 | 0 |
| Research support | 1 | 2 | 7 | 0 | 0 |
| Retcon assistant | 0 | 0 | 2 | 1 | 0 |
| Scene / setting tracking | 0 | 5 | 4 | 1 | 0 |
| Scene cards | 1 | 0 | 2 | 0 | 0 |
| Script writing | 0 | 0 | 0 | 3 | 0 |
| Setup/payoff | 0 | 0 | 4 | 1 | 0 |
| Story / arc tracking | 1 | 2 | 8 | 0 | 0 |
| Story bible / canon | 1 | 4 | 2 | 0 | 0 |
| Style fingerprint | 0 | 0 | 4 | 0 | 0 |
| Summarization/memory | 0 | 2 | 1 | 0 | 0 |
| Timeline / continuity | 0 | 6 | 3 | 1 | 0 |
| Video generation | 0 | 0 | 0 | 0 | 3 |
| Visual boards | 0 | 0 | 2 | 1 | 0 |
| Visual timeline | 0 | 0 | 2 | 1 | 0 |
| Workflow/tasks | 0 | 0 | 2 | 0 | 0 |
| Writing modes | 0 | 0 | 4 | 0 | 0 |

## 12. MVP Scope Summary

MVP proves the local-first writing/canon/AI-feedback loop with minimal integration complexity.

- **AI Governance / UX**: AI-GOV-001 User-initiated AI completions only (P0); AI-GOV-002 No automatic manuscript changes (P0); AI-GOV-003 Human approval for canon/research changes (P0); AI-GOV-005 AI output insertion controls (P1)
- **AI Provider Architecture**: AI-ARCH-001 OpenAI API default provider (P0); AI-ARCH-002 Provider abstraction seam (P0)
- **Architecture / Runtime**: ARCH-001 Local Mac personal-use runtime (P0); ARCH-002 Containerized app stack (P0); ARCH-003 Portable persisted data directory (P0); ARCH-004 Backup and restore (P1)
- **Character tracking**: PF-027 Character profile database (P0)
- **Import**: SF-074 Import manuscript (P1)
- **Manuscript editor**: PF-001 Project container (P0); PF-002 Book / part / chapter / scene hierarchy (P0); PF-003 Long-form writing editor (P0); PF-004 Scene metadata (P0); PF-009 Project-wide search (P2)
- **Pacing / structure**: PF-058 Chapter word count tracking (P1); PF-059 Scene length tracking (P1)
- **Privacy/model controls**: SF-058 Local-first storage (P0); SF-059 Project-level AI permissions (P1); SF-063 Offline writing mode (P1)
- **Real-time writing feedback**: PF-013 Verb tense consistency (P0); PF-014 POV consistency (P0); PF-026 Project-configurable writing rules (P0); PF-010 Grammar checking (P1); PF-011 Spelling and typo detection (P1); PF-016 Sentence length analysis (P1); PF-017 Paragraph length analysis (P1); PF-018 Repeated word detection (P1); PF-019 Repeated phrase detection (P1)
- **Research support**: PF-090 Research workspace (P2)
- **Scene cards**: OF-004 Scene cards (P2)
- **Story / arc tracking**: PF-079 Planned arc definition (P0)
- **Story bible / canon**: PF-100 Canon entity database (P0)

## 13. V1 Scope Summary

V1 makes the app feel like a practical writing environment, not just an MVP prototype.

- **AI Governance / UX**: AI-GOV-004 Cross-context AI writing surfaces (P0)
- **AI context control**: SF-001 Current paragraph mode (P1); SF-002 Current scene mode (P1); SF-003 Current chapter mode (P1); SF-004 Previous manuscript only mode (P1); SF-005 Full manuscript mode (P1); SF-006 Future outline allowed mode (P1); SF-008 Author omniscient mode (P1); SF-007 Character knowledge only mode (P3)
- **AI writing assistance**: PF-071 Style-grounded suggestions (P1); PF-072 Dialogue suggestions (P1); PF-073 Action suggestions (P1); PF-077 Generation length control (P1); PF-078 Suggestion rationale (P1); PF-067 Continue from cursor (P2); PF-068 Multiple continuation options (P2); PF-069 Character-grounded suggestions (P2); PF-070 Plot-grounded suggestions (P2); PF-074 Scene progression suggestions (P2); PF-075 Conflict/tension suggestions (P3); PF-076 Spoiler leakage control (P3)
- **Beta personas**: OF-014 Editor personas (P1)
- **Character tracking**: PF-028 Character trait extraction (P1); PF-029 Behavior tracking (P1); PF-030 Dialogue voice tracking (P1); PF-031 Action consistency checking (P1); PF-032 Motivation consistency checking (P1); PF-033 Relationship consistency tracking (P1); PF-035 Character arc tracking (P1); PF-036 Out-of-character alerts (P1); PF-037 Character introduction tracking (P1)
- **Complex structures**: PF-136 Non-linear storytelling (P1); PF-138 Multi-character POV (P1); PF-137 Flashback support (P3)
- **Developmental reports**: OF-007 Pacing report (P1); OF-008 Character report (P1); OF-009 Setting report (P1); OF-010 Plot report (P1); OF-012 Manuscript health report (P1)
- **Export**: OF-025 DOCX export (P2)
- **Foreign language**: PF-126 Foreign names spelling support (P2)
- **Future SaaS Readiness**: FUT-001 Single-user-first architecture with SaaS seams (P2)
- **Intentional exceptions**: SF-055 Intentional setting contradiction marker (P3); SF-057 Intentional motif marker (P3)
- **Manuscript editor**: PF-008 Split view workspace (P0); PF-005 Inline comments and AI notes (P1); PF-006 Version history (P2)
- **Operating modes**: SF-042 Draft mode (P0); SF-043 Line edit mode (P0); SF-044 Continuity mode (P0); SF-045 Developmental edit mode (P3)
- **Pacing / structure**: PF-061 Pacing diagnostics (P0); PF-060 Chapter break suggestions (P1); PF-064 Reader hook analysis (P1); PF-065 Scene purpose classifier (P1); PF-066 Overstuffed chapter alerts (P3)
- **Privacy/model controls**: SF-065 Plain-text backup (P2); SF-062 Redaction controls (P3); SF-064 Export everything (P3)
- **Prompt workflows**: OF-030 Saved prompts (P2); OF-031 Prompt templates (P2); OF-032 Model profiles (P2)
- **Real-time writing feedback**: PF-012 Punctuation and dialogue punctuation (P1); PF-015 Narrative style mismatch (P1); PF-020 Awkward phrasing alternatives (P1); PF-021 Passive voice detection (P1); PF-022 Adverb overuse detection (P1); PF-023 Dialogue tag issues (P1); PF-024 Filler and weak wording detection (P1); PF-025 Readability and rhythm diagnostics (P1)
- **Repetition beyond words**: SF-037 Repeated gesture detection (P1); SF-038 Repeated body language beat detection (P1)
- **Research support**: PF-092 Research-to-scene linking (P1); PF-098 Research uncertainty markers (P2)
- **Scene / setting tracking**: PF-038 Location profile database (P0); PF-039 Setting description extraction (P1); PF-041 Physical continuity tracking (P2); PF-043 Weather and season consistency (P3); PF-046 Sensory detail tracking (P3)
- **Story / arc tracking**: PF-081 Arc consistency checks (P2); PF-086 Believable character development checks (P2)
- **Story bible / canon**: PF-101 Auto-extract canon facts (P1); PF-102 Canon confirmation workflow (P1); PF-105 Scene-specific context retrieval (P1); PF-106 Spoiler-aware canon context (P1)
- **Summarization/memory**: SF-067 Scene summaries (P0); SF-068 Chapter summaries (P1)
- **Timeline / continuity**: PF-048 Story timeline (P0); PF-049 Manuscript order vs story order (P0); PF-050 Dates and ages tracking (P0); PF-051 Event dependency tracking (P2); PF-053 Character availability tracking (P2); PF-055 Object timeline (P2)

## 14. V1+ Scope Summary

V1+ adds the first major intelligence and extensibility layer: contradiction workflows, knowledge tracking, reading-level tracking, writing modes, and provider/local AI expansion.

- **AI Provider Architecture**: AI-ARCH-003 Task-specific provider routing (P0); AI-ARCH-004 Multi-provider cloud support (P0); AI-ARCH-005 Local on-device AI support (P0); AI-ARCH-006 Local network AI support (P1); AI-ARCH-007 Full offline AI mode (P1)
- **AI context control**: SF-009 Research mode (P1)
- **Arc distance**: SF-029 Planned ending field (P1); SF-030 Current trajectory inference (P1); SF-031 Drift warnings (P1)
- **Architecture / Runtime**: ARCH-005 Backup merge / import reconciliation (P1)
- **Beta personas**: OF-013 Target reader personas (P1)
- **Branching/alternatives**: SF-070 Save AI suggestions as alternatives (P2); SF-071 Branch comparison (P2)
- **Character knowledge ledger**: SF-010 Knows field (P0); SF-015 Cannot know yet field (P0); SF-014 Learns field (P1); SF-013 Hides field (P2); SF-011 Believes field (P3); SF-012 Suspects field (P3)
- **Character tracking**: PF-034 Character knowledge tracking (P0)
- **Complex structures**: PF-139 Multi-genre stories (P3)
- **Contradiction inbox**: SF-016 Central contradiction inbox (P0); SF-018 Evidence view (P0); SF-019 Resolution options (P0); SF-017 Severity levels (P1); SF-020 Downstream impact view (P1)
- **Developmental reports**: OF-011 Theme report (P0)
- **Evidence/confidence**: SF-050 Evidence snippets (P0); SF-052 User correction loop (P0); SF-049 Confidence labels (P2); SF-051 Assumption labels (P2)
- **Export**: OF-027 Standard manuscript format (P3)
- **Foreign language**: PF-127 Native word/swear support (P2); PF-128 Non-native English dialogue support (P2)
- **Import**: SF-075 Import existing notes/story bible (P2)
- **Intentional exceptions**: SF-056 Intentional anachronism marker (P1); SF-053 Intentional lie marker (P2); SF-054 Intentional POV shift marker (P2)
- **Manuscript editor**: PF-007 Draft status per section (P1)
- **Operating modes**: SF-046 Research mode (P1); SF-047 Revision mode (P1); SF-048 Series mode (P1)
- **Pacing / structure**: PF-063 Emotional arc curve (P0); PF-062 Tension curve (P1)
- **Privacy/model controls**: SF-060 Model selection (P0); SF-061 No-training policy tracking (P0)
- **Project tracking**: PF-123 Project status and progress dashboard (P0); PF-124 Idea inbox (P0); PF-125 Progress motivation signals (P0)
- **Prompt workflows**: OF-033 Context presets (P0)
- **Reading level**: PF-119 Story-level reading level (P0); PF-120 Chapter-level reading level (P0); PF-121 Scene-level reading level (P0); PF-122 Complex word deviation and synonyms (P0)
- **Repetition beyond words**: SF-039 Repeated scene opening detection (P0); SF-040 Repeated scene ending detection (P0)
- **Research support**: PF-091 Source-aware research assistant (P1); PF-097 Period language checker (P1); PF-093 Historical plausibility against notes (P2); PF-094 Image / visual reference boards (P2); PF-095 Human development research (P2); PF-096 Location research (P2); PF-099 Citation management (P3)
- **Retcon assistant**: SF-021 Changed fact detection (P1); SF-022 Affected passage search (P1)
- **Scene / setting tracking**: PF-040 Environment consistency checking (P2); PF-042 Time-of-day consistency (P2); PF-044 Historical/location plausibility (P2); PF-047 Scene blocking clarity (P3)
- **Scene cards**: OF-006 Beat view (P1); OF-005 Corkboard view (P2)
- **Setup/payoff**: SF-026 Missing payoff alerts (P1); SF-027 Unprepared payoff alerts (P1); SF-024 Setup detection (P2); SF-025 Payoff detection (P2)
- **Story / arc tracking**: PF-088 Theme tracking (P0); PF-080 Structure model support (P1); PF-082 Tangent detection (P1); PF-084 Unresolved thread tracking (P1); PF-085 Setup / payoff linking (P1); PF-087 Relationship arc tracking (P1); PF-083 Unnecessary character detection (P2); PF-089 Subplot tracking (P2)
- **Story bible / canon**: PF-103 Canon conflict detection (P0); PF-104 Canon versioning (P1)
- **Style fingerprint**: SF-034 Style metrics (P1); SF-035 Style drift alerts (P1); SF-036 Generation style lock (P2); SF-033 Approved style samples (P3)
- **Summarization/memory**: SF-069 Full manuscript summary (P2)
- **Timeline / continuity**: PF-054 Knowledge timeline (P0); PF-056 General continuity alerts (P0); PF-057 Retcon impact detection (P3)
- **Visual boards**: OF-022 Character reference boards (P1); OF-023 Location reference boards (P1)
- **Visual timeline**: OF-001 Timeline board (P2); OF-002 Parallel timelines (P2)
- **Workflow/tasks**: SF-072 Revision task generation (P2); SF-073 Per-scene checklist (P2)
- **Writing modes**: PF-115 Definitive ending mode (P0); PF-116 General story arc mode (P0); PF-117 Scenes/beats without clear ending mode (P1); PF-118 Open-ended discovery mode (P2)

## 15. V2 Scope Summary

V2 turns the app into a broader story-development platform.

- **Arc distance**: SF-032 Alternative implied ending (P1)
- **Architecture / Runtime**: ARCH-006 Home server deployment path (P1)
- **Beta personas**: OF-015 Sensitivity review simulation (P3)
- **Character speech/audio**: PF-155 Character speech generation (P2); PF-156 Character voice profile (P2); PF-157 Dialogue voice consistency checks (P3); PF-158 Audio voice metadata (P3)
- **Content filters**: PF-163 AI generation content filters (P3); PF-164 Audience consistency evaluation (P3); PF-165 Sensitive subject flagging (P3); PF-166 Sexual subject flagging (P3); PF-167 Swearing level tracking (P3); PF-168 Custom user filters (P3); PF-169 Disable/relax filters for explicit stories (P3)
- **Export**: OF-028 Synopsis generation (P1)
- **Future SaaS Readiness**: FUT-002 Future account and auth readiness (P3); FUT-003 Future collaboration permission model (P3)
- **Genre templates**: OF-017 Mystery template (P3); OF-018 Romance template (P3); OF-019 Thriller template (P3); OF-020 Coming-of-age template (P3); OF-021 Historical fiction template (P3)
- **Idea development**: PF-129 Idea-to-story guided workflow (P1); PF-130 Character development wizard (P1); PF-131 Story arc development wizard (P1); PF-132 Theme development support (P1)
- **Image generation**: PF-140 Project-context image generation (P2); PF-141 Character profile images (P2); PF-142 Scene images (P2); PF-143 Image character consistency (P2); PF-151 AI-assisted image prompt writing (P2); PF-153 Image regeneration (P2); PF-154 Image style selection (P2); PF-144 Object images (P3); PF-145 Location images (P3); PF-148 Map generation (P3); PF-149 Arbitrary context images (P3); PF-150 Multiple image options (P3); ... plus 1 more
- **Name generation**: PF-133 Context-aware character names (P0); PF-134 Place names (P1); PF-135 Object/organization names (P1)
- **Publishing support**: OF-016 Agent/publisher lens (P2)
- **Repetition beyond words**: SF-041 Repeated conflict pattern detection (P0)
- **Retcon assistant**: SF-023 Suggested manuscript fixes (P0)
- **Scene / setting tracking**: PF-045 Genre appropriateness checks (P1)
- **Script writing**: PF-160 TV script formatting (P2); PF-161 Movie screenplay formatting (P2); PF-162 Script style analysis (P3)
- **Setup/payoff**: SF-028 Foreshadowing suggestions (P1)
- **Timeline / continuity**: PF-052 Travel time plausibility (P3)
- **Visual boards**: OF-024 Mood boards (P1)
- **Visual timeline**: OF-003 Drag/drop timeline events (P1)

## 16. V3 and Future Scope Summary

V3 contains advanced media and future-readiness items. SaaS remains post-V3.

- **Character speech/audio**: PF-159 AI-narrated audiobook (P1)
- **Evaluation harness**: SF-066 Deliberate issue test project (P2)
- **Export**: OF-026 EPUB/PDF export (P3); OF-029 Query letter assistant (P3)
- **Future SaaS Readiness**: FUT-004 Future usage and billing metering seam (P3)
- **Image generation**: PF-146 Chapter images without spoilers (P1); PF-147 Book cover concepts (P1)
- **Video generation**: PF-170 Text-to-video generation (P2); PF-171 Image-to-video generation (P2); PF-172 Video regeneration/variation (P2)

## 17. Functional Requirements

### 17.1 Content model

The content model must support project, book, part, chapter, scene, beat, outline, character, location, object, organization, rule, research note, timeline event, plot thread, theme, vocabulary/style rule, AI interaction, issue/contradiction, generated asset, and future user/account/collaboration concepts.

### 17.2 AI assistance

- AI completions are always initiated by the user.
- AI output can be inserted, saved as a note, saved as an alternative, copied, discarded, or used to create a task/issue.
- AI suggestions should provide multiple options and rationale where appropriate.
- AI should use explicit context scopes: paragraph, scene, chapter, previous manuscript only, full manuscript, future outline allowed, character knowledge only, author omniscient, and research mode as releases add support.
- AI functionality must be usable from prose, outlines, character bios, research notes, story/universe background, canon entries, scene cards, and other editable surfaces.

### 17.3 Canon, continuity, and issue handling

- AI-extracted canon is proposed, not auto-accepted.
- Canon and research changes require approval.
- Continuity findings must include issue type, evidence, severity, status, and resolution options.
- The system should eventually support a central contradiction inbox, intentional exception handling, retcon impact analysis, and setup/payoff tracking.

### 17.4 Research

- Research notes should support sources, citations, excerpts, summaries, uncertainty labels, images/references, and links to scenes/entities.
- Research mode should prefer stored research notes and cited external sources when available.
- Offline mode should not pretend to perform fresh web research.

### 17.5 Runtime and portability

- Local personal-use Mac runtime is MVP.
- App stack should be containerized or isolated where practical.
- Data should persist in a documented portable directory.
- Backup/restore and later backup merge/import reconciliation should be supported.
- Home-server deployment should be possible around V2.

### 17.6 AI provider architecture

- MVP/V1 default provider is OpenAI API.
- All AI calls go through a provider abstraction layer.
- V1+ adds task-specific provider routing, multi-cloud-provider support, local on-device AI, local network AI, and offline AI mode.
- Provider configuration should be scoped by project and task type.

### 17.7 Future SaaS readiness

The initial app should remain simple and personal-use, but avoid hardcoded assumptions that would block:

- user accounts;
- project ownership;
- collaboration permissions;
- usage metering;
- cloud object storage;
- multi-tenant data separation;
- hosted model/provider routing.

## 18. Data Model Starting Point

- **Project:** title, type, status, writing mode, audience/content settings, provider settings, paths, backup metadata.
- **Manuscript Node:** book/part/chapter/scene/beat, order, text, status, metadata, summaries, linked entities.
- **Canon Entity:** type, fields, aliases, scope, source/evidence, confidence, version history, links.
- **Character:** profile fields, relationships, knowledge ledger, arc, voice/speech profile, appearance, secrets.
- **Timeline Event:** story date/order, manuscript location, characters, dependencies, uncertainty, visibility.
- **Research Note:** source, citation, excerpt, summary, uncertainty, linked scenes/entities/assets.
- **AI Interaction:** provider/model, prompt/context summary, output, user action, cost/usage, privacy mode.
- **Issue/Contradiction:** category, severity, evidence, status, resolution, affected scenes/entities.
- **Asset:** generated/reference image/audio/video, prompt, seed, model, context, version, linked entities.
- **Future User/Account:** owner, permissions, collaboration roles, billing/usage records, organization/workspace if SaaS evolves.

## 19. Nonfunctional Requirements

- **Performance:** Editor must remain responsive for long chapters and full novels.
- **Reliability:** Autosave and backup should prevent manuscript loss.
- **Portability:** Data export/import should not depend on the UI remaining available.
- **Privacy:** Project-level AI permissions and context previews should prevent accidental data leakage.
- **Explainability:** AI warnings need evidence, assumptions, and confidence.
- **Extensibility:** AI providers, content surfaces, media assets, and future collaboration should not require large rewrites.
- **Recoverability:** Backups, version history, and restore must be straightforward.

## 20. Success Metrics

MVP success:

- User can create a project, write scenes, define basic canon, run AI checks, request AI suggestions, and export/back up the project.
- User can tell what AI did and choose whether to apply suggestions.
- No AI-generated text modifies the manuscript without explicit acceptance.
- Project data can be moved to another machine and reopened.

Longer-term success:

- The app catches real continuity/knowledge/arc issues that generic writing tools miss.
- The user trusts the app because warnings show evidence and can be marked intentional.
- AI assistance remains useful across planning, drafting, revision, research, and project management.

## 21. Open Questions

1. Should MVP be a local web app, native desktop wrapper, or hybrid?
2. Should manuscript text live primarily in Markdown files, database records, or a hybrid file+database model?
3. Which local AI runtime should be targeted first: Ollama, llama.cpp, MLX, LM Studio, or provider-agnostic HTTP endpoints?
4. How much should MVP implement as real-time checks versus on-demand review commands?
5. Which UI layout best supports writing without distraction while still surfacing AI/context panels?
6. What is the right backup strategy: project bundle, Git-friendly files, SQLite dump, JSON export, or all of the above?
7. What should be the first intentional test project used to benchmark tense, POV, canon, timeline, and knowledge-leak checks?

## 22. Detailed Backlog Reference

The atomic feature backlog is maintained in `custom_ai_novel_writing_app_feature_scope_adjusted.csv`. This PRD summarizes product direction and release intent; the CSV remains the source of truth for feature-level version, priority, implementation notes, descriptions, examples, dependencies, and adjustment notes.
