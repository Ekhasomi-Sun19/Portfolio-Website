import React from 'react';
import '../styles/FootballAgents.css';

function FootballAgents() {
  return (
    <section className="football-agents-section">
      <div className="football-agents-container">
        <h2 className="section-title">We are the #1 football agents in Spain</h2>
        <h3 className="section-subtitle">Are you looking for Football Tryouts in a professional team?</h3>
        
        <div className="football-agents-content">
          <div className="football-images">
            <img 
              src="/iCyberpathX/images/Soccerboy.jpg" 
              alt="Soccer boy" 
              className="football-image"
            />
          </div>
          
          <div className="football-text">
            <p>
              Our agency specializes in connecting talented football players with professional clubs 
              across Spain and Europe. With our extensive network and industry expertise, we've helped 
              hundreds of players achieve their dreams.
            </p>
            
            <p>
              We provide comprehensive services including player representation, contract negotiation, 
              career planning, and marketing. Our team of experienced agents works tirelessly to ensure 
              our clients receive the best opportunities.
            </p>
            
            <p>
              Whether you're an established professional looking for a new challenge or a young talent 
              seeking your first break, our personalized approach ensures we find the perfect match for 
              your skills and ambitions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FootballAgents;


