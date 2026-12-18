// @ts-nocheck
export const passwordRules = p => [
  { t: 'Sadece 8-25 karakter', ok: p.length >= 8 && p.length <= 25 },
  { t: '1 sayı', ok: /\d/.test(p) },
  { t: '1 büyük harf', ok: /\p{Lu}/u.test(p) },
  { t: '1 küçük harf', ok: /\p{Ll}/u.test(p) },
  { t: 'Boşluk yok', ok: p.length > 0 && !/\s/.test(p) }
]
export function dateError({ d, m, y }) {
  if (!d && !m && !y) return ''
  const dt = new Date(+y, +m - 1, +d)
  if (!d || !m || y.length !== 4 || dt.getFullYear() !== +y || dt.getMonth() !== +m - 1 || dt.getDate() !== +d) return 'Geçerli bir doğum tarihi girin.'
  const age = (Date.now() - dt) / 31557600000
  if (age < 0) return 'Geçerli bir doğum tarihi girin.'
  return age < 18 ? 'Üyelik için 18 yaşında veya üzerinde olmalısın.' : ''
}
export const isEmail = e => /^\S+@\S+\.\S+$/.test(e)
