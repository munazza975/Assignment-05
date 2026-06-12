import React from 'react';
import './image.css';
import leftImage from '../../assets/exterior-shark-02-left.webp';
import rightImage from '../../assets/exterior-shark-03-right.webp';

const Image2 = () => {
  return (
    <section className="shark-section">
      <div className="shark-images">
        <img src={leftImage} alt="BYD Shark Exterior Left" className="shark-image" />
        <img src={rightImage} alt="BYD Shark Exterior Right" className="shark-image" />
      </div>
      <h2 className="shark-title">ADVENTURE INSIDE OUT!</h2>
    </section>
  );
};

export default Image2;
