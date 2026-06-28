# PRD + Technical Spec: Local Single-File Character Builder

## 1. Product Overview

### Product Name
Working name: **Character Builder Studio**

### Product Type
A local, single-file HTML application with embedded CSS and JavaScript. The tool helps create, save, organize, randomize, and export character profiles for fiction writing and image generation.

### Primary Use Cases
The tool serves two equally important use cases:

1. **Writing-focused character development**
   - Build characters with names, identity, appearance, behaviors, personality, mannerisms, relationships, summary, brief description, and backstory.
   - Generate reusable character sheets, summaries, and writing notes.

2. **Image-generation character design**
   - Build structured visual character references.
   - Generate plain English prompts, structured prompts, model-style prompts, negative prompts, and consistency notes for repeated character generation.

### Core Principle
The tool should reduce blank-page friction. Users should be able to select from rich lists of traits, visually scan choices, randomize unlocked fields, and customize anything with free-form text.

---

## 2. Goals

### Product Goals
- Provide a fast, visual, local-first character builder.
- Support both narrative writing and image-generation prompt creation.
- Include robust trait libraries so the user does not need to invent everything manually.
- Allow custom options for every trait category.
- Support multi-select fields where appropriate.
- Save multiple characters locally.
- Support export/import for portability and backup.
- Support character variants such as casual look, formal look, fantasy look, cyberpunk look, younger version, older version, etc.
- Provide randomization with field locks.
- Include lightweight visual representations through icons, emoji, CSS cards, color swatches, and optional uploaded reference images.
- Keep the entire tool contained in one local HTML file with no required external dependencies.

### Non-Goals for Initial Version
- No backend server required.
- No required internet access.
- No required third-party API.
- No true AI generation unless an optional integration is configured later.
- No collaborative editing.
- No cloud sync.
- No complex relationship graph in v1.
- No full image generation inside the app.

---

## 3. Target User

### Primary User
A writer and image-generation user who wants to build character profiles for:
- Fiction writing
- Visual character references
- Image prompt consistency
- Worldbuilding
- Character variants
- Story planning

### User Preferences
- Local-first.
- No dependency on cloud services.
- Useful for both prose and prompt creation.
- Visual chip/card-based UI preferred over a spreadsheet-like form.
- Wants extensive options but does not want the default UI to feel overwhelming.
- Comfortable with sensitive or blunt trait options because this is a personal private tool.
- Wants male/female gender options for v1, with gender-specific fields shown conditionally but hidden fields recoverable when useful.

---

## 4. Platform Requirements

### Delivery Format
- One `.html` file.
- Includes all CSS and JavaScript inline.
- No build system required.
- No external assets required.
- Runs by opening the file in a browser.

### Browser Support
Target modern desktop browsers:
- Chrome
- Edge
- Firefox
- Safari

### Storage
The app must support:
- Browser `localStorage` autosave.
- Manual JSON export.
- Manual JSON import.
- Character list stored locally.
- Custom options stored locally.

### Optional File Handling
The app should support optional uploaded reference images:
- Face reference
- Body reference
- Outfit reference
- Pose reference
- Moodboard/reference notes

Uploaded images may be stored as base64 data URLs in localStorage, but the app should warn the user that many images may increase storage usage. A lightweight implementation may store image previews only or allow the user to clear image data.

---

## 5. Information Architecture

The app should have three main areas:

### 5.1 Left Sidebar: Character Library
Contains:
- New character button
- Search characters
- Character list
- Tags/filtering if simple enough
- Duplicate character
- Delete character
- Import JSON
- Export all JSON

Each saved character should show:
- Name
- Gender
- Age or age range
- Short summary
- Tags
- Last updated timestamp

### 5.2 Main Builder Area
A hybrid UI with sections and visual selection cards/chips.

Default visible sections:
1. Identity
2. Core Appearance
3. Clothing Style
4. Behaviors & Mannerisms
5. Basic Personality
6. Description, Summary, Backstory
7. Character Variants

Collapsed advanced sections:
1. Advanced Face & Body
2. Advanced Personality & Psychology
3. Writing Voice & Character Arc
4. Image Generation Details
5. Optional Hidden/Gender-Specific Fields
6. Relationships
7. Reference Images
8. Custom Trait Library

### 5.3 Right Preview/Export Panel
Live output panel with tabs:
1. Character Summary
2. Full Character Sheet
3. Writing Notes
4. Image Prompt
5. Structured Image Prompt
6. Model-Specific Prompt Formats
7. Negative Prompt
8. Consistency Notes
9. JSON Preview

The right panel should include copy buttons for each output.

---

