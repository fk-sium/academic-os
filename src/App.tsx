import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowDownToLine, ArrowUpRight, BookOpen, ChartNoAxesCombined,
  Check, ChevronDown, Command, FileSpreadsheet, FileText, FolderOpen,
  GraduationCap, Layers3, Library, Lightbulb, Menu, Microscope, Moon,
  Plus, Search, Settings2, Sun, Target, Trash2, Upload, X,
} from "lucide-react";
import { academicDb, type DatasetRecord, type KnowledgeNote, type LearningPath, type LiteratureItem, type ResearchIdea } from "./data/db";
import { correlationAndRegression, duplicateRowCount, histogram, missingByColumn, numericColumn, pairedNumericRows } from "./data/statistics";
import LiteratureManager from "./components/LiteratureManager";
import ResearchWorkspace from "./components/ResearchWorkspace";
import KnowledgeLibrary from "./components/KnowledgeLibrary";
import LearningWorkspace from "./components/LearningWorkspace";

type ModuleId = "overview" | "research" | "statistics" | "knowledge" | "learning";
type RecordKind = "idea" | "note" | "path" | "dataset";
type AnyRecord = ResearchIdea | KnowledgeNote | LearningPath | DatasetRecord;
const now = () => new Date().toISOString();
const uid = () => crypto.randomUUID();
const modules = [
  { id: "research" as const, title: "Research Lab", description: "Ideas, literature, projects and academic writing.", icon: Microscope, tone: "violet" },
  { id: "statistics" as const, title: "Statistics Lab", description: "Import datasets and calculate reproducible statistics.", icon: ChartNoAxesCombined, tone: "blue" },
  { id: "knowledge" as const, title: "Knowledge Base", description: "Keep concepts, notes and course materials connected.", icon: Library, tone: "amber" },
  { id: "learning" as const, title: "Learning Hub", description: "Build skills through structured learning paths.", icon: GraduationCap, tone: "green" },
];
const navItems = [
  { id: "overview" as const, label: "Overview", icon: Layers3 },
  { id: "research" as const, label: "Research Lab", icon: Microscope },
  { id: "statistics" as const, label: "Statistics Lab", icon: ChartNoAxesCombined },
  { id: "knowledge" as const, label: "Knowledge Base", icon: Library },
  { id: "learning" as const, label: "Learning Hub", icon: GraduationCap },
];

function parseCSV(input: string): { headers: string[]; rows: string[][] } {
  const rows: string[][] = [];
  let row: string[] = [], cell = "", quoted = false;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === '"' && quoted && input[i + 1] === '"') { cell += '"'; i++; }
    else if (ch === '"') quoted = !quoted;
    else if (ch === "," && !quoted) { row.push(cell); cell = ""; }
    else if ((ch === "\n" || ch === "\r") && !quoted) {
      if (ch === "\r" && input[i + 1] === "\n") i++;
      row.push(cell); cell = "";
      if (row.some((v) => v.trim() !== "")) rows.push(row);
      row = [];
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((v) => v.trim() !== "")) rows.push(row);
  const headers = (rows.shift() ?? []).map((h, i) => h.trim() || `Column ${i + 1}`);
  const normalized = rows.map((r) => headers.map((_, i) => (r[i] ?? "").trim()));
  return { headers, rows: normalized };
}
function numericValues(dataset: DatasetRecord, column: number): number[] {
  return dataset.rows.map((row) => (row[column] ?? "").trim()).filter((raw) => raw !== "").map(Number).filter((v) => Number.isFinite(v));
}
function describe(values: number[]) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const sum = values.reduce((a, b) => a + b, 0);
  const mean = sum / values.length;
  const median = sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2;
  const counts = new Map<number, number>();
  values.forEach((v) => counts.set(v, (counts.get(v) ?? 0) + 1));
  const maxFrequency = Math.max(...counts.values());
  const modes = [...counts.entries()].filter(([, count]) => count === maxFrequency).map(([value]) => value);
  const variance = values.reduce((a, v) => a + (v - mean) ** 2, 0) / values.length;
  return { count: values.length, mean, median, mode: maxFrequency > 1 ? modes.join(", ") : "No mode", min: sorted[0], max: sorted[sorted.length - 1], variance, sd: Math.sqrt(variance) };
}
const fmt = (n: number) => Number(n.toFixed(4)).toLocaleString(undefined, { maximumFractionDigits: 4 });

