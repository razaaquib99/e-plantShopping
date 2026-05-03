import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';

const CartItem = () => {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const calculateTotalAmount = () => {
    return cartItems.reduce((total, item) => total + item.cost * item.quantity, 0).toFixed(2);
  };

  const calculateItemTotal = (item) => {
    return (item.cost * item.quantity).toFixed(2);
  };

  return (
    <>
      <Navbar />
      <div className="cart-container">
        <h2 className="cart-header">Your Shopping Cart</h2>
        
        {cartItems.length === 0 ? (
          <p style={{ textAlign: 'center', fontSize: '1.2rem', marginTop: '2rem' }}>Your cart is empty.</p>
        ) : (
          <div>
            {cartItems.map(item => (
              <div key={item.name} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">${item.cost.toFixed(2)}</div>
                  <div className="cart-item-actions">
                    <button className="qty-btn" onClick={() => handleDecrement(item)}>-</button>
                    <span className="qty-display">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => handleIncrement(item)}>+</button>
                    <button className="delete-btn" onClick={() => handleRemove(item)}>Delete</button>
                  </div>
                </div>
                <div className="cart-item-total">
                  Total: ${calculateItemTotal(item)}
                </div>
              </div>
            ))}

            <div className="cart-summary">
              <div className="cart-total-amount">
                Total Cart Amount: ${calculateTotalAmount()}
              </div>
              <div className="cart-actions">
                <Link to="/plants" className="continue-btn">Continue Shopping</Link>
                <button 
                  className="checkout-btn" 
                  onClick={() => alert('Checkout functionality is coming soon!')}
                >
                  Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartItem;
