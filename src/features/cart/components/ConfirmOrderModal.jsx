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
    <div className='fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-6'>
      <section
        role='dialog'
        aria-modal='true'
        aria-labelledby='order-title'
        className='max-h-dvh w-full overflow-y-auto rounded-t-xl bg-white p-6 sm:max-w-148 sm:rounded-xl sm:p-10'
      >
        <img src={confirmedIcon} alt='' className='mb-6 size-12' />
        <h2 id='order-title' className='mb-2 text-[40px] leading-tight font-bold text-rose-900'>
          Order Confirmed
        </h2>
        <p className='mb-8 text-rose-500'>We hope you enjoy your food!</p>
        <div className='mb-8 rounded-lg bg-rose-50 px-6'>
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
          className='w-full cursor-pointer rounded-full bg-red py-4 font-semibold text-white hover:brightness-90'
        >
          Start New Order
        </button>
      </section>
    </div>
  )
}

export default ConfirmOrderModal
