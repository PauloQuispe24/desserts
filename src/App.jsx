import { useState } from 'react'
import AppRoutes from '@/routes/AppRoutes'
import CartButton from '@/features/cart/components/CartButton'
import CartDrawer from '@/features/cart/components/CartDrawer'
import ConfirmOrderModal from '@/features/cart/components/ConfirmOrderModal'
import { Toaster } from 'sonner'

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleConfirmOrder = () => {
    setIsCartOpen(false)
    setIsModalOpen(true)
  }

  return (
    <>
      <Toaster
        position="top-right"
        richColors
        closeButton
        duration={4000}
      />

      <div className='mx-auto flex max-w-304 justify-end px-6 pt-6'>
        <CartButton onClick={() => setIsCartOpen(true)} />
      </div>

      <AppRoutes onConfirmOrder={handleConfirmOrder} />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onConfirm={handleConfirmOrder}
      />

      {isModalOpen && (
        <ConfirmOrderModal
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  )
}

export default App
