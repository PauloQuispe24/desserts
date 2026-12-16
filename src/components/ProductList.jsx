import ProductCard from './ProductCard'
import products from '../data/products.json'

function ProductList() {
  return (
    <section className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-8'>
      {products.map(product => (
        <ProductCard key={product.name} product={product} />
      ))}
    </section>
  )
}

export default ProductList
