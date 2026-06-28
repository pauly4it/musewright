import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  CANON_ENTITY_TYPES,
  MANUSCRIPT_NODE_TYPES,
  normalizeString,
  nowIso,
  parseJsonArray,
  parseJsonObject,
  requireEnum
} from "../../domain/src/constants.mjs";
import { wordCount } from "../../text/src/metrics.mjs";

function boolToInt(value) {
  return value ? 1 : 0;
}

function intToBool(value) {
  return value === 1 || value === true;
}

function json(value) {
  return JSON.stringify(value ?? null);
}

function parseProject(row) {
  if (!row) return null;
  return {
    ...row,
    cloud_ai_allowed: intToBool(row.cloud_ai_allowed)
  };
}

function parseManuscriptNode(row) {
  if (!row) return null;
  return {
    ...row,
    content_json: parseJsonObject(row.content_json),
    word_count: Number(row.word_count || 0)
  };
}

function parseSceneMetadata(row) {
  if (!row) return null;
  return {
    ...row,
    characters_present: parseJsonArray(row.characters_present)
  };
}

function parseCanonEntity(row) {
  if (!row) return null;
  return {
    ...row,
    aliases: parseJsonArray(row.aliases),
    fields_json: parseJsonObject(row.fields_json)
  };
}

function parseResearchNote(row) {
  if (!row) return null;
  return row;
}

function parseArcRecord(row) {
  if (!row) return null;
  return {
    ...row,
    major_beats: parseJsonArray(row.major_beats)
  };
}

export class MusewrightStore {
  constructor(dataDir) {
    this.dataDir = path.resolve(dataDir || "./MusewrightData");
    mkdirSync(this.dataDir, { recursive: true });
    mkdirSync(path.join(this.dataDir, "projects"), { recursive: true });
    this.dbPath = path.join(this.dataDir, "app.sqlite");
    this.db = new DatabaseSync(this.dbPath);
    this.db.exec("PRAGMA foreign_keys = ON");
    this.migrate();
  }

