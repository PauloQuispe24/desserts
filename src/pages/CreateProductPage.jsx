import { Link, useNavigate } from 'react-router'
import ProductForm from '@/features/products/components/ProductForm'
import { useCategories } from '@/features/categories/hooks/useCategoriesQueries'
import { useCreateProduct } from '@/features/products/hooks/useProductsMutations'
import { buildProductPayload } from '@/features/products/utils/buildProductPayload'

function CreateProductPage() {
  const navigate = useNavigate()

  const {
    data: categories = [],
    isPending: isCategoriesPending,
    isError: isCategoriesError,
    refetch
  } = useCategories()

  const {
    mutateAsync,
    isPending
  } = useCreateProduct()

  const handleSubmit = async (values) => {
    const product = await buildProductPayload(values)

    await mutateAsync(product)

    navigate('/')
  }

  return (
    <main className='mx-auto max-w-160 px-6 py-8 lg:py-16'>
      <Link
        to='/'
        className='text-sm font-semibold text-rose-500 hover:text-red'
      >
        ← Back to desserts
      </Link>

      <section className='mt-6 rounded-xl bg-white p-6 sm:p-8'>
        <h1 className='mb-2 text-3xl font-bold'>
          Create product
        </h1>

        <p className='mb-8 text-rose-500'>
          Add a new dessert to your catalog.
        </p>

        {isCategoriesPending ? (
          <p>Loading categories...</p>
        ) : isCategoriesError ? (
          <div role='alert'>
            <p className='mb-3 text-red'>
              Could not load categories.
            </p>

            <button
              onClick={() => refetch()}
              className='font-semibold text-red'
            >
              Try again
            </button>
          </div>
        ) : (
          <>
            <ProductForm
              categories={categories}
              onSubmit={handleSubmit}
              onCancel={() => navigate('/')}
              isPending={isPending}
            />
          </>
        )}
      </section>
    </main>
  )
}

export default CreateProductPage
