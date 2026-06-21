# Custom AI Novel Writing App — V2 Specification v0.1

## 1. Purpose

V2 is the first major expansion release after MVP, V1, and V1+. It assumes the app is already a dependable local-first writing environment with manuscript editing, story bible/canon entities, user-initiated AI writing assistance, project-scoped AI context controls, basic contradiction handling, early research linking, reading-level checks, project dashboard, and multi-provider/local-AI foundations.

V2 should make the app feel like a true AI-assisted creative development studio rather than only a manuscript editor with continuity checks. The focus is:

1. Guided idea-to-story development.
2. Deeper story, character, relationship, and arc intelligence.
3. Complex story structure support.
4. Research-aware plausibility checks.
5. Character voice and speech generation.
6. First-class image generation inside project context.
7. Script-writing support.
8. Content/audience filters controlled by the writer.
9. More mature provider routing, local/LAN/offline AI support.
10. Stronger import/export, backup/restore, merge/reconciliation, and home-server portability.

V2 should remain a personal-use app, not a SaaS product. It should, however, continue preserving architectural seams for a possible post-V3 hosted multi-user product.

---

## 2. Product Positioning for V2

V2 should support a full creative workflow:

- Capture an idea.
- Develop premise, characters, arcs, themes, and structure.
- Draft chapters/scenes.
- Ask for user-initiated AI suggestions across manuscript prose, outlines, bios, background notes, story bible entries, and research notes.
- Check continuity, character behavior, knowledge, relationships, and story direction.
- Maintain research and citations.
- Generate visual inspiration and story-bible images.
- Prepare alternative structures, branches, and story directions.
- Track progress across multiple writing projects.

V2 should still protect the author's agency:

- No AI-generated text is inserted automatically.
- No manuscript changes occur without user action.
- No canon changes occur without user confirmation.
- AI findings are suggestions, warnings, or drafts, not truth.
- Factual research claims require citations or are clearly marked as uncited/low-confidence.
- The user can mark exceptions as intentional.

---

## 3. Assumptions

V2 assumes the following are complete from prior releases:

### MVP Complete

- Local personal-use app runs on user's MacBook.
- Project container with manuscript, scenes, story bible, research, and AI outputs.
- Basic manuscript editor.
- Chapter/scene hierarchy.
- Core story bible entities.
- OpenAI API default provider through an abstraction layer.
- User-initiated AI writing assistance.
- Basic context controls.
- Basic continuity checks.
- Local-first storage, export, and backup foundations.

### V1 Complete

- Hardened local editor.
- Better cross-surface AI writing assistance.
- Scene metadata, comments, version history.
- Improved line-editing and prose checks.
- Character/location/timeline foundations.
- Basic reports.
- More dependable backup/export/import.
- Provider abstraction preserved.

### V1+ Complete

- Writing modes: definitive ending, general arc, known beats/scenes, open-ended discovery.
- Explicit AI context presets and spoiler-aware context control.
- Reading-level tracking at story/chapter/scene levels.
- Character knowledge ledger basics.
- Contradiction inbox with evidence, severity, and resolution workflow.
- Intentional exceptions.
- Canon extraction/confirmation/conflict flows.
- Early setup/payoff and unresolved-thread tracking.
- Project dashboard, progress tracking, and idea inbox.
- Research-to-scene linking, citations, period-language basics, and foreign-name/word support.
- Initial multi-provider/local AI/offline architecture and model selection.
- Backup/restore/export-everything and basic import/merge reconciliation.

---

## 4. V2 Goals

### 4.1 User Goals

By the end of V2, the user should be able to:

1. Start from a raw idea and be guided through building a story concept.
2. Develop characters, arcs, themes, relationships, setting, and plot structure interactively.
3. Ask for names of characters, places, objects, organizations, and story elements that fit age, culture, time period, genre, and context.
4. Write or plan nonlinear, flashback-heavy, multi-POV, and multi-genre stories without breaking timeline/knowledge analysis.
5. Generate character, location, object, scene, chapter, cover-concept, map, and arbitrary project-context images.
6. Generate multiple image options and regenerate/edit them.
7. Build and reuse character speech profiles.
8. Generate dialogue/speech that respects character traits, time period, native language influence, slang, and relationship context.
9. Write in TV/movie script formats.
10. Configure content filters/audience checks for profanity, sensitive topics, sexual content, and user-defined exclusions.
11. Use different AI providers/models for different features/tasks.
12. Use local or LAN AI for selected features, and offline-only mode for non-web tasks.
13. Move the app and its data to another Mac/Linux/home-server environment without losing project data.
14. Run more sophisticated developmental reports and story-arc analysis.

### 4.2 Product Goals

V2 should make the product defensible by focusing on capabilities off-the-shelf tools do not combine well:

