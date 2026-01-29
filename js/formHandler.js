const locationDataRaw = {
  "USA": {
    "countryCodes": "+1",
    "phoneLength": 10,
    "states": {
      "California": ["Los Angeles", "San Francisco", "San Diego", "Sacramento", "San Jose"],
      "Texas": ["Houston", "Austin", "Dallas", "San Antonio", "Fort Worth"],
      "New York": ["New York City", "Buffalo", "Rochester", "Albany", "Syracuse"],
      "Florida": ["Miami", "Orlando", "Tampa", "Jacksonville", "Fort Lauderdale"],
      "Illinois": ["Chicago", "Aurora", "Naperville", "Joliet", "Rockford"]
    }
  },
  "India": {
    "countryCodes": "+91",
    "phoneLength": 10,
    "states": {
      "Punjab": ["Amritsar", "Ludhiana", "Jalandhar", "Patiala", "Bathinda"],
      "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad"],
      "Karnataka": ["Bangalore", "Mysore", "Mangalore", "Hubli", "Belgaum"],
      "Delhi": ["New Delhi", "North Delhi", "South Delhi", "East Delhi", "West Delhi"],
      "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"]
    }
  },
  "UK": {
    "countryCodes": "+44",
    "phoneLength": [10, 11],
    "states": {
      "England": ["London", "Manchester", "Birmingham", "Liverpool", "Leeds"],
      "Scotland": ["Edinburgh", "Glasgow", "Aberdeen", "Dundee", "Inverness"],
      "Wales": ["Cardiff", "Swansea", "Newport", "Wrexham", "Barry"],
      "Northern Ireland": ["Belfast", "Derry", "Lisburn", "Newry", "Armagh"]
    }
  },
  "Canada": {
    "countryCodes": "+1",
    "phoneLength": 10,
    "states": {
      "Ontario": ["Toronto", "Ottawa", "Mississauga", "Hamilton", "London"],
      "Quebec": ["Montreal", "Quebec City", "Laval", "Gatineau", "Longueuil"],
      "British Columbia": ["Vancouver", "Victoria", "Kelowna", "Abbotsford", "Kamloops"],
      "Alberta": ["Calgary", "Edmonton", "Red Deer", "Lethbridge", "Medicine Hat"]
    }
  },
  "Australia": {
    "countryCodes": "+61",
    "phoneLength": 9,
    "states": {
      "New South Wales": ["Sydney", "Newcastle", "Wollongong", "Central Coast", "Maitland"],
      "Victoria": ["Melbourne", "Geelong", "Ballarat", "Bendigo", "Shepparton"],
      "Queensland": ["Brisbane", "Gold Coast", "Townsville", "Cairns", "Toowoomba"],
      "Western Australia": ["Perth", "Mandurah", "Bunbury", "Albany", "Kalgoorlie"]
    }
  }
}


// formHandler.js - Main form handling logic

let locationData = {};
let formState = {
    isValid: false,
    fields: {
        firstName: false,
        lastName: false,
        email: false,
        phoneNumber: false,
        gender: false,
        country: false,
        state: false,
        city: false,
        password: false,
        confirmPassword: false,
        terms: false
    }
};

/**
 * Initialize the form when page loads
 */
document.addEventListener('DOMContentLoaded', async function() {
    console.log('Registration Form Initialized');
    
    // Load location data
    await loadLocationData();
    
    // Setup event listeners
    setupEventListeners();
    
    // Initialize country dropdown
    populateCountries();
    
    // Check initial form validity
    checkFormValidity();
});

/**
 * Load location data from JSON file
 */
async function loadLocationData() {
    try {
        // This takes the data from the variable we just created at the top
        locationData = locationDataRaw; 
        console.log('Location data loaded successfully');
    } catch (error) {
        console.error('Error:', error);
    }
}

/**
 * Populate countries dropdown
 */
