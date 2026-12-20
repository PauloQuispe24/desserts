import removeItemIcon from '@/assets/icons/icon-remove-item.svg'
import { formatCurrency } from '@/utils/formatCurrency'
import { useCartStore } from '../stores/useCartStore'

function CartItem({ product, quantity }) {
  const removeProduct = useCartStore((state) => state.removeProduct)
  const subtotal = product.price * quantity

  return (
    <article className='flex items-center justify-between gap-4 border-b border-rose-100 py-4'>
      <div className='min-w-0'>
        <h3 className='mb-2 text-sm font-semibold text-rose-900'>
          {product.name}
        </h3>
        <div className='flex flex-wrap items-center gap-2 text-sm'>
          <span className='mr-2 font-semibold text-red'>
            {quantity}x
          </span>
          <span className='text-rose-500'>
            @ {formatCurrency(product.price)}
          </span>
          <span className='font-semibold text-rose-500'>
            {formatCurrency(subtotal)}
          </span>
        </div>
      </div>
      <button
        type='button'
        aria-label={`Remove ${product.name} from cart`}
        onClick={() => removeProduct(product.id)}
        className='flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full border border-rose-400 transition-colors hover:border-rose-900'
      >
        <img src={removeItemIcon} alt='' />
      </button>
    </article>
  )
}

export default CartItem
