import React from 'react';
import './cards.css';
import img1 from '../../assets/shark-slider-img-1.webp';
import img2 from '../../assets/shark-slider-img-2.webp';
import img3 from '../../assets/shark-slider-img-3.webp';

const Cards = () => {
  return (
    <div className="cards-container">
      <h2 className="cards-heading">NEXT LEVEL CAPABILITY</h2>
      <div className="cards-wrapper">
        <div className="card">
          <img src={img1} alt="Shark 1" />
        </div>
        <div className="card">
          <img src={img2} alt="Shark 2" />
        </div>
        <div className="card">
          <img src={img3} alt="Shark 3" />
        </div>
      </div>
    </div>
  );
};

export default Cards;