- Story/canon-aware AI assistance across every writing surface.
- Spoiler-aware context management.
- Character knowledge and speech consistency.
- Research-linked plausibility checks.
- Continuity/retcon/setup-payoff infrastructure.
- Project-local privacy and portability.
- User-controlled multimodal generation tied to story canon.

---

## 5. Non-Goals for V2

V2 should not attempt to become:

1. A hosted SaaS product.
2. A multi-user collaboration platform.
3. A full publishing/distribution platform.
4. A perfect legal/trademark/research authority.
5. A fully automated novel generator.
6. A real sensitivity reader replacement.
7. A professional editor replacement.
8. A final audiobook-production suite.
9. A full video-generation suite.
10. A mobile-first app.

Some groundwork may be added for V3/post-V3, but V2 should remain focused on single-user local/personal workflows.

---

## 6. V2 Major Themes

## 6.1 Guided Idea-to-Story Development

### 6.1.1 Idea-to-Story Guided Workflow

The app should walk the user from a raw idea to a structured project.

#### Requirements

- Start from a short premise, image, character idea, theme, setting, scene fragment, or loose note.
- Ask guided questions about:
  - genre
  - tone
  - audience
  - intended ending mode
  - protagonist
  - antagonist/opposition
  - central conflict
  - setting
  - time period
  - themes
  - relationship arcs
  - likely structure
  - key scenes/beats
- Allow the user to skip questions.
- Offer multiple options at each step.
- Save accepted decisions into:
  - project metadata
  - character profiles
  - location profiles
  - story arc records
  - outline
  - research todo list
  - theme records
  - story bible notes

#### Example

User enters:

> A coming-of-age story about a 12-year-old boy living on a U.S. military base during WW2.

The app should help generate:

- possible protagonist profiles
- family situation
- base setting questions
- historical research needs
- potential coming-of-age arcs
- likely supporting cast
- themes such as duty, identity, fear, belonging, patriotism, and secrecy
- potential endings or open-ended exploration paths

#### Acceptance Criteria

- User can start from a raw idea and create a structured project shell.
- AI suggestions are user-initiated and user-approved.
- Accepted outputs become editable structured records.
- Rejected outputs are not added to canon.

---

### 6.1.2 Character Development Wizard

#### Requirements

- Help create characters from story needs.
- Suggest:
  - name
  - age
  - background
  - role
  - want
  - need
  - flaw
  - fear
  - contradiction
  - secret
  - relationships
  - voice notes
  - arc options
- Ground suggestions in project context.
- Allow multiple character concept options.
- Allow a character to be generated to fill a plot function, such as:
  - mentor
  - foil
  - false friend
  - antagonist
  - sibling
  - parent
  - love interest
  - comic relief
  - witness
  - clue-holder

#### Acceptance Criteria

- User can create a new character via wizard.
- Wizard output becomes a draft character profile, not final canon until confirmed.
- Character profile includes structured fields usable by AI context and continuity checks.

---

### 6.1.3 Story Arc Development Wizard

#### Requirements

- Help convert:
  - raw idea
  - partial outline
  - loose beats
  - character conflict
  - known ending
  - known midpoint
  - known scene list
  into possible story arcs.
- Support all writing modes:
  - definitive ending
  - general arc
  - known scenes/beats
  - open-ended discovery
- Provide multiple arc options with tradeoffs.
- Identify implied themes and character changes.
- Suggest missing connective tissue between known beats.
- Save accepted arc elements into structured arc records.

#### Acceptance Criteria

- User can generate at least three possible story arcs from the same premise.
- App explains consequences and risks of each arc.
- User can accept parts of an arc rather than the whole thing.

---

### 6.1.4 Theme Development Support

#### Requirements

- Help identify possible themes from premise, characters, scenes, and conflicts.
- Allow user to define desired themes.
- Track where themes appear.
- Suggest ways to reinforce, complicate, or subvert a theme.
- Avoid forcing theme where user wants discovery mode.

#### Acceptance Criteria

- Theme suggestions are advisory.
- User can reject over-interpretive theme claims.
- Theme records can link to scenes, characters, and plot threads.

---

## 6.2 Context-Aware Name Generation

### 6.2.1 Character Name Generation

#### Requirements

Generate names appropriate to:

- character age
- birth year
- story year
- location
- nationality
- ethnicity/cultural context when provided
- gender when relevant
- social class
- religion/community when relevant
- genre
- time period
- family naming patterns
- existing names in the project

#### Example

If the user needs a 42-year-old male character in a story set in 1973, the app should infer a likely birth year around 1931 and suggest names common for boys born around that time, not names popular in 1973.

#### Output Should Include

- name suggestion
- likely fit rationale
- cultural/time-period notes
- possible nicknames
- spelling variants
- whether it conflicts with existing project names
- confidence level
- whether the suggestion is research-backed or model-inferred

#### Acceptance Criteria

- App can generate names from story context.
- App can avoid names already used or too similar.
- App can save selected names to character profiles.
- Factual/popularity claims must be cited if research mode is used.

