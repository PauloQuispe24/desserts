import emptyCartIllustration from '@/assets/icons/illustration-empty-cart.svg'
import carbonNeutralIcon from '@/assets/icons/icon-carbon-neutral.svg'
import { formatCurrency } from '@/utils/formatCurrency'
import { useCartStore, selectTotalQuantity, selectTotalPrice } from '../stores/useCartStore'
import CartItem from './CartItem'

function CartSummary({ onConfirm }) {
  const items = useCartStore((state) => state.items)
  const totalQuantity = useCartStore(selectTotalQuantity)
  const totalPrice = useCartStore(selectTotalPrice)

  return (
    <section className='rounded-xl bg-white p-6'>
      <h2 className='text-2xl font-bold text-red'>
        Your Cart ({totalQuantity})
      </h2>

      {items.length === 0 ? (
        <div className='flex flex-col items-center gap-4 py-6'>
          <img
            src={emptyCartIllustration}
            alt=''
            className='h-25.75 w-30.25 object-contain'
          />
          <p className='text-center text-sm font-semibold text-rose-500'>
            Your added items will appear here
          </p>
        </div>
      ) : (
        <>
          <div>
            {items.map(({ product, quantity }) => (
              <CartItem
                key={product.id}
                product={product}
                quantity={quantity}
              />
            ))}
          </div>
          <div className='flex items-center justify-between py-6'>
            <span className='text-sm'>Order Total</span>
            <span className='text-2xl font-bold'>
              {formatCurrency(totalPrice)}
            </span>
          </div>
          <div className='mb-6 flex items-center justify-center gap-2 rounded-lg bg-rose-50 p-4 text-sm'>
            <img src={carbonNeutralIcon} alt='' />
            <p>
              This is a <strong>carbon-neutral</strong> delivery
            </p>
          </div>
          <button
            type='button'
            onClick={onConfirm}
            className='w-full cursor-pointer rounded-full bg-red py-4 font-semibold text-white transition-colors hover:brightness-90'
          >
            Confirm Order
          </button>
        </>
      )}
    </section>
  )
}

export default CartSummary
