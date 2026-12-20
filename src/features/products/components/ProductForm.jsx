import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { productSchema } from '../schemas/productSchema'
import ProductImageField from './ProductImageField'
import { useState } from 'react'
import ConfirmModal from '@/components/ui/ConfirmModal'
import { toast } from 'sonner'
import { isAxiosError } from 'axios'

const emptyValues = {
  name: '',
  categoryId: '',
  price: '',
  description: '',
}

const inputStyles =
  'w-full rounded-lg border border-rose-300 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-red'

function ProductForm({
  categories,
  defaultValues = emptyValues,
  onSubmit,
  onCancel,
  isPending = false,
  isEditing = false,
  currentImage = null
}) {
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    control,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues
  })

  const [pendingValues, setPendingValues] = useState(null)
  const [isConfirming, setIsConfirming] = useState(false)

  const imageFile = useWatch({
    control,
    name: 'imageFile'
  })

  const isBusy = isPending || isSubmitting || isConfirming

  const handleValidSubmit = (values) => {
    if (!isEditing && !values.imageFile) {
      setError('imageFile', {
        type: 'manual',
        message: 'Please select a product image'
      })
      return
    }
    setPendingValues(values)
  }

  const handleConfirm = async () => {
    if (!pendingValues || isConfirming) return
    setIsConfirming(true)
    try {
      await onSubmit(pendingValues)
    } catch (error) {
      if (!isAxiosError(error)) {
        toast.error('Could not prepare or save the product')
      }
      setError('root', {
        type: 'server',
        message: 'Could not save the product. Please try again.'
    })
    } finally {
      setIsConfirming(false)
      setPendingValues(null)
    }
  }

  return (
    <>
      <form
        onSubmit={handleSubmit(handleValidSubmit)}
        className='flex flex-col gap-5'
        noValidate
      >
        <fieldset disabled={isBusy} className='flex min-w-0 flex-col gap-5'>
          <div className='flex flex-col gap-2'>
            <label htmlFor='name' className='text-sm font-semibold'>
              Product name
            </label>

            <input
              id='name'
              type='text'
              placeholder='Chocolate Cheesecake'
              className={inputStyles}
              {...register('name')}
            />

            {errors.name && (
              <p className='text-sm text-red'>
                {errors.name.message}
              </p>
            )}
          </div>

          <div className='grid gap-5 sm:grid-cols-2'>
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='categoryId'
                className='text-sm font-semibold'
              >
                Category
              </label>

              <select
                id='categoryId'
                className={inputStyles}
                {...register('categoryId')}
              >
                <option value=''>Select a category</option>

                {categories.map((category) => (
                  <option
                    key={category.id}
                    value={category.id}
                  >
                    {category.name}
                  </option>
                ))}
              </select>

              {errors.categoryId && (
                <p className='text-sm text-red'>
                  {errors.categoryId.message}
                </p>
              )}
            </div>

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='price'
                className='text-sm font-semibold'
              >
                Price ($)
              </label>

              <input
                id='price'
                type='number'
                step='0.01'
                min='0.01'
                placeholder='0.00'
                className={inputStyles}
                {...register('price', {
                  valueAsNumber: true
                })}
              />

              {errors.price && (
                <p className='text-sm text-red'>
                  {errors.price.message}
                </p>
              )}
            </div>
          </div>

          <div className='flex flex-col gap-2'>
            <label
              htmlFor='description'
              className='text-sm font-semibold'
            >
              Description
            </label>

            <textarea
              id='description'
              rows={4}
              placeholder='Describe your dessert...'
              className={`${inputStyles} resize-y`}
              {...register('description')}
            />

            {errors.description && (
              <p className='text-sm text-red'>
                {errors.description.message}
              </p>
            )}
          </div>

          <ProductImageField
            file={imageFile}
            currentImage={currentImage}
            disabled={isBusy}
            error={errors.imageFile?.message}
            onChange={(file) => {
              if (!file) return

              setValue('imageFile', file, {
                shouldValidate: true,
                shouldDirty: true
              })
            }}
          />

          {errors.root && (
            <p role="alert" className="text-sm text-red">
              {errors.root.message}
            </p>
          )}

          <div className='flex flex-col gap-3 sm:flex-row'>
            <button
              type='button'
              onClick={onCancel}
              disabled={isBusy}
              className='flex-1 rounded-full border border-rose-300 px-6 py-3 font-semibold transition-colors hover:border-red hover:text-red disabled:opacity-50 cursor-pointer'
            >
              Cancel
            </button>

            <button
              type='submit'
              disabled={isBusy}
              className='flex-1 rounded-full bg-red px-6 py-3 font-semibold text-white transition-colors hover:brightness-90 disabled:opacity-50 cursor-pointer'
            >
              {isBusy
                ? 'Saving...'
                : isEditing
                  ? 'Save changes'
                  : 'Create product'}
            </button>
          </div>
        </fieldset>
      </form>

      <ConfirmModal
        isOpen={pendingValues !== null}
        title={
          isEditing
            ? 'Save changes?'
            : 'Create product?'
        }
        description={
          isEditing
            ? 'Are you sure you want to update this product?'
            : 'Are you sure you want to add this product to the catalog?'
        }
        confirmLabel={
          isEditing
            ? 'Save changes'
            : 'Create product'
        }
        isPending={isConfirming || isPending}
        onConfirm={handleConfirm}
        onClose={() => setPendingValues(null)}
      />
    </>
  )
}

export default ProductForm
