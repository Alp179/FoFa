export const PRINT_SIZES = ['10x15', '13x18', '15x21', '20x30', '30x40'] as const
export type PrintSize = typeof PRINT_SIZES[number]

export const PAPER_TYPES = ['mat', 'parlak'] as const
export type PaperType = typeof PAPER_TYPES[number]

export interface PriceBreakpoint {
  min: number
  max: number
  price: number
}

export const PRINT_BASE_PRICES: Record<PrintSize, PriceBreakpoint[]> = {
  '10x15': [
    { min: 1, max: 9, price: 5 },
    { min: 10, max: 49, price: 4.5 },
    { min: 50, max: 99, price: 4 },
    { min: 100, max: Infinity, price: 3.5 }
  ],
  '13x18': [
    { min: 1, max: 9, price: 8 },
    { min: 10, max: 49, price: 7 },
    { min: 50, max: 99, price: 6 },
    { min: 100, max: Infinity, price: 5.5 }
  ],
  '15x21': [
    { min: 1, max: 9, price: 12 },
    { min: 10, max: 49, price: 10 },
    { min: 50, max: 99, price: 9 },
    { min: 100, max: Infinity, price: 8 }
  ],
  '20x30': [
    { min: 1, max: 9, price: 25 },
    { min: 10, max: 49, price: 22 },
    { min: 50, max: 99, price: 20 },
    { min: 100, max: Infinity, price: 18 }
  ],
  '30x40': [
    { min: 1, max: 9, price: 50 },
    { min: 10, max: 49, price: 45 },
    { min: 50, max: 99, price: 40 },
    { min: 100, max: Infinity, price: 35 }
  ]
}

export const PAPER_MULTIPLIER = {
  mat: 1.0,
  parlak: 1.1  // %10 daha pahalı
}

export const FILM_CATEGORIES = [
  '35mm-color',
  '35mm-bw',
  '120mm-color',
  '120mm-bw'
] as const

export type FilmCategory = typeof FILM_CATEGORIES[number]

// Film banyo fiyatları (örnek - gerçek değerler sonra girilecek)
export const DEVELOPING_PRICES: Record<FilmCategory, number> = {
  '35mm-color': 150,
  '35mm-bw': 120,
  '120mm-color': 200,
  '120mm-bw': 180
}

// Kargo ücreti
export const SHIPPING_FEE = 30
export const FREE_SHIPPING_THRESHOLD = 500 // 500 TL üzeri kargo bedava