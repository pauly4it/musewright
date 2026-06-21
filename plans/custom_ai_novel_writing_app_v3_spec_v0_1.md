# Custom AI Novel Writing App — V3 Specification v0.1

## 1. Purpose

V3 is the advanced personal-use release after MVP, V1, V1+, and V2. V3 should mature the app from a local AI-assisted writing studio into a high-end, multimodal, portable creative system that can run locally or on a personal home server, while preserving architectural readiness for a future hosted SaaS product.

V3 should not yet become SaaS. It should prepare for that future without forcing unnecessary account, billing, or cloud complexity into the personal-use app.

V3 focuses on:

1. Advanced multimodal generation and management.
2. AI audiobook/narration support.
3. Video generation groundwork and first user-facing T2V/I2V workflows.
4. Advanced visual consistency and asset systems.
5. Mature series-level continuity.
6. Robust home-server deployment.
7. Stronger collaboration-ready architecture without full cloud collaboration.
8. More complete export/publishing-adjacent workflows.
9. Advanced testing/evaluation harnesses.
10. Production-quality reliability, portability, and observability for personal use.

---

## 2. V3 Product Assumptions

V3 assumes V2 is complete:

- Idea-to-story workflows exist.
- Name generation exists.
- Complex structures are supported.
- Research-aware plausibility checks exist.
- Speech profiles and character dialogue generation exist.
- Image generation and visual story bible exist.
- Script writing support exists.
- Audience/content filters exist.
- Multi-provider/local/LAN/offline AI exists.
- Portable project bundles and merge/reconciliation exist.
- App remains local-first and personal-use.

---

## 3. V3 Goals

### 3.1 User Goals

By the end of V3, the user should be able to:

1. Run the app reliably on a MacBook or Linux/macOS home server.
2. Move between machines without data loss.
3. Use local/LAN/cloud AI models with mature routing and monitoring.
4. Generate and manage more consistent character/location/object images.
5. Generate audio narration using character voice profiles.
6. Create draft AI-narrated audiobook chapters for personal review.
7. Generate short video clips from text or image prompts in project context.
8. Use advanced map/location visual tools.
9. Manage large series-level canon across multiple books/projects.
10. Export more polished manuscript, script, research, and asset packages.
11. Run robust AI quality tests/regression checks.
12. Share/export project subsets in ways that prepare for later collaboration.

### 3.2 Product Goals

V3 should:

- Make the personal app robust enough to live on a home server.
- Provide advanced creative media features without letting them overtake writing/canon as the core.
- Expand from “writing assistant” to “story development studio.”
- Keep user control and privacy as first principles.
- Prepare internal architecture for future SaaS accounts, permissions, billing, and collaboration.

---

## 4. Non-Goals for V3

V3 should not require:

1. Hosted SaaS deployment.
2. Public user signups.
3. Paid tier management.
4. Multi-tenant cloud architecture.
5. Real-time collaborative editing.
6. A marketplace.
7. Mobile app parity.
8. Professional publishing/distribution integration.
9. Perfect AI image/video character consistency.
10. Fully automated creative decisions.

These may be post-V3 or separate SaaS-phase work.

---

## 5. V3 Major Themes

## 5.1 Advanced Home Server and Deployment Architecture

### 5.1.1 Home Server Deployment Mode

#### Requirements

- Support running the app on:
  - MacBook local instance
  - macOS home server
  - Linux home server
  - containerized environment
- Provide clear deployment profile:
  - local desktop mode
  - local web app mode
  - home server mode
- Persistent data must live outside containers.
- Backups must be configurable to local/external/network destinations.
- No hardcoded machine-specific paths.

#### Acceptance Criteria

- User can migrate app from MacBook to home server.
- Project data and assets remain intact.
- App can be updated without wiping data.

---

### 5.1.2 Containerized Deployment

#### Requirements

- Provide documented container setup.
- Separate:
  - app service
  - database
  - asset storage
  - optional local AI connector
  - optional background job worker
- Support environment variables for provider keys and paths.
- Support backup/export commands.

#### Acceptance Criteria

- App can start via documented container command.
- Data persists across container rebuilds.
- Backup/restore works in containerized mode.

---

### 5.1.3 Remote Personal Access