## 6. Core Features

## 6.1 Character Creation and Management

### Requirements
The user must be able to:
- Create a new character.
- Edit an existing character.
- Save automatically.
- Manually save.
- Duplicate a character.
- Delete a character.
- Search/filter saved characters.
- Export one character as JSON.
- Export all characters as JSON.
- Import JSON backup.

### Character List Requirements
Each character record should include:
- Unique ID
- Created timestamp
- Updated timestamp
- Full name
- Short description
- Gender
- Age
- Apparent age
- Tags
- Variants
- Full structured character data

---

## 6.2 Identity Section

### Default Fields
- Full name
- Nickname/alias
- Gender
  - Male
  - Female
- Pronouns
  - He/him
  - She/her
  - Custom
- Exact age
- Apparent age range
  - Child
  - Teen
  - Young adult
  - Adult
  - Middle-aged
  - Older adult
  - Elderly
  - Custom
- Role/archetype
  - Protagonist
  - Antagonist
  - Supporting character
  - Mentor
  - Rival
  - Love interest
  - Friend
  - Villain
  - Antihero
  - Comic relief
  - Authority figure
  - Custom
- Genre/world preset
  - Contemporary realistic
  - Fantasy
  - Sci-fi
  - Cyberpunk
  - Historical
  - Romance/drama
  - Horror/thriller
  - Custom

### Behavior
- Gender selection should affect which gender-specific fields are visible by default.
- Hidden fields can be manually added through an “Add hidden/special fields” control.

---

## 6.3 Appearance Section

The appearance system must be detailed but organized into visible and advanced sections.

### 6.3.1 Core Appearance Fields

#### Hair Color
Single-select with custom option:
- Black
- Dark brown
- Medium brown
- Light brown
- Blonde
- Platinum blonde
- Red
- Auburn
- Gray
- White
- Dyed black
- Dyed red
- Blue
- Pink
- Purple
- Green
- Multicolor
- Bald/shaved
- Custom

Visual representation:
- Color swatches.

#### Hair Style
Single-select or multi-select if needed:
- Buzz cut
- Shaved
- Short crop
- Crew cut
- Side part
- Slicked back
- Messy
- Tousled
- Bob
- Lob
- Pixie cut
- Shoulder-length
- Long straight
- Long layered
- Ponytail
- Bun
- Braids
- Locs
- Undercut
- Mohawk
- Half-up
- Custom

Visual representation:
- Emoji/icon cards or simple silhouette cards.

#### Hair Texture
Single-select:
- Straight
- Slightly wavy
- Wavy
- Curly
- Coily
- Kinky/coiled
- Frizzy
- Fine
- Thick
- Wiry
- Silky
- Custom

#### Eye Color
Single-select:
- Brown
- Dark brown
- Hazel
- Amber
- Green
- Blue
- Gray
- Violet
- Black
- Heterochromia
- Unusual/fantasy color
- Custom

Visual representation:
- Color swatches.

#### Complexion
Single-select:
- Very fair
- Fair
- Light
- Medium
- Olive
- Tan
- Brown
- Dark brown
- Deep
- Freckled
- Ruddy
- Pale
- Weathered
- Custom

#### Skin Type / Skin Detail
Multi-select:
- Smooth
- Clear
- Freckled
- Mole marks
- Acne-prone
- Scarred
- Weathered
- Wrinkled
- Oily
- Dry
- Rough
- Soft
- Sun-damaged
- Tattooed
- Pierced
- Custom

#### Body Type
Single-select:
- Slim
- Lean
- Average
- Athletic
- Curvy
- Stocky
- Heavyset
- Muscular
- Broad
- Petite
- Tall and lanky
- Compact
- Custom

#### Build
Single-select:
- Narrow build
- Average build
- Broad build
- Delicate build
- Solid build
- Powerful build
- Wiry build
- Soft build
- Custom

#### Musculature
Single-select:
- No visible muscle
- Soft
- Lightly toned
- Lean muscle
- Athletic
- Muscular
- Very muscular
- Bodybuilder-like
- Strong but not defined
- Custom

#### Height
Fields:
- Exact height
- General height category

Height categories:
- Very short
- Short
- Average
- Tall
- Very tall
- Custom

---

## 6.3.2 Advanced Face & Body Section

Collapsed by default.

### Facial Features
Multi-select plus custom:
- Oval face
- Round face
- Square jaw
- Sharp jawline
- Soft jawline
- High cheekbones
- Full cheeks
- Hollow cheeks
- Strong brow
- Delicate brow
- Straight nose
- Roman nose
- Button nose
- Wide nose
- Narrow nose
- Full lips
- Thin lips
- Bow-shaped lips
- Wide smile
- Crooked smile
- Dimples
- Heavy eyelids
- Almond-shaped eyes
- Deep-set eyes
- Wide-set eyes
- Close-set eyes
- Custom

