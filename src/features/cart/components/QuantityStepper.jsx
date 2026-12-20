import cartIcon from '@/assets/icons/icon-add-to-cart.svg'
import decrementIcon from '@/assets/icons/icon-decrement-quantity.svg'
import incrementIcon from '@/assets/icons/icon-increment-quantity.svg'
import { useCartStore } from '@/features/cart/stores/useCartStore'

function QuantityStepper({ product, className='' }) {
  const quantity = useCartStore((state) =>
    state.items.find(
      (item) => item.product.id === product.id
    )?.quantity ?? 0
  )
  const addProduct = useCartStore((state) => state.addProduct)
  const increaseQuantity = useCartStore((state) => state.increaseQuantity)
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity)

  const baseStyles = `flex items-center w-40 h-11 rounded-full border text-sm font-semibold ${className}`

  return quantity === 0 ? (
    <button
      type='button'
      className={`${baseStyles} justify-center gap-2 bg-white border-rose-400 cursor-pointer hover:border-red hover:text-red`}
      onClick={() => addProduct(product)}
    >
      <img className='size-5' src={cartIcon} alt='' />
      <span>Add to Cart</span>
    </button>
  ) : (
    <div className={`${baseStyles} justify-between px-3 bg-red border-red text-white`}>
      <button
        type='button'
        aria-label='Decrease quantity'
        className='flex size-5 items-center justify-center rounded-full border border-white cursor-pointer'
        onClick={() => decreaseQuantity(product.id)}
      >
        <img src={decrementIcon} alt='' />
      </button>

      <span>{quantity}</span>

      <button
        type='button'
        aria-label='Increase quantity'
        className='flex size-5 items-center justify-center rounded-full border border-white cursor-pointer'
        onClick={() => increaseQuantity(product.id)}
      >
        <img src={incrementIcon} alt='' />
      </button>
    </div>
  );
}

export default QuantityStepper