---

### 6.2.2 Place Name Generation

#### Requirements

Generate names for:

- fictional towns
- military bases
- schools
- streets
- businesses
- regions
- countries
- neighborhoods
- buildings
- geographic locations

Names should fit:

- time period
- geography
- language/culture
- genre
- tone
- realism level
- existing project naming conventions

#### Acceptance Criteria

- User can request names for any location/entity type.
- App explains why each name fits.
- App flags collisions with existing project names.

---

### 6.2.3 Object / Organization Name Generation

#### Requirements

Generate names for:

- heirlooms
- weapons
- ships
- letters/documents
- businesses
- military units
- operations
- clubs
- factions
- artifacts
- symbolic objects

#### Acceptance Criteria

- Names can be saved into object or organization canon records.
- Suggestions include tone, plausibility, and potential symbolism.

---

## 6.3 Complex Story Structures

### 6.3.1 Nonlinear Storytelling Support

#### Requirements

- Support stories told out of chronological order.
- Distinguish:
  - story chronology
  - manuscript order
  - reader knowledge order
  - character knowledge order
- Timeline tools must work when scenes are not chronological.
- Arc checks must avoid assuming manuscript order equals event order.
- AI context controls must support:
  - current manuscript point
  - chronological prior events
  - reader-known events
  - character-known events
  - author-known full canon

#### Acceptance Criteria

- A scene can be placed in manuscript Chapter 10 but occur chronologically before Chapter 1.
- Knowledge and continuity checks still work.
- AI can answer what the reader knows at a manuscript point.

---

### 6.3.2 Flashback Support

#### Requirements

- Mark scenes as:
  - present-time
  - flashback
  - flash-forward
  - dream/memory
  - unreliable memory
  - framed narration
- Track flashback date/time.
- Track which character remembers/narrates the flashback.
- Track whether flashback information becomes reader-known, character-known, or only author-known.

#### Acceptance Criteria

- Flashback scenes appear correctly in both manuscript order and chronological timeline.
- App can flag contradictions between memory and established canon, while allowing intentional unreliable narration.

---

### 6.3.3 Multi-Character POV Support

#### Requirements

- Support POV metadata by scene.
- Track POV distribution across chapters and acts.
- Track character voice differences.
- Track character knowledge boundaries per POV.
- Warn when a POV character knows or observes something impossible.
- Allow multiple POV modes:
  - alternating chapter POV
  - rotating scene POV
  - ensemble POV
  - epistolary/interview/framed POV

#### Acceptance Criteria

- User can filter manuscript by POV character.
- App can identify POV imbalance.
- Dialogue/internal monologue suggestions respect the active POV.

---

### 6.3.4 Multi-Genre Story Support

#### Requirements

- Allow multiple genre tags at project, book, subplot, and scene level.
- Allow scenes to have different genre functions.
- Allow mixed expectations without false warnings.
- Support examples:
  - historical coming-of-age mystery
  - romance subplot inside thriller
  - fantasy political drama
  - literary sci-fi
- Genre templates should remain optional.

#### Acceptance Criteria

- Project can have multiple genres.
- Genre checks can be scoped to scene/subplot.
- App does not overcorrect genre mixing unless user asks.

---

## 6.4 Advanced Story, Arc, and Developmental Intelligence

### 6.4.1 Arc Trajectory Analysis

#### Requirements

- Infer where the current draft appears to be heading.
- Compare inferred trajectory against planned arc/ending mode.
- Support:
  - story arc
  - protagonist arc
  - major character arcs
  - relationship arcs
  - theme arcs
  - subplot arcs
- Show evidence for inferred trajectory.
- Provide possible corrective or exploratory suggestions.

#### Acceptance Criteria

- App can produce an “intended vs observed arc” report.
- Report includes evidence snippets.
- User can mark AI inference as wrong/intentional.

---

### 6.4.2 Arc Distance Meter

#### Requirements

- Use project writing mode to determine strictness.
- For definitive ending mode:
  - flag stronger deviations from planned endpoint.
- For general arc mode:
  - flag only major direction conflicts.
- For known-scenes/beats mode:
  - suggest connective tissue and possible endings.
- For open-ended discovery mode:
  - identify emerging arcs without over-warning.

#### Acceptance Criteria

- Arc warnings differ by writing mode.
- User can override or adjust arc targets.

---

### 6.4.3 Character Development Quality Checks

#### Requirements

- Evaluate whether character changes are:
  - motivated
  - gradual enough
  - tied to scene events
  - consistent with prior behavior
  - appropriately pressured by conflict
- Suggest missing setup beats where development feels unearned.

#### Acceptance Criteria

- App can identify unearned character changes.
- App can suggest where earlier scenes might seed change.

---

### 6.4.4 Relationship Arc Analysis

#### Requirements

