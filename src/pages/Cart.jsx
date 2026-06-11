import { Link } from 'react-router-dom'
import { useCart } from '@context/CartContext.jsx'
import { useDocumentTitle } from '@hooks/useDocumentTitle.js'
import styles from './Cart.module.css'

export default function Cart() {
  useDocumentTitle('Cart')
  const { items, removeFromCart, updateQty, totalItems, totalPrice, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className={`${styles.empty} container`}>
        <div className={styles.emptyIcon} aria-hidden="true">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 10a4 4 0 01-8 0" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
          </svg>
        </div>
        <h1 className={styles.emptyTitle}>Your cart is empty</h1>
        <p className={styles.emptyText}>Browse the catalog to find something worth building with.</p>
        <Link to="/catalog" className={styles.ctaPrimary}>Browse catalog</Link>
      </div>
    )
  }

  const shipping = totalPrice >= 120 ? 0 : 12
  const tax = Math.round(totalPrice * 0.08 * 100) / 100

  return (
    <div className={`${styles.page} container`}>
      <h1 className={styles.title}>Cart</h1>

      <div className={styles.layout}>
        {/* ── Items ── */}
        <section aria-label="Cart items">
          <ul className={styles.itemList}>
            {items.map(item => (
              <li key={item.id} className={styles.item}>
                <Link to={`/product/${item.id}`} className={styles.itemImageLink}>
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    width="88"
                    height="72"
                    className={styles.itemImage}
                  />
                </Link>

                <div className={styles.itemBody}>
                  <Link to={`/product/${item.id}`} className={styles.itemName}>
                    {item.name}
                  </Link>
                  <p className={styles.itemCategory}>{item.category.replace('-', ' ')}</p>

                  <div className={styles.itemFooter}>
                    <div className={styles.qtyControl}>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => updateQty(item.id, item.qty - 1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                      >−</button>
                      <span className={styles.qty} aria-label={`Quantity: ${item.qty}`}>{item.qty}</span>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                      >+</button>
                    </div>
                    <span className={styles.itemPrice}>${item.price * item.qty}</span>
                  </div>
                </div>

                <button
                  className={styles.removeBtn}
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove ${item.name} from cart`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </button>
              </li>
            ))}
          </ul>

          <button className={styles.clearBtn} onClick={clearCart}>Clear cart</button>
        </section>

        {/* ── Summary ── */}
        <aside className={styles.summary}>
          <h2 className={styles.summaryTitle}>Order summary</h2>

          <dl className={styles.summaryLines}>
            <div className={styles.summaryRow}>
              <dt>Subtotal ({totalItems} items)</dt>
              <dd>${totalPrice.toFixed(2)}</dd>
            </div>
            <div className={styles.summaryRow}>
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? <span className={styles.free}>Free</span> : `$${shipping}`}</dd>
            </div>
            {shipping > 0 && (
              <p className={styles.freeShippingNote}>
                Add ${(120 - totalPrice).toFixed(2)} more for free shipping
              </p>
            )}
            <div className={styles.summaryRow}>
              <dt>Tax (8%)</dt>
              <dd>${tax.toFixed(2)}</dd>
            </div>
            <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
              <dt>Total</dt>
              <dd>${(totalPrice + shipping + tax).toFixed(2)}</dd>
            </div>
          </dl>

          <Link to="/checkout" className={styles.checkoutBtn}>
            Proceed to checkout →
          </Link>

          <Link to="/catalog" className={styles.continueShopping}>
            ← Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  )
}
