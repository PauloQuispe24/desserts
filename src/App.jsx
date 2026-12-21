import { useState } from 'react'
import AppRoutes from '@/routes/AppRoutes'
import CartButton from '@/features/cart/components/CartButton'
import CartDrawer from '@/features/cart/components/CartDrawer'
import ConfirmOrderModal from '@/features/cart/components/ConfirmOrderModal'
import { useCartStore, selectTotalPrice } from '@/features/cart/stores/useCartStore'
import { Toaster } from 'sonner'

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false)

  const items = useCartStore((state) => state.items)
  const totalPrice = useCartStore(selectTotalPrice)
  const clearCart = useCartStore((state) => state.clearCart)

  const [confirmedOrder, setConfirmedOrder] = useState(null)

  const handleConfirmOrder = () => {
    setConfirmedOrder({
      items,
      totalPrice
    })

    clearCart()
    setIsCartOpen(false)
  }

  return (
    <>
      <Toaster position='top-right' richColors closeButton duration={4000} />

      <div className='mx-auto flex max-w-304 justify-end px-6 pt-6'>
        <CartButton onClick={() => setIsCartOpen(true)} />
      </div>

      <AppRoutes onConfirmOrder={handleConfirmOrder} />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onConfirm={handleConfirmOrder}
      />

      {confirmedOrder && (
        <ConfirmOrderModal
          items={confirmedOrder.items}
          totalPrice={confirmedOrder.totalPrice}
          onClose={() => setConfirmedOrder(null)}
        />
      )}
    </>
  )
}

export default App
