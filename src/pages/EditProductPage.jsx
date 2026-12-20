import { Link, useNavigate, useParams } from 'react-router'
import ProductForm from '@/features/products/components/ProductForm'
import ProductNotFound from '@/features/products/components/ProductNotFound'
import { useProduct } from '@/features/products/hooks/useProductsQueries'
import { useUpdateProduct } from '@/features/products/hooks/useProductsMutations'
import { useCategories } from '@/features/categories/hooks/useCategoriesQueries'
import { buildProductPayload } from '@/features/products/utils/buildProductPayload'
import { useCartStore } from '@/features/cart/stores/useCartStore'

export default function EditProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const {
    data: product,
    isPending: isProductPending,
    isError: isProductError,
    error,
    refetch: refetchProduct
  } = useProduct(id)

  const {
    data: categories = [],
    isPending: isCategoriesPending,
    isError: isCategoriesError,
    refetch: refetchCategories
  } = useCategories()

  const updateCartProduct = useCartStore(
    (state) => state.updateProduct
  )

  const { mutateAsync, isPending } = useUpdateProduct()

  const handleSubmit = async (values) => {
    const payload = await buildProductPayload(
      values,
      product.image
    )
    const updatedProduct = await mutateAsync({
      id,
      product: payload
    })
    updateCartProduct({
      ...updatedProduct,
      category: categories.find(
        (category) => category.id === updatedProduct.categoryId
      )
    })
    navigate(`/producto/${id}`)
  }

  const isNotFound =
    isProductError && error.response?.status === 404

  const isLoading =
    isProductPending || isCategoriesPending

  const hasError =
    isProductError || isCategoriesError

  return (
    <main className='mx-auto max-w-160 px-6 py-8 lg:py-16'>
      <Link
        to='/'
        className='text-sm font-semibold text-red hover:underline'
      >
        ← Back to desserts
      </Link>

      <section className='mt-6 rounded-xl bg-white p-6 sm:p-8'>
        <h1 className='text-3xl font-bold'>
          Edit product
        </h1>

        <p className='mb-6 mt-2 text-rose-500'>
          Update the information of your dessert.
        </p>

        {isNotFound ? (
          <ProductNotFound />
        ) : isLoading ? (
          <p className='text-rose-500'>
            Loading product...
          </p>
        ) : hasError ? (
          <div role='alert'>
            <p className='text-red'>
              Could not load the product information.
            </p>

            <button
              type='button'
              className='mt-4 font-semibold text-red'
              onClick={() => {
                if (isProductError) refetchProduct()
                if (isCategoriesError) refetchCategories()
              }}
            >
              Try again
            </button>
          </div>
        ) : (
          <ProductForm
            key={id}
            categories={categories}
            defaultValues={{
              name: product.name,
              categoryId: product.categoryId,
              price: product.price,
              description: product.description
            }}
            currentImage={product.image.desktop}
            isEditing
            isPending={isPending}
            onSubmit={handleSubmit}
            onCancel={() => navigate(`/producto/${id}`)}
          />
        )}
      </section>
    </main>
  )
}
