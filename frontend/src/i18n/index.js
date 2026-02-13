// Multi-language support configuration
const translations = {
  en: {
    // App.vue
    title: 'Password Pulse',
    description: 'Check your password strength with real-time analysis.',
    passwordPlaceholder: 'Enter your password...',
    improvementSuggestions: 'How to improve',

    // Components
    generateTitle: 'Generate Secure Password',
    lengthLabel: 'Length',
    lowercaseLabel: 'Lowercase',
    uppercaseLabel: 'Uppercase',
    numbersLabel: 'Numbers',
    symbolsLabel: 'Symbols',
    excludeSimilarLabel: 'Simple chars',
    generateButton: 'Generate New',
    copyButton: 'Copy',
    copiedButton: 'Copied!',
    estimatedTime: 'Crack time:',

    // UI Helpers
    darkMode: 'Dark',
    lightMode: 'Light',
    english: 'EN',
    hindi: 'HI',

    // Strength Levels
    veryWeak: 'Danger',
    weak: 'Weak',
    medium: 'Fair',
    strong: 'Strong',
    veryStrong: 'Flawless'
  },

  hi: {
    // App.vue
    title: 'पासवर्ड पल्स',
    description: 'रियल-टाइम विश्लेषण के साथ अपने पासवर्ड की शक्ति जांचें।',
    passwordPlaceholder: 'अपना पासवर्ड दर्ज करें...',
    improvementSuggestions: 'सुधार कैसे करें',

    // Components
    generateTitle: 'सुरक्षित पासवर्ड बनाएं',
    lengthLabel: 'लंबाई',
    lowercaseLabel: 'छोटे अक्षर',
    uppercaseLabel: 'बड़े अक्षर',
    numbersLabel: 'नंबर',
    symbolsLabel: 'चिह्न',
    excludeSimilarLabel: 'सरल अक्षर',
    generateButton: 'नया बनाएं',
    copyButton: 'कॉपी',
    copiedButton: 'कॉपी!',
    estimatedTime: 'तोड़ने का समय:',

    // UI Helpers
    darkMode: 'डार्क',
    lightMode: 'लाइट',
    english: 'EN',
    hindi: 'HI',

    // Strength Levels
    veryWeak: 'खतरा',
    weak: 'कमजोर',
    medium: 'ठीक है',
    strong: 'मजबूत',
    veryStrong: 'बेहतरीन'
  }
};

// Current language (default to English)
let currentLanguage = 'en';

// Get translation function
export function t(key) {
  const lang = currentLanguage;
  return translations[lang][key] || translations.en[key] || key;
}

// Set language function
export function setLanguage(lang) {
  if (translations[lang]) {
    currentLanguage = lang;
    localStorage.setItem('preferredLanguage', lang);
    return true;
  }
  return false;
}

// Get current language
export function getCurrentLanguage() {
  return currentLanguage;
}

// Initialize language from localStorage
export function initLanguage() {
  const savedLanguage = localStorage.getItem('preferredLanguage');
  if (savedLanguage && translations[savedLanguage]) {
    currentLanguage = savedLanguage;
  }
  return currentLanguage;
}

// Get available languages
export function getAvailableLanguages() {
  return Object.keys(translations);
}
