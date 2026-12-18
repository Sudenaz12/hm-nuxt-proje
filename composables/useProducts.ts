import { computed } from 'vue'
import { useCatalogStore } from '~/stores/useCatalogStore'
import type { Product, ProductColor, ProductImage, ProductVariant } from '~/types'
import {
  VIEWS,
  alsoBought,
  photoCount,
  productImages,
  similarTo,
  sizesOf,
  stockOf,
  styleWith,
  validColorIndices
} from '~/utils/catalogHelpers'

export function useProducts() {
  const catalogStore = useCatalogStore()

  const products = computed<Product[]>(() => catalogStore.products)

  function getProductById(id: number): Product | undefined {
    return catalogStore.byId(id)
  }

  function getColorImages(product: Product, colorIdx = 0): ProductImage[] {
    const urls = productImages(product, colorIdx)
    const count = photoCount(product, colorIdx)
    const list = count >= 3 ? urls.slice(0, count) : urls
    const uniqueUrls = [...new Set(list.filter(Boolean))]
    const modelIndices = (product.model || {})[colorIdx] || []

    return uniqueUrls.map((url, idx) => ({
      url,
      angle: VIEWS[idx] || `Görünüm ${idx + 1}`,
      colorIndex: colorIdx,
      isModel: modelIndices.includes(idx)
    }))
  }

  function getProductColors(product: Product): ProductColor[] {
    const valid = validColorIndices(product)
    const indices = valid.length ? valid : (product.colors || []).map((_, idx) => idx)

    return indices
      .filter((idx) => Boolean(product.colors?.[idx]))
      .map((idx) => ({
        ...product.colors[idx],
        index: idx,
        images: getColorImages(product, idx)
      }))
  }

  function getAvailableSizes(product: Product): string[] {
    return sizesOf(product)
  }

  function getVariantStock(product: Product, size: string): number {
    return stockOf(product, size)
  }

  function isVariantAvailable(product: Product, colorIdx: number, size: string): boolean {
    const validColors = validColorIndices(product)
    const colorExists = validColors.length ? validColors.includes(colorIdx) : Boolean(product.colors?.[colorIdx])
    if (!colorExists) return false
    return getVariantStock(product, size) > 0
  }

  function getProductVariants(product: Product): ProductVariant[] {
    const colors = getProductColors(product)
    const sizes = getAvailableSizes(product)
    const variants: ProductVariant[] = []

    for (const color of colors) {
      for (const size of sizes) {
        variants.push({
          id: `${product.id}-${color.index}-${size}`,
          productId: product.id,
          colorIndex: color.index,
          color: { n: color.n, h: color.h },
          size,
          stock: getVariantStock(product, size),
          images: color.images,
          price: product.price,
          oldPrice: product.old
        })
      }
    }

    return variants
  }

  function getSimilarProducts(product: Product, limit = 10): Product[] {
    return similarTo(product, catalogStore.products, limit)
  }

  function getAlsoBoughtProducts(product: Product, limit = 10): Product[] {
    return alsoBought(product, catalogStore.products, limit)
  }

  function getStyleWithProducts(product: Product, limit = 10): Product[] {
    return styleWith(product, catalogStore.products, limit)
  }

  return {
    products,
    getProductById,
    getColorImages,
    getProductColors,
    getAvailableSizes,
    getVariantStock,
    isVariantAvailable,
    getProductVariants,
    getSimilarProducts,
    getAlsoBoughtProducts,
    getStyleWithProducts
  }
}
