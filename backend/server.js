const express = require('express');
const cors = require('cors');
const path = require('path');
const crypto = require('crypto');
const axios = require('axios');

// Import the existing password checking functions
const {
    realTimeCheck
} = require('./passwordChecker');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from frontend build
app.use(express.static(path.join(__dirname, '../frontend/dist')));

// API endpoint for password checking
app.post('/api/check-password', (req, res) => {
    try {
        const { password } = req.body;
        if (!password || typeof password !== 'string') {
            return res.status(400).json({ error: 'Password is required' });
        }

        const result = realTimeCheck(password);
        res.json({ success: true, ...result });
    } catch (error) {
        console.error('Error checking password:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Password breach check endpoint (HIBP Integration)
app.post('/api/check-breach', async (req, res) => {
    try {
        const { password } = req.body;
        if (!password) return res.status(400).json({ error: 'Password is required' });

        // 1. Hash password with SHA-1
        const hash = crypto.createHash('sha1').update(password).digest('hex').toUpperCase();
        const prefix = hash.substring(0, 5);
        const suffix = hash.substring(5);

        // 2. Query HIBP API
        const response = await axios.get(`https://api.pwnedpasswords.com/range/${prefix}`);
        const lines = response.data.split('\n');

        let breachCount = 0;
        let isBreach = false;

        for (const line of lines) {
            const [lineSuffix, count] = line.split(':');
            if (lineSuffix.trim() === suffix) {
                isBreach = true;
                breachCount = parseInt(count.trim(), 10);
                break;
            }
        }

        res.json({
            success: true,
            isBreach,
            breachCount
        });
    } catch (error) {
        console.error('Breach check error:', error.message);
        res.status(500).json({ success: false, error: 'Breach check failed' });
    }
});

// Helper function for password generation (server-side)
function generateSecurePassword(options = {}) {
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

// Helper function to get random character
function getRandomChar(str) {
    return str.charAt(Math.floor(Math.random() * str.length));
}

// Helper function to shuffle string
function shuffleString(str) {
    const arr = str.split('');
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.join('');
}

// Serve frontend for all other routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API endpoints:`);
    console.log(`  POST /api/check-password - Check password strength`);
    console.log(`  GET  /api/health          - Health check`);
});