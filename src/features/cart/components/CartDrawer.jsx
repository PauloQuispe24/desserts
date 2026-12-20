import { useEffect, useRef } from 'react'
import CartSummary from './CartSummary'

function CartDrawer({ isOpen, onClose, onConfirm }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      aria-label='Shopping cart'
      className='fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md overflow-y-auto bg-white p-0 text-rose-900 backdrop:bg-black/50'
    >
      <div className='flex justify-end px-6 pt-6'>
        <button
          type='button'
          onClick={onClose}
          aria-label='Close cart'
          className='cursor-pointer text-2xl text-rose-500 hover:text-rose-900'
        >
          ×
        </button>
      </div>

      <CartSummary onConfirm={onConfirm} />
    </dialog>
  )
}

export default CartDrawer
