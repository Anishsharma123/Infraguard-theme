import { Link } from 'react-router-dom';
import { Server, Activity, ShieldAlert, HelpCircle, Monitor, Clock, ArrowUpRight } from 'lucide-react';
import { PageHead, RefreshButton, Stat, Card, Bar, Pill } from '../components/ui.jsx';
import { servers } from '../data.js';

export default function Dashboard() {
  const total = servers.length;
  const online = servers.filter((s) => s.status === 'Online').length;
  const offline = servers.filter((s) => s.status === 'Offline').length;
  const unknown = total - online - offline;
  const envCount = (env) => servers.filter((s) => s.environment === env).length;

  return (
    <>
      <PageHead
        title="Infrastructure Overview"
        subtitle="Monitor and manage your enterprise infrastructure."
        action={<RefreshButton label="Refresh Data" />}
      />

      <div className="grid g4">
        <Stat label="Total Servers" value={total} note="Based on registered server records" icon={Server} />
        <Stat label="Online Servers" value={online} note="Based on registered server records" icon={Activity} tone="green" />
        <Stat label="Offline Servers" value={offline} note="Based on registered server records" icon={ShieldAlert} tone="red" />
        <Stat label="Unknown Status" value={unknown} note="Based on registered server records" icon={HelpCircle} tone="amber" />
      </div>

      <div className="grid g-main mt">
        <Card title="Infrastructure Status" subtitle="Current registered server status">
          <Bar label="Online" value={online} max={total} tone="green" />
          <Bar label="Offline" value={offline} max={total} tone="red" />
          <Bar label="Unknown / Maintenance" value={unknown} max={total} tone="amber" />
          <p className="footnote">Status is based on stored inventory records. Live health checks will be enabled with the monitoring agent.</p>
        </Card>

        <Card title="Infrastructure Summary" subtitle="Registered environments">
          {['On-Premises', 'Azure', 'AWS', 'GCP'].map((env) => (
            <div key={env} className="bar-label" style={{ padding: '9px 0', borderBottom: '1px solid var(--border-soft)' }}>
              <span>{env}</span>
              <b>{envCount(env)}</b>
            </div>
          ))}
        </Card>
      </div>

      <Card
        className="mt"
        title="Registered Infrastructure"
        subtitle="Recently added servers"
        action={<Monitor size={18} color="var(--faint)" />}
        bodyClass=""
      >
        {servers.map((s) => (
          <div key={s.id} className="row-flex" style={{ padding: '14px 18px', justifyContent: 'space-between' }}>
            <div className="row-flex">
              <span className="srv-ico"><Server size={17} /></span>
              <div>
                <div className="cell-main">{s.name}</div>
                <div className="cell-sub">{s.fqdn} · {s.ip}</div>
              </div>
            </div>
            <div className="row-flex" style={{ gap: 14 }}>
              <Pill tone={s.status === 'Online' ? 'green' : 'red'}>{s.status}</Pill>
              <Link to="/servers" className="link"><ArrowUpRight size={16} /></Link>
            </div>
          </div>
        ))}
      </Card>

      <div className="notice mt">
        <Clock size={20} />
        <div>
          <b>Live Monitoring Integration</b>
          <p>
            The infrastructure inventory is connected. The next stage is connecting the monitoring agent to your actual
            Hyper-V servers to collect CPU, memory, disk and service health metrics.
          </p>
          <Pill tone="blue">Integration pending</Pill>
        </div>
      </div>
    </>
  );
}
