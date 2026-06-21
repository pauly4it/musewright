# MVP Spec v0.1: Local-First AI Novel / Series Writing App

_Last updated: 2026-06-21_

## 1. MVP Thesis

The MVP should prove that a writer can use a local personal app to create a fiction project, draft manuscript scenes, define basic canon, run user-initiated AI checks/suggestions, and preserve all data locally and portably. The MVP should be intentionally small, but it must establish the architectural seams needed for later provider routing, local AI, home-server deployment, and future SaaS readiness.

The MVP is not trying to beat every writing app. It is validating the core loop:

1. Write in structured scenes.
2. Attach scene and canon context.
3. Ask AI for checks or suggestions.
4. Review evidence/rationale.
5. Accept, save, ignore, or discard suggestions.
6. Preserve everything locally with backup/restore.

## 2. MVP Scope Principles

- **Local personal use first:** runs on a MacBook without requiring hosted infrastructure.
- **OpenAI default:** all MVP AI features use OpenAI API by default for development speed.
- **Provider abstraction from day one:** no feature should directly hardcode OpenAI-specific assumptions in business logic.
- **User-initiated AI only:** completions and checks run only when the user requests them or explicitly enables a check action.
- **No automatic content mutation:** the app never rewrites manuscript/canon/research automatically.
- **Cross-surface-ready architecture:** MVP may expose AI mainly in manuscript/canon/research surfaces, but the internal design must support using the same AI actions later in outlines, bios, background notes, scene cards, and other editable records.
- **Portable local data:** project content, metadata, AI history, and backups should be movable to another computer.

## 3. MVP In-Scope Features

