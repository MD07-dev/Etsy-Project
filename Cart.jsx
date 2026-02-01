import React from 'react';

const Cart = ({ cartItems, setCartItems }) => {
  const handleQuantity = (id, change) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + change;
        return { ...item, quantity: newQty > 0 ? newQty : 1 };
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (parseFloat(item.price) * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <div className="cart-container empty-cart">
        <h2>Your basket is empty.</h2>
        <p>Discover something unique to fill it up!</p>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1 className="cart-title">{cartItems.length} item(s) in your basket</h1>
      <div className="cart-layout">

        <div className="cart-items-column">
          {cartItems.map(item => (
            <div key={item.id} className="cart-row">
              <img src={item.image} alt={item.title} className="cart-thumb" />
              <div className="cart-item-details">
                <h3 className="item-name">{item.title}</h3>
                <button onClick={() => removeItem(item.id)} className="text-btn">Remove</button>
              </div>
              <div className="quantity-box">
                <button className="qty-btn" onClick={() => handleQuantity(item.id, -1)}>−</button>
                <span className="qty-num">{item.quantity}</span>
                <button className="qty-btn" onClick={() => handleQuantity(item.id, 1)}>+</button>
              </div>
              <div className="price-display">
                <p className="item-total-price">USD {(item.price * item.quantity).toFixed(2)}</p>
                {item.quantity > 1 && <small className="unit-price">(USD {item.price} each)</small>}
              </div>
            </div>
          ))}
        </div>
        <div className="cart-checkout-box">
          <h3>How you'll pay</h3>
          <div className="summary-line">
            <span>Item(s) total</span>
            <span>USD {subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-line delivery">
            <span>Delivery</span>
            <span className="free-text">FREE</span>
          </div>
          <hr />
          <div className="summary-line total">
            <strong>Total ({cartItems.length} items)</strong>
            <strong>USD {subtotal.toFixed(2)}</strong>
          </div>
          <button className="black-checkout-btn">Proceed to checkout</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;