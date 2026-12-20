import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createProduct, updateProduct, deleteProduct } from '../services/productService'

export function useCreateProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createProduct,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['products']
      })
    }
  })
}

export function useUpdateProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, product }) => updateProduct(id, product),
    onSuccess: async (_, {id}) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['products']
        }),
        queryClient.invalidateQueries({
          queryKey: ['product', id]
        })
      ])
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
    }
  })
}
