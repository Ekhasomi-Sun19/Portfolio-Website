import { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import '../styles/AgentProfile.css'

function AgentProfile() {
  useEffect(() => {
    // Handle hash navigation when component mounts
    const handleHashNavigation = () => {
      const hash = window.location.hash;
      if (hash) {
        // Remove the # character
        const id = hash.substring(1);
        const element = document.getElementById(id);
        
        if (element) {
          // Add a slight delay to ensure the page is fully loaded
          setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth' });
          }, 300);
        }
      }
    };
    
    // Call on mount
    handleHashNavigation();
    
    // Also listen for hash changes
    window.addEventListener('hashchange', handleHashNavigation);
    
    return () => {
      window.removeEventListener('hashchange', handleHashNavigation);
    };
  }, []);

  return (
    <div className="agent-profile-page">
      <Header />
      <main className="agent-profile-main">
        <div className="agent-profile-container">
          <div className="agent-header">
            <div className="agent-image-container">
              <img src="/iCyberpathX/images/Fifa Agent.jpg" alt="John Okungbowa" className="agent-image" />
            </div>
            <div className="agent-header-content">
              <h1 className="agent-name">John Okungbowa</h1>
              <p className="agent-title">FIFA Licensed Football Agent</p>
              <div className="agent-stats">
                <div className="stat">
                  <span className="stat-number">15+</span>
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="stat">
                  <span className="stat-number">200+</span>
                  <span className="stat-label">Players Represented</span>
                </div>
                <div className="stat">
                  <span className="stat-number">30+</span>
                  <span className="stat-label">Countries</span>
                </div>
              </div>
            </div>
          </div>
          
          <section className="agent-bio-section">
            <h2>Biography</h2>
            <p>
              John Okungbowa is a highly respected FIFA licensed football agent with over 15 years of experience in the industry. 
              Born in Nigeria and educated in the United Kingdom, John brings a unique global perspective to player representation 
              and management.
            </p>
            <p>
              After completing his Master's degree in Sports Management from the University of Manchester, John worked with 
              several prominent European clubs in scouting and recruitment roles before establishing his own agency in 2008. 
              His deep understanding of both the technical and business aspects of football has made him an invaluable asset 
              to the players he represents.
            </p>
            <p>
              John's agency specializes in identifying young talent from Africa and South America and helping them secure 
              opportunities with European clubs. His extensive network of contacts within the football industry allows him 
              to match players with the right clubs for their development and career progression.
            </p>
          </section>
          
          <section className="agent-services-section" id="services">
            <h2>Services</h2>
            <div className="services-grid">
              <div className="service-card">
                <div className="service-icon">🤝</div>
                <h3>Contract Negotiation</h3>
                <p>Expert negotiation of player contracts to secure the best terms and conditions.</p>
              </div>
              <div className="service-card">
                <div className="service-icon">🌍</div>
                <h3>International Transfers</h3>
                <p>Facilitating smooth international transfers and managing work permit applications.</p>
              </div>
              <div className="service-card">
                <div className="service-icon">📊</div>
                <h3>Career Planning</h3>
                <p>Strategic career planning and guidance for long-term professional development.</p>
              </div>
              <div className="service-card">
                <div className="service-icon">💼</div>
                <h3>Commercial Opportunities</h3>
                <p>Securing endorsements, sponsorships, and other commercial opportunities.</p>
              </div>
            </div>
          </section>
          
          <section className="agent-contact-section" id="contact">
            <h2>Contact</h2>
            <p>Interested in representation or have questions about John's services? Get in touch today.</p>
            <div className="contact-buttons">
              <a href="mailto:john@eliteagency.com" className="contact-button email-button">Email John</a>
              <a href="tel:+1234567890" className="contact-button phone-button">Call Now</a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default AgentProfile