### Facial Hair
Gender-specific visible default for male, hidden-addable for female.
Options:
- None
- Clean-shaven
- Stubble
- Short beard
- Full beard
- Goatee
- Mustache
- Sideburns
- Patchy beard
- Scruffy
- Custom

### Body Hair
Options:
- None/minimal
- Light
- Moderate
- Heavy
- Chest hair
- Arm hair
- Leg hair
- Back hair
- Groomed
- Shaved/waxed
- Custom

### Makeup
Gender-specific visible default for female, hidden-addable for male.
Options:
- None
- Natural makeup
- Minimal makeup
- Glam makeup
- Smoky eye
- Winged eyeliner
- Goth makeup
- Heavy eyeliner
- Red lipstick
- Nude lipstick
- Glossy lips
- Bold eyeshadow
- Fantasy makeup
- Custom

### Nail Polish
Gender-specific visible default for female, hidden-addable for male.
Options:
- None
- Clear polish
- Nude
- Red
- Black
- White
- Pink
- Blue
- Purple
- Green
- Metallic
- Glitter
- Chipped polish
- French manicure
- Custom

### Nail Type
Gender-specific visible default for female, hidden-addable for male.
Options:
- Short natural
- Medium natural
- Long natural
- Short manicured
- Long manicured
- Almond
- Coffin
- Stiletto
- Square
- Rounded
- Acrylic
- Gel
- Chipped/rough
- Custom

### Marks and Modifiers
Multi-select:
- Scars
- Tattoos
- Piercings
- Birthmark
- Freckles
- Beauty mark
- Missing tooth
- Gold tooth
- Prosthetic
- Glasses
- Sunglasses
- Custom

---

## 6.4 Clothing Style and Outfit Examples

### Clothing Style
Multi-select or single-select depending on UI choice:
- Casual
- Minimalist
- Business casual
- Formal
- Streetwear
- Athleisure
- Outdoorsy
- Vintage
- Punk
- Goth
- Grunge
- Bohemian
- Preppy
- Luxury/designer
- Working-class practical
- Academic
- Artistic
- Fantasy adventurer
- Medieval
- Cyberpunk
- Sci-fi uniform
- Military-inspired
- Horror/slasher
- Romantic/dramatic
- Custom

### Clothing Detail Fields
- Preferred colors
- Preferred fabrics
- Fit
  - Loose
  - Relaxed
  - Tailored
  - Tight
  - Oversized
  - Layered
  - Custom
- Clothing condition
  - Clean
  - Worn
  - Faded
  - Damaged
  - Expensive
  - Handmade
  - Practical
  - Custom
- Accessories
  - Watch
  - Rings
  - Necklace
  - Earrings
  - Bracelet
  - Belt
  - Hat
  - Scarf
  - Bag
  - Gloves
  - Glasses
  - Custom

### Outfit Examples
Each character should support multiple outfit examples.

Fields per outfit:
- Outfit name
- Context
  - Everyday
  - Work
  - Formal
  - Date
  - Combat/action
  - Travel
  - Sleepwear
  - Party
  - Fantasy
  - Cyberpunk
  - Historical
  - Custom
- Top
- Bottom
- Shoes
- Outerwear
- Accessories
- Colors
- Notes

The app should include a button:
- “Generate outfit example from style”

This generation can be rule-based using selected clothing style, genre, and personality.

---

## 6.5 Character Variants

### Requirement
Each character can have multiple variants.

Examples:
- Default
- Casual look
- Formal look
- Work look
- Fantasy version
- Cyberpunk version
- Younger version
- Older version
- Villain version
- Alternate universe version
- Image generation reference version

### Variant Fields
Each variant should be able to override:
- Appearance notes
- Hair
- Clothing
- Makeup/nails
- Accessories
- Prompt style
- Outfit examples
- Summary notes
- Reference images

### UI Behavior
- Every character has one default variant.
- User can duplicate a variant.
- User can rename a variant.
- User can delete non-default variants.
- Exports should allow current variant only or all variants.

---

## 6.6 Behaviors and Mannerisms

### Requirement
Behaviors and mannerisms must be multi-select, categorized, and support custom tags.

### Categories

#### Speech
- Speaks softly
- Speaks quickly
- Speaks slowly
- Interrupts
- Uses precise language
- Uses slang
- Avoids contractions
- Tells stories
- Uses sarcasm
- Pauses often
- Laughs nervously
- Rarely speaks
- Custom

