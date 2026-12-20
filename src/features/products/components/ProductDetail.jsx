import { formatCurrency } from '@/utils/formatCurrency'
import QuantityStepper from '@/features/cart/components/QuantityStepper'
import CategoryBadge from '@/features/categories/components/CategoryBadge'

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
      </div>
    </article>
  )
}

export default ProductDetail
