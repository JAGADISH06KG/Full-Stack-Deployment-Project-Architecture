import { Link } from 'react-router-dom'
import { useDocumentTitle } from '@hooks/useDocumentTitle.js'
import styles from './NotFound.module.css'

export default function NotFound() {
  useDocumentTitle('Page not found')

  return (
    <div className={`${styles.page} container`}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.text}>The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className={styles.homeBtn}>Back to home</Link>
    </div>
  )
}
