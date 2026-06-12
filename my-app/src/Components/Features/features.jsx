import React from 'react';
import './features.css';
import feature01 from '../../assets/feature-01.webp';
import feature02 from '../../assets/feature-02.webp';
import feature03 from '../../assets/feature-03.webp';
import feature04 from '../../assets/feature-04.webp';

const Features = () => {
  return (
    <section className="features">
      <h2 className="features-heading">ADVANCED TECHNICAL ASSEMBLY</h2>
      <div className="features-grid">
        <img src={feature01} alt="Feature 1" className="feature-image" />
        <img src={feature02} alt="Feature 2" className="feature-image" />
        <img src={feature03} alt="Feature 3" className="feature-image" />
        <img src={feature04} alt="Feature 4" className="feature-image" />
      </div>
    </section>
  );
};

export default Features;
