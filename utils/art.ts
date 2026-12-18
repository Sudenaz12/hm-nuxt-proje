// @ts-nocheck
// Vektör kıyafet çizimleri: kumaş dokusu + ışık/gölge + 4 görünüm (0 Ön, 1 Arka, 2 Yan, 3 Kumaş detayı).
// Gerçek fotoğraf kullanmak için catalog.js'te ürüne `photos` ekle (bkz. en alttaki yeni ürünler).
const N = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); return '#' + h }
const shade = (h, p) => '#' + [1, 3, 5].map(i => parseInt(N(h).slice(i, i + 2), 16)).map(c => Math.max(0, Math.min(255, Math.round(p < 0 ? c * (1 + p) : c + (255 - c) * p))).toString(16).padStart(2, '0')).join('')
const SIL = {
  sweater: 'M112 64Q150 84 188 64L232 84L266 286L240 296L214 168L214 336L86 336L86 168L60 296L34 286L68 84Z',
  tee: 'M112 64Q150 84 188 64L238 90L270 170L236 190L214 160L214 336L86 336L86 160L64 190L30 170L62 90Z',
  cami: 'M118 50H130L140 118Q150 126 160 118L170 50H182L224 160L214 336H86L76 160Z',
  coat: 'M104 60Q150 78 196 60L244 84L272 300L242 308L222 190L226 352L74 352L78 190L58 308L28 300L56 84Z',
  pants: 'M86 52H214L236 352H162L150 156L138 352H64Z', dress: 'M112 56Q150 78 188 56L206 150L232 352H68L94 150Z',
  skirt: 'M100 60H200L250 340H50Z', shorts: 'M92 60H208L224 240H160L150 150L140 240H76Z', bag: 'M66 150H234L246 330H54Z',
  hat: 'M76 250Q74 96 150 88Q226 96 224 250Z', scarf: 'M96 60H204V150H172V340H128V150H96Z', belt: 'M26 178H274V222H26Z',
  sock: 'M112 54H184V230Q184 250 204 262L246 288Q264 298 264 320Q264 346 238 346H126Q112 346 112 330Z', bra: 'M60 128Q150 210 240 128V212Q150 292 60 212Z', shoe: 'M44 300V236Q44 214 64 210L104 204Q110 150 150 138Q168 134 174 150L188 196Q226 214 252 232Q266 242 266 266V300Z',
  glasses: 'M40 176H132V240H40ZM168 176H260V240H168ZM132 196H168V208H132Z', towel: 'M88 56H212V344H88Z', rug: 'M44 140H256V304H44Z',
  curtain: 'M66 50H234V352H66Z', jar: 'M128 84H172V104Q206 136 206 206Q206 316 170 332H130Q94 316 94 206Q94 136 128 104Z', basket: 'M66 150H234L214 322H86Z', box: 'M58 150H242V312H58Z',
  cushion: 'M58 98Q150 86 242 98Q254 200 242 302Q150 314 58 302Q46 200 58 98Z', candle: 'M108 150H192V312H108Z'
}
const KNIT = new Set(['sweater', 'cardigan', 'hat', 'scarf', 'sock'])
function styleOf(shape, name) {
  if (shape === 'top') {
    if (/hırka|düğmeli/i.test(name)) return 'cardigan'
    if (/(^|\s)(askılı|halter|atlet|bralet|crop)/i.test(name)) return 'cami'
    if (/tişört|basic|spor üst|antrenman|body/i.test(name)) return 'tee'
    if (/gömlek|bluz|oxford/i.test(name)) return 'shirt'
    return 'sweater'
  }
  if (shape === 'jacket') return /pilot|bomber|biker|deri|şişme|mont|kaban|parka|polar|peluş|kapitone|yağmurluk/i.test(name) ? 'coat' : /blazer|ceket|takım|smokin|ofis/i.test(name) ? 'blazer' : 'coat'
  return shape
}
const baseOf = st => ({ cardigan: 'sweater', shirt: 'sweater', blazer: 'coat' }[st] || st)
const L = (d, c, w = 1.4, o = .5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-opacity="${o}" stroke-linecap="round"/>`
const F = (d, f, o = 1) => `<path d="${d}" fill="${f}" fill-opacity="${o}"/>`
const dots = (c, ys, x = 150, r = 3.6) => ys.map(y => `<circle cx="${x}" cy="${y}" r="${r}" fill="${shade(c, -.45)}"/><circle cx="${x - 1}" cy="${y - 1}" r="1.2" fill="#fff" fill-opacity=".5"/>`).join('')
function details(st, v, c) {
  const dk = shade(c, -.3), lt = shade(c, .3), r = 'url(#rib)', front = v === 0
  const neck = front ? 'M112 64Q150 104 188 64Q150 82 112 64Z' : 'M112 64Q150 76 188 64Q150 70 112 64Z'
  switch (st) {
    case 'sweater': return F('M86 318H214V336H86Z', r) + F('M36.7 270L62 285.8L60 296L34 286Z', r) + F('M263.3 270L238 285.8L240 296L266 286Z', r) + F(neck, dk) + L('M112 64Q150 84 188 64', dk, 5, .35) + (v === 1 ? L('M150 76V318', dk, 1.2, .3) : '')
    case 'cardigan': return F('M86 318H214V336H86Z', r) + F('M36.7 270L62 285.8L60 296L34 286Z', r) + F('M263.3 270L238 285.8L240 296L266 286Z', r) + (front ? F('M126 64L150 134L174 64Z', dk) + F('M143 130H157V336H143Z', lt, .55) + L('M150 134V336', dk, 1.2, .5) + dots(c, [160, 196, 232, 268, 304]) : F(neck, dk) + L('M150 76V318', dk, 1.2, .3))
    case 'tee': return F(neck, dk) + L('M112 64Q150 84 188 64', dk, 4, .3) + L('M86 326H214', dk, 1, .5) + L('M64 188L36 168M236 188L264 168', dk, 1, .4)
    case 'cami': return front ? L('M130 52Q150 150 170 52', dk, 1.4, .45) + L('M86 326H214', dk, 1, .45) : L('M130 52Q150 80 170 52', dk, 1.4, .35) + L('M150 80V326', dk, 1.2, .3)
    case 'shirt': return F('M112 64L130 56L150 88L170 56L188 64L176 94L150 102L124 94Z', lt) + L('M112 64L124 94L150 102L176 94L188 64', dk, 1.2, .5) + (front ? L('M150 102V336', dk, 1.2, .5) + dots(c, [126, 168, 210, 252, 294]) : L('M150 102V336', dk, 1.2, .25)) + L('M38 276L63 290M262 276L237 290', dk, 3, .4)
    case 'coat': return F('M112 60Q150 90 188 60V78Q150 110 112 78Z', lt) + (front ? L('M150 100V352', dk, 2, .55) + dots(c, [150, 235, 320], 150, 3) + L('M92 276H128M172 276H208', dk, 1.4, .5) : L('M150 78V352', dk, 1.5, .35) + L('M150 300V352', dk, 3, .3))
    case 'blazer': return front ? F('M104 60L150 168L116 186L92 98Z', lt) + F('M196 60L150 168L184 186L208 98Z', lt) + L('M104 60L150 168L196 60', dk, 1.3, .55) + L('M150 168V352', dk, 1.6, .5) + dots(c, [200, 262], 150, 3.4) + L('M88 268H128M172 268H212', dk, 1.4, .5) : F('M112 60Q150 90 188 60V76Q150 100 112 76Z', lt) + L('M150 76V352', dk, 1.5, .35)
    case 'pants': return F('M92 52H208V72H92Z', lt, .35) + L('M92 72H208', dk, 1.2, .5) + (front ? L('M150 72V150', dk, 1.2, .5) + L('M104 76Q114 110 124 118M196 76Q186 110 176 118', dk, 1.2, .4) + L('M112 160L100 350M188 160L200 350', dk, 1, .2) : L('M150 72V150', dk, 1.2, .3) + L('M108 100H136V128H108ZM164 100H192V128H164Z', dk, 1.2, .45))
    case 'dress': return L('M94 150H206', dk, 1.4, .45) + (front ? F('M112 56Q150 100 188 56Q150 76 112 56Z', dk) : F('M112 56Q150 70 188 56Q150 64 112 56Z', dk) + L('M150 70V350', dk, 1.2, .3))
    case 'skirt': return F('M100 60H200V80H100Z', lt, .35) + L('M100 80H200', dk, 1.2, .5) + L('M126 80L100 340M150 80V340M174 80L200 340', dk, 1, .18)
    case 'shorts': return F('M92 60H208V80H92Z', lt, .35) + L('M92 80H208', dk, 1.2, .5) + L('M150 80V150', dk, 1.2, .45)
    case 'bag': return L('M104 150C104 66 196 66 196 150', dk, 9, .8) + L('M54 205H246', dk, 1.4, .5) + F('M138 196H162V220H138Z', lt, .8)
    case 'hat': return F('M72 250H228V292H72Z', r) + L('M150 92V250', dk, 1, .15)
    case 'scarf': return L('M132 340V356M140 340V358M148 340V356M156 340V358M164 340V356', dk, 2, .5) + L('M96 150H204', dk, 1, .3)
    case 'glasses': return F('M40 176H132V240H40ZM168 176H260V240H168Z', '#1b1b1b', .55) + L('M40 176H132V240H40ZM168 176H260V240H168ZM132 200H168', '#111', 5, .9) + L('M40 190L10 170M260 190L290 170', '#111', 4, .8)
    case 'belt': return F('M128 170H172V230H128Z', '#c9b27a') + F('M138 182H162V218H138Z', N(c)) + L('M40 200H118M182 200H260', dk, 1, .5)
    case 'sock': return F('M112 54H184V84H112Z', r) + F('M150 232Q184 244 204 262L170 304Q150 272 150 232Z', lt, .4) + F('M228 290Q264 298 264 320Q264 346 238 346H226Z', lt, .4)
    case 'bra': return L('M86 136L100 44M214 136L200 44', dk, 5, .7) + L('M150 190V240', dk, 1.2, .4)
    case 'shoe': return F('M44 282H266V304H44Z', '#f4f1ea') + L('M140 162L160 176M148 184L170 198M158 206L182 218', '#fff', 3, .9) + L('M216 226Q226 262 222 282', dk, 1.2, .4) + L('M104 204Q112 150 150 138', dk, 1.2, .3)
    case 'towel': return [100, 130, 160, 190].map(y => L(`M88 ${y}H212`, '#fff', 7, .35)).join('') + L('M88 332H212', dk, 6, .35)
    case 'rug': return L('M60 156H240V288H60Z', '#fff', 5, .4) + L('M44 140V304M256 140V304', dk, 1, .3)
    case 'curtain': return [90, 114, 138, 162, 186, 210].map(x => L(`M${x} 52V350`, dk, 3, .22)).join('') + L('M66 56H234', dk, 5, .5)
    case 'jar': return F('M124 78H176V92H124Z', dk) + F('M114 150Q108 220 120 300H130Q118 220 126 150Z', '#fff', .28)
    case 'basket': return L('M96 150C96 100 204 100 204 150', dk, 7, .6) + [185, 215, 245, 275, 300].map(y => L(`M${86 + (y - 150) / 12} ${y}H${214 - (y - 150) / 12}`, dk, 1.2, .35)).join('')
    case 'box': return L('M58 190H242', dk, 2, .5) + F('M122 228H178V252H122Z', '#fff', .45)
    case 'cushion': return L('M150 200L74 120M150 200L226 120M150 200L74 282M150 200L226 282', dk, 1.3, .22) + dots(c, [200], 150, 5)
    case 'candle': return F('M142 108Q150 140 158 108Q150 90 142 108Z', '#f3b13a') + L('M150 112V150', '#222', 2, .8)
  }
  return ''
}
export function drawArt(shape, color, name = '', v = 0, bare = false) {
  const c = N(color), st = styleOf(shape, name), base = baseOf(st), d = SIL[base] || SIL.box
  const tex = KNIT.has(st) ? 'kn' : 'wv', edge = shade(c, -.3)
  const defs = `<defs><pattern id="kn" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M1.5 0V3" stroke="#000" stroke-opacity=".13"/><path d="M0 0V3" stroke="#fff" stroke-opacity=".11"/></pattern>
<pattern id="rib" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="2" height="4" fill="#000" fill-opacity=".18"/></pattern>
<pattern id="wv" width="2" height="2" patternUnits="userSpaceOnUse"><path d="M0 1H2" stroke="#000" stroke-opacity=".05"/></pattern>
<linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".24"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".24"/></linearGradient>
<linearGradient id="gv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>
<radialGradient id="bg" cx=".5" cy=".42" r=".8"><stop offset="0" stop-color="#fbfaf9"/><stop offset="1" stop-color="#e8e6e2"/></radialGradient></defs>`
  let inner
  if (v === 3) {   // kumaş detayı: tam kaplayan doku (zoom değil, ayrı bir görsel)
    inner = `<rect width="300" height="400" fill="${c}"/><rect width="300" height="400" fill="url(#${tex})" transform="scale(2.4)" opacity="1"/><rect width="300" height="400" fill="url(#g)"/>` +
      `<path d="M0 290Q150 250 300 300V400H0Z" fill="#000" opacity=".09"/>` + L('M0 70H300', edge, 2, .4).replace('stroke-linecap="round"', 'stroke-dasharray="7 6"')
  } else {
    const side = v === 2, tr = side ? 'transform="translate(150 0) scale(.46 1) translate(-150 0)"' : ''
    const sleeve = side && ['sweater', 'coat', 'tee'].includes(base) ? `<path d="M138 92L186 104L204 ${base === 'tee' ? 196 : 312}L170 320L150 170Z" fill="${shade(c, -.08)}" stroke="${edge}" stroke-width="1.2" stroke-opacity=".6"/><path d="M138 92L186 104L204 312L170 320L150 170Z" fill="url(#${tex})"/>` : ''
    inner = `<g transform="translate(150 210) scale(1.1) translate(-150 -210)"><ellipse cx="150" cy="${side ? 366 : 368}" rx="${side ? 50 : 96}" ry="7" fill="#000" opacity=".08"/><g ${tr}><path d="${d}" fill="${c}" stroke="${edge}" stroke-width="1.4" stroke-linejoin="round"/>` +
      `<path d="${d}" fill="url(#${tex})"/><path d="${d}" fill="url(#g)"/><path d="${d}" fill="url(#gv)"/>${side ? L('M150 80V340', edge, 1.2, .3) : details(st, v, c)}</g>${sleeve}</g>`
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400">${defs}${bare ? '' : '<rect width="300" height="400" fill="url(#bg)"/>'}${inner}</svg>`
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg)
}
