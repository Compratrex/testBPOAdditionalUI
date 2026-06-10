import type { ProductRepository } from '../ports/ProductRepository'
import type { Product } from '@/domain/products/Product'

export class ToggleProductAvailabilityUseCase {
  private readonly productRepository: ProductRepository

  constructor(productRepository: ProductRepository) {
    this.productRepository = productRepository
  }

  execute(product: Product): Promise<void> {
    return this.productRepository.update({
      ...product,
      isAvailable: !product.isAvailable,
    })
  }
}