| ID | Area | Priority | Feature | MVP implementation | Full target | Notes |
|---|---|---|---|---|---|---|
| AI-GOV-001 | AI Governance / UX | P0 | User-initiated AI completions only | AI writing completions are only generated when explicitly requested by the user. | V1: All generation surfaces follow explicit user action patterns and never auto-insert text. | New requirement added from latest notes. |
| AI-GOV-002 | AI Governance / UX | P0 | No automatic manuscript changes | AI may suggest changes but must not modify user-written manuscript text without explicit acceptance. | V1: All AI changes across manuscript, outline, bios, research, canon, and assets require accept/apply/approve action. | New requirement added from latest notes. |
| AI-GOV-003 | AI Governance / UX | P0 | Human approval for canon/research changes | AI-extracted facts or research notes require user approval before becoming canon. | V1: Approval queues exist for canon extraction, research extraction, summaries, and generated metadata. | New requirement added from latest notes. |
| AI-GOV-005 | AI Governance / UX | P1 | AI output insertion controls | Generated AI output can be copied, inserted, saved as note, saved as alternative, or discarded by explicit user action. | V1: Consistent apply/insert/save UX across manuscript, outline, bios, research, and story bible surfaces. | New requirement added from latest notes. |
| AI-ARCH-001 | AI Provider Architecture | P0 | OpenAI API default provider | Use OpenAI API as the default provider for all MVP/V1 AI features to speed initial development/testing. | V1: Centralized default model configuration for text, embedding, analysis, and optional image tasks where available. | New requirement added from latest notes. |
| AI-ARCH-002 | AI Provider Architecture | P0 | Provider abstraction seam | Implement AI calls behind provider/task interfaces even if only OpenAI is implemented initially. | V1+: Provider abstraction supports multiple cloud, router, local, and LAN providers without major refactor. | New requirement added from latest notes. |
| ARCH-001 | Architecture / Runtime | P0 | Local Mac personal-use runtime | Run as a locally hosted personal app on MacBook with minimal setup. | V1: Polished local install/dev runtime with clear start/stop/update commands. | New requirement added from latest notes. |
| ARCH-002 | Architecture / Runtime | P0 | Containerized app stack | Provide Docker/containers or equivalent isolated runtime for app services where feasible. | V1: Environment-independent containerized stack with documented volumes, ports, backups, and upgrades. | New requirement added from latest notes. |
| ARCH-003 | Architecture / Runtime | P0 | Portable persisted data directory | Store all project data/assets in a user-configurable local data directory. | V1: Fully portable project/data directory with documented restore/migration process. | New requirement added from latest notes. |
| ARCH-004 | Architecture / Runtime | P1 | Backup and restore | Manual backup/export of project data and app database. | V1+: Scheduled backups, restore validation, and backup inventory. | New requirement added from latest notes. |
| PF-027 | Character tracking | P0 | Character profile database | Manual core character fields. | V1: Structured searchable profiles with aliases, relationships, custom fields, extracted facts. |  |
| SF-074 | Import | P1 | Import manuscript | Plain text/Markdown import. | V1+: DOCX import and auto chapter detection. |  |
| PF-001 | Manuscript editor | P0 | Project container | One local project with manuscript plus linked notes/canon. | V1: Multi-book/project container with searchable linked assets and project-level settings. |  |
| PF-002 | Manuscript editor | P0 | Book / part / chapter / scene hierarchy | Chapters and scenes. | V1: Book, part, chapter, scene, beat hierarchy with drag/drop and safe reorder. |  |
| PF-003 | Manuscript editor | P0 | Long-form writing editor | Autosaving editor with basic formatting. | V1: Focus mode, shortcuts, comments, revision marks, and high performance for long drafts. |  |
| PF-004 | Manuscript editor | P0 | Scene metadata | Manual POV, location, characters, summary, story date. | V1: Expanded metadata plus AI-suggested extraction and validation. |  |
| PF-009 | Manuscript editor | P2 | Project-wide search | Keyword search across manuscript and notes. | V1+: Semantic + keyword search with filters by entity/source/status. |  |
| PF-058 | Pacing / structure | P1 | Chapter word count tracking | Counts by chapter/scene. | V1: Dashboards by POV, act, book, status, targets. |  |
| PF-059 | Pacing / structure | P1 | Scene length tracking | Scene word counts/outliers. | V1: Purpose-aware length recommendations. |  |
| SF-058 | Privacy/model controls | P0 | Local-first storage | Local file/database storage. | V1+: Portable project bundles/backups. |  |
| SF-059 | Privacy/model controls | P1 | Project-level AI permissions | Cloud allowed/not allowed toggle. | V1: Per-feature permissions. |  |
| SF-063 | Privacy/model controls | P1 | Offline writing mode | Open/edit offline. | V1+: Offline queue for AI tasks and local checks. | MVP should allow offline writing; V1+ should add local-AI-only offline operation where supported. |
| PF-013 | Real-time writing feedback | P0 | Verb tense consistency | On-demand scene tense check. | V1: Near-real-time tense drift alerts using project settings. |  |
| PF-014 | Real-time writing feedback | P0 | POV consistency | On-demand POV check. | V1: Continuous POV + knowledge-ledger checks. |  |
| PF-026 | Real-time writing feedback | P0 | Project-configurable writing rules | Basic tense/POV/strictness settings. | V1: Expanded rules drive feedback, generation, and filters. |  |
| PF-010 | Real-time writing feedback | P1 | Grammar checking | On-demand scene grammar check. | V1: Near-real-time grammar suggestions with accept/reject. |  |
| PF-011 | Real-time writing feedback | P1 | Spelling and typo detection | Basic spellcheck and custom dictionary. | V1: Project/character/language-aware spelling dictionary. |  |
| PF-016 | Real-time writing feedback | P1 | Sentence length analysis | Sentence stats/outliers. | V1: Context-aware suggestions to split/combine/vary rhythm. |  |
| PF-017 | Real-time writing feedback | P1 | Paragraph length analysis | Paragraph stats/outliers. | V1: Scene-type-aware paragraph guidance. |  |
| PF-018 | Real-time writing feedback | P1 | Repeated word detection | Basic frequency report. | V1: Configurable thresholds and ignored words. |  |
| PF-019 | Real-time writing feedback | P1 | Repeated phrase detection | On-demand phrase echo report. | V1: Project-level echo analysis with alternatives. |  |
| PF-090 | Research support | P2 | Research workspace | Basic research notes with links/citations. | V1: Structured research workspace with tags/images/scene links. |  |
| OF-004 | Scene cards | P2 | Scene cards | Basic card/summary. | V1: Full metadata card with AI-suggested fields. |  |
| PF-079 | Story / arc tracking | P0 | Planned arc definition | Manual outline/arc notes. | V1: Structured arcs for story, subplot, relationship, character. |  |
| PF-100 | Story bible / canon | P0 | Canon entity database | Characters/locations/events/objects/threads. | V1: Extensible linked entity model with custom fields and AI context selection. |  |

## 4. MVP Out of Scope

The following are intentionally out of MVP, even if the data model should not block them later:

- multi-provider provider routing beyond the OpenAI default/provider seam;
- local on-device AI or LAN AI;
- full offline AI mode, beyond offline writing without AI calls;
- contradiction inbox as a mature workflow;
- character knowledge ledger beyond basic canon/scene metadata groundwork;
- advanced story arc/trajectory analysis;
- reading-level deviation tracking;
- project dashboard and idea inbox;
- image, audio, video generation;
- scriptwriting mode;
- advanced content/audience filters;
- collaboration, accounts, cloud sync, SaaS hosting, billing;
- publication-quality EPUB/PDF/export workflows.

## 5. MVP User Stories

### Project setup

- As a writer, I can create a new local project and define title, project type, writing mode, tense, POV, and basic writing rules.
- As a writer, I can import an existing manuscript draft from a simple format and split or organize it into chapters/scenes.
- As a writer, I can back up and restore the project data directory.

### Drafting

- As a writer, I can write long-form text in scenes and chapters with autosave.
- As a writer, I can add scene metadata such as POV, location, characters present, summary, and story date.
- As a writer, I can search across the project.

### Canon