function populateCountries() {
    const countrySelect = document.getElementById('country');
    countrySelect.innerHTML = '<option value="">Select Country</option>';
    
    Object.keys(locationData).forEach(country => {
        const option = document.createElement('option');
        option.value = country;
        option.textContent = country;
        countrySelect.appendChild(option);
    });
}

/**
 * Populate states based on selected country
 */
function populateStates(country) {
    const stateSelect = document.getElementById('state');
    const citySelect = document.getElementById('city');
    
    // Reset state and city
    stateSelect.innerHTML = '<option value="">Select State</option>';
    citySelect.innerHTML = '<option value="">Select City</option>';
    citySelect.disabled = true;
    
    if (!country || !locationData[country]) {
        stateSelect.disabled = true;
        return;
    }
    
    const states = locationData[country].states;
    Object.keys(states).forEach(state => {
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        stateSelect.appendChild(option);
    });
    
    stateSelect.disabled = false;
    
    // Update country code
    const countryCode = locationData[country].countryCodes;
    document.getElementById('countryCode').value = countryCode;
}

/**
 * Populate cities based on selected state
 */
function populateCities(country, state) {
    const citySelect = document.getElementById('city');
    citySelect.innerHTML = '<option value="">Select City</option>';
    
    if (!country || !state || !locationData[country] || !locationData[country].states[state]) {
        citySelect.disabled = true;
        return;
    }
    
    const cities = locationData[country].states[state];
    cities.forEach(city => {
        const option = document.createElement('option');
        option.value = city;
        option.textContent = city;
        citySelect.appendChild(option);
    });
    
    citySelect.disabled = false;
}

/**
 * Update password strength meter
 */
function updatePasswordStrength(password) {
    const strengthContainer = document.getElementById('passwordStrength');
    const strengthText = strengthContainer.querySelector('.strength-text');
    
    if (!password) {
        strengthContainer.classList.remove('show');
        return;
    }
    
    strengthContainer.classList.add('show');
    
    const result = checkPasswordStrength(password);
    
    // Remove all strength classes
    strengthContainer.classList.remove('strength-weak', 'strength-medium', 'strength-strong');
    
    // Add appropriate class
    strengthContainer.classList.add(`strength-${result.strength}`);
    
    // Update text
    const strengthLabels = {
        'weak': 'Weak Password',
        'medium': 'Medium Password',
        'strong': 'Strong Password'
    };
    
    strengthText.textContent = strengthLabels[result.strength] || '';
}

/**
 * Check if all required fields are valid
 */
/**
 * Check if all required fields are valid
 * Update: Keep button enabled to allow submission for error validation
 */
function checkFormValidity() {
    const allValid = Object.values(formState.fields).every(field => field === true);
    const submitBtn = document.getElementById('submitBtn');
    
    formState.isValid = allValid;
    // Comment out this line so the button stays clickable
    // submitBtn.disabled = !allValid; 
    
    // Optional: Add a class if you want to style it differently when invalid
    if(!allValid) {
        submitBtn.classList.add('ready-for-validation');
    }
}

/**
 * Update field state
 */
function updateFieldState(fieldName, isValid) {
    formState.fields[fieldName] = isValid;
    checkFormValidity();
}

/**
 * Setup all event listeners
 */