  migrate() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS projects (
        id TEXT PRIMARY KEY,
        owner_id TEXT,
        title TEXT NOT NULL,
        description TEXT NOT NULL DEFAULT '',
        project_type TEXT NOT NULL DEFAULT 'novel',
        status TEXT NOT NULL DEFAULT 'active',
        writing_mode TEXT NOT NULL DEFAULT 'draft',
        default_tense TEXT NOT NULL DEFAULT 'past',
        default_pov TEXT NOT NULL DEFAULT 'third_limited',
        cloud_ai_allowed INTEGER NOT NULL DEFAULT 0,
        data_path TEXT NOT NULL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS manuscript_nodes (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        parent_id TEXT REFERENCES manuscript_nodes(id) ON DELETE CASCADE,
        type TEXT NOT NULL,
        title TEXT NOT NULL,
        sort_order INTEGER NOT NULL DEFAULT 0,
        content_json TEXT NOT NULL DEFAULT '{}',
        content_text TEXT NOT NULL DEFAULT '',
        content_markdown TEXT NOT NULL DEFAULT '',
        status TEXT NOT NULL DEFAULT 'draft',
        summary TEXT NOT NULL DEFAULT '',
        word_count INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_manuscript_project_parent
        ON manuscript_nodes(project_id, parent_id, sort_order);

      CREATE TABLE IF NOT EXISTS scene_metadata (
        scene_id TEXT PRIMARY KEY REFERENCES manuscript_nodes(id) ON DELETE CASCADE,
        pov_character_id TEXT,
        location_id TEXT,
        story_date TEXT NOT NULL DEFAULT '',
        story_order INTEGER,
        characters_present TEXT NOT NULL DEFAULT '[]',
        purpose TEXT NOT NULL DEFAULT '',
        conflict TEXT NOT NULL DEFAULT '',
        outcome TEXT NOT NULL DEFAULT '',
        tone TEXT NOT NULL DEFAULT '',
        notes TEXT NOT NULL DEFAULT '',
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS canon_entities (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        type TEXT NOT NULL,
        name TEXT NOT NULL,
        aliases TEXT NOT NULL DEFAULT '[]',
        description TEXT NOT NULL DEFAULT '',
        fields_json TEXT NOT NULL DEFAULT '{}',
        origin TEXT NOT NULL DEFAULT 'manual',
        approval_status TEXT NOT NULL DEFAULT 'confirmed',
        confidence TEXT NOT NULL DEFAULT '',
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_canon_project_type
        ON canon_entities(project_id, type, name);

      CREATE TABLE IF NOT EXISTS links (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        source_type TEXT NOT NULL,
        source_id TEXT NOT NULL,
        target_type TEXT NOT NULL,
        target_id TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT '',
        created_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_links_source
        ON links(project_id, source_type, source_id);

      CREATE TABLE IF NOT EXISTS research_notes (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        title TEXT NOT NULL,
        body TEXT NOT NULL DEFAULT '',
        source_url TEXT NOT NULL DEFAULT '',
        citation TEXT NOT NULL DEFAULT '',
        excerpt TEXT NOT NULL DEFAULT '',
        summary TEXT NOT NULL DEFAULT '',
        uncertainty_status TEXT NOT NULL DEFAULT 'unconfirmed',
        approval_status TEXT NOT NULL DEFAULT 'unconfirmed',
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS arc_records (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        type TEXT NOT NULL DEFAULT 'story',
        title TEXT NOT NULL,
        description TEXT NOT NULL DEFAULT '',
        start_state TEXT NOT NULL DEFAULT '',
        target_state TEXT NOT NULL DEFAULT '',
        major_beats TEXT NOT NULL DEFAULT '[]',
        status TEXT NOT NULL DEFAULT 'draft',
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS ai_actions (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        action_type TEXT NOT NULL,
        source_surface_type TEXT NOT NULL,
        source_surface_id TEXT NOT NULL,
        selection_range TEXT NOT NULL DEFAULT '',
        context_preset_id TEXT,
        provider_id TEXT NOT NULL DEFAULT '',
        model TEXT NOT NULL DEFAULT '',
        prompt_template_id TEXT NOT NULL DEFAULT '',
        context_summary TEXT NOT NULL DEFAULT '',
        input_snapshot TEXT NOT NULL DEFAULT '{}',
        output TEXT NOT NULL DEFAULT '{}',
        output_schema_version TEXT NOT NULL DEFAULT '1',
        rationale TEXT NOT NULL DEFAULT '',
        assumptions TEXT NOT NULL DEFAULT '[]',
        cost_metadata TEXT NOT NULL DEFAULT '{}',
        status TEXT NOT NULL DEFAULT 'staged',
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS ai_output_dispositions (
        id TEXT PRIMARY KEY,
        ai_action_id TEXT NOT NULL REFERENCES ai_actions(id) ON DELETE CASCADE,
        output_index INTEGER NOT NULL DEFAULT 0,
        disposition TEXT NOT NULL,
        applied_by_user TEXT NOT NULL DEFAULT 'local',
        applied_at TEXT NOT NULL,
        target_type TEXT NOT NULL DEFAULT '',
        target_id TEXT NOT NULL DEFAULT ''
      );

      CREATE TABLE IF NOT EXISTS issues (
        id TEXT PRIMARY KEY,
        project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        category TEXT NOT NULL,
        severity TEXT NOT NULL DEFAULT 'low',
        confidence TEXT NOT NULL DEFAULT '',
        source_type TEXT NOT NULL DEFAULT 'manual',
        linked_target_type TEXT NOT NULL DEFAULT '',
        linked_target_id TEXT NOT NULL DEFAULT '',
        title TEXT NOT NULL,
        description TEXT NOT NULL DEFAULT '',
        evidence_json TEXT NOT NULL DEFAULT '[]',
        suggestion TEXT NOT NULL DEFAULT '',
        status TEXT NOT NULL DEFAULT 'open',
        resolution_note TEXT NOT NULL DEFAULT '',
        created_by_ai_action_id TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS audit_events (
        id TEXT PRIMARY KEY,
        project_id TEXT,
        event_type TEXT NOT NULL,
        actor TEXT NOT NULL DEFAULT 'local',
        target_type TEXT NOT NULL DEFAULT '',
        target_id TEXT NOT NULL DEFAULT '',
        metadata_json TEXT NOT NULL DEFAULT '{}',
        created_at TEXT NOT NULL
      );
    `);
  }

  close() {
    this.db.close();
  }

  audit(projectId, eventType, targetType, targetId, metadata = {}) {
    this.db.prepare(`
      INSERT INTO audit_events (id, project_id, event_type, actor, target_type, target_id, metadata_json, created_at)
      VALUES (?, ?, ?, 'local', ?, ?, ?, ?)
    `).run(randomUUID(), projectId, eventType, targetType, targetId, json(metadata), nowIso());
  }

  createProject(input = {}) {
    const id = randomUUID();
    const createdAt = nowIso();
    const title = normalizeString(input.title, "Untitled Project") || "Untitled Project";
    const projectPath = path.join(this.dataDir, "projects", id);
    mkdirSync(projectPath, { recursive: true });
    for (const child of ["assets", "imports", "exports", "backups", "attachments"]) {
      mkdirSync(path.join(projectPath, child), { recursive: true });
    }

    this.db.prepare(`
      INSERT INTO projects (
        id, owner_id, title, description, project_type, status, writing_mode,
        default_tense, default_pov, cloud_ai_allowed, data_path, created_at, updated_at
      ) VALUES (?, NULL, ?, ?, ?, 'active', ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      title,
      normalizeString(input.description),
      normalizeString(input.project_type, "novel") || "novel",
      normalizeString(input.writing_mode, "draft") || "draft",
      normalizeString(input.default_tense, "past") || "past",
      normalizeString(input.default_pov, "third_limited") || "third_limited",
      boolToInt(input.cloud_ai_allowed),
      projectPath,
      createdAt,
      createdAt
    );

    const book = this.createManuscriptNode(id, {
      type: "book",
      title: "Book 1"
    });
    const chapter = this.createManuscriptNode(id, {
      parent_id: book.id,
      type: "chapter",
      title: "Chapter 1"
    });
    this.createManuscriptNode(id, {
      parent_id: chapter.id,
      type: "scene",
      title: "Scene 1"
    });
    this.audit(id, "project.created", "project", id, { title });
    return this.getProject(id);
  }

  listProjects() {
    return this.db.prepare(`
      SELECT
        p.*,
        COALESCE(SUM(m.word_count), 0) AS word_count,
        MAX(m.updated_at) AS last_manuscript_update
      FROM projects p
      LEFT JOIN manuscript_nodes m ON m.project_id = p.id
      GROUP BY p.id
      ORDER BY p.updated_at DESC
    `).all().map((row) => ({
      ...parseProject(row),
      word_count: Number(row.word_count || 0)
    }));
  }

  getProject(id) {
    return parseProject(this.db.prepare("SELECT * FROM projects WHERE id = ?").get(id));
  }

  touchProject(projectId) {
    this.db.prepare("UPDATE projects SET updated_at = ? WHERE id = ?").run(nowIso(), projectId);
  }

  nextSortOrder(projectId, parentId) {
    const row = this.db.prepare(`
      SELECT COALESCE(MAX(sort_order), 0) + 1 AS next_order
      FROM manuscript_nodes
      WHERE project_id = ? AND parent_id IS ?
    `).get(projectId, parentId ?? null);
    return Number(row?.next_order || 1);
  }

  createManuscriptNode(projectId, input = {}) {
    const type = requireEnum(input.type || "scene", MANUSCRIPT_NODE_TYPES, "type");
    const id = randomUUID();
    const createdAt = nowIso();
    const contentMarkdown = String(input.content_markdown || "");
    const title = normalizeString(input.title, type === "scene" ? "Untitled Scene" : "Untitled") || "Untitled";
    const sortOrder = Number(input.sort_order || this.nextSortOrder(projectId, input.parent_id));

    this.db.prepare(`
      INSERT INTO manuscript_nodes (
        id, project_id, parent_id, type, title, sort_order, content_json,
        content_text, content_markdown, status, summary, word_count, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, '{}', ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      projectId,
      input.parent_id || null,
      type,
      title,
      sortOrder,
      contentMarkdown,
      contentMarkdown,
      normalizeString(input.status, "draft") || "draft",
      normalizeString(input.summary),
      wordCount(contentMarkdown),
      createdAt,
      createdAt
    );

    if (type === "scene") {
      this.db.prepare(`
        INSERT INTO scene_metadata (scene_id, characters_present, updated_at)
        VALUES (?, '[]', ?)
      `).run(id, createdAt);
    }
    this.touchProject(projectId);
    this.audit(projectId, "manuscript_node.created", "manuscript_node", id, { type, title });
    return this.getManuscriptNode(id);
  }

  listManuscriptNodes(projectId) {
    return this.db.prepare(`
      SELECT * FROM manuscript_nodes
      WHERE project_id = ?
      ORDER BY COALESCE(parent_id, ''), sort_order, created_at
    `).all(projectId).map(parseManuscriptNode);
  }

  getManuscriptNode(id) {
    return parseManuscriptNode(this.db.prepare("SELECT * FROM manuscript_nodes WHERE id = ?").get(id));
  }

  updateManuscriptNode(id, input = {}) {
    const current = this.getManuscriptNode(id);
    if (!current) return null;
    const updatedAt = nowIso();
    const title = input.title === undefined ? current.title : normalizeString(input.title, current.title);
    const contentMarkdown = input.content_markdown === undefined
      ? current.content_markdown
      : String(input.content_markdown || "");
    const status = input.status === undefined ? current.status : normalizeString(input.status, current.status);
    const summary = input.summary === undefined ? current.summary : String(input.summary || "");

    this.db.prepare(`
      UPDATE manuscript_nodes
      SET title = ?, content_text = ?, content_markdown = ?, status = ?, summary = ?,
          word_count = ?, updated_at = ?
      WHERE id = ?
    `).run(title, contentMarkdown, contentMarkdown, status, summary, wordCount(contentMarkdown), updatedAt, id);
    this.touchProject(current.project_id);
    this.audit(current.project_id, "manuscript_node.updated", "manuscript_node", id);
    return this.getManuscriptNode(id);
  }

  getSceneMetadata(sceneId) {
    return parseSceneMetadata(this.db.prepare("SELECT * FROM scene_metadata WHERE scene_id = ?").get(sceneId));
  }

  updateSceneMetadata(sceneId, input = {}) {
    const node = this.getManuscriptNode(sceneId);
    if (!node || node.type !== "scene") return null;
    const current = this.getSceneMetadata(sceneId) || {
      pov_character_id: "",
      location_id: "",
      story_date: "",
      story_order: null,
      characters_present: [],
      purpose: "",
      conflict: "",
      outcome: "",
      tone: "",
      notes: ""
    };
    const updatedAt = nowIso();
    const data = {
      pov_character_id: input.pov_character_id ?? current.pov_character_id ?? "",
      location_id: input.location_id ?? current.location_id ?? "",
      story_date: input.story_date ?? current.story_date ?? "",
      story_order: input.story_order === "" || input.story_order === undefined ? current.story_order : Number(input.story_order),
      characters_present: Array.isArray(input.characters_present) ? input.characters_present : current.characters_present,
      purpose: input.purpose ?? current.purpose ?? "",
      conflict: input.conflict ?? current.conflict ?? "",
      outcome: input.outcome ?? current.outcome ?? "",
      tone: input.tone ?? current.tone ?? "",
      notes: input.notes ?? current.notes ?? ""
    };

    this.db.prepare(`
      INSERT INTO scene_metadata (
        scene_id, pov_character_id, location_id, story_date, story_order,
        characters_present, purpose, conflict, outcome, tone, notes, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(scene_id) DO UPDATE SET
        pov_character_id = excluded.pov_character_id,
        location_id = excluded.location_id,
        story_date = excluded.story_date,
        story_order = excluded.story_order,
        characters_present = excluded.characters_present,
        purpose = excluded.purpose,
        conflict = excluded.conflict,
        outcome = excluded.outcome,
        tone = excluded.tone,
        notes = excluded.notes,
        updated_at = excluded.updated_at
    `).run(
      sceneId,
      data.pov_character_id,
      data.location_id,
      data.story_date,
      Number.isFinite(data.story_order) ? data.story_order : null,
      json(data.characters_present),
      data.purpose,
      data.conflict,
      data.outcome,
      data.tone,
      data.notes,
      updatedAt
    );
    this.touchProject(node.project_id);
    this.audit(node.project_id, "scene_metadata.updated", "scene", sceneId);
    return this.getSceneMetadata(sceneId);
  }

  listCanonEntities(projectId) {
    return this.db.prepare(`
      SELECT * FROM canon_entities
      WHERE project_id = ?
      ORDER BY type, name
    `).all(projectId).map(parseCanonEntity);
  }

  createCanonEntity(projectId, input = {}) {
    const id = randomUUID();
    const createdAt = nowIso();
    const type = requireEnum(input.type || "generic", CANON_ENTITY_TYPES, "type");
    const name = normalizeString(input.name, "Untitled Entity") || "Untitled Entity";
    this.db.prepare(`
      INSERT INTO canon_entities (
        id, project_id, type, name, aliases, description, fields_json,
        origin, approval_status, confidence, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      projectId,
      type,
      name,
      json(Array.isArray(input.aliases) ? input.aliases : []),
      String(input.description || ""),
      json(input.fields_json || {}),
      normalizeString(input.origin, "manual") || "manual",
      normalizeString(input.approval_status, "confirmed") || "confirmed",
      normalizeString(input.confidence),
      createdAt,
      createdAt
    );
    this.touchProject(projectId);
    this.audit(projectId, "canon_entity.created", "canon_entity", id, { type, name });
    return parseCanonEntity(this.db.prepare("SELECT * FROM canon_entities WHERE id = ?").get(id));
  }

  listResearchNotes(projectId) {
    return this.db.prepare(`
      SELECT * FROM research_notes
      WHERE project_id = ?
      ORDER BY updated_at DESC
    `).all(projectId).map(parseResearchNote);
  }

  createResearchNote(projectId, input = {}) {
    const id = randomUUID();
    const createdAt = nowIso();
    const title = normalizeString(input.title, "Untitled Research Note") || "Untitled Research Note";
    this.db.prepare(`
      INSERT INTO research_notes (
        id, project_id, title, body, source_url, citation, excerpt, summary,
        uncertainty_status, approval_status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      projectId,
      title,
      String(input.body || ""),
      normalizeString(input.source_url),
      String(input.citation || ""),
      String(input.excerpt || ""),
      String(input.summary || ""),
      normalizeString(input.uncertainty_status, "unconfirmed") || "unconfirmed",
      normalizeString(input.approval_status, "unconfirmed") || "unconfirmed",
      createdAt,
      createdAt
    );
    this.touchProject(projectId);
    this.audit(projectId, "research_note.created", "research_note", id, { title });
    return parseResearchNote(this.db.prepare("SELECT * FROM research_notes WHERE id = ?").get(id));
  }

  listArcRecords(projectId) {
    return this.db.prepare(`
      SELECT * FROM arc_records
      WHERE project_id = ?
      ORDER BY type, title
    `).all(projectId).map(parseArcRecord);
  }

  createArcRecord(projectId, input = {}) {
    const id = randomUUID();
    const createdAt = nowIso();
    const title = normalizeString(input.title, "Untitled Arc") || "Untitled Arc";
    this.db.prepare(`
      INSERT INTO arc_records (
        id, project_id, type, title, description, start_state,
        target_state, major_beats, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      projectId,
      normalizeString(input.type, "story") || "story",
      title,
      String(input.description || ""),
      String(input.start_state || ""),
      String(input.target_state || ""),
      json(Array.isArray(input.major_beats) ? input.major_beats : []),
      normalizeString(input.status, "draft") || "draft",
      createdAt,
      createdAt
    );
    this.touchProject(projectId);
    this.audit(projectId, "arc_record.created", "arc_record", id, { title });
    return parseArcRecord(this.db.prepare("SELECT * FROM arc_records WHERE id = ?").get(id));
  }
}
