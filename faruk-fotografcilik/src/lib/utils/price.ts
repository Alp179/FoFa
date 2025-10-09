import { 
  PRINT_BASE_PRICES, 
  PAPER_MULTIPLIER, 
  PRINT_SIZES,
  type PrintSize, 
  type PaperType 
} from '../constants/prices'

export function calculatePrintPrice(
  size: PrintSize,
  paperType: PaperType,
  quantity: number
): number {
  const breakpoints = PRINT_BASE_PRICES[size]
  
  const breakpoint = breakpoints.find(
    bp => quantity >= bp.min && quantity <= bp.max
  )
  
  if (!breakpoint) {
    throw new Error('Invalid quantity')
  }
  
  const basePrice = breakpoint.price
  const paperMultiplier = PAPER_MULTIPLIER[paperType]
  
  return basePrice * paperMultiplier * quantity
}

// Yeni fonksiyon: Boyut bazında grupla ve hesapla
export function calculateOrderTotalBySizes(
  items: Array<{
    size: PrintSize
    paperType: PaperType
    quantity: number
  }>
): { total: number; breakdown: Record<PrintSize, { count: number; subtotal: number }> } {
  const sizeGroups: Record<PrintSize, Array<{ paperType: PaperType; quantity: number }>> = {} as any
  
  // Boyutlara göre grupla
  items.forEach(item => {
    if (!sizeGroups[item.size]) {
      sizeGroups[item.size] = []
    }
    sizeGroups[item.size].push({ paperType: item.paperType, quantity: item.quantity })
  })
  
  const breakdown: Record<PrintSize, { count: number; subtotal: number }> = {} as any
  let total = 0
  
  // Her boyut için ayrı hesapla
  Object.entries(sizeGroups).forEach(([size, items]) => {
    const printSize = size as PrintSize
    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0)
    
    // Bu boyut için toplam fiyatı hesapla
    let sizeSubtotal = 0
    items.forEach(item => {
      sizeSubtotal += calculatePrintPrice(printSize, item.paperType, totalQuantity) * (item.quantity / totalQuantity)
    })
    
    breakdown[printSize] = {
      count: totalQuantity,
      subtotal: sizeSubtotal
    }
    
    total += sizeSubtotal
  })
  
  return { total, breakdown }
}

export function calculateOrderTotal(
  items: Array<{
    size: PrintSize
    paperType: PaperType
    quantity: number
  }>
): number {
  return items.reduce((total, item) => {
    return total + calculatePrintPrice(item.size, item.paperType, item.quantity)
  }, 0)
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY'
  }).format(amount)
}

export function generateOrderNumber(): string {
  const prefix = 'FF'
  const timestamp = Date.now().toString().slice(-8)
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
  return `${prefix}${timestamp}${random}`
}