- As a writer, I can create basic canon entities, especially characters, locations/objects/events as generic canon records, and planned arc notes.
- As a writer, I can connect manuscript scenes to relevant canon/context manually.

### AI checks

- As a writer, I can explicitly ask the AI to check a scene for tense drift, POV problems, grammar, spelling, repeated words/phrases, sentence length, paragraph length, and basic continuity/canon mismatches.
- As a writer, I see evidence or explanation for AI warnings.
- As a writer, I can ignore, save, or act on feedback manually.

### AI writing suggestions

- As a writer, I can explicitly request continuation or brainstorming suggestions.
- As a writer, I receive multiple options where appropriate, with rationale.
- As a writer, I decide whether to insert a suggestion into the manuscript, save it as a note/alternative, copy it, or discard it.

### Privacy and portability

- As a writer, I can see that the project is stored locally.
- As a writer, I can decide whether a project is allowed to use cloud AI.
- As a writer, I can continue writing offline, even if AI calls are unavailable.

## 6. MVP UI / UX Direction

The MVP UI should look and feel like a serious, local-first writing workspace, not an AI chatbot with a document attached. The core design principle is:

> The manuscript stays central. AI, canon, research, and continuity live around it as optional, user-invoked tools.

The MVP should feel closer to a focused combination of Scrivener, Obsidian, and an AI review panel, but simpler and purpose-built for long-form fiction. The UI should establish the layout and interaction model that can later expand into V1, V1+, V2, V3, home-server deployment, multimodal assets, and eventual SaaS/collaboration without requiring a full redesign.

### 6.1 Layout model

Use a three-pane workspace:

```text
┌────────────────────────────────────────────────────────────────────┐
│ Top Bar: Project / Mode / Search / AI Provider / Backup Status      │
├───────────────┬──────────────────────────────────────┬─────────────┤
│ Left Sidebar  │ Main Editor                          │ Right Panel │
│               │                                      │             │
│ Project Tree  │ Chapter / Scene Text                 │ Context /   │
│ Scenes        │ Outline / Notes / Canon Detail       │ AI / Canon  │
│ Characters    │                                      │ Research    │
│ Locations     │                                      │ Issues      │
│ Research      │                                      │             │
└───────────────┴──────────────────────────────────────┴─────────────┘
```

- **Left pane:** navigation and project structure.
- **Center pane:** the primary writing/editing surface.
- **Right pane:** contextual intelligence: AI, context, canon, research, issues, notes.

The center pane should dominate visually. The AI panel should support the writing process without becoming the main product surface.

### 6.2 Top bar

The top bar should be minimal but always show critical app/project state.

```text
[Project Name ▼]    [Draft Mode ▼]    [Search]       [AI: OpenAI / Online] [Backup: OK]
```

Required MVP top-bar elements:

| Element | MVP behavior | Future relevance |
|---|---|---|
| Project switcher | Switch between projects. | Later supports workspaces, series, and SaaS accounts. |
| Writing mode | Basic modes: Draft, Line Edit, Continuity Review. | Later expands to research, revision, series, and media modes. |
| Search | Search manuscript, canon, research, notes, issues. | Later adds semantic search and cross-series search. |
| AI provider status | Shows OpenAI as MVP default provider. | Later supports OpenRouter, Anthropic, Bedrock, local AI, LAN AI. |
| Online/offline status | Shows whether AI/cloud functionality is available. | Later supports offline/local-only mode. |
| Backup/export status | Shows last backup/export state. | Later supports restore, merge, home-server backups. |

Even if MVP only implements OpenAI, the UI should reserve visible space for provider state so provider routing and local/offline modes do not feel bolted on later.

### 6.3 Left sidebar: project navigator

The left sidebar is the app's table of contents and project map.

```text
PROJECT
  Manuscript
    ▸ Part I
      ▸ Chapter 1
        - Scene 1
        - Scene 2
      ▸ Chapter 2
  Outline
  Story Bible
    Characters
    Locations
    Objects
    Timeline
    Plot Threads
  Research
  Issues
  AI Outputs
```

MVP sections:

| Section | MVP purpose |
|---|---|
| Manuscript | Navigate chapters/scenes. |
| Outline | Store chapter/scene plans and AI-generated alternatives. |
| Characters | Character profiles, traits, voice notes, knowledge notes. |
| Locations | Setting/location profiles and consistency notes. |
| Objects | Important objects/props. |
| Timeline | Basic events and dates. |
| Plot Threads | Mysteries, setups, unresolved items, arc notes. |
| Research | Notes, citations, links, background facts. |
| Issues | Continuity, POV, tense, canon, research, or prose issues. |
| AI Outputs | Saved AI suggestions/options that were not inserted. |

For MVP, this can be a simple tree/list. Do not build a full corkboard or visual timeline yet, but design the navigation so those can be added later.

### 6.4 Main editor principles

The center pane is the heart of the app. It should support multiple document/detail types, but the default view is manuscript writing.

MVP manuscript editor layout:

