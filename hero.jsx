import React, { useState } from 'react';
import Card from './card';

const Hero = ({ title, products = [] }) => {
  const [startIndex, setStartIndex] = useState(0);

  // If there are no products, return null so the section is invisible
  if (!products || products.length === 0) {
    return null;
  }

  const nextSlide = () => {
    if (startIndex + 5 < products.length) {
      setStartIndex(startIndex + 1);
    }
  };

  const prevSlide = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  return (
    <section className="hero-container">
      <div className="hero-top">
        <h2 className="hero-title">{title}</h2>
        <div className="button-group">
          <button className="circle-btn" onClick={prevSlide}>{"<"}</button>
          <button className="circle-btn" onClick={nextSlide}>{">"}</button>
        </div>
      </div>

      <div className="product-grid">
        {products.slice(startIndex, startIndex + 5).map((item, index) => (
          <Card 
            key={item.id || index}
            title={item.title} 
            price={item.price} 
            image={item.image} 
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;