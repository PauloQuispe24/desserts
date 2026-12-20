import { useEffect, useRef } from 'react'

function ConfirmModal({
  isOpen,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onClose,
  isPending = false,
  variant = 'primary'
}) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  const handleCancel = (event) => {
    event.preventDefault()

    if (!isPending) {
      onClose()
    }
  }

  const confirmStyles =
    variant === 'danger'
      ? 'bg-red-600 hover:bg-red-700'
      : 'bg-red hover:brightness-90'

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      aria-labelledby='confirm-modal-title'
      aria-describedby='confirm-modal-description'
      className='fixed inset-0 m-auto w-[calc(100%-3rem)] max-w-md rounded-xl bg-white p-6 text-rose-900 backdrop:bg-black/50 sm:p-8'
    >
      <h2
        id='confirm-modal-title'
        className='text-2xl font-bold'
      >
        {title}
      </h2>

      <p
        id='confirm-modal-description'
        className='mt-3 text-rose-500'
      >
        {description}
      </p>

      <div className='mt-6 flex flex-col-reverse gap-3 sm:flex-row'>
        <button
          type='button'
          onClick={onClose}
          disabled={isPending}
          className='flex-1 rounded-full border border-rose-300 px-5 py-3 text-sm font-semibold hover:border-red disabled:opacity-50 cursor-pointer'
        >
          {cancelLabel}
        </button>

        <button
          type='button'
          onClick={onConfirm}
          disabled={isPending}
          className={`flex-1 rounded-full px-5 py-3 text-sm font-semibold text-white disabled:opacity-50 cursor-pointer ${confirmStyles}`}
        >
          {isPending ? 'Processing...' : confirmLabel}
        </button>
      </div>
    </dialog>
  )
}

export default ConfirmModal
