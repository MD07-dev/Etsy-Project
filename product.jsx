import React, { useState } from 'react';
const Product = ({ apiItems, onAddToCart }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const manualProducts = [
    { id: 101, title: "Mens Linen Pants - Black...", price: "86.50", reviews: "27.4k", store: "MagicLinen", image: "images/il_510x680.4275857322_hbuy.webp" },
    { id: 102, title: "Men's Pajama Set Linen", price: "204.67", reviews: "5k", store: "WoolHouseESHOP", image: "images/il_510x680.4434126827_6jpk.webp" },
    { id: 103, title: "Terrocota Wool Sweater ", price: "202.19", reviews: "5k", store: "WoolHouseESHOP", image: "images/il_510x680.4716394747_8oap.webp" },
    { id: 104, title: "Mens Linen fit cargo pants navy...", price: "57.03", reviews: "63", store: "AlaeStudio", image: "images/il_510x680.4904422447_hhpe.webp" },
    { id: 105, title: "Elegant Linen Wedding Suit beige...", price: "296.46", reviews: "574", store: "KnotoWear", image: "images/il_510x680.4935472817_crnh.webp" },
    { id: 106, title: "Men’s linen shirt, long sleeve...", price: "148.85", reviews: "10.5k", store: "LoveAndConfuse", image: "images/il_510x680.6096276193_32ww.avif" },
    { id: 107, title: "Handmade Wool Cardigan", price: "115.00", reviews: "210", store: "KnitMasters", image: "images/il_510x680.7320313634_dbnm.webp" },
    { id: 108, title: "Vintage Carhartt Jacket", price: "45.00", reviews: "1.1k", store: "UrbanMens", image: "images/il_510x680.7538661519_371d.webp" },
    { id: 109, title: "Organic Cotton Shirt", price: "320.00", reviews: "88", store: "RetroLeathers", image: "images/il_510x680.7088180318_mtny.webp" },
    { id: 110, title: "Retro Polo Tee Shirt 80s-90s...", price: "62.00", reviews: "450", store: "VintageWear", image: "images/il_510x680.3608308189_gs9i.webp" }
  ];

  const displayProducts = apiItems && apiItems.length > 0 ? apiItems : manualProducts;

  if (selectedProduct) {
    return (
      <div className="product-detail-view">
        <button className="back-btn" onClick={() => setSelectedProduct(null)}>← Back to grid</button>
        <div className="detail-content">
          <img src={selectedProduct.image} alt="" className="detail-img" />
          <div className="detail-text">
            <p className="detail-store">{selectedProduct.store || "Etsy Selection"}</p>
            <h1>{selectedProduct.title}</h1>
            <h2 className="detail-price">USD {selectedProduct.price}</h2>
            
  
            <button 
              className="add-to-cart-btn" 
              onClick={() => onAddToCart(selectedProduct)}
            >
              Add to basket
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-page">
      <div className="picks-header">
        <h2>Etsy's Picks</h2>
        <button className="see-more-pill">See more</button>
      </div>
      <div className="product-grid-6">
        {displayProducts.map(product => (
          <div key={product.id} className="product-card-dainty" onClick={() => setSelectedProduct(product)}>
            <div className="image-wrapper">
              <img src={product.image} alt={product.title} />
            </div>
            <div className="product-info">
              <p className="p-title">{product.title}</p>
              <p className="p-stars">★★★★★ <span className="p-revs">({product.reviews || 'New'})</span></p>
              <p className="p-price"><strong>USD {product.price}</strong></p>
              <p className="p-delivery">Free delivery</p>
              <p className="p-store-link">{product.store || "Etsy Shop"}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;