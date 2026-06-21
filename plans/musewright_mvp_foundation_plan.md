# Musewright MVP Foundation Plan

_Last updated: 2026-06-21_

## 1. Planning Inputs Reviewed

This plan is based on:

- `plans/custom_ai_novel_writing_app_prd_v0_2.md`
- `plans/custom_ai_novel_writing_app_mvp_spec_v0_2.md`
- `plans/custom_ai_novel_writing_app_v1_spec_v0_1.md`
- `plans/custom_ai_novel_writing_app_v1_plus_spec_v0_1.md`
- `plans/custom_ai_novel_writing_app_v2_spec_v0_1.md`
- `plans/custom_ai_novel_writing_app_v3_spec_v0_1.md`
- `plans/custom_ai_novel_writing_app_feature_scope_adjusted.csv`

The adjusted CSV contains 294 features:

| Release | Features | Priority shape |
|---|---:|---|
| MVP | 35 | 19 P0, 13 P1, 3 P2 |
| V1 | 93 | 11 P0, 50 P1, 20 P2, 12 P3 |
| V1+ | 103 | 31 P0, 35 P1, 29 P2, 8 P3 |
| V2 | 53 | 3 P0, 13 P1, 12 P2, 25 P3 |
| V3 | 10 | 3 P1, 4 P2, 3 P3 |

The MVP is not a thin prototype. It must establish the durable platform shape for:

- local-first personal use;
- structured manuscript drafting;
- basic canon, research, arcs, and scene metadata;
- user-initiated AI actions only;
- staged AI outputs and approval workflows;
- OpenAI as the default provider behind an abstraction;
- portable data, backup, restore, and future home-server/SaaS seams.

## 2. Core Foundation Decision

Build Musewright first as a **local web app with a TypeScript frontend, TypeScript backend, SQLite operational store, and portable project data directory**.

Recommended stack:

| Layer | Choice | Reason |
|---|---|---|
| Frontend | React + TypeScript + Vite | Fast local app development, portable to desktop wrapper or hosted frontend later. |
| UI routing/data | TanStack Router + TanStack Query | Keeps local API state explicit and works well for a complex workspace. |
| Editor | TipTap/ProseMirror with Markdown/plain-text export | Durable long-form editing path with future comments, marks, selections, and AI annotations. |
| Backend | Node.js + TypeScript + Fastify | Small local API surface, easy containerization, strong typing with shared schemas. |
| Validation | Zod shared schemas | One contract across UI, API, AI actions, import/export. |
| Database | SQLite + Drizzle migrations | Local-first, portable, relational enough for canon/timeline/issues, later migratable to Postgres if SaaS arrives. |
| Files | Project data directory outside containers | Assets, backups, exports, attachments, and project archives remain portable. |
| AI | Internal task service + provider adapters | OpenAI first, provider-neutral from day one. |
| Jobs | SQLite-backed local job queue | Lets AI checks/reports run async now and evolve into workers later. |
| Tests | Vitest + Playwright | Unit tests for domain/AI services, browser tests for workspace and no-auto-apply flows. |
| Packaging | Docker Compose plus non-container dev scripts | Satisfies isolation while preserving easy Mac development. |

Do not start with accounts, collaboration, billing, cloud sync, image/audio/video, or polished SaaS infrastructure. Preserve seams for them through IDs, ownership fields, audit logs, asset records, and provider capability abstractions.

## 3. Repository Shape

Suggested initial layout:

```text
musewright/
  apps/
    web/
      src/
        app/
        components/
        features/
        routes/
        styles/
    api/
      src/
        server.ts
        routes/
        services/
        jobs/
  packages/
    domain/
      src/
        ids.ts
        schemas/
        types/
        constants.ts
    db/
      src/
        schema.ts
        migrations/
        repositories/
        seed/
    ai/
      src/
        actions/
        context/
        providers/
        prompts/
        outputs/
    text/
      src/
        counts/
        repetition/
        readability/
        segmentation/
    export/
      src/
        markdown/
        json/
        archive/
        restore/
    fixtures/
      sample-projects/
  docs/
    architecture/
    decisions/
  plans/
  docker-compose.yml
  package.json
  tsconfig.base.json
```

