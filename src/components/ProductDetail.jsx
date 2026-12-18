import { formatCurrency } from '../utils/formatCurrency'
import addToCartIcon from '../assets/icons/icon-add-to-cart.svg'

function ProductDetail({ product }) {
  return (
    <article className='grid items-center gap-8 md:grid-cols-2 lg:gap-12'>
      <picture className='flex justify-center'>
        <source media='(min-width: 1024px)' srcSet={product.image.desktop}/>
        <source media='(min-width: 768px)' srcSet={product.image.tablet}/>
        <img
          src={product.image.mobile}
          alt={product.name}
          className='aspect-square w-full rounded-xl object-cover max-w-120'
        />
      </picture>
      <div className='flex flex-col gap-4'>
        <p className='text-rose-500'>
          {product.category}
        </p>
        <h1 className='text-3xl font-bold leading-tight text-rose-900 lg:text-[40px]'>
          {product.name}
        </h1>
        <span className='text-2xl font-semibold text-red'>
          {formatCurrency(product.price)}
        </span>
        <p className='leading-relaxed text-rose-500'>
          {product.description}
        </p>
        <button
          type='button'
          className='mt-4 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-rose-400 bg-white text-sm font-semibold transition-colors hover:border-red hover:text-red sm:w-48'
        >
          <img src={addToCartIcon} alt='' className='size-5' />
          Add to Cart
        </button>
      </div>
    </article>
  )
}

export default ProductDetail
