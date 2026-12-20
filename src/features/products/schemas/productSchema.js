import { z } from 'zod'

const MAX_FILE_SIZE = 1024 * 1024

const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp'
]

export const productSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'Name must contain at least 3 characters')
    .max(80, 'Name cannot exceed 80 characters'),

  categoryId: z
    .string()
    .min(1, 'Please select a category'),

  price: z
    .number()
    .positive('Price must be greater than zero'),

  description: z
    .string()
    .trim()
    .min(10, 'Description must contain at least 10 characters')
    .max(500, 'Description cannot exceed 500 characters'),

  imageFile: z
    .instanceof(File)
    .refine(
      (file) => file.size <= MAX_FILE_SIZE,
      'Image cannot exceed 1 MB'
    )
    .refine(
      (file) => ACCEPTED_IMAGE_TYPES.includes(file.type),
      'Only JPG, PNG and WebP images are allowed'
    )
    .optional()
})
