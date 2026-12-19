import { useMemo, useState } from "react";
import {
  Activity, ArrowUpRight, BookOpen, BrainCircuit, ChartNoAxesCombined,
  ChevronDown, Command, FileText, FolderOpen, GraduationCap, Layers3,
  Library, Lightbulb, Menu, Microscope, Moon, Plus, Search, Settings2,
  Sparkles, Sun, Target, X,
} from "lucide-react";

type ModuleId = "overview" | "research" | "statistics" | "knowledge" | "learning";

const modules = [
  { id: "research" as const, title: "Research Lab", description: "Ideas, literature, projects and academic writing.", icon: Microscope, tone: "violet", items: ["Idea Bank", "Research projects", "Literature library", "Review matrix", "Writing studio"] },
  { id: "statistics" as const, title: "Statistics Lab", description: "Explore datasets and produce reproducible analysis.", icon: ChartNoAxesCombined, tone: "blue", items: ["Dataset manager", "Descriptive statistics", "Hypothesis testing", "Regression", "Visualizations"] },
  { id: "knowledge" as const, title: "Knowledge Base", description: "Keep concepts, notes and course materials connected.", icon: Library, tone: "amber", items: ["My notes", "Concept library", "Course library", "Case studies", "Knowledge links"] },
  { id: "learning" as const, title: "Learning Hub", description: "Build skills through structured learning paths.", icon: GraduationCap, tone: "green", items: ["Learning paths", "My courses", "Skill tracker", "Practice centre", "Learning journal"] },
];

const navItems = [
  { id: "overview" as const, label: "Overview", icon: Layers3 },
  { id: "research" as const, label: "Research Lab", icon: Microscope },
  { id: "statistics" as const, label: "Statistics Lab", icon: ChartNoAxesCombined },
  { id: "knowledge" as const, label: "Knowledge Base", icon: Library },
  { id: "learning" as const, label: "Learning Hub", icon: GraduationCap },
];

function App() {
  const [active, setActive] = useState<ModuleId>("overview");
  const [dark, setDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  const selectedModule = useMemo(() => modules.find((item) => item.id === active), [active]);

  const goTo = (id: ModuleId) => {
    setActive(id);
    setMobileOpen(false);
  };

  return (
    <div className={dark ? "app-shell dark" : "app-shell light"}>
      {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={mobileOpen ? "sidebar sidebar-open" : "sidebar"}>
        <div className="brand">
          <div className="brand-mark"><Command size={19} strokeWidth={2.2} /></div>
          <div><div className="brand-name">academic<span>.</span>os</div><div className="brand-caption">YOUR ACADEMIC WORKSPACE</div></div>
          <button className="icon-button sidebar-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18} /></button>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            return <button key={item.id} className={active === item.id ? "nav-item active" : "nav-item"} onClick={() => goTo(item.id)}>
              <Icon size={18} /><span>{item.label}</span>{active === item.id && <span className="nav-indicator" />}
            </button>;
          })}
        </nav>

        <div className="sidebar-divider" />
        <div className="workspace-label">TOOLS</div>
        <button className="nav-item muted-nav" onClick={() => goTo("knowledge")}><FolderOpen size={18} /><span>My files</span></button>
        <button className="nav-item muted-nav" onClick={() => goTo("overview")}><BrainCircuit size={18} /><span>AI assistant</span><span className="soon-tag">LOCAL AI</span></button>

        <div className="sidebar-spacer" />
        <div className="storage-card">
          <div className="storage-icon"><Activity size={16} /></div>
          <div className="storage-title">Private by design</div>
          <p>Your workspace is being built around local-first storage. Your academic records won't be uploaded to this public repository.</p>
        </div>
        <button className="nav-item settings-item" onClick={() => setDark(!dark)}>{dark ? <Sun size={18} /> : <Moon size={18} />}<span>Switch to {dark ? "light" : "dark"} mode</span></button>
        <div className="profile-row">
          <div className="avatar">A</div><div className="profile-copy"><strong>My workspace</strong><span>Personal edition</span></div><Settings2 size={17} className="profile-settings" />
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
            <div className="breadcrumb">Workspace <span>/</span> <strong>{selectedModule?.title ?? "Overview"}</strong></div>
          </div>
          <div className="topbar-actions">
            <label className="search-box"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search your workspace..." /><kbd>⌘ K</kbd></label>
            <button className="icon-button theme-button" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
            <div className="top-avatar">A</div>
          </div>
        </header>

        <div className="page-content">
          {active === "overview" ? <Overview onOpen={goTo} /> : <ModulePage module={selectedModule!} />}
          <footer className="footer"><span>ACADEMIC OS <span className="footer-dot">•</span> PRIVATE ACADEMIC WORKSPACE</span><span>Built for learning, research & discovery.</span></footer>
        </div>
      </main>
    </div>
  );
}

