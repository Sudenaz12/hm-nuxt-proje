import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProductCard from '../components/molecules/ProductCard.vue'
import type { Product } from '../types'

const product: Product = {
  id: 9002,
  d: 'kadin',
  name: 'Düğmeli Rib Triko Hırka',
  type: 'kazak-hirka',
  shape: 'top',
  price: 1499,
  colors: [
    { n: 'Kırmızı', h: '#b3202a' },
    { n: 'Siyah', h: '#161616' }
  ],
  photos: {
    0: ['https://image.hm.com/assets/hm/example-red.jpg'],
    1: ['https://image.hm.com/assets/hm/example-black.jpg']
  }
}

describe('ProductCard (kapalı kutu bileşen)', () => {
  it('prop üzerinden gelen ürün adını ve fiyatını render eder', () => {
    const wrapper = mount(ProductCard, {
      props: { product, fav: false }
    })
    expect(wrapper.text()).toContain('Düğmeli Rib Triko Hırka')
    expect(wrapper.text()).toContain('1.499,00 TL')
  })

  it('tıklandığında open ve favori butonunda toggleFav emit eder', async () => {
    const wrapper = mount(ProductCard, {
      props: { product, fav: false }
    })
    await wrapper.find('.card').trigger('click')
    expect(wrapper.emitted('open')).toBeTruthy()
    expect(wrapper.emitted('open')![0]).toEqual([0])

    await wrapper.find('.heart').trigger('click')
    expect(wrapper.emitted('toggleFav')).toBeTruthy()
  })
})