- Track relationship states over time.
- Identify sudden unexplained shifts.
- Show relationship graph/state by scene.
- Support:
  - friendship
  - rivalry
  - romance
  - family
  - mentor/student
  - authority/subordinate
  - hidden alliance
  - betrayal
- Integrate with dialogue and behavior checks.

#### Acceptance Criteria

- Relationship changes can be manually or AI-suggested.
- App flags inconsistent interactions when not explained.

---

### 6.4.5 Setup/Payoff Automation

V1+ may include early setup/payoff tracking. V2 should make it substantially stronger.

#### Requirements

- AI-suggested setup detection.
- AI-suggested payoff detection.
- Missing payoff alerts.
- Unprepared payoff alerts.
- Foreshadowing suggestions.
- Series-aware unresolved setup support.
- Mark setup as:
  - clue
  - mystery
  - object
  - promise
  - threat
  - emotional beat
  - theme/motif
  - relationship beat
  - worldbuilding rule
- Mark payoff as:
  - resolved
  - inverted
  - subverted
  - delayed
  - intentionally unresolved
  - series carryover

#### Acceptance Criteria

- User can see all setups and payoffs by chapter/scene.
- AI can suggest missing payoffs but cannot declare them final without user confirmation.
- App can suggest earlier foreshadowing insertion points.

---

### 6.4.6 Full Plot Health Report

#### Requirements

Report should cover:

- scene purpose
- causality
- conflict
- stakes
- pacing
- tangent detection
- unresolved threads
- setup/payoff
- character arc progression
- relationship progression
- theme recurrence
- genre expectations
- chapter hooks
- excessive exposition
- too many new characters/details

#### Acceptance Criteria

- Report can run on scene, chapter, act, book, or series scope.
- Report issues link to source text and canon records.
- Report creates actionable tasks if user chooses.

---

## 6.5 Research-Aware Writing Intelligence

### 6.5.1 Source-Aware Research Assistant

#### Requirements

- Ask research questions from inside project context.
- Search web or configured source providers when online.
- Save source, citation, summary, quote/excerpt, and confidence.
- Link research to scenes/entities.
- Distinguish:
  - confirmed fact
  - likely fact
  - uncertain fact
  - disputed fact
  - uncited AI inference
  - needs verification
- Support offline mode where research assistant only uses local stored notes and local models.

#### Acceptance Criteria

- Any factual claim from online research includes citation.
- Offline mode never pretends to have searched the web.
- Research notes can be added to story bible context.

---

### 6.5.2 Historical / Location Plausibility Checks

#### Requirements

- Compare scenes against research notes and cited sources.
- Flag possible anachronisms or plausibility risks involving:
  - slang
  - technology
  - clothing
  - uniforms
  - weapons
  - vehicles
  - pay
  - laws
  - social norms
  - architecture
  - business hours
  - geography
  - transportation
  - food
  - religion/community expectations
- Show evidence, citation, and confidence.
- Allow intentional alt-history/stylized exceptions.

#### Acceptance Criteria

- App can run a plausibility scan for a scene.
- Each warning includes text snippet + supporting source or local research note.
- User can mark warning as resolved, intentional, or needs research.

---

### 6.5.3 Period Language Checker

#### Requirements

- Flag words/phrases likely inappropriate for time period/location.
- Suggest alternatives.
- Distinguish obvious anachronisms from uncertain ones.
- Support user-defined exceptions.
- Support character-specific language differences.

#### Acceptance Criteria

- App can flag modern slang in historical setting.
- Warning includes confidence and, where possible, citation.

---

### 6.5.4 Human Development Research Support

#### Requirements

- Support coming-of-age and age-specific behavior research.
- Store research about:
  - cognitive development
  - emotional maturity
  - social behavior
  - family dynamics
  - peer dynamics
  - age-appropriate language
  - age-appropriate agency
- Avoid medical/psychological overclaiming.

#### Acceptance Criteria

- Research notes can be linked to characters and scenes.
- AI can compare a scene to stored development notes.
- Output includes uncertainty and source citations where applicable.

---

## 6.6 Character Speech, Dialogue, and Voice

### 6.6.1 Character Speech Profile

#### Requirements

Each character can have a speech profile with:

- vocabulary level
- sentence length
- formality
- directness
- humor
- emotional guardedness
- native language
- second-language fluency
- accent intensity
- era/period constraints
- slang use
- profanity use
- filler words
- recurring phrases
- taboo topics
- sample approved dialogue
- things the character would not say

#### Acceptance Criteria

- User can create/edit speech profile.
- Speech profile can be generated from approved dialogue.
- Speech profile is used in dialogue suggestions and checks.

---

### 6.6.2 Character Speech Generation

#### Requirements

Generate dialogue/speech that respects:

- character traits
- age
- education
- period
- location
- native language
- second-language influence
- accent/foreign phrasing level
- current emotional state
- relationship to listener
- scene stakes
- what the character knows
- what the character hides
- intended subtext

