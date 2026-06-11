import { useState, useEffect } from 'react'

/**
 * useDebounce — delays updating a value until the user stops typing.
 * Prevents firing a filter on every keystroke.
 */
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