#### Requirements

- Allow secure access from personal devices on local network or via user-configured tunnel/VPN.
- Do not require public SaaS hosting.
- Support single-user authentication for home server mode.
- Prepare architecture for future multi-user roles.

#### Acceptance Criteria

- User can open home-server app from laptop/browser.
- Basic auth/session protection exists.
- Secrets are not exposed in client.

---

### 5.1.4 System Observability

#### Requirements

- Show local system status:
  - app version
  - database status
  - backup status
  - provider status
  - AI job queue
  - local/LAN model availability
  - disk usage
  - asset storage usage
- Keep logs locally.

#### Acceptance Criteria

- User can diagnose failed AI jobs.
- User can see when backups last succeeded.
- Logs avoid leaking sensitive manuscript data unless debug mode is explicitly enabled.

---

## 5.2 Mature Provider Routing and AI Orchestration

### 5.2.1 Advanced Task Routing

#### Requirements

- Route AI tasks by:
  - feature
  - project
  - content sensitivity
  - cost preference
  - privacy preference
  - context length needs
  - required modality
  - online/offline state
  - latency preference
- Allow fallback rules:
  - if provider unavailable, use local model
  - if context too large, summarize first
  - if research requires web, disable offline provider

#### Acceptance Criteria

- User can configure and test routing rules.
- Each AI job records chosen route and reason.

---

### 5.2.2 AI Job Queue

#### Requirements

- Queue long-running jobs:
  - full manuscript analysis
  - image generation
  - video generation
  - audiobook generation
  - large export builds
  - research scans
- Support:
  - retry
  - cancel
  - pause
  - resume
  - priority
  - job logs
  - partial results

#### Acceptance Criteria

- Long tasks do not block drafting.
- User can cancel runaway or mistaken jobs.
- Failed jobs preserve error state.

---

### 5.2.3 Provider Capability Registry

#### Requirements

Track provider/model capabilities:

- text generation
- long context
- tool calling
- JSON output
- embedding
- image generation
- image editing
- text-to-speech
- speech-to-speech if added
- video generation
- local-only
- web research
- cost
- data retention/training policy notes

#### Acceptance Criteria

- App can prevent routing image jobs to text-only provider.
- User sees capability and privacy notes.

---

## 5.3 Advanced Series-Level Canon and Continuity

### 5.3.1 Series Workspace

#### Requirements

- Manage a series containing multiple books/projects.
- Support:
  - shared canon
  - book-specific canon
  - series timeline
  - book timelines
  - recurring characters
  - book-level arcs
  - series-level arcs
  - unresolved series threads
  - cross-book setup/payoff
- Allow a project to be standalone or part of a series.

#### Acceptance Criteria

- User can create a series and attach books.
- Shared canon appears in all books.
- Book-specific facts do not leak unless scoped.

---

### 5.3.2 Cross-Book Continuity Checks

#### Requirements

- Flag contradictions across books:
  - character age/history
  - family relationships
  - location descriptions
  - object possession
  - prior events
  - unresolved promises
  - names/spellings
  - rules/lore
- Support intentional retcons and series mysteries.

#### Acceptance Criteria

- App can run a cross-book continuity report.
- Warnings show exact book/chapter references.
- User can mark a contradiction as retcon, mystery, or error.

---

### 5.3.3 Series Arc Tracker

#### Requirements

Track:

- series beginning/end state
- book-level contributions
- character long arcs
- relationship long arcs
- theme development across books
- recurring motifs
- long setup/payoff
- unresolved series questions

#### Acceptance Criteria

- User can view series arc map.
- App flags if a book does not advance intended series arc.

---

### 5.3.4 Series Retcon Assistant

#### Requirements

- When shared canon changes, identify impacted books/scenes.
- Support controlled retcon decisions:
  - update all
  - update current book only
  - preserve old canon as unreliable/incorrect belief
  - split canon by timeline/universe
  - mark as deliberate retcon
- Maintain change log.

#### Acceptance Criteria

- Shared canon changes never silently alter books.
- User can review cross-book impact.

---

## 5.4 Advanced Visual Generation and Asset Consistency

### 5.4.1 Character Image Consistency System

