import { useState } from 'react'

function ShopPage() {
  const [cart, setCart] = useState([])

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

  return (
    <div className="shop-page">
      <div className="shop-header">
        <h1>Kelionių reikmenys</h1>
        <p>Profesionalūs kelionių aksesuarai su prieinamumo garantija</p>
        {cart.length > 0 && (
          <div className="cart-badge" aria-live="polite">
            Krepšelis: {cart.length}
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
    </div>
  )
}

export default ShopPage
