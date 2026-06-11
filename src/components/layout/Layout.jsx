import { Link, NavLink, useLocation } from 'react-router-dom'
import { useCart } from '@context/CartContext.jsx'
import styles from './Layout.module.css'

export default function Layout({ children }) {
  const { totalItems } = useCart()
  const { pathname } = useLocation()

  return (
    <div className={styles.shell}>
      <a href="#main" className={styles.skipLink}>Skip to content</a>

      {/* ── Nav ── */}
      <header className={styles.header}>
        <nav className={`${styles.nav} container`} aria-label="Main navigation">
          <Link to="/" className={styles.logo} aria-label="ShopForge home">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 20V10l8-6 8 6v10" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
              <rect x="9" y="14" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span>ShopForge</span>
          </Link>

          <ul className={styles.navLinks}>
            <li><NavLink to="/catalog" className={({ isActive }) => isActive ? styles.active : ''}>Catalog</NavLink></li>
            <li><NavLink to="/catalog/hand-tools">Hand Tools</NavLink></li>
            <li><NavLink to="/catalog/power-tools">Power Tools</NavLink></li>
            <li><NavLink to="/catalog/measuring">Measuring</NavLink></li>
          </ul>

          <Link to="/cart" className={styles.cartBtn} aria-label={`Cart — ${totalItems} items`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 10a4 4 0 01-8 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {totalItems > 0 && (
              <span className={styles.cartBadge} aria-hidden="true">{totalItems}</span>
            )}
          </Link>
        </nav>
      </header>

      {/* ── Main ── */}
      <main id="main" className={styles.main}>
        {children}
      </main>

      {/* ── Footer ── */}
      <footer className={styles.footer}>
        <div className={`${styles.footerInner} container`}>
          <p className={styles.footerBrand}>ShopForge</p>
          <p className={styles.footerNote}>
            Curated tools and gear for makers who build things.
          </p>
          <nav className={styles.footerNav} aria-label="Footer navigation">
            <Link to="/catalog">Catalog</Link>
            <Link to="/cart">Cart</Link>
          </nav>
          <p className={styles.footerLegal}>
            © {new Date().getFullYear()} ShopForge. Demo project — no real transactions.
          </p>
        </div>
      </footer>
    </div>
  )
}
