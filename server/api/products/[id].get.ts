import productsData from '../../data/products.json'
import type { Product } from '~/types'

export default defineEventHandler((event) => {
  const idParam = getRouterParam(event, 'id')
  const id = Number(idParam)
  const list = productsData as Product[]
  const found = list.find((p) => p.id === id)

  if (!found) {
    throw createError({ statusCode: 404, statusMessage: 'Ürün bulunamadı' })
  }

  return found
})
