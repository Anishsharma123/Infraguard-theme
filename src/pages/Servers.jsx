import { useState } from 'react';
import { Plus, Search, Server, Pencil, Trash2 } from 'lucide-react';
import { PageHead, RefreshButton, Stat, Card, Pill } from '../components/ui.jsx';
import { servers as initial } from '../data.js';

export default function Servers() {
  const [list, setList] = useState(initial);
  const [q, setQ] = useState('');

  const filtered = list.filter((s) =>
    [s.name, s.fqdn, s.ip, s.type].join(' ').toLowerCase().includes(q.toLowerCase())
  );
  const online = list.filter((s) => s.status === 'Online').length;

  const remove = (id) => {
    if (window.confirm('Remove this server from the inventory?')) {
      setList((l) => l.filter((s) => s.id !== id));
    }
  };

  const add = () => {
    const name = window.prompt('Server name (e.g. APP01):');
    if (!name) return;
    setList((l) => [
      ...l,
      {
        id: Date.now(),
        name: name.toUpperCase(),
        fqdn: `${name.toLowerCase()}.contoso.com`,
        ip: '192.168.100.' + (11 + l.length),
        type: 'Member Server',
        environment: 'On-Premises',
        status: 'Unknown',
      },
    ]);
  };

  return (
    <>
      <PageHead
        title="Server Inventory"
        subtitle="Manage your organization's infrastructure servers."
        action={<button className="btn primary" onClick={add}><Plus size={16} /> Add Server</button>}
      />

      <div className="grid g3">
        <Stat label="Total Servers" value={list.length} />
        <Stat label="Online" value={online} tone="green" />
        <Stat label="Offline" value={list.filter((s) => s.status === 'Offline').length} tone="red" />
      </div>

      <Card className="mt" bodyClass="">
        <div className="toolbar">
          <div className="input-icon">
            <Search size={15} />
            <input className="input" placeholder="Search servers…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <RefreshButton />
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Server</th><th>IP Address</th><th>Type</th><th>Environment</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td>
                    <div className="row-flex">
                      <span className="srv-ico"><Server size={17} /></span>
                      <div><div className="cell-main">{s.name}</div><div className="cell-sub">{s.fqdn}</div></div>
                    </div>
                  </td>
                  <td className="mono">{s.ip}</td>
                  <td>{s.type}</td>
                  <td>{s.environment}</td>
                  <td><Pill tone={s.status === 'Online' ? 'green' : s.status === 'Offline' ? 'red' : 'amber'}>{s.status}</Pill></td>
                  <td>
                    <button className="icon-act" title="Edit"><Pencil size={15} /></button>
                    <button className="icon-act danger" title="Delete" onClick={() => remove(s.id)}><Trash2 size={15} /></button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--muted)', padding: 28 }}>No servers match your search.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="table-foot">Showing {filtered.length} of {list.length} servers</div>
      </Card>
    </>
  );
}
