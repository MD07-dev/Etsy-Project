import React, { useState, useEffect } from 'react';
import './style.css';
import Header from './header';
import SubNav from './SubNav';
import Hero from './hero';
import Product from './product';
import Auth from './Auth';
import Cart from './Cart';
import Footer from './Footer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cartItems, setCartItems] = useState([]);

  const [apiProducts, setApiProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('https://fakestoreapi.com/products/category/men\'s%20clothing')
      .then((res) => res.json())
      .then((data) => {
        setApiProducts(data);
        setLoading(false);
      })
      .catch((err) => console.error("API Error:", err));
  }, []);

  const addToCart = (product) => {
    setCartItems(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setCurrentPage('cart');
  };

  const earJewelry = [
    { id: 1, title: "14K Gold Clover Necklace", price: "168.00", image: "/il_300x300.7167314760_54um.avif" },
    { id: 2, title: "Diamond Earrings", price: "66.71", image: "/il_300x300.7497520218_my2s.avif" },
    { id: 3, title: "14k Solid Gold Beaded", price: "41.14", image: "/il_600x600.6551693516_iiy4.avif" },
    { id: 4, title: "Pearl Bracelet", price: "114.85", image: "/il_600x600.5789918344_64wb.avif" },
    { id: 5, title: "Chain Earrings", price: "96.94", image: "/il_300x300.7167314760_54um.avif" }
  ];

  const necklaces = [
    { id: 6, title: "North Star Necklace", price: "52.54", image: "/il_300x300.7497520218_my2s.avif" },
    { id: 7, title: "Carabiner Necklace", price: "37.88", image: "/il_600x600.6551693516_iiy4.avif" },
    { id: 8, title: "Gold Heart Locket", price: "89.00", image: "/il_600x600.5789918344_64wb.avif" },
    { id: 9, title: "Custom Initials Necklace", price: "120.00", image: "/il_300x300.7167314760_54um.avif" },
    { id: 10, title: "Pearl Necklace", price: "45.00", image: "/il_300x300.7497520218_my2s.avif" }
  ];

  return (
    <div className="app-container">
      <Header onNavigate={setCurrentPage} cartCount={cartItems.length} />
      <SubNav />

      <main>
        {currentPage === 'home' && (
          <>
            <Hero title="Dainty Ear Jewelry" products={earJewelry} />
            <Hero title="Best Selling Necklaces" products={necklaces} />
          </>
        )}
        {currentPage === 'product' && (
          loading ? <h2>Loading items from API...</h2> : <Product apiItems={apiProducts} onAddToCart={addToCart} />
        )}
        
        {currentPage === 'auth' && <Auth />}
        {currentPage === 'cart' && <Cart cartItems={cartItems} setCartItems={setCartItems} />}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;