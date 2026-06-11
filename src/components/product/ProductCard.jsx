import { Link } from 'react-router-dom'
import { useCart } from '@context/CartContext.jsx'
import styles from './ProductCard.module.css'

export default function ProductCard({ product }) {
  const { addToCart, items } = useCart()
  const inCart = items.some(i => i.id === product.id)

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null

  function handleAdd(e) {
    e.preventDefault()   // don't navigate — stay on catalog
    addToCart(product)
  }

  return (
    <article className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.imageLink} tabIndex={-1} aria-hidden="true">
        <div className={styles.imageWrap}>
          <img
            src={product.images[0]}
            alt=""
            loading="lazy"
            decoding="async"
            width="400"
            height="320"
            className={styles.image}
          />
          {product.badge && (
            <span className={styles.badge}>{product.badge}</span>
          )}
          {!product.inStock && (
            <span className={`${styles.badge} ${styles.badgeOut}`}>Out of Stock</span>
          )}
        </div>
      </Link>

      <div className={styles.body}>
        <p className={styles.category}>{product.category.replace('-', ' ')}</p>

        <h2 className={styles.name}>
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h2>

        <div className={styles.rating} aria-label={`${product.rating} out of 5 — ${product.reviewCount} reviews`}>
          <Stars rating={product.rating} />
          <span className={styles.ratingText}>{product.rating}</span>
          <span className={styles.reviewCount}>({product.reviewCount})</span>
        </div>

        <div className={styles.footer}>
          <div className={styles.price}>
            <span className={styles.currentPrice}>${product.price}</span>
            {product.originalPrice && (
              <>
                <span className={styles.originalPrice}>${product.originalPrice}</span>
                <span className={styles.discount}>−{discount}%</span>
              </>
            )}
          </div>

          <button
            className={`${styles.addBtn} ${inCart ? styles.addBtnIn : ''}`}
            onClick={handleAdd}
            disabled={!product.inStock}
            aria-label={inCart ? `${product.name} added to cart` : `Add ${product.name} to cart`}
          >
            {inCart ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Added
              </>
            ) : product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </article>
  )
}

// ── Stars sub-component ────────────────────────────────────────────────────
function Stars({ rating }) {
  return (
    <span className={styles.stars} aria-hidden="true">
      {[1, 2, 3, 4, 5].map(n => (
        <span key={n} style={{ opacity: n <= Math.round(rating) ? 1 : 0.25 }}>★</span>
      ))}
    </span>
  )
}
