import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Server, Activity, ClipboardList, ShieldCheck, Network,
  Search, Bell, ShieldHalf, Settings,
} from 'lucide-react';

const nav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/servers', label: 'Servers', icon: Server },
  { to: '/monitoring', label: 'Monitoring', icon: Activity },
  { to: '/events', label: 'Event Explorer', icon: ClipboardList },
  { to: '/security', label: 'Security', icon: ShieldCheck },
  { to: '/active-directory', label: 'Active Directory', icon: Network },
];

export default function Layout() {
  const { pathname } = useLocation();
  const current = nav.find((n) => (n.end ? pathname === n.to : pathname.startsWith(n.to)));

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <NavLink to="/" className="brand">
            <span className="brand-mark"><ShieldHalf size={20} /></span>
            <span>
              <div className="brand-name">InfraGuard</div>
              <div className="brand-sub">Corporate IT Intranet</div>
            </span>
          </NavLink>

          <nav className="topnav">
            {nav.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'active' : '')}>
                <Icon size={16} /> {label}
              </NavLink>
            ))}
          </nav>

          <div className="top-right">
            <div className="searchbox">
              <Search size={15} />
              <input placeholder="Search intranet…" />
            </div>
            <button className="icon-btn" title="Notifications">
              <Bell size={18} /><span className="badge-dot" />
            </button>
            <button className="icon-btn" title="Settings"><Settings size={18} /></button>
            <div className="user">
              <div className="avatar">A</div>
              <div>Administrator<small>IT Operations</small></div>
            </div>
          </div>
        </div>
      </header>

      <div className="infobar">
        <div className="infobar-inner">
          <div className="crumbs">
            Home <span>/</span> <b>{current ? current.label : 'Dashboard'}</b>
          </div>
          <div className="status-inline">
            <span className="dot" /> All systems connected · Domain: contoso.com
          </div>
        </div>
      </div>

      <main className="page">
        <Outlet />
      </main>

      <footer className="footer">
        InfraGuard Infrastructure Management v1.0 · For internal use only · IT Operations
      </footer>
    </>
  );
}
