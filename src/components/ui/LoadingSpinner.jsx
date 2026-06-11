import styles from './LoadingSpinner.module.css'

export default function LoadingSpinner({ label = 'Loading…' }) {
  return (
    <div className={styles.wrap} role="status" aria-label={label}>
      <div className={styles.ring} aria-hidden="true" />
      <span className="visually-hidden">{label}</span>
    </div>
  )
}
