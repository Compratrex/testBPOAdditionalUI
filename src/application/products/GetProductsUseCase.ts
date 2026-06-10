import type { ProductRepository } from '../ports/ProductRepository'
import type { Product } from '@/domain/products/Product'
import type { PagedResult } from '../ports/PagedResult'

export class GetProductsUseCase {
  private readonly productRepository: ProductRepository

  constructor(productRepository: ProductRepository) {
    this.productRepository = productRepository
  }

  execute(onlyAvailable = true, page = 1, pageSize = 50): Promise<PagedResult<Product>> {
    return this.productRepository.list(onlyAvailable, page, pageSize)
  }
}
