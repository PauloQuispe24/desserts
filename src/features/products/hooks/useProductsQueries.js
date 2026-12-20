import { useQuery } from '@tanstack/react-query'
import { getProducts, getProductById } from '@/features/products/services/productService'

export function useProducts({ search = '', category = '', page = 1} = {}) {
    const filters = {
      search: search.trim(),
      category,
      page
    }

    return useQuery({
      queryKey: ['products', filters],
      queryFn: () => getProducts(filters)
    })
}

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
