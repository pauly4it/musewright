const app = document.querySelector("#app");

const state = {
  projects: [],
  activeProject: null,
  nodes: [],
  activeNode: null,
  activeMetadata: null,
  metrics: null,
  saveTimer: null,
  saving: false,
  message: ""
};

async function api(path, options = {}) {
  const response = await fetch(path, {
    headers: {
      "content-type": "application/json",
      ...(options.headers || {})
    },
    ...options,
    body: options.body && typeof options.body !== "string"
      ? JSON.stringify(options.body)
      : options.body
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatDate(value) {
  if (!value) return "Never";
  return new Date(value).toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}

function byTreeOrder(a, b) {
  return (a.sort_order - b.sort_order) || a.title.localeCompare(b.title);
}

function childrenOf(parentId) {
  return state.nodes.filter((node) => (node.parent_id || null) === (parentId || null)).sort(byTreeOrder);
}

function firstScene() {
  return state.nodes.find((node) => node.type === "scene") || null;
}

function activeChapter() {
  if (!state.activeNode) return null;
  if (state.activeNode.type === "chapter") return state.activeNode;
  const parent = state.nodes.find((node) => node.id === state.activeNode.parent_id);
  if (parent?.type === "chapter") return parent;
  return null;
}

function renderTree(parentId = null, depth = 0) {
  const nodes = childrenOf(parentId);
  if (!nodes.length) return "";
  return `
    <ul class="tree-list depth-${depth}">
      ${nodes.map((node) => `
        <li>
          <button class="tree-item ${state.activeNode?.id === node.id ? "is-active" : ""}" data-node-id="${node.id}">
            <span class="tree-kind">${node.type}</span>
            <span>${escapeHtml(node.title)}</span>
            ${node.type === "scene" ? `<span class="tree-count">${node.word_count}w</span>` : ""}
          </button>
          ${renderTree(node.id, depth + 1)}
        </li>
      `).join("")}
    </ul>
  `;
}

function renderDashboard() {
  app.innerHTML = `
    <main class="dashboard">
      <section class="dashboard-header">
        <div>
          <p class="eyebrow">Local-first writing workspace</p>
          <h1>Musewright</h1>
        </div>
        <form id="new-project-form" class="new-project">
          <input name="title" placeholder="New project title" autocomplete="off" required>
          <button type="submit">Create Project</button>
        </form>
      </section>
      <section class="project-list">
        ${state.projects.length ? state.projects.map((project) => `
          <button class="project-row" data-project-id="${project.id}">
            <span>
              <strong>${escapeHtml(project.title)}</strong>
              <small>${escapeHtml(project.project_type)} · ${escapeHtml(project.default_tense)} · ${escapeHtml(project.default_pov)}</small>
            </span>
            <span>${project.word_count || 0} words</span>
            <span>${formatDate(project.updated_at)}</span>
          </button>
        `).join("") : `
          <div class="empty-state">
            <h2>No projects yet</h2>
            <p>Create a project to start the MVP manuscript loop.</p>
          </div>
        `}
      </section>
    </main>
  `;

  document.querySelector("#new-project-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get("title") || "").trim();
    if (!title) return;
    const { project } = await api("/api/projects", {
      method: "POST",
      body: {
        title,
        project_type: "novel",
        writing_mode: "draft",
        default_tense: "past",
        default_pov: "third_limited",
        cloud_ai_allowed: false
      }
    });
    await openProject(project.id);
  });

  document.querySelectorAll("[data-project-id]").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.projectId));
  });
}

