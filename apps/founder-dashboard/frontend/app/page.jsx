'use client';

import { useEffect, useMemo, useState } from 'react';
import OfficePanel from './OfficePanel';

const words = {
  en: {
    workspace: 'Founder workspace', agency: 'Agency OS', navigation: 'WORKSPACE', overview: 'Overview', projects: 'Projects', approvals: 'Approvals', reports: 'Reports',
    local: 'Local workspace', founder: 'Founder', dashboard: 'Agency overview', intro: 'A live view of the records that guide your agency work.',
    newProject: 'New project', total: 'Total projects', active: 'In progress', pending: 'Pending approvals', tasks: 'Tasks', projectList: 'Project portfolio',
    projectHint: 'Current projects from your Markdown records', viewAll: 'View all', priority: 'Needs attention', priorityHint: 'Items requiring a decision or follow-up',
    noPriority: 'No pending items recorded.', noProjects: 'No projects recorded yet.', noTasks: 'No dashboard tasks recorded.', noApprovals: 'No dashboard approval requests recorded.',
    noReports: 'No reports recorded.', project: 'Project', division: 'Division', status: 'Status', owner: 'Owner', open: 'Open', back: 'Back',
    addTask: 'Add task', requestApproval: 'Request approval', taskTitle: 'Task title', title: 'Project title', objective: 'Problem and desired outcome',
    action: 'Requested action', artifact: 'Artifact / version', destination: 'Destination', risk: 'Risk and cost', note: 'Decision note',
    create: 'Create', save: 'Save', cancel: 'Cancel', approve: 'Approve record', reject: 'Reject record', brief: 'Project brief',
    projectSelect: 'Select project', decision: 'Decision', report: 'Report', allProjects: 'All projects', noBrief: 'No brief found.',
    loading: 'Loading workspace…', retry: 'Retry', error: 'Could not load the local API.', saved: 'Record saved.',
    approvalNote: 'This records your decision only. It does not execute the requested action.', theme: 'Toggle theme', language: 'Change language',
    records: 'Markdown records', reportHint: 'Read the latest project reports', approvalHint: 'Manage recorded requests and decisions', taskHint: 'Project tasks and their current state',
    divisions: 'Divisions', handoffs: 'CEO handoffs', directory: 'Documented role directory', routine: 'Documented routines',
    history: 'Historical decisions', documented: 'Documented work', source: 'Source', example: 'Fictional simulation example',
    noHandoffs: 'No example handoffs recorded.', noHistory: 'No historical decisions found.', readOnly: 'Read-only record',
    noDocumented: 'No additional work items documented.', catalogHint: 'Roles are documented in Markdown. Runtime availability is unverified.',
    handoffHint: 'Read the Central AI CEO procedures and recorded simulation examples. No agents run automatically.',
    newHandoff: 'Propose handoff', role: 'Recommended role', inputs: 'Required inputs', outputs: 'Expected outputs',
    approvalNeeded: 'Approval needed', handoffNote: 'This saves a proposed handoff locally. It does not assign or run an agent.',
    proposedHandoffs: 'Proposed handoffs', noProposals: 'No proposed handoffs recorded.', workRecords: 'Documented items', office: 'Virtual Office',
  },
  bn: {
    workspace: 'ফাউন্ডার ওয়ার্কস্পেস', agency: 'Agency OS', navigation: 'ওয়ার্কস্পেস', overview: 'সারসংক্ষেপ', projects: 'প্রজেক্ট', approvals: 'অনুমোদন', reports: 'রিপোর্ট',
    local: 'লোকাল ওয়ার্কস্পেস', founder: 'ফাউন্ডার', dashboard: 'এজেন্সি সারসংক্ষেপ', intro: 'এজেন্সির কাজের বর্তমান নথিগুলো এক জায়গায় দেখুন।',
    newProject: 'নতুন প্রজেক্ট', total: 'মোট প্রজেক্ট', active: 'চলমান', pending: 'অপেক্ষমাণ অনুমোদন', tasks: 'টাস্ক', projectList: 'প্রজেক্ট তালিকা',
    projectHint: 'Markdown নথি থেকে বর্তমান প্রজেক্ট', viewAll: 'সব দেখুন', priority: 'মনোযোগ প্রয়োজন', priorityHint: 'সিদ্ধান্ত বা অনুসরণ প্রয়োজন',
    noPriority: 'অপেক্ষমাণ বিষয় নেই।', noProjects: 'এখনো প্রজেক্ট নেই।', noTasks: 'কোনো টাস্ক নথিভুক্ত নেই।', noApprovals: 'কোনো অনুমোদন অনুরোধ নেই।',
    noReports: 'কোনো রিপোর্ট নেই।', project: 'প্রজেক্ট', division: 'বিভাগ', status: 'অবস্থা', owner: 'দায়িত্বপ্রাপ্ত', open: 'খুলুন', back: 'ফিরুন',
    addTask: 'টাস্ক যোগ', requestApproval: 'অনুমোদন চাইুন', taskTitle: 'টাস্কের নাম', title: 'প্রজেক্টের নাম', objective: 'সমস্যা ও কাঙ্ক্ষিত ফল',
    action: 'অনুরোধ করা কাজ', artifact: 'নথি ও সংস্করণ', destination: 'গন্তব্য', risk: 'ঝুঁকি ও খরচ', note: 'সিদ্ধান্তের নোট',
    create: 'তৈরি করুন', save: 'সংরক্ষণ', cancel: 'বাতিল', approve: 'অনুমোদন লিখুন', reject: 'প্রত্যাখ্যান লিখুন', brief: 'প্রজেক্ট ব্রিফ',
    projectSelect: 'প্রজেক্ট বাছুন', decision: 'সিদ্ধান্ত', report: 'রিপোর্ট', allProjects: 'সব প্রজেক্ট', noBrief: 'ব্রিফ পাওয়া যায়নি।',
    loading: 'ওয়ার্কস্পেস লোড হচ্ছে…', retry: 'আবার চেষ্টা', error: 'লোকাল API লোড করা যায়নি।', saved: 'নথি সংরক্ষিত হয়েছে।',
    approvalNote: 'শুধু সিদ্ধান্ত নথিভুক্ত হবে। অনুরোধ করা কাজ চালানো হবে না।', theme: 'থিম পরিবর্তন', language: 'ভাষা পরিবর্তন',
    records: 'Markdown নথি', reportHint: 'প্রজেক্টের রিপোর্ট পড়ুন', approvalHint: 'অনুরোধ ও সিদ্ধান্ত পরিচালনা করুন', taskHint: 'প্রজেক্টের টাস্ক ও বর্তমান অবস্থা',
    divisions: 'বিভাগ', handoffs: 'CEO হ্যান্ডঅফ', directory: 'নথিভুক্ত ভূমিকা', routine: 'নথিভুক্ত পদ্ধতি',
    history: 'পুরোনো সিদ্ধান্ত', documented: 'নথিভুক্ত কাজ', source: 'উৎস', example: 'কাল্পনিক সিমুলেশন উদাহরণ',
    noHandoffs: 'হ্যান্ডঅফ উদাহরণ নেই।', noHistory: 'পুরোনো সিদ্ধান্ত পাওয়া যায়নি।', readOnly: 'শুধু পড়ার নথি',
    noDocumented: 'অতিরিক্ত কাজ নথিভুক্ত নেই।', catalogHint: 'ভূমিকা Markdown-এ নথিভুক্ত। স্বয়ংক্রিয় এজেন্টের প্রাপ্যতা যাচাই হয়নি।',
    handoffHint: 'Central AI CEO-এর পদ্ধতি ও সিমুলেশন উদাহরণ পড়ুন। এজেন্ট স্বয়ংক্রিয়ভাবে চলে না।',
    newHandoff: 'হ্যান্ডঅফ প্রস্তাব', role: 'প্রস্তাবিত ভূমিকা', inputs: 'প্রয়োজনীয় ইনপুট', outputs: 'প্রত্যাশিত আউটপুট',
    approvalNeeded: 'প্রয়োজনীয় অনুমোদন', handoffNote: 'শুধু প্রস্তাব সংরক্ষিত হবে। কোনো এজেন্ট চালু হবে না।',
    proposedHandoffs: 'প্রস্তাবিত হ্যান্ডঅফ', noProposals: 'কোনো হ্যান্ডঅফ প্রস্তাব নেই।', workRecords: 'নথিভুক্ত আইটেম', office: 'ভার্চুয়াল অফিস',
  },
};

