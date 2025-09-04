import React, { useState, useEffect } from 'react';
import '../styles/FootballScouts.css';

function FootballScouts() {
  const [activeScout, setActiveScout] = useState(0);
  
  const scouts = [
    {
      name: "Carlos Rodriguez",
      image: "/iCyberpathX/images/FootballScout.jpg",
      description: "Carlos Rodriguez is our lead scout for South America with over 15 years of experience discovering top talent across Brazil, Argentina, and Colombia. His exceptional eye for technical ability and tactical understanding has led to the discovery of numerous players who have gone on to successful careers in European leagues."
    },
    {
      name: "Marcus Thompson",
      image: "/iCyberpathX/images/FootballScout1.jpeg",
      description: "Marcus Thompson specializes in identifying promising young talent across Africa and Europe. With a background in youth development and professional coaching, Marcus has a unique ability to spot not just current ability, but long-term potential. His network of contacts spans across major football academies in Ghana, Nigeria, and Senegal."
    }
  ];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveScout(prev => (prev === 0 ? 1 : 0));
    }, 8000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <section className="football-scouts-section">
      <div className="football-scouts-container">
        <h2 className="section-title">Football Scouts</h2>
        
        <div className="scouts-content">
          <div className="scouts-images">
            {scouts.map((scout, index) => (
              <div 
                key={index} 
                className={`scout-image-container ${index === activeScout ? 'active' : ''}`}
              >
                <img 
                  src={scout.image} 
                  alt={`Football Scout ${scout.name}`} 
                  className="scout-image"
                />
                <div className="image-overlay"></div>
              </div>
            ))}
            
            <div className="scout-indicators">
              {scouts.map((_, index) => (
                <button 
                  key={index} 
                  className={`indicator ${index === activeScout ? 'active' : ''}`}
                  onClick={() => setActiveScout(index)}
                ></button>
              ))}
            </div>
          </div>
          
          <div className="scouts-info">
            {scouts.map((scout, index) => (
              <div 
                key={index} 
                className={`scout-info-content ${index === activeScout ? 'active' : ''}`}
              >
                <h3 className="scout-name">{scout.name}</h3>
                <p className="scout-description">{scout.description}</p>
                <div className="scout-credentials">
                  <span className="credential">FIFA Certified</span>
                  <span className="credential">International Network</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FootballScouts;