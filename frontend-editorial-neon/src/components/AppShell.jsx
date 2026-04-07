import { Link, useLocation } from 'react-router-dom';
import { Home, LogOut, Sparkles } from 'lucide-react';
import NeonBackground from './NeonBackground';
import { useAuth } from '../context/AuthContext';
import RoleBadge from './RoleBadge';

export default function AppShell({ children, title, subtitle, actions }) {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <div className="app-shell">
      <NeonBackground />
      <header className="topbar">
        <div className="brand-block">
          <div className="brand-logo">
            <Sparkles size={18} />
          </div>
          <div>
            <p className="eyebrow">PulseFlow Night Console</p>
            <h1>{title}</h1>
            <p className="subtle-copy">{subtitle}</p>
          </div>
        </div>

        <div className="topbar-actions">
          <div className="user-pill">
            <div>
              <strong>{user?.username}</strong>
              <span>Live authenticated session</span>
            </div>
            <RoleBadge role={user?.role || 'User'} />
          </div>
          <div className="nav-links">
            {location.pathname !== '/' && (
              <Link className="ghost-button" to="/">
                <Home size={16} /> Dashboard
              </Link>
            )}
            <button className="ghost-button" type="button" onClick={logout}>
              <LogOut size={16} /> Log out
            </button>
          </div>
        </div>
      </header>

      {actions ? <div className="page-actions">{actions}</div> : null}

      <main className="page-grid">{children}</main>
    </div>
  );
}
