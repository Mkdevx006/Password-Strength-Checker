import axios from 'axios';

// Base URL for the API - defaults to current host in production, localhost in dev
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? ''  // Use relative path in production
  : 'http://localhost:3000';  // Use localhost in development

/**
 * Check password strength using the backend API
 * @param {string} password - The password to check
 * @returns {Promise<Object>} - Promise resolving to the password strength result
 */
export const checkPassword = async (password) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/check-password`, {
      password
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    return response.data;
  } catch (error) {
    console.error('Error calling password check API:', error);
    
    // Handle different types of errors
    if (error.response) {
      // Server responded with error status
      return {
        success: false,
        error: error.response.data?.error || `Server error: ${error.response.status}`
      };
    } else if (error.request) {
      // Request was made but no response received
      return {
        success: false,
        error: 'Network error: Unable to reach the server'
      };
    } else {
      // Something else happened
      return {
        success: false,
        error: `Request error: ${error.message}`
      };
    }
  }
};

/**
 * Check health of the API
 * @returns {Promise<Object>} - Promise resolving to the health check result
 */
export const healthCheck = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/health`);
    return response.data;
  } catch (error) {
    console.error('Error calling health check API:', error);
    return {
      status: 'ERROR',
      error: error.message
    };
  }
};

/**
 * Check if password has been breached using external API
 * @param {string} password - The password to check
 * @returns {Promise<Object>} - Promise resolving to breach status
 */
export const checkPasswordBreach = async (password) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/check-breach`, {
      password
    });
    return response.data;
  } catch (error) {
    console.error('Error checking password breach:', error);
    return {
      success: false,
      error: 'Failed to check password breach status'
    };
  }
};

/**
 * Generate a secure password on the server side
 * @param {Object} options - Password generation options
 * @returns {Promise<Object>} - Promise resolving to generated password
 */
export const generatePassword = async (options = {}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/generate-password`, options);
    return response.data;
  } catch (error) {
    console.error('Error generating password:', error);
    return {
      success: false,
      error: 'Failed to generate password'
    };
  }
};