```text
Chapter 3: The Barracks

Scene metadata row:
POV: Aleksander   Location: Barracks   Time: June 1943, evening   Status: Rough Draft

[manuscript text editor...]

────────────────────────────────
Scene Notes / Summary
Purpose: Introduce conflict between Aleksander and Tomasz.
Outcome: Aleksander hides the letter.
```

Required MVP editor elements:

| Feature | UI treatment |
|---|---|
| Chapter/scene title | Editable at top. |
| Scene metadata | Compact row above editor. |
| Main writing area | Large, distraction-minimized text editor. |
| Inline comments | Optional margin/highlight comments if feasible in MVP. |
| Word count | Small, unobtrusive counter. |
| Autosave state | Visible but quiet save indicator. |
| AI actions | Available through right panel or explicit command button, never automatic. |

The editor should not feel like a chat app. It should feel like a local writing tool where the text is safe and central.

### 6.5 Right panel: contextual workspace

The right panel should be tabbed so AI help, canon, research, scene context, and issues are available without crowding the editor.

Recommended tabs:

```text
[AI] [Context] [Canon] [Research] [Issues] [Notes]
```

#### 6.5.1 AI tab

The AI tab is where the user explicitly asks for assistance.

```text
AI Assistant

Context:
[x] Current scene
[x] Scene metadata
[x] Relevant characters
[x] Relevant locations
[ ] Full manuscript summary
[ ] Future outline

Task:
[Continue from cursor]
[Suggest next beats]
[Check POV/tense]
[Check character consistency]
[Check continuity]
[Rewrite selected text]
[Research question]

Prompt:
[ Ask for help... ]

[Generate Options]
```

MVP AI tab requirements:

- AI is button-driven and user-initiated.
- User can see or confirm the context that will be used.
- AI completions never appear automatically while typing.
- AI outputs are staged as options/results.
- Insert, replace, save, copy, add-to-issues, add-to-canon, or discard actions must be explicit.
- The tab should show a plain-language context statement such as: `AI will use: Current Scene + Aleksander Profile + Barracks Location`.

Good MVP AI actions:

| AI action | MVP behavior |
|---|---|
| Continue from cursor | Suggests multiple continuations. |
| Suggest next beats | Gives options for what could happen next. |
| Check POV/tense | Flags likely POV or tense drift. |
| Check character consistency | Compares against selected character profiles. |
| Check continuity | Checks current scene against known canon. |
| Rewrite selected text | Suggests alternatives, never auto-replaces. |
| Research question | Saves answer as research note if user approves. |

#### 6.5.2 Context tab

The Context tab shows what the app thinks is relevant to the current scene or record.

```text
Current Scene Context

POV Character: Aleksander
Characters Present:
- Aleksander
- Tomasz

Location:
- Barracks

Timeline:
- June 1943, evening

Relevant Plot Threads:
- Hidden letter
- Conflict with Tomasz

Known Research:
- 1943 military base barracks notes
```

The user should be able to include/exclude context before using AI. This is critical because later releases need spoiler-aware context, character knowledge boundaries, research-grounded generation, and provider-specific routing.

#### 6.5.3 Canon tab

The Canon tab shows canon facts related to the current text or selected entity.

```text
Canon

Aleksander
- Age: 22
- Native language: Polish
- English fluency: Intermediate
- Trait: guarded, avoids public confrontation
- Knows: letter exists
- Does not know: Tomasz read the letter

Barracks
- Two rows of bunks
- One window near door
- Concrete floor
```

Canon facts should support status labels:

```text
Confirmed
Unconfirmed
AI-suggested
Needs review
Contradiction
```

For MVP, canon editing can be simple. The important part is making canon visible and usable while writing.

#### 6.5.4 Research tab

The Research tab is a lightweight research notebook linked to manuscript/canon context.

```text
Research linked to this scene

- U.S. Army enlisted pay, 1943
- Barracks layout reference
- Uniform notes
- Polish-English slang notes

[Add Research Note]
[Ask Research Question]
```

MVP research note fields:

- title
- notes
- source URL/citation
- excerpt/quote if provided by user
- confidence/status
- linked scenes/entities
- tags

Deep web research can remain limited in MVP, but the UI/data model must support research-grounded V1+/V2 checks.

#### 6.5.5 Issues tab

The Issues tab is the early contradiction/review inbox.

```text
Issues for Current Scene

High
- POV issue: Aleksander references Tomasz's private thoughts.

Medium
- Possible character inconsistency: Aleksander publicly confronts Tomasz despite avoiding public confrontation.

Low
- Repeated phrase: "looked away" appears 4 times.

[Mark Intentional] [Resolve] [Ignore] [Create Task]
```

MVP issue fields:

| Field | Purpose |
|---|---|
| Issue type | POV, tense, canon, character, timeline, research, prose. |
| Severity | Low, medium, high. |
| Evidence | Text snippet or canon fact. |
| Suggested fix | Optional. |
| Status | Open, resolved, ignored, intentional. |
| Source | AI, manual, system. |

