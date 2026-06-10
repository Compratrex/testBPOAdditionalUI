export interface Product {
  readonly id: string
  readonly sku: string
  readonly name: string
  readonly description: string | null
  readonly price: number
  readonly isAvailable: boolean
  readonly version: number
}

export interface ProductDraft {
  readonly sku: string
  readonly name: string
  readonly description: string | null
  readonly price: number
}

export function canBeOrdered(product: Product): boolean {
  return product.isAvailable && product.price > 0
}
