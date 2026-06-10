import type { ProductRepository } from '../ports/ProductRepository'
import type { Product } from '@/domain/products/Product'

export class UpdateProductUseCase {
  private readonly productRepository: ProductRepository

  constructor(productRepository: ProductRepository) {
    this.productRepository = productRepository
  }

  execute(product: Product): Promise<void> {
    return this.productRepository.update({
      ...product,
      sku: product.sku.trim(),
      name: product.name.trim(),
      description: product.description?.trim() || null,
    })
  }
}