#### Posture
- Upright posture
- Slouches
- Leans forward
- Crosses arms
- Keeps shoulders tense
- Relaxed stance
- Takes up space
- Tries to seem smaller
- Custom

#### Social Habits
- Avoids eye contact
- Holds eye contact too long
- Smiles easily
- Rarely smiles
- Touches people casually
- Keeps physical distance
- Watches before speaking
- Dominates conversations
- Custom

#### Nervous Habits
- Bites nails
- Taps fingers
- Bounces leg
- Fidgets with jewelry
- Picks at sleeves
- Adjusts glasses
- Clears throat
- Rubs neck
- Twirls hair
- Custom

#### Emotional Tells
- Jaw tightens when angry
- Eyes narrow when suspicious
- Looks away when lying
- Smiles when uncomfortable
- Goes quiet when upset
- Talks more when anxious
- Laughs when scared
- Custom

#### Movement
- Graceful
- Clumsy
- Quick movements
- Slow deliberate movements
- Heavy steps
- Quiet steps
- Restless
- Still and controlled
- Custom

#### Gaze and Expression
- Intense gaze
- Wandering eyes
- Warm expression
- Blank expression
- Smirks often
- Raised eyebrow
- Looks tired
- Looks amused
- Custom

---

## 6.7 Personality and Psychology

### Basic Personality Section
Visible by default.

Fields:
- Personality traits
- Temperament
- Values
- Fears
- Desires
- Strengths
- Weaknesses/flaws
- Secrets
- Goals

### Advanced Personality Section
Collapsed by default.

Fields:
- Inner conflict
- External conflict
- Core wound
- Misbelief
- Motivation
- Moral code
- Contradictions
- Coping mechanisms
- Attachment style
- Relationship pattern
- Decision-making style
- Stress response
- What they want
- What they need
- What they hide
- What changes them

### Writing-Focused Fields
Collapsed by default.

Fields:
- Narrative role
- Character arc
- Dialogue style
- Internal voice
- First impression
- How others describe them
- How they describe themselves
- Symbol/motif
- Recurring image
- Scene ideas
- Relationship notes

---

## 6.8 Relationships

### Version 1 Requirement
Use a simple text field for relationship notes.

Fields:
- Family
- Friends
- Romantic relationships
- Rivals
- Enemies
- Mentors
- Allies
- General relationship notes

### Future Enhancement
Linked relationship entries:
- Relationship target character
- Relationship type
- Relationship status
- Conflict
- History
- Notes

---

## 6.9 Description, Summary, and Backstory

Each profile must include:

### Brief Description
A short readable description, usually 1–3 sentences.

### Summary
A concise summary of the character’s role, appearance, personality, and purpose.

### Backstory
A longer free-form backstory field.

### Generated Drafts
The tool should offer rule-based generation for:
- Brief description
- Summary
- Backstory starter
- Image prompt
- Outfit prompt
- Personality summary

Generated text should be editable.

---

## 6.10 Image Generation Support

### Prompt Outputs
The tool must support multiple prompt export formats:

1. Plain English prompt
2. Structured prompt
3. Model-style prompt formats
4. Negative prompt
5. Character consistency prompt

### Plain English Prompt
Example structure:
“[Name] is a [age] [gender] with [hair], [eyes], [complexion], [body type/build], and [notable facial features]. They usually wear [clothing style]. Their mannerisms include [mannerisms].”

### Structured Prompt
Sections:
- Subject
- Age/gender
- Face
- Hair
- Eyes
- Skin/complexion
- Body/build
- Clothing
- Accessories
- Pose/mannerisms
- Mood/expression
- Setting/context
- Style
- Lighting
- Camera/framing
- Consistency notes
- Negative prompt

### Model-Specific Formats
Initial options:
- Generic image prompt
- Stable Diffusion / Flux style
- Midjourney-style
- Character reference prompt
- Concise prompt
- Detailed prompt

### Negative Prompt Suggestions
The tool should include default negative prompt components, editable by the user:
- inconsistent face
- changing eye color
- changing hair color
- wrong age
- distorted hands
- extra fingers
- missing fingers
- bad anatomy
- duplicate person
- unrealistic proportions
- mismatched outfit
- wrong clothing style
- low detail
- blurry
- out of frame

### Character Consistency Section
The tool should identify core immutable traits:
- Hair color
- Hair style
- Eye color
- Complexion
- Facial features
- Height category
- Body type/build
- Signature clothing
- Signature accessory
- Distinctive marks

User can mark traits as “core” manually.

