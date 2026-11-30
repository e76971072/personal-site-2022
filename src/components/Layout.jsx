import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import Icon from './Icon';
import profile from '../data/profile';

const nav = [
  { to: '/projects', label: 'Work' },
  { to: '/resume', label: 'Experience' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const github = profile.socials.find((s) => s.icon === 'github');

// Fade elements marked .reveal in as they scroll into view.
function useReveal(pathname) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
}

// Light by default; the choice is remembered per browser.
function ThemeSwitch() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');

  const toggle = () => {
    const next = !dark;
    setDark(next);
    if (next) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      // storage unavailable; the choice just won't persist
    }
  };

  return (
    <button type="button" className="switch" role="switch" aria-checked={dark} onClick={toggle}>
      <span className="switch-track" aria-hidden="true"><span className="switch-knob" /></span>
      <span className="switch-label">{dark ? 'Dark' : 'Light'}</span>
    </button>
  );
}

// "SAT 5:30 P.M" in the visitor's local time, refreshed every 20 seconds.
function formatClock(d) {
  const day = d.toLocaleDateString('en-US', { weekday: 'short' });
  const h = d.getHours();
  const m = String(d.getMinutes()).padStart(2, '0');
  return `${day} ${h % 12 || 12}:${m} ${h < 12 ? 'A.M' : 'P.M'}`;
}

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 20000);
    return () => clearInterval(id);
  }, []);
  return <time className="clock" dateTime={now.toISOString()}>{formatClock(now)}</time>;
}

export default function Layout() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  useReveal(pathname);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="nav-shell">
          <Link to="/" className="brand" onClick={close} aria-label={`${profile.name}, home`}>
            {profile.name.replace(' ', '')}
          </Link>
          <nav className={`site-nav${open ? ' is-open' : ''}`} aria-label="Main">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} onClick={close}>{item.label}</NavLink>
            ))}
          </nav>
          {github && (
            <a className="nav-chip" href={github.href} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Icon name="github" size={15} /> GitHub
            </a>
          )}
          <button
            type="button"
            className="menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span className={`burger${open ? ' is-open' : ''}`} aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="frame footer-inner">
          <p className="footer-name">{profile.name}</p>
          <div className="footer-cols">
            <div>
              <p className="footer-label">Index</p>
              <ul className="footer-links">
                {nav.map((item) => <li key={item.to}><Link to={item.to}>{item.label}</Link></li>)}
              </ul>
            </div>
            <div>
              <p className="footer-label">Elsewhere</p>
              <ul className="footer-links">
                {profile.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer">{s.label} <Icon name="arrowUpRight" size={12} /></a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="frame footer-base">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>Design &amp; code by {profile.name.split(' ')[0]}</p>
        </div>
      </footer>

      <div className="corner-bar">
        <ThemeSwitch />
        <Clock />
      </div>
    </>
  );
}
