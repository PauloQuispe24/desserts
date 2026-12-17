import api from './api';
import { delay } from '../utils/delay'

export async function getProducts() {
  await delay(1200)
  const { data } = await api.get('/products')
  return data
}