Prompt output should include:
“Keep consistent: [core traits].”

---

## 6.11 Randomization

### Requirement
The app must support controlled randomization with locks.

### Randomization Options
- Randomize full character.
- Fill only empty fields.
- Randomize current section.
- Randomize appearance only.
- Randomize personality only.
- Randomize clothing only.
- Randomize name only.
- Randomize outfit example.
- Randomize current variant.

### Trait Locks
Each field or section should have a lock toggle.

If locked:
- Randomization does not change that value.
- Generated summaries and prompts still use the locked value.

### Genre-Aware Randomization
Randomization should account for selected genre:
- Contemporary realistic
- Fantasy
- Sci-fi
- Cyberpunk
- Historical
- Romance/drama
- Horror/thriller

Example:
- Cyberpunk may bias toward dyed hair, techwear, piercings, neon accents, implants.
- Fantasy may bias toward cloaks, leather, armor, unusual eye colors.
- Contemporary realistic may bias toward everyday clothing and realistic traits.

---

## 6.12 Visual Selection System

### Requirement
Options should be represented with visual cards/chips where useful.

### Visual Types
- Color swatches for hair, eyes, clothing colors, nail polish.
- Emoji/icon cards for clothing style, behaviors, archetypes.
- CSS silhouettes or simple diagrams for body type/build.
- Texture pattern cards for hair texture or fabric.
- Optional uploaded image references.

### Custom Options
Every trait category must support:
- Custom text entry.
- Add custom option to current character only.
- Save custom option to reusable library.

---

## 6.13 Reference Images

### Requirement
The user can optionally add reference images.

Image slots:
- Face
- Body
- Outfit
- Pose
- Moodboard
- Other

Fields per image:
- Label
- Notes
- Image data or preview
- Associated variant

### Local Storage Concern
Because images can make localStorage large:
- Show warning when adding images.
- Allow clearing image data.
- Allow exporting character without images.
- Allow exporting character with images.

---

## 6.14 Custom Option Memory

### Requirement
When the user adds a custom option, they can choose whether to save it for future use.

Example:
- Custom hair style: “asymmetric shaved side with long fringe”
- Save to reusable hair styles list.

### Storage
Custom option library saved in localStorage.

Structure:
- Category
- Label
- Optional visual metadata
- Created timestamp
- Usage count

---

## 6.15 Contradiction Warnings

### Requirement
The app should detect obvious contradictions.

Examples:
- Hair style “bald/shaved” plus hair length “long.”
- Age “12” plus apparent age “elderly.”
- Gender male but female-only field active without explicit user override.
- “No visible muscle” plus “bodybuilder-like.”
- “No makeup” plus “heavy eyeliner.”
- “No nail polish” plus “black nail polish.”
- “Clean-shaven” plus “full beard.”

### UI
Warnings should be non-blocking.
The user can ignore them.

---

## 6.16 Completeness Meter

### Requirement
The app should show character completeness across three dimensions:

1. Visual completeness
2. Writing completeness
3. Prompt completeness

### Example Calculation
Visual completeness:
- Name
- Age
- Gender
- Hair
- Eyes
- Complexion
- Body type
- Height
- Clothing
- Distinctive features

Writing completeness:
- Summary
- Backstory
- Personality
- Goals
- Fears
- Relationships
- Mannerisms

Prompt completeness:
- Core appearance
- Clothing
- Consistency traits
- Prompt style
- Negative prompt

### UI
Display:
- Percent complete
- Missing key fields
- Suggested next action

---

## 6.17 Export and Copy Features

### Export Types
- Full character sheet as Markdown
- Short character summary
- Backstory only
- Image generation prompt
- Structured image prompt
- Negative prompt
- Character consistency prompt
- JSON backup
- All characters JSON backup

### Copy Buttons
Every preview/export panel should include a copy button.

### Download Buttons
Downloads:
- Single character `.json`
- All characters `.json`
- Single character `.md`
- Prompt `.txt`

---

## 6.18 Optional AI / Local Model Integration

### Initial Version
No required AI connection.

### Supported Initial Behavior
- Rule-based text generation.
- Rule-based randomization.
- Copyable “ask an AI” prompt.

### Optional Future Integration
Support optional configuration for:
- OpenAI-compatible API endpoint
- Local LLM endpoint
- Ollama
- LM Studio
- Text Generation WebUI
- Custom endpoint

### Optional AI Actions
- Generate backstory
- Improve summary
- Generate outfit examples
- Generate image prompt
- Expand personality
- Suggest contradictions
- Generate variants

### Requirement
The tool must remain fully usable without configuring AI.

