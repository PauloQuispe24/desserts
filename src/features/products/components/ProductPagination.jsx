function ProductPagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null

  const buttonStyles =
    'cursor-pointer rounded-full border border-rose-300 bg-white px-4 py-2 text-sm font-semibold transition-colors hover:border-red hover:text-red disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-rose-300 disabled:hover:text-rose-900'

  return (
    <nav
      aria-label='Product pagination'
      className='flex flex-wrap items-center justify-center gap-4'
    >
      <button
        type='button'
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className={buttonStyles}
      >
        Previous
      </button>

      <span className='text-sm font-semibold text-rose-500'>
        Page {page} of {totalPages}
      </span>

      <button
        type='button'
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className={buttonStyles}
      >
        Next
      </button>
    </nav>
  )
}

export default ProductPagination
