import { useState } from 'react';
import { Server, Activity, AlertCircle, Cpu, MemoryStick, HardDrive, Clock, TrendingUp } from 'lucide-react';
import { PageHead, RefreshButton, Stat, Card, Bar, Pill } from '../components/ui.jsx';
import { servers, metrics } from '../data.js';

function Metric({ title, icon: Icon, value, tone, note }) {
  return (
    <div className="card stat" style={{ borderLeftColor: tone === 'green' ? 'var(--green)' : tone === 'amber' ? '#d89614' : 'var(--blue)' }}>
      <div className="stat-top"><span>{title}</span><Icon size={18} /></div>
      <div className="stat-value">{value}<small>%</small></div>
      <div className="bar" style={{ margin: '6px 0' }}>
        <span className={`c-${tone}`} style={{ width: `${value}%` }} />
      </div>
      <div className="stat-note">{note}</div>
    </div>
  );
}

function History({ title, icon: Icon }) {
  return (
    <Card title={title} subtitle="Historical utilization" action={<Icon size={17} color="var(--faint)" />}>
      <div className="chart-empty">
        <div>
          <Activity size={22} />
          <div><b style={{ color: 'var(--muted)' }}>No historical data available</b></div>
          <div>Waiting for monitoring readings</div>
        </div>
      </div>
    </Card>
  );
}

export default function Monitoring() {
  const [range, setRange] = useState('24 Hours');
  const s = servers[0];

  return (
    <>
      <PageHead
        title="Infrastructure Monitoring"
        subtitle="Real-time performance and health information from connected servers."
        action={<RefreshButton label="Refresh Now" />}
      />

      <div className="grid g3">
        <Stat label="Registered Servers" value={1} icon={Server} />
        <Stat label="Reporting Servers" value={1} icon={Activity} tone="green" />
        <Stat label="Awaiting Metrics" value={0} icon={AlertCircle} tone="amber" />
      </div>

      <h2 className="mt-lg" style={{ fontSize: 15, color: 'var(--navy)', margin: '24px 0 10px' }}>Overall Resource Utilization</h2>
      <div className="grid g3">
        <Metric title="Average CPU" icon={Cpu} value={2.0} tone="blue" note="Average across reporting servers" />
        <Metric title="Average Memory" icon={MemoryStick} value={67.0} tone="green" note="Average RAM utilization" />
        <Metric title="Average Disk" icon={HardDrive} value={24.0} tone="amber" note="Average system drive utilization" />
      </div>

      <div className="page-head" style={{ margin: '26px 0 10px' }}>
        <div>
          <h2 style={{ fontSize: 15, color: 'var(--navy)' }}>Server Performance</h2>
          <p style={{ fontSize: 12 }}>Latest metrics and historical performance for each registered server</p>
        </div>
        <div className="chips">
          <span className="field-label">History:</span>
          {['1 Hour', '6 Hours', '24 Hours'].map((r) => (
            <button key={r} className={`chip ${range === r ? 'on' : ''}`} onClick={() => setRange(r)}>{r}</button>
          ))}
        </div>
      </div>

      <Card
        title={s.name}
        subtitle={`${s.fqdn} · ${s.ip}`}
        action={<Pill tone="green">Reporting metrics</Pill>}
      >
        <div className="grid g3">
          <Metric title="CPU Usage" icon={Cpu} value={metrics.cpu} tone="blue" note="Processor utilization" />
          <Metric title="Memory Usage" icon={MemoryStick} value={metrics.memory} tone="green" note="— GB used of — GB" />
          <Metric title="Disk Usage" icon={HardDrive} value={metrics.disk} tone="amber" note="— GB used of — GB" />
        </div>

        <h3 style={{ fontSize: 13.5, margin: '20px 0 10px', display: 'flex', gap: 7, alignItems: 'center', color: 'var(--navy)' }}>
          <TrendingUp size={16} /> Historical Performance <span style={{ color: 'var(--faint)', fontWeight: 400, fontSize: 12 }}>(0 readings · {range})</span>
        </h3>
        <div className="grid g3">
          <History title="CPU Utilization" icon={Cpu} />
          <History title="Memory Utilization" icon={MemoryStick} />
          <History title="Disk Utilization" icon={HardDrive} />
        </div>

        <div className="sync-line" style={{ marginTop: 18, padding: '10px 0 0' }}>
          <span><Clock size={12} style={{ verticalAlign: -2 }} /> Uptime: —</span>
          <span>Last collected: {metrics.lastCollected}</span>
        </div>
      </Card>

      <div className="sync-line" style={{ border: 0, padding: '12px 0 0' }}>
        <span>Automatic refresh interval: 30 seconds</span>
        <span>Last page refresh: {new Date().toLocaleTimeString()}</span>
      </div>
    </>
  );
}
