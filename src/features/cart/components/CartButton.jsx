import cartIcon from '@/assets/icons/icon-add-to-cart.svg'
import { useCartStore, selectTotalQuantity } from '../stores/useCartStore'

function CartButton({ onClick }) {
  const totalQuantity = useCartStore(selectTotalQuantity)

  return (
    <button
      type='button'
      onClick={onClick}
      aria-label={`Open cart, ${totalQuantity} items`}
      className='flex cursor-pointer items-center gap-2 rounded-full border border-rose-400 bg-white px-4 py-2 font-semibold transition-colors hover:border-red'
    >
      <img src={cartIcon} alt='' className='size-5' />

      <span>Cart ({totalQuantity})</span>
    </button>
  )
}

export default CartButton