This establishes the shape of the full contradiction inbox even if MVP detection is simple.

#### 6.5.6 Notes tab

The Notes tab provides a general scratchpad for scene/chapter/project notes. MVP can support simple Markdown notes linked to the current scene or entity.

---

## 7. MVP Information Architecture and Core Screens

### 7.1 Information architecture

```text
App
├── Dashboard
│   ├── Projects
│   └── Ideas
│
├── Project Workspace
│   ├── Manuscript
│   │   ├── Chapters
│   │   └── Scenes
│   ├── Outline
│   ├── Story Bible
│   │   ├── Characters
│   │   ├── Locations
│   │   ├── Objects
│   │   ├── Timeline
│   │   └── Plot Threads
│   ├── Research
│   ├── Issues
│   └── AI Outputs
│
└── Settings
    ├── AI Provider
    ├── Data & Backup
    ├── Project Rules
    └── Privacy
```

### 7.2 Core MVP screens

The MVP can be built around these screens:

| Screen | Purpose |
|---|---|
| Project Dashboard | Create/open projects and ideas; show status and progress basics. |
| Project Workspace | Main three-pane workspace. |
| Manuscript / Scene Editor | Write prose and use contextual AI/canon/research/issue tools. |
| Outline Editor | Plan chapters/scenes and ask AI for beat/outline ideas. |
| Story Bible | Manage characters, locations, objects, timeline events, plot threads. |
| Research Workspace | Store notes, citations, uncertainty, links to scenes/entities. |
| Issues Inbox | Review AI/manual issues globally. |
| Settings | Data, backup, OpenAI API key, model, privacy/context settings. |

### 7.3 Project Dashboard

```text
Projects

Active
- WW2 Base Novel       28,420 words   Rough Draft   Last edited today
- Coming-of-age idea   Idea           Last edited yesterday

Ideas
- Boy on military base
- Family photo mystery
- Polish immigrant diner story

[New Project] [New Idea] [Import]
```

MVP requirements:

- create project
- open project
- show project path
- show last modified date
- show status
- show backup/export action
- show simple idea records if idea inbox is included in MVP

### 7.4 Project settings

Required fields/actions:

- project title
- default tense
- default POV mode
- basic style/audience notes
- OpenAI API key/provider setting
- cloud AI allowed toggle
- data directory
- backup/export path
- project dictionary/custom vocabulary
- privacy/context-preview behavior

### 7.5 Manuscript / Scene Editor

Required:

- chapter/scene tree
- autosaving editor
- scene metadata fields
- word count
- AI actions through right panel
- staged insert/save/copy/discard flow for AI outputs
- scene notes/summary area

Wireframe:

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│ WW2 Base Novel ▾     Draft Mode ▾       Search…      AI: OpenAI     Saved ✓ │
├───────────────┬───────────────────────────────────────────────┬─────────────┤
│ MANUSCRIPT    │ Chapter 4: The Letter                         │ AI          │
│ ▾ Part I      │ Scene 2                                       │ Context used│
│   Ch 1        │ POV Aleksander · Barracks · Jun 1943 · Rough  │ ☑ Scene     │
│   Ch 2        │                                               │ ☑ Characters│
│   Ch 3        │ [Writing editor...]                           │ ☑ Location  │
│ ▸ Ch 4        │                                               │ ☐ Research  │
│     Scene 1   │                                               │             │
│   • Scene 2   │                                               │ Task        │
│     Scene 3   │                                               │ [Suggest…]  │
│               │                                               │ [Check POV] │
│ STORY BIBLE   │                                               │ [Continuity]│
│ Characters    │                                               │             │
│ Locations     │                                               │ Prompt      │
│ Objects       │                                               │ [         ] │
│ Timeline      │                                               │ [Generate]  │
│ Threads       │                                               │             │
│ Research      │                                               │ Results     │
│ Issues        │                                               │ Option 1…   │
└───────────────┴───────────────────────────────────────────────┴─────────────┘
```

### 7.6 Outline Editor

AI writing features must apply to outlines, not just manuscript prose. The MVP should support chapter/scene outline editing with the same user-initiated AI pattern.

```text
Chapter 5 Outline

Goal:
Conflict:
Characters:
Location:
Beats:
1. Aleksander enters the barracks.
2. Tomasz confronts him.
3. The letter is almost discovered.
4. Aleksander lies.

