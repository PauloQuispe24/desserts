function ProductDetailSkeleton() {
  return (
    <article
      className='grid animate-pulse items-center gap-8 md:grid-cols-2 lg:gap-12'
      aria-hidden='true'
    >
      <div className='aspect-square w-full rounded-xl bg-rose-100 max-w-120 justify-self-center' />
      <div className='flex flex-col gap-4'>
        <div className='h-6 w-24 rounded bg-rose-100' />
        <div className='h-9 w-4/5 rounded bg-rose-100 lg:h-12' />
        <div className='h-8 w-20 rounded bg-rose-100' />
        <div className='flex flex-col gap-2'>
          <div className='h-6 w-full rounded bg-rose-100' />
          <div className='h-6 w-3/4 rounded bg-rose-100' />
        </div>
        <div className='mt-4 h-12 w-full rounded-full bg-rose-100 sm:w-48' />
      </div>
    </article>
  )
}

export default ProductDetailSkeleton
