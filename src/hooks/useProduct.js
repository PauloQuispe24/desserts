import { useQuery } from '@tanstack/react-query'
import { getProductById } from '../services/productService'

export function useProduct(id) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => getProductById(id),
    retry: (failureCount, error) => {
      if (error.response?.status === 404) {
        return false
      }
      return failureCount < 3
    }
  })
}
