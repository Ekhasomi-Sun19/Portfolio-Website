import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/FootballBusinessService.css';

function FootballBusinessService() {
  return (
    <section className="football-business-section">
      <div className="football-business-container">
        <h2 className="section-title">Services for Football Business</h2>
        
        <div className="business-cards-grid">
          <div className="business-card">
            <div className="business-icon">📊</div>
            <h3>Market Analysis</h3>
            <p>Comprehensive market research and player valuation services to help clubs make informed investment decisions.</p>
          </div>
          
          <div className="business-card">
            <div className="business-icon">🔍</div>
            <h3>Talent Scouting</h3>
            <p>Professional scouting network across Africa, Europe and South America to identify emerging talent for your club.</p>
          </div>
          
          <div className="business-card">
            <div className="business-icon">📈</div>
            <h3>Strategic Partnerships</h3>
            <p>Facilitate strategic partnerships between clubs, sponsors, and other stakeholders in the football ecosystem.</p>
          </div>
        </div>
        
        <div className="partner-cta">
          <Link to="/contact-form" className="partner-button">
            Become a Partner
            <span className="button-arrow">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FootballBusinessService;