import { Routes, Route } from 'react-router'
import HomePage from '@/pages/HomePage'
import ProductDetailPage from '@/pages/ProductDetailPage'

function AppRoutes({ onConfirmOrder }) {
  return (
    <Routes>
      <Route
        path='/'
        element={
          <HomePage onConfirmOrder={onConfirmOrder} />
        }
      />

      <Route
        path='/producto/:id'
        element={<ProductDetailPage />}
      />
    </Routes>
  )
}

export default AppRoutes
