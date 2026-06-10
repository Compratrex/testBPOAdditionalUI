import type { Product, ProductDraft } from '@/domain/products/Product'
import type { PagedResult } from './PagedResult'

export interface ProductRepository {
  list(onlyAvailable: boolean, page: number, pageSize: number): Promise<PagedResult<Product>>
  create(product: ProductDraft): Promise<string>
  update(product: Product): Promise<void>
  delete(productId: string): Promise<void>
}