function Overview({ onOpen }: { onOpen: (id: ModuleId) => void }) {
  return <div className="content-wrap">
    <div className="welcome-row">
      <div><div className="eyebrow"><span className="eyebrow-line" /> YOUR PERSONAL ACADEMIC SPACE</div><h1>Make room for <em>big ideas.</em></h1><p className="welcome-subtitle">One thoughtful workspace for everything you learn, investigate and create.</p></div>
      <div className="date-pill"><span className="date-dot" /> YOUR WORKSPACE IS READY TO GROW</div>
    </div>

    <section className="hero-card">
      <div className="hero-glow" />
      <div className="hero-content"><div className="hero-kicker"><Sparkles size={14} /> A NEW WAY TO WORK</div><h2>Your academic journey,<br /><span>all in one place.</span></h2><p>Bring your research, data, notes and learning into a calm, connected environment. Start with one idea and build from there.</p><button className="primary-button" onClick={() => onOpen("research")}>Explore Research Lab <ArrowUpRight size={16} /></button></div>
      <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="hero-core"><Command size={37} /></div><div className="orbit-node node-one"><Microscope size={18} /></div><div className="orbit-node node-two"><ChartNoAxesCombined size={18} /></div><div className="orbit-node node-three"><BookOpen size={18} /></div><div className="orbit-node node-four"><Lightbulb size={18} /></div></div>
    </section>

    <div className="section-heading"><div><div className="eyebrow">YOUR TOOLKIT</div><h2>Four spaces. One purpose.</h2></div><span className="section-note">Choose where to begin <ArrowUpRight size={14} /></span></div>
    <section className="module-grid">
      {modules.map((module, index) => { const Icon = module.icon; return <button key={module.id} className="module-card" onClick={() => onOpen(module.id)}>
        <div className="module-card-top"><div className={"module-icon " + module.tone}><Icon size={21} /></div><span className="module-number">0{index + 1}</span></div>
        <h3>{module.title}</h3><p>{module.description}</p>
        <div className="module-card-bottom"><span>{module.items.length} workspaces planned</span><span className="round-arrow"><ArrowUpRight size={16} /></span></div>
      </button>; })}
    </section>

    <section className="bottom-grid">
      <div className="panel welcome-panel"><div className="panel-heading"><div><span className="eyebrow">A GOOD PLACE TO START</span><h3>Build your academic foundation</h3></div><Target size={19} /></div><p>Capture a question, save a useful concept or map out a skill you want to develop. Your workspace will grow with you.</p><div className="starter-links"><button onClick={() => onOpen("research")}><Lightbulb size={16} /> Save a research idea <ArrowUpRight size={14} /></button><button onClick={() => onOpen("knowledge")}><FileText size={16} /> Create your first note <ArrowUpRight size={14} /></button><button onClick={() => onOpen("learning")}><GraduationCap size={16} /> Plan a learning path <ArrowUpRight size={14} /></button></div></div>
      <div className="panel assistant-panel"><div className="assistant-badge"><BrainCircuit size={18} /></div><span className="eyebrow">YOUR RESEARCH COMPANION</span><h3>Intelligence, kept close.</h3><p>Academic OS is designed for local AI assistance. Connect a model running on your own computer when you're ready.</p><div className="local-status"><span className="status-indicator" /> LOCAL AI CONNECTOR <span className="status-pending">SETUP PENDING</span></div></div>
    </section>
  </div>;
}

function ModulePage({ module }: { module: (typeof modules)[number] }) {
  const Icon = module.icon;
  return <div className="content-wrap module-view">
    <div className="eyebrow"><span className="eyebrow-line" /> ACADEMIC OS MODULE</div>
    <div className="module-title-row"><div className={"module-icon large " + module.tone}><Icon size={25} /></div><div><h1>{module.title}</h1><p>{module.description}</p></div></div>
    <div className="module-intro panel"><div><span className="eyebrow">MODULE OVERVIEW</span><h2>A focused space for better work.</h2><p>This module is part of the Academic OS foundation. Its individual workspaces will be implemented in the next development milestones.</p></div><div className="intro-decoration"><Icon size={54} strokeWidth={1} /></div></div>
    <div className="section-heading"><div><div className="eyebrow">PLANNED WORKSPACES</div><h2>What lives here</h2></div><span className="section-note">{module.items.length} workspaces</span></div>
    <div className="workspace-list">{module.items.map((item, i) => <div className="workspace-item" key={item}><div className="workspace-item-icon"><span>0{i + 1}</span></div><div className="workspace-item-copy"><strong>{item}</strong><span>Designed for your academic workflow</span></div><span className="planned-label">PLANNED</span></div>)}</div>
  </div>;
}

export default App;
