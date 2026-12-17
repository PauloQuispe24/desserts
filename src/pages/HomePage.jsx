import Header from '../components/Header'
import ProductList from '../components/ProductList'
import CartDrawer from '../components/CartDrawer'
import ConfirmOrderModal from '../components/ConfirmOrderModal'
import { useState } from 'react'
import { useProducts } from '../hooks/useProducts'

function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const {
    data: products = [],
    isPending,
    isError,
    refetch
  } = useProducts()

  return (
    <main className='grid grid-cols-1 p-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_384px] items-start gap-8 max-w-120 md:max-w-3xl lg:max-w-304 mx-auto lg:py-20'>
      <div className='flex flex-col gap-8'>
        <Header />
        <ProductList products={products} isPending={isPending} isError={isError} refetch={refetch} />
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
