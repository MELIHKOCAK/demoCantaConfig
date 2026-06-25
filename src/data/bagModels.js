// Çanta modelleri için SVG path verileri
// Her model: id, isim, description, viewBox, paths (gövde + detaylar)

export const BAG_MODELS = [
  {
    id: 'kraft-kare',
    name: 'Kraft Kare',
    description: 'Klasik kare karton çanta',
    viewBox: '0 0 300 360',
    // Ana gövde path
    body: {
      d: 'M 40 80 L 260 80 L 275 340 L 25 340 Z',
      type: 'body',
    },
    // Alt katlama
    base: {
      d: 'M 25 310 L 275 310 L 275 340 L 25 340 Z',
      type: 'base',
    },
    // Üst kenar
    top: {
      d: 'M 40 80 L 260 80 L 260 100 L 40 100 Z',
      type: 'top',
    },
    // Ön katlama çizgisi
    foldLine: {
      d: 'M 80 80 L 75 340 M 220 80 L 225 340',
      type: 'fold',
    },
    // Alt kaplama
    bottomFlap: {
      d: 'M 50 300 L 250 300 L 255 320 L 45 320 Z',
      type: 'flap',
    },
    // İp delikleri
    holeLeft: { cx: 100, cy: 88, r: 7 },
    holeRight: { cx: 200, cy: 88, r: 7 },
    // Logo alanı (merkez rect)
    logoArea: { x: 80, y: 130, width: 140, height: 130 },
    // İp bağlantı noktaları
    ropeAttachLeft: { x: 100, y: 82 },
    ropeAttachRight: { x: 200, y: 82 },
  },
  {
    id: 'kraft-uzun',
    name: 'Kraft Uzun',
    description: 'Dikey uzun karton çanta',
    viewBox: '0 0 260 400',
    body: {
      d: 'M 35 70 L 225 70 L 238 375 L 22 375 Z',
      type: 'body',
    },
    base: {
      d: 'M 22 345 L 238 345 L 238 375 L 22 375 Z',
      type: 'base',
    },
    top: {
      d: 'M 35 70 L 225 70 L 225 90 L 35 90 Z',
      type: 'top',
    },
    foldLine: {
      d: 'M 68 70 L 64 375 M 192 70 L 196 375',
      type: 'fold',
    },
    bottomFlap: {
      d: 'M 38 336 L 222 336 L 226 355 L 34 355 Z',
      type: 'flap',
    },
    holeLeft: { cx: 88, cy: 78, r: 6 },
    holeRight: { cx: 172, cy: 78, r: 6 },
    logoArea: { x: 68, y: 120, width: 124, height: 170 },
    ropeAttachLeft: { x: 88, y: 72 },
    ropeAttachRight: { x: 172, y: 72 },
  },
  {
    id: 'kraft-kucuk',
    name: 'Kraft Küçük',
    description: 'Kompakt mini çanta',
    viewBox: '0 0 240 280',
    body: {
      d: 'M 30 65 L 210 65 L 222 258 L 18 258 Z',
      type: 'body',
    },
    base: {
      d: 'M 18 232 L 222 232 L 222 258 L 18 258 Z',
      type: 'base',
    },
    top: {
      d: 'M 30 65 L 210 65 L 210 82 L 30 82 Z',
      type: 'top',
    },
    foldLine: {
      d: 'M 60 65 L 56 258 M 180 65 L 184 258',
      type: 'fold',
    },
    bottomFlap: {
      d: 'M 32 224 L 208 224 L 212 240 L 28 240 Z',
      type: 'flap',
    },
    holeLeft: { cx: 78, cy: 73, r: 6 },
    holeRight: { cx: 162, cy: 73, r: 6 },
    logoArea: { x: 58, y: 100, width: 124, height: 100 },
    ropeAttachLeft: { x: 78, y: 67 },
    ropeAttachRight: { x: 162, y: 67 },
  },
  {
    id: 'genis-taban',
    name: 'Geniş Taban',
    description: 'Geniş tabanlı alışveriş çantası',
    viewBox: '0 0 340 340',
    body: {
      d: 'M 20 80 L 320 80 L 310 315 L 30 315 Z',
      type: 'body',
    },
    base: {
      d: 'M 30 290 L 310 290 L 310 315 L 30 315 Z',
      type: 'base',
    },
    top: {
      d: 'M 20 80 L 320 80 L 320 98 L 20 98 Z',
      type: 'top',
    },
    foldLine: {
      d: 'M 65 80 L 62 315 M 275 80 L 278 315',
      type: 'fold',
    },
    bottomFlap: {
      d: 'M 38 282 L 302 282 L 306 298 L 34 298 Z',
      type: 'flap',
    },
    holeLeft: { cx: 110, cy: 88, r: 8 },
    holeRight: { cx: 230, cy: 88, r: 8 },
    logoArea: { x: 70, y: 120, width: 200, height: 130 },
    ropeAttachLeft: { x: 110, y: 82 },
    ropeAttachRight: { x: 230, y: 82 },
  },
];

export default BAG_MODELS;
