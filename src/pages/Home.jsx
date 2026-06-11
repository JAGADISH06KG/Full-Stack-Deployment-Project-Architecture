import { Link } from 'react-router-dom'
import { PRODUCTS, CATEGORIES } from '@utils/products.js'
import ProductCard from '@components/product/ProductCard.jsx'
import { useDocumentTitle } from '@hooks/useDocumentTitle.js'
import styles from './Home.module.css'

export default function Home() {
  useDocumentTitle('Tools for Makers')

  const featured = PRODUCTS.filter(p => p.badge === 'Best Seller' || p.badge === 'Staff Pick').slice(0, 4)

  return (
    <>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={`${styles.heroInner} container`}>
          <p className={styles.eyebrow}>Curated for craftspeople</p>
          <h1 className={styles.headline}>
            Tools that earn<br />
            their place on the bench.
          </h1>
          <p className={styles.subhead}>
            Hand-picked hand tools, precision measuring instruments, and workspace hardware
            for makers who take their craft seriously.
          </p>
          <div className={styles.heroCta}>
            <Link to="/catalog" className={styles.ctaPrimary}>Browse catalog</Link>
            <Link to="/catalog/hand-tools" className={styles.ctaSecondary}>Hand tools</Link>
          </div>
        </div>

        {/* decorative rule */}
        <div className={styles.heroRule} aria-hidden="true" />
      </section>

      {/* ── Category strip ── */}
      <section className={`${styles.categories} container`} aria-label="Browse by category">
        <ul className={styles.categoryList}>
          {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
            <li key={cat.id}>
              <Link to={`/catalog/${cat.id}`} className={styles.categoryPill}>
                {cat.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Featured products ── */}
      <section className={`${styles.featured} container`}>
        <header className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Best sellers</h2>
          <Link to="/catalog" className={styles.seeAll}>See all →</Link>
        </header>
        <ul className={styles.grid} role="list">
          {featured.map(p => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>

      {/* ── Banner ── */}
      <section className={`${styles.banner} container`}>
        <div className={styles.bannerInner}>
          <div>
            <h2 className={styles.bannerTitle}>Free shipping over $120</h2>
            <p className={styles.bannerText}>
              Every order ships in a plain cardboard box within two business days.
              No fuss, no upsells.
            </p>
          </div>
          <Link to="/catalog" className={styles.ctaSecondary}>Start shopping</Link>
        </div>
      </section>
    </>
  )
}
