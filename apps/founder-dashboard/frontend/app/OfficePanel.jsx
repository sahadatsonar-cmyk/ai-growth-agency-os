'use client';

import { useEffect, useState } from 'react';

const labels = {
  en: {
    title: 'Virtual Office', intro: 'Local orchestration runs and Founder decisions.',
    newRun: 'New fictional run', runs: 'Runs', noRuns: 'No runs yet.', select: 'Select a run to inspect its records.',
    requestId: 'Request ID', titleField: 'Project title', objective: 'Objective', division: 'Division',
    criteria: 'Acceptance criteria, one per line', sections: 'Sections, one per line as Title | Content',
    mode: 'Review scenario', fictional: 'This request contains fictional data only', create: 'Create plan',
    cancel: 'Cancel', board: 'Task board', timeline: 'Handoff timeline', inbox: 'Notification inbox',
    noItems: 'No items recorded.', markRead: 'Mark read', read: 'Read', gate: 'Founder decision',
    action: 'Action', artifact: 'Artifact version', destination: 'Destination', cost: 'Cost', conditions: 'Conditions',
    note: 'Decision note', approve: 'Approve', deny: 'Deny', resume: 'Resume local run',
    evidence: 'Review evidence', artifacts: 'Artifacts', view: 'View artifact', events: 'Run events', details: 'Request details', provider: 'Draft provider',
    warning: 'Local simulation. Decisions are recorded locally. Hosted providers are inactive.',
    model: 'Local model', chooseModel: 'Select an installed model', planned: 'Planned', unavailable: 'Unavailable',
    error: 'Could not complete the local request.', invalid: 'Enter each section as Title | Content.',
  },
  bn: {
    title: 'ভার্চুয়াল অফিস', intro: 'লোকাল রান ও ফাউন্ডারের সিদ্ধান্ত।',
    newRun: 'নতুন কাল্পনিক রান', runs: 'রানসমূহ', noRuns: 'এখনো কোনো রান নেই।', select: 'নথি দেখতে একটি রান বাছুন।',
    requestId: 'অনুরোধ ID', titleField: 'প্রজেক্টের নাম', objective: 'উদ্দেশ্য', division: 'বিভাগ',
    criteria: 'গ্রহণের শর্ত, প্রতি লাইনে একটি', sections: 'সেকশন, প্রতি লাইনে Title | Content',
    mode: 'রিভিউ পরিস্থিতি', fictional: 'এই অনুরোধে শুধু কাল্পনিক তথ্য আছে', create: 'পরিকল্পনা তৈরি',
    cancel: 'বাতিল', board: 'টাস্ক বোর্ড', timeline: 'হ্যান্ডঅফ টাইমলাইন', inbox: 'নোটিফিকেশন ইনবক্স',
    noItems: 'কোনো নথি নেই।', markRead: 'পড়া হয়েছে', read: 'পঠিত', gate: 'ফাউন্ডারের সিদ্ধান্ত',
    action: 'কাজ', artifact: 'নথির সংস্করণ', destination: 'গন্তব্য', cost: 'খরচ', conditions: 'শর্ত',
    note: 'সিদ্ধান্তের নোট', approve: 'অনুমোদন', deny: 'প্রত্যাখ্যান', resume: 'লোকাল রান চালান',
    evidence: 'রিভিউয়ের প্রমাণ', artifacts: 'নথি', view: 'নথি দেখুন', events: 'রানের ঘটনা', details: 'অনুরোধের বিবরণ', provider: 'ড্রাফট প্রোভাইডার',
    warning: 'লোকাল সিমুলেশন। সিদ্ধান্ত লোকালে লেখা হয়। Hosted provider নিষ্ক্রিয়।',
    model: 'লোকাল মডেল', chooseModel: 'ইনস্টল করা মডেল বাছুন', planned: 'পরিকল্পিত', unavailable: 'পাওয়া যায়নি',
    error: 'লোকাল অনুরোধ সম্পন্ন হয়নি।', invalid: 'প্রতি সেকশন Title | Content আকারে লিখুন।',
  },
};

async function request(path, data) {
  const response = await fetch('/api/office/runs' + path, data === undefined ? { cache: 'no-store' } : {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
  });
  const body = await response.json();
  if (!response.ok) throw new Error(typeof body.detail === 'string' ? body.detail : String(response.status));
  return body;
}