function setupEventListeners() {
    const form = document.getElementById('registrationForm');
    
    // First Name
    const firstName = document.getElementById('firstName');
    firstName.addEventListener('blur', function() {
        const isValid = validateField('firstName', this.value);
        updateFieldState('firstName', isValid);
    });
    firstName.addEventListener('input', function() {
        if (this.value.length > 0) {
            const isValid = validateField('firstName', this.value);
            updateFieldState('firstName', isValid);
        }
    });
    
    // Last Name
    const lastName = document.getElementById('lastName');
    lastName.addEventListener('blur', function() {
        const isValid = validateField('lastName', this.value);
        updateFieldState('lastName', isValid);
    });
    lastName.addEventListener('input', function() {
        if (this.value.length > 0) {
            const isValid = validateField('lastName', this.value);
            updateFieldState('lastName', isValid);
        }
    });
    
    // Email
    const email = document.getElementById('email');
    email.addEventListener('blur', function() {
        const isValid = validateField('email', this.value);
        updateFieldState('email', isValid);
    });
    email.addEventListener('input', function() {
        if (this.value.includes('@')) {
            const isValid = validateField('email', this.value);
            updateFieldState('email', isValid);
        }
    });
    
    // Phone Number
    const phoneNumber = document.getElementById('phoneNumber');
    phoneNumber.addEventListener('blur', function() {
        const country = document.getElementById('country').value;
        const isValid = validateField('phoneNumber', this.value, { country });
        updateFieldState('phoneNumber', isValid);
    });
    phoneNumber.addEventListener('input', function() {
        // Only allow numbers, spaces, dashes, and parentheses
        this.value = this.value.replace(/[^\d\s\-()]/g, '');
    });
    
    // Age
    const age = document.getElementById('age');
    age.addEventListener('blur', function() {
        if (this.value) {
            validateField('age', this.value);
        }
    });
    
    // Gender
    const genderRadios = document.querySelectorAll('input[name="gender"]');
    genderRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const isValid = validateField('gender', this.value);
            updateFieldState('gender', isValid);
        });
    });
    
    // Country
    const country = document.getElementById('country');
    country.addEventListener('change', function() {
        const selectedCountry = this.value;
        
        // Validate country
        const isValid = validateField('country', selectedCountry);
        updateFieldState('country', isValid);
        
        // Reset state and city validity
        updateFieldState('state', false);
        updateFieldState('city', false);
        
        // Populate states
        populateStates(selectedCountry);
    });
    
    // State
    const state = document.getElementById('state');
    state.addEventListener('change', function() {
        const selectedCountry = country.value;
        const selectedState = this.value;
        
        // Validate state
        const isValid = validateField('state', selectedState);
        updateFieldState('state', isValid);
        
        // Reset city validity
        updateFieldState('city', false);
        
        // Populate cities
        populateCities(selectedCountry, selectedState);
    });
    
    // City
    const city = document.getElementById('city');
    city.addEventListener('change', function() {
        const isValid = validateField('city', this.value);
        updateFieldState('city', isValid);
    });
    
    // Password
    const password = document.getElementById('password');
    password.addEventListener('input', function() {
        updatePasswordStrength(this.value);
        
        if (this.value.length >= 8) {
            const isValid = validateField('password', this.value);
            updateFieldState('password', isValid);
            
            // Also revalidate confirm password if it has a value
            const confirmPassword = document.getElementById('confirmPassword');
            if (confirmPassword.value) {
                const confirmValid = validateField('confirmPassword', confirmPassword.value, { password: this.value });
                updateFieldState('confirmPassword', confirmValid);
            }
        } else {
            updateFieldState('password', false);
        }
    });
    
    password.addEventListener('blur', function() {
        const isValid = validateField('password', this.value);
        updateFieldState('password', isValid);
    });
    
    // Confirm Password
    const confirmPassword = document.getElementById('confirmPassword');
    confirmPassword.addEventListener('input', function() {
        const passwordValue = password.value;
        if (this.value.length >= 8) {
            const isValid = validateField('confirmPassword', this.value, { password: passwordValue });
            updateFieldState('confirmPassword', isValid);
        } else {
            updateFieldState('confirmPassword', false);
        }
    });
    
    confirmPassword.addEventListener('blur', function() {
        const passwordValue = password.value;
        const isValid = validateField('confirmPassword', this.value, { password: passwordValue });
        updateFieldState('confirmPassword', isValid);
    });
    
    // Terms & Conditions
    const terms = document.getElementById('terms');
    terms.addEventListener('change', function() {
        const isValid = validateField('terms', this.checked);
        updateFieldState('terms', isValid);
    });
    
    // Form Submit
    form.addEventListener('submit', handleFormSubmit);
}

/**
 * Handle form submission
 */
