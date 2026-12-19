import { useQuery } from '@tanstack/react-query'
import { getProducts, getProductById } from '@/features/products/services/productService'

export function useProducts({ search = '', category = '' } = {}) {
  const filters = {
    search: search.trim(),
    category
  }
  const hasFilters = Boolean(filters.search || filters.category)
  return useQuery({
    queryKey: hasFilters ? ['products', filters] : ['products'],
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
