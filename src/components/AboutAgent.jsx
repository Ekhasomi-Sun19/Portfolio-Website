import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/AboutAgent.css';

function AboutAgent() {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      const section = document.querySelector('.about-agent-section');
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
    <section className="about-agent-section">
      <div className="about-agent-container">
        <div className={`about-agent-content ${isVisible ? 'visible' : ''}`}>
          <div className="about-agent-text">
            <h2 className="about-agent-title">FIFA AGENT</h2>
            <h3 className="about-agent-name">John Okungbowa</h3>
            
            <p className="about-agent-paragraph">
              John Okungbowa is a licensed FIFA agent with over 15 years of experience in the football industry. 
              With a strong network spanning across Europe, Africa, and South America, John has successfully 
              represented and placed numerous talented players in top-tier leagues around the world. His expertise 
              in contract negotiation and player development has made him one of the most respected agents in the business.
            </p>
            
            <p className="about-agent-paragraph">
              As the founder of Elite Football Management, John has built a reputation for integrity, professionalism, 
              and dedication to his clients' careers. He specializes in identifying young talent and creating 
              personalized career paths that maximize both athletic potential and financial opportunities. John's 
              holistic approach includes not only contract negotiation but also media training, financial planning, 
              and post-career development.
            </p>
            
            <Link to="/agent-profile" className="agent-button">
              More about John
              <span className="button-arrow">→</span>
            </Link>
          </div>
          
          <div className="about-agent-image-container">
            <div className="image-animation">
              <img 
                src="/iCyberpathX/images/Fifa Agent.jpg" 
                alt="FIFA Agent John Okungbowa" 
                className="about-agent-image"
              />
              <div className="image-overlay"></div>
              <div className="floating-badge">FIFA Licensed</div>
              <div className="particle-container">
                {[...Array(15)].map((_, index) => (
                  <div key={index} className={`particle particle-${index + 1}`}></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutAgent;