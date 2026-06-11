import { createContext, useContext, useReducer } from 'react'

const FilterContext = createContext(null)

const initialState = {
  category: 'all',
  sort: 'featured',
  search: '',
}

function filterReducer(state, action) {
  switch (action.type) {
    case 'SET_CATEGORY': return { ...state, category: action.category }
    case 'SET_SORT':     return { ...state, sort: action.sort }
    case 'SET_SEARCH':   return { ...state, search: action.search }
    case 'RESET':        return initialState
    default:             return state
  }
}

export function FilterProvider({ children }) {
  const [filters, dispatch] = useReducer(filterReducer, initialState)

  const setCategory = category => dispatch({ type: 'SET_CATEGORY', category })
  const setSort     = sort     => dispatch({ type: 'SET_SORT', sort })
  const setSearch   = search   => dispatch({ type: 'SET_SEARCH', search })
  const resetFilters = ()      => dispatch({ type: 'RESET' })

  return (
    <FilterContext.Provider value={{ filters, setCategory, setSort, setSearch, resetFilters }}>
      {children}
    </FilterContext.Provider>
  )
}

export function useFilters() {
  const ctx = useContext(FilterContext)
  if (!ctx) throw new Error('useFilters must be used within <FilterProvider>')
  return ctx
}
