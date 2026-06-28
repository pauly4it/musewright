# Musewright

Musewright is a local-first AI-assisted story and novel writing platform.

The current implementation is the first MVP foundation slice:

- local HTTP app shell;
- SQLite-backed local persistence through Node's built-in SQLite module;
- project dashboard;
- manuscript hierarchy with chapters and scenes;
- scene editor with autosave;
- scene metadata;
- starter story-bible/research/arc/issue/AI-history tables for later MVP milestones.

## Run Locally

```sh
npm run dev
```

Then open:

```text
http://127.0.0.1:5177
```

By default, local app data is stored in `./MusewrightData`. Override it with:

```sh
MUSEWRIGHT_DATA_DIR=/path/to/MusewrightData npm run dev
```

## Smoke Test

```sh
npm run smoke
```

## MVP Implementation Order

1. Project and manuscript persistence.
2. Canon, research, arcs, and links.
3. AI action framework with OpenAI behind a provider abstraction.
4. Issues, evidence, export, backup, and restore.

AI integration is intentionally not wired yet. The persistence and editor loop comes first so AI output can be staged and applied safely instead of mutating manuscript text directly.