Keep feature code from reaching directly into provider SDKs or database internals. UI calls API routes; API services call domain repositories and AI task services; AI providers only live under `packages/ai/providers`.

## 4. Runtime and Data Directory

Default local data shape:

```text
MusewrightData/
  app.sqlite
  projects/
    <project-id>/
      assets/
      imports/
      exports/
      backups/
      attachments/
  logs/
  temp/
```

Operational state lives in SQLite. User-portable exports must be first-class, not an afterthought:

```text
project-archive/
  project.json
  manuscript/
    001-book/
      001-chapter/
        001-scene.md
  canon/
    characters.json
    locations.json
    entities.json
  research/
    notes.json
  arcs/
    arcs.json
  issues/
    issues.json
  ai-history/
    interactions.json
  assets/
  manifest.json
```

This avoids early file/database synchronization complexity while still honoring the PRD requirement that user work can be exported, inspected, moved, and restored.

## 5. Domain Model Foundation

Start with a compact but future-compatible schema.

### Project

Purpose: local project container and future ownership seam.

Key fields:

- `id`
- `owner_id nullable`
- `title`
- `description`
- `project_type`
- `status`
- `writing_mode`
- `default_tense`
- `default_pov`
- `cloud_ai_allowed`
- `data_path`
- `created_at`
- `updated_at`

### ManuscriptNode

Purpose: one hierarchy for book, part, chapter, scene, and later beat.

Key fields:

- `id`
- `project_id`
- `parent_id nullable`
- `type`: `book | part | chapter | scene | beat`
- `title`
- `sort_order`
- `content_json`
- `content_text`
- `content_markdown`
- `status`
- `summary`
- `word_count`
- `created_at`
- `updated_at`

Store `content_text` for search/counts, `content_json` for editor fidelity, and `content_markdown` for export and restore sanity.

### SceneMetadata

Purpose: context assembly, continuity, and V1/V1+ timeline work.

Key fields:

- `scene_id`
- `pov_character_id nullable`
- `location_id nullable`
- `story_date`
- `story_order`
- `characters_present`
- `purpose`
- `conflict`
- `outcome`
- `tone`
- `notes`

### CanonEntity

Purpose: extensible story bible without needing a new table for every future entity type.

Key fields:

- `id`
- `project_id`
- `type`: `character | location | object | event | organization | rule | plot_thread | theme | vocabulary | research_fact | generic`
- `name`
- `aliases`
- `description`
- `fields_json`
- `origin`: `manual | import | ai_suggested | extracted`
- `approval_status`: `confirmed | unconfirmed | needs_review | rejected`
- `confidence`
- `created_at`
- `updated_at`

Use typed helper schemas for character/location forms, but persist flexible fields so V1+ and V2 can add knowledge, relationships, visual references, speech profiles, and series canon without a schema rewrite.

### Link

Purpose: connect scenes, entities, notes, issues, AI outputs, research, and future assets.

Key fields:

- `id`
- `project_id`
- `source_type`
- `source_id`
- `target_type`
- `target_id`
- `role`
- `created_at`

This is the backbone for scene-specific context retrieval, evidence panels, research linking, setup/payoff, retcon impact, visual boards, and future collaboration packages.

### ResearchNote

Purpose: basic research workspace with citation and uncertainty fields.

Key fields:

- `id`
- `project_id`
- `title`
- `body`
- `source_url`
- `citation`
- `excerpt`
- `summary`
- `uncertainty_status`
- `approval_status`
- `created_at`
- `updated_at`

### ArcRecord

Purpose: MVP planned arc notes and V1+/V2 writing-mode intelligence.

Key fields:

