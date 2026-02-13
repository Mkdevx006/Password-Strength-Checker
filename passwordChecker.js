/**
 * Check the strength of a password and return its strength level.
 * 
 * @param {string} password - The password to check
 * @returns {string} The strength level ('very weak', 'weak', 'medium', 'strong', 'very strong')
 */
function checkPasswordStrength(password) {
    const score = calculateScore(password);
    
    if (score < 20) {
        return "very weak";
    } else if (score < 40) {
        return "weak";
    } else if (score < 60) {
        return "medium";
    } else if (score < 80) {
        return "strong";
    } else {
        return "very strong";
    }
}

/**
 * Calculate a numerical score (1-100) representing password strength.
 * 
 * @param {string} password - The password to score
 * @returns {number} Score from 1-100
 */
function calculateScore(password) {
    let score = 0;
    
    // Length contributes up to 25 points
    const length = password.length;
    if (length >= 12) {
        score += 25;
    } else if (length >= 10) {
        score += 20;
    } else if (length >= 8) {
        score += 15;
    } else if (length >= 6) {
        score += 10;
    } else {
        score += 5;
    }
    
    // Character variety contributes up to 25 points
    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasDigit = /\d/.test(password);
    const hasSymbol = /[!@#$%^&*()_+\-=\[\]{};\':"\\|,.<>\/?]/.test(password);
    
    const charTypes = [hasLower, hasUpper, hasDigit, hasSymbol].filter(Boolean).length;
    score += charTypes * 6; // Up to 24 points for character variety
    
    // Bonus for mixing character types
    if (hasLower && hasUpper && hasDigit) {
        score += 3;
    }
    if (hasLower && hasUpper && hasDigit && hasSymbol) {
        score += 3;
    }
    
    // Deduct points for common patterns
    const commonPatterns = [
        '123456',
        'abcdef',
        'qwerty',
        'password',
        'admin',
        'login',
        'welcome'
    ];
    
    const lowerPassword = password.toLowerCase();
    for (const pattern of commonPatterns) {
        if (lowerPassword.includes(pattern)) {
            score -= 10;
            break;
        }
    }
    
    // Deduct points for repeated characters
    if (/(.)\1{2,}/.test(password)) {
        score -= 5;
    }
    
    // Deduct points for sequential characters
    const lowerPass = lowerPassword;
    const sequentialPatterns = [
        '012', '123', '234', '345', '456', '567', '678', '789', '890',
        'abc', 'bcd', 'cde', 'def', 'efg', 'fgh', 'ghi', 'hij', 'ijk',
        'jkl', 'klm', 'lmn', 'mno', 'nop', 'opq', 'pqr', 'qrs', 'rst',
        'stu', 'tuv', 'uvw', 'vwx', 'wxy', 'xyz'
    ];
    
    if (sequentialPatterns.some(seq => lowerPass.includes(seq))) {
        score -= 5;
    }
    
    // Ensure score is between 1 and 100
    score = Math.max(1, Math.min(100, score));
    
    return score;
}

/**
 * Get suggestions to improve password strength.
 * 
 * @param {string} password - The password to analyze
 * @returns {Array<string>} Array of improvement suggestions
 */
function getImprovementSuggestions(password) {
    const suggestions = [];
    
    // Length suggestion
    if (password.length < 8) {
        suggestions.push(`Increase length to at least 8 characters (currently ${password.length})`);
    } else if (password.length < 12) {
        suggestions.push('Consider increasing length to 12+ characters for stronger security');
    }
    
    // Character variety suggestions
    if (!/[a-z]/.test(password)) {
        suggestions.push('Add lowercase letters');
    }
    if (!/[A-Z]/.test(password)) {
        suggestions.push('Add uppercase letters');
    }
    if (!/\d/.test(password)) {
        suggestions.push('Add numbers');
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};\':"\\|,.<>\/?]/.test(password)) {
        suggestions.push('Add special characters (!@#$%^&* etc.)');
    }
    
    // Common pattern warning
    const commonPatterns = [
        '123456',
        'abcdef',
        'qwerty',
        'password',
        'admin',
        'login',
        'welcome'
    ];
    
    const lowerPassword = password.toLowerCase();
    for (const pattern of commonPatterns) {
        if (lowerPassword.includes(pattern)) {
            suggestions.push(`Avoid common patterns like '${pattern}'`);
            break;
        }
    }
    
    // Repetition warning
    if (/(.)\1{2,}/.test(password)) {
        suggestions.push('Avoid repeating the same character multiple times');
    }
    
    // Sequential characters warning
    const lowerPass = lowerPassword;
    const sequentialPatterns = [
        '012', '123', '234', '345', '456', '567', '678', '789', '890',
        'abc', 'bcd', 'cde', 'def', 'efg', 'fgh', 'ghi', 'hij', 'ijk',
        'jkl', 'klm', 'lmn', 'mno', 'nop', 'opq', 'pqr', 'qrs', 'rst',
        'stu', 'tuv', 'uvw', 'vwx', 'wxy', 'xyz'
    ];
    
    if (sequentialPatterns.some(seq => lowerPass.includes(seq))) {
        suggestions.push("Avoid sequential characters (like 'abc' or '123')");
    }
    
    return suggestions;
}

/**
 * Perform real-time password strength checking.
 * 
 * @param {string} password - The password to check
 * @returns {Object} Object containing strength level, score, and suggestions
 */
function realTimeCheck(password) {
    return {
        strength: checkPasswordStrength(password),
        score: calculateScore(password),
        suggestions: getImprovementSuggestions(password)
    };
}

// Example usage
if (typeof module !== 'undefined' && module.exports) {
    // Export functions for use in other modules
    module.exports = {
        checkPasswordStrength,
        calculateScore,
        getImprovementSuggestions,
        realTimeCheck
    };
}

// If running directly, execute test
if (require.main === module) {
    // Example usage
    const testPasswords = [
        "12345",           // very weak
        "password",        // weak
        "MyPass123",       // medium
        "MyPass123!",      // strong
        "MyStr0ngP@ssw0rd!" // very strong
    ];
    
    console.log("Password Strength Checker Test Results:");
    console.log("=======================================");
    
    testPasswords.forEach(pwd => {
        const strength = checkPasswordStrength(pwd);
        const score = calculateScore(pwd);
        const suggestions = getImprovementSuggestions(pwd);
        
        console.log(`Password: ${pwd}`);
        console.log(`Strength: ${strength}`);
        console.log(`Score: ${score}/100`);
        if (suggestions.length > 0) {
            console.log(`Suggestions: ${suggestions.join('; ')}`);
        } else {
            console.log('Suggestions: None - excellent password!');
        }
        console.log('------------------------------');
    });
}