[Ask AI for chapter beat options]
[Expand selected beat]
[Check chapter against arc]
```

MVP requirements:

- create/edit chapter and scene outline notes
- ask AI for beat options
- expand selected outline beat into prose suggestions
- save AI output as alternatives or notes
- do not auto-update manuscript/canon

### 7.7 Story Bible / Canon Editor

MVP story bible should include list/detail views for characters, locations, objects, timeline events, plot threads, and vocabulary terms.

Required:

- character profile records
- location records
- generic canon/object records
- planned arc notes
- custom dictionary/vocabulary terms
- search and manual linking to scenes
- basic status labels for confirmed, unconfirmed, AI-suggested, needs review, contradiction

### 7.8 Character Profile View

AI writing assistance should be available in character bios/details.

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│ WW2 Base Novel ▾     Character Profile                         AI: OpenAI   │
├───────────────┬───────────────────────────────────────────────┬─────────────┤
│ STORY BIBLE   │ Aleksander Nowak                              │ AI          │
│ Characters    │                                               │ Context     │
│ • Aleksander  │ Age: 22                                       │ ☑ Character │
│ • Maria       │ Birthplace: Poland                            │ ☑ Story Arc │
│ • Tomasz      │ Native language: Polish                       │ ☐ Research  │
│               │ English: Intermediate                         │             │
│ Locations     │                                               │ Tasks       │
│ Objects       │ Traits                                        │ [Suggest    │
│ Timeline      │ - Guarded                                     │ traits]     │
│               │ - Loyal                                       │ [Generate   │
│               │ - Avoids public confrontation                 │ dialogue]   │
│               │                                               │ [Check      │
│               │ Voice                                         │ manuscript] │
│               │ - Formal English                              │             │
│               │ - Occasional Polish under stress              │             │
└───────────────┴───────────────────────────────────────────────┴─────────────┘
```

MVP requirements:

- edit character fields
- ask AI for trait ideas, bio expansion, dialogue examples, and consistency checks
- save outputs as notes or apply manually to profile fields
- never auto-change character canon

### 7.9 Location Profile View

AI writing assistance should be available in setting/location profiles.

```text
Location: Barracks

Description:
Layout:
Sensory details:
Historical constraints:
Linked scenes:

[Ask AI for setting details]
[Check scene descriptions for consistency]
```

MVP requirements:

- edit location description/layout/constraints
- link scenes to locations
- ask AI for setting details or consistency checks
- mark AI-suggested facts as unconfirmed until user approves

### 7.10 Research Workspace

```text
Research: U.S. Army Pay in 1943

Summary:
Source:
Citation:
Confidence:
Linked scenes:
Linked canon:

[Ask follow-up question]
[Use in scene check]
```

MVP requirements:

- create research note
- store citation/link/excerpt/summary
- mark uncertainty/status
- manually link note to scene/entity
- ask AI to expand/summarize/reformat research notes
- do not treat AI research as confirmed unless the user marks it confirmed

### 7.11 AI Result View

Required fields/actions:

- generated output
- rationale
- context summary
- provider/model metadata
- confidence/assumption labels where relevant
- insert/save/copy/discard buttons
- visible warning that output is not automatically applied

The AI result view should be reusable across manuscript, outline, canon, character, location, and research surfaces.

### 7.12 Issues Inbox

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│ WW2 Base Novel ▾     Issues                                     Search…     │
├───────────────┬─────────────────────────────────────────────────────────────┤
│ Filters       │ High                                                        │
│ All           │ [POV] Ch 4 / Scene 2 — Aleksander knows Tomasz's thoughts   │
│ POV           │ Evidence: "Tomasz wondered if..."                          │
│ Tense         │ Actions: Resolve · Mark intentional · Ignore · Open Scene   │
│ Character     │                                                             │
│ Continuity    │ Medium                                                      │
│ Research      │ [Character] Ch 4 / Scene 2 — Public confrontation may need  │
│ Prose         │ setup                                                       │
│               │ Evidence: Aleksander profile says avoids public conflict    │
└───────────────┴─────────────────────────────────────────────────────────────┘
```

MVP requirements:

- global issue list
- filters by issue type
- issue severity
- evidence snippet
- status: open, resolved, ignored, intentional
- open linked scene/entity
- create issue from AI output

### 7.13 Settings

MVP settings should include:

- data folder
- backup/export location
- OpenAI API key
- default model selection, even if basic
- AI default context behavior
- offline mode toggle, even if limited
- cloud AI allowed toggle
- project dictionary
- privacy/context preview behavior

---

## 8. MVP AI Interaction Pattern

The MVP should establish one consistent pattern for every AI action across manuscript prose, chapter outlines, character bios/details, story/universe background, background research, story bible records, and notes.

```text
1. User selects text, scene, chapter, profile, note, or record.
2. User chooses AI action.
3. App shows what context will be used.
4. User clicks Generate.
5. AI returns suggestions/options/issues.
6. User chooses:
   - Insert
   - Replace selected text
   - Save as note
   - Save as alternative
   - Add to canon
   - Add to issues
   - Copy
   - Dismiss
