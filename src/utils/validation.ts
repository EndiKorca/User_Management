// Validation utility functions

export interface ValidationResult {
  isValid: boolean;
  message?: string;
}

// Email validation
export const validateEmail = (email: string): ValidationResult => {
  if (!email.trim()) {
    return { isValid: false, message: 'Email is required' };
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, message: 'Please enter a valid email address' };
  }
  
  if (email.length > 254) {
    return { isValid: false, message: 'Email address is too long' };
  }
  
  return { isValid: true };
};

// Name validation
export const validateName = (name: string): ValidationResult => {
  if (!name.trim()) {
    return { isValid: false, message: 'Name is required' };
  }
  
  if (name.trim().length < 2) {
    return { isValid: false, message: 'Name must be at least 2 characters long' };
  }
  
  if (name.trim().length > 100) {
    return { isValid: false, message: 'Name is too long (max 100 characters)' };
  }
  
  // Check for valid characters (letters, spaces, hyphens, apostrophes)
  const nameRegex = /^[a-zA-Z\s\-']+$/;
  if (!nameRegex.test(name.trim())) {
    return { isValid: false, message: 'Name can only contain letters, spaces, hyphens, and apostrophes' };
  }
  
  return { isValid: true };
};

// Phone validation
export const validatePhone = (phone: string): ValidationResult => {
  if (!phone.trim()) {
    return { isValid: true }; // Phone is optional
  }
  
  // Remove all non-digit characters for validation
  const digitsOnly = phone.replace(/\D/g, '');
  
  if (digitsOnly.length < 9) {
    return { isValid: false, message: 'Phone number must have at least 9 digits' };
  }
  
  if (digitsOnly.length > 15) {
    return { isValid: false, message: 'Phone number is too long' };
  }
  
  return { isValid: true };
};

// Website validation
export const validateWebsite = (website: string): ValidationResult => {
  if (!website.trim()) {
    return { isValid: true }; // Website is optional
  }
  
  // Remove protocol if present
  let cleanWebsite = website.trim().toLowerCase();
  if (cleanWebsite.startsWith('http://') || cleanWebsite.startsWith('https://')) {
    cleanWebsite = cleanWebsite.replace(/^https?:\/\//, '');
  }
  
  // Basic domain validation
  const domainRegex = /^[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?)*$/;
  
  if (!domainRegex.test(cleanWebsite)) {
    return { isValid: false, message: 'Please enter a valid website domain (e.g., example.com)' };
  }
  
  if (cleanWebsite.length > 253) {
    return { isValid: false, message: 'Website domain is too long' };
  }
  
  return { isValid: true };
};

// Company validation
export const validateCompany = (company: string): ValidationResult => {
  if (!company.trim()) {
    return { isValid: true }; // Company is optional
  }
  
  if (company.trim().length > 100) {
    return { isValid: false, message: 'Company name is too long (max 100 characters)' };
  }
  
  return { isValid: true };
};

// Overall form validation
export interface UserFormData {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  website?: string;
}

export interface FormValidationResult {
  isValid: boolean;
  errors: {
    name?: string;
    email?: string;
    company?: string;
    phone?: string;
    website?: string;
  };
}

export const validateUserForm = (data: UserFormData): FormValidationResult => {
  const errors: FormValidationResult['errors'] = {};
  
  const nameValidation = validateName(data.name);
  if (!nameValidation.isValid) {
    errors.name = nameValidation.message;
  }
  
  const emailValidation = validateEmail(data.email);
  if (!emailValidation.isValid) {
    errors.email = emailValidation.message;
  }
  
  if (data.company) {
    const companyValidation = validateCompany(data.company);
    if (!companyValidation.isValid) {
      errors.company = companyValidation.message;
    }
  }
  
  if (data.phone) {
    const phoneValidation = validatePhone(data.phone);
    if (!phoneValidation.isValid) {
      errors.phone = phoneValidation.message;
    }
  }
  
  if (data.website) {
    const websiteValidation = validateWebsite(data.website);
    if (!websiteValidation.isValid) {
      errors.website = websiteValidation.message;
    }
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
