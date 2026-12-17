function ProductCardSkeleton() {
  return (
    <article className='w-full animate-pulse' aria-hidden='true'>
      <div className='relative mb-8'>
        <div className='h-53 w-full rounded-lg bg-rose-100 xl:h-60' />
        <div className='absolute bottom-0 left-1/2 h-11 w-40 -translate-x-1/2 translate-y-1/2 rounded-full border border-rose-300 bg-rose-100' />
      </div>
      <div className='mb-1 h-5 w-20 rounded bg-rose-100' />
      <div className='mb-1 h-6 w-3/4 rounded bg-rose-100' />
      <div className='h-6 w-16 rounded bg-rose-100' />
    </article>
  )
}

export default ProductCardSkeleton
