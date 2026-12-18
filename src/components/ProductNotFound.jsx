function ProductNotFound() {
  return (
    <section className='rounded-xl bg-white px-6 py-12 text-center'>
      <p className='mb-2 text-6xl font-bold text-red'>404</p>
      <h1 className='mb-2 text-2xl font-bold text-rose-900'>
        Product not found
      </h1>
      <p className='text-rose-500'>
        The dessert you are looking for does not exist.
      </p>
    </section>
  )
}

export default ProductNotFound
