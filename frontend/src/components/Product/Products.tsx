import stylesHome from '../homepage.module.css'
import type { Product as ProductType } from '../../types/product.ts'
import { products } from '../../data/product.ts'

const Products = () => {
  const allProducts = products.map((product: ProductType) => (
    <Product
      product={product}
      key={product.id}
    />
  ))

  return (
    <section>
      <div className={stylesHome.productsGrid}>{allProducts}</div>
    </section>
  )
}

export default Products
