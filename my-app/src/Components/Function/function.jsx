import React from 'react';
import './function.css';
import sharkFunctionImg from '../../assets/shark-function-img.webp';

const Function = () => {
  return (
    <section className="function-section">
      <div className="function-container">
        <div className="function-image">
          <img src={sharkFunctionImg} alt="V2L Function" />
        </div>
        <div className="function-content">
          <h2 className="function-heading">V2L FUNCTION</h2>
          <p className="function-text">
            "Vehicle-to-Load" (V2L) capability. Vehicle's battery can be used as a power source for external devices.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Function;
