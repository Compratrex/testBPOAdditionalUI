import type { ProductRepository } from '../ports/ProductRepository'

export class DeleteProductUseCase {
  private readonly productRepository: ProductRepository

  constructor(productRepository: ProductRepository) {
    this.productRepository = productRepository
  }

  execute(productId: string): Promise<void> {
    return this.productRepository.delete(productId)
  }
}