export default function OfficePanel({ lang }) {
  const t = labels[lang] || labels.en;
  const [runs, setRuns] = useState([]);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [artifact, setArtifact] = useState(null);
  const [requestId, setRequestId] = useState('');
  const [providers, setProviders] = useState([]);
  const [provider, setProvider] = useState('local-deterministic');
  const run = runs.find(r => r.run_id === selected);

  async function refresh() {
    const data = await request('');
    setRuns(data);
    return data;
  }
  useEffect(() => { refresh().catch(e => setError(e.message)); }, []);
  async function loadProviders() {
    const response = await fetch('/api/office/providers', { cache: 'no-store' });
    if (!response.ok) throw new Error(t.error);
    setProviders(await response.json());
  }
  useEffect(() => { loadProviders().catch(e => setError(e.message)); }, []);
  async function act(operation) {
    setBusy(true); setError('');
    try {
      const result = await operation();
      await refresh();
      if (result?.run_id) setSelected(result.run_id);
      setArtifact(null);
      return result;
    } catch (e) { setError(e.message || t.error); return null; }
    finally { setBusy(false); }
  }
  function openForm() {
    setRequestId('LOCAL-' + Date.now());
    setProvider('local-deterministic');
    loadProviders().catch(e => setError(e.message));
    setForm(true); setError('');
  }
  async function create(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const sections = data.sections.split('\n').filter(s => s.trim()).map(s => {
      const split = s.indexOf('|');
      return split < 0 ? null : { title: s.slice(0, split).trim(), content: s.slice(split + 1).trim() };
    });
    if (!sections.length || sections.some(s => !s || !s.title || !s.content)) { setError(t.invalid); return; }
    const result = await act(() => request('', {
      request_id: data.requestId, title: data.title, objective: data.objective, division: data.division,
      fictional: data.fictional === 'on', review_mode: data.mode,
      ...(provider === 'ollama' ? { provider, model: data.model } : {}),
      acceptance_criteria: data.criteria.split('\n').map(s => s.trim()).filter(Boolean),
      deliverable_sections: sections,
    }));
    if (result) setForm(false);
  }
  async function decide(event, gate) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const choice = event.nativeEvent.submitter?.value;
    if (!choice) { setError(t.error); return; }
    await act(() => request('/' + run.run_id + '/decisions', {
      gate: gate.id, artifact: gate.artifact, destination: gate.destination,
      decision: choice, note: data.get('note'),
    }));
  }
  async function viewArtifact(version) {
    setError('');
    try { setArtifact(await request('/' + run.run_id + '/artifacts/' + version)); }
    catch (e) { setError(e.message); }
  }
  const notices = runs.flatMap(r => (r.notifications || []).map((n, index) => ({
    ...n, runId: r.run_id, index, title: r.request.title || r.request_id,
    read: (r.read_notifications || []).includes(index),
  })));
  const pendingGates = run ? Object.values(run.gates || {}).filter(g => g.decision === 'PENDING') : [];
  return <div className="office-panel">
    <div className="page-heading"><div><div className="eyebrow">M12</div><h1>{t.title}</h1><p>{t.intro}</p></div>
      <button className="primary" disabled={busy} onClick={openForm}>{t.newRun}</button></div>
    <p className="message">{t.warning}</p>
    <section className="panel"><div className="panel-head"><h2>{t.provider}</h2></div>
      {providers.map(p => <div className="record" key={p.id}><strong>{p.id}</strong>
        <span className="badge">{p.status === 'PLANNED' ? t.planned : p.status === 'UNAVAILABLE' ? t.unavailable : p.status}</span></div>)}
    </section>
    {error && <p className="message error" role="alert">{error}</p>}
    {form && <section className="panel"><form className="office-form" onSubmit={create}>
      <h2>{t.newRun}</h2>
      <label>{t.requestId}<input name="requestId" defaultValue={requestId} required maxLength={100}/></label>
      <label>{t.titleField}<input name="title" defaultValue="Example service brief" required maxLength={120}/></label>
      <label>{t.objective}<textarea name="objective" defaultValue="Draft a fictional local service brief." required/></label>
      <label>{t.division}<select name="division"><option value="web-software">AI Web & Software Development</option><option value="automation-agents">AI Automation & Agent Engineering</option></select></label>
      <label>{t.provider}<select value={provider} onChange={e => setProvider(e.target.value)}>
        <option value="local-deterministic">Local deterministic</option>
        <option value="ollama" disabled={!providers.find(p => p.id === 'ollama')?.models.length}>Ollama</option>
      </select></label>
      {provider === 'ollama' && <label>{t.model}<select name="model" required defaultValue="">
        <option value="" disabled>{t.chooseModel}</option>
        {(providers.find(p => p.id === 'ollama')?.models || []).map(m => <option key={m} value={m}>{m}</option>)}
      </select></label>}
      <label>{t.criteria}<textarea name="criteria" defaultValue="Include the objective&#10;List proposed sections" required/></label>
      <label>{t.sections}<textarea name="sections" defaultValue="Introduction | Introduce the fictional service.&#10;Review | Request Founder review." required/></label>
      {provider === 'local-deterministic' && <label>{t.mode}<select name="mode" defaultValue="repairable"><option value="clean">Clean</option><option value="repairable">Repairable</option><option value="persistent">Persistent failure</option></select></label>}
      <label className="check-label"><input type="checkbox" name="fictional" required/> {t.fictional}</label>
      <div className="record-actions"><button className="primary" disabled={busy}>{t.create}</button><button type="button" className="secondary" onClick={() => setForm(false)}>{t.cancel}</button></div>
    </form></section>}
    <section className="panel"><div className="panel-head"><h2>{t.runs}</h2></div>
      {runs.length ? <div className="record-list">{runs.map(r => <button className="attention" key={r.run_id} onClick={() => { setSelected(r.run_id); setArtifact(null); setError(''); }}>
        <span><strong>{r.request.title || r.request_id}</strong><small>{r.run_id}</small></span><span className="badge">{r.state}</span></button>)}</div> : <p className="empty">{t.noRuns}</p>}</section>
    {run ? <>
      <section className="panel"><details className="history-record"><summary><strong>{t.details}</strong></summary>
        <div className="document"><p>{run.request.objective}</p><p>{t.division} · {run.request.division}</p>
          <p>{t.provider} · {run.request.provider || 'local-deterministic'} {run.request.model || ''}</p>
          <p>{t.criteria}</p><ul>{(run.request.acceptance_criteria || []).map((c, i) => <li key={i}>{c}</li>)}</ul>
          {(run.request.deliverable_sections || []).map((s, i) => <p key={i}><strong>{s.title}</strong> · {s.content}</p>)}</div>
      </details></section>
      <section className="panel"><div className="panel-head"><div><h2>{t.board}</h2><p>{run.request.title} · {run.state}</p></div>
        {run.state === 'APPROVED' && <button className="primary" disabled={busy} onClick={() => act(() => request('/' + run.run_id + '/resume', {}))}>{t.resume}</button>}</div>
        {(run.tasks || []).length ? <div className="task-board">{run.tasks.map(task => <div className="task-card" key={task.id}>
          <span className="badge">{task.state}</span><strong>{task.id} · {task.title}</strong><small>{task.role}</small><small>{(task.depends_on || []).join(', ')}</small>
        </div>)}</div> : <p className="empty">{t.noItems}</p>}</section>
      {pendingGates.map(g => <section className="panel" key={g.id}><div className="panel-head"><h2>{t.gate} · {g.id}</h2></div>
        <form className="office-form" onSubmit={e => decide(e, g)}>
          <p>{t.action} · {g.action}</p><p>{t.artifact} · {g.artifact}</p><p>{t.destination} · {g.destination}</p>
          <p>{t.cost} · {g.cost}</p><p>{t.conditions} · {g.conditions}</p>
          {(run.artifacts || []).some(a => a.version === g.artifact) && <button type="button" className="secondary" onClick={() => viewArtifact(g.artifact)}>{t.view}</button>}
          <label>{t.note}<textarea name="note" required maxLength={500}/></label>
          <div className="record-actions"><button className="primary" name="decision" value="APPROVED" disabled={busy}>{t.approve}</button>
            <button className="secondary" name="decision" value="DENIED" disabled={busy}>{t.deny}</button></div>
        </form></section>)}
      <section className="panel"><div className="panel-head"><h2>{t.timeline}</h2></div>
        {(run.handoffs || []).length ? run.handoffs.map((h, i) => <div className="record" key={i}><div><strong>{h.from} → {h.to}</strong><small>{h.task} · {h.artifact}</small></div></div>) : <p className="empty">{t.noItems}</p>}</section>
      <section className="panel"><div className="panel-head"><h2>{t.evidence}</h2></div>
        {(run.reviews || []).map((r, i) => <div className="record" key={i}><div><strong>{r.verdict} · {r.artifact}</strong><small>{JSON.stringify(r.checks)}</small></div></div>)}
        {(run.artifacts || []).map(a => <div className="record" key={a.version}><div><strong>{a.path}</strong><small>{a.version}</small>
          {a.provider && <small>{t.provider} · {a.provider.provider} · {a.provider.mode}{a.provider.model ? ' · ' + a.provider.model : ''}</small>}</div>
          <button className="secondary" onClick={() => viewArtifact(a.version)}>{t.view}</button></div>)}
        {artifact && <pre className="document">{artifact.content}</pre>}
      </section>
      <section className="panel"><div className="panel-head"><h2>{t.events}</h2></div>
        {(run.events || []).map((e, i) => <div className="record" key={i}><div><strong>{e.kind}</strong><small>{e.at}</small></div></div>)}</section>
    </> : <p className="muted">{t.select}</p>}
    <section className="panel"><div className="panel-head"><h2>{t.inbox}</h2></div>
      {notices.length ? notices.map(n => <div className="record" key={n.runId + '-' + n.index}><div><strong>{n.reason} · {n.title}</strong><small>{n.at}</small></div>
        <div className="record-actions"><button className="text-button" onClick={() => { setSelected(n.runId); setArtifact(null); }}>{t.runs}</button>
          {n.read ? <span className="badge">{t.read}</span> : <button className="secondary" disabled={busy} onClick={() => act(() => request('/' + n.runId + '/notifications/' + n.index + '/read', {}))}>{t.markRead}</button>}</div></div>) : <p className="empty">{t.noItems}</p>}</section>
  </div>;
}
