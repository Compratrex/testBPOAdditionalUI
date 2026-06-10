import type { ProductRepository } from '../ports/ProductRepository'
import type { ProductDraft } from '@/domain/products/Product'

export class CreateProductUseCase {
  private readonly productRepository: ProductRepository

  constructor(productRepository: ProductRepository) {
    this.productRepository = productRepository
  }

  execute(product: ProductDraft): Promise<string> {
    return this.productRepository.create({
      ...product,
      sku: product.sku.trim(),
      name: product.name.trim(),
      description: product.description?.trim() || null,
    })
  }
}
