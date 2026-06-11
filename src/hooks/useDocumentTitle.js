import { useEffect } from 'react'

/**
 * useDocumentTitle — updates the browser tab title.
 * Restores the original title when the component unmounts.
 */
export function useDocumentTitle(title) {
  useEffect(() => {
    const prev = document.title
    document.title = title ? `${title} — ShopForge` : 'ShopForge — Tools for Makers'
    return () => { document.title = prev }
  }, [title])
}
