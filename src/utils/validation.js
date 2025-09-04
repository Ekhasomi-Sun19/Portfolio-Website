import validator from 'validator';

export const validateContactForm = (data) => {
  const errors = {};
  
  if (!validator.isLength(data.name, { min: 2 })) {
    errors.name = 'Name must be at least 2 characters';
  }
  
  if (!validator.isEmail(data.email)) {
    errors.email = 'Please enter a valid email';
  }
  
  // Sanitize inputs to prevent XSS
  const sanitizedData = {
    name: validator.escape(data.name),
    email: validator.escape(data.email),
    message: validator.escape(data.message)
  };
  
  return { errors, isValid: Object.keys(errors).length === 0, sanitizedData };
};