- `id`
- `project_id`
- `type`: `story | character | relationship | subplot | theme`
- `title`
- `description`
- `start_state`
- `target_state`
- `major_beats`
- `status`

### AIAction

Purpose: reusable action framework for every surface.

Key fields:

- `id`
- `project_id`
- `action_type`
- `source_surface_type`
- `source_surface_id`
- `selection_range`
- `context_preset_id nullable`
- `provider_id`
- `model`
- `prompt_template_id`
- `context_summary`
- `input_snapshot`
- `output`
- `output_schema_version`
- `rationale`
- `assumptions`
- `cost_metadata`
- `status`
- `created_at`

### AIOutputDisposition

Purpose: enforce no automatic mutation.

Key fields:

- `id`
- `ai_action_id`
- `output_index`
- `disposition`: `staged | inserted | replaced_selection | saved_note | saved_alternative | added_to_issue | added_to_canon_review | copied | discarded`
- `applied_by_user`
- `applied_at`
- `target_type`
- `target_id`

Never let an AI provider or AI action directly write manuscript/canon/research records. Application happens through explicit disposition/application services that create audit events.

### Issue

Purpose: MVP feedback persistence and V1+ contradiction inbox foundation.

Key fields:

- `id`
- `project_id`
- `category`: `prose | tense | pov | canon | character | timeline | research | pacing | style`
- `severity`: `low | medium | high`
- `confidence`
- `source_type`: `manual | deterministic | ai`
- `linked_target_type`
- `linked_target_id`
- `title`
- `description`
- `evidence_json`
- `suggestion`
- `status`: `open | resolved | ignored | intentional | false_positive | deferred`
- `resolution_note`
- `created_by_ai_action_id nullable`
- `created_at`
- `updated_at`

### AuditEvent

Purpose: personal debugging now, SaaS/collaboration readiness later.

Track:

- AI action requested;
- AI output applied;
- manuscript node created/edited/reordered;
- canon fact approved/rejected;
- issue resolved/ignored/marked intentional;
- import/export/backup/restore;
- provider settings changed.

## 6. AI Architecture

The AI foundation should have four layers.

### 6.1 AI Action Catalog

Feature-facing action definitions:

- `continue_from_cursor`
- `suggest_next_beats`
- `rewrite_selection`
- `check_tense`
- `check_pov`
- `check_grammar_spelling`
- `check_repetition`
- `check_sentence_paragraph_length`
- `check_basic_continuity`
- `summarize_scene`
- `expand_note`
- `extract_candidate_canon`
- `research_note_assist`

Each action declares:

- supported surfaces;
- required inputs;
- default context scope;
- prompt template;
- output schema;
- allowed dispositions;
- whether cloud AI is required.

### 6.2 Context Assembly

Build a provider-neutral `ContextPackage`:

```ts
type ContextPackage = {
  projectId: string;
  sourceSurface: SurfaceRef;
  selection?: TextSelection;
  contextMode: "selection" | "scene" | "chapter" | "selected_entities" | "project_rules";
  visibleSummary: string;
  payload: Array<ContextItem>;
  privacy: {
    cloudAllowed: boolean;
    redactionsApplied: string[];
  };
};
```

MVP context sources:

- selected text/current scene;
- current chapter;
- scene metadata;
- project writing rules;
- selected character/location/canon records;
- selected research notes.

Do not implement full semantic retrieval in MVP unless it becomes necessary. Keep `ContextPackage` shaped so V1+ can add summaries, embeddings, spoiler scopes, character knowledge, and provider token constraints.

### 6.3 Provider Interface

Feature code must call internal task services, not OpenAI directly.

```ts
interface AIProvider {
  id: string;
  capabilities(): ProviderCapabilities;
  generateText(request: GenerateTextRequest): Promise<AIProviderResult>;
  analyzeText(request: AnalyzeTextRequest): Promise<AIProviderResult>;
  summarize(request: SummarizeRequest): Promise<AIProviderResult>;
  estimateCost?(request: AIProviderRequest): Promise<CostEstimate>;
}
```

