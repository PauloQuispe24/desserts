import Header from './components/Header'
import ProductList from './components/ProductList'
import CartDrawer from './components/CartDrawer'

function App() {
  return (
    <main className='grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_384px] items-start gap-8 max-w-304 mx-auto p-6'>
      <div className='flex flex-col gap-8'>
        <Header />
        <ProductList />
      </div>
      <CartDrawer />
    </main>
  );
}

export default App
