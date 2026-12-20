export async function compressImage(file) {
  const bitmap = await createImageBitmap(file)

  try {
    const maxDimension = 600
    const scale = Math.min(
      1,
      maxDimension / Math.max(bitmap.width, bitmap.height)
    )

    const canvas = document.createElement('canvas')

    canvas.width = Math.max(1, Math.round(bitmap.width * scale))
    canvas.height = Math.max(1, Math.round(bitmap.height * scale))

    const context = canvas.getContext('2d')

    if (!context) {
      throw new Error('Could not process image')
    }

    context.drawImage(
      bitmap,
      0,
      0,
      canvas.width,
      canvas.height
    )

    for (let quality = 0.9; quality >= 0.1; quality -= 0.1) {
      const dataUrl = canvas.toDataURL('image/webp', quality)

      if (dataUrl.length <= 90000) {
        return dataUrl
      }
    }

    throw new Error('Could not compress image sufficiently')
  } finally {
    bitmap.close()
  }
}
