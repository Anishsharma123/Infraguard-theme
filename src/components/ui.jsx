import { useState } from 'react';
import { RefreshCw } from 'lucide-react';

export function PageHead({ icon: Icon, title, subtitle, action }) {
  return (
    <div className="page-head">
      <div>
        <h1>{Icon && <Icon size={22} />} {title}</h1>
        <p>{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

export function RefreshButton({ label = 'Refresh', primary = false, onRefresh }) {
  const [busy, setBusy] = useState(false);
  const click = () => {
    setBusy(true);
    onRefresh?.();
    setTimeout(() => setBusy(false), 800);
  };
  return (
    <button className={`btn ${primary ? 'primary' : ''}`} onClick={click}>
      <RefreshCw size={15} className={busy ? 'spin' : ''} /> {label}
    </button>
  );
}

export function Stat({ label, value, note, icon: Icon, tone = '', unit }) {
  return (
    <div className={`card stat ${tone}`}>
      <div className="stat-top">
        <span>{label}</span>
        {Icon && <Icon size={18} />}
      </div>
      <div className="stat-value">
        {value}
        {unit && <small>{unit}</small>}
      </div>
      {note && <div className="stat-note">{note}</div>}
    </div>
  );
}

export function Card({ title, subtitle, action, children, bodyClass = 'card-body', className = '' }) {
  return (
    <section className={`card ${className}`}>
      {(title || action) && (
        <div className="card-head">
          <div>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      <div className={bodyClass}>{children}</div>
    </section>
  );
}

export function Bar({ label, value, max, tone = 'blue', display }) {
  const pct = max ? Math.min(100, (value / max) * 100) : Math.min(100, value);
  return (
    <div className="bar-row">
      <div className="bar-label">
        <span>{label}</span>
        <b>{display ?? value}</b>
      </div>
      <div className="bar"><span className={`c-${tone}`} style={{ width: `${pct}%` }} /></div>
    </div>
  );
}

export function Pill({ tone = 'gray', children }) {
  return <span className={`pill ${tone}`}>{children}</span>;
}
