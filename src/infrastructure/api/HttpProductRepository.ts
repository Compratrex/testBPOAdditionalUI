import type { ProductRepository } from '@/application/ports/ProductRepository'
import type { PagedResult } from '@/application/ports/PagedResult'
import type { Product, ProductDraft } from '@/domain/products/Product'
import type { FetchHttpClient } from '../http/FetchHttpClient'

interface CreatedIdDto {
  readonly id: string
}

export class HttpProductRepository implements ProductRepository {
  private readonly httpClient: FetchHttpClient

  constructor(httpClient: FetchHttpClient) {
    this.httpClient = httpClient
  }

  list(onlyAvailable: boolean, page: number, pageSize: number): Promise<PagedResult<Product>> {
    const searchParams = new URLSearchParams({
      onlyAvailable: String(onlyAvailable),
      page: String(page),
      pageSize: String(pageSize),
    })

    return this.httpClient.get<PagedResult<Product>>(`/api/products?${searchParams}`)
  }

  async create(product: ProductDraft): Promise<string> {
    const response = await this.httpClient.post<CreatedIdDto>('/api/products', product)

    return response.id
  }

  update(product: Product): Promise<void> {
    return this.httpClient.put(`/api/products/${product.id}`, {
      sku: product.sku,
      name: product.name,
      description: product.description,
      price: product.price,
      isAvailable: product.isAvailable,
      version: product.version,
    })
  }

  delete(productId: string): Promise<void> {
    return this.httpClient.delete(`/api/products/${productId}`)
  }
}