const paths = {
  overview: 'M3 3h8v8H3z M13 3h8v8h-8z M3 13h8v8H3z M13 13h8v8h-8z',
  projects: 'M3 6h7l2 3h9v11H3z M3 6V4h7l2 2h7v3',
  approvals: 'M8 3h8v3h3v15H5V6h3z M9 3v4h6V3 M8 13l3 3 5-6',
  reports: 'M6 3h9l4 4v14H6z M14 3v5h5 M9 12h7 M9 16h7',
  tasks: 'M4 6l2 2 3-4 M11 6h9 M4 13l2 2 3-4 M11 13h9 M11 19h9',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l4 2',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M19 5l-2 2 M7 17l-2 2',
  plus: 'M12 5v14 M5 12h14', arrow: 'M5 12h14 M14 7l5 5-5 5',
  office: 'M4 21V7l8-4 8 4v14 M2 21h20 M8 10h2 M14 10h2 M8 14h2 M14 14h2 M10 21v-4h4v4',
};
function Icon({ name, size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

async function api(path, options = {}) {
  const response = await fetch(`/api${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...options.headers }, cache: 'no-store' });
  if (!response.ok) throw new Error(`API ${response.status}`);
  return response.json();
}
const post = (path, data) => api(path, { method: 'POST', body: JSON.stringify(data) });
const patch = (path, data) => api(path, { method: 'PATCH', body: JSON.stringify(data) });
const taskStates = ['TODO', 'IN_PROGRESS', 'DONE', 'BLOCKED'];

export default function Dashboard() {
  const [lang, setLang] = useState('en');
  const [theme, setTheme] = useState('light');
  const [view, setView] = useState('overview');
  const [projects, setProjects] = useState([]);
  const [catalog, setCatalog] = useState({ divisions: [], routines: [] });
  const [selected, setSelected] = useState(null);
  const [modal, setModal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const t = words[lang];

  useEffect(() => {
    setLang(localStorage.getItem('agency-language') === 'bn' ? 'bn' : 'en');
    setTheme(localStorage.getItem('agency-theme') === 'dark' ? 'dark' : 'light');
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('agency-theme', theme); }, [theme]);
  useEffect(() => { document.documentElement.lang = lang; localStorage.setItem('agency-language', lang); }, [lang]);
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(''), 3500); return () => clearTimeout(timer); }, [notice]);

  async function load() {
    setLoading(true); setError('');
    try {
      const [list, directory] = await Promise.all([api('/projects'), api('/catalog')]);
      const details = await Promise.all(list.map(p => api(`/projects/${p.id}`)));
      setProjects(details);
      setCatalog(directory);
    } catch { setError(words[lang].error); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);
  function replaceProject(project) { setProjects(old => [...old.filter(p => p.id !== project.id), project].sort((a, b) => a.title.localeCompare(b.title))); }
  function navigate(next) { setView(next); setSelected(null); setError(''); }
  function openProject(id) { setSelected(id); setView('projects'); setError(''); }
  const current = projects.find(p => p.id === selected);
  const approvals = useMemo(() => projects.flatMap(p => p.approvals.map(a => ({ ...a, projectId: p.id, projectTitle: p.title }))), [projects]);
  const reports = useMemo(() => projects.flatMap(p => p.reports.map(r => ({ ...r, projectId: p.id, projectTitle: p.title }))), [projects]);
  const historical = projects.flatMap(p => (p.historicalApprovals || []).map(a => ({ ...a, projectId: p.id, projectTitle: p.title })));
  const examples = projects.flatMap(p => (p.handoffExamples || []).map(h => ({ ...h, projectId: p.id, projectTitle: p.title })));
  const handoffs = projects.flatMap(p => (p.handoffs || []).map(h => ({ ...h, projectId: p.id, projectTitle: p.title })));
  const allTasks = projects.flatMap(p => p.tasks.map(task => ({ ...task, projectId: p.id })));
  const pending = approvals.filter(a => a.state === 'PENDING');
  const attention = [
    ...pending.map(a => ({ id: a.id, title: a.action, sub: a.projectTitle, projectId: a.projectId, type: 'approvals' })),
    ...projects.filter(p => p.state === 'BLOCKED').map(p => ({ id: p.id, title: p.title, sub: p.state, projectId: p.id, type: 'projects' })),
  ];
  async function submitModal(event) {
    event.preventDefault(); setBusy(true); setError('');
    const values = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      let result;
      if (modal.type === 'project') result = await post('/projects', values);
      else if (modal.type === 'task') result = await post(`/projects/${modal.projectId}/tasks`, values);
      else if (modal.type === 'approval') result = await post(`/projects/${modal.projectId}/approvals`, values);
      else if (modal.type === 'handoff') {
        const { projectId, ...handoff } = values;
        result = await post(`/projects/${projectId}/handoffs`, handoff);
      }
      else result = await patch(`/projects/${modal.projectId}/approvals/${modal.id}`, { ...values, decision: modal.decision });
      replaceProject(result); setModal(null); setNotice(t.saved);
      if (modal.type === 'project') openProject(result.id);
    } catch (e) { setError(`${t.error} (${e.message})`); }
    finally { setBusy(false); }
  }
  async function changeTask(projectId, taskId, state) {
    setError('');
    try { replaceProject(await patch(`/projects/${projectId}/tasks/${taskId}`, { state })); setNotice(t.saved); }
    catch (e) { setError(`${t.error} (${e.message})`); }
  }
  function ProjectTable({ list }) {
    if (!list.length) return <p className="empty">{t.noProjects}</p>;
    return <div className="table-wrap"><table><thead><tr><th>{t.project}</th><th>{t.division}</th><th>{t.status}</th><th></th></tr></thead>
      <tbody>{list.map(p => <tr key={p.id}><td><button className="project-name" onClick={() => openProject(p.id)}><span className="project-icon"><Icon name="projects" size={17}/></span><span><strong>{p.title}</strong><small>{p.id}</small></span></button></td>
        <td className="muted">{p.division}</td><td><span className={`badge ${p.state === 'BLOCKED' ? 'warn' : p.state === 'COMPLETED' ? 'good' : ''}`}>{p.state}</span></td>
        <td><button className="icon-button" aria-label={t.open} onClick={() => openProject(p.id)}><Icon name="arrow" size={17}/></button></td></tr>)}</tbody></table></div>;
  }
  function ApprovalList({ list }) {
    if (!list.length) return <p className="empty">{t.noApprovals}</p>;
    return <div className="record-list">{list.map(a => <div className="record" key={`${a.projectId}-${a.id}`}><div><strong>{a.action}</strong><small>{a.projectTitle} · {a.artifact}</small><small>{a.destination} · {a.risk}</small></div>
      <div className="record-actions"><span className={`badge ${a.state === 'PENDING' ? 'warn' : 'good'}`}>{a.state}</span>{a.state === 'PENDING' && <><button className="secondary" onClick={() => setModal({ type: 'decision', projectId: a.projectId, id: a.id, decision: 'APPROVED' })}>{t.approve}</button><button className="secondary" onClick={() => setModal({ type: 'decision', projectId: a.projectId, id: a.id, decision: 'REJECTED' })}>{t.reject}</button></>}</div></div>)}</div>;
  }
  function HistoryList({ list }) {
    if (!list.length) return <p className="empty">{t.noHistory}</p>;
    return <div className="record-list">{list.map(a => <details className="history-record" key={`${a.projectId}-${a.source}-${a.title}`}>
      <summary><span><strong>{a.title}</strong><small>{a.projectTitle} · {a.source} · {t.readOnly}</small></span><span className="badge">{a.state}</span></summary>
      <pre className="document">{a.content}</pre></details>)}</div>;
  }
  const nav = ['overview', 'office', 'projects', 'approvals', 'reports', 'divisions', 'handoffs'];
  return <div className="shell">
    <aside className="sidebar"><div className="brand"><div className="brand-mark"><i/><i/><i/><i/></div><div><strong>{t.agency}</strong><small>{t.workspace}</small></div></div>
      <div className="nav-label">{t.navigation}</div><nav>{nav.map(n => <button key={n} className={view === n ? 'nav active' : 'nav'} onClick={() => navigate(n)}><Icon name={n}/><span>{t[n]}</span>{n === 'approvals' && pending.length > 0 && <b>{pending.length}</b>}</button>)}</nav>
      <div className="side-footer"><div className="avatar">F</div><div><strong>{t.founder}</strong><small>{t.local}</small></div></div>
    </aside>
    <main className="main"><header className="topbar"><div className="crumb">{t.workspace} <span>/</span> <strong>{t[view]}</strong></div><div className="tools"><button className="tool" title={t.language} onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}>{lang === 'en' ? 'বাংলা' : 'EN'}</button><button className="tool" title={t.theme} aria-label={t.theme} onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}><Icon name="sun" size={18}/></button><span className="avatar small">F</span></div></header>
      <div className="content">{error && <div className="message error">{error} <button onClick={load}>{t.retry}</button></div>}{notice && <div className="message">{notice}</div>}
      {loading ? <p className="empty">{t.loading}</p> : <>
        {view === 'office' && <OfficePanel lang={lang}/>}
        {view === 'overview' && <>
          <div className="page-heading"><div><div className="eyebrow"><span className="live-dot"/>{t.local}</div><h1>{t.dashboard}</h1><p>{t.intro}</p></div><button className="primary" onClick={() => setModal({ type: 'project' })}><Icon name="plus" size={18}/>{t.newProject}</button></div>
          <div className="stats">{[
            ['projects', t.total, projects.length], ['clock', t.active, projects.filter(p => p.state === 'IN_PROGRESS').length],
            ['approvals', t.pending, pending.length], ['tasks', t.tasks, allTasks.length],
            ['reports', t.workRecords, projects.reduce((count, p) => count + (p.documentedWork || []).length, 0)],
          ].map(([icon, label, value]) => <div className="stat" key={label}><div className="stat-icon"><Icon name={icon}/></div><span>{label}</span><strong>{value}</strong></div>)}</div>
          <section className="panel"><div className="panel-head"><div><h2>{t.projectList}</h2><p>{t.projectHint}</p></div><button className="text-button" onClick={() => navigate('projects')}>{t.viewAll} <Icon name="arrow" size={16}/></button></div><ProjectTable list={projects}/></section>
          <section className="panel"><div className="panel-head"><div><h2>{t.priority}</h2><p>{t.priorityHint}</p></div></div>{attention.length ? <div className="record-list">{attention.map(a => <button className="attention" key={a.id} onClick={() => openProject(a.projectId)}><span className="attention-dot"/><span><strong>{a.title}</strong><small>{a.sub}</small></span><Icon name="arrow" size={17}/></button>)}</div> : <p className="empty">{t.noPriority}</p>}</section>
        </>}
        {view === 'projects' && !current && <><div className="page-heading"><div><div className="eyebrow">{t.records}</div><h1>{t.projects}</h1><p>{t.projectHint}</p></div><button className="primary" onClick={() => setModal({ type: 'project' })}><Icon name="plus" size={18}/>{t.newProject}</button></div><section className="panel"><ProjectTable list={projects}/></section></>}
        {view === 'projects' && current && <><button className="text-button back" onClick={() => setSelected(null)}>← {t.back}</button><div className="page-heading"><div><div className="eyebrow">{current.id}</div><h1>{current.title}</h1><p>{current.division} · {current.state}</p></div></div>
          <section className="panel"><div className="panel-head"><h2>{t.tasks}</h2><button className="secondary" onClick={() => setModal({ type: 'task', projectId: current.id })}><Icon name="plus" size={16}/>{t.addTask}</button></div>
            {current.tasks.length ? <div className="record-list">{current.tasks.map(task => <div className="record" key={task.id}><div><strong>{task.title}</strong><small>{task.owner}</small></div><select value={task.state} onChange={e => changeTask(current.id, task.id, e.target.value)}>{taskStates.map(s => <option key={s}>{s}</option>)}</select></div>)}</div> : <p className="empty">{t.noTasks}</p>}</section>
          <section className="panel"><div className="panel-head"><h2>{t.documented}</h2></div>
            {(current.documentedWork || []).length ? <div className="record-list">{current.documentedWork.map((item, i) => <div className="record" key={i}><div><strong>{item.title}</strong><small>{item.source} · {item.section} · {t.readOnly}</small></div><span className="badge">{item.state}</span></div>)}</div> : <p className="empty">{t.noDocumented}</p>}</section>
          <section className="panel"><div className="panel-head"><h2>{t.approvals}</h2><button className="secondary" onClick={() => setModal({ type: 'approval', projectId: current.id })}><Icon name="plus" size={16}/>{t.requestApproval}</button></div><ApprovalList list={current.approvals.map(a => ({ ...a, projectId: current.id, projectTitle: current.title }))}/></section>
          <section className="panel"><div className="panel-head"><h2>{t.history}</h2></div><HistoryList list={(current.historicalApprovals || []).map(a => ({ ...a, projectId: current.id, projectTitle: current.title }))}/></section>
          <section className="panel"><div className="panel-head"><h2>{t.brief}</h2></div><pre className="document">{current.brief || t.noBrief}</pre></section></>}
        {view === 'approvals' && <><div className="page-heading"><div><div className="eyebrow">{t.records}</div><h1>{t.approvals}</h1><p>{t.approvalHint}</p></div></div><section className="panel"><ApprovalList list={approvals}/></section><section className="panel"><div className="panel-head"><h2>{t.history}</h2></div><HistoryList list={historical}/></section></>}
        {view === 'divisions' && <><div className="page-heading"><div><div className="eyebrow">{t.directory}</div><h1>{t.divisions}</h1><p>{t.catalogHint}</p></div></div>
          {catalog.divisions.map(d => <section className="panel" key={d.id}><div className="panel-head"><div><h2>{d.name}</h2><p>{d.source}</p></div></div>
            <div className="record-list">{d.roles.map(role => <div className="record" key={role.source}><div><strong>{role.name}</strong><small>{role.source}</small></div></div>)}</div></section>)}</>}
        {view === 'handoffs' && <><div className="page-heading"><div><div className="eyebrow">{t.records}</div><h1>{t.handoffs}</h1><p>{t.handoffHint}</p></div><button className="primary" disabled={!projects.length} onClick={() => setModal({ type: 'handoff' })}>{t.newHandoff}</button></div>
          <section className="panel"><div className="panel-head"><h2>{t.proposedHandoffs}</h2></div>{handoffs.length ? handoffs.map(h => <details className="history-record" key={`${h.projectId}-${h.id}`}><summary><span><strong>{h.task}</strong><small>{h.projectTitle} · {h.role}</small></span><span className="badge">{h.state}</span></summary><div className="document"><p>{t.inputs} · {h.inputs}</p><p>{t.outputs} · {h.outputs}</p><p>{t.approvalNeeded} · {h.approval}</p></div></details>) : <p className="empty">{t.noProposals}</p>}</section>
          <section className="panel"><div className="panel-head"><h2>{t.routine}</h2></div>{catalog.routines.map(r => <details className="history-record" key={r.name}><summary><strong>{r.name}</strong><span className="badge">{t.readOnly}</span></summary><pre className="document">{r.content}</pre></details>)}</section>
          <section className="panel"><div className="panel-head"><h2>{t.example}</h2></div>{examples.length ? examples.map(e => <details className="history-record" key={`${e.projectId}-${e.scenario}`}><summary><span><strong>{e.scenario}</strong><small>{e.projectTitle} · {e.source}</small></span></summary><pre className="document">{JSON.stringify(e.content, null, 2)}</pre></details>) : <p className="empty">{t.noHandoffs}</p>}</section></>}
        {view === 'reports' && <><div className="page-heading"><div><div className="eyebrow">{t.records}</div><h1>{t.reports}</h1><p>{t.reportHint}</p></div></div>{reports.length ? reports.map(r => <details className="panel report-panel" key={`${r.projectId}-${r.name}`}><summary><Icon name="reports"/><span><strong>{r.name}</strong><small>{r.projectTitle}</small></span></summary><pre className="document">{r.content}</pre></details>) : <p className="empty">{t.noReports}</p>}</>}
      </>}</div>
    </main>
    {modal && <div className="overlay" onMouseDown={e => { if (e.target === e.currentTarget && !busy) setModal(null); }}><form className="modal" onSubmit={submitModal}>
      <div className="modal-head"><h2>{modal.type === 'project' ? t.newProject : modal.type === 'task' ? t.addTask : modal.type === 'approval' ? t.requestApproval : modal.type === 'handoff' ? t.newHandoff : t.decision}</h2><button type="button" className="icon-button" onClick={() => setModal(null)}>×</button></div>
      {modal.type === 'project' && <><label>{t.title}<input name="title" required maxLength={120}/></label><label>{t.division}<input name="division" required maxLength={120}/></label><label>{t.owner}<input name="owner" defaultValue="Founder" required/></label><label>{t.objective}<textarea name="objective" required rows={4}/></label></>}
      {modal.type === 'task' && <><label>{t.taskTitle}<input name="title" required maxLength={200}/></label><label>{t.owner}<input name="owner" defaultValue="TBD" required/></label></>}
      {modal.type === 'approval' && <>{['action', 'artifact', 'destination', 'risk'].map(k => <label key={k}>{t[k]}<input name={k} required/></label>)}</>}
      {modal.type === 'handoff' && <><p className="muted">{t.handoffNote}</p><label>{t.projectSelect}<select name="projectId" required>{projects.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}</select></label>
        {Object.entries({ task: t.taskTitle, role: t.role, inputs: t.inputs, outputs: t.outputs, approval: t.approvalNeeded }).map(([key, label]) => <label key={key}>{label}<input name={key} required/></label>)}</>}
      {modal.type === 'decision' && <><p className="muted">{t.approvalNote}</p><label>{t.note}<textarea name="note" required rows={3}/></label></>}
      <div className="modal-actions"><button type="button" className="secondary" onClick={() => setModal(null)}>{t.cancel}</button><button className="primary" disabled={busy}>{modal.type === 'project' || modal.type === 'task' || modal.type === 'approval' ? t.create : t.save}</button></div>
    </form></div>}
  </div>;
}
