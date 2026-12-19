import { useEffect, useMemo, useState } from "react";
import { BookOpen, Check, ExternalLink, Plus, Search, Trash2, X } from "lucide-react";
import { academicDb, type LiteratureItem } from "../data/db";

const stamp = () => new Date().toISOString();
const makeId = () => crypto.randomUUID();

const emptyItem = (): Omit<LiteratureItem, "id" | "createdAt" | "updatedAt" | "tags" | "archivedAt"> => ({
  title: "", authors: "", year: "", publication: "", doi: "", url: "",
  abstract: "", researchMethod: "", keyFindings: "", limitations: "",
  relevance: "not-reviewed", decision: "not-decided", personalNotes: "",
});

export default function LiteratureManager() {
  const [items, setItems] = useState<LiteratureItem[]>([]);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<LiteratureItem | null>(null);
  const [form, setForm] = useState(emptyItem());
  const [tags, setTags] = useState("");
  const [showArchived, setShowArchived] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const refresh = async () => {
    const all = await academicDb.literature.orderBy("updatedAt").reverse().toArray();
    setItems(all);
  };
  useEffect(() => { void refresh(); }, []);

  const visible = useMemo(() => items.filter((item) => {
    if (showArchived !== Boolean(item.archivedAt)) return false;
    const text = [item.title, item.authors, item.year, item.publication, item.abstract, item.keyFindings, item.tags.join(" ")].join(" ").toLowerCase();
    return text.includes(search.toLowerCase());
  }), [items, search, showArchived]);

  const startNew = () => { setEditing(null); setForm(emptyItem()); setTags(""); setError(""); setShowForm(true); };
  const startEdit = (item: LiteratureItem) => {
    setEditing(item);
    const { id: _id, createdAt: _created, updatedAt: _updated, tags: itemTags, archivedAt: _archived, ...values } = item;
    setForm({ ...emptyItem(), ...values });
    setTags(itemTags.join(", "));
    setError("");
    setShowForm(true);
  };
  const close = () => { setEditing(null); setForm(emptyItem()); setTags(""); setError(""); setShowForm(false); };
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value } as typeof current));

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.title.trim()) { setError("Add the paper or source title first."); return; }
    const time = stamp();
    const record: LiteratureItem = {
      ...form, id: editing?.id ?? makeId(), title: form.title.trim(),
      createdAt: editing?.createdAt ?? time, updatedAt: time,
      tags: tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      archivedAt: undefined,
    };
    try {
      await academicDb.literature.put(record);
      await refresh();
      close();
    } catch (e) { setError(e instanceof Error ? e.message : "Could not save this source."); }
  };

  const archive = async (item: LiteratureItem) => {
    await academicDb.literature.update(item.id, { archivedAt: stamp(), updatedAt: stamp() });
    await refresh();
  };
  const restore = async (item: LiteratureItem) => {
    await academicDb.literature.update(item.id, { archivedAt: undefined, updatedAt: stamp() });
    await refresh();
  };
  const remove = async (item: LiteratureItem) => {
    if (!window.confirm("Permanently delete this literature record?")) return;
    await academicDb.literature.delete(item.id);
    await refresh();
  };

  return <section className="literature-section">
    <div className="literature-heading">
      <div><span className="eyebrow">SOURCE LIBRARY & REVIEW MATRIX</span><h2>Literature manager</h2><p>Save papers and compare their methods, findings, limitations and relevance.</p></div>
      <button className="primary-button" onClick={startNew}><Plus size={15} /> Add source</button>
    </div>
    <div className="literature-toolbar">
      <label className="literature-search"><Search size={15} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search title, author, findings..." /></label>
      <button className="subtle-button" onClick={() => setShowArchived((value) => !value)}>{showArchived ? "Show active sources" : "View archive"}</button>
      <span>{visible.length} {showArchived ? "archived" : "active"} sources</span>
    </div>

    {visible.length === 0 ? <div className="empty-inline">{showArchived ? "No archived sources." : "No literature saved yet. Add your first paper, article, report or book."}</div> :
      <div className="literature-list">{visible.map((item) => <article className="literature-card" key={item.id}>
        <div className="literature-card-top"><div><span className="record-date">{item.year || "Year not set"}{item.publication ? " · " + item.publication : ""}</span><h3>{item.title}</h3><p className="literature-authors">{item.authors || "Author not recorded"}</p></div><span className={"review-pill review-" + item.decision}>{item.decision.replace("-", " ")}</span></div>
        {item.abstract && <p className="literature-abstract">{item.abstract}</p>}
        <div className="review-matrix">
          <div><span>Method</span><strong>{item.researchMethod || "Not recorded"}</strong></div>
          <div><span>Key findings</span><strong>{item.keyFindings || "Not reviewed yet"}</strong></div>
          <div><span>Limitations</span><strong>{item.limitations || "Not reviewed yet"}</strong></div>
          <div><span>Relevance</span><strong>{item.relevance.replace("-", " ")}</strong></div>
        </div>
        {item.personalNotes && <p className="literature-notes"><strong>My notes:</strong> {item.personalNotes}</p>}
        <div className="tag-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="record-actions">
          <button onClick={() => startEdit(item)}><BookOpen size={14} /> Review / edit</button>
          {item.url && <a href={item.url} target="_blank" rel="noreferrer"><ExternalLink size={13} /> Open source</a>}
          {item.archivedAt ? <button onClick={() => void restore(item)}><Check size={14} /> Restore</button> : <button onClick={() => void archive(item)}>Archive</button>}
          <button className="danger-action" onClick={() => void remove(item)}><Trash2 size={14} /> Delete</button>
        </div>
      </article>)}</div>
    }

    {showForm && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <form className="record-modal literature-modal" onSubmit={(e) => void save(e)}>
        <div className="modal-heading"><div><span className="eyebrow">RESEARCH LAB</span><h2>{editing ? "Review literature" : "Add literature source"}</h2></div><button type="button" className="icon-button" onClick={close}><X size={17} /></button></div>
        {error && <div className="error-banner">{error}</div>}
        <label>Paper / source title<input autoFocus value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="Full title" /></label>
        <div className="form-two"><label>Authors<input value={form.authors} onChange={(e) => update("authors", e.target.value)} placeholder="Surname, Initials" /></label><label>Publication year<input value={form.year} onChange={(e) => update("year", e.target.value)} placeholder="e.g. 2025" /></label></div>
        <label>Journal / publisher / conference<input value={form.publication} onChange={(e) => update("publication", e.target.value)} /></label>
        <div className="form-two"><label>DOI<input value={form.doi} onChange={(e) => update("doi", e.target.value)} placeholder="10.xxxx/xxxxx" /></label><label>Source URL<input type="url" value={form.url} onChange={(e) => update("url", e.target.value)} placeholder="https://" /></label></div>
        <label>Abstract / summary<textarea value={form.abstract} onChange={(e) => update("abstract", e.target.value)} /></label>
        <div className="form-two"><label>Research method<input value={form.researchMethod} onChange={(e) => update("researchMethod", e.target.value)} placeholder="e.g. Survey, case study" /></label><label>Relevance<select value={form.relevance} onChange={(e) => update("relevance", e.target.value)}><option value="not-reviewed">Not reviewed</option><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select></label></div>
        <label>Key findings<textarea value={form.keyFindings} onChange={(e) => update("keyFindings", e.target.value)} /></label>
        <label>Limitations<textarea value={form.limitations} onChange={(e) => update("limitations", e.target.value)} /></label>
        <label>Review decision<select value={form.decision} onChange={(e) => update("decision", e.target.value)}><option value="not-decided">Not decided</option><option value="include">Include</option><option value="maybe">Maybe</option><option value="exclude">Exclude</option></select></label>
        <label>My notes<textarea value={form.personalNotes} onChange={(e) => update("personalNotes", e.target.value)} placeholder="Critical reflections, useful quotations (record page numbers), connection to your research..." /></label>
        <label>Tags<input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="e.g. MIS, adoption, Bangladesh" /></label>
        <div className="modal-actions"><button type="button" className="subtle-button" onClick={close}>Cancel</button><button type="submit" className="primary-button"><Check size={15} /> Save source</button></div>
      </form>
    </div>}
  </section>;
}
