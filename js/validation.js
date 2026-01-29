// validation.js - All validation logic for the registration form

// Disposable email domains to block
const DISPOSABLE_EMAIL_DOMAINS = [
    'tempmail.com',
    'throwaway.email',
    'guerrillamail.com',
    'mailinator.com',
    '10minutemail.com',
    'trashmail.com',
    'fakeinbox.com',
    'temp-mail.org',
    'yopmail.com',
    'maildrop.cc',
    'getairmail.com',
    'throwawaymail.com',
    'getnada.com',
    'tempr.email',
    'sharklasers.com'
];

/**
 * Validation Functions
 */

// Validate First Name
function validateFirstName(value) {
    if (!value || value.trim() === '') {
        return { valid: false, message: 'First name is required' };
    }
    if (value.trim().length < 2) {
        return { valid: false, message: 'First name must be at least 2 characters' };
    }
    if (!/^[a-zA-Z\s'-]+$/.test(value)) {
        return { valid: false, message: 'First name can only contain letters' };
    }
    return { valid: true, message: '' };
}

// Validate Last Name
function validateLastName(value) {
    if (!value || value.trim() === '') {
        return { valid: false, message: 'Last name is required' };
    }
    if (value.trim().length < 2) {
        return { valid: false, message: 'Last name must be at least 2 characters' };
    }
    if (!/^[a-zA-Z\s'-]+$/.test(value)) {
        return { valid: false, message: 'Last name can only contain letters' };
    }
    return { valid: true, message: '' };
}

// Validate Email
function validateEmail(value) {
    if (!value || value.trim() === '') {
        return { valid: false, message: 'Email is required' };
    }
    
    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
        return { valid: false, message: 'Please enter a valid email address' };
    }
    
    // Check for disposable email domains
    const domain = value.split('@')[1]?.toLowerCase();
    if (DISPOSABLE_EMAIL_DOMAINS.includes(domain)) {
        return { valid: false, message: 'Disposable email addresses are not allowed' };
    }
    
    return { valid: true, message: '' };
}

// Validate Phone Number
function validatePhoneNumber(value, country) {
    if (!value || value.trim() === '') {
        return { valid: false, message: 'Phone number is required' };
    }

    if (!country || !locationDataRaw[country]) {
        return { valid: false, message: 'Please select a country first' };
    }

    const cleanedNumber = value.replace(/\D/g, '');
    const rule = locationDataRaw[country].phoneLength;

    let isValid = false;

    if (Array.isArray(rule)) {
        isValid = rule.includes(cleanedNumber.length);
    } else {
        isValid = cleanedNumber.length === rule;
    }

    if (!isValid) {
        return {
            valid: false,
            message: Array.isArray(rule)
                ? `Phone number must be ${rule.join(' or ')} digits`
                : `Phone number must be ${rule} digits`
        };
    }

    // Optional country-specific extras (India example)
    if (country === 'India' && !['6', '7', '8', '9'].includes(cleanedNumber[0])) {
        return {
            valid: false,
            message: 'Indian phone numbers must start with 6, 7, 8, or 9'
        };
    }

    return { valid: true, message: '' };
}


// Validate Age
function validateAge(value) {
    if (!value) {
        return { valid: true, message: '' }; // Age is optional
    }
    
    const age = parseInt(value);
    
    if (isNaN(age)) {
        return { valid: false, message: 'Age must be a number' };
    }
    
    if (age < 18) {
        return { valid: false, message: 'You must be at least 18 years old' };
    }
    
    if (age > 100) {
        return { valid: false, message: 'Please enter a valid age' };
    }
    
    return { valid: true, message: '' };
}

// Validate Gender
function validateGender(value) {
    if (!value) {
        return { valid: false, message: 'Please select a gender' };
    }
    return { valid: true, message: '' };
}

// Validate Country
function validateCountry(value) {
    if (!value || value === '') {
        return { valid: false, message: 'Please select a country' };
    }
    return { valid: true, message: '' };
}

// Validate State
function validateState(value) {
    if (!value || value === '') {
        return { valid: false, message: 'Please select a state' };
    }
    return { valid: true, message: '' };
}

// Validate City
function validateCity(value) {
    if (!value || value === '') {
        return { valid: false, message: 'Please select a city' };
    }
    return { valid: true, message: '' };
}

// Check Password Strength
function checkPasswordStrength(password) {
    if (!password) {
        return { strength: 'none', score: 0 };
    }
    
    let score = 0;
    
    // Length check
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    
    // Character variety checks
    if (/[a-z]/.test(password)) score++; // Lowercase
    if (/[A-Z]/.test(password)) score++; // Uppercase
    if (/[0-9]/.test(password)) score++; // Numbers
    if (/[^a-zA-Z0-9]/.test(password)) score++; // Special characters
    
    // Determine strength
    if (score <= 2) {
        return { strength: 'weak', score };
    } else if (score <= 4) {
        return { strength: 'medium', score };
    } else {
        return { strength: 'strong', score };
    }
}

// Validate Password
function validatePassword(value) {
    if (!value || value.trim() === '') {
        return { valid: false, message: 'Password is required' };
    }
    
    if (value.length < 8) {
        return { valid: false, message: 'Password must be at least 8 characters long' };
    }
    
    const strength = checkPasswordStrength(value);
    
    if (strength.strength === 'weak') {
        return { 
            valid: false, 
            message: 'Password is too weak. Use a mix of letters, numbers, and symbols' 
        };
    }
    
    return { valid: true, message: '' };
}

// Validate Confirm Password
function validateConfirmPassword(password, confirmPassword) {
    if (!confirmPassword || confirmPassword.trim() === '') {
        return { valid: false, message: 'Please confirm your password' };
    }
    
    if (password !== confirmPassword) {
        return { valid: false, message: 'Passwords do not match' };
    }
    
    return { valid: true, message: '' };
}

// Validate Terms & Conditions
function validateTerms(checked) {
    if (!checked) {
        return { valid: false, message: 'You must accept the terms and conditions' };
    }
    return { valid: true, message: '' };
}

/**
 * Display Error Message
 */
function showError(inputId, message) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(`${inputId}Error`);
    
    if (input) {
        input.classList.add('error');
        input.classList.remove('valid');
    }
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
    
    // Special handling for terms checkbox
    if (inputId === 'terms') {
        const termsGroup = document.getElementById('termsGroup');
        if (termsGroup) {
            termsGroup.classList.add('error');
        }
    }
}