```

Nothing should auto-apply.

For creative generation, output should usually be option-based:

```text
Option 1 — Quiet escalation
Option 2 — Direct confrontation
Option 3 — Deflection with subtext
Option 4 — Reveal a small secret
Option 5 — End scene on interruption
```

Each option should include:

- generated text or beat
- why it fits
- what it risks
- which canon/context it used

### 8.1 MVP UI principles

1. **Manuscript first:** the center editor is always dominant.
2. **AI is invoked, not ambient:** no automatic completions or surprise edits.
3. **Context is visible:** user sees what context the AI will use.
4. **Suggestions are separate from text:** AI outputs remain staged until accepted.
5. **Canon is structured but not heavy:** story bible is useful without becoming a database chore.
6. **Every future feature has a place:** V2 media, V3 audio/video, and future SaaS should not require a total redesign.
7. **Local-first is visible:** user can see where data lives, backup state, and whether cloud AI is used.

### 8.2 MVP visual style

The UI should feel:

- calm
- local-first
- manuscript-centered
- low-clutter
- professional
- slightly literary, not gimmicky
- more writing studio than AI toy

Recommendations:

| UI area | Recommendation |
|---|---|
| Background | Warm neutral or soft dark mode. |
| Editor | High-contrast readable writing surface. |
| Typography | Excellent serif/sans options for writing; UI sans for controls. |
| AI panel | Clearly separated from manuscript text. |
| Warnings | Calm badges, not aggressive red everywhere. |
| Canon/research | Card/list style with clear labels. |
| Modes | Visible but not visually loud. |

Avoid:

- chat-app-first layout
- excessive gradients
- gamified dashboards
- too many AI buttons in the editor
- automatically appearing AI comments while drafting
- bright red squiggle overload
- Notion-like block clutter unless deliberately chosen

### 8.3 UI items explicitly deferred beyond MVP

Do not build these in the MVP UI, although the MVP architecture/layout should leave room for them:

| Deferred UI / feature | Reason to defer |
|---|---|
| Visual timeline | Useful, but basic timeline list is enough for MVP. |
| Corkboard | Scene list + outline is enough. |
| Image generation UI | V2 feature. Leave an asset/research place, but do not build it. |
| Audio/video panels | V3 feature. Do not clutter MVP. |
| Multi-user sharing | Future SaaS. Architect clean data, but no UI. |
| Full provider marketplace | MVP defaults to OpenAI. Use abstraction behind the scenes. |
| Complex dashboards | Project dashboard can be simple. |
| Automatic AI comments | Conflicts with user-control principle. |
| Full research browser | Basic research notes and citations are enough. |

## 9. MVP AI Behavior

### 8.1 AI action types

MVP should support these user-initiated AI actions:

1. **Check prose**: grammar, spelling, tense, POV, repetition, sentence/paragraph length.
2. **Check continuity basics**: compare selected scene against scene metadata and basic canon records.
3. **Suggest continuation**: next line/paragraph/beat options.
4. **Suggest dialogue/action**: simple character-grounded options using selected character profile.
5. **Summarize scene/chapter**: if implemented early as support for context/memory.
6. **Help expand notes**: basic AI writing in canon/research notes, designed through the same action framework even if not fully exposed everywhere yet.

### 8.2 Required AI controls

- User selects the action.
- User selects or confirms context scope.
- App shows a brief context summary before/after the call.
- AI output is staged.
- User chooses insert, save as note, save as alternative, copy, discard, or create issue.

### 8.3 MVP context scopes

MVP should include at least:

- current paragraph/selection;
- current scene;
- current chapter;
- selected canon/context entries;
- project writing rules.

MVP should not require full-manuscript long-context analysis, but the architecture should support future scene/chapter/manuscript summaries.

### 8.4 Prompting rules

AI prompts should include:

- project writing rules;
- selected text/context;
- explicit instruction not to modify source text unless asked;
- output format requested by the UI;
- requirement to separate suggestions from rationale;
- requirement to identify assumptions or uncertainty.

## 10. MVP Data Model

Minimum entities:

### Project

Fields:

- id;
- title;
- created/updated timestamps;
- local path;
- writing mode;
- default tense;
- default POV;
- cloud AI permission;
- provider settings reference;
- backup metadata.

### ManuscriptNode

Fields:

- id;
- project_id;
- parent_id;
- type: book, part, chapter, scene, beat;
- title;
- order;
- text;
- status;
- summary;
- metadata.

### SceneMetadata

Fields:

- scene_id;
- POV character;
- location;
- characters present;
- story date/order;
- scene purpose;
- notes.

### CanonEntity

Fields:

- id;
- project_id;
- type;
- name;
- aliases;
- description;
- fields JSON;
- evidence/source;
- confidence/uncertainty;
- created/updated timestamps.

### ResearchNote

Fields:

- id;
- project_id;
- title;
- source URL/citation;
- excerpt;
- summary;
- uncertainty/status;
- linked scenes/entities.

### AIInteraction

Fields:

- id;
- project_id;
- provider;
- model;
- action type;
- context summary;
- prompt hash or stored prompt depending on privacy setting;
- output;
- user action;
- cost/token metadata where available;
- created timestamp.

### IssueFeedback

Fields:

- id;
- project_id;
- linked node/entity;
- category;
- severity;
- evidence;
- suggestion;
- status;
- resolution note.

## 11. MVP Technical Architecture

### 10.1 Suggested local architecture

A simple local web stack is likely the fastest MVP path:

- frontend: local browser UI;
- backend API: local service;
- database: SQLite or similar local database;
- file storage: project data directory for exports/assets/backups;
- AI provider adapter: OpenAI implementation behind provider interface;
- optional containerization: Docker/Podman/Colima-compatible stack, while ensuring Mac usability.

### 10.2 Provider abstraction requirement

Even though OpenAI is the only MVP provider, implement a provider interface such as:

- generateText(action, context, modelConfig);
- analyzeText(action, context, modelConfig);
- summarize(context, modelConfig);
- estimateCost(request);
- providerCapabilities();
- privacyPolicyMetadata();

The app's feature code should call internal AI services, not OpenAI directly.

### 10.3 Storage and portability

MVP should use a project directory structure similar to:

```text
ProjectName/
  project.json
  manuscript/
  canon/
  research/
  ai-history/
  issues/
  exports/
  assets/
  backups/
