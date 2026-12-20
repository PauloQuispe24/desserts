import { Routes, Route } from 'react-router'
import HomePage from '@/pages/HomePage'
import ProductDetailPage from '@/pages/ProductDetailPage'
import CreateProductPage from '@/pages/CreateProductPage'
import EditProductPage from '@/pages/EditProductPage'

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

      <Route
        path='/producto/nuevo'
        element={<CreateProductPage />}
      />

      <Route
        path="/producto/:id/editar"
        element={<EditProductPage />}
      />
    </Routes>
  )
}

export default AppRoutes
