import { formatCurrency } from "@/utils/formatCurrency"

function OrderItem({ product, quantity }) {
  return (
    <article className='flex items-center gap-3 sm:gap-4 border-b border-rose-100 py-4'>
      <img
        className='size-12 rounded object-cover'
        src={product.image.thumbnail || product.image.desktop}
        alt={product.name}
      />
      <div className='flex-1 min-w-0'>
        <p className='text-sm font-semibold truncate'>{product.name}</p>
        <div className='flex gap-4 mt-2 text-sm'>
          <span className='text-red font-semibold'>{quantity}x</span>
          <span className='text-rose-500'>@ {formatCurrency(product.price)}</span>
        </div>
      </div>
      <span className='font-semibold'>{formatCurrency(product.price * quantity)}</span>
    </article>
  )
}

export default OrderItem
