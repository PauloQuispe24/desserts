import { compressImage } from '@/utils/compressImage'

export async function buildProductPayload(values, currentImage) {
  const { imageFile, ...product } = values

  const image = imageFile
    ? {
        desktop: await compressImage(imageFile)
      }
    : currentImage

  const payload = {
    ...product,
    image
  }

  const payloadSize = new Blob([
    JSON.stringify(payload)
  ]).size

  if (payloadSize > 102400) {
    throw new Error('Product payload exceeds the server limit')
  }

  return payload
}