V2 may support basic reference image reuse. V3 should improve consistency.

#### Requirements

- Maintain selected character reference images.
- Support provider/model workflows for consistency where available.
- Store visual identity fields:
  - face reference
  - body/build
  - hair
  - eye color
  - skin tone
  - scars/marks
  - clothing defaults
  - era-specific wardrobe
  - age variants
- Support image generation with locked traits.
- Track when generated image violates canon visual facts.

#### Acceptance Criteria

- User can designate a primary character visual reference.
- Future generated images can use that reference where provider supports it.
- App warns if prompt/image metadata conflicts with character visual canon.

---

### 5.4.2 Location and Object Visual Consistency

#### Requirements

- Maintain reference images for locations and objects.
- Support visual traits:
  - layout
  - materials
  - colors
  - era details
  - object dimensions
  - recurring visual motifs
- Use these in scene/location/object generation.

#### Acceptance Criteria

- Generated location images can reuse selected reference.
- User can compare new image to stored location/object canon.

---

### 5.4.3 Advanced Image Editing

#### Requirements

- Support more precise image edits:
  - inpaint selected area
  - change object detail
  - adjust clothing
  - change lighting/time of day
  - remove/add prop
  - change expression
  - maintain identity/reference
- Store edit history and parent/child image links.

#### Acceptance Criteria

- User can edit generated images non-destructively.
- Image version tree is preserved.

---

### 5.4.4 Visual Canon Review

#### Requirements

- Review generated images against canon traits.
- Flag possible mismatches:
  - wrong age
  - wrong eye/hair color
  - wrong era clothing
  - wrong location layout
  - anachronistic object
  - missing scars/marks
- Allow user to accept as artistic variation.

#### Acceptance Criteria

- Visual canon review is advisory.
- User can mark image as canon, inspiration, alternate, or discard.

---

### 5.4.5 Advanced Map Support

#### Requirements

- More mature map system for:
  - fictional towns
  - buildings
  - journeys
  - military bases
  - fantasy worlds
  - relationship/geographic networks
- Support manual editing or structured notes even if generated image is imperfect.
- Link map points to locations/scenes/events.

#### Acceptance Criteria

- User can create a map board.
- User can link map locations to story bible locations.
- Travel-time checks can reference map distances where available.

---

## 5.5 Audio and AI-Narrated Audiobook Support

### 5.5.1 Text-to-Speech Provider Integration

#### Requirements

- Support TTS provider(s) through provider abstraction.
- Route narration tasks by:
  - narrator voice
  - character voice
  - cost
  - privacy
  - local/cloud availability
- Record provider/model/voice metadata.

#### Acceptance Criteria

- User can configure at least one TTS provider or local endpoint.
- App can generate audio from selected text.

---

### 5.5.2 Narrator Voice Profiles

#### Requirements

- Add narrator profiles separate from character profiles.
- Store:
  - narrator style
  - accent
  - pace
  - tone
  - emotional range
  - pronunciation rules
  - chapter/genre suitability
- Support multiple narrators per project.

#### Acceptance Criteria

- User can create/select narrator voice profile.
- Generated narration stores selected voice metadata.

---

### 5.5.3 Character Voice Casting

#### Requirements

- Map character speech profiles to audio voices.
- Support:
  - narrator voice
  - character voice
  - fallback voice
  - minor-character voice grouping
- Keep pronunciation dictionary.

#### Acceptance Criteria

- Dialogue can be narrated with distinct voices where supported.
- User can preview and adjust voice assignments.

---

### 5.5.4 Chapter Audio Generation

#### Requirements

- Generate audio for:
  - selected passage
  - scene
  - chapter
  - full book batch queue
- Support:
  - pause/cancel/resume
  - regenerate segment
  - audio version history
  - export audio files
- Keep generated audio as draft/personal review unless user later pursues publishing rights.

#### Acceptance Criteria

- User can generate a chapter audio draft.
- Audio job runs through queue.
- Generated audio links to manuscript version.

---

### 5.5.5 Pronunciation Dictionary

#### Requirements

- Store pronunciations for:
  - character names
  - foreign words
  - invented terms
  - places
  - organizations
  - historical terms
- Support IPA/plain-English pronunciation/SSML-like hints where provider supports it.