function renderWorkspace() {
  const project = state.activeProject;
  const node = state.activeNode;
  const metadata = state.activeMetadata || {};
  const metrics = state.metrics || {};
  const chapter = activeChapter();

  app.innerHTML = `
    <div class="workspace">
      <header class="topbar">
        <button class="back-button" id="back-to-dashboard">Projects</button>
        <div class="project-title">
          <strong>${escapeHtml(project.title)}</strong>
          <span>${escapeHtml(project.default_tense)} · ${escapeHtml(project.default_pov)}</span>
        </div>
        <label class="mode-select">
          Mode
          <select disabled>
            <option>Draft</option>
            <option>Line Edit</option>
            <option>Continuity</option>
          </select>
        </label>
        <div class="status-pill">AI: not configured</div>
        <div class="status-pill">${project.cloud_ai_allowed ? "Cloud AI allowed" : "Cloud AI blocked"}</div>
        <div class="save-state">${state.saving ? "Saving..." : state.message || "Saved"}</div>
      </header>

      <aside class="sidebar">
        <div class="sidebar-section">
          <h2>Manuscript</h2>
          <div class="tree-actions">
            <button id="add-chapter">Chapter</button>
            <button id="add-scene" ${chapter ? "" : "disabled"}>Scene</button>
          </div>
          ${renderTree()}
        </div>
        <div class="sidebar-section compact">
          <h2>Story Bible</h2>
          <button id="quick-character">Add Character</button>
        </div>
        <div class="sidebar-section compact">
          <h2>Research</h2>
          <button id="quick-research">Add Note</button>
        </div>
      </aside>

      <main class="editor-pane">
        ${node ? `
          <div class="editor-header">
            <input id="node-title" class="title-input" value="${escapeHtml(node.title)}">
            <span class="node-type">${escapeHtml(node.type)}</span>
          </div>
          ${node.type === "scene" ? `
            <section class="metadata-row">
              <label>POV<input id="meta-pov" value="${escapeHtml(metadata.pov_character_id || "")}" placeholder="Character"></label>
              <label>Location<input id="meta-location" value="${escapeHtml(metadata.location_id || "")}" placeholder="Location"></label>
              <label>Story date<input id="meta-date" value="${escapeHtml(metadata.story_date || "")}" placeholder="Date/time"></label>
              <label>Status<input id="node-status" value="${escapeHtml(node.status || "draft")}"></label>
            </section>
          ` : `
            <section class="metadata-row">
              <label>Status<input id="node-status" value="${escapeHtml(node.status || "draft")}"></label>
            </section>
          `}
          <textarea id="scene-editor" class="scene-editor" spellcheck="true" placeholder="Start writing...">${escapeHtml(node.content_markdown || "")}</textarea>
          ${node.type === "scene" ? `
            <section class="scene-notes">
              <label>Purpose<textarea id="meta-purpose">${escapeHtml(metadata.purpose || "")}</textarea></label>
              <label>Outcome<textarea id="meta-outcome">${escapeHtml(metadata.outcome || "")}</textarea></label>
            </section>
          ` : ""}
        ` : `
          <div class="empty-state">
            <h2>Select a scene</h2>
            <p>Create or select a manuscript node to begin drafting.</p>
          </div>
        `}
      </main>

      <aside class="context-pane">
        <div class="tabs">
          <button class="is-active">Context</button>
          <button disabled>AI</button>
          <button disabled>Issues</button>
        </div>
        <section class="context-card">
          <h2>Current Surface</h2>
          <dl>
            <dt>Type</dt><dd>${escapeHtml(node?.type || "None")}</dd>
            <dt>Words</dt><dd id="metric-words">${metrics.wordCount ?? node?.word_count ?? 0}</dd>
            <dt>Sentences</dt><dd id="metric-sentences">${metrics.sentenceCount ?? 0}</dd>
            <dt>Paragraphs</dt><dd id="metric-paragraphs">${metrics.paragraphCount ?? 0}</dd>
          </dl>
        </section>
        <section class="context-card">
          <h2>Repeated Words</h2>
          ${metrics.repeatedWords?.length ? `
            <ul class="repeat-list" id="repeat-list">
              ${metrics.repeatedWords.map((item) => `<li>${escapeHtml(item.word)} <span>${item.count}</span></li>`).join("")}
            </ul>
          ` : `<p class="muted" id="repeat-list">No repeated-word report yet.</p>`}
        </section>
        <section class="context-card">
          <h2>AI Governance</h2>
          <p>AI actions will be user-initiated and staged. No generated text will be inserted automatically.</p>
        </section>
      </aside>
    </div>
  `;

  bindWorkspaceEvents();
}

function bindWorkspaceEvents() {
  document.querySelector("#back-to-dashboard").addEventListener("click", async () => {
    state.activeProject = null;
    state.activeNode = null;
    await loadProjects();
  });

  document.querySelectorAll("[data-node-id]").forEach((button) => {
    button.addEventListener("click", () => openNode(button.dataset.nodeId));
  });

  document.querySelector("#add-chapter").addEventListener("click", async () => {
    const { node } = await api(`/api/projects/${state.activeProject.id}/manuscript-nodes`, {
      method: "POST",
      body: {
        type: "chapter",
        title: `Chapter ${childrenOf(null).length + 1}`
      }
    });
    await refreshProject(node.id);
  });

  const addScene = document.querySelector("#add-scene");
  if (addScene) {
    addScene.addEventListener("click", async () => {
      const chapter = activeChapter();
      if (!chapter) return;
      const existing = childrenOf(chapter.id).filter((child) => child.type === "scene").length;
      const { node } = await api(`/api/projects/${state.activeProject.id}/manuscript-nodes`, {
        method: "POST",
        body: {
          parent_id: chapter.id,
          type: "scene",
          title: `Scene ${existing + 1}`
        }
      });
      await refreshProject(node.id);
    });
  }

  const quickCharacter = document.querySelector("#quick-character");
  quickCharacter.addEventListener("click", async () => {
    const name = prompt("Character name");
    if (!name) return;
    await api(`/api/projects/${state.activeProject.id}/canon-entities`, {
      method: "POST",
      body: { type: "character", name }
    });
    state.message = "Character saved";
    renderWorkspace();
  });

  const quickResearch = document.querySelector("#quick-research");
  quickResearch.addEventListener("click", async () => {
    const title = prompt("Research note title");
    if (!title) return;
    await api(`/api/projects/${state.activeProject.id}/research-notes`, {
      method: "POST",
      body: { title }
    });
    state.message = "Research note saved";
    renderWorkspace();
  });

  const title = document.querySelector("#node-title");
  const editor = document.querySelector("#scene-editor");
  const status = document.querySelector("#node-status");
  const metaInputs = [
    "#meta-pov",
    "#meta-location",
    "#meta-date",
    "#meta-purpose",
    "#meta-outcome"
  ].map((selector) => document.querySelector(selector)).filter(Boolean);

  [title, editor, status, ...metaInputs].filter(Boolean).forEach((input) => {
    input.addEventListener("input", scheduleSave);
  });
}

