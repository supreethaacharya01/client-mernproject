import React from 'react';
import './Hero.css';
import Fashion from '../../../../assets/Fashion.jpg'
import Kitchen from '../../../../assets/Kitchen.jpg'
import electronics from '../../../../assets/electronics.jpg';

export default function Hero() {
  return (
    <div className="hero hero-gradient">
      <div className="hero-content">
        <h1>Step into Style</h1>
        <p>Discover the latest fashion trends and accessories.</p>
        <button className="hero-btn">Shop Now</button>
      </div>
      <div className="hero-images">
        <img src={Fashion} alt="Fashion" className="floating Fashion" />
        <img src={Kitchen} alt="Kitchen" className="floating Kitchen" />
        <img src={electronics} alt="electronics" className="floating electronics" />
      </div>
    </div>
  );
}