#### Example

A 22-year-old Polish man speaking English in the 1940s should not sound like a modern American teenager, and should not be written as a caricature.

#### Output Should Include

- multiple dialogue options
- intended tone/subtext
- rationale
- possible risks, such as “may overemphasize accent”
- option to save as approved voice sample

#### Acceptance Criteria

- User initiates all speech generation.
- Generated dialogue never auto-inserts.
- User can tune accent/native-word intensity.
- Character knowledge boundaries are enforced.

---

### 6.6.3 Dialogue Voice Consistency Checks

#### Requirements

- Compare new dialogue against character speech profile.
- Flag:
  - modern slang
  - wrong formality level
  - excessive accent
  - missing accent/foreign influence where desired
  - unexpected profanity
  - overused catchphrases
  - vocabulary too advanced/simple
  - dialogue that reveals unknown information

#### Acceptance Criteria

- Check provides evidence from speech profile and approved samples.
- User can mark intentional exceptions.

---

### 6.6.4 Audio Voice Metadata Groundwork

V2 should not build full audiobook generation, but it should store metadata that will support V3.

#### Requirements

- Store optional audio voice notes:
  - pitch
  - age sound
  - accent
  - pace
  - tone
  - emotional range
  - narrator notes
  - pronunciation notes
- Store pronunciation dictionary for names, foreign words, invented terms, and places.

#### Acceptance Criteria

- Character profiles can include voice/audio metadata.
- Metadata is exportable and usable by future audio features.

---

## 6.7 Image Generation and Visual Story Bible

### 6.7.1 Project-Context Image Generation

#### Requirements

- User can generate images from:
  - character profile
  - location profile
  - object profile
  - scene summary/text
  - chapter summary
  - research notes
  - arbitrary prompt with selected story context
- Support multiple image styles:
  - realistic
  - cinematic
  - illustration
  - anime
  - fantasy
  - sketch/concept art
  - cover-art concept
- All image generation is user-initiated.
- Generated images never become canon automatically.

#### Acceptance Criteria

- User selects context and style before generation.
- App shows what context will be used.
- Generated images are saved as project assets with metadata.

---

### 6.7.2 Character Profile Image Generation

#### Requirements

- Generate character portraits from explicit and extracted traits.
- Support multiple options/seeds.
- Allow user to lock important traits:
  - approximate age
  - hair
  - build
  - eye color
  - clothing
  - era
  - nationality/cultural context where relevant
  - expression
  - mood
- User can mark image as:
  - inspiration
  - reference
  - canon visual
  - discarded

#### Acceptance Criteria

- Character images link to character profile.
- App records model, prompt, seed, context, and generation settings.
- User can regenerate variations.

---

### 6.7.3 Scene Image Generation

#### Requirements

- Generate images representing a scene using:
  - scene summary
  - location profile
  - characters present
  - time of day
  - mood
  - era
  - spoiler constraints
- Support non-spoiler images for chapter representation.

#### Acceptance Criteria

- User can generate scene image options.
- App prevents future spoilers when requested.
- Scene images link to scene and assets library.

---

### 6.7.4 Location Image Generation

#### Requirements

- Generate location images from location profile and research notes.
- Allow user to edit/regenerate details.
- Label generated images as inspiration unless confirmed as canon visual reference.

#### Acceptance Criteria

- Location image can be linked to location profile.
- App distinguishes historical reference image from generated image.

---

### 6.7.5 Object Image Generation

#### Requirements

- Generate images of important props/objects.
- Support variations and edits.
- Link image to object canon record.

#### Acceptance Criteria

- User can generate an heirloom/watch/letter/etc. image from object profile.
- Generated object images preserve metadata.

---

### 6.7.6 Map Generation

#### Requirements

- Generate or assist with maps for:
  - fictional towns
  - military bases
  - buildings
  - fantasy worlds
  - neighborhood layouts
  - travel routes
- V2 can be basic and inspiration-focused, not a full GIS/editor.

#### Acceptance Criteria

- User can generate simple map concepts.
- Maps can link to location profiles.
- Generated maps are not treated as spatial truth until user confirms.

---

### 6.7.7 Image Prompt Assistance

#### Requirements

- AI helps convert story context into image prompts.
- Prompt drafts show which canon fields are included.
- User can edit/remove prompt details before generation.
- Support prompt variants for different options.

#### Acceptance Criteria

- Prompt is visible and editable before generation.
- App can generate multiple prompt variants.

---

### 6.7.8 Image Editing and Regeneration

#### Requirements

- Regenerate same concept with different seed.
- Regenerate with modified details.
- Basic editing/inpainting workflow if provider supports it.
- Maintain image version history.

#### Acceptance Criteria

- Every image stores prompt, seed, provider, model, source context, and parent image.
- User can compare variants side-by-side.

---

## 6.8 Script Writing Support