function scheduleSave() {
  clearTimeout(state.saveTimer);
  state.saving = true;
  state.message = "";
  const saveState = document.querySelector(".save-state");
  if (saveState) saveState.textContent = "Saving...";
  state.saveTimer = setTimeout(saveActiveNode, 450);
}

async function saveActiveNode() {
  const node = state.activeNode;
  if (!node) return;
  const title = document.querySelector("#node-title")?.value || node.title;
  const content = document.querySelector("#scene-editor")?.value || "";
  const status = document.querySelector("#node-status")?.value || node.status;
  const response = await api(`/api/manuscript-nodes/${node.id}`, {
    method: "PATCH",
    body: {
      title,
      content_markdown: content,
      status
    }
  });
  state.activeNode = response.node;
  state.metrics = response.metrics;

  if (node.type === "scene") {
    const metadataResponse = await api(`/api/manuscript-nodes/${node.id}/scene-metadata`, {
      method: "PATCH",
      body: {
        pov_character_id: document.querySelector("#meta-pov")?.value || "",
        location_id: document.querySelector("#meta-location")?.value || "",
        story_date: document.querySelector("#meta-date")?.value || "",
        purpose: document.querySelector("#meta-purpose")?.value || "",
        outcome: document.querySelector("#meta-outcome")?.value || ""
      }
    });
    state.activeMetadata = metadataResponse.metadata;
  }

  const index = state.nodes.findIndex((item) => item.id === node.id);
  if (index >= 0) state.nodes[index] = state.activeNode;
  state.saving = false;
  state.message = "Saved";
  updateSavedIndicators();
}

function updateSavedIndicators() {
  const saveState = document.querySelector(".save-state");
  if (saveState) saveState.textContent = state.message || "Saved";
  const wordMetric = document.querySelector("#metric-words");
  const sentenceMetric = document.querySelector("#metric-sentences");
  const paragraphMetric = document.querySelector("#metric-paragraphs");
  if (wordMetric) wordMetric.textContent = state.metrics?.wordCount ?? 0;
  if (sentenceMetric) sentenceMetric.textContent = state.metrics?.sentenceCount ?? 0;
  if (paragraphMetric) paragraphMetric.textContent = state.metrics?.paragraphCount ?? 0;
  const repeatList = document.querySelector("#repeat-list");
  if (repeatList && state.metrics?.repeatedWords?.length) {
    repeatList.outerHTML = `
      <ul class="repeat-list" id="repeat-list">
        ${state.metrics.repeatedWords.map((item) => `<li>${escapeHtml(item.word)} <span>${item.count}</span></li>`).join("")}
      </ul>
    `;
  }
  document.querySelectorAll("[data-node-id]").forEach((button) => {
    if (button.dataset.nodeId !== state.activeNode?.id) return;
    const count = button.querySelector(".tree-count");
    if (count) count.textContent = `${state.activeNode.word_count}w`;
  });
}

async function loadProjects() {
  const { projects } = await api("/api/projects");
  state.projects = projects;
  renderDashboard();
}

async function openProject(projectId) {
  const [{ project }, { nodes }] = await Promise.all([
    api(`/api/projects/${projectId}`),
    api(`/api/projects/${projectId}/manuscript-nodes`)
  ]);
  state.activeProject = project;
  state.nodes = nodes;
  const scene = firstScene();
  if (scene) {
    await openNode(scene.id, false);
  } else {
    renderWorkspace();
  }
}

async function refreshProject(activeNodeId = state.activeNode?.id) {
  const { nodes } = await api(`/api/projects/${state.activeProject.id}/manuscript-nodes`);
  state.nodes = nodes;
  if (activeNodeId) {
    await openNode(activeNodeId, false);
  } else {
    renderWorkspace();
  }
}

async function openNode(nodeId, rerender = true) {
  const { node, metadata, metrics } = await api(`/api/manuscript-nodes/${nodeId}`);
  state.activeNode = node;
  state.activeMetadata = metadata;
  state.metrics = metrics;
  state.message = "Saved";
  if (rerender) renderWorkspace();
  else renderWorkspace();
}

loadProjects().catch((error) => {
  app.innerHTML = `
    <main class="dashboard">
      <div class="empty-state">
        <h1>Musewright failed to start</h1>
        <p>${escapeHtml(error.message)}</p>
      </div>
    </main>
  `;
});
