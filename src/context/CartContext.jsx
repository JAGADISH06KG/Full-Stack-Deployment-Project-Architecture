import { createContext, useContext, useReducer, useEffect } from 'react'

const CartContext = createContext(null)

// ─── Reducer ──────────────────────────────────────────────────────────────────

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find(i => i.id === action.product.id)
      if (existing) {
        return state.map(i =>
          i.id === action.product.id
            ? { ...i, qty: i.qty + 1 }
            : i
        )
      }
      return [...state, { ...action.product, qty: 1 }]
    }

    case 'REMOVE':
      return state.filter(i => i.id !== action.id)

    case 'UPDATE_QTY':
      if (action.qty < 1) return state.filter(i => i.id !== action.id)
      return state.map(i =>
        i.id === action.id ? { ...i, qty: action.qty } : i
      )

    case 'CLEAR':
      return []

    case 'HYDRATE':
      return action.items

    default:
      return state
  }
}

// ─── Provider ─────────────────────────────────────────────────────────────────

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(
    cartReducer,
    [],
    () => {
      try {
        const saved = localStorage.getItem('shopforge:cart')
        return saved ? JSON.parse(saved) : []
      } catch {
        return []
      }
    }
  )

  // Persist to localStorage on every change
  useEffect(() => {
    localStorage.setItem('shopforge:cart', JSON.stringify(items))
  }, [items])

  const addToCart    = product => dispatch({ type: 'ADD', product })
  const removeFromCart = id  => dispatch({ type: 'REMOVE', id })
  const updateQty    = (id, qty) => dispatch({ type: 'UPDATE_QTY', id, qty })
  const clearCart    = ()    => dispatch({ type: 'CLEAR' })

  const totalItems   = items.reduce((sum, i) => sum + i.qty, 0)
  const totalPrice   = items.reduce((sum, i) => sum + i.price * i.qty, 0)

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQty, clearCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  )
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within <CartProvider>')
  return ctx
}
