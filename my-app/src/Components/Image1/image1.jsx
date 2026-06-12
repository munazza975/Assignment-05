import sharkImage from '../../assets/byd-shark-angle.webp';
import './image1.css';

function Image1() {
  return (
    <section className="image1-section">
      <h2 className="image1-heading">
        PAKISTAN'S BIGGEST PICKUP TRUCK WITH PHEV TECHNOLOGY
      </h2>
      <img src={sharkImage} alt="BYD Shark" className="image1-img" />
    </section>
  );
}

export default Image1;
