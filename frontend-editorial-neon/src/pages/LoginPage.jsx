import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LockKeyhole, Martini, Sparkles, Stars } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import NeonBackground from '../components/NeonBackground';
import GlassCard from '../components/GlassCard';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, authLoading } = useAuth();
  const [credentials, setCredentials] = useState({ username: 'admin', password: 'admin123' });
  const [error, setError] = useState('');

  const redirectPath = location.state?.from || '/';

  function updateField(event) {
    const { name, value } = event.target;
    setCredentials((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    try {
      await login(credentials);
      navigate(redirectPath, { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed');
    }
  }

  return (
    <div className="login-page">
      <NeonBackground />
      <div className="login-layout">
        <motion.section
          className="hero-panel"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="hero-badge">
            <Sparkles size={16} /> After-dark workflow club
          </div>
          <h1>
            Glow through
            <br />
            every execution.
          </h1>
          <p>
            Polished like a cocktail menu, alive like a midnight floor. Watch every process move,
            change, and land in full color.
          </p>

          <div className="credential-cards login-credential-cards">
            <div>
              <span>Admin list</span>
              <strong>admin / admin123</strong>
            </div>
            <div>
              <span>User list</span>
              <strong>user / user123</strong>
            </div>
            <div>
              <span>Mood</span>
              <strong>liquid neon</strong>
            </div>
          </div>
        </motion.section>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <GlassCard className="login-card">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Authentication</p>
                <h2>Welcome back</h2>
              </div>
              <div className="icon-burst">
                <LockKeyhole size={18} />
              </div>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
              <label className="field-block">
                <span>Username</span>
                <input
                  name="username"
                  value={credentials.username}
                  onChange={updateField}
                  placeholder="Enter username"
                  autoComplete="username"
                />
              </label>
              <label className="field-block">
                <span>Password</span>
                <input
                  type="password"
                  name="password"
                  value={credentials.password}
                  onChange={updateField}
                  placeholder="Enter password"
                  autoComplete="current-password"
                />
              </label>

              {error ? <p className="inline-error">{error}</p> : null}

              <button className="primary-button club-button" type="submit" disabled={authLoading}>
                <span className="club-button-glow" />
                <span className="club-button-content">
                  <Martini size={16} />
                  {authLoading ? 'Authenticating…' : 'Enter the club'}
                  <Stars size={14} />
                </span>
              </button>
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
