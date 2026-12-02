import { useState } from 'react';
import {
  Network, Server, CheckCircle2, Clock, User, Users, FolderTree, FileText, Monitor, ShieldCheck,
  ChevronRight, ChevronDown, Folder,
} from 'lucide-react';
import { PageHead, RefreshButton, Stat, Card } from '../components/ui.jsx';
import { adSummary as ad, adTree } from '../data.js';

const tabs = [
  { id: 'overview', label: 'Overview', icon: Network },
  { id: 'directory', label: 'Directory', icon: FolderTree },
  { id: 'users', label: 'Users', icon: User },
  { id: 'groups', label: 'Groups', icon: Users },
  { id: 'ous', label: 'Organizational Units', icon: Server },
  { id: 'gpo', label: 'Group Policies', icon: FileText },
];

function TreeNode({ node, depth = 0, selected, onSelect, expanded, toggle }) {
  const has = node.children?.length;
  const isOpen = expanded.has(node.name);
  return (
    <>
      <div
        className={`tree-row ${selected === node ? 'sel' : ''}`}
        style={{ paddingLeft: 12 + depth * 22 }}
        onClick={() => onSelect(node)}
      >
        <span className="tree-chev" onClick={(e) => { if (has) { e.stopPropagation(); toggle(node.name); } }}>
          {has ? (isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />) : null}
        </span>
        {depth === 0 ? <Network size={16} className="tree-ico" /> : <Folder size={16} className="tree-ico" />}
        {node.name}
        <span className="count">{node.count}</span>
      </div>
      {has && isOpen &&
        node.children.map((c) => (
          <TreeNode key={c.name} node={c} depth={depth + 1} selected={selected} onSelect={onSelect} expanded={expanded} toggle={toggle} />
        ))}
    </>
  );
}

function Placeholder({ title }) {
  return (
    <Card title={title}>
      <div className="empty" style={{ padding: 30 }}>
        <FolderTree size={30} />
        <b>{title} detail view</b>
        Detailed listings will appear here once directory sync is extended to this object type.
      </div>
    </Card>
  );
}

export default function ActiveDirectory() {
  const [tab, setTab] = useState('overview');
  const [selected, setSelected] = useState(adTree);
  const [expanded, setExpanded] = useState(new Set([adTree.name]));
  const toggle = (name) =>
    setExpanded((s) => {
      const n = new Set(s);
      n.has(name) ? n.delete(name) : n.add(name);
      return n;
    });

  return (
    <>
      <PageHead
        icon={Network}
        title="Active Directory"
        subtitle="Monitor and manage domain users, groups, organizational units and policies."
        action={<RefreshButton label="Refresh Directory" primary />}
      />

      <section className="card">
        <div className="domain-banner">
          <div className="domain-left">
            <span className="obj-ico"><Server size={20} /></span>
            <div>
              <div className="cell-main" style={{ fontSize: 16 }}>{ad.domain}</div>
              <div className="cell-sub">Active Directory domain</div>
              <div className="ok" style={{ fontSize: 12, marginTop: 3 }}>
                <CheckCircle2 size={12} style={{ verticalAlign: -2 }} /> Directory inventory connected
              </div>
            </div>
          </div>
          <div className="domain-right">
            Domain Controller
            <b>{ad.controller}</b>
            {ad.ip}
          </div>
        </div>
        <div className="sync-line">
          <span><Clock size={12} style={{ verticalAlign: -2 }} /> Last synchronized: {ad.lastSync}</span>
          <span className="ok">Success</span>
        </div>
      </section>

      <div className="grid g4 mt">
        <Stat label="Domain Users" value={ad.users} note="Discovered user accounts" icon={User} />
        <Stat label="Security Groups" value={ad.groups} note="Discovered directory groups" icon={Users} />
        <Stat label="Organizational Units" value={ad.ous} note="Discovered directory units" icon={FolderTree} />
        <Stat label="Group Policies" value={ad.gpos} note="Discovered policy objects" icon={FileText} />
      </div>

      <div className="grid g2 mt">
        <div className="card mini"><Monitor size={22} /><div><label>Domain Computers</label><b>{ad.computers}</b></div></div>
        <div className="card mini"><ShieldCheck size={22} /><div><label>Domain Controllers</label><b>{ad.controllers}</b></div></div>
      </div>

      <div className="tabs mt-lg">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} className={`tab ${tab === id ? 'on' : ''}`} onClick={() => setTab(id)}>
            <Icon size={15} /> {label}
          </button>
        ))}
      </div>

      {tab === 'overview' || tab === 'directory' ? (
        <div className="grid g-main">
          <Card title="Directory Hierarchy" subtitle="Explore your domain's organizational structure.">
            <TreeNode node={adTree} selected={selected} onSelect={setSelected} expanded={expanded} toggle={toggle} />
          </Card>

          <Card title="Object Details" subtitle="Selected directory object">
            <div className="obj-head">
              <span className="obj-ico"><Network size={20} /></span>
              <div><div className="cell-main" style={{ fontSize: 15 }}>{selected.name}</div><div className="cell-sub">{selected.type}</div></div>
            </div>
            <div className="kv"><label>Domain Name</label><div>{ad.domain}</div></div>
            <div className="kv"><label>Domain Controller</label><div>{ad.controller}</div></div>
            <div className="kv"><label>Child objects</label><div>{selected.count}</div></div>
            <div className="kv" style={{ borderTop: '1px solid var(--border-soft)', paddingTop: 12 }}>
              <label>Last synchronization</label><div>{ad.lastSync}</div>
            </div>
          </Card>
        </div>
      ) : (
        <Placeholder title={tabs.find((t) => t.id === tab).label} />
      )}

      <p className="footnote mt"><Clock size={12} style={{ verticalAlign: -2 }} /> Inventory refreshes automatically every 60 seconds. Last sync: {ad.lastSync}</p>
    </>
  );
}