---

## 7. Data Model

### Top-Level App State

```json
{
  "version": "1.0.0",
  "characters": [],
  "customOptions": {},
  "settings": {
    "autosave": true,
    "defaultGenre": "Contemporary realistic",
    "theme": "dark",
    "storeImages": true
  }
}
```

### Character Object

```json
{
  "id": "char_123",
  "createdAt": "2026-06-24T00:00:00.000Z",
  "updatedAt": "2026-06-24T00:00:00.000Z",
  "identity": {
    "fullName": "",
    "nickname": "",
    "gender": "Female",
    "pronouns": "",
    "exactAge": "",
    "apparentAge": "",
    "role": "",
    "genre": "",
    "tags": []
  },
  "appearance": {
    "hairColor": "",
    "hairStyle": "",
    "hairTexture": "",
    "eyeColor": "",
    "complexion": "",
    "skinDetails": [],
    "bodyType": "",
    "build": "",
    "musculature": "",
    "heightExact": "",
    "heightCategory": "",
    "facialFeatures": [],
    "facialHair": "",
    "bodyHair": "",
    "makeup": "",
    "nailPolish": "",
    "nailType": "",
    "marks": []
  },
  "clothing": {
    "styles": [],
    "preferredColors": [],
    "fabrics": [],
    "fit": "",
    "condition": "",
    "accessories": [],
    "outfits": []
  },
  "behavior": {
    "speech": [],
    "posture": [],
    "socialHabits": [],
    "nervousHabits": [],
    "emotionalTells": [],
    "movement": [],
    "gazeExpression": [],
    "custom": []
  },
  "personality": {
    "traits": [],
    "temperament": "",
    "values": [],
    "fears": [],
    "desires": [],
    "strengths": [],
    "flaws": [],
    "secrets": "",
    "goals": [],
    "innerConflict": "",
    "externalConflict": "",
    "coreWound": "",
    "misbelief": "",
    "motivation": "",
    "moralCode": "",
    "contradictions": "",
    "copingMechanisms": [],
    "stressResponse": "",
    "whatTheyWant": "",
    "whatTheyNeed": "",
    "whatTheyHide": ""
  },
  "writing": {
    "briefDescription": "",
    "summary": "",
    "backstory": "",
    "narrativeRole": "",
    "characterArc": "",
    "dialogueStyle": "",
    "internalVoice": "",
    "firstImpression": "",
    "howOthersDescribeThem": "",
    "howTheyDescribeThemselves": "",
    "symbolMotif": "",
    "sceneIdeas": ""
  },
  "relationships": {
    "notes": "",
    "family": "",
    "friends": "",
    "romantic": "",
    "rivals": "",
    "enemies": "",
    "mentors": "",
    "allies": ""
  },
  "imageGeneration": {
    "coreTraits": [],
    "stylePreset": "",
    "lighting": "",
    "cameraFraming": "",
    "setting": "",
    "pose": "",
    "mood": "",
    "negativePrompt": "",
    "notes": ""
  },
  "variants": [],
  "referenceImages": [],
  "locks": {}
}
```

### Outfit Object

```json
{
  "id": "outfit_123",
  "name": "",
  "context": "",
  "top": "",
  "bottom": "",
  "shoes": "",
  "outerwear": "",
  "accessories": "",
  "colors": [],
  "notes": ""
}
```

### Variant Object

```json
{
  "id": "variant_123",
  "name": "Default",
  "description": "",
  "overrides": {
    "appearance": {},
    "clothing": {},
    "imageGeneration": {},
    "writing": {}
  },
  "referenceImages": []
}
```

### Reference Image Object

```json
{
  "id": "img_123",
  "slot": "Face",
  "label": "",
  "notes": "",
  "dataUrl": "",
  "variantId": ""
}
```

---

## 8. UI Requirements

### Layout
Use a three-column responsive desktop layout:

1. Left sidebar: character library.
2. Center: character builder form.
3. Right sidebar: live previews and exports.

On smaller screens:
- Left sidebar collapses.
- Right preview becomes a tabbed drawer.
- Builder becomes single column.

### Style
- Clean, modern, app-like.
- Dark mode preferred.
- Visual chips/cards.
- Section accordions.
- Clear save/export controls.
- No external fonts required.

### Required UI Components
- Searchable character list
- Trait chip grid
- Color swatches
- Multi-select chips
- Single-select cards
- Custom text field per category
- Add custom option button
- Lock toggles
- Randomize buttons
- Completeness meter
- Warning panel
- Preview/export tabs
- Copy buttons
- Import/export buttons
- Reference image upload cards
- Variant selector