#### Acceptance Criteria

- TTS generation uses pronunciation dictionary.
- User can edit pronunciations and regenerate audio.

---

## 5.6 Video Generation

V3 introduces future-facing video generation similar to image/audio features. This should be scoped as creative inspiration, not production filmmaking.

### 5.6.1 Text-to-Video Generation

#### Requirements

- Generate short clips from text prompts using project context.
- Inputs:
  - scene summary
  - character profile
  - location profile
  - mood
  - style
  - time period
  - camera direction
  - duration
- Support multiple options/seeds where provider supports it.

#### Acceptance Criteria

- User can generate a short video clip from a scene or prompt.
- Generated video stores metadata.
- Video is linked to project asset library.

---

### 5.6.2 Image-to-Video Generation

#### Requirements

- Animate a generated/reference image using motion prompt.
- Support:
  - character portrait animation
  - scene atmosphere
  - location pan
  - object reveal
- Preserve source image link.

#### Acceptance Criteria

- User can select image asset and create video variation.
- Video stores parent image and prompt metadata.

---

### 5.6.3 Video Regeneration and Variation

#### Requirements

- Generate multiple variations.
- Track seed/settings/provider.
- Regenerate with modified prompt.
- Compare clips.

#### Acceptance Criteria

- User can regenerate video without losing prior outputs.
- Variations are grouped by parent job.

---

### 5.6.4 Video Asset Management

#### Requirements

- Store video assets in project.
- Tag as:
  - inspiration
  - reference
  - mood
  - scene concept
  - discarded
- Link to scenes, chapters, characters, locations, objects.

#### Acceptance Criteria

- Videos appear in visual story bible asset library.
- Metadata is exportable.

---

## 5.7 Advanced Script and Media Workflows

### 5.7.1 Script Production Enhancements

V2 adds basic TV/movie formatting. V3 can expand if useful.

#### Requirements

- Better script export.
- Scene timing estimates.
- Dialogue/page distribution.
- Character dialogue report.
- Production-aware notes, where optional.

#### Acceptance Criteria

- Script projects have stronger reports than V2.
- Export format is cleaner and more consistent.

---

### 5.7.2 Adaptation Workflows

#### Requirements

- Support transforming:
  - novel scene to screenplay scene
  - chapter to episode outline
  - short story to film treatment
  - script scene to prose draft
- Preserve original and adapted versions.

#### Acceptance Criteria

- User can request adaptation suggestions.
- App saves adapted draft as separate artifact, not overwriting original.

---

## 5.8 Publishing and Export Enhancements

### 5.8.1 Advanced DOCX / EPUB / PDF Export

#### Requirements

- More polished exports:
  - manuscript format
  - beta reader format
  - clean reading copy
  - research package
  - story bible package
  - screenplay format
- Include/exclude:
  - comments
  - AI notes
  - canon notes
  - research citations
  - images
  - issue reports

#### Acceptance Criteria

- Export presets are configurable.
- Export can target manuscript-only or full project package.

---

### 5.8.2 Synopsis and Query Drafting

#### Requirements

- Generate:
  - short synopsis
  - long synopsis
  - chapter summary list
  - query letter draft
  - back cover copy
  - logline
  - series pitch
- Use manuscript/outline/arc context.
- Always user-initiated and editable.

#### Acceptance Criteria

- User can generate publishing support artifacts.
- Artifacts are saved separately from manuscript.

---

### 5.8.3 Submission / Package Builder

#### Requirements

- Assemble:
  - manuscript excerpt
  - synopsis
  - query
  - bio placeholder
  - comp title notes
  - project metadata
- No actual submission integration required.

#### Acceptance Criteria

- User can export a package folder/document set.

---

## 5.9 Collaboration-Ready Architecture Without Full SaaS

V3 should not become a hosted collaboration platform, but it should prepare architecture.

### 5.9.1 Read-Only Export Package

#### Requirements

- Export shareable read-only package:
  - manuscript section
  - selected story bible entries
  - selected research notes
  - comments optionally included
- Useful for sending to a reader/editor manually.

#### Acceptance Criteria

- User can choose exactly what to include.
- Private notes can be excluded.

---

