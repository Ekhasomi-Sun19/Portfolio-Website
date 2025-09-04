import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/ContactForm.css';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    businessType: '',
    message: '',
    agreeToTerms: false
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.agreeToTerms) {
      alert('Please agree to the Privacy Policy to continue.');
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Reset form after successful submission
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        businessType: '',
        message: '',
        agreeToTerms: false
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    }, 1500);
  };
  
  return (
    <div className="contact-form-page">
      <Header />
      
      <div className="contact-form-container">
        <h1 className="contact-form-title">Become a Partner</h1>
        
        <div className="contact-form-intro">
          <p>
            Thank you for your interest in partnering with our football agency. 
            Complete the form below to start a conversation about potential collaboration opportunities.
          </p>
        </div>
        
        {submitSuccess ? (
          <div className="success-message">
            <h2>Thank you for reaching out!</h2>
            <p>Your message has been received. Our team will contact you shortly to discuss partnership opportunities.</p>
          </div>
        ) : (
          <form className="partner-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                value={formData.name} 
                onChange={handleInputChange} 
                required 
                placeholder="Enter your full name"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                value={formData.email} 
                onChange={handleInputChange} 
                required 
                placeholder="Enter your email address"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="company">Company/Organization *</label>
              <input 
                type="text" 
                id="company" 
                name="company" 
                value={formData.company} 
                onChange={handleInputChange} 
                required 
                placeholder="Enter your company or organization name"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input 
                type="tel" 
                id="phone" 
                name="phone" 
                value={formData.phone} 
                onChange={handleInputChange} 
                placeholder="Enter your phone number"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="businessType">Business Type *</label>
              <select 
                id="businessType" 
                name="businessType" 
                value={formData.businessType} 
                onChange={handleInputChange} 
                required
              >
                <option value="">Select your business type</option>
                <option value="club">Football Club</option>
                <option value="academy">Football Academy</option>
                <option value="sponsor">Sponsor/Brand</option>
                <option value="media">Media/Broadcasting</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="message">How can we collaborate? *</label>
              <textarea 
                id="message" 
                name="message" 
                value={formData.message} 
                onChange={handleInputChange} 
                rows="5" 
                required
                placeholder="Describe your partnership proposal or inquiry"
              ></textarea>
            </div>
            
            <div className="form-group checkbox-group">
              <input 
                type="checkbox" 
                id="agreeToTerms" 
                name="agreeToTerms" 
                checked={formData.agreeToTerms} 
                onChange={handleInputChange} 
                required
              />
              <label htmlFor="agreeToTerms">
                I agree to the <a href="/privacy-policy" target="_blank">Privacy Policy</a>
              </label>
            </div>
            
            <button 
              type="submit" 
              className="submit-btn" 
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
            </button>
          </form>
        )}
      </div>
      
      <Footer />
    </div>
  );
}

export default ContactForm;
