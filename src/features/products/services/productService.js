import api from '@/services/api';
import { delay } from '@/utils/delay'

export async function getProducts({ search = '', category = '', page = 1 } = {}) {
  const params = { _embed: 'category', _page: page, _per_page: 6 }

  if (search.trim()) {
    params['name:contains'] = search.trim()
  }

  if (category) {
    params._where = JSON.stringify({
      categoryId: {
        eq: category
      }
    })
  }

  await delay(1200)
  const { data } = await api.get('/products', {params})
  return data
}

export async function getProductById(id) {
  await delay(1200)  
  const { data } = await api.get(`/products/${id}`, {
    params: {
      _embed: 'category'
    }
  })
  return data
}
