import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/FootballTryoutSteps.css';

function FootballTryoutSteps() {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    // Set visible after component mounts for animation
    setIsVisible(true);
    
    // Alternative: Animate on scroll
    const handleScroll = () => {
      const section = document.querySelector('.football-tryout-section');
      if (!section) return;
      
      const sectionPosition = section.getBoundingClientRect();
      const screenPosition = window.innerHeight;
      
      if (sectionPosition.top < screenPosition * 0.75) {
        setIsVisible(true);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on initial load
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="football-tryout-section">
      <div className="football-tryout-container">
        <h2 className="section-title">Football Tryout Steps</h2>
        
        <div className="football-tryout-content">
          <div className={`tryout-text-card ${isVisible ? 'visible' : ''}`}>
            <div className="tryout-card-content">
              <h3 className="tryout-card-title">How to Join Professional Clubs</h3>
              
              <div className="tryout-steps">
                <div className="tryout-step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h4>Application & Assessment</h4>
                    <p>
                      Submit your player profile and performance videos for our initial assessment. 
                      Our team of scouts will evaluate your technical skills, physical attributes, 
                      and game intelligence to determine your potential fit for professional clubs.
                    </p>
                  </div>
                </div>
                
                <div className="tryout-step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h4>Trial Preparation & Placement</h4>
                    <p>
                      Once accepted, we'll prepare you for trials with targeted training programs 
                      and arrange tryouts with clubs that match your skill level and playing style. 
                      Our agents will negotiate on your behalf and guide you through the contract 
                      process if you're successful.
                    </p>
                  </div>
                </div>
              </div>
              
              <Link to="/registration" className="tryout-button">
                Apply for Tryouts
                <span className="button-arrow">→</span>
              </Link>
            </div>
          </div>
          
          <div className={`tryout-image-container ${isVisible ? 'visible' : ''}`}>
            <img 
              src="/iCyberpathX/images/Ronaldo.jpg" 
              alt="Football Player" 
              className="tryout-image"
            />
            <div className="image-overlay"></div>
            <div className="image-badge">Professional Trials</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FootballTryoutSteps;
