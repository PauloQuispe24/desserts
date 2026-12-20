import ProductDetail from '@/features/products/components/ProductDetail'
import ProductDetailSkeleton from '@/features/products/components/ProductDetailSkeleton'
import ProductNotFound from '@/features/products/components/ProductNotFound'
import { useParams, Link } from 'react-router'
import { useProduct } from '@/features/products/hooks/useProductsQueries'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import ConfirmModal from '@/components/ui/ConfirmModal'
import { useDeleteProduct } from '@/features/products/hooks/useProductsMutations'
import { useCartStore } from '@/features/cart/stores/useCartStore'

function ProductDetailPage() {
  const { id } = useParams()
  const {
  data: product,
  isPending,
  isError,
  error,
  refetch
} = useProduct(id)

  const isNotFound = isError && error.response?.status === 404

  const navigate = useNavigate()

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  const {
    mutateAsync: deleteProduct,
    isPending: isDeleting,
    isError: isDeleteError,
    reset: resetDelete
  } = useDeleteProduct()

  const removeProduct = useCartStore(
    (state) => state.removeProduct
  )

  const handleOpenDeleteModal = () => {
    resetDelete()
    setIsDeleteModalOpen(true)
  }

  const handleDeleteProduct = async () => {
    try {
      await deleteProduct(id)

      removeProduct(id)

      setIsDeleteModalOpen(false)
      navigate('/')
    } catch {
      setIsDeleteModalOpen(false)
    }
  }

  return (
    <main className='mx-auto flex max-w-5xl flex-col gap-8 px-6 py-8 lg:py-16'>
      <Link to='/' className='self-start font-semibold text-red hover:underline'>
        ← Back to desserts
      </Link>

      {isPending && <ProductDetailSkeleton />}

      {isNotFound && <ProductNotFound />}

      {isError && !isNotFound && !product && (
        <section
          role='alert'
          className='rounded-xl bg-white p-8 text-center'
        >
          <h2 className='mb-2 text-xl font-bold'>
            Something went wrong
          </h2>
          <p className='mb-4 text-rose-500'>
            We couldn't load this dessert. Please try again.
          </p>
          <button
            type='button'
            onClick={() => refetch()}
            className='cursor-pointer rounded-full bg-red px-6 py-3 font-semibold text-white hover:brightness-90'
          >
            Try again
          </button>
        </section>
      )}

      {product && !isNotFound && (
        <ProductDetail product={product} onDelete={handleOpenDeleteModal} />
      )}

      {isDeleteError && (
        <p role="alert" className="text-sm text-red">
          Could not delete the product. Please try again.
        </p>
      )}

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        title="Delete product?"
        description={`Are you sure you want to delete "${product?.name}"? This action cannot be undone.`}
        confirmLabel="Delete product"
        variant="danger"
        isPending={isDeleting}
        onConfirm={handleDeleteProduct}
        onClose={() => setIsDeleteModalOpen(false)}
      />
    </main>
  )
}

export default ProductDetailPage
