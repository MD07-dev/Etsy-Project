import React from 'react';

const Footer = () => {
  return (
    <footer className="etsy-footer">
      <div className="footer-newsletter">
        <p>Yes! Send me exclusive offers, unique gift ideas, and personalised tips for shopping and selling on Etsy.</p>
        <div className="email-input-container">
          <input type="email" placeholder="Enter your email" />
          <button className="sub-btn">Subscribe</button>
        </div>
      </div>


      <div className="renewable-banner">
        <p>
          <span className="globe-icon">🌐</span> 
          <span className="underline-text">Etsy is powered by 100% renewable electricity.</span>
        </p>
      </div>

      <div className="footer-main-dark">
        <div className="footer-container-flex">
          

          <div className="footer-app-box-navy">
            <div className="orange-etsy-icon">Etsy</div>
            <button className="download-blue-btn">Download the Etsy App</button>
          </div>


          <div className="footer-links-grid">
            <div className="footer-col">
              <h3>Shop</h3>
              <ul>
                <li>Gift cards</li>
                <li>Etsy Registry</li>
                <li>Sitemap</li>
                <li>Etsy blog</li>
                <li>Etsy United Kingdom</li>
                <li>Etsy Germany</li>
                <li>Etsy Canada</li>
              </ul>
            </div>
            <div className="footer-col">
              <h3>Sell</h3>
              <ul>
                <li>Sell on Etsy</li>
                <li>Teams</li>
                <li>Forums</li>
                <li>Affiliates & Creators</li>
              </ul>
            </div>
            <div className="footer-col">
              <h3>About</h3>
              <ul>
                <li>Etsy, Inc.</li>
                <li>Policies</li>
                <li>Investors</li>
                <li>Careers</li>
                <li>Press</li>
                <li>Impact</li>
                <li>Legal imprint</li>
              </ul>
            </div>
            <div className="footer-col">
              <h3>Help</h3>
              <ul>
                <li>Help Centre</li>
                <li>Privacy settings</li>
                <div className="footer-social-icons">
                  <span>📷</span> <span>📘</span> <span>📌</span> <span>📺</span>
                </div>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom-black">
        <div className="bottom-inner">
          <div className="locale-info">🌍 Saudi Arabia | English (UK) | $ (USD)</div>
          <div className="legal-info">
            <span>© 2026 Etsy, Inc.</span>
            <a href="#">Terms of Use</a>
            <a href="#">Privacy</a>
            <a href="#">Interest-based ads</a>
            <a href="#">Local Shops</a>
            <a href="#">Regions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;