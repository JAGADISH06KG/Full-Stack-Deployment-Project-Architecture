import { Link } from 'react-router-dom'
import { useCart } from '@context/CartContext.jsx'
import { useDocumentTitle } from '@hooks/useDocumentTitle.js'
import { useState } from 'react'
import styles from './Checkout.module.css'

export default function Checkout() {
  useDocumentTitle('Checkout')
  const { items, totalPrice, clearCart } = useCart()
  const [confirmed, setConfirmed] = useState(false)

  const shipping = totalPrice >= 120 ? 0 : 12
  const tax = Math.round(totalPrice * 0.08 * 100) / 100
  const total = totalPrice + shipping + tax

  if (confirmed) {
    return (
      <div className={`${styles.confirmed} container`}>
        <div className={styles.checkIcon} aria-hidden="true">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M8 12l3 3 5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h1 className={styles.confirmedTitle}>Order placed!</h1>
        <p className={styles.confirmedText}>
          This is a demo — no real order was processed. Thanks for exploring ShopForge.
        </p>
        <Link to="/" className={styles.homeBtn}>Back to home</Link>
      </div>
    )
  }

  return (
    <div className={`${styles.page} container`}>
      <h1 className={styles.title}>Checkout</h1>

      <div className={styles.layout}>
        {/* ── Form ── */}
        <div className={styles.form}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Contact</h2>
            <div className={styles.fieldGroup}>
              <label className={styles.label} htmlFor="email">Email</label>
              <input className={styles.input} id="email" type="email" placeholder="you@example.com" />
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Shipping address</h2>
            <div className={styles.fieldRow}>
              <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="first">First name</label>
                <input className={styles.input} id="first" type="text" placeholder="Ada" />
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="last">Last name</label>
                <input className={styles.input} id="last" type="text" placeholder="Lovelace" />
              </div>
            </div>
            <div className={styles.fieldGroup}>
              <label className={styles.label} htmlFor="address">Address</label>
              <input className={styles.input} id="address" type="text" placeholder="1 Infinite Loop" />
            </div>
            <div className={styles.fieldRow}>
              <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="city">City</label>
                <input className={styles.input} id="city" type="text" placeholder="London" />
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="zip">Postcode</label>
                <input className={styles.input} id="zip" type="text" placeholder="W1A 0AX" />
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Payment</h2>
            <div className={styles.demoBanner}>
              Demo mode — no real payment is processed.
            </div>
          </section>

          <button
            className={styles.placeOrder}
            onClick={() => { clearCart(); setConfirmed(true) }}
            disabled={items.length === 0}
          >
            Place order · ${total.toFixed(2)}
          </button>
        </div>

        {/* ── Summary ── */}
        <aside className={styles.summary}>
          <h2 className={styles.summaryTitle}>Order summary</h2>
          <ul className={styles.summaryItems}>
            {items.map(item => (
              <li key={item.id} className={styles.summaryItem}>
                <span className={styles.summaryItemName}>{item.name} × {item.qty}</span>
                <span>${item.price * item.qty}</span>
              </li>
            ))}
          </ul>
          <div className={styles.summaryTotals}>
            <div className={styles.totalRow}><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
            <div className={styles.totalRow}><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping}`}</span></div>
            <div className={styles.totalRow}><span>Tax</span><span>${tax.toFixed(2)}</span></div>
            <div className={`${styles.totalRow} ${styles.grand}`}><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
        </aside>
      </div>
    </div>
  )
}
