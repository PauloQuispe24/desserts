import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createProduct, updateProduct, deleteProduct } from '../services/productService'
import { toast } from 'sonner'

export function useCreateProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createProduct,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['products']
      })
      toast.success('Product created successfully')
    },
    onError: () => {
      toast.error('Could not create the product')
    }
  })
}

export function useUpdateProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, product }) => updateProduct(id, product),
    onSuccess: async (_, { id }) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['products']
        }),
        queryClient.invalidateQueries({
          queryKey: ['product', id]
        })
      ])
      toast.success('Product updated successfully')
    },
    onError: () => {
      toast.error('Could not update the product')
    }
  })
}

export function useDeleteProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteProduct,
    onSuccess: async (_, id) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['products']
        }),
        queryClient.invalidateQueries({
          queryKey: ['product', id],
          exact: true,
          refetchType: 'none'
        })
      ])
      toast.success('Prduct deleted successfully')
    },
    onError: () => {
      toast.error('Could not delete the product')
    }
  })
}
