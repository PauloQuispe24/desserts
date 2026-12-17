import ProductCard from './ProductCard'

function ProductList({ products }) {
  return (
    <section className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-8'>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  )
}

export default ProductList