/**
 * Clear Error Message
 */
function clearError(inputId) {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(`${inputId}Error`);
    
    if (input) {
        input.classList.remove('error');
        input.classList.add('valid');
    }
    
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
    
    // Special handling for terms checkbox
    if (inputId === 'terms') {
        const termsGroup = document.getElementById('termsGroup');
        if (termsGroup) {
            termsGroup.classList.remove('error');
        }
    }
}

/**
 * Validate Single Field
 */
function validateField(fieldName, value, additionalData = {}) {
    let result;
    
    switch (fieldName) {
        case 'firstName':
            result = validateFirstName(value);
            break;
        case 'lastName':
            result = validateLastName(value);
            break;
        case 'email':
            result = validateEmail(value);
            break;
        case 'phoneNumber':
    result = validatePhoneNumber(value, additionalData.country);
    break;

        case 'age':
            result = validateAge(value);
            break;
        case 'gender':
            result = validateGender(value);
            break;
        case 'country':
            result = validateCountry(value);
            break;
        case 'state':
            result = validateState(value);
            break;
        case 'city':
            result = validateCity(value);
            break;
        case 'password':
            result = validatePassword(value);
            break;
        case 'confirmPassword':
            result = validateConfirmPassword(additionalData.password, value);
            break;
        case 'terms':
            result = validateTerms(value);
            break;
        default:
            result = { valid: true, message: '' };
    }
    
    if (result.valid) {
        clearError(fieldName);
    } else {
        showError(fieldName, result.message);
    }
    
    return result.valid;
}

/**
 * Validate Entire Form
 */
function validateForm(formData) {
    const errors = [];
    
    // Validate all required fields
    if (!validateField('firstName', formData.firstName)) {
        errors.push('First Name is invalid');
    }
    
    if (!validateField('lastName', formData.lastName)) {
        errors.push('Last Name is invalid');
    }
    
    if (!validateField('email', formData.email)) {
        errors.push('Email is invalid');
    }
    
    if (!validateField('phoneNumber', formData.phoneNumber, { country: formData.country })) {
        errors.push('Phone Number is invalid');
    }
    
    if (formData.age && !validateField('age', formData.age)) {
        errors.push('Age is invalid');
    }
    
    if (!validateField('gender', formData.gender)) {
        errors.push('Gender is required');
    }
    
    if (!validateField('country', formData.country)) {
        errors.push('Country is required');
    }
    
    if (!validateField('state', formData.state)) {
        errors.push('State is required');
    }
    
    if (!validateField('city', formData.city)) {
        errors.push('City is required');
    }
    
    if (!validateField('password', formData.password)) {
        errors.push('Password is invalid');
    }
    
    if (!validateField('confirmPassword', formData.confirmPassword, { password: formData.password })) {
        errors.push('Confirm Password is invalid');
    }
    
    if (!validateField('terms', formData.terms)) {
        errors.push('You must accept Terms & Conditions');
    }
    
    return {
        valid: errors.length === 0,
        errors: errors
    };
}