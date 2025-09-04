import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Registration.css';

function Registration() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    countryCode: '+1',
    country: '',
    hasVideo: 'no',
    videoFile: null,
    willingToInvest: 'yes',
    message: '',
    agreeToTerms: false
  });
  
  const [countries, setCountries] = useState([]);
  const [countryCodes, setCountryCodes] = useState([
    { code: '+1', name: 'United States/Canada (+1)' },
    { code: '+7', name: 'Russia/Kazakhstan (+7)' },
    { code: '+20', name: 'Egypt (+20)' },
    { code: '+27', name: 'South Africa (+27)' },
    { code: '+30', name: 'Greece (+30)' },
    { code: '+31', name: 'Netherlands (+31)' },
    { code: '+32', name: 'Belgium (+32)' },
    { code: '+33', name: 'France (+33)' },
    { code: '+34', name: 'Spain (+34)' },
    { code: '+36', name: 'Hungary (+36)' },
    { code: '+39', name: 'Italy/Vatican City (+39)' },
    { code: '+40', name: 'Romania (+40)' },
    { code: '+41', name: 'Switzerland (+41)' },
    { code: '+43', name: 'Austria (+43)' },
    { code: '+44', name: 'United Kingdom (+44)' },
    { code: '+45', name: 'Denmark (+45)' },
    { code: '+46', name: 'Sweden (+46)' },
    { code: '+47', name: 'Norway (+47)' },
    { code: '+48', name: 'Poland (+48)' },
    { code: '+49', name: 'Germany (+49)' },
    { code: '+51', name: 'Peru (+51)' },
    { code: '+52', name: 'Mexico (+52)' },
    { code: '+53', name: 'Cuba (+53)' },
    { code: '+54', name: 'Argentina (+54)' },
    { code: '+55', name: 'Brazil (+55)' },
    { code: '+56', name: 'Chile (+56)' },
    { code: '+57', name: 'Colombia (+57)' },
    { code: '+58', name: 'Venezuela (+58)' },
    { code: '+60', name: 'Malaysia (+60)' },
    { code: '+61', name: 'Australia (+61)' },
    { code: '+62', name: 'Indonesia (+62)' },
    { code: '+63', name: 'Philippines (+63)' },
    { code: '+64', name: 'New Zealand (+64)' },
    { code: '+65', name: 'Singapore (+65)' },
    { code: '+66', name: 'Thailand (+66)' },
    { code: '+81', name: 'Japan (+81)' },
    { code: '+82', name: 'South Korea (+82)' },
    { code: '+84', name: 'Vietnam (+84)' },
    { code: '+86', name: 'China (+86)' },
    { code: '+90', name: 'Turkey (+90)' },
    { code: '+91', name: 'India (+91)' },
    { code: '+92', name: 'Pakistan (+92)' },
    { code: '+93', name: 'Afghanistan (+93)' },
    { code: '+94', name: 'Sri Lanka (+94)' },
    { code: '+95', name: 'Myanmar (+95)' },
    { code: '+98', name: 'Iran (+98)' },
    { code: '+212', name: 'Morocco (+212)' },
    { code: '+213', name: 'Algeria (+213)' },
    { code: '+216', name: 'Tunisia (+216)' },
    { code: '+218', name: 'Libya (+218)' },
    { code: '+220', name: 'Gambia (+220)' },
    { code: '+221', name: 'Senegal (+221)' },
    { code: '+222', name: 'Mauritania (+222)' },
    { code: '+223', name: 'Mali (+223)' },
    { code: '+224', name: 'Guinea (+224)' },
    { code: '+225', name: 'Ivory Coast (+225)' },
    { code: '+226', name: 'Burkina Faso (+226)' },
    { code: '+227', name: 'Niger (+227)' },
    { code: '+228', name: 'Togo (+228)' },
    { code: '+229', name: 'Benin (+229)' },
    { code: '+230', name: 'Mauritius (+230)' },
    { code: '+231', name: 'Liberia (+231)' },
    { code: '+232', name: 'Sierra Leone (+232)' },
    { code: '+233', name: 'Ghana (+233)' },
    { code: '+234', name: 'Nigeria (+234)' },
    { code: '+235', name: 'Chad (+235)' },
    { code: '+236', name: 'Central African Republic (+236)' },
    { code: '+237', name: 'Cameroon (+237)' },
    { code: '+238', name: 'Cape Verde (+238)' },
    { code: '+239', name: 'São Tomé and Príncipe (+239)' },
    { code: '+240', name: 'Equatorial Guinea (+240)' },
    { code: '+241', name: 'Gabon (+241)' },
    { code: '+242', name: 'Republic of the Congo (+242)' },
    { code: '+243', name: 'Democratic Republic of the Congo (+243)' },
    { code: '+244', name: 'Angola (+244)' },
    { code: '+245', name: 'Guinea-Bissau (+245)' },
    { code: '+246', name: 'British Indian Ocean Territory (+246)' },
    { code: '+248', name: 'Seychelles (+248)' },
    { code: '+249', name: 'Sudan (+249)' },
    { code: '+250', name: 'Rwanda (+250)' },
    { code: '+251', name: 'Ethiopia (+251)' },
    { code: '+252', name: 'Somalia (+252)' },
    { code: '+253', name: 'Djibouti (+253)' },
    { code: '+254', name: 'Kenya (+254)' },
    { code: '+255', name: 'Tanzania (+255)' },
    { code: '+256', name: 'Uganda (+256)' },
    { code: '+257', name: 'Burundi (+257)' },
    { code: '+258', name: 'Mozambique (+258)' },
    { code: '+260', name: 'Zambia (+260)' },
    { code: '+261', name: 'Madagascar (+261)' },
    { code: '+262', name: 'Réunion (+262)' },
    { code: '+263', name: 'Zimbabwe (+263)' },
    { code: '+264', name: 'Namibia (+264)' },
    { code: '+265', name: 'Malawi (+265)' },
    { code: '+266', name: 'Lesotho (+266)' },
    { code: '+267', name: 'Botswana (+267)' },
    { code: '+268', name: 'Eswatini (+268)' },
    { code: '+269', name: 'Comoros (+269)' },
    { code: '+290', name: 'Saint Helena (+290)' },
    { code: '+291', name: 'Eritrea (+291)' },
    { code: '+297', name: 'Aruba (+297)' },
    { code: '+298', name: 'Faroe Islands (+298)' },
    { code: '+299', name: 'Greenland (+299)' },
    { code: '+350', name: 'Gibraltar (+350)' },
    { code: '+351', name: 'Portugal (+351)' },
    { code: '+352', name: 'Luxembourg (+352)' },
    { code: '+353', name: 'Ireland (+353)' },
    { code: '+354', name: 'Iceland (+354)' },
    { code: '+355', name: 'Albania (+355)' },
    { code: '+356', name: 'Malta (+356)' },
    { code: '+357', name: 'Cyprus (+357)' },
    { code: '+358', name: 'Finland (+358)' },
    { code: '+359', name: 'Bulgaria (+359)' },
    { code: '+370', name: 'Lithuania (+370)' },
    { code: '+371', name: 'Latvia (+371)' },
    { code: '+372', name: 'Estonia (+372)' },
    { code: '+373', name: 'Moldova (+373)' },
    { code: '+374', name: 'Armenia (+374)' },
    { code: '+375', name: 'Belarus (+375)' },
    { code: '+376', name: 'Andorra (+376)' },
    { code: '+377', name: 'Monaco (+377)' },
    { code: '+378', name: 'San Marino (+378)' },
    { code: '+380', name: 'Ukraine (+380)' },
    { code: '+381', name: 'Serbia (+381)' },
    { code: '+382', name: 'Montenegro (+382)' },
    { code: '+383', name: 'Kosovo (+383)' },
    { code: '+385', name: 'Croatia (+385)' },
    { code: '+386', name: 'Slovenia (+386)' },
    { code: '+387', name: 'Bosnia and Herzegovina (+387)' },
    { code: '+389', name: 'North Macedonia (+389)' },
    { code: '+420', name: 'Czech Republic (+420)' },
    { code: '+421', name: 'Slovakia (+421)' },
    { code: '+423', name: 'Liechtenstein (+423)' },
    { code: '+500', name: 'Falkland Islands (+500)' },
    { code: '+501', name: 'Belize (+501)' },
    { code: '+502', name: 'Guatemala (+502)' },
    { code: '+503', name: 'El Salvador (+503)' },
    { code: '+504', name: 'Honduras (+504)' },
    { code: '+505', name: 'Nicaragua (+505)' },
    { code: '+506', name: 'Costa Rica (+506)' },
    { code: '+507', name: 'Panama (+507)' },
    { code: '+509', name: 'Haiti (+509)' },
    { code: '+590', name: 'Guadeloupe (+590)' },
    { code: '+591', name: 'Bolivia (+591)' },
    { code: '+592', name: 'Guyana (+592)' },
    { code: '+593', name: 'Ecuador (+593)' },
    { code: '+595', name: 'Paraguay (+595)' },
    { code: '+597', name: 'Suriname (+597)' },
    { code: '+598', name: 'Uruguay (+598)' },
    { code: '+599', name: 'Curaçao (+599)' },
    { code: '+670', name: 'East Timor (+670)' },
    { code: '+672', name: 'Norfolk Island (+672)' },
    { code: '+673', name: 'Brunei (+673)' },
    { code: '+674', name: 'Nauru (+674)' },
    { code: '+675', name: 'Papua New Guinea (+675)' },
    { code: '+676', name: 'Tonga (+676)' },
    { code: '+677', name: 'Solomon Islands (+677)' },
    { code: '+678', name: 'Vanuatu (+678)' },
    { code: '+679', name: 'Fiji (+679)' },
    { code: '+680', name: 'Palau (+680)' },
    { code: '+681', name: 'Wallis and Futuna (+681)' },
    { code: '+682', name: 'Cook Islands (+682)' },
    { code: '+683', name: 'Niue (+683)' },
    { code: '+685', name: 'Samoa (+685)' },
    { code: '+686', name: 'Kiribati (+686)' },
    { code: '+687', name: 'New Caledonia (+687)' },
    { code: '+688', name: 'Tuvalu (+688)' },
    { code: '+689', name: 'French Polynesia (+689)' },
    { code: '+690', name: 'Tokelau (+690)' },
    { code: '+691', name: 'Micronesia (+691)' },
    { code: '+692', name: 'Marshall Islands (+692)' },
    { code: '+850', name: 'North Korea (+850)' },
    { code: '+852', name: 'Hong Kong (+852)' },
    { code: '+853', name: 'Macau (+853)' },
    { code: '+855', name: 'Cambodia (+855)' },
    { code: '+856', name: 'Laos (+856)' },
    { code: '+880', name: 'Bangladesh (+880)' },
    { code: '+886', name: 'Taiwan (+886)' },
    { code: '+960', name: 'Maldives (+960)' },
    { code: '+961', name: 'Lebanon (+961)' },
    { code: '+962', name: 'Jordan (+962)' },
    { code: '+963', name: 'Syria (+963)' },
    { code: '+964', name: 'Iraq (+964)' },
    { code: '+965', name: 'Kuwait (+965)' },
    { code: '+966', name: 'Saudi Arabia (+966)' },
    { code: '+967', name: 'Yemen (+967)' },
    { code: '+968', name: 'Oman (+968)' },
    { code: '+970', name: 'Palestine (+970)' },
    { code: '+971', name: 'United Arab Emirates (+971)' },
    { code: '+972', name: 'Israel (+972)' },
    { code: '+973', name: 'Bahrain (+973)' },
    { code: '+974', name: 'Qatar (+974)' },
    { code: '+975', name: 'Bhutan (+975)' },
    { code: '+976', name: 'Mongolia (+976)' },
    { code: '+977', name: 'Nepal (+977)' },
    { code: '+992', name: 'Tajikistan (+992)' },
    { code: '+993', name: 'Turkmenistan (+993)' },
    { code: '+994', name: 'Azerbaijan (+994)' },
    { code: '+995', name: 'Georgia (+995)' },
    { code: '+996', name: 'Kyrgyzstan (+996)' },
    { code: '+998', name: 'Uzbekistan (+998)' }
  ]);
  
  // Fetch countries list
  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all')
      .then(response => response.json())
      .then(data => {
        const sortedCountries = data
          .map(country => country.name.common)
          .sort((a, b) => a.localeCompare(b));
        setCountries(sortedCountries);
      })
      .catch(error => {
        console.error('Error fetching countries:', error);
        // Fallback countries if API fails
        setCountries([
          'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Antigua and Barbuda', 'Argentina', 'Armenia', 'Australia', 'Austria',
          'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium', 'Belize', 'Benin', 'Bhutan',
          'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria', 'Burkina Faso', 'Burundi', 'Cabo Verde', 'Cambodia',
          'Cameroon', 'Canada', 'Central African Republic', 'Chad', 'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica',
          'Croatia', 'Cuba', 'Cyprus', 'Czech Republic', 'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic', 'Ecuador', 'Egypt',
          'El Salvador', 'Equatorial Guinea', 'Eritrea', 'Estonia', 'Eswatini', 'Ethiopia', 'Fiji', 'Finland', 'France', 'Gabon',
          'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada', 'Guatemala', 'Guinea', 'Guinea-Bissau', 'Guyana',
          'Haiti', 'Honduras', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel',
          'Italy', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati', 'Korea, North', 'Korea, South', 'Kosovo',
          'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Liechtenstein', 'Lithuania',
          'Luxembourg', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands', 'Mauritania', 'Mauritius',
          'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Morocco', 'Mozambique', 'Myanmar', 'Namibia',
          'Nauru', 'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua', 'Niger', 'Nigeria', 'North Macedonia', 'Norway', 'Oman',
          'Pakistan', 'Palau', 'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal',
          'Qatar', 'Romania', 'Russia', 'Rwanda', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines', 'Samoa', 'San Marino', 'Sao Tome and Principe',
          'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia', 'Solomon Islands', 'Somalia',
          'South Africa', 'South Sudan', 'Spain', 'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan',
          'Tajikistan', 'Tanzania', 'Thailand', 'Timor-Leste', 'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan',
          'Tuvalu', 'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Vanuatu', 'Vatican City',
          'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'
        ]);
      });
  }, []);
  
  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    
    if (type === 'checkbox') {
      setFormData({ ...formData, [name]: checked });
    } else if (type === 'file') {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.agreeToTerms) {
      alert('Please agree to the Privacy Policy to continue.');
      return;
    }
    
    // Create form data for submission (including file if present)
    const submissionData = new FormData();
    for (const key in formData) {
      if (key === 'videoFile' && formData[key]) {
        submissionData.append(key, formData[key]);
      } else if (key !== 'videoFile') {
        submissionData.append(key, formData[key]);
      }
    }
    
    // Here you would typically send the form data to your backend
    // For now, we'll just log it and show a success message
    console.log('Form submitted:', formData);
    
    // Email submission logic would go here
    // For example, using EmailJS or a backend API endpoint
    
    alert('Thank you for your registration! We will contact you soon.');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      countryCode: '+1',
      country: '',
      hasVideo: 'no',
      videoFile: null,
      willingToInvest: 'yes',
      message: '',
      agreeToTerms: false
    });
  };
  
  return (
    <div className="registration-page">
      <Header />
      
      <div className="registration-container">
        <h1 className="registration-title">Become the Next Football Pro Player</h1>
        
        <div className="registration-intro">
          <p>
            Join our elite network of football professionals and take the first step toward your dream career.
            Our agency has successfully placed talented players in top clubs across Spain and Europe.
          </p>
          <p>
            Complete the form below to register your interest. Our team of experienced scouts and agents will
            review your application and contact you to discuss potential opportunities and next steps.
          </p>
        </div>
        
        <form className="registration-form" onSubmit={handleSubmit}>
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
          
          <div className="form-group phone-group">
            <label htmlFor="phone">Phone Number *</label>
            <div className="phone-input-container">
              <select 
                id="countryCode" 
                name="countryCode" 
                value={formData.countryCode} 
                onChange={handleInputChange}
                className="country-code-select"
              >
                {countryCodes.map(country => (
                  <option key={country.code} value={country.code}>
                    {country.name}
                  </option>
                ))}
              </select>
              <input 
                type="tel" 
                id="phone" 
                name="phone" 
                value={formData.phone} 
                onChange={handleInputChange} 
                required 
                placeholder="Enter your phone number"
              />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="country">Country *</label>
            <select 
              id="country" 
              name="country" 
              value={formData.country} 
              onChange={handleInputChange} 
              required
            >
              <option value="" disabled>Select your country</option>
              {countries.map(country => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="hasVideo">Do you have a highlight video? *</label>
            <select 
              id="hasVideo" 
              name="hasVideo" 
              value={formData.hasVideo} 
              onChange={handleInputChange} 
              required
            >
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
          
          {formData.hasVideo === 'yes' && (
            <div className="form-group">
              <label htmlFor="videoFile">Upload Highlight Video</label>
              <input 
                type="file" 
                id="videoFile" 
                name="videoFile" 
                onChange={handleInputChange} 
                accept="video/*"
              />
              <p className="file-note">Maximum file size: 100MB. Supported formats: MP4, MOV, AVI.</p>
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="willingToInvest">Willing to invest in football career? *</label>
            <select 
              id="willingToInvest" 
              name="willingToInvest" 
              value={formData.willingToInvest} 
              onChange={handleInputChange} 
              required
            >
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Tell us about yourself</label>
            <textarea 
              id="message" 
              name="message" 
              value={formData.message} 
              onChange={handleInputChange} 
              rows="5" 
              placeholder="Share your football experience, achievements, position, and any other relevant information"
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
          
          <button type="submit" className="submit-btn">Submit Registration</button>
        </form>
      </div>
      
      <Footer />
    </div>
  );
}

export default Registration;


