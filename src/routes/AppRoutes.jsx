import { Routes, Route } from 'react-router'
import HomePage from '@/pages/HomePage'
import ProductDetailPage from '@/pages/ProductDetailPage'

function AppRoutes() {
  return (
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/producto/:id' element={<ProductDetailPage />}/>
    </Routes>
  );
}

export default AppRoutes