---

## 9. Functional Requirements

### FR1: Create Character
The user can create a new blank character.

Acceptance criteria:
- New character appears in library.
- Character receives unique ID.
- Autosave begins after creation.

### FR2: Edit Character
The user can edit all character fields.

Acceptance criteria:
- Changes update live preview.
- Changes persist in localStorage.
- Updated timestamp changes.

### FR3: Custom Options
Each option category supports a custom value.

Acceptance criteria:
- User can enter a custom value.
- User can apply it to current character.
- User can optionally save it to reusable options.

### FR4: Multi-Select Fields
Fields like mannerisms, behaviors, skin details, accessories, and personality traits support multiple selections.

Acceptance criteria:
- Multiple chips can be selected.
- Selected chips appear visually active.
- Values are saved to character data.

### FR5: Conditional Gender Fields
Gender affects visible fields.

Acceptance criteria:
- Female default shows makeup, nail polish, nail type.
- Male default shows facial hair more prominently.
- Hidden fields can be manually added for any character.

### FR6: Variants
The user can create multiple variants.

Acceptance criteria:
- Default variant exists.
- User can add, duplicate, rename, and delete variants.
- Variant fields can override base character details.

### FR7: Randomization with Locks
The user can randomize character fields while preserving locked values.

Acceptance criteria:
- Locked fields remain unchanged.
- Randomization can apply to whole character or specific section.
- Fill-empty mode does not overwrite existing fields.

### FR8: Live Summary
The app generates a readable character summary.

Acceptance criteria:
- Summary updates as traits change.
- User can copy summary.
- User can manually edit saved summary fields separately.

### FR9: Image Prompt Export
The app generates image prompts.

Acceptance criteria:
- Plain English prompt available.
- Structured prompt available.
- Model-style prompt available.
- Negative prompt available.
- Consistency notes available.
- Each has copy button.

### FR10: Local Save
Characters save locally.

Acceptance criteria:
- Refreshing browser preserves data.
- Multiple characters remain available.
- User can clear local data intentionally.

### FR11: Import/Export
The app supports JSON import/export.

Acceptance criteria:
- Export one character.
- Export all characters.
- Import valid JSON.
- Handle malformed JSON gracefully.

### FR12: Reference Images
The app supports optional reference image uploads.

Acceptance criteria:
- User can upload image.
- Preview displays in app.
- User can label image.
- User can delete image.
- User can choose export with or without images.

### FR13: Contradiction Warnings
The app detects obvious contradictions.

Acceptance criteria:
- Warning appears when contradictory traits are selected.
- Warning does not block saving.
- Warning explains the conflict.

### FR14: Completeness Meter
The app calculates completeness.

Acceptance criteria:
- Visual completeness score.
- Writing completeness score.
- Prompt completeness score.
- Missing fields shown.

### FR15: Markdown Export
The app exports a full character sheet as Markdown.

Acceptance criteria:
- Output is readable.
- Organized by section.
- Includes base character and selected variant.

---

## 10. Rule-Based Generation

### Summary Generation
The app should generate summaries from selected fields.

Template example:
“[Name] is a [age/apparent age] [gender] with [hair description], [eye color] eyes, [complexion] skin, and a [body type/build] frame. They tend to [behavior/mannerism summary] and usually dress in [clothing style]. [Brief personality/role sentence].”

### Backstory Starter
Rule-based backstory starter should use:
- Role
- Genre
- Goals
- Fears
- Core wound
- Relationships
- Secrets

### Outfit Generation
Based on:
- Clothing style
- Genre
- Gender
- Context
- Personality
- Color preferences

### Prompt Generation
Based on:
- Appearance
- Clothing
- Mannerisms
- Pose
- Mood
- Setting
- Consistency traits

---

## 11. Technical Architecture

### File Structure
Since this is a single-file app:

```text
character-builder.html
  - HTML markup
  - <style> block
  - <script> block
```

### JavaScript Architecture
Use plain JavaScript.

Suggested modules inside script:
- `state`
- `storage`
- `data/options`
- `render`
- `events`
- `characterActions`
- `variantActions`
- `randomizer`
- `generators`
- `exporters`
- `validators`
- `imageHandler`

### No Required Dependencies
Do not use:
- React
- Vue
- external CSS framework
- npm packages
- external images
- external fonts

### Data Persistence
Use localStorage keys:
- `characterBuilder.characters`
- `characterBuilder.customOptions`
- `characterBuilder.settings`

### Autosave
Autosave on:
- field change
- chip select
- variant change
- image upload/delete
- custom option save

Debounce save by approximately 250–500ms.

