function CategoryBadge({ category }) {
  return (
    <span className='inline-flex w-fit items-center rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-500'>
      {category?.name ?? 'Uncategorized'}
    </span>
  )
}

export default CategoryBadge
