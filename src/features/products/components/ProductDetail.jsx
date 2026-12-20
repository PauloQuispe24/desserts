import { formatCurrency } from '@/utils/formatCurrency'
import QuantityStepper from '@/features/cart/components/QuantityStepper'
import CategoryBadge from '@/features/categories/components/CategoryBadge'
import { Link } from 'react-router'

function ProductDetail({ product, onDelete }) {
  return (
    <article className='grid items-center gap-8 md:grid-cols-2 lg:gap-12'>
      <picture className='flex justify-center'>
        <source media='(min-width: 1024px)' srcSet={product.image.desktop}/>
        <source media='(min-width: 768px)' srcSet={product.image.tablet || product.image.desktop}/>
        <img
          src={product.image.mobile || product.image.desktop}
          alt={product.name}
          className='aspect-square w-full rounded-xl object-cover max-w-120'
        />
      </picture>
      <div className='flex flex-col gap-4'>
        <CategoryBadge category={product.category} />
        <h1 className='text-3xl font-bold leading-tight text-rose-900 lg:text-[40px]'>
          {product.name}
        </h1>
        <span className='text-2xl font-semibold text-red'>
          {formatCurrency(product.price)}
        </span>
        <p className='leading-relaxed text-rose-500'>
          {product.description}
        </p>
        <QuantityStepper product={product} className='mt-4' />
        <div className='flex flex-wrap gap-3'>
          <Link
            to={`/producto/${product.id}/editar`}
            className='inline-flex items-center justify-center rounded-full border border-rose-300 bg-white px-6 py-3 text-sm font-semibold hover:border-red hover:text-red'
          >
            Edit product
          </Link>

          <button
            type='button'
            onClick={onDelete}
            className='rounded-full border border-red-600 px-6 py-3 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 cursor-pointer'
          >
            Delete product
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductDetail
