import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/MobileMenu.css';

function MobileMenu({ isOpen, onClose }) {
  // Close menu when ESC key is pressed
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.keyCode === 27) onClose();
    };
    
    window.addEventListener('keydown', handleEsc);
    
    // Prevent body scrolling when menu is open
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="mobile-menu-overlay">
      <div className="mobile-menu">
        <button className="close-menu-btn" onClick={onClose}>×</button>
        
        {/* Logo at the top of mobile menu */}
        <div className="mobile-menu-logo">
          <Link to="/" onClick={onClose}>
            <img src="/iCyberpathX/images/JJLogo.png" alt="iCyberpathX Logo" />
          </Link>
        </div>
        
        <nav className="mobile-nav">
          <Link to="/" onClick={onClose}>Home</Link>
          <a href="#about" onClick={onClose}>About</a>
          <a href="#video-tutorials" onClick={onClose}>Video Tutorials</a>
          <a href="#courses" onClick={onClose}>Courses</a>
          <Link to="/portfolio" onClick={onClose}>Download</Link>
          <a href="#blog" onClick={onClose}>Blog</a>
          <Link to="/contact-form" onClick={onClose}>Contact</Link>
        </nav>
      </div>
    </div>
  );
}

export default MobileMenu;

