/**
 * Check the strength of a password and return its strength level.
 * 
 * @param {string} password - The password to check
 * @returns {string} The strength level ('very weak', 'weak', 'medium', 'strong', 'very strong')
 */
function checkPasswordStrength(password) {
    const { score } = calculateScore(password);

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
 * Calculate a numerical score (1-100) representing password strength with breakdown.
 * 
 * @param {string} password - The password to score
 * @returns {Object} Score and its breakdown
 */
function calculateScore(password) {
    let score = 0;
    const breakdown = {
        length: 0,
        variety: 0,
        bonus: 0,
        deductions: 0
    };

    // Length contributes up to 30 points (more granular)
    const length = password.length;
    if (length >= 16) breakdown.length = 30;
    else if (length >= 14) breakdown.length = 25;
    else if (length >= 12) breakdown.length = 20;
    else if (length >= 10) breakdown.length = 15;
    else if (length >= 8) breakdown.length = 10;
    else breakdown.length = 5;

    // Character variety contributes up to 40 points (10 per type)
    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasDigit = /\d/.test(password);
    const hasSymbol = /[!@#$%^&*()_+\-=\[\]{};\':"\\|,.<>\/?]/.test(password);

    const charTypes = [hasLower, hasUpper, hasDigit, hasSymbol].filter(Boolean).length;
    breakdown.variety = charTypes * 10;

    // Bonus points (Total 30)
    // 1. Complexity Mixing Bonus
    if (charTypes >= 3) breakdown.bonus += 10;
    if (charTypes >= 4) breakdown.bonus += 10;
    // 2. Extra Length Bonus
    if (length >= 12) breakdown.bonus += 5;
    if (length >= 16) breakdown.bonus += 5;

    // Deduct points for common patterns (Softer approach)
    const commonPatterns = [
        '123456', 'abcdef', 'qwerty', 'password', 'admin', 'login', 'welcome'
    ];

    const lowerPassword = password.toLowerCase();
    for (const pattern of commonPatterns) {
        if (lowerPassword === pattern) {
            breakdown.deductions -= 30; // High penalty for exact matches
            break;
        } else if (lowerPassword.includes(pattern)) {
            breakdown.deductions -= 15; // Lower penalty for inclusions
            break;
        }
    }

    // Deduct points for repeated/sequential characters
    if (/(.)\1{2,}/.test(password)) breakdown.deductions -= 10;

    const sequentialPatterns = [
        '012', '123', '234', '345', '456', '567', '678', '789', '890',
        'abc', 'bcd', 'cde', 'def', 'efg', 'fgh', 'ghi', 'hij', 'ijk',
        'jkl', 'klm', 'lmn', 'mno', 'nop', 'opq', 'pqr', 'qrs', 'rst',
        'stu', 'tuv', 'uvw', 'vwx', 'wxy', 'xyz'
    ];

    if (sequentialPatterns.some(seq => lowerPassword.includes(seq))) {
        breakdown.deductions -= 10;
    }

    score = breakdown.length + breakdown.variety + breakdown.bonus + breakdown.deductions;
    score = Math.max(1, Math.min(100, score));

    return { score, breakdown };
}

/**
 * Get contextual security tips.
 */
function getSecurityTips(password) {
    const tips = [];
    if (password.length < 12) tips.push("Longer passwords (12+ chars) are much harder to crack.");
    if (!/[!@#$%^&*]/.test(password)) tips.push("Special characters add a layer of complexity.");
    if (!/\d/.test(password)) tips.push("Mixing numbers with letters confuses brute-force tools.");
    if (password.toLowerCase() === password || password.toUpperCase() === password) {
        tips.push("Using both uppercase and lowercase letters is highly recommended.");
    }
    return tips;
}

/**
 * Get suggestions to improve password strength.
 */
function getImprovementSuggestions(password) {
    const suggestions = [];

    if (password.length < 8) {
        suggestions.push(`Increase length to at least 8 characters (currently ${password.length})`);
    } else if (password.length < 12) {
        suggestions.push('Consider increasing length to 12+ characters for stronger security');
    }

    if (!/[a-z]/.test(password)) suggestions.push('Add lowercase letters');
    if (!/[A-Z]/.test(password)) suggestions.push('Add uppercase letters');
    if (!/\d/.test(password)) suggestions.push('Add numbers');
    if (!/[!@#$%^&*()_+\-=\[\]{};\':"\\|,.<>\/?]/.test(password)) {
        suggestions.push('Add special characters (!@#$%^&* etc.)');
    }

    const commonPatterns = ['123456', 'abcdef', 'qwerty', 'password', 'admin', 'login', 'welcome'];
    const lowerPassword = password.toLowerCase();
    for (const pattern of commonPatterns) {
        if (lowerPassword.includes(pattern)) {
            suggestions.push(`Avoid common patterns like '${pattern}'`);
            break;
        }
    }

    if (/(.)\1{2,}/.test(password)) suggestions.push('Avoid repeating the same character multiple times');

    const sequentialPatterns = [
        '012', '123', '234', '345', '456', '567', '678', '789', '890',
        'abc', 'bcd', 'cde', 'def', 'efg', 'fgh', 'ghi', 'hij', 'ijk',
        'jkl', 'klm', 'lmn', 'mno', 'nop', 'opq', 'pqr', 'qrs', 'rst',
        'stu', 'tuv', 'uvw', 'vwx', 'wxy', 'xyz'
    ];

    if (sequentialPatterns.some(seq => lowerPassword.includes(seq))) {
        suggestions.push("Avoid sequential characters (like 'abc' or '123')");
    }

    return suggestions;
}

/**
 * Perform real-time password strength checking.
 */
function realTimeCheck(password) {
    const { score, breakdown } = calculateScore(password);

    let strength = "very weak";
    if (score >= 80) strength = "very strong";
    else if (score >= 60) strength = "strong";
    else if (score >= 40) strength = "medium";
    else if (score >= 20) strength = "weak";

    return {
        strength,
        score,
        breakdown,
        suggestions: getImprovementSuggestions(password),
        tips: getSecurityTips(password)
    };
}

// Example usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        calculateScore,
        getImprovementSuggestions,
        getSecurityTips,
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
        const { score } = calculateScore(pwd);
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