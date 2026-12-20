function ProductFilters({ search, category, categories, onSearchChange, onCategoryChange, isCategoryDisabled }) {
  const inputStyles = 'h-12 w-full rounded-lg border border-rose-300 bg-white px-4 text-sm text-rose-900 outline-none transition-colors hover:border-red focus:border-red'

  return (
    <>
      <div className='flex flex-col gap-4 sm:flex-row'>
        <input
          type='search'
          placeholder='Search desserts...'
          aria-label='Search dessers'
          value={search}
          onChange={event => onSearchChange(event.target.value)}
          className={`${inputStyles} sm:flex-1`}
        />
        <div className='relative w-full sm:w-52'>
          <select
            aria-label='Filter by category'
            value={category}
            disabled={isCategoryDisabled}
            onChange={event => onCategoryChange(event.target.value)}
            className={`${inputStyles} cursor-pointer appearance-none pr-10`}
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option
                key={category.id}
                value={category.id}
              >
                {category.name}
              </option>
            ))}
          </select>
          <svg
            className='pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            aria-hidden='true'
          >
            <path d='m6 9 6 6 6-6' />
          </svg>
        </div>
      </div>
    </>
  )
}

export default ProductFilters