function App() {
  const [active, setActive] = useState<ModuleId>("overview");
  const [dark, setDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [ideas, setIdeas] = useState<ResearchIdea[]>([]);
  const [literature, setLiterature] = useState<LiteratureItem[]>([]);
  const [notes, setNotes] = useState<KnowledgeNote[]>([]);
  const [paths, setPaths] = useState<LearningPath[]>([]);
  const [datasets, setDatasets] = useState<DatasetRecord[]>([]);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<AnyRecord | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [showArchived, setShowArchived] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const [a, literatureItems, b, c, d] = await Promise.all([
        academicDb.researchIdeas.toArray(), academicDb.literature.toArray(), academicDb.notes.toArray(),
        academicDb.learningPaths.toArray(), academicDb.datasets.toArray(),
      ]);
      setIdeas(a.sort((x, y) => y.updatedAt.localeCompare(x.updatedAt)));
      setLiterature(literatureItems.sort((x, y) => y.updatedAt.localeCompare(x.updatedAt)));
      setNotes(b.sort((x, y) => y.updatedAt.localeCompare(x.updatedAt)));
      setPaths(c.sort((x, y) => y.updatedAt.localeCompare(x.updatedAt)));
      setDatasets(d.sort((x, y) => y.updatedAt.localeCompare(x.updatedAt)));
      setError("");
    } catch (e) { setError(e instanceof Error ? e.message : "Could not load local records."); }
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);

  const selectedModule = useMemo(() => modules.find((item) => item.id === active), [active]);
  const goTo = (id: ModuleId) => { setActive(id); setMobileOpen(false); setEditing(null); setShowForm(false); };
  const allSearchable = useMemo(() => [
    ...ideas.map((r) => ({ kind: "Research idea", title: r.title, detail: r.researchArea, id: r.id, module: "research" as ModuleId })),
    ...literature.map((r) => ({ kind: "Literature", title: r.title, detail: r.authors + " " + r.publication, id: r.id, module: "research" as ModuleId })),
    ...notes.map((r) => ({ kind: "Note", title: r.title, detail: r.subject, id: r.id, module: "knowledge" as ModuleId })),
    ...paths.map((r) => ({ kind: "Learning path", title: r.title, detail: r.description, id: r.id, module: "learning" as ModuleId })),
    ...datasets.map((r) => ({ kind: "Dataset", title: r.title, detail: r.fileName, id: r.id, module: "statistics" as ModuleId })),
  ], [ideas, literature, notes, paths, datasets]);
  const searchResults = query.trim() ? allSearchable.filter((r) => (r.title + " " + r.detail + " " + r.kind).toLowerCase().includes(query.toLowerCase())).slice(0, 8) : [];

  const createNew = () => { setEditing(null); setShowForm(true); };
  const editRecord = (record: AnyRecord) => { setEditing(record); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditing(null); };
  const archiveRecord = async (kind: RecordKind, id: string) => {
    try {
      const stamp = now();
      if (kind === "idea") await academicDb.researchIdeas.update(id, { archivedAt: stamp, updatedAt: stamp });
      if (kind === "note") await academicDb.notes.update(id, { archivedAt: stamp, updatedAt: stamp });
      if (kind === "path") await academicDb.learningPaths.update(id, { archivedAt: stamp, updatedAt: stamp });
      if (kind === "dataset") await academicDb.datasets.update(id, { archivedAt: stamp, updatedAt: stamp });
      await refresh();
    } catch (e) { setError(e instanceof Error ? e.message : "Could not archive record."); }
  };
  const restoreRecord = async (kind: RecordKind, id: string) => {
    try {
      if (kind === "idea") await academicDb.researchIdeas.update(id, { archivedAt: undefined, updatedAt: now() });
      if (kind === "note") await academicDb.notes.update(id, { archivedAt: undefined, updatedAt: now() });
      if (kind === "path") await academicDb.learningPaths.update(id, { archivedAt: undefined, updatedAt: now() });
      if (kind === "dataset") await academicDb.datasets.update(id, { archivedAt: undefined, updatedAt: now() });
      await refresh();
    } catch (e) { setError(e instanceof Error ? e.message : "Could not restore record."); }
  };
  const deleteRecord = async (kind: RecordKind, id: string) => {
    if (!window.confirm("Permanently delete this item from this browser? This cannot be undone.")) return;
    if (kind === "idea") await academicDb.researchIdeas.delete(id);
    if (kind === "note") await academicDb.notes.delete(id);
    if (kind === "path") await academicDb.learningPaths.delete(id);
    if (kind === "dataset") await academicDb.datasets.delete(id);
    await refresh();
  };

  const exportBackup = async () => {
    const backup = { product: "Academic OS", version: 3, exportedAt: now(), ideas: await academicDb.researchIdeas.toArray(), literature: await academicDb.literature.toArray(), projects: await academicDb.researchProjects.toArray(), drafts: await academicDb.writingDrafts.toArray(), researchJournal: await academicDb.researchJournal.toArray(), notes: await academicDb.notes.toArray(), knowledgeResources: await academicDb.knowledgeResources.toArray(), paths: await academicDb.learningPaths.toArray(), courses: await academicDb.learningCourses.toArray(), skills: await academicDb.skills.toArray(), learningJournal: await academicDb.learningJournal.toArray(), datasets: (await academicDb.datasets.toArray()).map(({ blob: _blob, ...record }) => record) };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    downloadBlob(blob, "academic-os-backup.json");
  };
  const importBackup = async (file: File) => {
    try {
      const data = JSON.parse(await file.text());
      if (data.product !== "Academic OS") throw new Error("This is not an Academic OS backup.");
      // Restore each table sequentially. This avoids Dexie overload limits and keeps older partial backups compatible.
        if (Array.isArray(data.ideas)) await academicDb.researchIdeas.bulkPut(data.ideas);
        if (Array.isArray(data.literature)) await academicDb.literature.bulkPut(data.literature);
        if (Array.isArray(data.projects)) await academicDb.researchProjects.bulkPut(data.projects);
        if (Array.isArray(data.drafts)) await academicDb.writingDrafts.bulkPut(data.drafts);
        if (Array.isArray(data.researchJournal)) await academicDb.researchJournal.bulkPut(data.researchJournal);
        if (Array.isArray(data.notes)) await academicDb.notes.bulkPut(data.notes);
        if (Array.isArray(data.knowledgeResources)) await academicDb.knowledgeResources.bulkPut(data.knowledgeResources);
        if (Array.isArray(data.paths)) await academicDb.learningPaths.bulkPut(data.paths);
        if (Array.isArray(data.courses)) await academicDb.learningCourses.bulkPut(data.courses);
        if (Array.isArray(data.skills)) await academicDb.skills.bulkPut(data.skills);
        if (Array.isArray(data.learningJournal)) await academicDb.learningJournal.bulkPut(data.learningJournal);
        if (Array.isArray(data.datasets)) await academicDb.datasets.bulkPut(data.datasets.map((item: Omit<DatasetRecord, "blob"> & { blob?: unknown }) => { const csv = [item.headers ?? [], ...(item.rows ?? [])].map((row) => row.map((cell) => { const value = String(cell ?? ""); return /[",\r\n]/.test(value) ? `"${value.replace(/"/g, `""`)}"` : value; }).join(",")).join("\r\n"); return { ...item, headers: item.headers ?? [], rows: item.rows ?? [], blob: new Blob([csv], { type: item.mimeType || "text/csv" }) }; }));
      await refresh(); setError("");
      window.alert("Backup restored. Matching IDs were updated; other records were retained.");
    } catch (e) { setError(e instanceof Error ? e.message : "Could not restore backup."); }
  };

  return (
    <div className={dark ? "app-shell dark" : "app-shell light"}>
      {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={mobileOpen ? "sidebar sidebar-open" : "sidebar"}>
        <div className="brand"><div className="brand-mark"><Command size={19} /></div><div><div className="brand-name">academic<span>.</span>os</div><div className="brand-caption">YOUR ACADEMIC WORKSPACE</div></div><button className="icon-button sidebar-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18} /></button></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">{navItems.map((item) => { const Icon = item.icon; return <button key={item.id} className={active === item.id ? "nav-item active" : "nav-item"} onClick={() => goTo(item.id)}><Icon size={18} /><span>{item.label}</span>{active === item.id && <span className="nav-indicator" />}</button>; })}</nav>
        <div className="sidebar-divider" /><div className="workspace-label">TOOLS</div>
        <button className="nav-item muted-nav" onClick={() => goTo("knowledge")}><FolderOpen size={18} /><span>My files & notes</span></button>
        <button className="nav-item muted-nav" onClick={exportBackup}><ArrowDownToLine size={18} /><span>Export backup</span></button>
        <label className="nav-item muted-nav file-label"><Upload size={18} /><span>Restore backup</span><input type="file" accept="application/json,.json" onChange={(e) => { const file = e.target.files?.[0]; if (file) void importBackup(file); e.currentTarget.value = ""; }} /></label>
        <div className="sidebar-spacer" />
        <div className="storage-card"><div className="storage-icon"><Activity size={16} /></div><div className="storage-title">Private by design</div><p>Your records stay in this browser. Export regular backups; clearing browser data can erase them.</p></div>
        <button className="nav-item settings-item" onClick={() => setDark(!dark)}>{dark ? <Sun size={18} /> : <Moon size={18} />}<span>Switch to {dark ? "light" : "dark"} mode</span></button>
        <div className="profile-row"><div className="avatar">A</div><div className="profile-copy"><strong>My workspace</strong><span>Personal edition · offline-first</span></div><Settings2 size={17} className="profile-settings" /></div>
      </aside>

      <main className="main-area">
        <header className="topbar"><div className="topbar-left"><button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={20} /></button><div className="breadcrumb">Workspace <span>/</span> <strong>{selectedModule?.title ?? "Overview"}</strong></div></div>
          <div className="topbar-actions"><label className="search-box"><Search size={16} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search your workspace..." /><kbd>Ctrl K</kbd></label><button className="icon-button theme-button" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={18} /> : <Moon size={18} />}</button></div>
          {searchResults.length > 0 && <div className="search-results">{searchResults.map((r) => <button key={r.id} onClick={() => { goTo(r.module); setQuery(""); }}><span>{r.kind}</span><strong>{r.title}</strong><small>{r.detail}</small></button>)}</div>}
        </header>
        <div className="page-content">
          {error && <div className="error-banner" role="alert">{error}<button onClick={() => setError("")} aria-label="Dismiss"><X size={15} /></button></div>}
          {active === "overview" ? <Overview ideas={ideas} notes={notes} paths={paths} datasets={datasets} onOpen={goTo} /> :
            active === "research" ? <ResearchPage records={ideas} onNew={createNew} onEdit={editRecord} onArchive={(id) => void archiveRecord("idea", id)} onRestore={(id) => void restoreRecord("idea", id)} onDelete={(id) => void deleteRecord("idea", id)} archived={showArchived} onToggleArchived={() => setShowArchived(!showArchived)} /> :
            active === "knowledge" ? <KnowledgePage records={notes} onNew={createNew} onEdit={editRecord} onArchive={(id) => void archiveRecord("note", id)} onRestore={(id) => void restoreRecord("note", id)} onDelete={(id) => void deleteRecord("note", id)} archived={showArchived} onToggleArchived={() => setShowArchived(!showArchived)} /> :
            active === "learning" ? <LearningPage records={paths} onNew={createNew} onEdit={editRecord} onArchive={(id) => void archiveRecord("path", id)} onRestore={(id) => void restoreRecord("path", id)} onDelete={(id) => void deleteRecord("path", id)} archived={showArchived} onToggleArchived={() => setShowArchived(!showArchived)} /> :
            <StatisticsPage records={datasets} onRefresh={refresh} onError={setError} onArchive={(id) => void archiveRecord("dataset", id)} onDelete={(id) => void deleteRecord("dataset", id)} />}
          <footer className="footer"><span>ACADEMIC OS <span className="footer-dot">•</span> PRIVATE ACADEMIC WORKSPACE</span><span>Built for learning, research & discovery.</span></footer>
        </div>
      </main>
      {showForm && <RecordModal module={active} record={editing} onClose={closeForm} onSaved={async () => { closeForm(); await refresh(); }} onError={setError} />}
    </div>
  );
}

function Overview({ ideas, notes, paths, datasets, onOpen }: { ideas: ResearchIdea[]; notes: KnowledgeNote[]; paths: LearningPath[]; datasets: DatasetRecord[]; onOpen: (id: ModuleId) => void }) {
  const activeIdeas = ideas.filter((x) => !x.archivedAt).length;
  const activeNotes = notes.filter((x) => !x.archivedAt).length;
  const activePaths = paths.filter((x) => !x.archivedAt).length;
  const activeDatasets = datasets.filter((x) => !x.archivedAt).length;
  return <div className="content-wrap">
    <div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line" /> YOUR PERSONAL ACADEMIC SPACE</div><h1>Make room for <em>big ideas.</em></h1><p className="welcome-subtitle">One thoughtful workspace for everything you learn, investigate and create.</p></div><div className="date-pill"><span className="date-dot" /> LOCAL WORKSPACE ACTIVE</div></div>
    <section className="hero-card"><div className="hero-glow" /><div className="hero-content"><div className="hero-kicker"><BookOpen size={14} /> YOUR ACADEMIC WORKSPACE</div><h2>Your academic journey,<br /><span>all in one place.</span></h2><p>Capture research ideas, organize knowledge, build learning paths and explore your data. Your work stays in your browser.</p><button className="primary-button" onClick={() => onOpen("research")}>Open Research Lab <ArrowUpRight size={16} /></button></div><div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="hero-core"><Command size={37} /></div><div className="orbit-node node-one"><Microscope size={18} /></div><div className="orbit-node node-two"><ChartNoAxesCombined size={18} /></div><div className="orbit-node node-three"><BookOpen size={18} /></div><div className="orbit-node node-four"><Lightbulb size={18} /></div></div></section>
    <div className="stats-strip"><Stat label="Research ideas" value={activeIdeas} /><Stat label="Knowledge notes" value={activeNotes} /><Stat label="Learning paths" value={activePaths} /><Stat label="Datasets" value={activeDatasets} /></div>
    <div className="section-heading"><div><div className="eyebrow">YOUR TOOLKIT</div><h2>Four spaces. One purpose.</h2></div><span className="section-note">Choose where to begin <ArrowUpRight size={14} /></span></div>
    <section className="module-grid">{modules.map((m, i) => { const Icon = m.icon; return <button key={m.id} className="module-card" onClick={() => onOpen(m.id)}><div className="module-card-top"><div className={"module-icon " + m.tone}><Icon size={21} /></div><span className="module-number">0{i + 1}</span></div><h3>{m.title}</h3><p>{m.description}</p><div className="module-card-bottom"><span>Open workspace</span><span className="round-arrow"><ArrowUpRight size={16} /></span></div></button>; })}</section>
    <section className="bottom-grid"><div className="panel welcome-panel"><div className="panel-heading"><div><span className="eyebrow">A GOOD PLACE TO START</span><h3>Build your academic foundation</h3></div><Target size={19} /></div><p>Start with a question, save a concept or plan a skill you want to develop.</p><div className="starter-links"><button onClick={() => onOpen("research")}><Lightbulb size={16} /> Save a research idea</button><button onClick={() => onOpen("knowledge")}><FileText size={16} /> Create a note</button><button onClick={() => onOpen("learning")}><GraduationCap size={16} /> Plan a learning path</button></div></div><div className="panel local-panel"><div className="local-panel-badge"><Activity size={18} /></div><span className="eyebrow">BUILT AROUND YOUR WORK</span><h3>Your data stays yours.</h3><p>No accounts, cloud database or AI services. Search, calculations and records run locally in your browser.</p><div className="local-status">LOCAL-FIRST WORKSPACE <span className="status-ready">৳0 BY DESIGN</span></div></div></section>
  </div>;
}
function Stat({ label, value }: { label: string; value: number }) { return <div className="stat-card"><span>{label}</span><strong>{value}</strong></div>; }

type RecordActions = { onNew: () => void; onEdit: (r: AnyRecord) => void; onArchive: (id: string) => void; onRestore: (id: string) => void; onDelete: (id: string) => void; archived: boolean; onToggleArchived: () => void };
function RecordList<T extends AnyRecord>({ records, kind, empty, actions }: { records: T[]; kind: RecordKind; empty: string; actions: RecordActions }) {
  const visible = records.filter((r) => actions.archived ? !!r.archivedAt : !r.archivedAt);
  return <div className="content-wrap module-view">
    <div className="module-heading-row"><div><div className="eyebrow"><span className="eyebrow-line" /> ACADEMIC OS MODULE</div><h1>{kind === "idea" ? "Research Lab" : kind === "note" ? "Knowledge Base" : "Learning Hub"}</h1><p className="welcome-subtitle">{empty}</p></div><button className="primary-button" onClick={actions.onNew}><Plus size={16} /> New {kind === "idea" ? "idea" : kind === "note" ? "note" : "learning path"}</button></div>
    <div className="list-toolbar"><span>{visible.length} {actions.archived ? "archived" : "active"} records</span><button className="subtle-button" onClick={actions.onToggleArchived}>{actions.archived ? "Show active" : "View archive"} <ChevronDown size={14} /></button></div>
    {visible.length === 0 ? <div className="empty-state"><div className="empty-icon"><BookOpen size={22} /></div><h3>Nothing here yet</h3><p>{actions.archived ? "Archived items will appear here." : "Create your first record to start building this workspace."}</p>{!actions.archived && <button className="primary-button" onClick={actions.onNew}><Plus size={16} /> Create first item</button>}</div> :
      <div className="record-grid">{visible.map((r) => <article className="record-card" key={r.id}><div className="record-top"><span className="record-date">{new Date(r.updatedAt).toLocaleDateString()}</span><span className="record-kind">{kind === "idea" ? (r as ResearchIdea).status.replace("-", " ") : kind === "note" ? (r as KnowledgeNote).subject || "Note" : (r as LearningPath).status.replace("-", " ")}</span></div><h3>{r.title}</h3><p>{kind === "idea" ? (r as ResearchIdea).description || (r as ResearchIdea).researchQuestion : kind === "note" ? (r as KnowledgeNote).body : (r as LearningPath).description}</p><div className="tag-row">{r.tags.slice(0, 4).map((t) => <span key={t}>{t}</span>)}</div><div className="record-actions">{r.archivedAt ? <button onClick={() => actions.onRestore(r.id)}><Check size={14} /> Restore</button> : <button onClick={() => actions.onEdit(r)}><FileText size={14} /> Edit</button>}<button className="danger-action" onClick={() => actions.onDelete(r.id)}><Trash2 size={14} /> Delete</button>{!r.archivedAt && <button onClick={() => actions.onArchive(r.id)}>Archive</button>}</div></article>)}</div>}
  </div>;
}
function ResearchPage(props: { records: ResearchIdea[] } & RecordActions) { return <><RecordList records={props.records} kind="idea" empty="Capture questions, evaluate feasibility and develop research ideas." actions={props} /><div className="content-wrap"><LiteratureManager /><ResearchWorkspace /></div></>; }
function KnowledgePage(props: { records: KnowledgeNote[] } & RecordActions) { return <><RecordList records={props.records} kind="note" empty="Keep your course notes, concepts and references in one searchable place." actions={props} /><div className="content-wrap"><KnowledgeLibrary /></div></>; }
function LearningPage(props: { records: LearningPath[] } & RecordActions) { return <><RecordList records={props.records} kind="path" empty="Plan learning journeys and track your progress." actions={props} /><div className="content-wrap"><LearningWorkspace /></div></>; }

function RecordModal({ module, record, onClose, onSaved, onError }: { module: ModuleId; record: AnyRecord | null; onClose: () => void; onSaved: () => Promise<void>; onError: (s: string) => void }) {
  const [title, setTitle] = useState(record?.title ?? "");
  const [description, setDescription] = useState("description" in (record ?? {}) ? String((record as ResearchIdea | LearningPath).description) : "");
  const [area, setArea] = useState(record && "researchArea" in record ? record.researchArea : "");
  const [question, setQuestion] = useState(record && "researchQuestion" in record ? record.researchQuestion : "");
  const [status, setStatus] = useState(record && "status" in (record ?? {}) ? String((record as ResearchIdea | LearningPath).status) : "inbox");
  const [feasibility, setFeasibility] = useState(record && "feasibility" in record ? record.feasibility : "unassessed");
  const [body, setBody] = useState(record && "body" in record ? record.body : "");
  const [subject, setSubject] = useState(record && "subject" in record ? record.subject : "");
  const [tags, setTags] = useState(record?.tags.join(", ") ?? "");
  const [progress, setProgress] = useState(record && "progress" in record ? String(record.progress) : "0");
  const [targetDate, setTargetDate] = useState(record && "targetDate" in record ? record.targetDate : "");
  const kind: RecordKind = module === "research" ? "idea" : module === "knowledge" ? "note" : "path";
  const heading = record ? "Edit record" : kind === "idea" ? "New research idea" : kind === "note" ? "New knowledge note" : "New learning path";
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) { onError("Please enter a title."); return; }
    const stamp = now(), base = { id: record?.id ?? uid(), title: title.trim(), createdAt: record?.createdAt ?? stamp, updatedAt: stamp, tags: tags.split(",").map((t) => t.trim()).filter(Boolean), archivedAt: undefined };
    try {
      if (kind === "idea") await academicDb.researchIdeas.put({ ...base, description, researchArea: area, researchQuestion: question, status: status as ResearchIdea["status"], feasibility });
      if (kind === "note") await academicDb.notes.put({ ...base, body, subject, pinned: record && "pinned" in record ? record.pinned : false });
      if (kind === "path") await academicDb.learningPaths.put({ ...base, description, status: status as LearningPath["status"], progress: Math.min(100, Math.max(0, Number(progress) || 0)), targetDate });
      await onSaved();
    } catch (err) { onError(err instanceof Error ? err.message : "Could not save record."); }
  };
  return <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}><form className="record-modal" onSubmit={(e) => void save(e)}><div className="modal-heading"><div><span className="eyebrow">ACADEMIC OS</span><h2>{heading}</h2></div><button type="button" className="icon-button" onClick={onClose}><X size={17} /></button></div>
    <label>Title<input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Give this record a clear title" /></label>
    {kind === "idea" && <><label>Research area<input value={area} onChange={(e) => setArea(e.target.value)} placeholder="e.g. Business analytics" /></label><label>Research question<textarea value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="What do you want to investigate?" /></label><label>Description<textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Background, motivation and initial thoughts" /></label><div className="form-two"><label>Status<select value={status} onChange={(e) => setStatus(e.target.value)}><option value="inbox">Inbox</option><option value="exploring">Exploring</option><option value="developing">Developing</option><option value="completed">Completed</option></select></label><label>Feasibility<select value={feasibility} onChange={(e) => setFeasibility(e.target.value as ResearchIdea["feasibility"])}><option value="unassessed">Not assessed</option><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label></div></>}
    {kind === "note" && <><label>Subject / course<input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="e.g. MIS 306" /></label><label>Note content<textarea className="large-textarea" value={body} onChange={(e) => setBody(e.target.value)} placeholder="Write your notes, definitions, examples and references..." /></label></>}
    {kind === "path" && <><label>Description<textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What will you learn and why?" /></label><div className="form-two"><label>Status<select value={status} onChange={(e) => setStatus(e.target.value)}><option value="not-started">Not started</option><option value="in-progress">In progress</option><option value="paused">Paused</option><option value="completed">Completed</option></select></label><label>Progress (%)<input type="number" min="0" max="100" value={progress} onChange={(e) => setProgress(e.target.value)} /></label></div><label>Target date<input type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} /></label></>}
    <label>Tags <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Separate tags with commas" /></label>
    <div className="modal-actions"><button type="button" className="subtle-button" onClick={onClose}>Cancel</button><button className="primary-button" type="submit"><Check size={15} /> Save record</button></div>
  </form></div>;
}

function StatisticsPage({ records, onRefresh, onError, onArchive, onDelete }: { records: DatasetRecord[]; onRefresh: () => Promise<void>; onError: (s: string) => void; onArchive: (id: string) => void; onDelete: (id: string) => void }) {
  const [datasetId, setDatasetId] = useState("");
  const [column, setColumn] = useState(0);
  const [xColumn, setXColumn] = useState(0);
  const [yColumn, setYColumn] = useState(1);
  const [busy, setBusy] = useState(false);
  const dataset = records.find((r) => r.id === datasetId) ?? records.find((r) => !r.archivedAt);
  const values = dataset ? numericColumn(dataset.rows, column) : [];
  const result = describe(values);
  const quality = dataset ? missingByColumn(dataset.headers, dataset.rows) : [];
  const duplicateCount = dataset ? duplicateRowCount(dataset.rows) : 0;
  const pairs = dataset ? pairedNumericRows(dataset.rows, xColumn, yColumn) : [];
  const regression = correlationAndRegression(pairs);
  const bins = histogram(values);
  const importFile = async (file?: File) => {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".csv") && file.type !== "text/csv") { onError("CSV import is supported in this version. XLSX support is not yet available."); return; }
    setBusy(true);
    try {
      const parsed = parseCSV(await file.text());
      if (!parsed.headers.length) throw new Error("The CSV file appears to be empty or has no header row.");
      const stamp = now();
      await academicDb.datasets.add({ id: uid(), title: file.name.replace(/\.csv$/i, ""), fileName: file.name, mimeType: file.type || "text/csv", sizeBytes: file.size, rowCount: parsed.rows.length, columnCount: parsed.headers.length, headers: parsed.headers, rows: parsed.rows, blob: file, createdAt: stamp, updatedAt: stamp, tags: [] });
      await onRefresh(); onError("");
    } catch (e) { onError(e instanceof Error ? e.message : "Could not import CSV."); }
    finally { setBusy(false); }
  };
  return <div className="content-wrap module-view">
    <div className="module-heading-row"><div><div className="eyebrow"><span className="eyebrow-line" /> DATA & METHODS</div><h1>Statistics Lab</h1><p className="welcome-subtitle">Explore data quality, distributions, correlation and simple linear regression — calculated locally.</p></div><label className="primary-button upload-button"><Upload size={16} /> {busy ? "Importing..." : "Import CSV"}<input type="file" accept=".csv,text/csv" disabled={busy} onChange={(e) => { void importFile(e.target.files?.[0]); e.currentTarget.value = ""; }} /></label></div>
    <div className="stats-workspace">
      <section className="panel"><div className="panel-heading"><div><span className="eyebrow">YOUR DATASETS</span><h3>Dataset manager</h3></div><FileSpreadsheet size={19} /></div>
        {records.filter((r) => !r.archivedAt).length === 0 ? <div className="empty-inline">No datasets yet. Import a CSV file to begin.</div> : records.filter((r) => !r.archivedAt).map((r) => <div className={"dataset-row " + (dataset?.id === r.id ? "selected" : "")} key={r.id}><button className="dataset-select" onClick={() => { setDatasetId(r.id); setColumn(0); setXColumn(0); setYColumn(Math.min(1, r.columnCount - 1)); }}><strong>{r.title}</strong><small>{r.rowCount} rows · {r.columnCount} columns</small></button><button className="tiny-action" onClick={() => onArchive(r.id)}>Archive</button><button className="tiny-action danger-action" onClick={() => onDelete(r.id)}><Trash2 size={13} /></button></div>)}
      </section>
      <section className="panel analysis-panel"><div className="panel-heading"><div><span className="eyebrow">DESCRIPTIVE ANALYSIS</span><h3>{dataset ? dataset.title : "Select a dataset"}</h3></div><ChartNoAxesCombined size={20} /></div>
        {dataset ? <>
          <label className="column-picker">Numeric variable<select value={column} onChange={(e) => setColumn(Number(e.target.value))}>{dataset.headers.map((h, i) => <option key={i} value={i}>{h}</option>)}</select></label>
          {result ? <div className="metric-grid">{Object.entries({ "Valid N": result.count, Mean: fmt(result.mean), Median: fmt(result.median), Mode: result.mode, Minimum: fmt(result.min), Maximum: fmt(result.max), "Variance (population)": fmt(result.variance), "Std. deviation (population)": fmt(result.sd) }).map(([k, v]) => <div className="metric-card" key={k}><span>{k}</span><strong>{v}</strong></div>)}</div> : <div className="empty-inline">This column has no numeric values. Choose another variable.</div>}
          {bins.length > 0 && <div className="analysis-block"><div className="analysis-block-title"><strong>Distribution</strong><span>Histogram · {values.length} valid values</span></div><div className="histogram">{bins.map((bin, index) => <div className="histogram-bin" key={index}><div className="histogram-bar-wrap"><span style={{height: `${Math.max(3, bin.count / Math.max(...bins.map((b) => b.count)) * 100)}%`}} /></div><strong>{bin.count}</strong><small>{bin.label}</small></div>)}</div></div>}
          <div className="analysis-block"><div className="analysis-block-title"><strong>Data quality</strong><span>{dataset.rowCount} rows · {duplicateCount} repeated rows</span></div><div className="table-scroll"><table><thead><tr><th>Column</th><th>Blank cells</th><th>Non-numeric</th></tr></thead><tbody>{quality.map((item) => <tr key={item.header}><td>{item.header}</td><td>{item.missing}</td><td>{item.nonNumeric}</td></tr>)}</tbody></table></div><small>Repeated rows are counted after the first occurrence. No rows are changed or deleted automatically.</small></div>
          {dataset.columnCount >= 2 && <div className="analysis-block"><div className="analysis-block-title"><strong>Correlation & simple linear regression</strong><span>Pairwise complete numeric rows</span></div><div className="pair-selectors"><label>X variable<select value={xColumn} onChange={(e) => setXColumn(Number(e.target.value))}>{dataset.headers.map((h, i) => <option key={i} value={i}>{h}</option>)}</select></label><label>Y variable<select value={yColumn} onChange={(e) => setYColumn(Number(e.target.value))}>{dataset.headers.map((h, i) => <option key={i} value={i}>{h}</option>)}</select></label></div>
            {regression ? <div className="metric-grid regression-grid"><div className="metric-card"><span>Paired N</span><strong>{regression.n}</strong></div><div className="metric-card"><span>Pearson r</span><strong>{regression.correlation === null ? "Undefined" : fmt(regression.correlation)}</strong></div><div className="metric-card"><span>R²</span><strong>{regression.rSquared === null ? "Undefined" : fmt(regression.rSquared)}</strong></div><div className="metric-card"><span>Slope</span><strong>{regression.slope === null ? "Undefined" : fmt(regression.slope)}</strong></div><div className="metric-card"><span>Intercept</span><strong>{regression.intercept === null ? "Undefined" : fmt(regression.intercept)}</strong></div></div> : <div className="empty-inline">At least two paired numeric observations are required.</div>}
            {regression?.slope !== null && regression?.slope !== undefined && regression.intercept !== null && <p className="equation-note">Estimated line: ŷ = {fmt(regression.intercept)} + ({fmt(regression.slope)} × X)</p>}
          </div>}
          <div className="data-preview"><strong>Data preview</strong><div className="table-scroll"><table><thead><tr>{dataset.headers.map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{dataset.rows.slice(0, 8).map((r, i) => <tr key={i}>{dataset.headers.map((_, j) => <td key={j}>{r[j]}</td>)}</tr>)}</tbody></table></div><small>Showing up to 8 of {dataset.rowCount} rows.</small></div>
          <button className="subtle-button" onClick={() => downloadBlob(dataset.blob, dataset.fileName)}><ArrowDownToLine size={14} /> Download original CSV</button>
        </> : <div className="empty-state compact"><FileSpreadsheet size={26} /><h3>Your analysis starts with data</h3><p>Import a CSV file. The file stays in this browser; calculations run locally.</p></div>}
      </section>
    </div>
    <div className="method-note"><strong>Method note:</strong> Descriptive variance and standard deviation use population formulas (divide by N). Correlation is Pearson's r; regression is ordinary least squares with one X and one Y variable. Missing and non-numeric values are excluded pairwise. Correlation does not establish causation; these tools do not yet calculate confidence intervals or hypothesis-test p-values.</div>
  </div>;
}
ed from numeric summaries. These statistics are descriptive, not a substitute for selecting an appropriate inferential test.</div>
  </div>;
}

function downloadBlob(blob: Blob, name: string) { const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = name; a.click(); URL.revokeObjectURL(url); }
export default App;
