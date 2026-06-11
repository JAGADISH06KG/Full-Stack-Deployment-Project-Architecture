import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { getProduct } from '@utils/products.js'
import { useCart } from '@context/CartContext.jsx'
import { useDocumentTitle } from '@hooks/useDocumentTitle.js'
import styles from './ProductDetail.module.css'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = getProduct(id)
  const { addToCart, items } = useCart()
  const [activeImage, setActiveImage] = useState(0)
  const [added, setAdded] = useState(false)

  useDocumentTitle(product?.name ?? 'Product not found')

  if (!product) {
    return (
      <div className={`${styles.notFound} container`}>
        <p>Product not found.</p>
        <Link to="/catalog">Back to catalog</Link>
      </div>
    )
  }

  const inCart = items.some(i => i.id === product.id)

  function handleAdd() {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null

  return (
    <div className={`${styles.page} container`}>
      {/* Breadcrumb */}
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">›</span>
        <Link to="/catalog">Catalog</Link>
        <span aria-hidden="true">›</span>
        <Link to={`/catalog/${product.category}`}>{product.category.replace('-', ' ')}</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className={styles.layout}>
        {/* ── Images ── */}
        <div className={styles.gallery}>
          <div className={styles.mainImage}>
            <img
              key={activeImage}
              src={product.images[activeImage]}
              alt={product.name}
              width="640"
              height="480"
              className={styles.mainImg}
            />
            {product.badge && <span className={styles.badge}>{product.badge}</span>}
          </div>
          {product.images.length > 1 && (
            <div className={styles.thumbs}>
              {product.images.map((img, i) => (
                <button
                  key={i}
                  className={`${styles.thumb} ${i === activeImage ? styles.thumbActive : ''}`}
                  onClick={() => setActiveImage(i)}
                  aria-label={`Image ${i + 1}`}
                  aria-pressed={i === activeImage}
                >
                  <img src={img} alt="" width="80" height="64" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Info ── */}
        <div className={styles.info}>
          <p className={styles.category}>{product.category.replace('-', ' ')}</p>
          <h1 className={styles.name}>{product.name}</h1>

          <div className={styles.rating}>
            <span className={styles.stars} aria-label={`${product.rating} out of 5`}>
              {[1,2,3,4,5].map(n => (
                <span key={n} style={{ opacity: n <= Math.round(product.rating) ? 1 : 0.25 }}>★</span>
              ))}
            </span>
            <span className={styles.ratingVal}>{product.rating}</span>
            <span className={styles.reviewCount}>{product.reviewCount} reviews</span>
          </div>

          <div className={styles.price}>
            <span className={styles.currentPrice}>${product.price}</span>
            {product.originalPrice && (
              <>
                <span className={styles.originalPrice}>${product.originalPrice}</span>
                <span className={styles.discount}>Save {discount}%</span>
              </>
            )}
          </div>

          {!product.inStock && (
            <p className={styles.outOfStock}>Currently out of stock</p>
          )}

          <p className={styles.description}>{product.description}</p>

          <div className={styles.actions}>
            <button
              className={`${styles.addBtn} ${added ? styles.addBtnAdded : ''}`}
              onClick={handleAdd}
              disabled={!product.inStock}
            >
              {added ? '✓ Added to cart' : product.inStock ? 'Add to cart' : 'Out of stock'}
            </button>
            {inCart && (
              <Link to="/cart" className={styles.viewCart}>View cart →</Link>
            )}
          </div>

          {/* Specs */}
          <div className={styles.specs}>
            <h2 className={styles.specsTitle}>Specifications</h2>
            <dl className={styles.specsList}>
              {Object.entries(product.specs).map(([key, val]) => (
                <div key={key} className={styles.specRow}>
                  <dt className={styles.specKey}>{key}</dt>
                  <dd className={styles.specVal}>{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}
