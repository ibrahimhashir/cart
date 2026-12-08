
import React, { useState } from 'react'

const Cart = () => {

  const [quantity, setQuantity] = useState(0)

  const price = 5000

  const addToCart = () => {
    if (quantity < 10) {
      setQuantity(quantity + 1)
    }
  }

  const removeFromCart = () => {
    if (quantity > 0) {
      setQuantity(quantity - 1)
    }
  }

  return (
    <div className="cart-container">

      <h1>My Shopping Cart </h1>

      <div className="product">
        <div>
          <h3>Classic Sneakers</h3>
          <p>₦{price.toLocaleString()} each</p>
        </div>

        <div className="quantity">
          <button onClick={removeFromCart} disabled={quantity === 0}>
            -
          </button>

          <span>{quantity}</span>

          <button onClick={addToCart} disabled={quantity === 10}>
            +
          </button>
        </div>
      </div>

      <div className="total">
        <h3>Total Items: {quantity}</h3>
        <h2>₦{(quantity * price).toLocaleString()}</h2>
      </div>

      <p className="limit">Minimum: 0 | Maximum: 10 items</p>

    </div>
  )
}

export default Cart
