import Header from '@/components/Header'
import ProductList from '@/features/products/components/ProductList'
import CartDrawer from '@/features/cart/components/CartDrawer'
import ConfirmOrderModal from '@/features/cart/components/ConfirmOrderModal'
import ProductFilters from '@/features/products/components/ProductFilters'
import { useState } from 'react'
import { useProducts } from '@/features/products/hooks/useProductsQueries'
import { useDebounce } from '@/hooks/useDebounce'

function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const debouncedSearch = useDebounce(search, 400)
  const { data: allProducts = [] } = useProducts()
  const {
    data: products = [],
    isPending,
    isError,
    refetch
  } = useProducts({ search: debouncedSearch, category })

  const categories = [...new Set(allProducts.map(product => product.category))].sort()

  return (
    <main className='grid grid-cols-1 p-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_384px] items-start gap-8 max-w-120 md:max-w-3xl lg:max-w-304 mx-auto lg:py-20'>
      <div className='flex flex-col gap-8'>
        <Header />
        <ProductFilters 
          search={search} category={category} categories={categories} onSearchChange={setSearch} onCategoryChange={setCategory}
        />
        <ProductList
          products={products} isPending={isPending} isError={isError} refetch={refetch}
        />
      </div>
      <div className='flex flex-col gap-4'>
        <CartDrawer />
        <button
          type='button'
          onClick={() => setIsModalOpen(true)}
          className='bg-red text-white rounded-full py-3 font-semibold cursor-pointer hover:brightness-90'
        >
          Show Demo Modal
        </button>
      </div>
      {isModalOpen && (
        <ConfirmOrderModal onClose={() => setIsModalOpen(false)} />
      )}
    </main>
  );
}

export default HomePage;