MVP implements only:

- OpenAI provider adapter;
- provider capability metadata;
- central provider/model settings;
- project-level `cloud_ai_allowed` gate.

### 6.4 Output Staging

All AI outputs enter the app as staged records. Applying an output requires an explicit API call, such as:

- `POST /ai-actions/:id/dispositions/:outputIndex/insert`
- `POST /ai-actions/:id/dispositions/:outputIndex/save-note`
- `POST /ai-actions/:id/dispositions/:outputIndex/create-issue`
- `POST /canon/candidates/:id/approve`

This encodes AI governance into the backend rather than relying on UI discipline.

## 7. MVP UI Foundation

Build the three-pane workspace from the MVP spec.

### Top bar

Minimum state:

- project switcher/name;
- mode selector placeholder: Draft, Line Edit, Continuity;
- search;
- AI provider status;
- online/offline status;
- save/backup status.

### Left pane

Navigation:

- Manuscript tree;
- Outline;
- Story Bible;
- Characters;
- Locations;
- Objects;
- Timeline;
- Plot Threads;
- Research;
- Issues;
- AI Outputs.

MVP can implement these as simple list/detail screens. Avoid expensive visual timeline/corkboard work until later.

### Center pane

Primary editing/detail surface:

- manuscript scene editor;
- scene metadata row;
- scene notes/summary;
- character/location/canon detail forms;
- research note editor;
- outline/arc editor.

### Right pane

Tabbed contextual panel:

- AI;
- Context;
- Canon;
- Research;
- Issues;
- Notes.

The right pane should be reusable for all surfaces. The AI tab must always show:

- selected action;
- context summary;
- generate button;
- output cards;
- explicit actions for insert/save/copy/discard/create issue/add to canon review.

## 8. Deterministic Text Services

Do not send everything to AI. Implement local deterministic helpers early:

- word count;
- scene/chapter counts;
- sentence segmentation;
- paragraph segmentation;
- repeated word frequency;
- repeated phrase detection;
- sentence length outliers;
- paragraph length outliers.

Use AI for tense, POV, grammar, continuity, rationale, and creative suggestions in MVP. Over time, deterministic and AI checks can both create `Issue` records through the same issue service.

## 9. MVP Milestone Plan

### M0: Repo and Architecture Skeleton

Goal: app starts locally, stores data locally, and has core boundaries in place.

Deliverables:

- npm workspace or pnpm workspace initialized;
- `apps/web`, `apps/api`, `packages/domain`, `packages/db`, `packages/ai`, `packages/text`, `packages/export`;
- Docker Compose with API/web and mounted data directory;
- SQLite database bootstrap and migrations;
- shared ID, schema, and API contract patterns;
- local config via `.env`;
- first architecture decision records.

Acceptance:

- `dev` command starts the local app;
- API can create/read a project from SQLite;
- data path is configurable;
- tests run in CI/local command.

### M1: Project and Manuscript Core

Goal: a writer can create a project and draft structured scenes.

Deliverables:

- project dashboard;
- project create/open;
- book/chapter/scene hierarchy;
- scene editor with autosave;
- scene metadata;
- word counts;
- basic project-wide keyword search;
- import plain text/Markdown into scene/chapter records.

Acceptance:

- create project;
- add chapter and scene;
- write and reload scene without data loss;
- update metadata;
- reorder basic hierarchy safely;
- search finds manuscript text.

### M2: Canon, Research, Arcs, and Links

Goal: AI context can be grounded in user-authored project records.

Deliverables:

- character profiles;
- generic canon entities;
- location records through canon entity type;
- planned arc records;
- research notes with citation/uncertainty fields;
- manual links between scenes, entities, and research notes;
- right-panel Context/Canon/Research tabs.

Acceptance:

- create character/location/canon/research records;
- link them to a scene;
- see linked context while editing the scene.

