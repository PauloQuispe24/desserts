import emptyCart from '../assets/icons/illustration-empty-cart.svg'

function CartDrawer() { 
  return (
    <section className='bg-white rounded-xl p-6'>
      <h2 className='text-2xl font-bold text-red'>Your Cart (0)</h2>
      <div className='flex flex-col items-center gap-4 py-6'>
        <img className='w-36 object-contain' src={emptyCart} alt="" />
        <p className='text-sm text-rose-500 text-center'>Your added items will appear here</p>
      </div>
    </section>
  )   
}

export default CartDrawer
