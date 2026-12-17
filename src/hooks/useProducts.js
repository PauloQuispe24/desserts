import { useQuery } from '@tanstack/react-query'
import { getProducts } from '../services/productService'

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
