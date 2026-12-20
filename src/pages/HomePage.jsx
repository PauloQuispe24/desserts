import Header from '@/components/Header'
import ProductList from '@/features/products/components/ProductList'
import CartSummary from '@/features/cart/components/CartSummary'
import ConfirmOrderModal from '@/features/cart/components/ConfirmOrderModal'
import ProductFilters from '@/features/products/components/ProductFilters'
import ProductPagination from '@/features/products/components/ProductPagination'
import { useState } from 'react'
import { useProducts } from '@/features/products/hooks/useProductsQueries'
import { useDebounce } from '@/hooks/useDebounce'
import { useCategories } from '@/features/categories/hooks/useCategoriesQueries'

function HomePage({ onConfirmOrder }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [page, setPage] = useState(1)
  const debouncedSearch = useDebounce(search, 400)
  const {
    data: productsResponse = [],
    isPending,
    isError,
    refetch
  } = useProducts({ search: debouncedSearch, category, page })
  const { data: categories = [] } = useCategories()
  const products = productsResponse?.data ?? []
  const totalPages = productsResponse?.pages ?? 0

  const handleSearchChange = (value) => {
    setSearch(value)
    setPage(1)
  }
  const handleCategoryChange = (value) => {
    setCategory(value)
    setPage(1)
  }

  return (
    <main className='grid grid-cols-1 p-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_384px] items-start gap-8 max-w-120 md:max-w-3xl lg:max-w-304 mx-auto lg:pb-20'>
      <div className='flex flex-col gap-8'>
        <Header />
        <ProductFilters 
          search={search} category={category} categories={categories} onSearchChange={handleSearchChange} onCategoryChange={handleCategoryChange}
        />
        <ProductList
          products={products} isPending={isPending} isError={isError} refetch={refetch}
        />
        {!isPending && !isError && (
          <ProductPagination page={page} totalPages={totalPages} onPageChange={setPage} />
        )}
      </div>
      <div className='flex flex-col gap-4'>
        <CartSummary onConfirm={onConfirmOrder} />
      </div>
      {isModalOpen && (
        <ConfirmOrderModal onClose={() => setIsModalOpen(false)} />
      )}
    </main>
  );
}

export default HomePage;
