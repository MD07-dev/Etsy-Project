import React from 'react';

const Card = ({ title, price, image }) => {
  return (
    <div className="card">
      <div className="image-container">
        {/* This looks for the image file in your root folder */}
        <img src={image} alt={title} className="card-img" />
      </div>
      <div className="card-info">
        <p className="card-title">{title}</p>
        <p className="card-price"><strong>${price}</strong></p>
      </div>
    </div>
  );
};

export default Card;