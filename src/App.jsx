import { Routes, Route } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import Layout from './components/layout/Layout.jsx'
import LoadingSpinner from './components/ui/LoadingSpinner.jsx'

// Route-based code splitting — each page loads only when navigated to
const Home        = lazy(() => import('./pages/Home.jsx'))
const Catalog     = lazy(() => import('./pages/Catalog.jsx'))
const ProductDetail = lazy(() => import('./pages/ProductDetail.jsx'))
const Cart        = lazy(() => import('./pages/Cart.jsx'))
const Checkout    = lazy(() => import('./pages/Checkout.jsx'))
const NotFound    = lazy(() => import('./pages/NotFound.jsx'))

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/"                element={<Home />} />
          <Route path="/catalog"         element={<Catalog />} />
          <Route path="/catalog/:category" element={<Catalog />} />
          <Route path="/product/:id"     element={<ProductDetail />} />
          <Route path="/cart"            element={<Cart />} />
          <Route path="/checkout"        element={<Checkout />} />
          <Route path="*"                element={<NotFound />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}
