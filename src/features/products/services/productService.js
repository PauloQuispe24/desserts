import api from '@/services/api';
import { delay } from '@/utils/delay'

export async function getProducts({ search = '', category = '' } = {}) {
  const params = {}

  if (search.trim()) {
    params['name:contains'] = search.trim()
  }

  if (category) {
    params.category = category
  }

  await delay(1200)
  const { data } = await api.get('/products', {params})
  return data
}

export async function getProductById(id) {
  await delay(1200)  
  const { data } = await api.get(`products/${id}`)
  return data
}
