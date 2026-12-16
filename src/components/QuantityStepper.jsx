import cartIcon from '../assets/icons/icon-add-to-cart.svg'
import decrementIcon from '../assets/icons/icon-decrement-quantity.svg'
import incrementIcon from '../assets/icons/icon-increment-quantity.svg'

function QuantityStepper({ quantity = 0 }) {
  const baseStyles = 'absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 flex items-center w-40 h-11 rounded-full border text-sm font-semibold'

  return quantity === 0 ? (
    <button
      type="button"
      className={`${baseStyles} justify-center gap-2 bg-white border-rose-400 cursor-pointer hover:border-red hover:text-red`}
    >
      <img className="size-5" src={cartIcon} alt="" />
      <span>Add to Cart</span>
    </button>
  ) : (
    <div className={`${baseStyles} justify-between px-3 bg-red border-red text-white`}>
      <button
        type="button"
        aria-label="Decrease quantity"
        className="flex size-5 items-center justify-center rounded-full border border-white cursor-pointer"
      >
        <img src={decrementIcon} alt="" />
      </button>

      <span>{quantity}</span>

      <button
        type="button"
        aria-label="Increase quantity"
        className="flex size-5 items-center justify-center rounded-full border border-white cursor-pointer"
      >
        <img src={incrementIcon} alt="" />
      </button>
    </div>
  );
}

export default QuantityStepper
