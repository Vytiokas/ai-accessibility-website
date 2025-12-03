import { useState } from 'react'

function ShopPage() {
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)

  const products = [
    {
      id: 1,
      name: 'Kelionės pagalvė',
      price: 24.99,
      image: '/images/products/pillow.jpg',
      description: 'Ergonomiška kelionės pagalvė su atminties putomis. Idealiai palaiko kaklą ilgose kelionėse.',
      accessible: true
    },
    {
      id: 2,
      name: 'Termo gertuvė',
      price: 19.99,
      image: '/images/products/bottle.jpg',
      description: 'Nerūdijančio plieno gertuvė, išlaiko temperatūrą iki 24 valandų. 500ml talpa.',
      accessible: true
    },
    {
      id: 3,
      name: 'Kelionės krepšys',
      price: 49.99,
      image: '/images/products/backpack.jpg',
      description: 'Lengvas ir patogus krepšys su daug kišenių. Atsparus vandeniui, 30L talpa.',
      accessible: true
    },
    {
      id: 4,
      name: 'Akių kaukė miegui',
      price: 12.99,
      image: '/images/products/sleep-mask.jpg',
      description: 'Minkšta akių kaukė su ausų kištukais. Puikiai blokuoja šviesą ir garsą.',
      accessible: true
    },
    {
      id: 5,
      name: 'Kelionės adapteris',
      price: 15.99,
      image: '/images/products/adapter.jpg',
      description: 'Universalus adapteris su 4 USB portais. Tinka 150+ šalių lizdams.',
      accessible: true
    },
    {
      id: 6,
      name: 'Piniginė su RFID apsauga',
      price: 29.99,
      image: '/images/products/wallet.jpg',
      description: 'Apsaugo nuo kortelių nuskaitymo. Kompaktiška, talpina iki 12 kortelių.',
      accessible: true
    }
  ]

  const addToCart = (product) => {
    setCart([...cart, product])
    
    // Announce to screen readers
    const announcement = document.createElement('div')
    announcement.setAttribute('role', 'status')
    announcement.setAttribute('aria-live', 'polite')
    announcement.textContent = `${product.name} pridėta į krepšelį`
    document.body.appendChild(announcement)
    setTimeout(() => document.body.removeChild(announcement), 2000)
  }

  const removeFromCart = (index) => {
    const newCart = [...cart]
    newCart.splice(index, 1)
    setCart(newCart)
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price, 0).toFixed(2)
  }

  const handleCheckout = () => {
    alert(`Užsakymas patvirtintas! Suma: €${getTotalPrice()}`)
    setCart([])
    setCartOpen(false)
  }

  return (
    <div className="shop-page">
      <div className="shop-header">
        <h1>Kelionių reikmenys</h1>
        <p>Profesionalūs kelionių aksesuarai su prieinamumo garantija</p>
        {cart.length > 0 && (
          <button 
            className="cart-badge" 
            onClick={() => setCartOpen(true)}
            aria-live="polite"
            aria-label={`Krepšelis: ${cart.length} prekės`}
          >
            🛒 Krepšelis: {cart.length}
          </button>
        )}
      </div>

      <div className="products-grid">
        {products.map(product => (
          <article key={product.id} className="product-card">
            <div className="product-image-container">
              <img 
                src={product.image} 
                alt={product.name}
                className="product-image"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextSibling.style.display = 'flex'
                }}
              />
              <div className="product-emoji" style={{ display: 'none' }}>
                IMG
              </div>
            </div>
            <h3>{product.name}</h3>
            <p className="product-description">{product.description}</p>
            {product.accessible && (
              <span className="accessible-badge" aria-label="Pritaikyta neįgaliesiems">
                Pritaikyta
              </span>
            )}
            <div className="product-footer">
              <span className="product-price" aria-label={`Kaina ${product.price} eurų`}>
                €{product.price}
              </span>
              <button
                onClick={() => addToCart(product)}
                className="add-to-cart-btn"
                aria-label={`Pridėti ${product.name} į krepšelį`}
              >
                Į krepšelį
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Cart Modal */}
      {cartOpen && (
        <div className="cart-modal-overlay" onClick={() => setCartOpen(false)}>
          <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cart-modal-header">
              <h2>Jūsų krepšelis</h2>
              <button 
                className="cart-modal-close"
                onClick={() => setCartOpen(false)}
                aria-label="Uždaryti krepšelį"
              >
                ✕
              </button>
            </div>

            <div className="cart-modal-content">
              {cart.length === 0 ? (
                <p className="cart-empty">Krepšelis tuščias</p>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map((item, index) => (
                      <div key={index} className="cart-item">
                        <div className="cart-item-info">
                          <h4>{item.name}</h4>
                          <p className="cart-item-price">€{item.price}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(index)}
                          className="cart-item-remove"
                          aria-label={`Pašalinti ${item.name}`}
                        >
                          🗑️
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="cart-total">
                    <span>Viso:</span>
                    <span className="cart-total-price">€{getTotalPrice()}</span>
                  </div>

                  <button 
                    className="checkout-btn"
                    onClick={handleCheckout}
                  >
                    Pirkti
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ShopPage
