import confirmedIcon from '@/assets/icons/icon-order-confirmed.svg'
import OrderItem from './OrderItem'
import { formatCurrency } from '@/utils/formatCurrency'
import { useCartStore, selectTotalPrice } from '../stores/useCartStore'

function ConfirmOrderModal({ onClose }) {
  const items = useCartStore((state) => state.items)
  const totalPrice = useCartStore(selectTotalPrice)
  const clearCart = useCartStore((state) => state.clearCart)
  const handleStartNewOrder = () => {
    clearCart()
    onClose()
  }

  return (
    <div className='fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 sm:p-6'>
      <section
        role='dialog'
        aria-modal='true'
        aria-labelledby='order-title'
        className='w-full sm:max-w-148 max-h-dvh overflow-y-auto bg-white rounded-t-xl sm:rounded-xl p-6 sm:p-10'
      >
        <img
          src={confirmedIcon}
          alt=''
          className='size-12 mb-6'
        />
        <h2 id='order-title' className='text-[40px] leading-tight font-bold mb-2 text-rose-900'>Order Confirmed</h2>
        <p className='text-rose-500 mb-8'>We hope you enjoy your food!</p>
        <div className='bg-rose-50 rounded-lg px-6 mb-8'>
          {items.map(({ product, quantity }) => (
            <OrderItem key={product.id} product={product} quantity={quantity} />
          ))}
          <div className='flex items-center justify-between py-6'>
            <p className='text-sm'>Order Total</p>
            <span className='text-2xl font-bold'>{formatCurrency(totalPrice)}</span>
          </div>
        </div>
        <button
          type='button'
          onClick={handleStartNewOrder}
          className='w-full rounded-full bg-red text-white font-semibold py-4 cursor-pointer hover:brightness-90'
        >
          Start New Order
        </button>
      </section>
    </div>
  )
}

export default ConfirmOrderModal
