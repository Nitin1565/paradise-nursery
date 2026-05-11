import React, { useState } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import CartItem from './CartItem';
import { useSelector } from 'react-redux';
import { ShoppingCart, Leaf } from 'lucide-react';

function App() {
  const [view, setView] = useState('landing'); // 'landing', 'products', 'cart'
  const cartItems = useSelector(state => state.cart.items);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  const navigateTo = (newView) => {
    setView(newView);
    window.scrollTo(0, 0);
  };

  const renderNavbar = () => (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => navigateTo('landing')}>
        <Leaf size={32} />
        <h2>Paradise Nursery</h2>
      </div>
      <div className="navbar-links">
        <a className="nav-link" onClick={() => navigateTo('landing')}>Home</a>
        <a className="nav-link" onClick={() => navigateTo('products')}>Plants</a>
        <div className="cart-icon-container" onClick={() => navigateTo('cart')}>
          <ShoppingCart size={28} />
          {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
        </div>
      </div>
    </nav>
  );

  if (view === 'landing') {
    return (
      <div className="landing-page">
        {/* Simple header for landing page */}
        <div style={{ position: 'absolute', top: '2rem', right: '4rem' }}>
          <div className="cart-icon-container" onClick={() => navigateTo('cart')} style={{ background: 'rgba(0,0,0,0.5)' }}>
            <ShoppingCart size={32} color="white" />
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </div>
        </div>
        
        <div className="landing-content">
          <h1 className="landing-title">Paradise Nursery</h1>
          <p className="landing-subtitle">
            Breathe life into your space. Discover our exquisite collection of houseplants, 
            carefully nurtured to bring the beauty of nature right into your home.
          </p>
          <button className="get-started-btn" onClick={() => navigateTo('products')}>
            Get Started
          </button>
          
          <div style={{ marginTop: '4rem', width: '100%' }}>
             <AboutUs />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {renderNavbar()}
      {view === 'products' && <ProductList onNavigate={navigateTo} />}
      {view === 'cart' && <CartItem onNavigate={navigateTo} />}
    </div>
  );
}

export default App;
