import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import { Trash2 } from 'lucide-react';

const CartItem = ({ onNavigate }) => {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.cost * item.quantity), 0);
  };

  const handleIncrease = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleDelete = (name) => {
    dispatch(removeItem(name));
  };

  const handleCheckout = () => {
    alert("Checkout functionality coming soon!");
  };

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Your Shopping Cart</h2>
        <p>{cartItems.length} items in your cart</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is currently empty.</p>
          <button className="continue-btn" onClick={() => onNavigate('products')}>
            Start Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item, index) => (
              <div key={index} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-price">${item.cost} each</p>
                  <div className="cart-item-actions">
                    <button className="qty-btn" onClick={() => handleDecrease(item)}>-</button>
                    <span className="item-qty">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => handleIncrease(item)}>+</button>
                  </div>
                </div>
                <div className="item-total">
                  ${item.cost * item.quantity}
                </div>
                <button className="delete-btn" onClick={() => handleDelete(item.name)}>
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="cart-total-amt">
              Total: ${calculateTotal()}
            </div>
            <div className="cart-actions">
              <button className="continue-btn" onClick={() => onNavigate('products')}>
                Continue Shopping
              </button>
              <button className="checkout-btn" onClick={handleCheckout}>
                Checkout (Coming Soon)
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartItem;
