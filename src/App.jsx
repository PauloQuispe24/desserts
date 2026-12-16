import Header from './components/Header'
import ProductList from './components/ProductList'
import CartDrawer from './components/CartDrawer'
import ConfirmOrderModal from './components/ConfirmOrderModal'
import { useState } from 'react'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <main className='grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_384px] items-start gap-8 max-w-304 mx-auto p-6'>
      <div className='flex flex-col gap-8'>
        <Header />
        <ProductList />
      </div>
      <div className='flex flex-col gap-4'>
        <CartDrawer />
        <button
          type='button'
          onClick={() => setIsModalOpen(true)}
          className='bg-red text-white rounded-full py-3 font-semibold cursor-pointer'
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

export default App
