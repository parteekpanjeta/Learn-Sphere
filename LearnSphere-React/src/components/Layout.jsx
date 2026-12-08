import { Outlet } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme.js';
import CartWidget from './CartWidget.jsx';
import Footer from './Footer.jsx';
import Navbar from './Navbar.jsx';
import PageStyles from './PageStyles.jsx';
import './ui-components.css';

export default function Layout() {
  const { theme, setTheme } = useTheme();

  return (
    <>
      <input className="theme-toggle" type="checkbox" aria-hidden="true" tabIndex={-1} checked={theme === 'dark'} readOnly />
      <div className="site">
        <PageStyles />
        <Navbar theme={theme} onThemeChange={(event) => setTheme(event.target.checked ? 'dark' : 'light')} />
        <main className="app-main"><Outlet /></main>
        <Footer />
        <CartWidget />
      </div>
    </>
  );
}
