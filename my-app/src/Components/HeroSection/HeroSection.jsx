import heroImg from "../../assets/exterior-shark-01.webp";
import "./hero.css";

const stats = [
  { value: "UP TO 800 KM", label: "COMBINED RANGE" },
  { value: "0–100 KM/H", label: "IN 5.7 SEC" },
  { value: "436 HP", label: "POWER" },
];

export default function HeroSection() {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroImg})` }}>
      <div className="hero-overlay" />
      <div className="hero-stats">
        {stats.map((s) => (
          <div key={s.label} className="hero-stat">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
