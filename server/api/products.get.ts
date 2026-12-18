import productsData from '../data/products.json'
import type { Product } from '~/types'

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const list = productsData as Product[]

  if (query.dept && typeof query.dept === 'string') {
    return list.filter((p) => p.d === query.dept)
  }

  return list
})