function handleFormSubmit(event) {
    event.preventDefault();
    
    // Hide any existing alerts
    hideAlerts();
    
    // Collect form data
    const formData = {
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        email: document.getElementById('email').value.trim(),
        countryCode: document.getElementById('countryCode').value,
        phoneNumber: document.getElementById('phoneNumber').value.trim(),
        age: document.getElementById('age').value,
        gender: document.querySelector('input[name="gender"]:checked')?.value || '',
        address: document.getElementById('address').value.trim(),
        country: document.getElementById('country').value,
        state: document.getElementById('state').value,
        city: document.getElementById('city').value,
        password: document.getElementById('password').value,
        confirmPassword: document.getElementById('confirmPassword').value,
        terms: document.getElementById('terms').checked
    };
    
    // Validate form
    const validation = validateForm(formData);
    
    if (!validation.valid) {
        showErrorAlert(validation.errors);
        return false;
    }
    
    // Simulate form submission
    submitForm(formData);
    
    return false;
}

/**
 * Submit form (simulated)
 */
function submitForm(formData) {
    console.log('Form submitted successfully!');
    console.log('Form Data:', formData);
    
    // Show success message
    showSuccessAlert();
    
    // Reset form after short delay
    setTimeout(() => {
        resetForm();
    }, 2000);
}

/**
 * Show success alert
 */
function showSuccessAlert() {
    const successAlert = document.getElementById('alertSuccess');
    successAlert.classList.add('show');
    
    // Scroll to top to show alert
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Show error alert
 */
function showErrorAlert(errors) {
    const errorAlert = document.getElementById('alertError');
    const errorList = document.getElementById('errorList');
    
    // Clear existing errors
    errorList.innerHTML = '';
    
    // Add errors to list
    errors.forEach(error => {
        const li = document.createElement('li');
        li.textContent = error;
        errorList.appendChild(li);
    });
    
    errorAlert.classList.add('show');
    
    // Scroll to top to show alert
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Hide all alerts
 */
function hideAlerts() {
    document.getElementById('alertSuccess').classList.remove('show');
    document.getElementById('alertError').classList.remove('show');
}

/**
 * Reset form to initial state
 */
function resetForm() {
    const form = document.getElementById('registrationForm');
    form.reset();
    
    // Reset all error states
    const inputs = form.querySelectorAll('.form-control');
    inputs.forEach(input => {
        input.classList.remove('error', 'valid');
    });
    
    // Clear all error messages
    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach(msg => {
        msg.classList.remove('show');
        msg.textContent = '';
    });
    
    // Reset password strength
    const strengthContainer = document.getElementById('passwordStrength');
    strengthContainer.classList.remove('show', 'strength-weak', 'strength-medium', 'strength-strong');
    
    // Reset terms group
    document.getElementById('termsGroup').classList.remove('error');
    
    // Disable state and city dropdowns
    document.getElementById('state').disabled = true;
    document.getElementById('city').disabled = true;
    
    // Reset country code
    document.getElementById('countryCode').value = '';
    
    // Reset form state
    Object.keys(formState.fields).forEach(key => {
        formState.fields[key] = false;
    });
    
    // Disable submit button
    // document.getElementById('submitBtn').disabled = true;
    
    // Hide alerts
    hideAlerts();
    
    console.log('Form reset successfully');
}

/**
 * Get form data as object
 */
function getFormData() {
    return {
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        email: document.getElementById('email').value.trim(),
        countryCode: document.getElementById('countryCode').value,
        phoneNumber: document.getElementById('phoneNumber').value.trim(),
        age: document.getElementById('age').value,
        gender: document.querySelector('input[name="gender"]:checked')?.value || '',
        address: document.getElementById('address').value.trim(),
        country: document.getElementById('country').value,
        state: document.getElementById('state').value,
        city: document.getElementById('city').value,
        password: document.getElementById('password').value,
        confirmPassword: document.getElementById('confirmPassword').value,
        terms: document.getElementById('terms').checked
    };
}