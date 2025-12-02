import { useState } from 'react'

function ShopPage() {
  const [cart, setCart] = useState([])

  const products = [
    {
      id: 1,
      name: 'Kelionės pagalvė',
      price: 24.99,
      image: '/images/products/pillow.jpg',
      emoji: '🛏️',
      description: 'Ergonomiška kelionės pagalvė su atminties putomis',
      accessible: true
    },
    {
      id: 2,
      name: 'Termo gertuvė',
      price: 19.99,
      image: '/images/products/bottle.jpg',
      emoji: '🍶',
      description: 'Nerūdijančio plieno gertuvė, laiko temperatūrą 24h',
      accessible: true
    },
    {
      id: 3,
      name: 'Kelionės krepšys',
      price: 49.99,
      image: '/images/products/backpack.jpg',
      emoji: '🎒',
      description: 'Lengvas ir patogus krepšys su daug kišenių',
      accessible: true
    },
    {
      id: 4,
      name: 'Akių kaukė miegui',
      price: 12.99,
      image: '/images/products/sleep-mask.jpg',
      emoji: '😴',
      description: 'Minkšta akių kaukė su ausų kištukais',
      accessible: true
    },
    {
      id: 5,
      name: 'Kelionės adapteris',
      price: 15.99,
      image: '/images/products/adapter.jpg',
      emoji: '🔌',
      description: 'Universalus adapteris su USB portais',
      accessible: true
    },
    {
      id: 6,
      name: 'Piniginė su RFID apsauga',
      price: 29.99,
      image: '/images/products/wallet.jpg',
      emoji: '👛',
      description: 'Apsaugo nuo kortelių nuskaitymo',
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

  return (
    <div className="shop-page">
      <div className="shop-header">
        <h1>Kelionių reikmenys</h1>
        <p>Pritaikyta neįgaliesiems keleiviams</p>
        {cart.length > 0 && (
          <div className="cart-badge" aria-live="polite">
            🛒 Krepšelis: {cart.length}
          </div>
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
                  e.target.nextSibling.style.display = 'block'
                }}
              />
              <div className="product-emoji" style={{ display: 'none' }}>
                {product.emoji}
              </div>
            </div>
            <h3>{product.name}</h3>
            <p className="product-description">{product.description}</p>
            {product.accessible && (
              <span className="accessible-badge" aria-label="Pritaikyta neįgaliesiems">
                ♿ Pritaikyta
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
    </div>
  )
}

export default ShopPage
