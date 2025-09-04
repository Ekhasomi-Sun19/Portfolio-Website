import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../styles/HeroSection.css';

function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [animationComplete, setAnimationComplete] = useState(false);
  
  const backgroundImages = [
    '/iCyberpathX/images/soccer.jpg',
    '/iCyberpathX/images/soccer1.jpg',
    '/iCyberpathX/images/soccer2.jpg',
    '/iCyberpathX/images/soccer3.jpg',
    '/iCyberpathX/images/soccer4.jpg',
    '/iCyberpathX/images/soccer5.jpg',
  ];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 8000);
    
    setTimeout(() => {
      setAnimationComplete(true);
    }, 1500);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section">
      <div className="hero-background">
        {backgroundImages.map((image, index) => (
          <div 
            key={index}
            className={`hero-background-image ${index === currentImageIndex ? 'active' : ''}`}
            style={{ backgroundImage: `url(${image})` }}
          ></div>
        ))}
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span 
              className="animated-text" 
              style={{ 
                color: '#ffffff'
              }}
            >
              {animationComplete ? "Become a" : ""}
            </span> <br />
            <span className="static-text">Cybersecurity Expert!</span>
          </h1>
          
          <p className="hero-description">
            Node.js® is a free, open-source, cross-platform JavaScript runtime environment that lets
            developers create servers, web apps, command line tools and scripts.
          </p>
          
          <div className="hero-buttons">
            <Link 
              to="/registration" 
              style={{
                backgroundColor: '#B38A58', // Changed to bronze
                color: '#ffffff',
                padding: '0.75rem 1.5rem',
                borderRadius: '4px',
                fontWeight: '500',
                textDecoration: 'none',
                display: 'inline-block',
                cursor: 'pointer'
              }}
            >
              Join Now
            </Link>
            <Link to="/agent-profile" className="btn-secondary">
              FIFA AGENT →
            </Link>
            <span className="version-note">John Okungbowa</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection








