import React from 'react';
import './image.css';
import shark01 from '../../assets/interior-shark-01.webp';
import shark02 from '../../assets/interior-shark-02-left.webp';
import shark03 from '../../assets/interior-shark-03-right.webp';

const Image3 = () => {
  return (
    <section className="image3-section">
      <div className="image3-top">
        <img src={shark01} alt="Interior Shark 01" />
      </div>
      <div className="image3-bottom">
        <div className="image3-left">
          <img src={shark02} alt="Interior Shark 02" />
        </div>
        <div className="image3-right">
          <img src={shark03} alt="Interior Shark 03" />
        </div>
      </div>
    </section>
  );
};

export default Image3;
