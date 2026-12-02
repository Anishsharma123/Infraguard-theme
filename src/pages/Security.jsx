import { Fragment, useState } from 'react';
import { ShieldCheck, ShieldAlert, AlertTriangle, Activity, Search, Server, Eye, ChevronRight } from 'lucide-react';
import { PageHead, RefreshButton, Stat, Card, Bar, Pill } from '../components/ui.jsx';
import { incidents } from '../data.js';

const sevTone = { Critical: 'red', High: 'orange', Medium: 'amber', Low: 'blue' };

export default function Security() {
  const [q, setQ] = useState('');
  const [sev, setSev] = useState('All Severities');
  const [open, setOpen] = useState(null);

  const count = (s) => incidents.filter((i) => i.severity === s).length;
  const rows = incidents.filter(
    (i) =>
      (sev === 'All Severities' || i.severity === sev) &&
      [i.title, i.rule, i.host].join(' ').toLowerCase().includes(q.toLowerCase())
  );

  return (
    <>
      <PageHead
        title="Security Intelligence"
        subtitle="Detect, monitor and investigate security threats across your infrastructure."
        action={<RefreshButton label="Refresh Data" />}
      />

      <div className="grid g4">
        <Stat label="Total Incidents" value={incidents.length} note="Detected security activity" icon={ShieldCheck} />
        <Stat label="Critical Incidents" value={count('Critical')} note="Detected security activity" icon={AlertTriangle} tone="red" />
        <Stat label="High Severity" value={count('High')} note="Detected security activity" icon={Activity} tone="orange" />
        <Stat label="Open Incidents" value={incidents.filter((i) => i.status === 'Open').length} note="Detected security activity" icon={ShieldAlert} tone="green" />
      </div>

      <Card className="mt" title="Threat Severity Overview" subtitle="Distribution of detected security incidents">
        <div className="sev-grid">
          <Bar label="Critical" value={count('Critical')} max={incidents.length} tone="red" />
          <Bar label="High" value={count('High')} max={incidents.length} tone="orange" />
          <Bar label="Medium" value={count('Medium')} max={incidents.length} tone="amber" />
          <Bar label="Low" value={count('Low')} max={incidents.length} tone="blue" />
        </div>
        <p className="footnote">Severity is assigned by the configured InfraGuard detection rules.</p>
      </Card>

      <Card
        className="mt"
        title="Detected Security Incidents"
        subtitle="Automatically identified by InfraGuard Security Analyzer"
        bodyClass=""
        action={
          <div className="chips">
            <div className="input-icon" style={{ minWidth: 200 }}>
              <Search size={14} />
              <input className="input" placeholder="Search incidents…" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <select className="select" value={sev} onChange={(e) => setSev(e.target.value)}>
              {['All Severities', 'Critical', 'High', 'Medium', 'Low'].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        }
      >
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Incident</th><th>Hostname</th><th>Severity</th><th>Risk Score</th><th>Occurrences</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {rows.map((i) => (
                <Fragment key={i.id}>
                  <tr>
                    <td><div className="cell-main">{i.title}</div><div className="cell-sub">{i.rule}</div></td>
                    <td><span className="row-flex" style={{ gap: 7 }}><Server size={14} color="var(--faint)" /> {i.host}</span></td>
                    <td><Pill tone={sevTone[i.severity]}>{i.severity}</Pill></td>
                    <td><b>{i.risk}</b> <span className="cell-sub">/100</span></td>
                    <td>{i.occurrences}</td>
                    <td><Pill tone="red">{i.status}</Pill></td>
                    <td>
                      <button className="link" onClick={() => setOpen(open === i.id ? null : i.id)}>
                        <Eye size={14} /> Details <ChevronRight size={13} style={{ transform: open === i.id ? 'rotate(90deg)' : 'none' }} />
                      </button>
                    </td>
                  </tr>
                  {open === i.id && (
                    <tr key={`${i.id}-d`}>
                      <td colSpan={7} style={{ background: 'var(--blue-soft)' }}>
                        <div className="grid g3">
                          <div className="kv"><label>Rule</label><div>{i.rule}</div></div>
                          <div className="kv"><label>Source host</label><div>{i.host}</div></div>
                          <div className="kv"><label>Recommended action</label><div>Review the account that received elevated privileges and confirm the change was authorized.</div></div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: 28, color: 'var(--muted)' }}>No incidents match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="table-foot">Showing {rows.length} of {incidents.length} incidents</div>
      </Card>
    </>
  );
}
