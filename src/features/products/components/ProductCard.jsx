import QuantityStepper from '@/features/cart/components/QuantityStepper'
import CategoryBadge from '@/features/categories/components/CategoryBadge'
import { formatCurrency } from '@/utils/formatCurrency'
import { Link } from 'react-router'

function ProductCard({ product }) {
  return (
    <article className='w-full'>
      <div className='relative mb-8'>
        <Link to={`/producto/${product.id}`} className='block'>
          <picture>
            <source media='(min-width: 1024px)' srcSet={product.image.desktop} />
            <source
              media='(min-width: 768px)'
              srcSet={product.image.tablet || product.image.desktop}
            />
            <img
              className='h-53 w-full rounded-lg object-cover xl:h-60'
              src={product.image.mobile || product.image.desktop}
              alt={product.name}
            />
          </picture>
        </Link>
        <QuantityStepper
          product={product}
          className='absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2'
        />
      </div>
      <CategoryBadge category={product.category} />
      <h2 className='my-1 text-base font-semibold text-rose-900'>
        <Link to={`/producto/${product.id}`} className='hover:text-red hover:underline'>
          {product.name}
        </Link>
      </h2>
      <span className='text-base font-semibold text-red'>{formatCurrency(product.price)}</span>
    </article>
  )
}

export default ProductCard