### 6.8.1 TV Script Formatting

#### Requirements

- Support TV script project type or mode.
- Formatting elements:
  - scene heading
  - action
  - character cue
  - parenthetical
  - dialogue
  - transition
  - act break
  - teaser/tag where relevant
- Export script format.

#### Acceptance Criteria

- User can create a TV script project.
- Formatting shortcuts work in editor.
- App can distinguish prose feedback from script feedback.

---

### 6.8.2 Movie Screenplay Formatting

#### Requirements

- Support screenplay structure:
  - INT./EXT. headings
  - action lines
  - character dialogue
  - parentheticals
  - transitions
- Script-aware AI suggestions should avoid prose-novel conventions like internal monologue unless appropriate.

#### Acceptance Criteria

- User can write/export screenplay-formatted text.
- Script analysis flags screenplay-specific issues.

---

### 6.8.3 Script Style Analysis

#### Requirements

- Flag:
  - too much prose-like interiority
  - action lines too dense
  - unclear visual action
  - dialogue-heavy scenes with no visual movement
  - format issues
- Support script-specific scene cards and act structure.

#### Acceptance Criteria

- Script checks differ from novel checks.
- User can switch project type or create separate script projects.

---

## 6.9 Content and Audience Controls

### 6.9.1 User-Controlled AI Generation Filters

#### Requirements

- User can configure AI generation filters for:
  - swearing
  - sensitive subjects
  - death
  - depression
  - suicide
  - trauma
  - sexual subjects
  - explicit content
  - violence
  - slurs
  - user-defined exclusions
- Filters apply to AI-generated suggestions only unless user enables evaluation mode.
- Filters should be project-specific.

#### Acceptance Criteria

- App does not add filtered content in AI suggestions when filters are enabled.
- User can view and modify filter settings.

---

### 6.9.2 Audience Consistency Evaluation

#### Requirements

- User can set intended audience/content profile:
  - middle grade
  - YA
  - adult
  - PG
  - PG-13-like
  - R-like
  - explicit/adult
  - custom
- App can flag scenes/chapters inconsistent with target profile.

#### Acceptance Criteria

- App flags swearing/explicit/sensitive-topic deviations.
- User can mark mature content as intentional.

---

### 6.9.3 Sensitive Subject Flagging

#### Requirements

- Flag sensitive topics according to user settings.
- Provide optional craft/research suggestions.
- Avoid moralizing or blocking authorial content.
- Suggest human/expert review when appropriate.

#### Acceptance Criteria

- App can find configured sensitive topics.
- It never presents itself as a sensitivity-reader replacement.

---

### 6.9.4 Sexual Subject Flagging

#### Requirements

- Support configurable detection of:
  - sexual development
  - virginity
  - fetishes
  - roleplay
  - explicit sexual content
  - coercion/consent-related topics
- Respect adult/explicit project mode.

#### Acceptance Criteria

- App can evaluate content against configured audience level.
- Adult projects can disable or relax editorial filters.

---

### 6.9.5 Swearing Level Tracking

#### Requirements

- Track profanity by:
  - story
  - book
  - chapter
  - scene
  - character
- Allow character-specific profanity profile.
- Flag excessive profanity relative to target audience.

#### Acceptance Criteria

- Dashboard/report shows profanity count and distribution.
- User can tune thresholds.

---

### 6.9.6 User-Specified Custom Filters

#### Requirements

- User can define custom rules:
  - avoid certain topics
  - avoid certain tropes
  - avoid specific imagery
  - avoid named words/phrases
  - avoid adding new characters
  - avoid violence to animals
  - avoid pregnancy subplot
  - avoid slurs
- Rules can apply to:
  - AI generation
  - AI evaluation
  - both

#### Acceptance Criteria

- AI generation respects custom filters.
- Evaluation flags violations with evidence.

---

## 6.10 Multi-Provider, Local AI, LAN AI, and Offline Mode

V1+ introduces these foundations. V2 should make them practical.

### 6.10.1 Provider Routing by Feature

#### Requirements

- User can select default provider/model globally.
- User can override provider/model by task type:
  - line edit
  - continuity check
  - arc analysis
  - research
  - summarization
  - image generation
  - dialogue generation
  - name generation
  - local-only tasks
- Support direct providers such as:
  - OpenAI
  - Anthropic
  - Amazon Bedrock
  - Gemini if added
  - local/LAN endpoint
  - OpenRouter or similar multi-provider service

#### Acceptance Criteria

- Provider routing is configurable in settings.
- App shows provider used for each AI operation.
- Provider abstraction prevents task code from depending on a specific provider.

---

### 6.10.2 Local On-Device AI Support

#### Requirements

- Support local model endpoints on Mac.
- Allow local model for:
  - draft brainstorming
  - summarization
  - simple line checks
  - continuity pre-checks
  - offline mode
- Make clear when local model quality may be lower.

#### Acceptance Criteria

- User can configure local endpoint.
- App can run selected tasks without cloud AI.
- Failure states are clear and recoverable.

---

### 6.10.3 Local Network AI Support

#### Requirements

- Support a LAN AI server endpoint.
- Useful for a future home server running on Linux/macOS.
- Allow provider settings per project/task.

#### Acceptance Criteria

- App can connect to local network endpoint.
- Data sent to LAN endpoint is visible in context preview.
- Endpoint configuration is portable.

---

### 6.10.4 Full Offline Mode

#### Requirements

- User can write, edit, search, and use local-only features offline.
- Offline research uses only stored research notes and local model knowledge.
- App never implies it searched web while offline.
- Cloud-only tasks are disabled or queued.

#### Acceptance Criteria

- App starts and works with no internet.
- Offline mode is visually indicated.
- AI features either use local provider or explain unavailable state.

---

### 6.10.5 Cost, Latency, and Privacy Visibility

#### Requirements

- Show approximate provider cost where available.
- Show task latency history.
- Show whether cloud/local/LAN was used.
- Show context sent to provider.
- Let user redact fields from cloud context.

#### Acceptance Criteria

- Each AI output has metadata: provider, model, timestamp, context mode, task type.
- User can inspect AI task history.

---

## 6.11 Data Portability, Backup, Restore, Merge

### 6.11.1 Portable Project Bundles

#### Requirements

- Export complete project including:
  - manuscript
  - story bible
  - research
  - images/assets
  - AI outputs
  - comments
  - contradiction inbox
  - timeline
  - backups
  - settings
  - provider/task metadata excluding secrets by default
- Bundle should be restorable on another Mac/Linux/server install.

#### Acceptance Criteria

- Export/import roundtrip preserves all project data.
- Secrets/API keys are excluded unless explicitly chosen.

---

### 6.11.2 Backup Merge / Import Reconciliation

#### Requirements

- Support merging backups/imports without losing data.
- Identify conflicts:
  - same scene edited in both copies
  - canon fact changed differently
  - duplicate characters
  - conflicting research notes
  - image asset duplicates
- Let user choose keep local, keep imported, merge, duplicate, or manual resolve.

#### Acceptance Criteria

- Merge process never overwrites without confirmation.
- Conflicts are logged and recoverable.

---

### 6.11.3 Home Server Portability

#### Requirements

- App stack should be easy to run on MacBook first, then Linux/macOS home server later.
- Use container-friendly architecture.
- Persistent data stored outside ephemeral containers.
- Support restoring project data from backup on server.
- Avoid hardcoded local paths.

#### Acceptance Criteria

- Developer/user can run app using documented container setup.
- Data directory can be moved or mounted.
- Project loads after migration.

---

## 6.12 V2 UI / UX Areas

### 6.12.1 Idea Development Workspace

Panels:

- idea input
- guided questions
- AI options
- accepted decisions
- generated characters/locations/arcs
- research todo list
- outline draft

### 6.12.2 Advanced Project Dashboard

Panels:

- active projects
- idea inbox
- status
- progress
- near-completion projects
- recent edits
- unresolved issues
- next suggested tasks
- offline/local/cloud status

### 6.12.3 Visual Story Bible

Panels:

- characters
- locations
- objects
- organizations
- timelines
- visual boards
- image generation history
- reference vs generated vs canon images

### 6.12.4 Provider Settings

Panels:

- global default provider
- per-task provider routing
- local endpoint
- LAN endpoint
- API keys
- cost/privacy notes
- offline mode
- redaction settings

### 6.12.5 Content Filter Settings

Panels:

- audience profile
- swearing settings
- sensitive topic settings
- sexual content settings
- custom filters
- generation filters
- evaluation filters
- disabled/explicit project mode

---

## 7. V2 Data Model Additions

### 7.1 New / Expanded Entities

- Idea
- Development Session
- Name Suggestion
- Character Speech Profile
- Dialogue Sample
- Relationship Arc
- Theme Arc
- Setup/Payoff Link
- Research Source
- Research Claim
- Image Asset
- Image Generation Job
- Image Prompt Variant
- Image Version
- Content Filter Rule
- Audience Profile
- Provider Profile
- Task Provider Routing Rule
- AI Task History
- Merge Conflict
- Portable Project Bundle Manifest
- Script Project Metadata
- Script Element

### 7.2 Important Metadata

Every AI-generated artifact should include:

- provider
- model
- task type
- context mode
- prompt/template ID
- source context references
- timestamp
- user action
- accepted/rejected/saved state
- cost estimate if available
- offline/cloud/local/LAN flag

Every generated image should include:

- prompt
- negative prompt if used
- seed
- provider
- model
- style
- size
- source context
- parent image if regenerated/edited
- canon/inspiration/reference/discarded status

---

## 8. V2 AI Behavior Rules

