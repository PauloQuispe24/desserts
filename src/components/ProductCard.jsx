import QuantityStepper from './QuantityStepper'
import { formatCurrency } from '../utils/formatCurrency'

function ProductCard({ product }) {
  return (
    <article className='w-full'>
      <div className='relative mb-8'>
        <picture>
          <source
            media='(min-width: 1024px)'
            srcSet={product.image.desktop}
          />
          <source
            media='(min-width: 768px)' srcSet={product.image.tablet}
          />
          <img
            className='w-full h-53 xl:h-60 rounded-lg object-cover'
            src={product.image.mobile}
            alt={product.name}
          />
        </picture>
        <QuantityStepper />
      </div>
      <span className='block text-sm mb-1 text-rose-500'>{product.category}</span>
      <p className='text-base mb-1 font-semibold text-rose-900'>{product.name}</p>
      <span className='text-base font-semibold text-red'>{formatCurrency(product.price)}</span>
    </article>
  );
}

export default ProductCard