### M3: AI Action Framework

Goal: prove the AI loop while enforcing human control.

Deliverables:

- AI action catalog;
- OpenAI provider adapter;
- provider settings;
- project cloud-AI permission;
- context package builder;
- AI action job table;
- AI interaction history;
- staged output card UI;
- output disposition/apply services.

Initial actions:

- continue from cursor;
- suggest next beats;
- rewrite selected text;
- check tense;
- check POV;
- check grammar/spelling;
- check basic continuity against selected canon;
- summarize scene;
- extract candidate canon facts.

Acceptance:

- every AI action is initiated by a user click;
- context summary is visible before or after generation;
- generated output never mutates manuscript/canon/research automatically;
- cloud AI is blocked when disabled for the project;
- AI history records provider/model/context/disposition.

### M4: Prose Checks, Issues, and Backup

Goal: the MVP is safe enough to use on a real draft.

Deliverables:

- deterministic repetition and length checks;
- issue creation and issue inbox;
- issue statuses: open, resolved, ignored, intentional;
- evidence snippets;
- backup/export project archive;
- restore from project archive;
- Markdown export for manuscript;
- JSON export for structured data;
- sample regression project with deliberate issues.

Acceptance:

- run checks and see findings with evidence;
- ignore/resolve/mark intentional;
- export project archive;
- restore into clean app instance;
- continue drafting offline without AI calls.

## 10. First Implementation Slice

The first commit series should be deliberately small:

1. Scaffold TypeScript workspace and app/API packages.
2. Add SQLite schema for `projects`, `manuscript_nodes`, `scene_metadata`, and migrations.
3. Implement API routes for project and manuscript CRUD.
4. Build project dashboard and manuscript tree/editor shell.
5. Add autosave and word counts.
6. Add Docker Compose and data directory config.
7. Add smoke tests for create project, create scene, edit scene, reload scene.

Do not start with OpenAI integration until the project/manuscript persistence loop is working.

## 11. Foundation Rules for All Implementation

1. **Manuscript text is central.** AI panels support writing; they do not dominate the app.
2. **No direct provider calls from feature code.** Use AI task services only.
3. **No automatic mutation from AI.** All AI outputs are staged and applied through explicit user actions.
4. **Every important AI claim can become an issue with evidence.**
5. **Every content surface is addressable.** Use `surface_type` and `surface_id` so manuscript, outline, canon, research, and future media records can share AI and issue workflows.
6. **Local-first storage stays visible.** User can see data path, backup path, AI permission, and provider status.
7. **Export is a product feature, not a maintenance script.**
8. **Keep SaaS seams passive.** Include IDs, ownership fields, audit events, and permission-ready boundaries, but do not build SaaS UI or multi-user flows in MVP.

## 12. Main Risks to Control Early

| Risk | Early control |
|---|---|
| Editor/storage instability | Build and test project/scene persistence before AI. |
| Provider lock-in | Provider interface and AI action service before OpenAI adapter use. |
| AI output accidentally mutates content | Backend disposition service is the only apply path. |
| Opaque local data | Archive/export restore work lands before MVP completion, not after. |
| Overbuilt future architecture | Use flexible records and audit seams, but defer accounts, collaboration, billing, media, and advanced provider routing. |
| Noisy AI warnings | Issues have confidence, severity, evidence, and ignore/intentional states from MVP. |

## 13. Open Decisions Before Coding

These should be decided during M0 or in short architecture decision records:

1. Package manager: npm workspaces vs pnpm.
2. Editor content format: TipTap JSON plus Markdown export, or Markdown-first editor.
3. Secret storage for OpenAI key: local env first, encrypted local settings/keychain later.
4. Whether Docker is required for MVP dev or provided as optional isolation.
5. Initial import behavior: one file equals one scene, or Markdown headings create chapters/scenes.
6. How much prompt/output content is stored by default versus privacy-minimized hashes.

