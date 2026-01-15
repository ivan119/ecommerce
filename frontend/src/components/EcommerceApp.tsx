import stylesHome from './homepage.module.css'
import './global.css'
const EcommerceApp: React.FC = () => {
  return (
    <div className="global">
      <h1>Ecommerce App</h1>
      <Header />
      <main className={stylesHome.homePage}>
        <Products/>
      </main>
    </div>
  )
}

export default EcommerceApp
