export interface ProductRating {
  stars: number
  count: number
}

export interface Product {
  id: string
  image: string
  name: string
  rating: ProductRating
  priceCents: number
  keywords: string[]
  price?: string
}