### 5.9.2 Comment-Ready Package

#### Requirements

- Allow exported package designed for comments/feedback.
- Could be DOCX/PDF/Markdown bundle.
- Importing comments back is optional or basic.

#### Acceptance Criteria

- User can produce beta-reader packet.
- App stores what was shared.

---

### 5.9.3 Permission Model Preparation

#### Requirements

Internal architecture should represent potential future roles:

- owner
- co-author
- editor
- commenter
- read-only reader
- admin
- billing owner

For V3 personal app, this does not need full UI beyond perhaps owner/local user.

#### Acceptance Criteria

- Data model can support future permissions.
- No major rewrite needed for future SaaS collaboration.

---

## 5.10 Advanced Evaluation and Test Harness

### 5.10.1 AI Regression Test Suite

#### Requirements

Maintain test projects with known issues:

- tense drift
- POV violation
- knowledge leak
- character contradiction
- timeline conflict
- travel impossibility
- location contradiction
- historical anachronism
- repeated phrase
- repeated gesture
- unprepared payoff
- missing payoff
- arc drift
- content filter violation
- foreign-name false positive
- period-language issue
- image prompt trait conflict

#### Acceptance Criteria

- Developer/user can run test suite.
- Results show pass/fail and model/provider used.
- Historical results are stored for comparison.

---

### 5.10.2 Provider Quality Benchmarking

#### Requirements

- Compare providers/models for:
  - line editing
  - continuity
  - arc analysis
  - research
  - image prompts
  - speech generation
  - name generation
- Track cost, latency, and accuracy proxies.

#### Acceptance Criteria

- User/developer can evaluate provider choices.
- Routing recommendations can be informed by benchmarks.

---

### 5.10.3 False Positive / False Negative Tracking

#### Requirements

- When user dismisses or corrects AI findings, store outcome.
- Track patterns:
  - too many false continuity warnings
  - missed POV issues
  - hallucinated research claims
  - weak dialogue suggestions
- Improve prompts/routing based on feedback.

#### Acceptance Criteria

- App can show issue accuracy metrics over time.
- User correction loop influences future behavior within project.

---

## 5.11 Data Model Additions for V3

### 5.11.1 New / Expanded Entities

- Series Workspace
- Shared Canon Record
- Book-Specific Canon Scope
- Series Arc
- Cross-Book Issue
- Audio Voice Profile
- Narrator Profile
- Pronunciation Entry
- Audio Generation Job
- Audio Asset
- Video Generation Job
- Video Asset
- Provider Capability Record
- AI Job Queue Entry
- Deployment Profile
- System Health Record
- Export Package
- Share Package
- Permission Role
- Benchmark Test Case
- Benchmark Result
- Visual Identity Record
- Map Board
- Map Point
- Image/Video Version Tree

### 5.11.2 Asset Storage Requirements

Assets should support:

- images
- audio
- video
- maps
- exported packages
- thumbnails/previews
- metadata JSON
- parent/child version relationships
- source context links
- provider/model details

---

## 5.12 V3 AI Behavior Rules

All prior AI rules still apply:

1. User-initiated generation only.
2. No automatic manuscript changes.
3. No automatic canon changes.
4. AI outputs are drafts/suggestions.
5. AI must show context and provider metadata.
6. Research claims need citations or uncertainty labels.
7. Creative media is inspiration/reference unless user marks it canon.
8. Content filters are user-controlled.
9. Offline mode must not pretend to use web research.
10. Long jobs must be cancelable.
11. Generated audio/video must link to manuscript/image versions.
12. Provider/model limitations must be surfaced honestly.

---

## 6. V3 UI / UX Areas

### 6.1 Home Server Admin

- deployment mode
- service health
- backup status
- disk usage
- AI provider status
- local/LAN model status
- job queue

### 6.2 Series Workspace

- books in series
- shared canon
- book-specific canon
- series timeline
- cross-book issues
- series arc map

### 6.3 Media Studio

- image assets
- audio assets
- video assets
- generation jobs
- prompts
- variations
- character/location/object references
- canon/inspiration status

### 6.4 Audiobook Workspace

- narrator profiles
- character voice casting
- pronunciation dictionary
- chapter audio jobs
- audio exports

