// DOM Elements
const passwordInput = document.getElementById('password');
const togglePasswordButton = document.getElementById('toggle-password');
const strengthMeter = document.getElementById('strength-meter');
const strengthText = document.getElementById('strength-text');
const feedbackElement = document.getElementById('feedback');

// Criteria Elements
const lengthCriterion = document.getElementById('length');
const uppercaseCriterion = document.getElementById('uppercase');
const lowercaseCriterion = document.getElementById('lowercase');
const numbersCriterion = document.getElementById('numbers');
const specialCriterion = document.getElementById('special');

// Toggle password visibility
togglePasswordButton.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    
    // Toggle eye icon
    const eyeIcon = this.querySelector('i');
    eyeIcon.classList.toggle('fa-eye');
    eyeIcon.classList.toggle('fa-eye-slash');
});

// Password strength assessment
passwordInput.addEventListener('input', function() {
    const password = this.value;
    const result = calculatePasswordStrength(password);
    
    // Update strength meter
    strengthMeter.className = '';
    strengthMeter.classList.add('meter');
    
    if (password.length === 0) {
        strengthMeter.style.width = '0';
        strengthText.textContent = 'Not Evaluated';
        feedbackElement.textContent = 'Enter a password to receive security analysis.';
        resetCriteria();
        return;
    }
    
    // Update strength meter class and text
    strengthMeter.classList.add(result.strengthClass);
    strengthText.textContent = result.strengthText;
    
    // Update feedback
    feedbackElement.textContent = result.feedback;
    
    // Update criteria indicators
    updateCriteriaIndicators(password);
});

function calculatePasswordStrength(password) {
    // Initialize score and feedback
    let score = 0;
    let feedback = '';
    
    // Check length (up to 5 points)
    const lengthScore = Math.min(5, Math.floor(password.length / 2));
    score += lengthScore;
    
    // Check character types (up to 5 points for each type)
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumbers = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);
    
    if (hasUppercase) score += 5;
    if (hasLowercase) score += 5;
    if (hasNumbers) score += 5;
    if (hasSpecial) score += 5;
    
    // Check complexity patterns (up to 5 points)
    const hasRepeatedChars = /(.)\1{2,}/.test(password); // Penalize 3+ repeated characters
    const hasSequentialChars = checkForSequentialPatterns(password);
    
    if (hasRepeatedChars) score -= 5;
    if (hasSequentialChars) score -= 5; // Fixed: changed hasSequentialPatterns to hasSequentialChars
    
    // Normalize score to 0-25 range
    score = Math.max(0, Math.min(25, score));
    
    // Determine strength category
    let strengthClass, strengthText;
    
    if (score <= 5) {
        strengthClass = 'very-weak';
        strengthText = 'Very Weak';
        feedback = 'This password is extremely vulnerable to brute force attacks. Consider using a longer password with mixed character types.';
    } else if (score <= 10) {
        strengthClass = 'weak';
        strengthText = 'Weak';
        feedback = 'This password could be cracked quickly. Add more character types and increase length.';
    } else if (score <= 15) {
        strengthClass = 'medium';
        strengthText = 'Medium';
        feedback = 'This password provides moderate protection but could be stronger. Try adding special characters or increasing length.';
    } else if (score <= 20) {
        strengthClass = 'strong';
        strengthText = 'Strong';
        feedback = 'This is a good password! For even better security, consider increasing its complexity or length.';
    } else {
        strengthClass = 'very-strong';
        strengthText = 'Very Strong';
        feedback = 'Excellent password! This provides strong protection against brute force attacks.';
    }
    
    // Add specific feedback based on missing criteria
    if (!hasUppercase) {
        feedback += ' Adding uppercase letters would increase strength.';
    }
    if (!hasLowercase) {
        feedback += ' Adding lowercase letters would increase strength.';
    }
    if (!hasNumbers) {
        feedback += ' Adding numbers would increase strength.';
    }
    if (!hasSpecial) {
        feedback += ' Adding special characters would increase strength.';
    }
    if (password.length < 12) {
        feedback += ' Consider using at least 12 characters for better security.';
    }
    
    return {
        score,
        strengthClass,
        strengthText,
        feedback
    };
}

function checkForSequentialPatterns(password) {
    // Check for common sequences like '123', 'abc', etc.
    const commonSequences = [
        '123456789', '987654321', 'abcdefghijklmnopqrstuvwxyz', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm'
    ];
    
    const lowercasePassword = password.toLowerCase();
    
    for (const sequence of commonSequences) {
        for (let i = 0; i < sequence.length - 2; i++) {
            const pattern = sequence.substring(i, i + 3);
            if (lowercasePassword.includes(pattern)) {
                return true;
            }
        }
    }
    
    return false;
}

function updateCriteriaIndicators(password) {
    // Check each criterion
    const hasLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumbers = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);
    
    // Update criterion elements
    updateCriterion(lengthCriterion, hasLength);
    updateCriterion(uppercaseCriterion, hasUppercase);
    updateCriterion(lowercaseCriterion, hasLowercase);
    updateCriterion(numbersCriterion, hasNumbers);
    updateCriterion(specialCriterion, hasSpecial);
}

function updateCriterion(element, isValid) {
    const icon = element.querySelector('i');
    
    if (isValid) {
        element.classList.add('valid');
        icon.classList.remove('fa-times-circle');
        icon.classList.add('fa-check-circle');
    } else {
        element.classList.remove('valid');
        icon.classList.remove('fa-check-circle');
        icon.classList.add('fa-times-circle');
    }
}

function resetCriteria() {
    const criteria = [lengthCriterion, uppercaseCriterion, lowercaseCriterion, numbersCriterion, specialCriterion];
    
    criteria.forEach(criterion => {
        criterion.classList.remove('valid');
        const icon = criterion.querySelector('i');
        icon.classList.remove('fa-check-circle');
        icon.classList.add('fa-times-circle');
    });
}

// Initialize with empty state
resetCriteria();