---

## 12. Security and Privacy

### Local-First Privacy
- No network calls by default.
- No analytics.
- No external tracking.
- No remote storage.
- No external images loaded by default.

### Optional API Integration
If future AI integration is added:
- Must be opt-in.
- Must clearly show endpoint.
- Must not send data unless user presses an explicit action button.
- API key should be stored locally only if user chooses.

---

## 13. Accessibility

### Requirements
- Keyboard navigable.
- Buttons and controls have visible labels.
- Color swatches include text labels.
- Selected state is not color-only.
- Sufficient contrast in dark mode.
- Image upload controls have text alternatives.
- Textareas are resizable or large enough for comfortable editing.

---

## 14. Performance Requirements

### Expected Scale
- 100+ saved characters.
- 10+ variants per character.
- 20+ custom options per category.
- Reference images optional and potentially storage-heavy.

### Performance Goals
- App loads quickly from local file.
- UI updates immediately for common edits.
- Character switching feels instant.
- Prompt generation is immediate.

### Storage Warning
If image data makes localStorage large, warn user:
“Reference images may exceed browser storage limits. Consider exporting backups or disabling image storage.”

---

## 15. Future Enhancements

### V1.1
- Tags and favorites for characters.
- Character comparison view.
- More genre-specific randomization tables.
- Better outfit generator.
- More prompt templates.
- Export selected variant only.

### V1.2
- Linked relationships between saved characters.
- Timeline fields.
- Character arc planner.
- Scene-specific prompt generator.
- Relationship dynamics generator.

### V2
- Optional local LLM/API integration.
- Optional OpenAI-compatible endpoint.
- Optional Ollama/LM Studio integration.
- AI-assisted summary/backstory/outfit/prompt generation.
- Semantic search over character library.
- Moodboard board view.

---

## 16. Build Phases

### Phase 1: Core Single-Character Builder
- Single HTML file scaffold.
- Identity fields.
- Core appearance.
- Clothing style.
- Behaviors/mannerisms.
- Basic personality.
- Description/summary/backstory.
- Live preview.
- Copy buttons.

### Phase 2: Local Save and Character Library
- localStorage save/load.
- Multiple characters.
- Search character list.
- Duplicate/delete.
- JSON import/export.

### Phase 3: Visual Options and Custom Library
- Chips/cards/swatches.
- Custom option fields.
- Save custom options.
- Better option libraries.

### Phase 4: Variants and Outfits
- Variant system.
- Multiple outfits.
- Rule-based outfit generation.
- Variant-aware prompt export.

### Phase 5: Prompt Exports and Consistency
- Plain prompt.
- Structured prompt.
- Model-style prompts.
- Negative prompt.
- Core immutable traits.

### Phase 6: Advanced Features
- Randomize with locks.
- Completeness meter.
- Contradiction warnings.
- Reference image uploads.
- Optional AI endpoint configuration placeholder.

---

## 17. MVP Acceptance Criteria

The first usable version is complete when:

- The app runs as one local HTML file.
- The user can create and save multiple characters.
- The user can select from predefined options for all required character fields.
- Every field supports custom input.
- Multi-select fields work for behaviors, mannerisms, skin details, accessories, and personality traits.
- Gender affects default visible fields.
- Hidden gender-specific fields can be added manually.
- The app supports full name, gender, age, appearance, behaviors, mannerisms, clothing style, outfit examples, brief description, summary, and backstory.
- The app supports multiple variants per character.
- The app supports localStorage save and JSON import/export.
- The app supports live character summary generation.
- The app supports image-generation prompt exports.
- The app supports negative prompt and consistency notes.
- The app supports randomization with locks.
- The app includes contradiction warnings.
- The app includes completeness meters.
- The app includes optional reference image uploads.
- No internet connection is required.
- No external dependencies are required.

---

## 18. Recommended Default Implementation

The recommended default build should be:

- Single `character-builder.html` file.
- Dark-mode app UI.
- Three-column desktop layout.
- Left character library.
- Center builder with accordion sections.
- Right live preview/export panel.
- Visual chips and swatches.
- Multiple saved characters.
- Multiple variants per character.
- Local autosave.
- JSON import/export.
- Markdown export.
- Randomize with locks.
- Custom options remembered locally.
- Rule-based summaries, backstories, outfits, and prompts.
- Optional uploaded reference image slots.
- Optional AI/local endpoint configuration reserved for future enhancement.

The app should prioritize usefulness and speed over perfect visual polish. The most important experience is that the user can rapidly assemble a character from rich selectable options, customize anything, save multiple profiles, and export writing or image-generation-ready text.