import ProductCard from './ProductCard'
import ProductCardSkeleton from './ProductCardSkeleton'

function ProductList({ products, isPending, isError, refetch }) {
  if (isError && products.length ===0) {
    return (
      <div role='alert' className='rounded-xl bg-white p-8 text-center'>
        <h2 className='mb-2 text-xl font-bold'>Something went wrong</h2>
        <p className='mb-6 text-sm text-rose-500'>We couldn't load the desserts. Please try again.</p>
        <button 
          className='cursor-pointer rounded-full bg-red px-6 py-3 text-sm font-semibold text-white hover:brightness-90'
          onClick={() => refetch()}
        >
          Try again
        </button>
      </div>
    )
  }

  if (!isPending && products.length === 0) {
    return (
      <div className='rounded-xl bg-white p-8 text-center'>
        <h2 className='mb-2 text-xl font-bold'> No desserts found</h2>
        <p className='text-sm text-rose-500'>There are no desserts matching your search.</p>
      </div>
    )
  }

  return (
    <section className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-8'>
      {isPending
        ? Array.from({ length: 9 }, (_, index) => (
          <ProductCardSkeleton key={index} />
          ))
        : products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))
      }
    </section>
  )
}

export default ProductList
