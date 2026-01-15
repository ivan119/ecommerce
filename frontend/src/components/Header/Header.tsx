import stylesHeader from '../Header/header.module.css'

export const Header = () => {
  return (
    <header className={stylesHeader.header}>
      <div className={stylesHeader.leftSection}>
        <a
          href="/"
          className={stylesHeader.headerLink}
        >
          <img
            className={stylesHeader.logo}
            src="/images/logo-white.png"
            alt="Logo"
          />
          <img
            className={stylesHeader.mobileLogo}
            src="/images/mobile-logo-white.png"
            alt="Mobile logo"
          />
        </a>
      </div>

      <div className={stylesHeader.middleSection}>
        <input
          className={stylesHeader.searchBar}
          type="text"
          placeholder="Search"
        />
        <button className={stylesHeader.searchButton}>
          <img
            className={stylesHeader.searchIcon}
            src="/images/icons/search-icon.png"
            alt="Search"
          />
        </button>
      </div>

      <div className={stylesHeader.rightSection}>
        <a
          href="/orders"
          className={stylesHeader.ordersLink}
        >
          <span className={stylesHeader.ordersText}>Orders</span>
        </a>

        <a
          href="/checkout"
          className={stylesHeader.cartLink}
        >
          <img
            className={stylesHeader.cartIcon}
            src="/images/icons/cart-icon.png"
            alt="Cart"
          />
          <div className={stylesHeader.cartQuantity}>3</div>
          <div className={stylesHeader.cartText}>Cart</div>
        </a>
      </div>
    </header>
  )
}