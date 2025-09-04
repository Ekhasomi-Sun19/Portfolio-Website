import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Header.css';

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // Close mobile menu when clicking a link
  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  // Handle scroll event to change header style
  useEffect(() => {
    const handleScroll = () => {
      // Check if page is scrolled more than 50px
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);

    // Clean up event listener
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`nodejs-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Logo with Link to home page */}
        <div className="logo">
          <Link to="/" onClick={closeMenu}>
            <img src="/iCyberpathX/images/JJLogo.png" alt="iCyberpathX Logo" className="logo-image" />
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/agent-profile#services">Services</Link>
          <Link to="/blog">Blog</Link>
        </nav>

        {/* Right Section: Contact Button and Social Icons */}
        <div className="header-right">
          <Link to="/agent-profile#contact" className="contact-btn">Contact</Link>
          <div className="social-icons">
            <a href="#" className="social-icon"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="social-icon"><i className="fab fa-instagram"></i></a>
            <a href="#" className="social-icon"><i className="fab fa-youtube"></i></a>
            <a href="#" className="social-icon"><i className="fab fa-linkedin-in"></i></a>
            <a href="#" className="social-icon"><i className="fab fa-tiktok"></i></a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={toggleMobileMenu} aria-label="Toggle menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
      
      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/agent-profile#services" onClick={closeMenu}>Services</Link>
        <Link to="/blog" onClick={closeMenu}>Blog</Link>
        <Link to="/agent-profile#contact" onClick={closeMenu}>Contact</Link>
        <div className="mobile-social-icons">
          <a href="#" className="social-icon"><i className="fab fa-facebook-f"></i></a>
          <a href="#" className="social-icon"><i className="fab fa-instagram"></i></a>
          <a href="#" className="social-icon"><i className="fab fa-youtube"></i></a>
          <a href="#" className="social-icon"><i className="fab fa-linkedin-in"></i></a>
          <a href="#" className="social-icon"><i className="fab fa-tiktok"></i></a>
        </div>
      </div>
    </header>
  );
}

export default Header;
















