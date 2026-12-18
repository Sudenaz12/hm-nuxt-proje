export type DeptKey = 'kadin' | 'erkek' | 'cocuk' | 'home'

export interface ColorOption {
  n: string
  h: string
}

export interface ProductImage {
  url: string
  angle: string
  colorIndex: number
  isModel?: boolean
}

export interface ProductColor extends ColorOption {
  index: number
  images: ProductImage[]
}

export interface ProductVariant {
  id: string
  productId: number
  colorIndex: number
  color: ColorOption
  size: string
  stock: number
  images: ProductImage[]
  price: number
  oldPrice?: number
}

export interface Category {
  key: string
  label: string
  dept: DeptKey
  parent?: string
  filterKey?: string
  extra?: Record<string, string>
  subcategories?: Category[]
}

export interface FavoriteItem {
  productId: number
  colorIdx?: number
  addedAt?: string
}

export interface ProductReviewSummary {
  n: number
  avg: string | number
}

export interface Product {
  id: number
  d: DeptKey
  name: string
  type: string
  sub?: string
  shape: string
  price: number
  old?: number
  colors: ColorOption[]
  photo?: string | string[]
  photos?: Record<number, string[]>
  model?: Record<number, number[]>
  sizes?: string[]
  stock?: Record<string, number>
  reviews?: ProductReviewSummary | null
  g?: string
  s?: string
  age?: string
  size?: string
  pack?: number
  isNew?: boolean
  premium?: boolean
  brand?: string
  description?: string
  materials?: string
  variants?: ProductVariant[]
}

export interface CartItem {
  id: number
  color: number
  size: string
  qty: number
  unitPrice?: number
}

export interface Address {
  id: number
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  neighborhood?: string
  addressLine: string
  postalCode?: string
  isDefault?: boolean
}

export interface OrderItem {
  id: number
  name: string
  color: string
  size: string
  qty: number
  price: number
}

export interface Order {
  id: string
  date: string
  status: string
  items: OrderItem[]
  subtotal: number
  discount: number
  shipping: number
  total: number
  promoCode?: string
  discountCode?: string
  email?: string
  phone?: string
  delivery: string
  paymentMethod: string
  address: string
}

export interface FilterState {
  min: number
  max: number
  sort: 'rec' | 'new' | 'low' | 'high'
  colors: string[]
  sizes: string[]
  types: string[]
}

export interface PromoCode {
  code: string
  type: 'percent' | 'fixed' | 'shipping'
  value: number
  min?: number
  label: string
}

export interface UserAccount {
  email: string
  name: string
  pass?: string
  password?: string
}

export interface CampaignAgeGroup {
  key: string
  label: string
  f: string
  x: Record<string, string>
  photo?: string
}

export interface Campaign {
  slug: string
  dept: DeptKey
  title: string
  subtitle?: string
  description?: string
  heroPhoto?: string
  f?: string
  x?: Record<string, string>
  ages?: CampaignAgeGroup[]
}

export interface BrowsePayload {
  dept?: DeptKey
  f?: string
  t?: string
  x?: Record<string, string>
  tabs?: Array<{ label: string; f?: string; x?: Record<string, string>; sub?: string }> | null
  sub?: string
}

export interface MenuExtraLink {
  t: string
  href: string
}

export interface DeptMeta {
  k: DeptKey
  t: string
}

export interface MenuNode {
  t: string
  f?: string
  all?: string
  dept?: DeptKey
  x?: Record<string, string>
  kids?: MenuNode[]
  heading?: boolean
  isAll?: boolean
  plain?: boolean
  badge?: string
}

export interface MenuTabItem {
  t: string
  f?: string
  x?: Record<string, string>
}

export interface DeptMenuConfig {
  root: MenuNode[]
  tabs: MenuTabItem[]
  promo?: number[]
}

export interface CampaignLook {
  img: string
  label: string
  types: string[]
}

export interface CampaignAgeFilter {
  key: string
  label: string
  g?: string
  age?: string
  s?: string
}

export interface CampaignDetail {
  dept: DeptKey
  title: string
  subtitle?: string
  isKids?: boolean
  ages?: CampaignAgeFilter[]
  looks?: CampaignLook[]
  filter: (p: Product) => boolean
}

export interface PromoBannerItem {
  id?: number
  img?: string
  t?: string
  sub?: string
  cat?: string
  camp?: string
  kids?: boolean
  cta?: string
}

export interface RegisterPayload {
  email: string
  password: string
}

export type ToastType = 'success' | 'error' | 'info' | 'warning'

export interface ToastMessage {
  id: string
  type: ToastType
  message: string
  duration?: number
}
