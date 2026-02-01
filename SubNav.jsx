import React from 'react';

const SubNav = () => {
  const links = ["Gifts", "Picks for Resolutions", "Home Favourites", "Fashion Finds", "Registry"];
  
  return (
    <nav className="sub-nav">
      {links.map((link) => (
        <span key={link} className="nav-item">{link}</span>
      ))}
    </nav>
  );
};

export default SubNav;