### 6.5 Video Workspace

- T2V prompt builder
- I2V prompt builder
- source images
- generated clips
- variations
- tags/links

### 6.6 Export Package Builder

- manuscript exports
- story bible exports
- research exports
- media packages
- beta reader packages
- submission packages

### 6.7 Benchmark / QA Dashboard

- test suites
- provider comparisons
- false positive tracking
- regression history

---

## 7. V3 Acceptance Criteria Summary

V3 is complete when:

- App can run reliably on local machine or personal home server.
- Containerized deployment is documented and preserves data.
- AI job queue handles long-running media/analysis tasks.
- Provider routing is mature, inspectable, and task-aware.
- Series workspace supports cross-book canon and continuity.
- Visual identity/reference system improves character/location/object image consistency.
- User can generate and manage audio narration drafts.
- User can generate and manage T2V/I2V short video clips.
- Export/package builder supports polished manuscript, research, story bible, and beta-reader packages.
- Test harness can evaluate AI checks and provider behavior.
- Architecture is collaboration/SaaS-ready without requiring SaaS features.

---

## 8. V3 Suggested Milestones

### Milestone 1 — Home Server and Job Infrastructure

- Containerized deployment hardening.
- Home server mode.
- AI job queue.
- System observability.
- Provider capability registry.

### Milestone 2 — Series Workspace

- Series container.
- Shared/book-specific canon.
- Cross-book continuity.
- Series arc tracker.
- Series retcon assistant.

### Milestone 3 — Advanced Visual Identity and Maps

- Character visual consistency.
- Location/object visual consistency.
- Advanced image editing.
- Visual canon review.
- Map board support.

### Milestone 4 — Audio / Audiobook Drafting

- TTS integration.
- Narrator profiles.
- Character voice casting.
- Pronunciation dictionary.
- Chapter audio generation.

### Milestone 5 — Video Generation

- T2V generation.
- I2V generation.
- Video variants/regeneration.
- Video asset management.

### Milestone 6 — Export, Sharing, and Collaboration Readiness

- Advanced export builder.
- Read-only/comment-ready packages.
- Permission model groundwork.
- Submission package builder.

### Milestone 7 — Evaluation Harness

- Regression test suite.
- Provider benchmark dashboard.
- False positive/negative tracking.

---

## 9. V3 Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Media generation overwhelms writing core | App loses focus | Keep media as story-bible/inspiration modules, not core editor replacement |
| Video generation costs/quality vary | Bad UX | Make video optional, queue-based, clearly experimental |
| Audiobook rights/licensing uncertainty | Commercial risk | Position as personal draft/review unless licensing is verified |
| Home server complexity | Installation friction | Provide simple container setup and defaults |
| Series continuity complexity | False positives | Require evidence and allow intentional exceptions/retcons |
| Provider churn | Integrations break | Keep provider registry and abstraction clean |
| Large assets bloat backups | Slow backups/restores | Asset deduplication, thumbnails, selective export |
| Collaboration-ready model adds complexity | Overengineering | Keep UI single-user while modeling seams internally |

---

## 10. Open Questions for V3

1. Should home server mode use the same UI as desktop local mode or a browser-first UI?
2. Which TTS provider/local model should be first supported?
3. What rights/licensing warnings are needed for generated audio?
4. Which video provider/local model should be first supported?
5. How much character image consistency is realistic without custom training?
6. Should advanced map support be image-based, structured/vector-based, or both?
7. Should read-only/comment packages be importable back into the app?
8. Should V3 include any user login at all for home server mode?
9. How large can a series workspace become before performance work is required?
10. Should benchmarks be user-visible or developer/admin-only?

---

## 11. Explicitly Deferred Beyond V3

These are future SaaS/commercialization features, not V3:

- Hosted cloud app.
- Public signups.
- Multi-tenant accounts.
- Organizations/workspaces.
- Paid tiers.
- Usage billing.
- Subscription management.
- Real-time co-author collaboration.
- Editor/commenter roles in hosted UI.
- Cloud asset storage.
- Shared story projects.
- Team permissions.
- Marketplace/templates/community sharing.
- Mobile apps.
- Public API.
- Enterprise controls.
- Legal/trademark clearance workflow.
