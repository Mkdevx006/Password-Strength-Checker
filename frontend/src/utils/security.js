/**
 * Password Generator Utility Functions
 */

/**
 * Generates a secure random password based on specified criteria
 * @param {Object} options - Password generation options
 * @param {number} options.length - Length of the password (default: 12)
 * @param {boolean} options.includeLowercase - Include lowercase letters (default: true)
 * @param {boolean} options.includeUppercase - Include uppercase letters (default: true)
 * @param {boolean} options.includeNumbers - Include numbers (default: true)
 * @param {boolean} options.includeSymbols - Include symbols (default: true)
 * @param {boolean} options.excludeSimilarChars - Exclude similar characters like 0/O, l/1 (default: false)
 * @returns {string} Generated password
 */
export function generateSecurePassword(options = {}) {
  const {
    length = 12,
    includeLowercase = true,
    includeUppercase = true,
    includeNumbers = true,
    includeSymbols = true,
    excludeSimilarChars = false
  } = options;

  let charset = '';
  let requiredChars = '';

  // Define character sets
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

  // Build charset based on options
  if (includeLowercase) {
    const chars = excludeSimilarChars ? lowercase.replace(/[ilo]/g, '') : lowercase;
    charset += chars;
    requiredChars += getRandomChar(chars);
  }

  if (includeUppercase) {
    const chars = excludeSimilarChars ? uppercase.replace(/[IO]/g, '') : uppercase;
    charset += chars;
    requiredChars += getRandomChar(chars);
  }

  if (includeNumbers) {
    const chars = excludeSimilarChars ? numbers.replace(/[01]/g, '') : numbers;
    charset += chars;
    requiredChars += getRandomChar(chars);
  }

  if (includeSymbols) {
    charset += symbols;
    requiredChars += getRandomChar(symbols);
  }

  // If no character sets were selected, default to all
  if (!charset) {
    charset = lowercase + uppercase + numbers + symbols;
    requiredChars = getRandomChar(lowercase) + getRandomChar(uppercase) + 
                    getRandomChar(numbers) + getRandomChar(symbols);
  }

  // Generate the remaining characters
  let password = requiredChars;
  const remainingLength = Math.max(0, length - requiredChars.length);
  
  for (let i = 0; i < remainingLength; i++) {
    password += getRandomChar(charset);
  }

  // Shuffle the password to mix required characters
  return shuffleString(password);
}

/**
 * Gets a random character from a string
 * @param {string} str - String to get random character from
 * @returns {string} Random character
 */
function getRandomChar(str) {
  return str.charAt(Math.floor(Math.random() * str.length));
}

/**
 * Shuffles a string using Fisher-Yates algorithm
 * @param {string} str - String to shuffle
 * @returns {string} Shuffled string
 */
function shuffleString(str) {
  const arr = str.split('');
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.join('');
}

/**
 * Estimates the time to crack a password
 * @param {string} password - Password to estimate
 * @returns {string} Estimated time to crack
 */
export function estimateCrackTime(password) {
  if (!password || password.length === 0) {
    return 'Instant';
  }

  // Simplified calculation based on password length and character diversity
  const length = password.length;
  let charsetSize = 0;
  
  if (/[a-z]/.test(password)) charsetSize += 26; // lowercase
  if (/[A-Z]/.test(password)) charsetSize += 26; // uppercase
  if (/\d/.test(password)) charsetSize += 10;     // digits
  if (/[^a-zA-Z0-9]/.test(password)) charsetSize += 32; // symbols

  if (charsetSize === 0) charsetSize = 26; // fallback

  // Calculate possible combinations
  const combinations = Math.pow(charsetSize, length);
  
  // Assume 10 billion attempts per second (modern GPU attack rate)
  const attemptsPerSecond = 10e9;
  const seconds = combinations / attemptsPerSecond;
  
  // Convert to human-readable time
  if (seconds < 1) return 'Instant';
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
  if (seconds < 2592000) return `${Math.round(seconds / 86400)} days`;
  if (seconds < 31536000) return `${Math.round(seconds / 2592000)} months`;
  if (seconds < 3153600000) return `${Math.round(seconds / 31536000)} years`;
  
  return 'Millennia';
}