import { useState } from 'react';
import { Activity, AlertCircle, AlertTriangle, ShieldAlert, Search, Clock, CheckCircle2, ClipboardList } from 'lucide-react';
import { PageHead, RefreshButton, Stat, Card } from '../components/ui.jsx';

const severities = ['All', 'Critical', 'Error', 'Warning', 'Information', 'Verbose'];
const channels = ['All Channels', 'Security', 'System', 'Application', 'Directory Service'];
const ranges = ['Last hour', 'Last 6 hours', 'Last 24 hours', 'Last 7 days'];

export default function EventExplorer() {
  const [sev, setSev] = useState('All');
  const [q, setQ] = useState('');
  const [host, setHost] = useState('dc03.contoso.com');
  const [channel, setChannel] = useState('All Channels');
  const [range, setRange] = useState('Last 24 hours');
  const [updated, setUpdated] = useState(new Date());

  const clear = () => { setSev('All'); setQ(''); setChannel('All Channels'); setRange('Last 24 hours'); };

  return (
    <>
      <PageHead
        icon={ClipboardList}
        title="Event Explorer"
        subtitle="Centralized Windows Event Log monitoring and security analysis."
        action={<RefreshButton label="Refresh Events" primary onRefresh={() => setUpdated(new Date())} />}
      />

      <div className="grid g4">
        <Stat label="Total Events" value={0} note="Events collected from Windows" icon={Activity} />
        <Stat label="Critical Events" value={0} note="Critical severity events" icon={ShieldAlert} tone="red" />
        <Stat label="Errors" value={0} note="Error-level events" icon={AlertCircle} tone="orange" />
        <Stat label="Warnings" value={0} note="Warning-level events" icon={AlertTriangle} tone="amber" />
      </div>

      <Card className="mt">
        <div className="toolbar" style={{ padding: 0, border: 0 }}>
          <div className="input-icon">
            <Search size={15} />
            <input className="input" placeholder="Search event ID, source, message or hostname…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <input className="input" style={{ width: 200 }} value={host} onChange={(e) => setHost(e.target.value)} />
          <select className="select" value={range} onChange={(e) => setRange(e.target.value)}>
            {ranges.map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>

        <div className="chips" style={{ marginTop: 14 }}>
          <span className="field-label">Severity:</span>
          {severities.map((s) => (
            <button key={s} className={`chip ${sev === s ? 'on' : ''}`} onClick={() => setSev(s)}>{s}</button>
          ))}
        </div>

        <div className="chips" style={{ marginTop: 12 }}>
          <span className="field-label">Log channel:</span>
          <select className="select" style={{ height: 30 }} value={channel} onChange={(e) => setChannel(e.target.value)}>
            {channels.map((c) => <option key={c}>{c}</option>)}
          </select>
          <button className="link" onClick={clear}>Clear filters</button>
        </div>
      </Card>

      <Card
        className="mt"
        title="Windows Event Records"
        subtitle="Showing 0 of 0 events"
        action={<span className="field-label"><Clock size={12} style={{ verticalAlign: -2 }} /> Updated {updated.toLocaleTimeString()}</span>}
        bodyClass=""
      >
        <div className="empty">
          <CheckCircle2 size={34} />
          <b>No events found</b>
          Try changing your filters or time range.
        </div>
      </Card>
    </>
  );
}
