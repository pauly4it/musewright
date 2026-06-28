export const MANUSCRIPT_NODE_TYPES = Object.freeze([
  "book",
  "part",
  "chapter",
  "scene",
  "beat"
]);

export const CANON_ENTITY_TYPES = Object.freeze([
  "character",
  "location",
  "object",
  "event",
  "organization",
  "rule",
  "plot_thread",
  "theme",
  "vocabulary",
  "research_fact",
  "generic"
]);

export const ISSUE_STATUSES = Object.freeze([
  "open",
  "resolved",
  "ignored",
  "intentional",
  "false_positive",
  "deferred"
]);

export const ISSUE_CATEGORIES = Object.freeze([
  "prose",
  "tense",
  "pov",
  "canon",
  "character",
  "timeline",
  "research",
  "pacing",
  "style"
]);

export const WRITING_MODES = Object.freeze([
  "draft",
  "line_edit",
  "continuity",
  "developmental"
]);

export function requireEnum(value, allowed, fieldName) {
  if (!allowed.includes(value)) {
    throw new Error(`${fieldName} must be one of: ${allowed.join(", ")}`);
  }
  return value;
}

export function nowIso() {
  return new Date().toISOString();
}

export function normalizeString(value, fallback = "") {
  if (typeof value !== "string") return fallback;
  return value.trim();
}

export function parseJsonArray(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function parseJsonObject(value) {
  if (!value) return {};
  if (typeof value === "object" && !Array.isArray(value)) return value;
  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}
