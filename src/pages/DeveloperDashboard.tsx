import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Activity, ArrowLeft, ArrowRight, Bell, Check, ChevronRight, CircleHelp, ClipboardList, Code2, Database, FileCode2, Layers3, LockKeyhole, Menu, Search, ServerOff, Settings2, ShieldCheck, X, type LucideIcon } from 'lucide-react'
import { integrationPoints, type IntegrationPoint } from '../data/integration'
import './DeveloperDashboard.css'

type Section = { label: string; path: string; icon: LucideIcon }
const sections: Section[] = [
  { label: 'Overview', path: '', icon: Activity },
  { label: 'Integration map', path: 'integrations', icon: Layers3 },
  { label: 'Data contracts', path: 'contracts', icon: FileCode2 },
  { label: 'Release checklist', path: 'checklist', icon: ClipboardList },
]

export default function DeveloperDashboard() {
  const { pathname } = useLocation()
  const section = pathname.split('/')[2] || ''
  const active = sections.find(s => s.path === section) || sections[0]
  const [menu, setMenu] = useState(false)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<IntegrationPoint | null>(null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [checks, setChecks] = useState<string[]>([])

  async function copyContract() {
    if (!selected) return
    try { await navigator.clipboard.writeText(`${selected.method} ${selected.endpoint}\n${selected.requirement}`); setCopied(true); window.setTimeout(() => setCopied(false), 2000) }
    catch { setError('Clipboard access is unavailable. Select and copy the contract details instead.') }
  }

  const filtered = integrationPoints.filter(p => `${p.name} ${p.description} ${p.owner}`.toLowerCase().includes(query.toLowerCase()))
  return <div className="dev-shell">
    <aside className={`dev-sidebar ${menu ? 'open' : ''}`}>
      <div className="dev-sidebar-head"><Link to="/developer" className="dev-logo"><span><Code2 size={21}/></span><span><strong>Panthera<span> Digital</span></strong><small>DEVELOPER WORKSPACE</small></span></Link><button className="dev-mobile-close" onClick={() => setMenu(false)} aria-label="Close navigation"><X size={21}/></button></div>
      <div className="dev-space-label">JACPHIL HEALTH <span>PHASE 1</span></div>
      <nav className="dev-nav" aria-label="Developer navigation">{sections.map(({label,path,icon:Icon}) => <NavLink end={path === ''} to={`/developer${path ? `/${path}` : ''}`} key={path} onClick={() => { setMenu(false); setSelected(null); setQuery('') }}><Icon size={18}/>{label}</NavLink>)}</nav>
      <div className="dev-sidebar-foot"><div className="dev-mode"><span className="dev-mode-dot"/><div><strong>Planning mode</strong><small>No backend connected</small></div></div><Link to="/" className="dev-back"><ArrowLeft size={16}/> Back to Jacphil Health</Link></div>
    </aside>
    {menu && <button className="dev-overlay" onClick={() => setMenu(false)} aria-label="Close navigation"/>}
    <div className="dev-main">
      <header className="dev-topbar"><div className="dev-top-left"><button className="dev-menu" aria-label="Open navigation" onClick={() => setMenu(true)}><Menu size={22}/></button><span>Panthera Digital <ChevronRight size={15}/> <strong>{active.label}</strong></span></div><div className="dev-top-right"><span className="dev-environment">FRONTEND ONLY</span><span className="dev-avatar">PD</span></div></header>
      <main className="dev-content">
        <div className="dev-heading"><div><span className="dev-kicker">PANTHERA DIGITAL / JACPHIL HEALTH</span><h1>{section === '' ? 'Developer workspace' : active.label}</h1><p>{section === '' ? 'A clear handoff from the Phase 1 experience to future backend services.' : section === 'integrations' ? 'Map each frontend experience to its future service boundary.' : section === 'contracts' ? 'Inspect typed adapter conventions and illustrative resource contracts.' : 'Track prerequisites before any live healthcare operation is enabled.'}</p></div><span className="dev-phase">Phase 1 · Frontend only</span></div>
        <div className="dev-warning"><ServerOff size={19}/><span><strong>No live services connected.</strong> This workspace maps future integration points; it does not display patient data, operational status or production telemetry.</span></div>
        {section === '' && <>
          <div className="dev-metrics"><div><span>INTEGRATION AREAS</span><strong>{integrationPoints.length.toString().padStart(2,'0')}</strong><small>Mapped for Phase 2</small><Layers3 size={20}/></div><div><span>CONNECTED SERVICES</span><strong>00</strong><small>Frontend-only by design</small><ServerOff size={20}/></div><div><span>DATA ACCESS</span><strong>None</strong><small>No operational data connected</small><Database size={20}/></div></div>
          <div className="dev-overview-grid"><section className="dev-panel"><div className="dev-panel-head"><div><h2>Integration roadmap</h2><p>Foundations before connected care.</p></div><Link to="/developer/integrations">View all <ArrowRight size={15}/></Link></div><div className="dev-roadmap">{integrationPoints.slice(0,4).map((item,i) => <Link to="/developer/integrations" key={item.id} onClick={() => setSelected(item)}><span className="dev-roadmap-index">0{i+1}</span><span><strong>{item.name}</strong><small>{item.owner}</small></span><span className="dev-status">Not connected</span><ChevronRight size={16}/></Link>)}</div></section><section className="dev-panel dev-notes"><div className="dev-panel-head"><div><h2>Before going live</h2><p>Non-negotiable foundations.</p></div><ShieldCheck size={19}/></div><ul><li><LockKeyhole size={18}/> Server-enforced roles and session security</li><li><ShieldCheck size={18}/> Consent, audit trails and data protection</li><li><Check size={18}/> Credential and clinical-scope verification</li><li><Bell size={18}/> Safe monitoring and incident response</li></ul><Link to="/developer/checklist">Open release checklist <ArrowRight size={15}/></Link></section></div>
        </>}
        {(section === 'integrations' || section === 'contracts') && <>
          <div className="dev-toolbar"><div className="dev-search"><Search size={18}/><input aria-label="Search integrations" placeholder="Search integration areas..." value={query} onChange={e => setQuery(e.target.value)}/></div><span>{filtered.length} areas · all unconnected</span></div>
          <div className="dev-integration-layout"><section className="dev-panel dev-integration-list"><div className="dev-panel-head"><div><h2>{section === 'contracts' ? 'Resource contracts' : 'Service boundaries'}</h2><p>Illustrative endpoints — not implemented.</p></div></div>{filtered.length ? filtered.map(item => <button className={selected?.id === item.id ? 'selected' : ''} onClick={() => { setSelected(item); setError('') }} key={item.id}><span className="dev-list-icon"><Code2 size={18}/></span><span><strong>{item.name}</strong><small>{item.description}</small></span><ChevronRight size={17}/></button>) : <div className="dev-empty"><CircleHelp size={22}/><strong>No areas found</strong><p>Try a different search.</p><button onClick={() => setQuery('')}>Clear search</button></div>}</section><section className="dev-panel dev-detail"><div className="dev-panel-head"><div><h2>{selected ? selected.name : 'Select an area'}</h2><p>{selected ? 'Phase 2 integration requirements' : 'Choose a service boundary to inspect its contract.'}</p></div><span className="dev-status">Not connected</span></div>{selected ? <div className="dev-detail-body"><span className="dev-detail-label">ILLUSTRATIVE API CONTRACT</span><div className="dev-endpoint"><span>{selected.method}</span><code>{selected.endpoint}</code></div><div className="dev-detail-row"><small>OWNER</small><strong>{selected.owner}</strong></div><div className="dev-detail-row"><small>FRONTEND ENTRY POINT</small><strong>{selected.screen}</strong></div><div className="dev-detail-row"><small>BACKEND REQUIREMENT</small><p>{selected.requirement}</p></div><div className="dev-detail-row"><small>PRIVACY / SAFETY</small><p>{selected.safety}</p></div><div className="dev-detail-actions"><button onClick={copyContract}><ClipboardList size={16}/>{copied ? 'Copied' : 'Copy contract'}</button></div>{error && <p role="alert" className="dev-error">{error}</p>}</div> : <div className="dev-placeholder"><Code2 size={32}/><p>Select a service boundary from the list to see its integration contract and its future integration requirements.</p></div>}</section></div>
        </>}
        {section === 'checklist' && <div className="dev-overview-grid"><section className="dev-panel"><div className="dev-panel-head"><div><h2>Phase 2 prerequisites</h2><p>Local checklist for planning only. It does not certify readiness.</p></div><span className="dev-status">{checks.length} / 7 reviewed</span></div><div className="dev-checklist">{['Define backend API contracts and versioning','Implement server-enforced authentication and role authorization','Complete consent, retention, encryption and audit design','Verify practitioner credentials and clinical scope','Design secure booking, clinical records and communications','Integrate regulated payment and prescription workflows','Complete security, clinical safety and accessibility review'].map((item,i) => <label key={item}><input type="checkbox" checked={checks.includes(item)} onChange={() => setChecks(prev => prev.includes(item) ? prev.filter(x => x !== item) : [...prev,item])}/><span><strong>0{i+1}</strong>{item}</span></label>)}</div></section><section className="dev-panel dev-notes"><div className="dev-panel-head"><div><h2>Important distinction</h2><p>Planning is not implementation.</p></div><Settings2 size={19}/></div><div className="dev-note-copy"><p>These checkboxes are local UI state only. They reset when the page reloads and do not indicate a passed test, production approval, or connected system.</p><p>Patient data must not be introduced into this frontend. A future backend must enforce authorization independently of frontend routing.</p><Link to="/developer/contracts">Review data contracts <ArrowRight size={15}/></Link></div></section></div>}
      </main>
    </div>
  </div>
}
