import { formatCurrency } from '@/utils/formatCurrency'

function OrderItem({ product, quantity }) {
  return (
    <article className='flex items-center gap-3 border-b border-rose-100 py-4 sm:gap-4'>
      <img
        className='size-12 rounded object-cover'
        src={product.image.thumbnail || product.image.desktop}
        alt={product.name}
      />
      <div className='min-w-0 flex-1'>
        <p className='truncate text-sm font-semibold'>{product.name}</p>
        <div className='mt-2 flex gap-4 text-sm'>
          <span className='font-semibold text-red'>{quantity}x</span>
          <span className='text-rose-500'>@ {formatCurrency(product.price)}</span>
        </div>
      </div>
      <span className='font-semibold'>{formatCurrency(product.price * quantity)}</span>
    </article>
  )
}

export default OrderItem
