import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { filterProducts, CATEGORIES } from '@utils/products.js'
import { useFilters } from '@context/FilterContext.jsx'
import { useDebounce } from '@hooks/useDebounce.js'
import { useDocumentTitle } from '@hooks/useDocumentTitle.js'
import ProductCard from '@components/product/ProductCard.jsx'
import styles from './Catalog.module.css'

export default function Catalog() {
  const { category: routeCategory } = useParams()
  const { filters, setCategory, setSort, setSearch, resetFilters } = useFilters()
  const [searchInput, setSearchInput] = useState(filters.search)
  const debouncedSearch = useDebounce(searchInput, 250)

  // Sync route param → filter state
  const activeCategory = routeCategory ?? filters.category

  const products = useMemo(() => filterProducts({
    category: activeCategory,
    sort: filters.sort,
    search: debouncedSearch,
  }), [activeCategory, filters.sort, debouncedSearch])

  const currentCat = CATEGORIES.find(c => c.id === activeCategory)
  useDocumentTitle(currentCat?.id !== 'all' ? currentCat?.label : 'Catalog')

  function handleSearch(e) {
    setSearchInput(e.target.value)
    setSearch(e.target.value)
  }

  function handleClear() {
    setSearchInput('')
    resetFilters()
  }

  return (
    <div className={`${styles.page} container`}>
      {/* ── Sidebar ── */}
      <aside className={styles.sidebar} aria-label="Filter products">
        <h1 className={styles.sidebarTitle}>Catalog</h1>

        <nav>
          <p className={styles.filterLabel}>Category</p>
          <ul className={styles.categoryList}>
            {CATEGORIES.map(cat => (
              <li key={cat.id}>
                <button
                  className={`${styles.categoryBtn} ${activeCategory === cat.id ? styles.active : ''}`}
                  onClick={() => setCategory(cat.id)}
                  aria-current={activeCategory === cat.id ? 'true' : undefined}
                >
                  {cat.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* ── Main ── */}
      <div className={styles.main}>
        {/* Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.searchWrap}>
            <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5"/>
              <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <input
              className={styles.searchInput}
              type="search"
              placeholder="Search tools…"
              value={searchInput}
              onChange={handleSearch}
              aria-label="Search products"
            />
          </div>

          <select
            className={styles.sortSelect}
            value={filters.sort}
            onChange={e => setSort(e.target.value)}
            aria-label="Sort products"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="rating">Top rated</option>
            <option value="newest">Newest</option>
          </select>
        </div>

        {/* Results count */}
        <p className={styles.resultCount} aria-live="polite">
          {products.length === 0
            ? 'No products match your filters.'
            : `${products.length} product${products.length !== 1 ? 's' : ''}`
          }
          {(filters.search || activeCategory !== 'all') && (
            <button className={styles.clearBtn} onClick={handleClear}>
              Clear filters ×
            </button>
          )}
        </p>

        {/* Grid */}
        {products.length > 0 ? (
          <ul className={styles.grid} role="list">
            {products.map(p => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.empty}>
            <p>Try a different search term or category.</p>
            <button className={styles.ctaReset} onClick={handleClear}>View all products</button>
          </div>
        )}
      </div>
    </div>
  )
}
