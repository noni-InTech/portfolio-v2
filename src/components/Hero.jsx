import pfpImage from '../assets/pfp.png';
import arrow from '../assets/arrow.svg';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
 
        <div className="hero-visual">
        <img className="hero-image" src={pfpImage} alt="Chinonso profile" />
      </div>
      <div className="text-block">
        <h1 className="hero-title">
          Script Writer
        </h1>
        <h1 className="hero-title">
          Software developer
        </h1>
        </div>
        <div className="hero-actions">
          <a href="#work" className="btn-primary">Latest Work</a>
          <img src={arrow} alt="Arrow" className='arrow'/>
          </div>
      </div>

    </section>
  );
}