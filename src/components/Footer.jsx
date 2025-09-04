import { Link } from 'react-router-dom'
import '../styles/Footer.css'

function Footer() {
  return (
    <footer className="nodejs-footer">
      <div className="footer-container">
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/agent-profile#services">Services</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/agent-profile#contact">Contact</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
        </div>
        
        <div className="footer-right">
          <div className="social-links">
            <a href="#" className="social-link"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="social-link"><i className="fab fa-instagram"></i></a>
            <a href="#" className="social-link"><i className="fab fa-youtube"></i></a>
            <a href="#" className="social-link"><i className="fab fa-linkedin-in"></i></a>
            <a href="#" className="social-link"><i className="fab fa-tiktok"></i></a>
          </div>
          <p className="copyright">© {new Date().getFullYear()} iCyberpathX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;


