import stylesHome from '../homepage.module.css'
import type { Product as ProductType } from '../../types/product.ts'

interface ProductProps {
  product: ProductType
}

const Product = ({ product }: ProductProps) => {
  // Utility to format price (e.g., 1090 to 10.90)
  const formattedPrice = (product.priceCents / 100).toFixed(2)

  // Ensure rating is a whole number for the filename (4.5 -> 45)
  const ratingImageValue = product.rating.stars * 10

  return (
    <div className={stylesHome.productContainer}>
      <div className={stylesHome.productImageContainer}>
        <img
          className={stylesHome.productImage}
          src={`/${product.image}`}
          alt={product.name}
        />
      </div>

      <div className={stylesHome.productName}>{product.name}</div>

      <div className={stylesHome.productRatingContainer}>
        <img
          className={stylesHome.productRatingStars}
          src={`/images/ratings/rating-${ratingImageValue}.png`}
          alt={`${product.rating.stars} stars`}
        />
        <div className={stylesHome.productRatingCount}>{product.rating.count}</div>
      </div>

      <div className={stylesHome.productPrice}>${formattedPrice}</div>

      <div className={stylesHome.productQuantityContainer}>
        <select defaultValue="1">
          {[...Array(10)].map((_, i) => (
            <option
              key={i + 1}
              value={i + 1}
            >
              {i + 1}
            </option>
          ))}
        </select>
      </div>

      <div className={stylesHome.productSpacer} />

      <div className={stylesHome.addedToCart}>
        <img
          src="/images/icons/checkmark.png"
          alt="Added"
        />
        Added
      </div>

      <button className={stylesHome.addToCartButton}>Add to Cart</button>
    </div>
  )
}

export default Product
