import { mkdtempSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import assert from "node:assert/strict";
import { MusewrightStore } from "../packages/db/src/store.mjs";

const dir = mkdtempSync(path.join(os.tmpdir(), "musewright-smoke-"));
const store = new MusewrightStore(dir);

try {
  const project = store.createProject({
    title: "Smoke Test Novel",
    project_type: "novel",
    default_tense: "past",
    default_pov: "third_limited"
  });
  assert.equal(project.title, "Smoke Test Novel");

  const nodes = store.listManuscriptNodes(project.id);
  assert.equal(nodes.filter((node) => node.type === "scene").length, 1);

  const scene = nodes.find((node) => node.type === "scene");
  const updated = store.updateManuscriptNode(scene.id, {
    title: "Opening Scene",
    content_markdown: "Aleksander waited by the barracks door. He looked away, then looked back.",
    status: "draft"
  });
  assert.equal(updated.title, "Opening Scene");
  assert.equal(updated.word_count, 12);

  const metadata = store.updateSceneMetadata(scene.id, {
    pov_character_id: "Aleksander",
    location_id: "Barracks",
    story_date: "June 1943, evening",
    purpose: "Introduce the hidden letter",
    outcome: "Aleksander decides to keep quiet"
  });
  assert.equal(metadata.pov_character_id, "Aleksander");

  const character = store.createCanonEntity(project.id, {
    type: "character",
    name: "Aleksander Nowak",
    description: "Guarded and observant."
  });
  assert.equal(character.type, "character");

  const research = store.createResearchNote(project.id, {
    title: "Barracks Layout",
    body: "User-provided notes about the barracks layout."
  });
  assert.equal(research.title, "Barracks Layout");

  const arc = store.createArcRecord(project.id, {
    title: "Isolation to trust",
    type: "character",
    target_state: "Aleksander accepts help."
  });
  assert.equal(arc.type, "character");

  console.log("Smoke test passed");
} finally {
  store.close();
  rmSync(dir, { recursive: true, force: true });
}
