import QuantityStepper from './QuantityStepper'
import products from '../data/products.json'

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD'
})

function ProductCard() {
  return (
    <article className='w-full max-w-81.75'>
      <div className='relative mb-10'>
        <picture>
          <source
            media='(min-width: 1024px)'
            srcSet={products[2].image.desktop}
          />
          <source
            media='(min-width: 768px)' srcSet={products[2].image.tablet}
          />
          <img
            className='w-full h-53 rounded-lg object-cover'
            src={products[2].image.mobile}
            alt={products[2].name}
          />
        </picture>
        <QuantityStepper />
      </div>
      <span className='block text-sm mb-1 text-rose-500'>{products[2].category}</span>
      <p className='text-base mb-1 font-semibold text-rose-900'>{products[2].name}</p>
      <span className='text-base font-semibold text-red'>{currencyFormatter.format(products[2].price)}</span>
    </article>
  );
}

export default ProductCard;