1. AI completions are always user-initiated.
2. AI never changes manuscript text automatically.
3. AI never changes canon automatically.
4. AI never silently adds facts to story bible.
5. AI must show context mode for each output.
6. AI must label assumptions.
7. AI must cite research claims when online research is used.
8. AI must distinguish stored research from model inference.
9. AI must respect content filters for generation.
10. AI must support no-spoiler/character-knowledge modes.
11. AI suggestions should offer multiple options where creative choice matters.
12. AI outputs should be saveable as notes/options rather than inserted.
13. AI-generated images are not canon unless the user marks them as canon visual references.

---

## 9. V2 Acceptance Criteria Summary

V2 is complete when:

- User can start from an idea and build a structured project.
- User can generate context-appropriate names.
- User can manage nonlinear, flashback, and multi-POV structures.
- User can run advanced arc/relationship/setup-payoff analysis.
- User can perform source-aware research and plausibility checks.
- User can create character speech profiles and generate/check dialogue.
- User can generate project-context images with variations and metadata.
- User can write in basic TV/screenplay formats.
- User can configure content/audience filters.
- User can route AI tasks to different providers/models.
- User can use local/LAN AI for selected tasks.
- User can run offline using local capabilities and stored research.
- User can export/restore/merge complete project bundles.
- App remains local-first and personal-use.

---

## 10. V2 Suggested Milestones

### Milestone 1 — Provider and Data Foundations

- Provider routing by task.
- AI task history.
- Improved local/LAN provider config.
- Portable project bundle enhancements.
- Merge/reconciliation foundations.

### Milestone 2 — Idea Development and Naming

- Idea-to-story workflow.
- Character/arc/theme wizards.
- Context-aware name generation.
- Idea dashboard integration.

### Milestone 3 — Complex Structure and Arc Intelligence

- Nonlinear/flashback/multi-POV support.
- Relationship arc analysis.
- Setup/payoff automation.
- Plot health report.

### Milestone 4 — Research-Aware Plausibility

- Source-aware research assistant.
- Historical/location plausibility checks.
- Period language checker.
- Human development research support.

### Milestone 5 — Speech and Dialogue

- Speech profiles.
- Dialogue generation.
- Dialogue voice consistency checks.
- Audio metadata groundwork.

### Milestone 6 — Image Generation

- Image generation framework.
- Character/location/object/scene/chapter image generation.
- Prompt assistance.
- Variations/regeneration/editing basics.
- Visual story bible.

### Milestone 7 — Script and Content Controls

- TV/screenplay formatting.
- Script style checks.
- Audience/content filters.
- Swearing/sensitive/sexual subject tracking.

---

## 11. V2 Risks

| Risk | Impact | Mitigation |
|---|---|---|
| V2 scope is very large | Release may sprawl | Build in milestones; feature flags; prioritize provider/data + idea/arc first |
| AI research hallucinations | Incorrect factual guidance | Require citations, uncertainty, source labels |
| Image generation model limitations | Character consistency may be weak | Treat as inspiration in V2; make canon marking explicit |
| Local AI quality variance | Poor results vs cloud | Show provider quality expectations; allow task routing |
| Complexity overwhelms user | App becomes too heavy | Keep modes/panels optional; hide advanced tools until needed |
| Content filters conflict with author freedom | Annoying warnings | Make filters user-controlled and disable-able |
| Backup/merge complexity | Data loss risk | Conservative merge UI and no silent overwrite |
| Script support distracts from novel core | Scope dilution | Keep script support basic in V2 |

---

## 12. Open Questions for V2

1. Which AI providers should be supported first beyond OpenAI?
2. Which local AI server interface should be preferred initially?
3. Should image generation use cloud provider, local ComfyUI-style workflow, or both?
4. Should image generation be integrated directly or launched via external workflow initially?
5. How strict should content/audience filter defaults be?
6. Should script support be a separate project type or a mode inside the same project?
7. How much research web browsing should be built into the app versus delegated to external AI providers?
8. Should full project bundle format be SQLite + assets, Markdown/JSON + assets, or both?
9. Should V2 include an automated test harness for AI quality, or leave it developer-only?
10. Which V2 features must work entirely offline with local AI?

---

## 13. Explicitly Deferred to V3

- Full AI audiobook generation.
- Advanced image consistency system beyond basic reference/seed workflows.
- Full editable map system.
- Video generation.
- Advanced script production support.
- Collaboration and hosted-user account architecture.
- Publication package workflows beyond basic export.
- SaaS billing/accounts/team permissions.

---

## 14. Explicitly Deferred Beyond V3 / Future SaaS

- Hosted multi-user SaaS.
- User accounts and organizations.
- Paid tiers.
- Usage billing.
- Cloud collaboration.
- Co-author workflows.
- Editor roles with limited edit permissions.
- Public/shared read-only story bibles.
- Hosted asset libraries.
- Marketplace/community templates.
