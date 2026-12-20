import { useEffect, useState } from 'react'

function ProductImageField({
  file,
  currentImage,
  onChange,
  error,
  disabled = false
}) {
  const [previewUrl, setPreviewUrl] = useState(null)

  useEffect(() => {
    if (!previewUrl) return
    return () => URL.revokeObjectURL(previewUrl)
  }, [previewUrl])

  const imageUrl = file ? previewUrl : currentImage

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0]

    if (!selectedFile) return

    const url = URL.createObjectURL(selectedFile)

    setPreviewUrl(url)
    onChange(selectedFile)

    event.target.value = ''
  }

  return (
    <div className='flex flex-col gap-2'>
      <label
        htmlFor='imageFile'
        className='text-sm font-semibold'
      >
        Product image
      </label>

      {imageUrl && (
        <img
          src={imageUrl}
          alt='Product preview'
          className='h-48 w-full rounded-lg object-contain bg-rose-50'
        />
      )}

      <label
        htmlFor='imageFile'
        className='flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed border-rose-300 p-6 text-center transition-colors hover:border-red'
      >
        <span className='font-semibold text-red'>
          {imageUrl ? 'Change image' : 'Choose an image'}
        </span>

        <span className='text-xs text-rose-500'>
          JPG, PNG or WebP · Max. 1 MB
        </span>

        {file && (
          <span className='max-w-full break-all text-sm'>
            {file.name}
          </span>
        )}
      </label>

      <input
        id='imageFile'
        type='file'
        accept='image/jpeg,image/png,image/webp'
        className='sr-only'
        disabled={disabled}
        onChange={handleFileChange}
      />

      {error && (
        <p className='text-sm text-red'>
          {error}
        </p>
      )}
    </div>
  )
}

export default ProductImageField
