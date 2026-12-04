/**
 * Provider boundary for future official supplier integrations.
 * Implementations must live on a trusted server, never in browser code.
 */

export type ProviderPriceRequest = {
  brandId: string
  outletId: string
  productId: string
  variantIds: string[]
  quantity: number
}

export type ProviderPriceResponse = {
  provider: string
  providerReference: string
  currency: 'IDR'
  costPrice: number
  voucherDiscount: number
  voucherFee: number
  serviceFee: number
  available: boolean
  quotedAt: string
  expiresAt: string
}

export interface PricingProvider {
  readonly name: string
  getPrice(request: ProviderPriceRequest): Promise<ProviderPriceResponse>
}

/**
 * Do not implement scraping or reverse-engineer private mobile-app endpoints.
 * Connect only to a documented API with permission from the provider.
 */
