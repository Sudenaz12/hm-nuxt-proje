import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SizeGuideDrawer from '../components/organisms/SizeGuideDrawer.vue'
import StoreLocatorModal from '../components/organisms/StoreLocatorModal.vue'
import ProductInfo from '../components/organisms/ProductInfo.vue'
import MegaMenu from '../components/organisms/MegaMenu.vue'
import { expandLocalKey } from '../utils/photos'
import { productImages, angleCount } from '../utils/catalogHelpers'
import { CAMPAIGNS, lookProducts } from '../utils/campaigns'
import { childCategoryTabs, ROOTS } from '../utils/menuData'
import type { Product } from '../types'

const coatProduct: Product = {
  id: 9501,
  d: 'kadin',
  name: 'Yün Karışımlı Kaban',
  type: 'mont-ceket',
  shape: 'jacket',
  price: 2999,
  colors: [{ n: 'Bej', h: '#d6c6b2' }],
  photos: { 0: ['hm-coat-1'] }
}

const shoeProduct: Product = {
  id: 9502,
  d: 'erkek',
  name: 'Deri Chelsea Bot',
  type: 'bot-ve-cizme',
  shape: 'shoe',
  price: 2499,
  colors: [{ n: 'Siyah', h: '#111111' }],
  sizes: ['40', '41', '42', '43'],
  stock: { '40': 2, '41': 1, '42': 0, '43': 2 }
}

describe('Yeni Özellikler & Çoklu Açı Fotoğraf Desteği', () => {
  it('yerel çoklu açı fotoğraflarını (hm-coat-1, hm-coat-2, hm-coat-3) otomatik genişletir', () => {
    const expanded = expandLocalKey('hm-coat-1')
    expect(expanded.length).toBeGreaterThanOrEqual(3)
    expect(expanded).toContain('hm-coat-1')
    expect(expanded).toContain('hm-coat-2')
    expect(expanded).toContain('hm-coat-3')

    expect(angleCount(coatProduct, 0)).toBeGreaterThanOrEqual(3)
    expect(productImages(coatProduct, 0).length).toBeGreaterThanOrEqual(3)
  })

  it('SizeGuideDrawer departmana göre dinamik başlık, akordeon ve ölçü tablosu gösterir', async () => {
    const wrapper = mount(SizeGuideDrawer, {
      props: { modelValue: true, product: coatProduct },
      global: { stubs: { Teleport: true } }
    })

    expect(wrapper.text()).toContain('BEDEN KILAVUZU - KADIN')
    expect(wrapper.text()).toContain('NORMAL')
    expect(wrapper.text()).toContain('HAMİLE')
    expect(wrapper.text()).toContain('MİNYON')

    await wrapper.find('.acc-btn').trigger('click')
    expect(wrapper.text()).toContain('1. Göğüs:')

    await wrapper.setProps({ product: shoeProduct })
    expect(wrapper.text()).toContain('BEDEN KILAVUZU - AYAKKABI')
    expect(wrapper.text()).toContain('AYAK UZUNLUĞU')
  })

  it('StoreLocatorModal bölgeye göre harita odağını ve mağaza listesini dinamik günceller', async () => {
    const wrapper = mount(StoreLocatorModal, {
      props: {
        open: true,
        region: 'Türkiye (TL)',
        product: shoeProduct,
        colorIdx: 0,
        selectedSize: '41'
      }
    })

    expect(wrapper.text()).toContain('MAĞAZADA BULUN')
    expect(wrapper.text()).toContain('H&M İstinyePark')
    expect(wrapper.find('iframe').attributes('src')).toContain('25.8,35.8,44.8,42.2')
    expect(wrapper.text()).toContain('Deri Chelsea Bot')

    await wrapper.setProps({ region: 'Germany | Deutschland' })
    expect(wrapper.text()).toContain('H&M Alexanderplatz')
    expect(wrapper.find('iframe').attributes('src')).toContain('5.8,47.2,15.0,55.0')
  })

  it('MegaMenu MAĞAZA BUL tıklandığında openStoreLocator emit eder', async () => {
    const wrapper = mount(MegaMenu, {
      props: { open: true, dept: 'kadin', products: [coatProduct] }
    })

    const storeLink = wrapper.findAll('.mega-extra .ex').find((a) => a.text() === 'MAĞAZA BUL')
    expect(storeLink).toBeTruthy()
    await storeLink!.trigger('click')
    expect(wrapper.emitted('openStoreLocator')).toBeTruthy()
  })

  it('Home ana kategorisinin sekmeleri yalnızca kendi alt kategorilerini gösterir', () => {
    const parent = ROOTS.home.kids.find((node: any) => node.t === 'Pişirme ve Yemek Takımları')
    const labels = childCategoryTabs(parent).map((tab: any) => tab.t)

    expect(labels).toContain('Tabak')
    expect(labels).toContain('Mutfak Havlusu')
    expect(labels).not.toContain('Kırlent')
    expect(labels).not.toContain('Perde')
    expect(labels).not.toContain('Battaniyeler')
    expect(labels).not.toContain('Halı')
  })

  it('çocuk kampanyası ilham kartları seçilen cinsiyet ve yaşta kalır', () => {
    const campaign = CAMPAIGNS['cocuk-yilbasi']
    const products: Product[] = [
      { ...shoeProduct, id: 9601, d: 'cocuk', type: 'elbiseler', g: 'kiz', age: '2-8' },
      { ...shoeProduct, id: 9602, d: 'cocuk', type: 'dis-giyim', g: 'erkek', age: '9-14' }
    ]

    const girls = lookProducts(campaign, campaign.looks[0], products, campaign.ages[2])
    const boys = lookProducts(campaign, campaign.looks[0], products, campaign.ages[3])

    expect(girls).toEqual([])
    expect(boys).toHaveLength(1)
    expect(boys.every((product) => product.g === 'erkek' && product.age === '9-14')).toBe(true)
  })

  it('ürün detayında mağaza ve değerlendirme kontrolleri etkileşimlidir', async () => {
    const wrapper = mount(ProductInfo, {
      props: { product: shoeProduct, colorIdx: 0, fav: false }
    })

    await wrapper.find('.store-trigger').trigger('click')
    expect(wrapper.emitted('openStoreLocator')?.[0]).toEqual([shoeProduct.id, 0, ''])

    await wrapper.find('.review-trigger').trigger('click')
    expect(wrapper.find('[role="dialog"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('DEĞERLENDİRMELER')

    await wrapper.find('.review-close').trigger('click')
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false)
  })
})