```

A SQLite database can be used if paired with export/backup routines. Avoid trapping all user content in an opaque database without documented export.

## 12. MVP Backup and Restore Requirements

Required:

- manual backup to a project archive;
- restore from backup;
- export manuscript to Markdown/plain text;
- export canon/research/issues to JSON or CSV;
- preserve AI history or allow the user to omit it for privacy;
- documented migration path to another Mac.

Nice-to-have in MVP:

- automatic timestamped local backups;
- backup integrity check;
- simple import from prior backup.

Full backup merge/import reconciliation is V1+/V2.

## 13. MVP Acceptance Criteria

The MVP is acceptable when:

1. A user can create a local project and write/edit manuscript scenes.
2. A user can organize text into chapters and scenes.
3. A user can define basic scene metadata, characters, canon records, research notes, and planned arc notes.
4. A user can run AI prose checks on selected text/scene/chapter.
5. A user can run AI suggestions on demand and receives staged output.
6. AI output never modifies text unless the user explicitly applies it.
7. Canon/research changes suggested by AI require approval.
8. OpenAI powers MVP features through a provider abstraction seam.
9. Project data persists locally and survives app restart.
10. Project data can be exported/backed up and restored on another machine.
11. Writing remains possible offline, even if cloud AI calls are unavailable.
12. The UI makes it clear what is manuscript text, what is AI output, what is canon, and what is research.

## 14. MVP Test Plan

### Functional tests

- Create project.
- Add chapters/scenes.
- Write and save scene text.
- Add scene metadata.
- Add character profile and canon entity.
- Add research note.
- Run AI tense check.
- Run AI POV check.
- Run grammar/spelling/repetition checks.
- Request continuation suggestions.
- Insert one suggestion; discard another; save another as note.
- Export/backup project.
- Restore project in a clean app instance.

### Safety/control tests

- Verify no AI output is inserted automatically.
- Verify AI cannot update canon without approval.
- Verify cloud AI calls are blocked if project-level permission is disabled.
- Verify offline writing works with network disabled.

### Quality benchmark tests

Create a small test manuscript with deliberate issues:

- past-tense scene switches to present tense;
- first-person POV reveals another character's private thoughts;
- character name spelling variation;
- repeated word/phrase cluster;
- very long sentence;
- overly dense paragraph;
- scene contradicts basic canon fact.

MVP does not need perfect detection, but it should demonstrate the check workflow and produce useful, evidence-backed output.

## 15. MVP Milestone Plan

### M0: Architecture skeleton

- Local app shell.
- Project data directory.
- Database/storage setup.
- Provider abstraction interface.
- OpenAI adapter.

### M1: Manuscript core

- Project creation/opening.
- Chapter/scene hierarchy.
- Editor with autosave.
- Scene metadata.
- Basic search.

### M2: Canon and research basics

- Character profiles.
- Generic canon entities.
- Planned arc notes.
- Research notes.
- Links between scenes and entities/notes.

### M3: AI checks and suggestions

- User-initiated AI action panel.
- Tense/POV/prose check prompts.
- Repetition/length analysis.
- Continuation/brainstorm suggestions.
- Staged output controls.

### M4: Portability and hardening

- Backup/export/restore.
- Offline writing mode.
- Project-level AI permission.
- Basic issue/feedback persistence.
- End-to-end test project.

## 16. MVP Risks

- Building too much intelligence before the editor/storage foundation is stable.
- Overfitting to OpenAI-specific APIs despite future provider requirements.
- Creating a database that is hard to export or merge later.
- Letting AI outputs feel too automatic or invasive during drafting.
- Trying to solve full historical research or continuity detection in MVP instead of proving the interaction model.

## 17. MVP Open Questions

1. Local web app or desktop wrapper first?
2. SQLite-only, Markdown-first, or hybrid storage?
3. Should AI history store full prompts/outputs by default, or should prompt storage be privacy-configurable?
4. Should MVP use existing grammar tooling for some checks or route all checks through OpenAI initially?
5. How should user API keys be stored securely on macOS?
6. Should backups be project-folder copies, zip archives, Git commits, or multiple options?
