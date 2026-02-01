import React from 'react';
const Header = ({ onNavigate, cartCount }) => {
  return (
    <div className="header-container">
      <div className="logo" onClick={() => onNavigate('home')} style={{ cursor: 'pointer' }}>
        Etsy
      </div>
      
      <div className="search-container">
        <input type="text" className="search-input" placeholder="Search for anything" />
        <button className="orange-search-btn">
          <img src="/search.png" style={{ width: '20px', filter: 'invert(1)' }} alt="search"/>
        </button>
      </div>

      <div className="header-icons">
        <span className="nav-link" onClick={() => onNavigate('product')} style={{ marginRight: '15px', cursor: 'pointer' }}>
          Men's Clothing
        </span>

        <span className="sign-in-text" onClick={() => onNavigate('auth')} style={{ cursor: 'pointer' }}>
          Sign in
        </span>
        
        <img src="/favourite.png" alt="Favorites" className="header-icon-img" />
        <img src="/gift (1).png" alt="Gifts" className="header-icon-img" />

        <div className="cart-wrapper" onClick={() => onNavigate('cart')} style={{ cursor: 'pointer', position: 'relative' }}>
          <img 
            src="/shopping-bag (1).png" 
            alt="Cart" 
            className="header-icon-img" 
          />
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;